/* ================================================================
   Server-Teil der KI-Bewertung (Vercel-Funktion).
   Der API-Schlüssel liegt ausschließlich hier auf dem Server
   (Umgebungsvariable ANTHROPIC_API_KEY in Vercel) — er kommt nie
   in die App im Browser. Der Browser schickt nur Themenname,
   Felznamen und Antworten; frage, Musterösung und Punkte stehen
   als erfundene Beispieldaten hier, damit nichts unterschoben
   werden kann.
   ================================================================ */
const Anthropic = require('@anthropic-ai/sdk');
const { z } = require('zod');
const { zodOutputFormat } = require('@anthropic-ai/sdk/helpers/zod');

const MODELL = 'claude-opus-5-5';

/* ---------- Aufgaben-Verzeichnis (nur erfundene Beispieldaten) ---------- */
const KI_AUFGABEN = {
  zuschlag: {
    felder: {
      a1: { frage: 'Berechnen Sie den Materialgemeinkostenzuschlagssatz (in %).',
            muster: '50 % — 125.000 Materialgemeinkosten / 250.000 Materialeinzelkosten × 100 (Basis: Materialeinzelkosten).',
            maxpunkte: 2 },
      a2: { frage: 'Berechnen Sie den Fertigungsgemeinkostenzuschlagssatz (in %).',
            muster: '120 % — 216.000 Fertigungsgemeinkosten / 180.000 Fertigungslöhne × 100 (Basis: Fertigungslöhne).',
            maxpunkte: 2 },
      b1: { frage: 'Berechnen Sie die Selbstkosten des Gesamtauftrags in €.',
            muster: '960.000,00 € — Herstellkosten 800.000 (375.000 Material + 396.000 Fertigung + 29.000 Sonder-EKF) + 64.000 Verwaltungsgemeinkosten (8 %) + 96.000 Vertriebsgemeinkosten (12 %).',
            maxpunkte: 4 },
      b2: { frage: 'Berechnen Sie die Selbstkosten je Stück in €.',
            muster: '160,00 € — 960.000 / 6.000 Stück.',
            maxpunkte: 4 },
      c1: { frage: 'Berechnen Sie den Angebotspreis netto je Stück in € (Gewinnaufschlag 5 % auf die Selbstkosten).',
            muster: '168,00 € — 160,00 × 1,05 (im Auftrag: 960.000 + 48.000 Gewinn = 1.008.000 / 6.000).',
            maxpunkte: 4 },
      d1: { frage: 'Beurteilen Sie: Ist der Angebotspreis von 168 € bei einer Konkurrenz von 155 € je Stück durchsetzbar? Nennen Sie zwei mögliche Reaktionen.',
            muster: 'Erkennbar: unser Preis liegt über dem Konkurrenzpreis (168 > 155) UND zwei sinnvolle Reaktionen, z. B. Kosten senken (Material, Gemeinkosten, Verwaltung/Vertrieb), kleineren Gewinnaufschlag planen, den höheren Preis mit Qualität/Langlebigkeit/Service begründen.',
            maxpunkte: 4 },
    },
  },
  deckung: {
    felder: {
      da1: { frage: 'Berechnen Sie die variablen Kosten je Stück in €.',
             muster: '52,00 € — 30,00 Material + 16,00 Fertigungslöhne + 2,00 Verpackung/Versand + 4,00 Provision (5 % vom Preis 80,00). Die Provision ist variable Kosten.',
             maxpunkte: 2 },
      da2: { frage: 'Berechnen Sie den Deckungsbeitrag je Stück in €.',
             muster: '28,00 € — 80,00 − 52,00.',
             maxpunkte: 2 },
      db1: { frage: 'Berechnen Sie den Deckungsbeitrag gesamt im Monat in €.',
             muster: '25.200,00 € — 900 × 28,00 (oder Umsatz 72.000,00 − variable Gesamtkosten 46.800,00). Ohne Fixkosten!',
             maxpunkte: 3 },
      db2: { frage: 'Berechnen Sie den Deckungsbeitrag in % vom Umsatz.',
             muster: '35 % — 25.200 / 72.000 × 100.',
             maxpunkte: 2 },
      db3: { frage: 'Berechnen Sie das Betriebsergebnis im Monat in €.',
             muster: '5.600,00 € — Deckungsbeitrag 25.200 − Fixkosten 19.600 (positiv = Gewinn).',
             maxpunkte: 3 },
      dc1: { frage: 'Berechnen Sie den Deckungsbeitrag des Zusatzauftrags (300 Stück à 60,00 € netto).',
             muster: '2.400,00 € — je Stück 60,00 − 52,00 variabel = 8,00; 300 × 8,00. Fixkosten zählen hier nicht mit.',
             maxpunkte: 4 },
      dd1: { frage: 'Soll die Geschäftsführung den Zusatzauftrag annehmen? Begründen Sie mit dem Deckungsbeitrag und der Wirkung aufs Betriebsergebnis.',
             muster: 'Erkennbar: Deckungsbeitrag positiv (2.400,00 €) UND die Folgerung annehmen, weil die Fixkosten ohnehin anfallen, freie Kapazität da ist und das Betriebsergebnis von 5.600,00 € auf 8.000,00 € steigt. Ablehnung nur mit guter Begründung (z. B. Kapazität für volle Preise gebraucht) darf als Urteil gelten, wenn der DB genannt wird.',
             maxpunkte: 4 },
    },
  },
  breakeven: {
    felder: {
      ba1: { frage: 'Berechnen Sie den Deckungsbeitrag je Stück in €.',
             muster: '600,00 € — 1.600,00 − 1.000,00.',
             maxpunkte: 2 },
      ba2: { frage: 'Berechnen Sie die Break-even-Menge pro Monat (in Stück).',
             muster: '200 Stück — Fixkosten 120.000,00 / DB je Stück 600,00.',
             maxpunkte: 2 },
      bb1: { frage: 'Berechnen Sie den Break-even-Umsatz in €.',
             muster: '320.000,00 € — 200 Stück × 1.600,00.',
             maxpunkte: 4 },
      bb2: { frage: 'Berechnen Sie das Betriebsergebnis bei 260 Stück in €.',
             muster: '36.000,00 € — 260 × 600,00 = 156.000 Deckungsbeitrag − 120.000 Fixkosten (Kontrolle: 60 Stück über der Schwelle × 600,00).',
             maxpunkte: 4 },
      bc1: { frage: 'Berechnen Sie die neue Break-even-Menge, wenn die Fixkosten um 18.000,00 € steigen.',
             muster: '230 Stück — Fixkosten neu 138.000,00 / 600,00. (Die Schwelle steigt um 30 Stück = 18.000 / 600.)',
             maxpunkte: 4 },
      bd1: { frage: 'Nennen Sie zwei Möglichkeiten, die Break-even-Menge zu senken, ohne die Qualität zu verschlechtern — und erklären Sie kurz, warum die Schwelle jeweils sinkt.',
             muster: 'Erkennbar sind zwei Hebel: Preis erhöhen oder variable Kosten senken (beides vergrößert den DB je Stück → weniger Stücke decken die Fixkosten) und/oder Fixkosten senken (kleinere Schwelle direkt). Zur Erklärung gehört die Formel-Logik: BE-Menge = Fixkosten / DB je Stück.',
             maxpunkte: 4 },
    },
  },
};

/* ---------- Prüfauftrag an Claude ---------- */
const SYSTEM = [
  'Du bewertest Prüfungsantworten einer Lernenden in einer App zum Üben der IHK-Weiterbildung (Rechnungswesen, Niveau Technische Betriebswirtin / Technische Fachwirtin).',
  'Bewerte den Sinn der Antwort, nicht den Wortlaut: Es zählt, ob das Ergebnis und die gedankliche Richtung stimmen — nicht die gewählten Formulierungen.',
  'Zahlen: Der Lernende nutzt die deutsche Schreibweise (Komma als Dezimaltrennzeichen, Punkt als Tausendertrennzeichen) und kann Einheiten wie €, %, "Stück" mitschreiben. Richtig, wenn der Wert innerhalb von etwa 1 % (Beträge und Mengen) bzw. ± 0,5 Prozentpunkte (Prozente) liegt.',
  'Zwischen "richtig" (volle Punkte), "teils" (der richtige Kern ist erkennbar, es fehlt ein Teil bzw. ein Rechenfehler) und "falsch" unterscheidest du; punkte darf auch ein Zwischenwert sein (z. B. 1 von 3).',
  'Textantworten: genau nach der Musterlösung prüfen — wie viele Punkte der Kern (Urteil/Grund) verdient hat; fehlen geforderte Bausteine (z. B. zwei Möglichkeiten, nur eine genannt), ist die Antwort höchstens "teils".',
  'begruendung: ein bis zwei kurze Sätze auf Deutsch in einfacher Sprache, höflich und ermutigend. Sag, was passt und was fehlt — aber verrate nie die vollständige Lösung oder die Musterlösung.',
  'Antworte ausschließlich zu den übergebenen Feldern und in dem vorgegebenen Ausgabeformat.',
].join(' ');

const ErgebnisSchema = z.object({
  feld: z.string(),
  urteil: z.enum(['richtig', 'teils', 'falsch']),
  punkte: z.number(),
  begruendung: z.string(),
});
const PruefAntwortSchema = z.object({ ergebnisse: z.array(ErgebnisSchema) });

module.exports = async function (req, res) {
  if (req.method !== 'POST') {
    res.status(405).json({ fehler: 'Diese Adresse nimmt nur Prüfungsanfragen an (POST).' });
    return;
  }
  /* Der Schlüssel bleibt auf dem Server — ohne ihn bleibt die KI-Auswertung
     einfach ausgeschaltet, die übrige App läuft weiter. */
  if (!process.env.ANTHROPIC_API_KEY) {
    res.status(503).json({ fehler: 'Die KI-Auswertung ist noch nicht eingeschaltet — auf dem Server fehlt der Zugangsschlüssel.' });
    return;
  }

  const koerper = typeof req.body === 'string' ? sicherLese(req.body) : req.body;
  const thema = koerper && KI_AUFGABEN[koerper.thema] ? koerper.thema : null;
  const antworten = (koerper && Array.isArray(koerper.antworten)) ? koerper.antworten : [];
  if (!thema || antworten.length === 0 || antworten.length > 12) {
    res.status(400).json({ fehler: 'Die Anfrage passt nicht — bitte alle Felder normal ausfüllen und erneut prüfen.' });
    return;
  }

  /* Nur Felder übernehmen, die die App auch kennt; Texte auf vernünftige Länge begrenzen. */
  const auftrag = [];
  for (const t of antworten) {
    const info = KI_AUFGABEN[thema].felder[t.feld];
    if (!info || typeof t.antwort !== 'string') continue;
    auftrag.push({
      feld: t.feld,
      frage: info.frage,
      muster: info.muster,
      maxpunkte: info.maxpunkte,
      antwort: t.antwort.slice(0, 4000),
    });
  }
  if (auftrag.length === 0) {
    res.status(400).json({ fehler: 'Es ist keine bekannte Teilaufgabe dabei — bitte erneut prüfen.' });
    return;
  }

  const client = new Anthropic();
  try {
    const antwort = await client.messages.parse({
      model: MODELL,
      max_tokens: 2000,
      system: SYSTEM,
      messages: [{ role: 'user', content: JSON.stringify(auftrag) }],
      output_config: { format: zodOutputFormat(PruefAntwortSchema) },
    });
    if (!antwort.parsed_output || !Array.isArray(antwort.parsed_output.ergebnisse)) {
      res.status(502).json({ fehler: 'Die Auswertung kam unvollständig vom Prüfsystem zurück — bitte noch einmal versuchen.' });
      return;
    }
    /* Maximalpunkte kommen vom Server (nicht vom Modell) — unbekannte Felder fliegen raus,
       Punkte werden auf 0 … Maximalpunkte begrenzt. */
    const ergebnisse = [];
    for (const r of antwort.parsed_output.ergebnisse) {
      const info = KI_AUFGABEN[thema].felder[r.feld];
      if (!info || typeof r.urteil === 'undefined') continue;
      const punkte = Math.max(0, Math.min(info.maxpunkte, Math.round(Number(r.punkte) || 0)));
      ergebnisse.push({ feld: r.feld, urteil: String(r.urteil), punkte: punkte,
                        maxpunkte: info.maxpunkte,
                        begruendung: String(r.begruendung || '').slice(0, 600) });
    }
    res.status(200).json({ ergebnisse: ergebnisse });
  } catch (fehler) {
    console.error('KI-Prüfung fehlgeschlagen:', fehler && fehler.message ? fehler.message : fehler);
    res.status(502).json({ fehler: 'Die KI-Auswertung ist gerade nicht erreichbar — bitte später noch einmal versuchen.' });
  }
};

function sicherLese(text) {
  try { return JSON.parse(text); } catch (e) { return null; }
}

module.exports.maxDuration = 30;
