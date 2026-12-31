/* ================================================================
   Server-Teil des Sprech-Knopfs „🎙 Aufnehmen" (Vercel-Funktion,
   CommonJS). Diese Funktion nimmt die im Browser aufgezeichnete und
   in WAV umgewandelte Aufnahme (16-Bit mono PCM, als Text, der mit
   data:audio/wav;base64, beginnt) entgegen und lässt sie von der
   Spracherkennung bei Ollama Cloud in Text umwandeln. Zurück geht
   nur der erkannte Text — die Aufnahme selbst wird nirgends
   gespeichert und nie in die Konsole geschrieben.
   Sie prüft alles der Reihe nach: Methode, Anmeldung (der Ausweis
   geht nur an Supabase, nie zur Spracherkennung), Aufnahme (Art,
   Länge, WAV-Format, Dauer), Schlüssel, Limit — dasselbe wie in
   api/ki.js und api/bild.js: 50 Anfragen in 24 Stunden, gezählt in
   derselben Tabelle ki_nutzung, erst eintragen, dann zählen — und
   erst dann kommt die Spracherkennung an die Reihe. Schlägt eine
   Prüfung fehl, wird sie gar nicht erst gefragt.
   Der Schlüssel liegt nur hier auf dem Server — er kommt nie in die
   App im Browser. In die Log-Datei wird nur der Statuscode von
   Supabase oder Ollama geschrieben, nie Schlüssel, Ausweis, Aufnahme
   oder erkannter Text. Adresse und Publishable Key sind öffentlich
   und stehen in config.js — hier als Konstanten (der Server kann
   config.js selbst nicht lesen).
   ================================================================ */
const SUPABASE_URL = 'https://evtuzvsghthtwetbozls.supabase.co';
const SUPABASE_KEY = 'sb_publishable_pBQ1CTsTZs8c07noJ9GdpA_U0VH32-H';

const SPRACHE_URL = 'https://ollama.com/v1/audio/transcriptions';
const MODELL = 'gemma4:cloud';     /* Sprach-Modell für die Cloud (die Cloud-Bibliothek ollama.com/search?c=cloud listet gemma4 mit den Fähigkeiten audio + cloud; das -cloud-Suffix wählt die Cloud-Variante, siehe auch gemma4:31b-cloud). Nur das lokale Edge-Modell heißt e2b. — steht nur hier; passt es nicht, ist dies die eine Zeile zum Ändern */
const LIMITE = 50;                              /* Anfragen in 24 Stunden */
const ZEITFENSTER_MS = 24 * 60 * 60 * 1000;     /* 24 Stunden in Millisekunden */
const ABBRUCH_MS = 30000;                       /* nach 30 Sekunden abbrechen */

/* Grenzen für die Aufnahme: Sie muss als WAV-Daten-URL ankommen und
   darf nicht länger als 2.000.000 Zeichen sein. 30 Sekunden 16-Bit
   mono mit 16.000 Abtasten je Sekunde ergeben rund 960.000 Bytes,
   als Base64 rund 1.280.000 Zeichen — die Grenze passt also locker. */
const AUDIO_ANFANG = 'data:audio/wav;base64,';
const AUDIO_LAENGE_MAX = 2000000;

/* Nur echte, kurze Sprech-Aufnahmen: unkomprimiertes PCM (Art 1),
   ein Kanal (mono), 16 Bit je Wert, 8.000 bis 48.000 Abtasten je
   Sekunde, Dauer zwischen 0,2 und 31 Sekunden (der Browser stoppt
   selbst nach 30 — die Sekunde ist Luft für den Versand). */
const FREQUENZ_MIN = 8000;
const FREQUENZ_MAX = 48000;
const DAUER_MIN_S = 0.2;
const DAUER_MAX_S = 31;

/* Der erkannte Text wird auf 2000 Zeichen gekürzt — dieselbe Grenze
   wie in api/ki.js. */
const TEXT_LAENGE = 2000;

/* Liest aus den WAV-Bytes die wichtigsten Angaben: Abtastfrequenz
   und Dauer. Nur unkomprimiertes 16-Bit-mono-PCM zählt als richtig;
   alles andere (mp3, webm, stereo, 8 Bit) gibt null — dann kommt
   eine freundliche Fehlermeldung statt einer Anfrage.
   Die chunks einer WAV-Datei liegen hintereinander: je 4 Buchstaben
   Name, 4 Bytes Länge, dann die Daten. Gesucht sind „fmt " und
   „data". */
function wavAngaben(puffer) {
  try {
    if (puffer.length < 44) return null;
    if (puffer.toString('latin1', 0, 4) !== 'RIFF') return null;
    if (puffer.toString('latin1', 8, 12) !== 'WAVE') return null;
    let pos = 12;
    let format = null;
    let datenLaenge = 0;
    while (pos + 8 <= puffer.length) {
      const name = puffer.toString('latin1', pos, pos + 4);
      const laenge = puffer.readUInt32LE(pos + 4);
      if (name === 'fmt ' && pos + 8 + 16 <= puffer.length) {
        format = {
          art: puffer.readUInt16LE(pos + 8),
          kanaele: puffer.readUInt16LE(pos + 10),
          frequenz: puffer.readUInt32LE(pos + 12),
          bits: puffer.readUInt16LE(pos + 22),
        };
      }
      if (name === 'data') { datenLaenge = laenge; break; }
      pos += 8 + laenge + (laenge % 2);   /* Blöcke stehen auf geraden Grenzen */
    }
    if (!format || !datenLaenge) return null;
    if (format.art !== 1) return null;          /* nur unkomprimiertes PCM */
    if (format.kanaele !== 1) return null;      /* nur mono */
    if (format.bits !== 16) return null;        /* nur 16-Bit-Werte */
    if (format.frequenz < FREQUENZ_MIN || format.frequenz > FREQUENZ_MAX) return null;
    const dauer = datenLaenge / (format.frequenz * 2);   /* 16 Bit = 2 Bytes je Wert */
    return { frequenz: format.frequenz, dauer: dauer };
  } catch { return null; }
}

/* Liest den Anfrage-Körper als Text und macht daraus ein JS-Ding. */
function liesKoerper(req) {
  return new Promise((loese) => {
    let texte = [];
    req.on('data', (stueck) => texte.push(stueck));
    req.on('end', () => {
      const roh = texte.join('');
      try { loese(JSON.parse(roh)); } catch { loese(null); }
    });
    req.on('error', () => loese(null));
  });
}

module.exports = async (req, res) => {
  try {
    /* ---------- 1. Nur POST ---------- */
    if (req.method !== 'POST') {
      res.status(405).json({ fehler: 'Diese Anfrage darf nur als POST geschickt werden.' });
      return;
    }
    const koerper = await liesKoerper(req);

    /* ---------- 2. Nur Angemeldete: Ausweis an Supabase prüfen ---------- */
    const ausweis = (req.headers.authorization || '').replace(/^Bearer\s+/i, '').trim();
    if (!ausweis) {
      res.status(401).json({ fehler: 'Bitte melde dich an.' });
      return;
    }
    let pruefung;
    try {
      pruefung = await fetch(SUPABASE_URL + '/auth/v1/user', {
        headers: {
          apikey: SUPABASE_KEY,
          Authorization: 'Bearer ' + ausweis,
        },
      });
    } catch {
      console.log('Supabase-Status: nicht erreichbar');
      res.status(503).json({ fehler: 'Die Spracherkennung ist gerade nicht erreichbar. Versuch es später noch einmal.' });
      return;
    }
    if (!pruefung.ok) {
      console.log('Supabase-Status: ' + pruefung.status);
      res.status(401).json({ fehler: 'Bitte melde dich an.' });
      return;
    }

    /* ---------- 3. Die Aufnahme prüfen (Art, dann Länge) ---------- */
    const audio = koerper && typeof koerper.audio === 'string' ? koerper.audio : '';
    if (audio.indexOf(AUDIO_ANFANG) !== 0) {
      res.status(400).json({ fehler: 'Die Aufnahme ist nicht angekommen. Nimm sie bitte noch einmal auf.' });
      return;
    }
    if (audio.length > AUDIO_LAENGE_MAX) {
      res.status(413).json({ fehler: 'Die Aufnahme ist zu groß.' });
      return;
    }
    const basis64 = audio.slice(AUDIO_ANFANG.length);
    let puffer;
    try { puffer = Buffer.from(basis64, 'base64'); } catch { puffer = null; }
    const angaben = puffer && puffer.length ? wavAngaben(puffer) : null;
    if (!angaben) {
      res.status(400).json({ fehler: 'Die Aufnahme hat nicht das erwartete Format (WAV, 16 Bit, mono). Nimm sie bitte noch einmal auf.' });
      return;
    }
    if (angaben.dauer < DAUER_MIN_S) {
      res.status(400).json({ fehler: 'Die Aufnahme ist zu kurz. Sprich bitte einen ganzen Satz.' });
      return;
    }
    if (angaben.dauer > DAUER_MAX_S) {
      res.status(400).json({ fehler: 'Die Aufnahme ist zu lang. Nimm höchstens 30 Sekunden auf.' });
      return;
    }

    /* ---------- 4. Schlüssel vom Server holen ---------- */
    const ollamaSchluessel = process.env.OLLAMA_API_KEY;
    if (!ollamaSchluessel) {
      res.status(503).json({ fehler: 'Die Spracherkennung ist noch nicht eingerichtet.' });
      return;
    }

    /* ---------- 5. Limit: erst Eintragen, dann Zählen ---------- */
    const kopf = {
      apikey: SUPABASE_KEY,
      Authorization: 'Bearer ' + ausweis,
      'Content-Type': 'application/json',
    };

    /* Eine neue Zähler-Zeile eintragen — ohne user_id, die Datenbank
       setzt die Besitzerin von selbst (default auth.uid()). */
    let eintragenAntwort;
    try {
      eintragenAntwort = await fetch(SUPABASE_URL + '/rest/v1/ki_nutzung', {
        method: 'POST',
        headers: kopf,
        body: '{}',
      });
    } catch {
      console.log('Supabase-Status: nicht erreichbar');
      res.status(503).json({ fehler: 'Die Spracherkennung ist gerade nicht erreichbar. Versuch es später noch einmal.' });
      return;
    }
    if (!eintragenAntwort.ok) {
      console.log('Supabase-Status: ' + eintragenAntwort.status);
      res.status(503).json({ fehler: 'Die Spracherkennung ist gerade nicht erreichbar. Versuch es später noch einmal.' });
      return;
    }

    /* Die eigenen Zeilen der letzten 24 Stunden zählen. Der Zeitpunkt
       vor 24 Stunden wandert als ISO-Text kodiert in die Adresse. */
    const vor24Stunden = new Date(Date.now() - ZEITFENSTER_MS).toISOString();
    const zaehlAdresse = SUPABASE_URL + '/rest/v1/ki_nutzung?select=id&erstellt=gte.' + encodeURIComponent(vor24Stunden);
    let zaehlAntwort;
    try {
      zaehlAntwort = await fetch(zaehlAdresse, {
        headers: {
          apikey: SUPABASE_KEY,
          Authorization: 'Bearer ' + ausweis,
          Prefer: 'count=exact',
        },
      });
    } catch {
      console.log('Supabase-Status: nicht erreichbar');
      res.status(503).json({ fehler: 'Die Spracherkennung ist gerade nicht erreichbar. Versuch es später noch einmal.' });
      return;
    }
    const bereich = zaehlAntwort.headers.get('content-range') || '';
    const zahlText = bereich.split('/')[1];
    const zahl = parseInt(zahlText, 10);
    if (!zaehlAntwort.ok || zahlText === undefined || zahlText === null || Number.isNaN(zahl)) {
      console.log('Supabase-Status: ' + zaehlAntwort.status);
      res.status(503).json({ fehler: 'Die Spracherkennung ist gerade nicht erreichbar. Versuch es später noch einmal.' });
      return;
    }
    if (zahl > LIMITE) {
      console.log('Supabase-Status: ' + zaehlAntwort.status);
      res.status(429).json({ fehler: 'Deine KI-Anfragen für die letzten 24 Stunden sind aufgebraucht. Versuch es später wieder.' });
      return;
    }

    /* ---------- 6. Die Spracherkennung fragen ---------- */
    /* Die Anfrage ist mehrteilig (multipart): Node bringt FormData und
       Blob von selbst mit — es wird nichts nachgeladen. Den Inhalt-Typ
       setzt fetch selbst (mit der nötigen Grenz-Markierung), darum
       steht hier nur der Schlüssel im Kopf. */
    const blob = new Blob([puffer], { type: 'audio/wav' });
    const formular = new FormData();
    formular.append('model', MODELL);
    formular.append('file', blob, 'aufnahme.wav');

    let kiAntwort;
    try {
      const antwortSteuerung = new AbortController();
      const abbruch = setTimeout(() => antwortSteuerung.abort(), ABBRUCH_MS);
      try {
        kiAntwort = await fetch(SPRACHE_URL, {
          method: 'POST',
          signal: antwortSteuerung.signal,
          headers: {
            Authorization: 'Bearer ' + ollamaSchluessel,
          },
          body: formular,
        });
      } finally {
        clearTimeout(abbruch);
      }
    } catch {
      console.log('Ollama-Status: nicht erreichbar');
      res.status(502).json({ fehler: 'Die Spracherkennung antwortet gerade nicht. Versuch es gleich noch einmal.' });
      return;
    }

    /* ---------- 7. Antwort auslesen ---------- */
    if (!kiAntwort.ok) {
      console.log('Ollama-Status: ' + kiAntwort.status);
      res.status(502).json({ fehler: 'Die Spracherkennung antwortet gerade nicht. Versuch es gleich noch einmal.' });
      return;
    }
    /* Regelfall: JSON mit einem Text-Feld ({ "text": "…" }). Klappt das
       Lesen nicht, wird der Körper als einfacher Text gelesen — beides
       kennt die Beschreibung des Endpunkts. Der erkannte Text selbst
       wird nie in die Konsole geschrieben. */
    let text = '';
    try {
      const nutzAntwort = await kiAntwort.json();
      text = nutzAntwort && typeof nutzAntwort.text === 'string' ? nutzAntwort.text : '';
    } catch {
      try { text = await kiAntwort.text(); } catch { text = ''; }
    }
    text = text.trim();
    if (!text) {
      console.log('Ollama-Status: leere Antwort');
      res.status(502).json({ fehler: 'Die Spracherkennung hat nichts verstanden. Sprich bitte etwas lauter und versuch es noch einmal.' });
      return;
    }
    if (text.length > TEXT_LAENGE) text = text.slice(0, TEXT_LAENGE);

    /* Zurück geht nur der erkannte Text — keine Aufnahme, kein Ausweis. */
    res.status(200).json({ text: text });
  } catch {
    console.log('Sprache-Funktion-Status: unerwarteter Fehler');
    res.status(502).json({ fehler: 'Die Spracherkennung antwortet gerade nicht. Versuch es gleich noch einmal.' });
  }
};
