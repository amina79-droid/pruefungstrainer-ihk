/* Automatische Tests für den Prüfungstrainer IHK.
   Ausführen:  node test.js
   Das Skript liest index.html, führt den App-Code in einer
   gefälschten Mini-Umgebung aus und prüft die wichtigen Funktionen. */

'use strict';
const fs = require('fs');
const assert = require('assert');
const vm = require('vm');

/* ---------- 1. App-Code aus index.html herausnehmen ---------- */
const html = fs.readFileSync(__dirname + '/index.html', 'utf8');
const scriptStart = html.indexOf('<script>') + '<script>'.length;
const scriptEnd = html.indexOf('</script>');
if (scriptStart === -1 || scriptEnd === -1) {
  console.error('FEHLER: Kein <script>-Block in index.html gefunden.');
  process.exit(1);
}
const appCode = html.slice(scriptStart, scriptEnd);

/* ---------- 2. Mini-Umgebung bauen (alles, was die App braucht) ---------- */
function elementStub(id) {
  return {
    id: id,
    value: '',
    textContent: '',
    innerHTML: '',
    hidden: false,
    style: {},
    classList: {
      add: () => {}, remove: () => {}, toggle: () => {}, contains: () => false
    },
    dataset: {},
    setAttribute: () => {},
    getAttribute: () => null,
    addEventListener: () => {},
    querySelector: () => null,
    nextElementSibling: null
  };
}
const elemente = {};   // alle "Schein-Elemente" der Seite liegen hier
['uhrzeit','uhr-knopf','thema','gesamterg','musterbox','a1','a2','b1','b2','c1','d1',
 'b-a1','b-a2','b-b1','b-b2','b-c1','b-d1']
  .forEach(id => elemente[id] = elementStub(id));

const sandbox = {
  document: {
    getElementById: id => elemente[id] || elementStub(id),
    querySelectorAll: () => [],     // Seiten-Aufbau: macht im Test nichts
    addEventListener: () => {}
  },
  window: { scrollTo: () => {} },
  setInterval: () => 0, clearInterval: () => {}
};
vm.createContext(sandbox);

/* ---------- 3. App-Code ausführen ---------- */
try {
  vm.runInContext(appCode, sandbox);
  console.log('✅ App-Code lädt ohne Fehler');
} catch (e) {
  console.error('❌ App-Code hat einen Fehler: ' + e.message);
  process.exit(1);
}
/* ---------- Tests ---------- */
let bestanden = 0, gesamt = 0;
function pruefe(text, fn) {
  gesamt++;
  try { fn(); bestanden++; console.log('✅ ' + text); }
  catch (e) { console.log('❌ ' + text + ' — ' + e.message); }
}

const zuZahl = sandbox.zuZahl;
const pruefen = sandbox.pruefen;

/* Zahlen-Eingabe im deutschen Format */
pruefe('zuZahl: "50" wurde zu 50', () => assert.strictEqual(zuZahl('50'), 50));
pruefe('zuZahl: "160,00" wurde zu 160', () => assert.strictEqual(zuZahl('160,00'), 160));
pruefe('zuZahl: "960.000" wurde zu 960000 (Punkt = Tausender)', () =>
  assert.strictEqual(zuZahl('960.000'), 960000));
pruefe('zuZahl: "1.008.000,50" wurde zu 1008000,50', () =>
  assert.strictEqual(zuZahl('1.008.000,50'), 1008000.5));
pruefe('zuZahl: " 168 € " wurde zu 168 (€ wird weggenommen)', () =>
  assert.strictEqual(zuZahl(' 168 € '), 168));
pruefe('zuZahl: leerer Text ist NaN', () => assert.ok(isNaN(zuZahl(''))));
pruefe('zuZahl: "abc" ist NaN', () => assert.ok(isNaN(zuZahl('abc'))));

/* Bewertung mit Toleranz */
pruefe('pruefen: richtig (50 bei Toleranz ±0,5) = ok', () =>
  assert.strictEqual(pruefen(50, 50, 0.5), 'ok'));
pruefe('pruefen: 50,4 ist noch ok', () =>
  assert.strictEqual(pruefen(50, 50.4, 0.5), 'ok'));
pruefe('pruefen: 51 innerhalb 5×Toleranz = nah', () =>
  assert.strictEqual(pruefen(50, 51, 0.5), 'nah'));
pruefe('pruefen: 55 ist zu weit weg = nein', () =>
  assert.strictEqual(pruefen(50, 55, 0.5), 'nein'));

/* Bewertungsfunktion bewerten(): alles richtig ausgefüllt = 20/20 */
function allesAusfuellen(a1, a2, b1, b2, c1, d1) {
  elemente.a1.value = a1; elemente.a2.value = a2;
  elemente.b1.value = b1; elemente.b2.value = b2;
  elemente.c1.value = c1; elemente.d1.value = d1;
}
pruefe('bewerten: alle richtigen Antworten = 20/20 Punkte', () => {
  allesAusfuellen('50', '120', '960.000', '160', '168',
    'Unser Preis ist zu hoch. Wir können Kosten senken, z. B. beim Einkauf, ' +
    'oder den Gewinnaufschlag kleiner planen.');
  sandbox.bewerten();
  assert.match(elemente.gesamterg.textContent, /20 \/ 20 Punkte/);
  assert.match(elemente.gesamterg.textContent, /Prüfungsreif/);
});
pruefe('bewerten: Komma-Eingabe "160,00" zählt auch als richtig', () => {
  allesAusfuellen('50,0', '120,0', '960.000,00', '160,00', '168,00',
    'Preis zu hoch: Kosten senken und Gewinnaufschlag reduzieren, Qualität begründen.');
  sandbox.bewerten();
  assert.match(elemente.gesamterg.textContent, /20 \/ 20 Punkte/);
});
pruefe('bewerten: leere Felder = 4 Punkte nur für gute Textantwort', () => {
  allesAusfuellen('', '', '', '', '',
    'Preis zu hoch. Kosten senken und den Gewinnaufschlag reduzieren, Qualität begründen.');
  sandbox.bewerten();
  assert.match(elemente.gesamterg.textContent, /4 \/ 20 Punkte/);
});
pruefe('bewerten: falsche Zahlen = 0/20', () => {
  allesAusfuellen('30', '90', '800.000', '200', '210', 'keine Ahnung');
  sandbox.bewerten();
  assert.match(elemente.gesamterg.textContent, /0 \/ 20 Punkte/);
});

/* Taschenrechner-Logik */
function rechnerStub() {
  const r = elementStub('rechner');
  r.dataset = { disp: '0', acc: '', op: '', neu: '1' };
  r.querySelector = () => ({ set value(v) { r.value = v; }, get value() { return r.value; } });
  return r;
}
const dr = sandbox.trDruecke;
pruefe('Rechner: 960.000 × 1,05 = 1.008.000', () => {
  const r = rechnerStub();
  '960000'.split('').forEach(t => dr(r, t));
  dr(r, '×'); dr(r, '1'); dr(r, ','); dr(r, '0'); dr(r, '5'); dr(r, '=');
  assert.strictEqual(r.value, '1.008.000');
});
pruefe('Rechner: 960.000 ÷ 6.000 = 160', () => {
  const r = rechnerStub();
  '960000'.split('').forEach(t => dr(r, t));
  dr(r, '÷'); '6000'.split('').forEach(t => dr(r, t)); dr(r, '=');
  assert.strictEqual(r.value, '160');
});
pruefe('Rechner: Kettenrechnung 2 + 3 × 4: nach × steht 5 im Display', () => {
  const r = rechnerStub();
  dr(r, '2'); dr(r, '+'); dr(r, '3'); dr(r, '×');
  assert.strictEqual(r.value, '5');   // 2+3 fertig gerechnet, × wartet
});
pruefe('Rechner: Teilen durch 0 = Fehler', () => {
  const r = rechnerStub();
  dr(r, '5'); dr(r, '÷'); dr(r, '0'); dr(r, '=');
  assert.strictEqual(r.value, 'Fehler');
});
pruefe('Rechner: C löscht alles wieder auf 0', () => {
  const r = rechnerStub();
  dr(r, '1'); dr(r, '+'); dr(r, '2'); dr(r, 'C');
  assert.strictEqual(r.value, '0');
});

/* Wissenschaftliche Tasten */
pruefe('Rechner: √ 144 = 12', () => {
  const r = rechnerStub();
  '144'.split('').forEach(t => dr(r, t));
  dr(r, '√');
  assert.strictEqual(r.value, '12');
});
pruefe('Rechner: 12 x² = 144', () => {
  const r = rechnerStub();
  dr(r, '1'); dr(r, '2'); dr(r, 'x²');
  assert.strictEqual(r.value, '144');
});
pruefe('Rechner: 8 1/x = 0,125', () => {
  const r = rechnerStub();
  dr(r, '8'); dr(r, '1/x');
  assert.strictEqual(r.value, '0,125');
});
pruefe('Rechner: ± macht aus 5 ein -5 und zurück', () => {
  const r = rechnerStub();
  dr(r, '5'); dr(r, '±');
  assert.strictEqual(r.value, '-5');
  dr(r, '±');
  assert.strictEqual(r.value, '5');
});
pruefe('Rechner: √ aus negativer Zahl = Fehler', () => {
  const r = rechnerStub();
  dr(r, '4'); dr(r, '±');    /* -4 */
  dr(r, '√');
  assert.strictEqual(r.value, 'Fehler');
});
pruefe('Rechner: 50 % wird zu 0,5', () => {
  const r = rechnerStub();
  dr(r, '5'); dr(r, '0'); dr(r, '%');
  assert.strictEqual(r.value, '0,5');
});
pruefe('Rechner: 250.000 × 50 % = 125.000 (Praxisfall)', () => {
  const r = rechnerStub();
  '250000'.split('').forEach(t => dr(r, t));
  dr(r, '×'); dr(r, '5'); dr(r, '0'); dr(r, '%'); dr(r, '=');
  assert.strictEqual(r.value, '125.000');
});

/* ---------- Ergebnis ---------- */
console.log('');
console.log('Ergebnis: ' + bestanden + ' von ' + gesamt + ' Tests bestanden.');
process.exit(bestanden === gesamt ? 0 : 1);
