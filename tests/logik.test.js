/* ================================================================
   tests/logik.test.js — automatische Tests für logik.js
   ================================================================
   Ausführen: im Projektordner  node --test   (oder  node --test tests)
   Was getestet wird: die reinen Rechen- und Prüf-Funktionen der App.
   Regeln dieser Datei:
   - Ohne Pakete: node:test und node:assert/strict sind in Node eingebaut.
   - Ohne Netz: keine Anfragen an Supabase, KI oder sonstwohin; logik.js
     macht von sich aus keine (sie rechnet und prüft nur).
   - Ohne heutiges Datum: alle Zeit-Angaben sind feste erfundene Werte,
     die Funktion „heute" wird nur als Parameter gebraucht — bei diesen
     Tests schlicht nie.
   - Ohne echte Personen: nur erfundene Werte, keine Namen, keine echten
     Adressen.
   Kleiner Technik-Hinweis: logik.js ist ein Modul (mit export), die
   Test-Datei ist ein gewöhnliches Skript. Das Laden geschieht mit
   dynamischem import() — Node behält das Modul im Gedächtnis, der erste
   Test lädt es, alle anderen bekommen dieselbe Antwort sofort.
   ================================================================ */
const test = require('node:test');
const assert = require('node:assert/strict');

/* Das Modul einmal anfragen; jeder Test wartet auf dieselbe Antwort. */
const logikLaden = import('../logik.js');

/* ================================================================
   zuZahl — Eingaben nach deutschem Zahlenformat lesen
   ================================================================ */

test('zuZahl liest eine einfache Zahl "50" als die Zahl 50', async () => {
  const { zuZahl } = await logikLaden;
  assert.equal(zuZahl('50'), 50);
});

test('zuZahl liest "1.234,5" (Punkt als Tausender, Komma als Nachkomme) als 1234,5', async () => {
  const { zuZahl } = await logikLaden;
  assert.equal(zuZahl('1.234,5'), 1234.5);
});

test('zuZahl liest "1.234" (Punkt als Tausender) als die Zahl 1234', async () => {
  const { zuZahl } = await logikLaden;
  assert.equal(zuZahl('1.234'), 1234);
});

test('zuZahl liest "10 €" mit Euro-Zeichen als die Zahl 10', async () => {
  const { zuZahl } = await logikLaden;
  assert.equal(zuZahl('10 €'), 10);
});

test('zuZahl liest "2 000" mit Leerzeichen als die Zahl 2000', async () => {
  const { zuZahl } = await logikLaden;
  assert.equal(zuZahl('2 000'), 2000);
});

test('zuZahl liest "0" als die Zahl 0', async () => {
  const { zuZahl } = await logikLaden;
  assert.equal(zuZahl('0'), 0);
});

test('zuZahl liest eine negative Zahl mit Komma "-12,50" als -12,5', async () => {
  const { zuZahl } = await logikLaden;
  assert.equal(zuZahl('-12,50'), -12.5);
});

test('zuZahl gibt NaN für leeren Text und nur Leerzeichen zurück', async () => {
  const { zuZahl } = await logikLaden;
  assert.ok(Number.isNaN(zuZahl('')));
  assert.ok(Number.isNaN(zuZahl('   ')));
});

test('zuZahl gibt NaN für unverständlichen Text wie "viel" zurück', async () => {
  const { zuZahl } = await logikLaden;
  assert.ok(Number.isNaN(zuZahl('viel')));
});

test('zuZahl gibt NaN für den einzelnen Bindestrich zurück', async () => {
  const { zuZahl } = await logikLaden;
  assert.ok(Number.isNaN(zuZahl('-')));
});

test('zuZahl gibt NaN für fehlende Eingabe (null und undefined) zurück', async () => {
  const { zuZahl } = await logikLaden;
  assert.ok(Number.isNaN(zuZahl(null)));
  assert.ok(Number.isNaN(zuZahl(undefined)));
});

test('zuZahl liest "5" — genau ein Zeichen — als die Zahl 5', async () => {
  const { zuZahl } = await logikLaden;
  assert.equal(zuZahl('5'), 5);
});

test('zuZahl verzeiht Leerzeichen vorne und hinten: "  50  " wird 50', async () => {
  const { zuZahl } = await logikLaden;
  assert.equal(zuZahl('  50  '), 50);
});

test('zuZahl liest " 1.234,50 € " mit Rand-Leerzeichen und Euro-Zeichen als 1234,5', async () => {
  const { zuZahl } = await logikLaden;
  assert.equal(zuZahl(' 1.234,50 € '), 1234.5);
});

/* ================================================================
   pruefen — Bewertung einer Zahlenantwort
   ================================================================ */

test('pruefen urteilt "ok", wenn die Antwort innerhalb der Toleranz liegt', async () => {
  const { pruefen } = await logikLaden;
  assert.equal(pruefen(50, 50, 0.5), 'ok');
  assert.equal(pruefen(100, 101, 1), 'ok');
});

test('pruefen urteilt "nah", wenn die Antwort bis fünfmal der Toleranz daneben liegt', async () => {
  const { pruefen } = await logikLaden;
  assert.equal(pruefen(100, 103, 1), 'nah');
});

test('pruefen urteilt "nein", wenn die Antwort weiter als fünfmal der Toleranz daneben liegt', async () => {
  const { pruefen } = await logikLaden;
  assert.equal(pruefen(100, 110, 1), 'nein');
});

test('pruefen urteilt "nein", wenn die Antwort unverständlich ist (NaN)', async () => {
  const { pruefen } = await logikLaden;
  assert.equal(pruefen(10, NaN, 1), 'nein');
});

test('pruefen akzeptiert bei Toleranz 0 nur das exakt gleiche Ergebnis', async () => {
  const { pruefen } = await logikLaden;
  assert.equal(pruefen(0, 0, 0), 'ok');
  assert.equal(pruefen(10, 10.001, 0), 'nein');
});

/* ================================================================
   notizTextPruefen — darf eine Notiz eingetragen werden?
   ================================================================ */

test('notizTextPruefen lässt eine echte Notiz zu und übernimmt sie getrimmt', async () => {
  const { notizTextPruefen } = await logikLaden;
  var pruefung = notizTextPruefen('  Break-even bei 800 Stück erreicht  ');
  assert.equal(pruefung.ok, true);
  assert.equal(pruefung.text, 'Break-even bei 800 Stück erreicht');
});

test('notizTextPruefen lehnt drei Leerzeichen ab — kein leerer Eintrag in der Liste', async () => {
  const { notizTextPruefen } = await logikLaden;
  assert.equal(notizTextPruefen('   ').ok, false);
});

test('notizTextPruefen lehnt ein leeres Feld ab', async () => {
  const { notizTextPruefen } = await logikLaden;
  assert.equal(notizTextPruefen('').ok, false);
  assert.equal(notizTextPruefen(null).ok, false);
  assert.equal(notizTextPruefen(undefined).ok, false);
});

test('notizTextPruefen lässt eine Notiz aus genau einem Zeichen zu', async () => {
  const { notizTextPruefen } = await logikLaden;
  var pruefung = notizTextPruefen('a');
  assert.equal(pruefung.ok, true);
  assert.equal(pruefung.text, 'a');
});

test('notizTextPruefen lässt eine Notiz aus einem Emoji zu', async () => {
  const { notizTextPruefen } = await logikLaden;
  var pruefung = notizTextPruefen('😀');
  assert.equal(pruefung.ok, true);
  assert.equal(pruefung.text, '😀');
});

test('notizTextPruefen lässt 300 Zeichen komplett durch — nichts wird abgeschnitten', async () => {
  const { notizTextPruefen } = await logikLaden;
  var langerText = 'Übung'.repeat(60);   /* 60 × 5 = 300 Zeichen, ohne Rand-Leerzeichen */
  var pruefung = notizTextPruefen(langerText);
  assert.equal(pruefung.ok, true);
  assert.equal(pruefung.text, langerText);
  assert.equal(pruefung.text.length, 300);
});

test('notizTextPruefen trimmt auch Zeilenumbruch und Tab an den Rändern', async () => {
  const { notizTextPruefen } = await logikLaden;
  var pruefung = notizTextPruefen(' \n Übung wiederholen \t ');
  assert.equal(pruefung.ok, true);
  assert.equal(pruefung.text, 'Übung wiederholen');
});

/* ================================================================
   punkteFuer — Punkte zu einem Ampel-Ergebnis
   ================================================================ */

test('punkteFuer gibt bei "ok" die vollen Punkte', async () => {
  const { punkteFuer } = await logikLaden;
  assert.equal(punkteFuer('ok', 4), 4);
});

test('punkteFuer gibt bei "nah" die kaufmännisch gerundete Hälfte der Punkte', async () => {
  const { punkteFuer } = await logikLaden;
  assert.equal(punkteFuer('nah', 4), 2);
  assert.equal(punkteFuer('nah', 3), 2);
  assert.equal(punkteFuer('nah', 5), 3);
});

test('punkteFuer gibt bei "nein" null Punkte und bei einem unbekannten Ergebnis ebenfalls nichts', async () => {
  const { punkteFuer } = await logikLaden;
  assert.equal(punkteFuer('nein', 4), 0);
  assert.equal(punkteFuer(undefined, 4), 0);
});

/* ================================================================
   textBewerten — Freitext-Antworten über Schlüsselwörter bewerten
   ================================================================ */

test('textBewerten urteilt "ok", wenn mindestens drei Schlüsselwörter passen', async () => {
  const { textBewerten } = await logikLaden;
  const ergebnis = textBewerten(
    'Wir können die Kosten senken und damit den Gewinn sichern.',
    ['kosten', 'senk', 'gewinn', 'lohn']);
  assert.equal(ergebnis.ergebnis, 'ok');
  assert.deepEqual(ergebnis.treffer, ['kosten', 'senk', 'gewinn']);
});

test('textBewerten urteilt "nah", wenn genau ein Schlüsselwort passt', async () => {
  const { textBewerten } = await logikLaden;
  const ergebnis = textBewerten('Die Kosten sind hoch.', ['kosten', 'senk', 'gewinn']);
  assert.equal(ergebnis.ergebnis, 'nah');
  assert.deepEqual(ergebnis.treffer, ['kosten']);
});

test('textBewerten zählt jedes Schlüsselwort nur einmal, auch bei sehr langem Text', async () => {
  const { textBewerten } = await logikLaden;
  const sehrLangerText = 'kosten'.repeat(100);   /* 600 Zeichen, alle nur "kosten" */
  const ergebnis = textBewerten(sehrLangerText, ['kosten', 'senk', 'gewinn']);
  assert.equal(ergebnis.ergebnis, 'nah');
  assert.deepEqual(ergebnis.treffer, ['kosten']);
});

test('textBewerten urteilt "nein", wenn nichts passt', async () => {
  const { textBewerten } = await logikLaden;
  const ergebnis = textBewerten('Das passt überhaupt nicht.', ['kosten', 'senk', 'gewinn']);
  assert.equal(ergebnis.ergebnis, 'nein');
  assert.deepEqual(ergebnis.treffer, []);
});

test('textBewerten ist unempfindlich gegen Groß- und Kleinschreibung', async () => {
  const { textBewerten } = await logikLaden;
  const ergebnis = textBewerten('KOSTEN SENKEN', ['kosten', 'senk']);
  assert.deepEqual(ergebnis.treffer, ['kosten', 'senk']);
});

test('textBewerten urteilt "nein" für leeren Text und nur Leerzeichen', async () => {
  const { textBewerten } = await logikLaden;
  assert.equal(textBewerten('', ['kosten']).ergebnis, 'nein');
  assert.equal(textBewerten('   ', ['kosten']).ergebnis, 'nein');
});

test('textBewerten findet Umlaut-Schlüsselwörter auch in Großbuchstaben ("MÄNGE")', async () => {
  const { textBewerten } = await logikLaden;
  const ergebnis = textBewerten('Der MÄNGE-Zuschlag ist zu hoch.', ['mänge']);
  assert.equal(ergebnis.ergebnis, 'nah');
  assert.deepEqual(ergebnis.treffer, ['mänge']);
});

test('textBewerten findet Schlüsselwörter trotz Leerzeichen vorne und hinten', async () => {
  const { textBewerten } = await logikLaden;
  const ergebnis = textBewerten('  Kosten senken  ', ['kosten']);
  assert.equal(ergebnis.ergebnis, 'nah');
  assert.deepEqual(ergebnis.treffer, ['kosten']);
});

test('textBewerten bleibt bei leerer Schlüsselwort-Liste ruhig: "nein", keine Treffer, kein Absturz', async () => {
  const { textBewerten } = await logikLaden;
  const ergebnis = textBewerten('Kosten senken und Gewinn sichern.', []);
  assert.equal(ergebnis.ergebnis, 'nein');
  assert.deepEqual(ergebnis.treffer, []);
});

/* ================================================================
   uhrFormat — Sekunden der Stoppuhr als MM:SS zeigen
   ================================================================ */

test('uhrFormat zeigt 0 Sekunden als "00:00"', async () => {
  const { uhrFormat } = await logikLaden;
  assert.equal(uhrFormat(0), '00:00');
});

test('uhrFormat zeigt 59 und 60 Sekunden mit führenden Nullen "00:59" und "01:00"', async () => {
  const { uhrFormat } = await logikLaden;
  assert.equal(uhrFormat(59), '00:59');
  assert.equal(uhrFormat(60), '01:00');
});

test('uhrFormat zeigt 20 Minuten 5 Sekunden ("1205 Sekunden") als "20:05"', async () => {
  const { uhrFormat } = await logikLaden;
  assert.equal(uhrFormat(20 * 60 + 5), '20:05');
});

test('uhrFormat zählt bei einer vollen Stunde weiter oben: 3600 Sekunden zeigen "60:00"', async () => {
  const { uhrFormat } = await logikLaden;
  assert.equal(uhrFormat(3600), '60:00');
});

/* ================================================================
   notizDatum — Datum und Uhrzeit in deutscher Schreibweise
   (die geprüften Zeitpunkte sind erfundene feste Werte; als
   Ortszeit ohne Zonenangabe geschrieben, so bleibt der Test
   unabhängig von der Zeitzoneneinstellung des Rechners)
   ================================================================ */

test('notizDatum schreibt einen erfundenen Zeitpunkt als "01.03.2026, 12:34"', async () => {
  const { notizDatum } = await logikLaden;
  assert.equal(notizDatum('2026-03-01T12:34:00'), '01.03.2026, 12:34');
});

test('notizDatum hält den Monatsende-Wert "28.02.2026, 23:59" fest', async () => {
  const { notizDatum } = await logikLaden;
  assert.equal(notizDatum('2026-02-28T23:59:00'), '28.02.2026, 23:59');
});

test('notizDatum schreibt bei unverständlichem Datum nichts', async () => {
  const { notizDatum } = await logikLaden;
  assert.equal(notizDatum('kein-datum'), '');
});

test('notizDatum schreibt bei fehlender Zeitangabe (undefined) nichts', async () => {
  const { notizDatum } = await logikLaden;
  assert.equal(notizDatum(undefined), '');
});

test('notizDatum zeigt den 29.02.2028 im Schaltjahr als "29.02.2028, 10:00"', async () => {
  const { notizDatum } = await logikLaden;
  assert.equal(notizDatum('2028-02-29T10:00:00'), '29.02.2028, 10:00');
});

test('notizDatum gibt für den unmöglichen 31.04.2026 einen leeren Text statt eines falschen Datums', async () => {
  const { notizDatum } = await logikLaden;
  assert.equal(notizDatum('2026-04-31T10:00:00'), '');
});

/* ================================================================
   variablenTasten und trZeile — die Tasten des Taschenrechners
   ================================================================ */

test("variablenTasten führt genau die Buchstaben A bis F auf", async () => {
  const { variablenTasten } = await logikLaden;
  assert.deepEqual(variablenTasten, ['A', 'B', 'C', 'D', 'E', 'F']);
});

test('trZeile baut eine Zeile mit Zahl-Taste, Operatoren-Taste und breiter Taste', async () => {
  const { trZeile } = await logikLaden;
  const html = trZeile([{ t: '7' }, { t: '+', k: 'op' }, { t: '0', w: 2 }], 'rechner-tasten');
  assert.equal(html,
    '<div class="rechner-tasten">' +
    '<button type="button" class="sp">7</button>' +
    '<button type="button" class="op">+</button>' +
    '<button type="button" class="sp" style="grid-column:span 2;">0</button>' +
    '</div>');
});

test('trZeile baut aus einer leeren Liste nur den umschlossenen Block', async () => {
  const { trZeile } = await logikLaden;
  assert.equal(trZeile([], 'leer'), '<div class="leer"></div>');
});

/* ================================================================
   trAuto — fehlende Klammern am Ende ergänzen
   ================================================================ */

test('trAuto lässt eine ausgeglichene Rechnung "1+2" unverändert', async () => {
  const { trAuto } = await logikLaden;
  assert.equal(trAuto('1+2'), '1+2');
});

test('trAuto ergänzt fehlende Klammern am Ende: "(1+2" wird "(1+2)"', async () => {
  const { trAuto } = await logikLaden;
  assert.equal(trAuto('(1+2'), '(1+2)');
  assert.equal(trAuto('((1+2)'), '((1+2))');
});

test('trAuto verändert leeren Rechenweg nicht', async () => {
  const { trAuto } = await logikLaden;
  assert.equal(trAuto(''), '');
});

/* ================================================================
   trSichtbar — Rechenweg in deutscher Schreibweise zeigen
   ================================================================ */

test('trSichtbar zeigt Tausender-Punkt und Komma: "1234.5" wird "1.234,5"', async () => {
  const { trSichtbar } = await logikLaden;
  assert.equal(trSichtbar('1234.5+2'), '1.234,5+2');
});

test('trSichtbar zeigt Mal- und Geteilt-Zeichen als × und ÷', async () => {
  const { trSichtbar } = await logikLaden;
  assert.equal(trSichtbar('10*3/2'), '10×3÷2');
});

test('trSichtbar zeigt den leeren Rechenweg als "0"', async () => {
  const { trSichtbar } = await logikLaden;
  assert.equal(trSichtbar(''), '0');
});

/* ================================================================
   trFormat — Zahlen fürs Display formatieren
   ================================================================ */

test('trFormat rundet auf gewählte Nachkommastellen mit deutschem Komma: 1234,5 auf "2" wird "1.234,50"', async () => {
  const { trFormat } = await logikLaden;
  assert.equal(trFormat(1234.5, '2'), '1.234,50');
  assert.equal(trFormat(1000, '0'), '1.000');
  assert.equal(trFormat(0.5, '4'), '0,5000');
});

test('trFormat rundet automatisch, wenn keine Nachkommastellen gewählt sind', async () => {
  const { trFormat } = await logikLaden;
  assert.equal(trFormat(12.345, ''), '12,345');
  assert.equal(trFormat(0, ''), '0');
});

test('trFormat zeigt aus der Zahl -0 ein neutrales "0,00"', async () => {
  const { trFormat } = await logikLaden;
  assert.equal(trFormat(-0, '2'), '0,00');
});

test('trFormat zeigt "Fehler" für unmögliche Zahlen (NaN, unendlich)', async () => {
  const { trFormat } = await logikLaden;
  assert.equal(trFormat(NaN, '2'), 'Fehler');
  assert.equal(trFormat(Infinity, ''), 'Fehler');
});

/* ================================================================
   trTokens — Rechenweg in Bausteine zerlegen
   ================================================================ */

test('trTokens zerlegt "1+2*3" in Zahlen und Rechenzeichen', async () => {
  const { trTokens } = await logikLaden;
  assert.deepEqual(trTokens('1+2*3'),
    [{ t: 'n', v: 1 }, { t: 'o', v: '+' }, { t: 'n', v: 2 }, { t: 'o', v: '*' }, { t: 'n', v: 3 }]);
});

test('trTokens erkennt Wurzel, Logarithmus, Variable und Prozent', async () => {
  const { trTokens } = await logikLaden;
  /* √( liest die Zerlegung paarweise ein — die Klammer gehört zum
     Wurzel-Baustein dazu (deshalb kein eigener Klammer-Baustein). */
  assert.deepEqual(trTokens('√(9)'), [{ t: 'f', v: 'sqrt' }, { t: 'n', v: 9 }, { t: ')', v: ')' }]);
  assert.deepEqual(trTokens('log('), [{ t: 'f', v: 'log' }]);
  assert.deepEqual(trTokens('A'), [{ t: 'v', v: 'A' }]);
  assert.deepEqual(trTokens('%'), [{ t: '%', v: '%' }]);
});

test('trTokens zerlegt den leeren Rechenweg zu einer leeren Liste', async () => {
  const { trTokens } = await logikLaden;
  assert.deepEqual(trTokens(''), []);
});

test('trTokens weist ein unbekanntes Zeichen mit Fehler ab', async () => {
  const { trTokens } = await logikLaden;
  assert.throws(() => trTokens('1?2'), /unbekanntes Zeichen/);
});

test('trTokens weist Umlaute im Rechenweg mit Fehler ab ("1+2ä")', async () => {
  const { trTokens } = await logikLaden;
  assert.throws(() => trTokens('1+2ä'), /unbekanntes Zeichen/);
});

/* ================================================================
   trEval — Rechenweg ausrechnen
   ================================================================ */

test('trEval rechnet "1+2*3" nach Punktvor-Strich als 7', async () => {
  const { trEval } = await logikLaden;
  assert.equal(trEval('1+2*3', {}), 7);
});

test('trEval rechnet eine Klammer "(1+2)*3" als 9 und das Fehlen des Mal-Zeichens "2(3+4)" als 14', async () => {
  const { trEval } = await logikLaden;
  assert.equal(trEval('(1+2)*3', {}), 9);
  assert.equal(trEval('2(3+4)', {}), 14);
});

test('trEval liest Prozent allein als 50 % = 0,5', async () => {
  const { trEval } = await logikLaden;
  assert.equal(trEval('50%', {}), 0.5);
});

test('trEval rechnet den Zusatz "+15%" an der Grundzahl: "200+15%" wird 230', async () => {
  const { trEval } = await logikLaden;
  assert.equal(trEval('200+15%', {}), 230);
});

test('trEval teilt bei "200*15%" den Prozentsatz durch 100 und rechnet 30', async () => {
  const { trEval } = await logikLaden;
  assert.equal(trEval('200*15%', {}), 30);
});

test('trEval rechnet Wurzel und Logarithmen: √(16), log(100) und ln(1)', async () => {
  const { trEval } = await logikLaden;
  assert.equal(trEval('√(16)', {}), 4);
  assert.equal(trEval('log(100)', {}), 2);
  assert.equal(trEval('ln(1)', {}), 0);
});

test('trEval rechnet Potenzen rechts-seitig: "2^3^2" wird 512, und "-3^2" wird -9', async () => {
  const { trEval } = await logikLaden;
  assert.equal(trEval('2^3^2', {}), 512);
  assert.equal(trEval('-3^2', {}), -9);
});

test('trEval nutzt die Variablen A bis F: "A+1" mit A = 2 wird 3', async () => {
  const { trEval } = await logikLaden;
  assert.equal(trEval('A+1', { A: 2 }), 3);
});

test('trEval rechnet "0" als die Zahl 0', async () => {
  const { trEval } = await logikLaden;
  assert.equal(trEval('0', {}), 0);
});

test('trEval meldet für eine Teilung durch null NaN', async () => {
  const { trEval } = await logikLaden;
  assert.ok(Number.isNaN(trEval('1/0', {})));
});

test('trEval weist einen unvollständigen Rechenweg "1+" mit Fehler ab', async () => {
  const { trEval } = await logikLaden;
  assert.throws(() => trEval('1+', {}));
});

/* ================================================================
   trLoescheEnde — Rücktaste löscht ganze Zeichen-Paare
   ================================================================ */

test('trLoescheEnde löscht am Ende das ganze Paar "log(" mit einem Druck', async () => {
  const { trLoescheEnde } = await logikLaden;
  assert.equal(trLoescheEnde('10+log('), '10+');
});

test('trLoescheEnde löscht bei gewöhnlichen Zahlen nur ein Zeichen', async () => {
  const { trLoescheEnde } = await logikLaden;
  assert.equal(trLoescheEnde('1+2'), '1+');
});

test('trLoescheEnde löscht die Paare "√(" und "1/(" ganz', async () => {
  const { trLoescheEnde } = await logikLaden;
  assert.equal(trLoescheEnde('√('), '');
  assert.equal(trLoescheEnde('1/('), '');
});

test('trLoescheEnde löscht bei leerem Rechenweg nichts', async () => {
  const { trLoescheEnde } = await logikLaden;
  assert.equal(trLoescheEnde(''), '');
});

/* ================================================================
   fehlerText — aus Fehlern von Supabase und vom Netz einen kurzen
   freundlichen Satz machen. Alle Fehlerobjekte sind erfunden; die
   Tests schicken keine Anfragen ins Netz und nirgendwohin.
   ================================================================ */

test('fehlerText erkennt einen fehlenden Internet-Anschluss ("Failed to fetch")', async () => {
  const { fehlerText } = await logikLaden;
  assert.equal(
    fehlerText(new TypeError('Failed to fetch')),
    'Keine Verbindung. Prüfe dein Internet und versuch es gleich nochmal.');
});

test('fehlerText erkennt einen Netz-Fehler als Supabase-Fehlerobjekt', async () => {
  const { fehlerText } = await logikLaden;
  assert.equal(
    fehlerText({ message: 'NetworkError when attempting to fetch resource.' }),
    'Keine Verbindung. Prüfe dein Internet und versuch es gleich nochmal.');
});

test('fehlerText erkennt "fetch failed" (Node-Schreibweise) als keine Verbindung', async () => {
  const { fehlerText } = await logikLaden;
  assert.equal(
    fehlerText(new TypeError('fetch failed')),
    'Keine Verbindung. Prüfe dein Internet und versuch es gleich nochmal.');
});

test('fehlerText erkennt einen abgebrochenen Antrag (Timeout) als zu lange gedauert', async () => {
  const { fehlerText } = await logikLaden;
  assert.equal(
    fehlerText(new DOMException('The operation was aborted.', 'AbortError')),
    'Das hat zu lange gedauert. Versuch es gleich nochmal.');
  assert.equal(
    fehlerText({ message: 'Request timed out' }),
    'Das hat zu lange gedauert. Versuch es gleich nochmal.');
});

test('fehlerText erkennt eine pausierte Datenbank als "antwortet gerade nicht"', async () => {
  const { fehlerText } = await logikLaden;
  assert.equal(
    fehlerText({ message: 'Connection refused: database is paused' }),
    'Die Datenbank antwortet gerade nicht. Versuch es gleich nochmal.');
  assert.equal(
    fehlerText({ message: 'too many connections' }),
    'Die Datenbank antwortet gerade nicht. Versuch es gleich nochmal.');
});

test('fehlerText erkennt die Hausregel (42501, Zeile gehört nicht dir)', async () => {
  const { fehlerText } = await logikLaden;
  assert.equal(
    fehlerText({ code: '42501', message: 'new row violates row-level security policy' }),
    'Das darfst du nicht. Die Hausregeln erlauben das nicht.');
});

test('fehlerText erkennt eine ungültige Eingabe (22p02, falsches Zahlenformat)', async () => {
  const { fehlerText } = await logikLaden;
  assert.equal(
    fehlerText({ code: '22P02', message: 'invalid input syntax for type integer: "abc"' }),
    'Eingabe ungültig. Prüfe, was du eingetragen hast, und versuch es gleich nochmal.');
});

test('fehlerText erkennt eine verletzte Längen-Regel (23514, zu lange Notiz)', async () => {
  const { fehlerText } = await logikLaden;
  assert.equal(
    fehlerText({ code: '23514', message: 'value too long for character varying' }),
    'Eingabe ungültig. Prüfe, was du eingetragen hast, und versuch es gleich nochmal.');
});

test('fehlerText gibt den allgemeinen Satz für unbekannte Fehler', async () => {
  const { fehlerText } = await logikLaden;
  assert.equal(
    fehlerText({ code: 'P0001', message: 'irgend etwas ganz anderes' }),
    'Das hat nicht geklappt. Versuch es gleich nochmal.');
  assert.equal(
    fehlerText('irgendein unbekannter Klartext'),
    'Das hat nicht geklappt. Versuch es gleich nochmal.');
});

test('fehlerText bleibt stumm bei technischen Details und Schlüsseln', async () => {
  const { fehlerText } = await logikLaden;
  var geheim = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.irgendwas.geheim';
  assert.equal(
    fehlerText({ message: 'pg error at ' + geheim }),
    'Das hat nicht geklappt. Versuch es gleich nochmal.');
  assert.equal(
    fehlerText({ message: 'connect failed with sb_secret_ABCDEFGHIJKLMNOP' }),
    'Das hat nicht geklappt. Versuch es gleich nochmal.');
  assert.equal(
    fehlerText({ message: 'password authentication failed for user service_role' }),
    'Das hat nicht geklappt. Versuch es gleich nochmal.');
  /* Auch ein Datenbank-Fehler mit ganz fremdem Code bleibt beim Satz. */
  assert.equal(
    fehlerText({ code: '42P01', message: 'relation "notizx" does not exist' }),
    'Das hat nicht geklappt. Versuch es gleich nochmal.');
});

test('fehlerText gibt den allgemeinen Satz für fehlende und leere Eingaben', async () => {
  const { fehlerText } = await logikLaden;
  assert.equal(fehlerText(null), 'Das hat nicht geklappt. Versuch es gleich nochmal.');
  assert.equal(fehlerText(undefined), 'Das hat nicht geklappt. Versuch es gleich nochmal.');
  assert.equal(fehlerText(''), 'Das hat nicht geklappt. Versuch es gleich nochmal.');
  assert.equal(fehlerText({}), 'Das hat nicht geklappt. Versuch es gleich nochmal.');
});

test('fehlerText erkennt die Hausregel auch, wenn nur der Code kommt', async () => {
  const { fehlerText } = await logikLaden;
  assert.equal(
    fehlerText({ code: '42501' }),
    'Das darfst du nicht. Die Hausregeln erlauben das nicht.');
});

/* ================================================================
   listeSortieren und nurMeineZeilen — die zweite Sicherung hinter
   der Datenbank. Alle Zeilen und Datumswerte sind erfunden und
   fest; keine Anfrage geht ins Netz, nichts hängt am heutigen Datum.
   ================================================================ */

/* Erfundene Notiz-Zeilen, fest: Die Zeitstempel sind feste Werte
   aus der Vergangenheit, die Kennungen sind frei ausgedacht. */
var NOTIZ_ZEILEN_ERFUNDEN = [
  { id: 1, created_at: '2026-12-01T10:00:00', user_id: 'konto-a', person_kennung: 'person-1111', notiz: 'älteste' },
  { id: 3, created_at: '2026-12-03T10:00:00', user_id: 'konto-b', person_kennung: 'person-2222', notiz: 'von Konto B' },
  { id: 2, created_at: '2026-12-02T10:00:00', user_id: 'konto-a', person_kennung: 'person-1111', notiz: 'mittlere von A' },
  { id: 4, created_at: '2026-12-03T10:00:00', user_id: 'konto-a', person_kennung: 'person-1111', notiz: 'gleiche Sekunde wie id 3' }
];

test('listeSortieren ordnet erfundene Zeilen neueste zuerst', async () => {
  const { listeSortieren } = await logikLaden;
  const geordnet = listeSortieren(NOTIZ_ZEILEN_ERFUNDEN);
  assert.deepEqual(geordnet.map(function(z){ return z.id; }), [4, 3, 2, 1]);
});

test('listeSortieren ordnet bei gleicher Sekunde die größere id zuerst', async () => {
  const { listeSortieren } = await logikLaden;
  const geordnet = listeSortieren(NOTIZ_ZEILEN_ERFUNDEN);
  assert.equal(geordnet[0].id, 4);   /* id 4 und 3 teilen eine Sekunde — 4 gewinnt */
  assert.equal(geordnet[1].id, 3);
});

test('listeSortieren verändert die ursprüngliche Liste nicht', async () => {
  const { listeSortieren } = await logikLaden;
  const vorher = NOTIZ_ZEILEN_ERFUNDEN.map(function(z){ return z.id; });
  listeSortieren(NOTIZ_ZEILEN_ERFUNDEN);
  assert.deepEqual(NOTIZ_ZEILEN_ERFUNDEN.map(function(z){ return z.id; }), vorher);
});

test('listeSortieren verträgt leere und fehlende Listen', async () => {
  const { listeSortieren } = await logikLaden;
  assert.deepEqual(listeSortieren([]), []);
  assert.deepEqual(listeSortieren(null), []);
  assert.deepEqual(listeSortieren(undefined), []);
});

test('nurMeineZeilen angemeldet: nur Zeilen mit der eigenen Kontokennung bleiben', async () => {
  const { nurMeineZeilen } = await logikLaden;
  const meine = nurMeineZeilen(NOTIZ_ZEILEN_ERFUNDEN, 'konto-a', null);
  assert.deepEqual(meine.map(function(z){ return z.id; }), [1, 2, 4]);
  assert.ok(meine.every(function(z){ return z.user_id === 'konto-a'; }));
});

test('nurMeineZeilen angemeldet: fremde Zeilen (Konto B) bleiben draußen', async () => {
  const { nurMeineZeilen } = await logikLaden;
  const meine = nurMeineZeilen(NOTIZ_ZEILEN_ERFUNDEN, 'konto-b', null);
  assert.deepEqual(meine.map(function(z){ return z.id; }), [3]);
});

test('nurMeineZeilen als Gast: nur Zeilen mit der eigenen Geräte-Kennung bleiben', async () => {
  const { nurMeineZeilen } = await logikLaden;
  const meine = nurMeineZeilen(NOTIZ_ZEILEN_ERFUNDEN, null, 'person-1111');
  assert.deepEqual(meine.map(function(z){ return z.id; }), [1, 2, 4]);
});

test('nurMeineZeilen angemeldet lässt die Geräte-Kennung außer Acht (Konto geht vor)', async () => {
  const { nurMeineZeilen } = await logikLaden;
  /* Zeile 5 gehört Konto B, trägt aber versehentlich meine Geräte-Kennung —
     angemeldet zählt allein die Kontokennung, die Zeile bleibt draußen. */
  const zeilen = NOTIZ_ZEILEN_ERFUNDEN.concat([
    { id: 5, created_at: '2026-12-04T10:00:00', user_id: 'konto-b', person_kennung: 'person-1111', notiz: 'fremd, meine Geräte-Kennung' }
  ]);
  const meine = nurMeineZeilen(zeilen, 'konto-a', null);
  assert.deepEqual(meine.map(function(z){ return z.id; }), [1, 2, 4]);
});

test('nurMeineZeilen ohne Kennungen lässt alles durch (kein Filter)', async () => {
  const { nurMeineZeilen } = await logikLaden;
  assert.equal(nurMeineZeilen(NOTIZ_ZEILEN_ERFUNDEN, null, null).length, 4);
  assert.deepEqual(nurMeineZeilen([], 'konto-a', null), []);
  assert.deepEqual(nurMeineZeilen(null, 'konto-a', null), []);
});

/* ================================================================
   kiKaestenSammeln und kiKaestenAnwenden — KI-Rückmeldungen wandern
   mit in den Übungsstand (Teil „ki" im JSON der Spalte stand).
   Alle Kästen sind erfundene Objekte; kein Netz, kein heutiges
   Datum, kein Bildschirm.
   ================================================================ */

/* Erfundene Kästen, wie die App sie aus der Seite sammeln würde. */
var KI_KAESTEN_ERFUNDEN = {
  a: { text: '  Die Rechnung stimmt — 50 % sind richtig.  ', farbe: '', sichtbar: true, ok: true },
  b: { text: 'Die KI denkt …', farbe: '', sichtbar: true, ok: false },
  c: { text: 'Keine Verbindung. Versuch es gleich noch einmal.', farbe: 'var(--farbe-fehler)', sichtbar: true, ok: false },
  d: { text: '   ', farbe: '', sichtbar: true, ok: true }
};

test('kiKaestenSammeln behält nur fertige, gelungene Antworten', async () => {
  const { kiKaestenSammeln } = await logikLaden;
  const erg = kiKaestenSammeln(KI_KAESTEN_ERFUNDEN);
  assert.deepEqual(Object.keys(erg), ['a']);
});

test('kiKaestenSammeln schneidet Rand-Leerzeichen ab und räumt Farbe ein', async () => {
  const { kiKaestenSammeln } = await logikLaden;
  const erg = kiKaestenSammeln(KI_KAESTEN_ERFUNDEN);
  assert.equal(erg.a.text, 'Die Rechnung stimmt — 50 % sind richtig.');
  assert.equal(erg.a.farbe, '');
  assert.equal(erg.a.sichtbar, true);
});

test('kiKaestenSammeln verändert die Eingabe nicht', async () => {
  const { kiKaestenSammeln } = await logikLaden;
  kiKaestenSammeln(KI_KAESTEN_ERFUNDEN);
  assert.equal(KI_KAESTEN_ERFUNDEN.a.text, '  Die Rechnung stimmt — 50 % sind richtig.  ');
  assert.ok('b' in KI_KAESTEN_ERFUNDEN);
});

test('kiKaestenSammeln verträgt leere, fehlende und kaputte Kästen', async () => {
  const { kiKaestenSammeln } = await logikLaden;
  assert.deepEqual(kiKaestenSammeln({}), {});
  assert.deepEqual(kiKaestenSammeln(null), {});
  assert.deepEqual(kiKaestenSammeln(undefined), {});
  assert.deepEqual(kiKaestenSammeln({ a: null, b: 'kein Objekt', c: { ok: true } }), {});
});

test('kiKaestenAnwenden ruft setzen nur für gültige Kästen auf', async () => {
  const { kiKaestenAnwenden } = await logikLaden;
  const gespeichert = {
    a: { text: 'Rückmeldung von gestern', farbe: '', sichtbar: true },
    b: { text: '   ', farbe: '', sichtbar: true },
    c: { text: 'Noch eine Rückmeldung', farbe: 'var(--farbe-warnung)', sichtbar: false },
    d: { farbe: '', sichtbar: true }
  };
  const aufgerufen = [];
  const zahl = kiKaestenAnwenden(gespeichert, function(teil, werte){
    aufgerufen.push({ teil: teil, werte: werte });
  });
  assert.equal(zahl, 2);
  assert.equal(aufgerufen[0].teil, 'a');
  assert.equal(aufgerufen[0].werte.text, 'Rückmeldung von gestern');
  assert.equal(aufgerufen[1].teil, 'c');
  assert.equal(aufgerufen[1].werte.farbe, 'var(--farbe-warnung)');
  assert.equal(aufgerufen[1].werte.sichtbar, false);
});

test('kiKaestenAnwenden gilt fehlende sichtbar-Angabe als sichtbar', async () => {
  const { kiKaestenAnwenden } = await logikLaden;
  let bekommen = null;
  kiKaestenAnwenden({ a: { text: 'Nur Text' } }, function(teil, werte){ bekommen = werte; });
  assert.equal(bekommen.sichtbar, true);
});

test('kiKaestenAnwenden zählt 0 bei leerem Stand und fehlender setzen-Funktion', async () => {
  const { kiKaestenAnwenden } = await logikLaden;
  assert.equal(kiKaestenAnwenden({}, function(){ }), 0);
  assert.equal(kiKaestenAnwenden(null, function(){ }), 0);
  assert.equal(kiKaestenAnwenden(undefined, function(){ }), 0);
  assert.equal(kiKaestenAnwenden({ a: { text: 'Text' } }, null), 0);
});

/* ================================================================
   barwert — eine Zahlung aus der Zukunft auf heute abzinsen
   (die erste reine Rechnung des neuen Themas „Finanzierung und
   Investition", dynamische Investitionsrechnung).
   Alle Zahlen sind erfunden und so gewählt, dass sie exakt aufgehen;
   kein Netz, kein heutiges Datum, kein Bildschirm.
   ================================================================ */

test('barwert liest den Text über zuZahl und zinst "10.000 €" in 1 Jahr bei 25 % auf heute ab: 8.000', async () => {
  const { barwert } = await logikLaden;
  assert.equal(barwert('10.000 €', 25, 1), 8000);
});

test('barwert zinst über zwei Jahre: "10.000 €" in 2 Jahren bei 25 % werden 6.400', async () => {
  const { barwert } = await logikLaden;
  assert.equal(barwert('10.000 €', 25, 2), 6400);
});

test('barwert lässt die Zahlung bei Zins 0 unverändert', async () => {
  const { barwert } = await logikLaden;
  assert.equal(barwert('10.000 €', 0, 3), 10000);
});

test('barwert gibt NaN für unverständliche und fehlende Eingaben', async () => {
  const { barwert } = await logikLaden;
  assert.ok(Number.isNaN(barwert('viel', 5, 1)));
  assert.ok(Number.isNaN(barwert(null, 5, 1)));
  assert.ok(Number.isNaN(barwert(undefined, 5, 1)));
});

/* ================================================================
   kapitalwert — Kapitalwertmethode: die Barwerte der Rückflüsse
   zusammenzählen und die Anfangs-Auszahlung abziehen (zweite
   Rechnung des neuen Themas „Finanzierung und Investition“).
   Die Rückflüsse kommen als Liste von Texten, einer je Jahr —
   die erste Zahl gehört zu Jahr 1. Alle Zahlen sind erfunden und
   so gewählt, dass sie exakt aufgehen; kein Netz, kein heutiges
   Datum, kein Bildschirm.
   ================================================================ */

test('kapitalwert rechnet Barwerte der Rückflüsse minus Auszahlung: 10.000, Rückflüsse 9.000 und 6.250, Zins 25 % ergibt +1.200', async () => {
  const { kapitalwert } = await logikLaden;
  assert.equal(kapitalwert('10.000 €', ['9.000 €', '6.250 €'], 25), 1200);
});

test('kapitalwert ist genau 0, wenn die abgezinsten Rückflüsse die Auszahlung genau decken (12.500 bei 25 %)', async () => {
  const { kapitalwert } = await logikLaden;
  assert.equal(kapitalwert('10.000 €', ['12.500 €'], 25), 0);
});

test('kapitalwert wird negativ, wenn die Auszahlung überwiegt — die Investition lohnt sich nicht (−2.800)', async () => {
  const { kapitalwert } = await logikLaden;
  assert.equal(kapitalwert('10.000 €', ['9.000 €'], 25), -2800);
});

test('kapitalwert zinst bei Zins 0 nicht ab: Rückflüsse zusammen minus Auszahlung', async () => {
  const { kapitalwert } = await logikLaden;
  assert.equal(kapitalwert('10.000 €', ['4.000 €', '4.000 €', '4.000 €'], 0), 2000);
});

test('kapitalwert gibt NaN für unverständliche und fehlende Eingaben', async () => {
  const { kapitalwert } = await logikLaden;
  assert.ok(Number.isNaN(kapitalwert('viel', ['5.000 €'], 5)));
  assert.ok(Number.isNaN(kapitalwert('10.000 €', ['9.000 €', 'viel'], 5)));
  assert.ok(Number.isNaN(kapitalwert('10.000 €', null, 5)));
  assert.ok(Number.isNaN(kapitalwert('10.000 €', [], 5)));
});

/* ================================================================
   optimaleBestellmenge — wie viel gleichzeitig bestellen?
   (Thema „Material, Produktion und Absatz", Etappe 3)
   ================================================================ */

test('optimaleBestellmenge rechnet das erfundene Beispiel: 50 € Bestellkosten, 1.800 Stück Bedarf, 20 € Preis, 10 % Zinssatz ergibt 300 Stück', async () => {
  const { optimaleBestellmenge } = await logikLaden;
  assert.equal(optimaleBestellmenge('50 €', '1.800', '20 €', '10'), 300);
});

test('optimaleBestellmenge liest Prozent mit Nachkomma-Stelle: 12,5 % und 20 € ergibt 240', async () => {
  const { optimaleBestellmenge } = await logikLaden;
  /* 40 € Bestellkosten statt 50 — so kommt genau 240 heraus. */
  assert.equal(optimaleBestellmenge('40 €', '1.800', '20 €', '12,5'), 240);
});

test('optimaleBestellmenge rundet auf eine Nachkomma-Stelle kaufmännisch: ergibt 293,9', async () => {
  const { optimaleBestellmenge } = await logikLaden;
  /* erfundene Zahlen, absichtlich „unrund": Wurzel ≈ 293,93… */
  assert.equal(optimaleBestellmenge('48 €', '1.800', '20 €', '10'), 293.9);
});

test('optimaleBestellmenge gibt NaN, wenn eine Eingabe unverständlich ist', async () => {
  const { optimaleBestellmenge } = await logikLaden;
  assert.ok(Number.isNaN(optimaleBestellmenge('viel', '1.800', '20 €', '10')));
  assert.ok(Number.isNaN(optimaleBestellmenge('50 €', 'viel', '20 €', '10')));
  assert.ok(Number.isNaN(optimaleBestellmenge('50 €', '1.800', 'viel', '10')));
  assert.ok(Number.isNaN(optimaleBestellmenge('50 €', '1.800', '20 €', 'viel')));
  assert.ok(Number.isNaN(optimaleBestellmenge(null, '1.800', '20 €', '10')));
});

test('optimaleBestellmenge gibt NaN bei unmöglichen Werten: Lagerhaltungssatz 0 %, negative Bedarfsmenge, negativer Stückpreis', async () => {
  const { optimaleBestellmenge } = await logikLaden;
  assert.ok(Number.isNaN(optimaleBestellmenge('50 €', '1.800', '20 €', '0')));
  assert.ok(Number.isNaN(optimaleBestellmenge('50 €', '-1.800', '20 €', '10')));
  assert.ok(Number.isNaN(optimaleBestellmenge('50 €', '1.800', '-20 €', '10')));
});

/* ================================================================
   begruessungSatz — der Begrüßungs-Satz nach dem Anmelden
   (Idee 3 vom 18. Dezember 2026)
   ================================================================ */

/* Die Themen-Namen der App — dieselben fünf wie in index.html. */
var namen = {
  zuschlag: 'Zuschlagskalkulation',
  deckung: 'Deckungsbeitrag',
  breakeven: 'Break-even',
  invest: 'Finanzierung und Investition',
  material: 'Material, Produktion und Absatz'
};

test('begruessungSatz baut den Beispiel-Satz: Teil c) mit 0 Punkten heißt „bist du bei Teil c“', async () => {
  const { begruessungSatz } = await logikLaden;
  assert.equal(
    begruessungSatz('Alex', 'breakeven', namen, { a: '4', b: '8', c: '0' }, 20),
    'Willkommen zurück, Alex — bei Break-even bist du bei Teil c, dort fehlen noch Punkte.');
});

test('begruessungSatz ohne Namen lässt den Namen weg (kein „, null“ und kein Komma)', async () => {
  const { begruessungSatz } = await logikLaden;
  assert.equal(
    begruessungSatz('', 'breakeven', namen, { a: '4', b: '8', c: '0' }, 20),
    'Willkommen zurück — bei Break-even bist du bei Teil c, dort fehlen noch Punkte.');
  assert.equal(
    begruessungSatz(null, 'deckung', namen, { a: '0' }, 20),
    'Willkommen zurück — bei Deckungsbeitrag bist du bei Teil a, dort fehlen noch Punkte.');
});

test('begruessungSatz nimmt den ERSTEN Teil mit 0 Punkten (a vor c)', async () => {
  const { begruessungSatz } = await logikLaden;
  assert.equal(
    begruessungSatz('Alex', 'invest', namen, { a: '0', b: '8', c: '0' }, 20),
    'Willkommen zurück, Alex — bei Finanzierung und Investition bist du bei Teil a, dort fehlen noch Punkte.');
});

test('begruessungSatz liest Punkte auch als Zahl statt als Text (0 wie "0")', async () => {
  const { begruessungSatz } = await logikLaden;
  assert.equal(
    begruessungSatz('Alex', 'material', namen, { a: 4, b: 8, c: 0 }, 20),
    'Willkommen zurück, Alex — bei Material, Produktion und Absatz bist du bei Teil c, dort fehlen noch Punkte.');
});

test('begruessungSatz ohne Einträge gibt leeren Text — ein frisches Konto wird nicht begrüßt', async () => {
  const { begruessungSatz } = await logikLaden;
  assert.equal(begruessungSatz('Alex', 'breakeven', namen, {}, 20), '');
  assert.equal(begruessungSatz('Alex', 'breakeven', namen, null, 20), '');
  assert.equal(begruessungSatz('Alex', 'breakeven', namen, { a: null, b: null }, 20), '');
});

test('begruessungSatz ohne bekannten Themen-Namen gibt leeren Text', async () => {
  const { begruessungSatz } = await logikLaden;
  assert.equal(begruessungSatz('Alex', 'unbekannt', namen, { a: '0' }, 20), '');
  assert.equal(begruessungSatz('Alex', undefined, namen, { a: '0' }, 20), '');
});

test('begruessungSatz bei voller Punktzahl gratuliert statt zu mahnen', async () => {
  const { begruessungSatz } = await logikLaden;
  assert.equal(
    begruessungSatz('Alex', 'zuschlag', namen, { a: '4', b: '8', c: '4', d: '4' }, 20),
    'Willkommen zurück, Alex — bei Zuschlagskalkulation hast du zuletzt 20 von 20 Punkten. Stark!');
});

test('begruessungSatz mit Teil-Punkten, aber keinem einzigen 0-Punkte-Teil und ohne Gesamtzahl: ermutigt trotzdem', async () => {
  const { begruessungSatz } = await logikLaden;
  assert.equal(
    begruessungSatz(null, 'deckung', namen, { a: '4', b: '6', c: '3', d: '4' }, 17),
    'Willkommen zurück — bei Deckungsbeitrag hast du zuletzt 17 von 17 Punkten. Stark!');
});

test('begruessungSatz mit unbewerteten Teilen zeigt den ersten unbearbeiteten Teil (a fehlt ganz, b hat Punkte)', async () => {
  const { begruessungSatz } = await logikLaden;
  assert.equal(
    begruessungSatz(null, 'deckung', namen, { b: '4' }, 20),
    'Willkommen zurück — bei Deckungsbeitrag bist du bei Teil a, dort fehlen noch Punkte.');
});

/* ================================================================
   teilStandAusStand — die Punkte je Teil aus dem gespeicherten Stand
   (Reparatur vom 18. Dezember 2026) Die Spalte stand ist in der
   Datenbank vom Typ jsonb und kommt im Browser als fertiges Objekt
   an. Die Begrüßung versuchte früher, dieses Objekt noch einmal mit
   JSON.parse zu lesen — das scheitert immer, darum blieb der Kasten
   nach dem Ab- und Wieder-Anmelden leer. Das Lesen steht jetzt als
   eigener, getesteter Schritt hier.
   ================================================================ */

test('teilStandAusStand liest einen Stand als fertiges Objekt (so kommt er aus der Datenbank)', async () => {
  const { teilStandAusStand } = await logikLaden;
  assert.deepEqual(
    teilStandAusStand({ felder: {}, teilStand: { a: '4', b: '8', c: '0' } }),
    { a: '4', b: '8', c: '0' });
});

test('teilStandAusStand liest einen Stand auch als Text (alte Zeilen, zur Sicherheit)', async () => {
  const { teilStandAusStand } = await logikLaden;
  assert.deepEqual(
    teilStandAusStand('{"teilStand":{"a":"4"}}'),
    { a: '4' });
});

test('teilStandAusStand gibt null bei kaputtem Text, fehlendem Objekt oder fehlendem teilStand', async () => {
  const { teilStandAusStand } = await logikLaden;
  assert.equal(teilStandAusStand('kein JSON'), null);
  assert.equal(teilStandAusStand(null), null);
  assert.equal(teilStandAusStand(undefined), null);
  assert.equal(teilStandAusStand(42), null);
  assert.equal(teilStandAusStand({ felder: {} }), null);
  assert.equal(teilStandAusStand({ teilStand: 'kaputt' }), null);
});

test('Reparatur nachgestellt: ein Stand-Objekt aus der Datenbank führt zum Begrüßungs-Satz', async () => {
  const { teilStandAusStand, begruessungSatz } = await logikLaden;
  var punkte = teilStandAusStand({ felder: {}, teilStand: { a: '4', b: '8' } });
  assert.equal(
    begruessungSatz('Alex', 'breakeven', namen, punkte, 20),
    'Willkommen zurück, Alex — bei Break-even bist du bei Teil c, dort fehlen noch Punkte.');
});

/* ---------- Foto wählen (20.12.2026): die reinen Prüf-Teile ---------- */

test('fotoPruefen lässt normale Bild-Größen durch (null = in Ordnung)', async () => {
  const { fotoPruefen } = await logikLaden;
  const MB = 1024 * 1024;
  assert.equal(fotoPruefen('loesung.jpg', 2 * MB), null);
  assert.equal(fotoPruefen('loesung.jpg', 15 * MB), null);      /* genau 15 MB geht noch */
  assert.equal(fotoPruefen('loesung.jpg', 1), null);
  assert.equal(fotoPruefen('loesung.jpg', null), null);         /* Größe unbekannt: durchlassen */
});

test('fotoPruefen gibt einen freundlichen Satz bei leerer Wahl und bei über 15 MB', async () => {
  const { fotoPruefen } = await logikLaden;
  const MB = 1024 * 1024;
  assert.match(fotoPruefen('', null), /nicht geklappt/);
  assert.match(fotoPruefen(null, null), /nicht geklappt/);
  assert.match(fotoPruefen('loesung.jpg', 15 * MB + 1), /zu groß/);
  assert.match(fotoPruefen('loesung.jpg', 40 * MB), /zu groß/);
  assert.match(fotoPruefen('loesung.jpg', -5), /nicht geklappt/);
  assert.match(fotoPruefen('loesung.jpg', NaN), /nicht geklappt/);
});

test('fotoPruefen lehnt Nicht-Bild-Dateien freundlich ab und lässt Bilder durch', async () => {
  const { fotoPruefen } = await logikLaden;
  const MB = 1024 * 1024;
  assert.match(fotoPruefen('aufgabe.pdf', MB, 'application/pdf'), /kein Bild/);
  assert.match(fotoPruefen('text.txt', 100, 'text/plain'), /kein Bild/);
  assert.equal(fotoPruefen('loesung.jpg', MB, 'image/jpeg'), null);
  assert.equal(fotoPruefen('loesung.PNG', MB, 'image/png'), null);
  assert.equal(fotoPruefen('loesung.heic', MB, ''), null);   /* ohne Typ: Öffnen entscheidet */
  assert.equal(fotoPruefen('loesung.jpg', MB, 'IMAGE/JPEG'), null);  /* Groß/klein egal */
});

test('fotoKb rechnet die KB-Angabe aus der Base64-Länge', async () => {
  const { fotoKb } = await logikLaden;
  /* 3 Bytes werden in Base64 zu 4 Zeichen — „abc“ (3 Zeichen) → „YWJj“ (4 Zeichen).
     Eine winzige Zeichenkette rundet ehrlich auf 0 KB. */
  assert.equal(fotoKb('data:image/jpeg;base64,YWJj'), 0);
  assert.equal(fotoKb(''), 0);
  assert.equal(fotoKb(null), 0);
  assert.equal(fotoKb(undefined), 0);
  /* Ein 40-KB-Bild: Base64-Länge ≈ 40 * 1024 * 4/3 Zeichen. */
  var bild = 'data:image/jpeg;base64,' + 'A'.repeat(Math.round(40 * 1024 * 4 / 3));
  var kb = fotoKb(bild);
  assert.ok(kb >= 39 && kb <= 41, 'erwartet etwa 40 KB, bekommen ' + kb);
});

/* ---------- Foto auswerten (27.12.2026): KI-Antwort tolerant lesen ----------
   Erfahrung aus dem Live-Test: Das Modell hält sich nicht immer an das
   JSON-Zwangsformat und wickelt sein JSON gern in einen Satz oder in
   Markdown ein. Die reine Such-Funktion holt das JSON heraus — der
   Server-Teil api/bild.js nutzt dieselbe Spielregel. */

test('kiJsonAusText liest ein reines JSON-Objekt', async () => {
  const { kiJsonAusText } = await logikLaden;
  assert.deepEqual(kiJsonAusText('{"lesen":"MEK 100"}'), { lesen: 'MEK 100' });
});

test('kiJsonAusText holt das JSON aus einem Text mit Einleitung heraus', async () => {
  const { kiJsonAusText } = await logikLaden;
  const text = 'Hier ist meine Analyse: {"lesen":"MEK 100, Material-GK 50","korrekturvorschlag":""} Viel Erfolg!';
  assert.deepEqual(
    kiJsonAusText(text),
    { lesen: 'MEK 100, Material-GK 50', korrekturvorschlag: '' }
  );
});

test('kiJsonAusText holt das JSON aus einer Markdown-Klammerung', async () => {
  const { kiJsonAusText } = await logikLaden;
  const text = '```json\n{"lesen":"Kosten 50","fehleraufzeigen":""}\n```';
  assert.deepEqual(kiJsonAusText(text), { lesen: 'Kosten 50', fehleraufzeigen: '' });
});

test('kiJsonAusText erträgt geschweifte Klammern innerhalb der Werte', async () => {
  const { kiJsonAusText } = await logikLaden;
  assert.deepEqual(
    kiJsonAusText('{"lesen":"Die Menge {x} steigt um {y}"}'),
    { lesen: 'Die Menge {x} steigt um {y}' }
  );
});

test('kiJsonAusText gibt null zurück, wenn kein JSON herauszuholen ist', async () => {
  const { kiJsonAusText } = await logikLaden;
  assert.equal(kiJsonAusText('Die Antwort ist leider unlesbar.'), null);
  assert.equal(kiJsonAusText(''), null);
  assert.equal(kiJsonAusText('{ ohne schließende Klammer'), null);
  assert.equal(kiJsonAusText('} ohne öffnende Klammer {'), null);
  assert.equal(kiJsonAusText(null), null);
  assert.equal(kiJsonAusText(undefined), null);
  assert.equal(kiJsonAusText(42), null);
});

test('kiJsonAusText gibt null zurück bei zwei getrennten JSON-Objekten (bekannte Grenze, wie in api/ki.js)', async () => {
  const { kiJsonAusText } = await logikLaden;
  assert.equal(kiJsonAusText('Erstens: {"a":1} Zweitens: {"b":2}'), null);
});

test('fotoFelderAusAntwort liest ein reines JSON-Objekt in die vier Formularfelder', async () => {
  const { fotoFelderAusAntwort } = await logikLaden;
  assert.deepEqual(
    fotoFelderAusAntwort('{"lesen":"MEK 100","analysieren":"50 / 100 × 100 = 50","fehleraufzeigen":"stimmt","korrekturvorschlag":""}'),
    { lesen: 'MEK 100', analysieren: '50 / 100 × 100 = 50', fehleraufzeigen: 'stimmt', korrekturvorschlag: '' }
  );
});

test('fotoFelderAusAntwort holt die vier Felder aus einem Text mit Einleitung und Markdown', async () => {
  const { fotoFelderAusAntwort } = await logikLaden;
  const text = 'Gerne! Hier ist meine Analyse:\n```json\n{"lesen":"Kosten 50"}\n```\nViel Erfolg!';
  assert.deepEqual(
    fotoFelderAusAntwort(text),
    { lesen: 'Kosten 50', analysieren: '', fehleraufzeigen: '', korrekturvorschlag: '' }
  );
});

test('fotoFelderAusAntwort lässt unbekannte Felder weg und füllt fehlende leer', async () => {
  const { fotoFelderAusAntwort } = await logikLaden;
  const erg = fotoFelderAusAntwort('{"lesen":"a","unbekannt":"b","nochwas":{"x":1}}');
  assert.deepEqual(Object.keys(erg).sort(), ['analysieren', 'fehleraufzeigen', 'korrekturvorschlag', 'lesen']);
  assert.equal(erg.unbekannt, undefined);
  assert.equal(erg.analysieren, '');
});

test('fotoFelderAusAntwort säubert die Werte: Ränder trimmen, Werte über 200 Zeichen kürzen', async () => {
  const { fotoFelderAusAntwort } = await logikLaden;
  const lang = 'x'.repeat(250);
  const erg = fotoFelderAusAntwort('{"lesen":"  Text mit Rändern  ","analysieren":"' + lang + '"}');
  assert.equal(erg.lesen, 'Text mit Rändern');
  assert.equal(erg.analysieren.length, 200);
});

test('fotoFelderAusAntwort macht Nicht-Texte zu leeren Feldern — bleibt ein echter Text übrig, kommt er durch', async () => {
  const { fotoFelderAusAntwort } = await logikLaden;
  const erg = fotoFelderAusAntwort('{"lesen":"MEK 100","analysieren":50,"fehleraufzeigen":["a"],"korrekturvorschlag":null}');
  assert.deepEqual(erg, { lesen: 'MEK 100', analysieren: '', fehleraufzeigen: '', korrekturvorschlag: '' });
});

test('fotoFelderAusAntwort gibt null zurück, wenn in der ganzen Antwort kein einziger Feld-Text steckt', async () => {
  const { fotoFelderAusAntwort } = await logikLaden;
  assert.equal(fotoFelderAusAntwort('{"lesen":50,"analysieren":true,"fehleraufzeigen":["a","b"],"korrekturvorschlag":null}'), null);
  assert.equal(fotoFelderAusAntwort('{"lesen":"","analysieren":"","fehleraufzeigen":"","korrekturvorschlag":""}'), null);
});

test('fotoFelderAusAntwort gibt null zurück, wenn kein JSON herauszuholen ist (nur Fließtext)', async () => {
  const { fotoFelderAusAntwort } = await logikLaden;
  assert.equal(fotoFelderAusAntwort('Ich kann auf dem Foto leider nichts erkennen.'), null);
  assert.equal(fotoFelderAusAntwort(''), null);
  assert.equal(fotoFelderAusAntwort(null), null);
});

test('fotoFelderAusAntwort versteht auch andere übliche Feld-Namen (wechselnde Namen des Modells)', async () => {
  const { fotoFelderAusAntwort } = await logikLaden;
  const erg = fotoFelderAusAntwort('{"gelesen":"Kosten 50","rechenweg":"50 / 100","fehler":"Vorzeichen","korrektur":"plus statt minus"}');
  assert.deepEqual(erg, { lesen: 'Kosten 50', analysieren: '50 / 100', fehleraufzeigen: 'Vorzeichen', korrekturvorschlag: 'plus statt minus' });
});

test('fotoFelderAusAntwort holt Felder auch aus einem beschnittenen JSON heraus (Antwort zu lang abgeschnitten)', async () => {
  const { fotoFelderAusAntwort } = await logikLaden;
  const text = 'Hier die Analyse: {"lesen":"MEK 100, Material-GK 50","analysieren":"50 / 100 × 100 = 50","fehleraufze';
  const erg = fotoFelderAusAntwort(text);
  assert.equal(erg.lesen, 'MEK 100, Material-GK 50');
  assert.equal(erg.analysieren, '50 / 100 × 100 = 50');
  assert.equal(erg.fehleraufzeigen, '');
});

/* ================================================================
   uhrAusStand — die Zeit aus dem gespeicherten Stand lesen
   ================================================================
   Hintergrund (Fehler 27.12.2026): Die Stoppuhr lief bei jedem Öffnen
   von selbst weiter, wenn sie beim letzten Mal lief („uhrLaeuft" im
   Stand). Die Uhr soll aber NUR durch die Person selbst anlaufen —
   über den Knopf „▶ Start" oder das erste Tippen in ein Antwortfeld.
   Die Funktion liest deshalb nur die Sekunden und nie den Zustand
   „läuft". */

test('uhrAusStand liest die Sekunden aus einem gültigen Stand', async () => {
  const { uhrAusStand } = await logikLaden;
  assert.equal(uhrAusStand({ uhr: 125 }), 125);
  assert.equal(uhrAusStand({ uhr: 0 }), 0);
  assert.equal(uhrAusStand({ uhr: 12.9 }), 12);
});

test('uhrAusStand rundet Bruchteile ab und kennt keine negativen Zeiten', async () => {
  const { uhrAusStand } = await logikLaden;
  assert.equal(uhrAusStand({ uhr: -5 }), 0);
  assert.equal(uhrAusStand({ uhr: -0.1 }), 0);
});

test('uhrAusStand ignoriert den Zustand uhrLaeuft völlig — die Uhr läuft nie von selbst an', async () => {
  const { uhrAusStand } = await logikLaden;
  /* Auch wenn der gespeicherte Stand behauptet, die Uhr laufe: die
     Funktion gibt nur die Sekunden zurück, das Anwerfen ist Sache
     der Person (Knopf oder erstes Tippen). */
  const erg = uhrAusStand({ uhr: 90, uhrLaeuft: true });
  assert.equal(erg, 90);
  assert.equal(erg.laeuft, undefined);
});

test('uhrAusStand liefert 0 bei fehlender, kaputter oder leeren Angabe', async () => {
  const { uhrAusStand } = await logikLaden;
  assert.equal(uhrAusStand({}), 0);
  assert.equal(uhrAusStand({ uhr: 'keine Zahl' }), 0);
  assert.equal(uhrAusStand({ uhr: null }), 0);
  assert.equal(uhrAusStand(null), 0);
  assert.equal(uhrAusStand(undefined), 0);
  assert.equal(uhrAusStand('Text'), 0);
});

/* ================================================================
   fotoEntwurfLesen — den gesicherten Foto-Entwurf zurücklesen
   ================================================================
   Hintergrund (Fehler 27.12.2026): Die vier Foto-KI-Auswertungs-Felder
   wurden bei jedem Neuladen geleert — ihr Wert stand nur auf dem
   Bildschirm, gesichert war nichts. Die App sichert den Entwurf jetzt
   im sessionStorage des Browsers; das sichere Zurücklesen der
   gesicherten Zeichenkette macht diese Funktion (reiner Text, ohne
   Browser): Nur die vier bekannten Feld-Namen kommen durch, alles
   wird getrimmt und auf 200 Zeichen gekappt, Unlesbares wird komplett
   weggeworfen. So kann Unfug aus dem Speicher nie in die Felder
   gelangen. */

test('fotoEntwurfLesen liest eine gesicherte Zeichenkette in die Felder', async () => {
  const { fotoEntwurfLesen } = await logikLaden;
  const entwurf = fotoEntwurfLesen('{"lesen":"MEK 100","fehleraufzeigen":" 50 statt 100 "}');
  assert.deepEqual(entwurf, { lesen: 'MEK 100', fehleraufzeigen: '50 statt 100' });
});

test('fotoEntwurfLesen kennt nur die vier bekannten Feld-Namen', async () => {
  const { fotoEntwurfLesen } = await logikLaden;
  const entwurf = fotoEntwurfLesen('{"lesen":"a","fremd":"b","korrekturvorschlag":"c"}');
  assert.deepEqual(entwurf, { lesen: 'a', korrekturvorschlag: 'c' });
  assert.equal(entwurf.fremd, undefined);
});

test('fotoEntwurfLesen kappt zu lange Werte auf 200 Zeichen', async () => {
  const { fotoEntwurfLesen } = await logikLaden;
  const entwurf = fotoEntwurfLesen(JSON.stringify({ lesen: 'x'.repeat(250) }));
  assert.equal(entwurf.lesen.length, 200);
});

test('fotoEntwurfLesen wirft Unlesbares und Leeres komplett weg (null)', async () => {
  const { fotoEntwurfLesen } = await logikLaden;
  assert.equal(fotoEntwurfLesen('kein JSON'), null);
  assert.equal(fotoEntwurfLesen('[1,2]'), null);
  assert.equal(fotoEntwurfLesen('{"lesen":""}'), null);
  assert.equal(fotoEntwurfLesen('{"lesen":"   "}'), null);
  assert.equal(fotoEntwurfLesen(''), null);
  assert.equal(fotoEntwurfLesen(null), null);
  assert.equal(fotoEntwurfLesen(undefined), null);
  assert.equal(fotoEntwurfLesen(5), null);
});

/* ================================================================
   fotoLeerGrund — warum ein Foto-Feld leer geblieben ist
   ================================================================
   Hintergrund (Wunsch 31.12.2026): Das vierte Feld „Wie es richtig
   geht" blieb bei der Nutzerin leer — einmal, weil die Antwort der KI
   vor dem vierten Feld abgeschnitten wurde, und einmal, weil das Foto
   richtig war und das Feld absichtlich leer bleibt (die KI erfindet
   nichts). Beides sah für die Nutzerin gleich aus: kaputt. Die neue
   Funktion sagt der App zu JEDEM leeren Feld den Grund — die App zeigt
   ihn im Formular an, und die Nutzerin weiß, ob sie etwas tun muss. */

test('fotoLeerGrund nennt für ein abgeschnittenes Feld den Grund abgeschnitten', async () => {
  const { fotoLeerGrund } = await logikLaden;
  const antwort = '{"lesen":"MEK 100","analysieren":"50 / 100 × 100 = 50","fehleraufzeigen":"stimmt","korrekturvorschlag":"Kein Korrekt';
  const gruende = fotoLeerGrund(antwort);
  assert.equal(gruende.korrekturvorschlag, 'abgeschnitten');
  assert.equal(gruende.lesen, undefined);   /* volle Felder bekommen keinen Grund */
});

test('fotoLeerGrund nennt für ein leeres Feld im vollständigen JSON den Grund leer-erlaubt', async () => {
  const { fotoLeerGrund } = await logikLaden;
  const antwort = '{"lesen":"MEK 100","analysieren":"50 / 100 × 100 = 50","fehleraufzeigen":"Der Rechenweg stimmt, das Ergebnis ist richtig.","korrekturvorschlag":""}';
  const gruende = fotoLeerGrund(antwort);
  assert.equal(gruende.korrekturvorschlag, 'leer-erlaubt');
  assert.equal(gruende.lesen, undefined);
});

test('fotoLeerGrund kennt nur die vier bekannten Felder und liefert sonst ein leeres Objekt', async () => {
  const { fotoLeerGrund } = await logikLaden;
  assert.deepEqual(fotoLeerGrund('{"lesen":"a","analysieren":"b","fehleraufzeigen":"c","korrekturvorschlag":"d"}'), {});
  assert.deepEqual(fotoLeerGrund('Ich kann nichts erkennen.'), {});
  assert.deepEqual(fotoLeerGrund(''), {});
  assert.deepEqual(fotoLeerGrund(null), {});
});

/* ================================================================
   audioDatenUrl und audioPruefen — Aufnahme-Helfer des Sprech-Knopfs
   ================================================================
   Hintergrund (Wunsch 31.12.2026): Sprechen statt tippen. Der Browser
   zeichnet auf und wandelt selbst in WAV um; diese Helfer bauen die
   Base64-Daten-URL und prüfen sie, bevor sie an die Server-Funktion
   /api/sprache geht. Getestet wird ohne Mikrofon und ohne Netz — mit
   erfundenen Bytes. */

test('audioDatenUrl baut aus Bytes eine WAV-Daten-URL', async () => {
  const { audioDatenUrl } = await logikLaden;
  const bytes = new Uint8Array([82, 73, 70, 70, 1, 2, 3, 4]);   /* "RIFF" + Zahlen */
  const url = audioDatenUrl(bytes);
  assert.equal(url.indexOf('data:audio/wav;base64,'), 0);
  assert.ok(url.length > 'data:audio/wav;base64,'.length);
});

test('audioDatenUrl ohne Bytes kommt leer zurück', async () => {
  const { audioDatenUrl } = await logikLaden;
  assert.equal(audioDatenUrl(null), null);
  assert.equal(audioDatenUrl(undefined), null);
  assert.equal(audioDatenUrl(new Uint8Array(0)), null);
  assert.equal(audioDatenUrl('keine Bytes'), null);
});

test('audioPruefen lässt eine richtige Daten-URL durch (null)', async () => {
  const { audioPruefen } = await logikLaden;
  const url = 'data:audio/wav;base64,SGFsbG8=';   /* "Hallo" als Base64 */
  assert.equal(audioPruefen(url), null);
});

test('audioPruefen lehnt anderes als eine WAV-Daten-URL ab', async () => {
  const { audioPruefen } = await logikLaden;
  assert.ok(audioPruefen('data:image/jpeg;base64,SGFsbG8='));   /* falsche Art */
  assert.ok(audioPruefen('SGFsbG8='));                          /* kein Anfang */
  assert.ok(audioPruefen(''));                                  /* leer */
  assert.ok(audioPruefen(null));                                /* nichts */
});

test('audioPruefen lehnt eine zu große Aufnahme ab (über 2.000.000 Zeichen)', async () => {
  const { audioPruefen } = await logikLaden;
  const zuGroß = 'data:audio/wav;base64,' + 'A'.repeat(2000001);
  assert.equal(
    audioPruefen(zuGroß),
    'Die Aufnahme ist zu groß. Nimm sie bitte noch einmal auf — höchstens 30 Sekunden.');
});
