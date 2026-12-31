/* ================================================================
   logik.js — der reine Rechen- und Prüfteil der App
   ================================================================
   Diese Datei enthält alle Teile der App, die nur rechnen oder
   prüfen: Eingaben ins deutsche Zahlenformat lesen, Antworten
   bewerten (Ampel, Punkte, Schlüsselwörter), Zeiten und Datums-
   angaben lesbar formatieren und den Rechenweg des Taschenrechners
   zerlegen und ausrechnen.

   Regeln für diese Datei (bewusst festgeschrieben):
   - Sie benutzt KEIN document, window, localStorage, fetch und
     keinen Datenbank-Zugriff (Supabase). So bleibt sie im Browser
     und in den automatischen Tests (node --test) identisch lauffähig.
   - Der KI-Helfer api/ki.js bleibt genau wie er ist — hierher
     gehört nichts daraus.
   - Zeitangaben brauchen keinen „heute"-Wert: Es wird nie der
     heutige Tag gelesen, nur übergebene Zahlen und Texte geformt.

   Zwei Enden nutzen diese Datei:
   1. Die automatischen Tests importieren die Funktionen mit
      import { ... } from '../logik.js'  (jede Funktion hat export).
   2. Die App im Browser lädt sie mit <script type="module">.
      Weil die eingebetteten Skripte und die onclick-Aufrufe im
      HTML die Funktionen als normale Namen ansprechen, stellt
      diese Datei sie am Ende einmal am globalThis bereit. Ohne
      diesen kleinen Übergang sähe die App die Funktionen nicht.
   ================================================================ */

/* ---------- Eingaben nach deutschem Zahlenformat lesen ---------- */

/* Liest einen eingesetzten Text als Zahl: Leerzeichen und das
   Euro-Zeichen fallen weg, der Punkt gilt als Tausender-Trenner und
   das Komma als Nachkomme-Zeichen. Versteht es nichts, kommt NaN
   zurück — null und undefined zählen ebenfalls als unverständlich. */
export function zuZahl(text){
  if (text === null || text === undefined) return NaN;
  var t = String(text).trim().replace(/\s|€/g, '');
  t = t.replace(/\./g, '').replace(',', '.');   /* Punkte = Tausender, Komma = Nachkommastelle */
  if (t === '' || t === '-') return NaN;
  var z = Number(t);
  return isNaN(z) ? NaN : z;
}

/* ---------- Bewertung einer Zahlenantwort ---------- */

/* Vergleicht die eingesetzte Zahl mit dem richtigen Wert:
   'ok' = innerhalb der Toleranz, 'nah' = bis zu fünfmal der Toleranz,
   'nein' = weiter weg oder unverständlich (NaN). */
export function pruefen(zielWert, istWert, toleranz){
  if (isNaN(istWert)) return 'nein';
  var abstand = Math.abs(istWert - zielWert);
  if (abstand <= toleranz) return 'ok';
  if (abstand <= toleranz * 5) return 'nah';
  return 'nein';
}

/* Die Punkte zu einem Ampel-Ergebnis: 'ok' gibt die vollen Punkte,
   'nah' die (kaufmännisch gerundete) Hälfte, 'nein' nichts. */
export function punkteFuer(ergebnis, vollePunkte){
  if (ergebnis === 'ok') return vollePunkte;
  if (ergebnis === 'nah') return Math.round(vollePunkte / 2);
  return 0;
}

/* ---------- Bewertung einer Textantwort über Schlüsselwörter ----------
   Der Text einer Freitext-Antwort wird gegen eine Liste kleiner
   Stichworte gelesen (Groß- und Kleinschreibung egal, jedes Stichwort
   zählt nur einmal). Raus kommen das Ampel-Ergebnis ('ok' ab drei
   Stichworten, 'nah' ab einem, sonst 'nein') und die gefundenen
   Stichworte — die App baut daraus ihre Hinweise. */
export function textBewerten(antwortText, schluessel){
  var text = String(antwortText || '').toLowerCase();
  var treffer = [];
  schluessel.forEach(function(wort){
    if (text.indexOf(wort) !== -1 && treffer.indexOf(wort) === -1) treffer.push(wort);
  });
  var ergebnis;
  if (treffer.length >= 3) ergebnis = 'ok';
  else if (treffer.length >= 1) ergebnis = 'nah';
  else ergebnis = 'nein';
  return { ergebnis: ergebnis, treffer: treffer };
}

/* ---------- Einen Notiz-Einsatz prüfen ---------- */

/* Prüft den rohen Text aus dem Notiz-Feld, bevor etwas eingetragen wird:
   Ränder-Leerzeichen fallen weg (ok = true, text = der saubere Text).
   Ergibt der Einsatz nur Leerraum (Leerzeichen, nichts), wird nichts
   eingetragen (ok = false) — so entsteht nie ein leerer Eintrag. */
export function notizTextPruefen(rohText){
  var text = String(rohText == null ? '' : rohText).trim();
  return { ok: text !== '', text: text };
}

/* ---------- Zeiten und Datumsangaben lesbar machen ---------- */

/* Sekunden als Minuten:Sekunden mit führenden Nullen — so zeigt die
   Stoppuhr die Zeit (59 → 00:59). Läuft die Zeit über eine Stunde
   hinaus, zählen die Minuten einfach weiter (3600 → 60:00),
   genau wie bisher. */
export function uhrFormat(sekunden){
  var m = String(Math.floor(sekunden / 60)).padStart(2, '0');
  var s = String(sekunden % 60).padStart(2, '0');
  return m + ':' + s;
}

/* ================================================================
   uhrAusStand — die Zeit aus einem gespeicherten Stand lesen
   ================================================================
   Fehler 27.12.2026: Die Stoppuhr lief bei jedem Öffnen der App von
   selbst weiter, wenn sie beim letzten Speichern lief (der Stand
   merkt sich „uhrLaeuft" und die laufende Uhr speichert sich ständig
   selbst — ein Kreislauf). Die Uhr darf aber NUR durch die Person
   selbst anlaufen: Knopf „▶ Start" oder das erste Tippen in ein
   Antwortfeld (SPEC, Idee 1).

   Diese Funktion liest deshalb aus dem Stand NUR die Sekunden und
   wirft die Uhr nie von selbst an — der Zustand „läuft" wird
   bewusst ignoriert und verworfen. */
export function uhrAusStand(stand){
  var zeit = (stand && typeof stand === 'object' && !Array.isArray(stand))
    ? stand.uhr : null;
  if (typeof zeit !== 'number' || !isFinite(zeit) || zeit < 0) return 0;
  return Math.floor(zeit);
}

/* Datum und Uhrzeit für einen Eintrag lesbar in deutscher Schreibweise
   (01.03.2026, 12:34). Versteht es den Einsatztext nicht, kommt ein
   leerer Text zurück. Drehen kann JavaScript unmögliche Angaben auch
   still weiter (31.04. wird zum 01.05.) — die Rundlauf-Prüfung unten
   sieht das und gibt ebenfalls einen leeren Text zurück. */
export function notizDatum(wert){
  var text = String(wert == null ? '' : wert).trim();
  var teile = text.match(/^(\d{4})-(\d{2})-(\d{2})([T ].*)?$/);
  var zeitpunkt = new Date(text);
  if (!zeitpunkt.getTime()) return '';
  /* Rundlauf-Prüfung: Stimmen Jahr, Monat und Tag der Eingabe mit der
     gelesenen Zeit überein? Nur bei Angaben ohne Zeit-Zone — bei …+00
     oder …Z zählt die Anzeige die Ortszeit, und der Datum-Vorspann darf
     davon abweichen (so war es bisher, daran ändert sich nichts). */
  if (teile && !/[zZ]$|[+\-]\d{2}:?\d{2}$/.test(teile[4] || '')){
    if (Number(teile[1]) !== zeitpunkt.getFullYear() ||
        Number(teile[2]) !== zeitpunkt.getMonth() + 1 ||
        Number(teile[3]) !== zeitpunkt.getDate()) return '';
  }
  return zeitpunkt.toLocaleDateString('de-DE', { day: '2-digit', month: '2-digit', year: 'numeric' }) +
         ', ' + zeitpunkt.toLocaleTimeString('de-DE', { hour: '2-digit', minute: '2-digit' });
}

/* ---------- Taschenrechner — der reine Rechen-Teil ----------
   Diese Funktionen formen nur Zeichenketten und Zahlen. Alles, was
   ins Bild schreibt (Anzeige, Verlauf, Lager-Zeile), bleibt in der
   App; der Rechner-Block übergibt der Auswertung nur seine Variablen
   A bis F als einfaches Objekt {A: 0, B: 0, …}. */

/* Die Variablen-Tasten A bis F des Taschenrechners. */
export const variablenTasten = ['A','B','C','D','E','F'];

/* Die Tasten-Zeilen als HTML-Raster bauen (eine Zeichenkette, die die
   App in den Rechner-Block einsetzt). */
export function trZeile(tasten, klasse){
  var html = '<div class="' + klasse + '">';
  tasten.forEach(function(k){
    html += '<button type="button"' +
            (k.k ? ' class="' + k.k + '"' : ' class="sp"') +
            (k.w ? ' style="grid-column:span ' + k.w + ';"' : '') +
            '>' + k.t + '</button>';
  });
  return html + '</div>';
}

/* Fehlende Klammern am Ende ergänzen (Casio macht das beim = genauso). */
export function trAuto(s){
  var offen = 0;
  for (var i = 0; i < s.length; i++){
    if (s[i] === '(') offen++;
    else if (s[i] === ')') offen--;
  }
  while (offen > 0){ s += ')'; offen--; }
  return s;
}

/* Internen Rechenweg (Punkt als Komma) fürs Display in deutsche Schreibweise
   bringen: Komma als Dezimaltrennzeichen, Punkte als Tausendertrennzeichen. */
export function trSichtbar(s){
  if (!s) return '0';
  var out = '', i = 0;
  while (i < s.length){
    var zeichen = s[i];
    if (zeichen >= '0' && zeichen <= '9'){
      var m = s.slice(i).match(/^[0-9]+(\.[0-9]*)?/);
      var zahl = m ? m[0] : '';
      var teile = zahl.split('.');
      var ganz = teile[0].replace(/\B(?=(\d{3})+(?!\d))/g, '.');
      out += ganz + (teile.length > 1 ? ',' + teile[1] : '');
      i += zahl.length;
    } else {
      out += (zeichen === '*' ? '×' : zeichen === '/' ? '÷' : zeichen);
      i++;
    }
  }
  return out;
}

/* Zahl fürs Display hübsch formatieren (deutsch, mit Komma).
   n = feste Nachkommastellen ('0' bis '4') oder '' für automatisch. */
export function trFormat(z, n){
  if (!isFinite(z)) return 'Fehler';
  if (n){   /* n ist '0', '1', '2', '3' oder '4' */
    var k = parseInt(n, 10);
    z = Math.round((z + Number.EPSILON) * Math.pow(10, k)) / Math.pow(10, k);
    if (z === 0) z = 0;   /* aus -0 wird 0 */
    return z.toLocaleString('de-DE', {minimumFractionDigits: k, maximumFractionDigits: k});
  }
  return parseFloat(z.toPrecision(12)).toLocaleString('de-DE', {maximumFractionDigits: 8});
}

/* Der Rechenweg in Zeichenketten (Token) zerlegen. */
export function trTokens(s){
  var liste = [], i = 0;
  while (i < s.length){
    if (s.startsWith('log(', i)){ liste.push({t:'f', v:'log'}); i += 4; continue; }
    if (s.startsWith('ln(',  i)){ liste.push({t:'f', v:'ln'});  i += 3; continue; }
    if (s.startsWith('√(',   i)){ liste.push({t:'f', v:'sqrt'}); i += 2; continue; }
    var c = s[i];
    if (c >= '0' && c <= '9'){
      var m = s.slice(i).match(/^[0-9]+(\.[0-9]*)?/);
      liste.push({t:'n', v: parseFloat(m[0])});
      i += m[0].length;
      continue;
    }
    if ('()'.indexOf(c) >= 0 || c === '%'){ liste.push({t:c, v:c}); i++; continue; }
    if ('+-*/^'.indexOf(c) >= 0){ liste.push({t:'o', v:c}); i++; continue; }
    if (variablenTasten.indexOf(c) >= 0){ liste.push({t:'v', v:c}); i++; continue; }
    throw new Error('unbekanntes Zeichen: ' + c);
  }
  return liste;
}

/* Den Rechenweg ausrechnen — mit richtigem Punktvor-Strich:
   Klammern, dann Wurzeln/Potenzen/Logarithmen, dann × ÷, dann + −.
   Bei + und − hat % dort die Casio-Bedeutung:  a + 15 %  rechnet a + a·15/100,
   bei × und ÷ (und allein) wird der Prozentsatz durch 100 geteilt.
   vars ist das Variablen-Fach des Rechners ({A: 0, B: 0, …}). */
export function trEval(s, vars){
  vars = vars || {};
  var tk = trTokens(s), p = 0;
  function ist(t, v){ var k = tk[p]; return !!k && k.t === t && (v === undefined || k.v === v); }
  /* x.p heißt: x wurde als Prozentzahl gemeint — wird genau einmal durch
     100 geteilt, sobald das Rechenzeichen festlegt, wie 15 % zu lesen ist. */
  function norm(x){ if (x.p){ x.v = x.v / 100; x.p = false; } return x; }
  function adder(){
    var l = mul();
    while (ist('o','+') || ist('o','-')){
      var op = tk[p++].v, re = mul();
      if (re.p){ re.v = l.v * re.v / 100; re.p = false; }   /* a + 15 % = a + a·15/100 */
      l = {v: op === '+' ? norm(l).v + re.v : norm(l).v - re.v, p:false};
    }
    return l;
  }
  function mul(){
    var l = vorzeichen();
    for (;;){
      if (ist('o','*') || ist('o','/')){
        var op = tk[p++].v, re = norm(vorzeichen()); l = norm(l);
        l = {v: op === '*' ? l.v * re.v : (re.v === 0 ? NaN : l.v / re.v), p:false};
      } else if (ist('(') || ist('f') || ist('v')){
        /* 2(3+4) — das Mal-Zeichen zwischen Zahl und Klammer darf entfallen. */
        var re2 = norm(vorzeichen()); l = norm(l);
        l = {v: l.v * re2.v, p:false};
      } else return l;
    }
  }
  function vorzeichen(){
    if (ist('o','-')){ p++; var x = vorzeichen(); return {v: -x.v, p: x.p}; }
    return hoch();
  }
  /* Hoch (^) bindet stärker als das Vorzeichen: −3² ist −9.
     Rechts darf wieder ein Vorzeichen folgen (2^−2) — dadurch ist
     2^3^2 rechts-seitig: erst 3², dann 2 hoch das. */
  function hoch(){
    var l = nachher();
    if (ist('o','^')){
      p++;
      var re = vorzeichen();
      return {v: Math.pow(norm(l).v, norm(re).v), p:false};
    }
    return l;
  }
  function nachher(){
    var x = grund();
    if (ist('%')){ p++; x.p = true; }
    return x;
  }
  function grund(){
    var k = tk[p];
    if (!k) throw new Error('Zahl fehlt');
    if (k.t === 'n'){ p++; return {v: k.v, p:false}; }
    if (k.t === 'v'){ p++; return {v: vars[k.v], p:false}; }
    if (k.t === '('){ p++; var x = adder(); if (!ist(')')) throw new Error('Klammer fehlt'); p++; return {v: x.v, p: x.p}; }
    if (k.t === 'f'){
      p++;
      var a = adder(); if (ist(')')) p++;   /* Klammer darf auch offen bleiben */
      return {v: k.v === 'sqrt' ? Math.sqrt(a.v) : k.v === 'log' ? Math.log10(a.v) : Math.log(a.v), p:false};
    }
    throw new Error('unerwartetes Zeichen');
  }
  var erg = adder();
  if (p !== tk.length) throw new Error('unverbrauchte Reste');
  return norm(erg).v;
}

/* Rücktaste löscht ganze Zeichen-Paare (log( , ln( , 1/( , √() — nicht einzeln. */
export function trLoescheEnde(s){
  var paare = ['log(', 'ln(', '1/(', '√('];
  for (var j = 0; j < paare.length; j++){
    if (s.slice(-paare[j].length) === paare[j]) return s.slice(0, -paare[j].length);
  }
  return s.slice(0, -1);
}

/* ================================================================
   fehlerText — aus einem Fehler ein kurzer freundlicher Satz
   ================================================================
   Fehler von Supabase und vom Netz (Objekt oder Zeichenkette)
   werden durchgereicht; raus kommt immer ein kurzer Satz in
   einfacher Sprache für die Anzeige. Technische Details (Codes,
   Klartexte) und Schlüssel werden nie durchgereicht — die Anzeige
   zeigt nur diese festen Sätze. */

/* Kennzeichen (kleingeschrieben verglichen), nach Fall sortiert. */
var FEHLER_VERBINDUNG = ['fetch failed', 'failed to fetch', 'networkerror',
  'network request failed', 'load failed'];
var FEHLER_ZEIT = ['abort', 'timeout', 'timed out'];
var FEHLER_HAUSREGEL = ['42501', 'insufficient_privilege', 'row-level security',
  'row-level_security', 'permission denied'];
var FEHLER_EINGABE = ['22p02', '23514', '23502', '23503', '23505', '22001',
  '22003', 'invalid input syntax', 'check violation', 'not-null violation',
  'violates', 'invalid_text_representation', 'value too long',
  'division by zero', 'value out of range', 'out of range'];
var FEHLER_DB_NICHT_ERREICHBAR = ['connection refused', 'closed',
  'max_connections', 'too many connections', 'paused', 'pausiert'];

/* Passt eines der Kennzeichen (kleingeschrieben verglichen)? */
function fehlerKennzeichen(text, liste){
  var t = String(text || '').toLowerCase();
  for (var i = 0; i < liste.length; i++){
    if (t.indexOf(liste[i]) !== -1) return true;
  }
  return false;
}

export function fehlerText(fehler){
  /* Schlüssel niemals anzeigen: Enthält der Klartext etwas Schlüssel-
     artiges, kommt sofort der allgemeine Satz. */
  var klartext = '';
  if (typeof fehler === 'string') klartext = fehler;
  else if (fehler instanceof Error) klartext = fehler.message || '';
  else if (fehler && typeof fehler === 'object'){
    klartext = String(fehler.message || fehler.error_description || fehler.hint || '');
  }
  if (/\b(sb_secret_|service_role|eyJ[A-Za-z0-9_-]{10,})/.test(klartext)){
    return 'Das hat nicht geklappt. Versuch es gleich nochmal.';
  }

  var name = (fehler && fehler.name) ? String(fehler.name).toLowerCase() : '';
  var code = (fehler && typeof fehler === 'object')
    ? String(fehler.code || fehler.error_code || '').toLowerCase() : '';

  /* 1) Keine Verbindung — Netz weg oder Anfrage kam nicht durch. */
  if (fehlerKennzeichen(klartext, FEHLER_VERBINDUNG)){
    return 'Keine Verbindung. Prüfe dein Internet und versuch es gleich nochmal.';
  }
  /* 2) Zu lange gedauert — Timeout, abgebrochene Anfrage (AbortError). */
  if (fehlerKennzeichen(klartext, FEHLER_ZEIT) || name === 'aborterror'){
    return 'Das hat zu lange gedauert. Versuch es gleich nochmal.';
  }
  /* 3) Datenbank antwortet nicht — zu viele Verbindungen, pausiert, … */
  if (fehlerKennzeichen(klartext, FEHLER_DB_NICHT_ERREICHBAR)){
    return 'Die Datenbank antwortet gerade nicht. Versuch es gleich nochmal.';
  }
  /* 4) Hausregel — die Datenbank verbietet das (Zeile gehört nicht dir). */
  if (fehlerKennzeichen(code + ' ' + klartext, FEHLER_HAUSREGEL)){
    return 'Das darfst du nicht. Die Hausregeln erlauben das nicht.';
  }
  /* 5) Eingabe ungültig — falsches Format, zu lang, Regel verletzt. */
  if (fehlerKennzeichen(code + ' ' + klartext, FEHLER_EINGABE)){
    return 'Eingabe ungültig. Prüfe, was du eingetragen hast, und versuch es gleich nochmal.';
  }
  /* 6) Alles andere — auch nichts da oder etwas ganz Unbekanntes. */
  return 'Das hat nicht geklappt. Versuch es gleich nochmal.';
}

/* ================================================================
   Nachprüfen, was die Datenbank verspricht (zweite Sicherung)
   ================================================================
   Sortierung und Besitz-Filter wohn in der Datenbank — die App
   prüft die Antwort nach, bevor sie die Liste zeigt. Beide
   Funktionen arbeiten nur mit übergebenen Zeilen und Kennungen;
   sie lesen nichts von selbst und fragen nichts nach. */

/* Zeilen für die Liste ordnen: neueste zuerst (created_at), bei
   gleicher Zeit die größere id zuerst (so ordnet auch die Daten-
   bank). Die Zeilen selbst bleiben unverändert; es kommt eine
   neue geordnete Liste zurück. */
export function listeSortieren(zeilen){
  return (zeilen || []).slice().sort(function(a, b){
    var ta = new Date(a.created_at).getTime() || 0;
    var tb = new Date(b.created_at).getTime() || 0;
    if (ta !== tb) return tb - ta;                     /* neueste zuerst */
    return (Number(b.id) || 0) - (Number(a.id) || 0);  /* gleiche Zeit: größere id zuerst */
  });
}

/* Zeilen für „Nur meine": nur die mit passender Kontokennung
   (user_id) bzw. Geräte-Kennung (person_kennung) bleiben.
   Angemeldet zählt user_id, sonst person_kennung — wie bei den
   Hausregeln. Ist keine Kennung da, bleibt alles ungefiltert. */
export function nurMeineZeilen(zeilen, eigenerId, eigeneKennung){
  return (zeilen || []).filter(function(zeile){
    if (eigenerId) return zeile.user_id === eigenerId;
    if (eigeneKennung) return zeile.person_kennung === eigeneKennung;
    return true;
  });
}

/* ================================================================
   KI-Rückmeldungen im Übungsstand (seit 14. Dezember 2026)
   ================================================================
   Die Rückmeldungen der „🤖 KI fragen"-Knöpfe wandern mit in den
   Übungsstand (Teil „ki" im JSON der Spalte stand). Gespeichert
   werden nur fertige, gelungene Antworten — „Die KI denkt …" und
   Fehler-Meldungen werden nie gemerkt. Beide Funktionen arbeiten
   nur mit übergebenen Kästen; sie lesen nichts von selbst, fragen
   nichts nach und berühren keinen Bildschirm. */

/* Kästen aus der Seite auswerten: Nur Kästen mit dem Zeichen „ok" und
   nicht-leerem Text bleiben; Rand-Leerzeichen fallen weg, Farbe und
   Sichtbarkeit werden aufgeräumt. Es kommt ein neues Objekt zurück —
   die Eingabe bleibt unverändert. */
export function kiKaestenSammeln(kaesten){
  var erg = {};
  Object.keys(kaesten || {}).forEach(function(teil){
    var kasten = kaesten[teil] || {};
    if (!kasten.ok) return;                        /* denkt, Fehler oder nie gefragt */
    var text = (typeof kasten.text === 'string') ? kasten.text.trim() : '';
    if (text === '') return;                       /* nichts zu zeigen — nichts merken */
    erg[teil] = { text: text, farbe: kasten.farbe || '', sichtbar: !!kasten.sichtbar };
  });
  return erg;
}

/* Gespeicherte Kästen zurück auf die Seite bringen: Für jeden gültigen
   Eintrag ruft diese Funktion setzen(teil, werte) auf — die Seite selbst
   bleibt hier außen vor (kein Bildschirm in logik.js). Rückgabe: wie
   viele Kästen angewendet wurden. Fehlt sichtbar, gilt „sichtbar“. */
export function kiKaestenAnwenden(gespeichert, setzen){
  if (typeof setzen !== 'function') return 0;
  var zahl = 0;
  Object.keys(gespeichert || {}).forEach(function(teil){
    var kasten = gespeichert[teil] || {};
    var text = (typeof kasten.text === 'string') ? kasten.text.trim() : '';
    if (text === '') return;
    setzen(teil, { text: text, farbe: kasten.farbe || '', sichtbar: kasten.sichtbar !== false });
    zahl += 1;
  });
  return zahl;
}

/* ---------- Barwert: eine Zahlung aus der Zukunft auf heute abzinsen ---------- */

/* Die erste Rechnung des neuen Themas „Finanzierung und Investition“
   (dynamische Investitionsrechnung): Was ist eine Zahlung, die in
   n Jahren kommt, **heute** wert — wenn der Zins p % im Jahr beträgt?
   Der Zahlungs-Text wird mit zuZahl gelesen (deutsches Zahlenformat:
   „10.000 €“ → 10000). Der Zins kommt als Zahl in Prozent (25 heißt
   25 %), die Laufzeit als Zahl der Jahre. Bei Zins 0 bleibt die
   Zahlung, wie sie ist; eine unverständliche Zahlung gibt NaN. */
export function barwert(zahlungsText, zinsProzent, jahre){
  var zahlung = zuZahl(zahlungsText);
  if (Number.isNaN(zahlung)) return NaN;
  var faktor = 1 + (zinsProzent || 0) / 100;
  return zahlung / Math.pow(faktor, jahre || 0);
}

/* ---------- Kapitalwert: lohnt sich die Investition? ---------- */

/* Die zweite Rechnung des neuen Themas „Finanzierung und Investition“:
   die Barwerte aller künftigen Rückflüsse zusammenzählen und davon die
   Anfangs-Auszahlung abziehen. Ein positiver Kapitalwert heißt: Die
   Investition bringt mehr als der Zins verlangt — sie lohnt sich.
   Null heißt genau die verlangte Verzinsung, negativ lohnt sich nicht.
   Die Rückflüsse kommen als Liste von Texten, einer je Jahr — die
   erste Zahl gehört zu Jahr 1. Ist eine Zahl unverständlich oder die
   Liste leer oder fehlend, kommt NaN zurück. */
export function kapitalwert(auszahlungText, rueckflussTexte, zinsProzent){
  var auszahlung = zuZahl(auszahlungText);
  if (Number.isNaN(auszahlung)) return NaN;
  if (!Array.isArray(rueckflussTexte) || rueckflussTexte.length === 0) return NaN;
  var summe = 0;
  for (var i = 0; i < rueckflussTexte.length; i++){
    var b = barwert(rueckflussTexte[i], zinsProzent, i + 1);
    if (Number.isNaN(b)) return NaN;
    summe += b;
  }
  return summe - auszahlung;
}

/* ---------- Optimale Bestellmenge: wie viel gleichzeitig bestellen? ---------- */

/* Die erste Rechnung des Themas „Material, Produktion und Absatz“
   (Etappe 3): Mit der Bestellmengen-Formel stellt man die Kosten gegeneinander
   — viele kleine Bestellungen (viele Bestellkosten) oder wenige große
   (hohes Lager)? Die günstigste Menge liegt in der Mitte:

       optimale Bestellmenge =
         Wurzel aus ( 2 × Bestellkosten × Jahresbedarf
                      ÷ (Stückpreis × Lagerhaltungssatz) )

   Alle vier Eingaben kommen als Texte aus der App und werden mit zuZahl
   gelesen (deutsches Zahlenformat, „1.800“ → 1800). Der Lagerhaltungssatz
   kommt als Prozent-Zahl („10“ heißt 10 %, „12,5“ heißt 12,5 %).
   Das Ergebnis wird auf eine Nachkomma-Stelle kaufmännisch gerundet —
   mehr Stellen verspricht die Formel nicht.
   Unverständliche Eingaben geben NaN. Auch unmögliche Werte geben NaN:
   Lagerhaltungssatz 0 % oder weniger (die Formel würde durch null teilen)
   sowie negativer Jahresbedarf oder negativer Stückpreis (eine negative
   Menge zu bestellen ergibt keinen Sinn). Bestellkosten 0 € ist erlaubt
   und ergibt ehrlich 0. */
export function optimaleBestellmenge(bestellkostenText, bedarfText, preisText, lagerProzentText){
  var kosten = zuZahl(bestellkostenText);
  var bedarf = zuZahl(bedarfText);
  var preis = zuZahl(preisText);
  var satz = zuZahl(lagerProzentText);
  if (Number.isNaN(kosten) || Number.isNaN(bedarf) || Number.isNaN(preis) || Number.isNaN(satz)) return NaN;
  if (satz <= 0 || bedarf < 0 || preis < 0) return NaN;
  var mengenQuadrat = (2 * kosten * bedarf) / (preis * (satz / 100));
  var menge = Math.sqrt(mengenQuadrat);
  return Math.round(menge * 10) / 10;
}

/* ================================================================
   Foto wählen — die reinen Prüf-Teile (20. Dezember 2026)
   ================================================================
   Die Idee „Bilder und Stimme“ (SPEC.md Abschnitt 10): Ein Foto einer
   handschriftlichen Lösung wird im Browser verkleinert und als Probe
   gezeigt — noch ganz ohne KI. Diese Funktionen prüfen nur; sie
   brauchen kein document, window oder fetch und bleiben damit im
   Browser und in den automatischen Tests identisch lauffähig. */

/* Die Grenzen der Foto-Wahl, in Klartext für Hinweis und Tests. */
var FOTO_GROESSE_MAX = 15 * 1024 * 1024;   /* 15 MB als Bytes */
var FOTO_KANTE_MAX = 1024;                 /* längste Seite nach dem Verkleinern */

/* Prüft eine gewählte Datei nach den Regeln der Foto-Wahl. Gegeben:
   - name: der Datei-Name (oder leer, wenn die Datei keinen hat)
   - groesse: die Datei-Größe in Bytes (oder null/undefined, wenn das
     Gerät sie nicht sagt)
   - art: der Datei-Typ (datei.type, z. B. „image/jpeg") — oder leer,
     wenn das Gerät keinen nennt (dann entscheidet später das Öffnen)
   Raus kommt null, wenn die Datei in Ordnung ist (darf weitergehen),
   sonst ein freundlicher deutscher Satz für die Meldung-Box. */
export function fotoPruefen(name, groesse, art){
  var istLeer = (name === null || name === undefined || name === '') &&
    (groesse === null || groesse === undefined);
  if (istLeer) return 'Das hat nicht geklappt — bitte wähle ein Foto aus.';
  if (groesse !== null && groesse !== undefined &&
      (typeof groesse !== 'number' || Number.isNaN(groesse) || groesse < 0)) {
    return 'Das hat nicht geklappt — bitte wähle ein Foto aus.';
  }
  if (art !== null && art !== undefined && art !== '' &&
      String(art).toLowerCase().indexOf('image/') !== 0) {
    return 'Das ist kein Bild — bitte wähle eine Foto-Datei (JPG oder PNG).';
  }
  if (groesse > FOTO_GROESSE_MAX) {
    return 'Dieses Foto ist zu groß (über 15 MB). ' +
      'Mach das Foto bitte noch einmal — meistens reicht es, näher ans Blatt zu gehen.';
  }
  return null;
}

/* Rechnet die KB-Angabe für die Größen-Zeile aus. Gegeben ist die
   Base64-Zeichenkette aus canvas.toDataURL — die Länge der Zeichenkette
   ist ein ehrliches Maß für die Größe der Zeichenkette (ungefähr die
   Bytes des Bildes, denn Base64 nutzt 4 Zeichen je 3 Bytes). */
export function fotoKb(text){
  if (!text || typeof text !== 'string') return 0;
  var kommaStelle = text.indexOf(',');
  var basis = kommaStelle === -1 ? text.length : text.length - kommaStelle - 1;
  var bytes = Math.ceil(basis * 3 / 4);
  return Math.round(bytes / 1024);
}

/* ================================================================
   KI-Antwort tolerantly lesen (seit 27. Dezember 2026)
   ================================================================
   Erfahrung aus dem Live-Test mit dem Foto-Knopf: Das Modell bei
   Ollama Cloud hält sich nicht immer an das JSON-Zwangsformat
   (response_format) — es wickelt sein JSON gern in einen Satz oder
   in Markdown ein („Hier ist meine Analyse: { … }" oder ```json … ```).
   Diese Funktion sucht das JSON deshalb heraus: von der ersten { bis
   zur letzten }. Ringsum stehender Text fällt weg.
   Bekannte Grenze (dieselbe wie in api/ki.js): Stehen zwei getrennte
   JSON-Objekte im Text, scheitert das Lesen — raus kommt null. */

export function kiJsonAusText(text){
  if (!text || typeof text !== 'string') return null;
  var anfang = text.indexOf('{');
  var ende = text.lastIndexOf('}');
  if (anfang === -1 || ende <= anfang) return null;
  try {
    var ding = JSON.parse(text.slice(anfang, ende + 1));
    return (ding && typeof ding === 'object' && !Array.isArray(ding)) ? ding : null;
  } catch (e) { return null; }
}

/* ================================================================
   Foto-Formular aus der KI-Antwort bauen (seit 27. Dezember 2026)
   ================================================================
   Die zweite Stufe der toleranten Lesung: aus dem Antwort-Text der
   KI werden die vier Felder des Foto-Formulars geholt. Diese Funktion
   versteht auch die wechselnden Namen des Modells („gelesen" statt
   „lesen" u. ä.) und beschnittene JSON-Anfänge — die Antwort der KI
   wird bei num_predict 400 gern mitten im Satz abgeschnitten, dann
   steht da nur der ANFANG des JSON. Raus kommt:
   - null, wenn kein JSON herauszuholen ist ODER kein einziger Feld-
     Text übrig bleibt (nur Fließtext, alles leer, alles Unverständliche)
     — der Aufrufer zeigt dann den freundlichen Fehlersatz;
   - sonst das Formular { lesen, analysieren, fehleraufzeigen,
     korrekturvorschlag } — Felder ohne brauchbaren Wert stehen leer.
   */

/* Die Feld-Regeln: Unter dem eigenen Namen (ersten Platz) und den
   üblichen wechselnden Namen des Modells sucht diese Funktion den
   Wert. Reihenfolge = Vertrauen: der eigene Name gewinnt. */
var FOTO_FELD_NAMEN = [
  { name: 'lesen',            alias: ['gelesen', 'text', 'inhalt'] },
  { name: 'analysieren',      alias: ['rechenweg', 'analyse', 'weg'] },
  { name: 'fehleraufzeigen',  alias: ['fehler', 'probleme', 'kritik'] },
  { name: 'korrekturvorschlag', alias: ['korrektur', 'vorschlag', 'loesung'] },
];

var FOTO_FELD_LAENGE = 200;

/* Holt aus einem beschnittenen JSON-Anfang die Paare „Name":"Wert"
   heraus. Der Text endet gern mitten im Feld — dann fällt das letzte,
   halbe Feld weg, die vorherigen bleiben. */
function fotoPaareAusBeschnittenemText(text){
  var paare = {};
  var muster = /"([a-zA-Z0-9_]+)"\s*:\s*"((?:[^"\\]|\\.)*)"/g;
  var fund;
  while ((fund = muster.exec(text)) !== null){
    paare[fund[1]] = fund[2];
  }
  return paare;
}

/* Wandelt die JSON-Sonderzeichen (\" \\ \n …) in echte Zeichen um —
   ohne JSON.parse, weil der Text beschnitten sein kann. */
function fotoTextAusJsonWert(wert){
  var ohne = wert
    .replace(/\\n/g, '\n')
    .replace(/\\t/g, ' ')
    .replace(/\\"/g, '"')
    .replace(/\\\\/g, '\\');
  return ohne;
}

export function fotoFelderAusAntwort(text){
  if (!text || typeof text !== 'string') return null;
  /* Erst der saubere Weg: das ganze JSON lesen. */
  var roh = kiJsonAusText(text);
  var quelle = null;
  if (roh){
    quelle = roh;
  } else {
    /* Der tolerante Weg: beschnittene Anfänge mit Paaren suchen. */
    var beschnitten = text.lastIndexOf('{');
    if (beschnitten === -1) return null;
    quelle = fotoPaareAusBeschnittenemText(text.slice(beschnitten));
  }
  if (!quelle) return null;

  var formular = {};
  var hatText = false;
  FOTO_FELD_NAMEN.forEach(function(feld){
    var wert = '';
    /* Der eigene Name zuerst, dann die alias-Namen. */
    var kandidaten = [feld.name].concat(feld.alias);
    for (var i = 0; i < kandidaten.length; i++){
      var rohWert = quelle[kandidaten[i]];
      if (typeof rohWert === 'string' && rohWert.trim() !== ''){
        wert = rohWert;
        break;
      }
    }
    wert = fotoTextAusJsonWert(wert).trim();
    if (wert.length > FOTO_FELD_LAENGE) wert = wert.slice(0, FOTO_FELD_LAENGE);
    formular[feld.name] = wert;
    if (wert !== '') hatText = true;
  });
  return hatText ? formular : null;
}

/* ================================================================
   fotoEntwurfLesen — den gesicherten Foto-Entwurf zurücklesen
   ================================================================
   Hintergrund (Fehler 27.12.2026): Die vier Foto-KI-Auswertungs-Felder
   wurden bei jedem Neuladen geleert — ihr Wert stand nur auf dem
   Bildschirm, gesichert war nichts. Die App sichert den Entwurf
   jetzt im sessionStorage des Browsers; das sichere Zurücklesen der
   gesicherten Zeichenkette macht diese Funktion. Sie läuft auch in
   den automatischen Tests (ohne Browser) und lässt nur Durchlässiges
   durch: Nur die vier bekannten Feld-Namen, nur Text, getrimmt und
   gekappt wie beim KI-Weg — Unfug aus dem Speicher kommt nie in die
   Felder. */
export function fotoEntwurfLesen(text){
  if (!text || typeof text !== 'string') return null;
  var quelle = null;
  try { quelle = JSON.parse(text); } catch (e) { return null; }
  if (!quelle || typeof quelle !== 'object' || Array.isArray(quelle)) return null;
  var entwurf = {};
  var hatText = false;
  FOTO_FELD_NAMEN.forEach(function(feld){
    var roh = quelle[feld.name];
    if (typeof roh !== 'string') return;
    var wert = roh.trim();
    if (wert === '') return;
    if (wert.length > FOTO_FELD_LAENGE) wert = wert.slice(0, FOTO_FELD_LAENGE);
    entwurf[feld.name] = wert;
    hatText = true;
  });
  return hatText ? entwurf : null;
}

/* ================================================================
   fotoLeerGrund — warum ist ein Foto-Feld leer geblieben?
   ================================================================
   Hintergrund (Wunsch 31.12.2026): Das vierte Feld „Wie es richtig
   geht" blieb bei der Nutzerin leer — einmal, weil die Antwort der KI
   vor dem vierten Feld abgeschnitten wurde (das letzte Feld fällt als
   Erstes weg), und einmal, weil das Foto richtig war und das Feld
   absichtlich leer bleibt (die KI erfindet nichts). Beides sah für die
   Nutzerin gleich aus: kaputt. Diese Funktion unterscheidet die beiden
   Fälle, indem sie denselben Text liest wie fotoFelderAusAntwort —
   erst das ganze JSON, sonst seine beschnittenen Paare:

   - Steht im Text der ANFANG eines Feldes, das im Ergebnis leer ist
     (das JSON bricht mitten in ihm ab), war die Antwort abgeschnitten:
     Grund „abgeschnitten".
   - Ist das Feld im vollständigen JSON bewusst leer (""), war das
     gewollt — die KI korrigiert nichts an einer richtigen Lösung:
     Grund „leer-erlaubt".

   Raus kommt ein Objekt { feldname: grund } — nur für Felder, die im
   Text leer geblieben sind und einen erkennbaren Grund haben. Volle
   Felder und unbekannte Texte bekommen keinen Eintrag. */
export function fotoLeerGrund(text){
  var leer = {};
  if (!text || typeof text !== 'string') return leer;
  var roh = kiJsonAusText(text);
  var vollstaendig = !!roh;
  var quelle = roh;
  if (!quelle){
    var beschnitten = text.lastIndexOf('{');
    if (beschnitten === -1) return leer;
    quelle = fotoPaareAusBeschnittenemText(text.slice(beschnitten));
  }
  if (!quelle) return leer;
  FOTO_FELD_NAMEN.forEach(function(feld){
    /* Feld hat schon einen Wert → kein Grund nötig. */
    var kandidaten = [feld.name].concat(feld.alias);
    for (var i = 0; i < kandidaten.length; i++){
      var rohWert = quelle[kandidaten[i]];
      if (typeof rohWert === 'string' && rohWert.trim() !== '') return;
    }
    /* Feld ist leer: War es im VOLLSTÄNDIGEN JSON bewusst leer? */
    if (vollstaendig){
      leer[feld.name] = 'leer-erlaubt';
      return;
    }
    /* Abschnittenen Text: Steht der ANFANG des Feldes noch darin
       (der Name ist da, der Wert bricht mitten drin ab)? */
    var anfangDa = kandidaten.some(function(name){
      return new RegExp('"' + name + '"\\s*:\\s*').test(text.slice(text.lastIndexOf('{')));
    });
    if (anfangDa) leer[feld.name] = 'abgeschnitten';
  });
  return leer;
}

/* ================================================================
   Begrüßung mit dem eigenen Stand (Idee 3 vom 18. Dezember 2026)
   ================================================================
   Nach dem Anmelden zeigt die App einen kurzen Satz, wo die Person
   aufgehört hat — zum Beispiel: „Willkommen zurück — bei Break-even
   bist du bei Teil c), dort fehlen noch Punkte." Diese Funktion
   baut nur den Satz; woher die Daten kommen (Tabelle versuch) und
   wo er steht (Anmelde-Leiste), bleibt in der App. */

/* Die Teil-Buchstaben a bis d — so heißen die Teile im Stand und im
   Satz. Bewusst eine eigene kleine Liste hier, damit logik.js frei
   von der App bleibt. */
var TEIL_BUCHSTABEN = ['a', 'b', 'c', 'd'];

/* Die Punkte je Teil aus dem gespeicherten Stand holen. Die Spalte
   stand ist in der Datenbank vom Typ jsonb — solche Werte kommen im
   Browser als fertiges Objekt an (die App schreibt sie mit
   JSON.stringify als Objekt hinein). Zur Sicherheit versteht diese
   Funktion auch Text: Manche Zeilen könnten als Text gespeichert
   worden sein. Raus kommen die Punkte ({ a: '4', … }) — oder null,
   wenn da nichts Brauchbares steht. */
export function teilStandAusStand(wert){
  var stand = wert;
  if (typeof wert === 'string'){
    try { stand = JSON.parse(wert); }
    catch (e) { return null; }
  }
  if (!stand || typeof stand !== 'object' || Array.isArray(stand)) return null;
  var punkte = stand.teilStand;
  if (!punkte || typeof punkte !== 'object' || Array.isArray(punkte)) return null;
  return punkte;
}

/* Baut den Begrüßungs-Satz aus dem gespeicherten Stand. Erwartet:
   - name: der Anzeigename (oder leer/null — dann ohne Namen)
   - themaKurz: der kurze Themen-Name wie in der Datenbank
     ('zuschlag', 'deckung', 'breakeven', 'invest', 'material')
   - themaNamen: das Übersetzungs-Buch der App (kurzer Name → langer
     Name), damit logik.js die Namen nicht selbst kennen muss
   - teilPunkte: das „teilStand"-Objekt aus dem Stand-JSON
     (z. B. { a: '4', b: '8', c: '0' }) — oder leer/null
   - gesamtPunkte: wie viele Punkte die Aufgabe insgesamt gibt (20)
   Raus kommt ein Satz — oder '', wenn es nichts zu begrüßen gibt:
   ohne Themen-Namen oder ganz ohne Einträge (ein frisches Konto
   bekommt keine Begrüßung, die nach einem Fortschritt klingt). */
export function begruessungSatz(name, themaKurz, themaNamen, teilPunkte, gesamtPunkte){
  var langerName = (themaNamen || {})[themaKurz];
  if (!langerName) return '';
  var punkte = teilPunkte || {};
  /* Nur brauchbare Einträge zählen: eine Zahl (auch als Text), die
     keine leere Stelle ist. null und Unlesbares gelten als „gar
     kein Eintrag" — genau wie ein fehlender Schlüssel. Die App
     schreibt einen Teil erst ins Stand-JSON, wenn er bewertet wurde;
     leere Stellen kommen dort in der Regel gar nicht vor. */
  function gueltig(teil){
    if (!Object.prototype.hasOwnProperty.call(punkte, teil)) return false;
    if (punkte[teil] === null || punkte[teil] === undefined) return false;
    return !Number.isNaN(Number(punkte[teil]));
  }
  if (!gueltig('a') && !gueltig('b') && !gueltig('c') && !gueltig('d')){
    return '';   /* kein brauchbarer Eintrag — frisches Konto, keine Begrüßung */
  }
  var ersteOffene = null;      /* bewertet mit 0 Punkten */
  var ersteFehlende = null;    /* noch gar nicht bewertet */
  for (var i = 0; i < TEIL_BUCHSTABEN.length; i++){
    var teil = TEIL_BUCHSTABEN[i];
    if (gueltig(teil)){
      if (ersteOffene === null && Number(punkte[teil]) === 0) ersteOffene = teil;
    } else if (ersteFehlende === null){
      ersteFehlende = teil;
    }
  }
  var adresse = 'Willkommen zurück' + (name ? ', ' + name : '') +
    ' — bei ' + langerName + ' ';
  /* Fall 1 und 2: Es geht weiter — beim ersten 0-Punkte-Teil, sonst
     beim ersten noch nicht bewerteten Teil. */
  var weiterTeil = ersteOffene || ersteFehlende;
  if (weiterTeil){
    return adresse + 'bist du bei Teil ' + weiterTeil +
      ', dort fehlen noch Punkte.';
  }
  /* Fall 3: Alle vier Teile bewertet und keiner bei 0 — dann zählt
     die App die Punkte zusammen und gratuliert mit der echten Summe. */
  var summe = Number(punkte.a) + Number(punkte.b) + Number(punkte.c) + Number(punkte.d);
  return adresse + 'hast du zuletzt ' + summe + ' von ' +
    (Number(gesamtPunkte) || summe) + ' Punkten. Stark!';
}

/* ================================================================
   Aufnahme-Helfer für den Sprech-Knopf „🎙 Aufnehmen"
   (seit 31. Dezember 2026)
   ================================================================
   Der Browser zeichnet mit dem Mikrofon auf und wandelt selbst in
   WAV um (16 Bit, mono, PCM). Diese reinen Hilfs-Funktionen prüfen
   die Größe und bauen die Base64-Daten-URL — ohne Mikrofon, ohne
   Netz, ohne Bildschirm, darum mit automatischen Tests geprüft. */

/* Grenzen wie in api/sprache.js: Der Server nimmt höchstens
   2.000.000 Zeichen an. 30 Sekunden 16-Bit-mono mit 16.000 Abtasten
   ergeben rund 960.000 Bytes = rund 1.280.000 Base64-Zeichen. */
const AUDIO_ZEICHEN_MAX = 2000000;
const AUDIO_ANFANG = 'data:audio/wav;base64,';

/* Baut aus den rohen Aufnahme-Bytes (Uint8Array) die Daten-URL, die
   der Browser an die Server-Funktion schickt. */
export function audioDatenUrl(bytes){
  if (!bytes || !(bytes instanceof Uint8Array) || bytes.length === 0) return null;
  let text = '';
  const stueck = 0x8000;   /* in Häppchen, damit kein Aufruf zu groß wird */
  for (let i = 0; i < bytes.length; i += stueck) {
    text += String.fromCharCode.apply(null, bytes.subarray(i, i + stueck));
  }
  return AUDIO_ANFANG + btoa(text);
}

/* Prüft die fertige Daten-URL, bevor sie unterwegs ist: null heißt
   in Ordnung, sonst ein freundlicher deutscher Satz. */
export function audioPruefen(datenUrl){
  if (!datenUrl || typeof datenUrl !== 'string' ||
      datenUrl.indexOf(AUDIO_ANFANG) !== 0) {
    return 'Die Aufnahme ist nicht angekommen. Nimm sie bitte noch einmal auf.';
  }
  if (datenUrl.length > AUDIO_ZEICHEN_MAX) {
    return 'Die Aufnahme ist zu groß. Nimm sie bitte noch einmal auf — höchstens 30 Sekunden.';
  }
  return null;
}

/* ================================================================
   Der Übergang für die App im Browser
   ================================================================
   Die eingebetteten Skripte in index.html und die onclick-Aufrufe
   sprechen die Funktionen als normale Namen an. Ein Modul-Skript
   teilt sich seinen Innenraum nicht mit anderen Skripten — darum
   stellt diese Datei jede Funktion zusätzlich einmal am globalThis
   bereit. In Node (den Tests) ist das harmlos; im Browser ist es
   genau der Übergang, den die App braucht. */
if (typeof globalThis !== 'undefined'){
  globalThis.zuZahl = zuZahl;
  globalThis.pruefen = pruefen;
  globalThis.punkteFuer = punkteFuer;
  globalThis.textBewerten = textBewerten;
  globalThis.notizTextPruefen = notizTextPruefen;
  globalThis.uhrFormat = uhrFormat;
  globalThis.uhrAusStand = uhrAusStand;
  globalThis.notizDatum = notizDatum;
  globalThis.variablenTasten = variablenTasten;
  globalThis.trZeile = trZeile;
  globalThis.trAuto = trAuto;
  globalThis.trSichtbar = trSichtbar;
  globalThis.trFormat = trFormat;
  globalThis.trTokens = trTokens;
  globalThis.trEval = trEval;
  globalThis.trLoescheEnde = trLoescheEnde;
  globalThis.fehlerText = fehlerText;
  globalThis.listeSortieren = listeSortieren;
  globalThis.nurMeineZeilen = nurMeineZeilen;
  globalThis.kiKaestenSammeln = kiKaestenSammeln;
  globalThis.kiKaestenAnwenden = kiKaestenAnwenden;
  globalThis.barwert = barwert;
  globalThis.kapitalwert = kapitalwert;
  globalThis.optimaleBestellmenge = optimaleBestellmenge;
  globalThis.begruessungSatz = begruessungSatz;
  globalThis.teilStandAusStand = teilStandAusStand;
  globalThis.fotoPruefen = fotoPruefen;
  globalThis.fotoKb = fotoKb;
  globalThis.kiJsonAusText = kiJsonAusText;
  globalThis.fotoFelderAusAntwort = fotoFelderAusAntwort;
  globalThis.fotoEntwurfLesen = fotoEntwurfLesen;
  globalThis.fotoLeerGrund = fotoLeerGrund;
  globalThis.audioDatenUrl = audioDatenUrl;
  globalThis.audioPruefen = audioPruefen;
}
