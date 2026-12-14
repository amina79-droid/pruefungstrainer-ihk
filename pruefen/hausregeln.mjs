// pruefen/hausregeln.mjs — Prüfprogramm für die Hausregeln, gesehen
// als Fremder ohne Konto (Gast).
//
// Was es tut:
//   1. Liest SUPABASE_URL und den Publishable Key als Text aus config.js.
//      Andere Dateien liest es nicht, die .env schon gar nicht.
//   2. Spricht mit fetch direkt mit der REST-Schnittstelle von Supabase.
//      Als Kopf schickt es nur apikey — keinen Authorization-Kopf. So
//      ist die Anfrage für die Datenbank ein Gast (Rolle anon).
//   3. Prüft an der Tabelle notiz (der Eintrag-Tabelle aus datenbank.sql):
//        Lesen     — erwartet: erlaubt  (Hausregel: alle)
//        Eintragen — erwartet: verboten (Hausregel: nur Angemeldete)
//        Ändern    — erwartet: verboten (Hausregel: nur der Besitzer)
//        Löschen   — erwartet: verboten (Hausregel: nur der Besitzer)
//   Echte Einträge fasst es nie an: Ändern und Löschen gehen nur an
//   genau eine Zeile mit dem Text „Test von außen“ oder
//   „Test von außen (Gast)“, ausgewählt mit einem Filter auf ihre id.
//
// Aufruf (den führt die Nutzerin selbst aus):
//   node pruefen/hausregeln.mjs
// Exit-Codes: 0 = Alles richtig, 1 = FALSCH gefunden, 2 = Prüfung nicht möglich.

import { readFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

// ----- Die geprüfte Tabelle und die beiden Test-Texte -----
const TABELLE = 'notiz';        // die Eintrag-Tabelle aus datenbank.sql (nicht profile)
const TEXTSPALTE = 'notiz';     // die Spalte, die man in der App ausfüllt
const TEXT_KONTO_A = 'Test von außen';        // die Zeile von Konto A
const TEXT_GAST = 'Test von außen (Gast)';    // die Zeile, die der Gast anlegt

// ----- 1) config.js als Text lesen (nur diese eine Datei) -----
const configPfad = join(dirname(fileURLToPath(import.meta.url)), '..', 'config.js');
let configText = '';
try {
  configText = readFileSync(configPfad, 'utf8');
} catch {
  console.log('Kein Publishable Key in config.js. Dozent holen.');
  process.exit(2);
}
function wertAusConfig(name) {
  const muster = 'const\\s+' + name + '\\s*=\\s*(["\\\'])([^"\\\']*)\\1';
  const treffer = configText.match(new RegExp(muster));
  return treffer ? treffer[2] : '';
}
const SUPABASE_URL = wertAusConfig('SUPABASE_URL').replace(/\/+$/, '');
const SCHLUESSEL = wertAusConfig('SUPABASE_KEY');

// Ohne Publishable Key abbrechen — bevor irgendeine Anfrage geschickt wird.
if (!SCHLUESSEL.startsWith('sb_publishable_')) {
  console.log('Kein Publishable Key in config.js. Dozent holen.');
  process.exit(2);
}
if (!SUPABASE_URL) {
  console.log('Keine SUPABASE_URL in config.js. Dozent holen.');
  process.exit(2);
}
const REST = SUPABASE_URL + '/rest/v1';

if (typeof fetch !== 'function') {
  console.log('Prüfung nicht möglich: dieses Node kennt kein fetch (Node 18 oder neuer nötig).');
  process.exit(2);
}

// ----- 2) Eine Anfrage als Gast -----
// Als Kopf geht NUR apikey mit dem Publishable Key — kein Authorization-Kopf.
async function gastAnfrage(methode, url, extraKopf, koerper) {
  const kopf = { apikey: SCHLUESSEL, ...(extraKopf || {}) };
  if (koerper !== undefined) kopf['Content-Type'] = 'application/json';
  let antwort;
  try {
    antwort = await fetch(url, {
      method: methode,
      headers: kopf,
      body: koerper === undefined ? undefined : JSON.stringify(koerper),
    });
  } catch (fehler) {
    pruefungNichtMoeglich('keine Verbindung',
      fehler && fehler.message ? fehler.message : String(fehler));
  }
  const text = await antwort.text();
  let daten = null;
  if (text) {
    try { daten = JSON.parse(text); } catch { daten = null; }
  }
  return { status: antwort.status, daten: daten, text: text };
}

// ----- Hilfen zum Einordnen der Antworten (Regel 7) -----

// Der Fehler-Kode aus einer PostgREST-Antwort, falls einer drin steht.
function fehlerVon(antwort) {
  const kandidaten = Array.isArray(antwort.daten) ? antwort.daten : [antwort.daten];
  for (const k of kandidaten) {
    if (k && typeof k === 'object' && k.code) {
      return { code: String(k.code), meldung: typeof k.message === 'string' ? k.message : '' };
    }
  }
  return null;
}

// „verboten“ heißt NUR: eine leere Antwort (keine Zeile) oder ein
// Fehler mit dem Kode 42501 bei HTTP 401 oder 403.
function verboten(antwort) {
  const f = fehlerVon(antwort);
  if (f) return f.code === '42501' && (antwort.status === 401 || antwort.status === 403);
  return antwort.status >= 200 && antwort.status < 300 &&
         Array.isArray(antwort.daten) && antwort.daten.length === 0;
}

// Den Schlüssel nie anzeigen — falls eine Meldung ihn enthalten sollte.
function sanitisieren(text) {
  return SCHLUESSEL ? text.split(SCHLUESSEL).join('***') : text;
}

// Jeder andere Fehler (keine Verbindung, Invalid API key, Tabelle oder
// Spalte nicht gefunden, Pflichtfeld fehlt) heißt „Prüfung nicht
// möglich“: Kode und Meldung zeigen, nie „Alles richtig“, Exit-Code 2.
function pruefungNichtMoeglich(code, meldung) {
  console.log('Prüfung nicht möglich: ' + code + ' — ' + sanitisieren(String(meldung || 'unbekannte Meldung')));
  process.exit(2);
}

// Nach diesem Schritt ist die Antwort entweder gut gegangen oder ein
// erlaubtes „verboten“ — alles andere bricht mit Exit-Code 2 ab.
function sicherstellenPruefbar(antwort) {
  if (antwort.status >= 200 && antwort.status < 300) return;
  const f = fehlerVon(antwort);
  if (f && f.code === '42501' && (antwort.status === 401 || antwort.status === 403)) return;
  pruefungNichtMoeglich(f ? f.code : 'HTTP ' + antwort.status,
    f ? f.meldung : antwort.text.slice(0, 200));
}

// ----- Eine Zeile für eine Aktion ausgeben (Regel 9) -----
let falschZahl = 0;
let nichtGeprueftZahl = 0;
function melde(aktion, ergebnis, bewertung) {
  console.log(aktion + ': ' + ergebnis + (bewertung ? ' — ' + bewertung : ''));
}

console.log('Hausregel-Prüfung als Gast (ohne Anmeldung) — Tabelle ' + TABELLE);

// ----- 4) Lesen: höchstens 5 Zeilen. Hausregel „alle“ → Gast darf das. -----
const leseAntwort = await gastAnfrage('GET',
  REST + '/' + TABELLE + '?select=id,' + TEXTSPALTE + ',person_kennung&limit=5');
sicherstellenPruefbar(leseAntwort);
const leseZeilen = (!verboten(leseAntwort) && Array.isArray(leseAntwort.daten))
  ? leseAntwort.daten : [];
if (leseZeilen.length >= 1) {
  melde('Lesen', 'klappt', 'richtig');
} else {
  melde('Lesen', 'verboten', 'FALSCH');
  falschZahl++;
}
// Eine vorhandene Personen-Kennung für den Gast-Eintrag leihen (nie anzeigen),
// damit der Eintrag nicht an einem Fremdschlüssel hängen bleibt.
let gelieheneKennung = 'person-0000';
for (const zeile of leseZeilen) {
  if (zeile && typeof zeile.person_kennung === 'string' && zeile.person_kennung) {
    gelieheneKennung = zeile.person_kennung;
    break;
  }
}

// ----- 5) Eintragen: eine eigene Zeile. Hausregel „nur Angemeldete“ →
// für den Gast verboten; klappt es trotzdem, ist das FALSCH. -----
const insertAntwort = await gastAnfrage('POST', REST + '/' + TABELLE,
  { Prefer: 'return=minimal' },
  { person_kennung: gelieheneKennung, thema: 'breakeven', notiz: TEXT_GAST });
sicherstellenPruefbar(insertAntwort);
let gastZeileExistiert = insertAntwort.status >= 200 && insertAntwort.status < 300;
if (gastZeileExistiert) {
  melde('Eintragen', 'klappt', 'FALSCH');
  falschZahl++;
} else {
  melde('Eintragen', 'verboten', 'richtig');
}

// ----- 6) Die id für Ändern und Löschen vorher holen — mit einem Filter
// auf den Text: zuerst die Gast-Zeile, sonst die Zeile von Konto A.
// Nie die kleinste id, nie ohne Filter, nie eine andere Zeile. -----
async function testZeileFinden() {
  for (const text of [TEXT_GAST, TEXT_KONTO_A]) {
    const url = REST + '/' + TABELLE + '?select=id&' + TEXTSPALTE +
      '=eq.' + encodeURIComponent(text) + '&limit=1';
    const antwort = await gastAnfrage('GET', url);
    if (fehlerVon(antwort)) return null;   // Gast darf (hier) nicht lesen
    if (Array.isArray(antwort.daten) && antwort.daten.length >= 1) {
      return { id: antwort.daten[0].id, text: text };
    }
  }
  return null;
}
const testZeile = await testZeileFinden();

// Ändern: ein Feld auf den Wert, den es schon hat (der Text ist ja der
// Filter gewesen), nur an dieser einen id, mit return=representation.
if (!testZeile) {
  melde('Ändern', 'nicht geprüft', 'Prüf das mit Konto B in der App.');
  nichtGeprueftZahl++;
} else {
  const aendernAntwort = await gastAnfrage('PATCH',
    REST + '/' + TABELLE + '?id=eq.' + encodeURIComponent(testZeile.id),
    { Prefer: 'return=representation' },
    { [TEXTSPALTE]: testZeile.text });
  sicherstellenPruefbar(aendernAntwort);
  if (verboten(aendernAntwort)) {
    melde('Ändern', 'verboten', 'richtig');
  } else {
    melde('Ändern', 'klappt', 'FALSCH');
    falschZahl++;
  }
}

// Löschen: ebenfalls nur an genau diese eine id.
let kontoAZeileGeloescht = false;
if (!testZeile) {
  melde('Löschen', 'nicht geprüft', 'Prüf das mit Konto B in der App.');
  nichtGeprueftZahl++;
} else {
  const loeschAntwort = await gastAnfrage('DELETE',
    REST + '/' + TABELLE + '?id=eq.' + encodeURIComponent(testZeile.id),
    { Prefer: 'return=representation' });
  sicherstellenPruefbar(loeschAntwort);
  if (verboten(loeschAntwort)) {
    melde('Löschen', 'verboten', 'richtig');
  } else {
    melde('Löschen', 'klappt', 'FALSCH');
    falschZahl++;
    if (testZeile.text === TEXT_KONTO_A) kontoAZeileGeloescht = true;
  }
}

// Steht die Gast-Zeile am Ende noch in der Tabelle? Nachfragen ist
// genauer als raten — die Nachfrage geht nur, wenn der Gast lesen darf.
const gastCheck = await gastAnfrage('GET',
  REST + '/' + TABELLE + '?select=id&' + TEXTSPALTE + '=eq.' +
  encodeURIComponent(TEXT_GAST) + '&limit=1');
if (!fehlerVon(gastCheck) && Array.isArray(gastCheck.daten)) {
  gastZeileExistiert = gastCheck.daten.length >= 1;
}

// ----- 9) Hinweise zu zurückgebliebenen Test-Zeilen -----
if (gastZeileExistiert) {
  console.log('Lösch die Zeile „' + TEXT_GAST + '“ im Table Editor.');
}
if (kontoAZeileGeloescht) {
  console.log('Leg „' + TEXT_KONTO_A + '“ mit Konto A neu an.');
}

// ----- 10) Das Fazit -----
if (falschZahl > 0) {
  console.log('Achtung: ' + falschZahl + ' Fehler');
  process.exit(1);
}
console.log(nichtGeprueftZahl > 0
  ? 'Alles richtig (' + nichtGeprueftZahl + ' nicht geprüft)'
  : 'Alles richtig');
