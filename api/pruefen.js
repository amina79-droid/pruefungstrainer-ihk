/* ================================================================
   Server-Teil der KI-Bewertung (Vercel-Funktion).
   Die Bewertung läuft über Ollama Cloud (Modell glm-5.3-flash).
   Wichtig: Die Cloud hält sich nicht zuverlässig an das erzwungene
   Ausgabeformat — deshalb liest der Server großzügig (andere Feld-
   namen wie „bewertung“/„erreicht“/„kommentar“ sind erlaubt) und
   leitet das Urteil selbst aus den Punkten ab, wenn es fehlt.
   Der Zugangsschlüssel liegt ausschließlich hier auf dem Server
   (Umgebungsvariable OLLAMA_API_KEY in Vercel) — er kommt nie in
   die App im Browser. Der Browser schickt nur Themenname, Feldnamen
   und Antworten; Frage, Musterlösung und Punkte stehen als erfundene
   Beispieldaten hier, damit nichts unterschoben werden kann.
   ================================================================ */
const MODELL = 'glm-5.3-flash';
const OLLAMA_URL = 'https://ollama.com/api/chat';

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

/* ---------- Prüfauftrag an das Modell ---------- */
const SYSTEM = [
  'Du bewertest Prüfungsantworten einer Lernenden in einer App zum Üben der IHK-Weiterbildung (Rechnungswesen, Niveau Technische Betriebswirtin / Technische Fachwirtin).',
  'Bewerte den Sinn der Antwort, nicht den Wortlaut: Es zählt, ob das Ergebnis und die gedankliche Richtung stimmen — nicht die gewählten Formulierungen.',
  'Zahlen: Der Lernende nutzt die deutsche Schreibweise (Komma als Dezimaltrennzeichen, Punkt als Tausendertrennzeichen) und kann Einheiten wie €, %, "Stück" mitschreiben. Richtig, wenn der Wert innerhalb von etwa 1 % (Beträge und Mengen) bzw. ± 0,5 Prozentpunkte (Prozente) liegt.',
  'Zwischen "richtig" (volle Punkte), "teils" (der richtige Kern ist erkennbar, es fehlt ein Teil bzw. ein Rechenfehler) und "falsch" unterscheidest du; punkte darf auch ein Zwischenwert sein (z. B. 1 von 3).',
  'Textantworten: genau nach der Musterlösung prüfen — wie viele Punkte der Kern (Urteil/Grund) verdient hat; fehlen geforderte Bausteine (z. B. zwei Möglichkeiten, nur eine genannt), ist die Antwort höchstens "teils".',
  'begruendung: ein bis zwei kurze Sätze auf Deutsch in einfacher Sprache, höflich und ermutigend. Sag, was passt und was fehlt — aber verrate nie die vollständige Lösung oder die Musterlösung.',
  'Antworte ausschließlich zu den übergebenen Feldern und in dem vorgegebenen Ausgabeformat.',
].join(' ');

/* Ausgabeformat: Die Cloud-Antwort muss genau diese Form haben
   (Feld, Urteil, Punkte, kurze Begründung). */
const FELD_SCHEMA = {
  type: 'object',
  properties: {
    feld: { type: 'string' },
    urteil: { type: 'string', enum: ['richtig', 'teils', 'falsch'] },
    punkte: { type: 'number' },
    begruendung: { type: 'string' },
  },
  required: ['feld', 'urteil', 'punkte', 'begruendung'],
};
const PRUEF_SCHEMA = {
  type: 'object',
  properties: {
    ergebnisse: { type: 'array', items: FELD_SCHEMA },
  },
  required: ['ergebnisse'],
};

module.exports = async function (req, res) {
  if (req.method !== 'POST') {
    res.status(405).json({ fehler: 'Diese Adresse nimmt nur Prüfungsanfragen an (POST).' });
    return;
  }
  /* Der Schlüssel bleibt auf dem Server — ohne ihn bleibt die KI-Auswertung
     einfach ausgeschaltet, die übrige App läuft weiter. */
  if (!process.env.OLLAMA_API_KEY) {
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

  /* Anfrage an Ollama Cloud — mit fest vorgegebenem JSON-Ausgabeformat. */
  const anfrage = {
    model: MODELL,
    stream: false,
    format: PRUEF_SCHEMA,
    options: { temperature: 0.2 },
    messages: [
      { role: 'system', content: SYSTEM },
      { role: 'user', content: JSON.stringify(auftrag) },
    ],
  };

  try {
    /* Nach 25 Sekunden abbrechen — dann hat der Wartende sicher schon
       länger als „ein paar Sekunden" gewartet. */
    const stopp = new AbortController();
    const uhr = setTimeout(function () { stopp.abort(); }, 25000);
    let roh;
    try {
      roh = await fetch(OLLAMA_URL, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: 'Bearer ' + process.env.OLLAMA_API_KEY,
        },
        body: JSON.stringify(anfrage),
        signal: stopp.signal,
      });
    } finally {
      clearTimeout(uhr);
    }
    if (!roh.ok) {
      console.error('Ollama-Cloud fehlgeschlagen: Status ' + roh.status);
      res.status(502).json({ fehler: 'Die KI-Auswertung ist gerade nicht erreichbar — bitte später noch einmal versuchen.' });
      return;
    }
    const cloud = await roh.json();
    const text = cloud && cloud.message && typeof cloud.message.content === 'string'
      ? cloud.message.content : '';
    const eintraege = liesAntwort(text);
    if (!eintraege) {
      res.status(502).json({ fehler: 'Die Auswertung kam unvollständig vom Prüfsystem zurück — bitte noch einmal versuchen.' });
      return;
    }
    /* Maximalpunkte kommen vom Server (nicht vom Modell) — unbekannte Felder fliegen raus,
       Punkte werden auf 0 … Maximalpunkte begrenzt. Das Urteil leitet der Server
       aus den Punkten ab, wenn das Modell es nicht (oder unter anderem Namen) liefert. */
    const ergebnisse = [];
    for (const r of eintraege) {
      if (!r || typeof r !== 'object') continue;
      const feldName = String(ersteWert(r, ['feld', 'feldname', 'id']) || '');
      const info = KI_AUFGABEN[thema].felder[feldName];
      if (!info) continue;
      const punkte = Math.max(0, Math.min(info.maxpunkte,
        Math.round(Number(ersteWert(r, ['punkte', 'erreicht', 'erzielt', 'punkte_erreicht'])) || 0)));
      let urteil = String(ersteWert(r, ['urteil', 'bewertung', 'urteilstext']) || '');
      if (['richtig', 'teils', 'falsch'].indexOf(urteil) === -1) {
        urteil = punkte >= info.maxpunkte ? 'richtig' : (punkte > 0 ? 'teils' : 'falsch');
      }
      ergebnisse.push({ feld: feldName, urteil: urteil, punkte: punkte,
                        maxpunkte: info.maxpunkte,
                        begruendung: String(ersteWert(r, ['begruendung', 'kommentar', 'hinweis', 'begruendungstext']) || '').slice(0, 600) });
    }
    if (ergebnisse.length === 0) {
      res.status(502).json({ fehler: 'Die Auswertung kam unvollständig vom Prüfsystem zurück — bitte noch einmal versuchen.' });
      return;
    }
    res.status(200).json({ ergebnisse: ergebnisse });
  } catch (fehler) {
    console.error('KI-Prüfung fehlgeschlagen:',
      fehler && fehler.name === 'AbortError' ? 'Zeit abgelaufen (25 s)' : (fehler && fehler.message ? fehler.message : fehler));
    res.status(502).json({ fehler: 'Die KI-Auswertung ist gerade nicht erreichbar — bitte später noch einmal versuchen.' });
  }
};

function sicherLese(text) {
  try { return JSON.parse(text); } catch (e) { return null; }
}

/* Liest die Modellantwort großzügig: Sie darf ein Objekt mit „ergebnisse“
   sein, ein nacktes Feld-Array, oder JSON in ```-Klammern mit Text drum herum. */
function liesAntwort(text) {
  const direkt = sicherLese(text);
  const quelle = (direkt !== null && direkt !== undefined) ? direkt : text;
  let liste = null;
  if (Array.isArray(quelle)) {
    liste = quelle;
  } else if (quelle && typeof quelle === 'object' && Array.isArray(quelle.ergebnisse)) {
    liste = quelle.ergebnisse;
  } else if (typeof quelle === 'string') {
    const start = [quelle.indexOf('['), quelle.indexOf('{')].filter(function (i) { return i >= 0; });
    const ende = Math.max(quelle.lastIndexOf(']'), quelle.lastIndexOf('}'));
    const teile = start.length && ende > start[0] ? sicherLese(quelle.slice(start[0], ende + 1)) : null;
    if (Array.isArray(teile)) liste = teile;
    else if (teile && typeof teile === 'object' && Array.isArray(teile.ergebnisse)) liste = teile.ergebnisse;
  }
  return liste;
}

/* Gibt den ersten der benannten Werte zurück — so zählen auch andere
   Feldnamen des Modells (z. B. „bewertung“ statt „urteil“). */
function ersteWert(obj, namen) {
  for (const name of namen) {
    if (obj && obj[name] !== undefined && obj[name] !== null && obj[name] !== '') return obj[name];
  }
  return undefined;
}

module.exports.maxDuration = 30;
