# DESIGN.md — Design-System des Prüfungstrainers

Gefühl: **ruhig, klar, ermutigend** · Vorbild: **Notion** (ruhige Flächen, klare
Typografie, wenig Deko — das Werkzeug tritt zurück, der Inhalt zählt).

Diese Datei ist verbindlich: Jede Seite der App folgt diesen Tokens, Komponenten
und Regeln. Sie beschreibt Version 1 und wächst mit der App mit.

---

## 1. Tokens

Tokens sind benannte Werte in `:root`. Niemand tippt Farben, Größen oder
Abstände direkt in den Code — es wird immer der Token benutzt. So bleibt das
Design überall gleich und lässt sich an einer Stelle ändern.

### Farben (hell / dunkel)

Diese Tabelle beschreibt die Farbwelt **Standard**. Daneben gibt es die zweite
Farbwelt **„Winter"** (nur andere Farb-Tokens) samt ihrem Umschalter — siehe
Abschnitt „Umschalter für die Farbwelt" unter Komponenten.

Die dunklen Werte greifen automatisch, wenn das Gerät auf den dunklen Modus
gestellt ist — dank `@media (prefers-color-scheme: dark)` am Ende des
Token-Blocks. In der App selbst muss dafür nichts umgeschaltet werden.

Wer selbst entscheidet, setzt das Attribut `data-theme` am `html`-Element:
`<html data-theme="hell">` zwingt die hellen Tokens, `<html data-theme="dunkel">`
die dunklen. Ohne Attribut folgt die App der Geräte-Einstellung. Die Wahl wird
im Browser gemerkt (localStorage).

| Token | Hell | Dunkel | Wozu es da ist |
|---|---|---|---|
| `--farbe-haupt` | `#1d6b57` | `#1d6b57` | Die Markenfarbe der App: Fläche und Rand des Haupt-Knopfes und andere Stellen, wo die App sich selbst zeigt. |
| `--farbe-kopf` | `#2456c9` | `#2456c9` | Die Farbe des Kopfbanners (Blaubanner mit Titel und Themawahl). Bewusst eine eigene Akzentfarbe, losgelöst von der Markenfarbe — sie färbt nur das Banner, sonst nichts. |
| `--farbe-auf-haupt` | `#ffffff` | `#ffffff` | Die Schriftfarbe auf einer Fläche in der Hauptfarbe (z. B. Beschriftung des Haupt-Knopfes). |
| `--farbe-haupt-text` | `var(--farbe-haupt)` | `#619789` | Helle Aufhellung der Hauptfarbe für Text, Links und Ränder, die auf normalen Flächen liegen und dort trotzdem ausreichen, dass man sie gut lesen kann. |
| `--farbe-hintergrund` | `#f6f7f9` | `#14171c` | Die Seite dahinter — der Grund, auf dem alle Karten liegen. |
| `--farbe-flaeche` | `#ffffff` | `#1e232a` | Die Farbe von Karten und Eingabefeldern, die vor dem Hintergrund liegen. |
| `--farbe-text` | `#1b1f24` | `#e8ebf0` | Der normale Lesetext auf Flächen. |
| `--farbe-text-leise` | `#59626e` | `#a1aab6` | Text mit zweiter Wichtigkeit: Hinweise, Quellenangaben, Platzhalter. |
| `--farbe-rand` | `#dde1e6` | `#343b46` | Dünne Linien und Ränder von Karten, Feldern und Tabellen. |
| `--farbe-erfolg` | `#1e7b4a` | `#4ade80` | Die Farbe für „richtig / geschafft“ — nur für Rand und Text, nie als Füllfläche. |
| `--farbe-fehler` | `#b42318` | `#f87171` | Die Farbe für „falsch / fehlt etwas“ — nur für Rand und Text, nie als Füllfläche. |
| `--farbe-warnung` | `#966113` | `#fbbf24` | Die Farbe für „teils richtig / fast geschafft“ — nur für Rand und Text, nie als Füllfläche. Der helle Ton ist bewusst dunkel gewählt, damit sein Kontrast auf Karten mindestens 4,5:1 beträgt. |

Voller Token-Block (hell + dunkel) zum Übernehmen:

```css
:root {
  --farbe-haupt: #1d6b57;
  --farbe-kopf: #2456c9;
  --farbe-auf-haupt: #ffffff;
  --farbe-haupt-text: var(--farbe-haupt);
  --farbe-hintergrund: #f6f7f9;
  --farbe-flaeche: #ffffff;
  --farbe-text: #1b1f24;
  --farbe-text-leise: #59626e;
  --farbe-rand: #dde1e6;
  --farbe-erfolg: #1e7b4a;
  --farbe-warnung: #966113;
  --farbe-fehler: #b42318;
  --schrift: system-ui, -apple-system, "Segoe UI", Roboto, sans-serif;
  --text-normal: 16px;
  --text-gross: 20px;
  --text-titel: 28px;
  --abstand: 16px;
  --ecke: 12px;
  --dauer: 150ms;
}
@media (prefers-color-scheme: dark) {
  :root {
    --farbe-hintergrund: #14171c;
    --farbe-flaeche: #1e232a;
    --farbe-text: #e8ebf0;
    --farbe-text-leise: #a1aab6;
    --farbe-rand: #343b46;
    --farbe-haupt-text: #619789;
    --farbe-erfolg: #4ade80;
    --farbe-warnung: #fbbf24;
    --farbe-fehler: #f87171;
  }
}
```

### Schrift

| Token | Wert | Wozu es da ist |
|---|---|---|
| `--schrift` | `system-ui, -apple-system, "Segoe UI", Roboto, sans-serif` | Die ganze App benutzt diese Schriftkette. Das Gerät nimmt selbst seine beste Bildschirmschrift — nichts wird aus dem Internet geladen. |

### Größen und Abstände

| Token | Wert | Wozu es da ist |
|---|---|---|
| `--text-normal` | `16px` | Der normale Text — auch die kleinste erlaubte Textgröße. |
| `--text-gross` | `20px` | Wichtiger Text, z. B. Unterzeilen oder Ergebnisse. |
| `--text-titel` | `28px` | Überschriften der Seiten (h1/h2). |
| `--abstand` | `16px` | Der Grundschrift-Abstand: Innenabstand von Karten, Abstand zwischen Bausteinen. Vielfache davon gruppieren (2×) oder trennen (½). |
| `--ecke` | `12px` | Der einheitliche Rundungs-Radius für Karten, Knöpfe und Eingabefelder. |
| `--dauer` | `150ms` | Die Dauer der Übergänge (Hover, Antippen): kurz und ruhig. Nie länger als 200ms — und bei „Bewegung reduzieren" im Gerät entfällt der Übergang ganz (siehe Abschnitt „Übergänge"). |
| `--breite-maximum` | `720px` | Die größte erlaubte Inhaltsbreite: Auf großen Bildschirmen bleibt der Inhalt schlank und steht in der Mitte; auf kleinen Bildschirmen füllt er die volle Breite. |

---

## 2. Komponenten

Es gibt einen vordefinierten Regelsatz für alle Komponenten, die in der App
verwendet werden dürfen. Neue Typen von Bausteinen nur nach Rücksprache mit
diesem Dokument.

### Knopf

```
Haupt-Knopf:            Neben-Knopf:

 ┌─────────────────┐    ┌─────────────────┐
 │      Speichern  │    │      Speichern  │
 └─────────────────┘    └─────────────────┘
   füllt, dunkelgrün      nur Rahmen, hell
```

Zwei Sorten mit klarer Rollenverteilung — der Haupt-Knopf nur **einmal pro
Sicht**, für die eine Aktion, die jetzt zählt (z. B. „Antworten bewerten“).
Alle anderen Knöpfe sind Neben-Knöpfe.

| Eigenschaft | Haupt-Knopf | Neben-Knopf |
|---|---|---|
| Füllung | `--farbe-haupt` | `--farbe-flaeche` |
| Schrift | `--farbe-auf-haupt` | `--farbe-haupt-text` |
| Rand | keiner | `1px solid var(--farbe-rand)` |
| Eckradius | `--ecke` | `--ecke` |
| Schriftgröße | `--text-normal` | `--text-normal` |
| Innenabstand | `--abstand` oben/unten und links/rechts | `--abstand` |
| Mindesthöhe | 44px | 44px |

Zustände (gelten für beide Sorten):

- **Hover** (Mauszeiger darüber): der Knopf dunkelt die Füllung um etwa 10 % ab —
  der Nutzer sieht damit, dass der Knopf klickbar ist. Beim Neben-Knopf wird
  stattdessen der Rand in `--farbe-haupt-text` sichtbar. Der Farbwechsel läuft
  sanft über einen Übergang der Dauer `--dauer` (siehe Abschnitt „Übergänge").
- **Antippen** (Finger oder Maus gedrückt): der Knopf dunkelt kurz etwas stärker
  ab (etwa 18 %) und zeigt damit: „dein Tipp ist angekommen".
- **Fokus** (Tastatur oder Klick): eine sichtbare Umrandung (`outline`) in
  `--farbe-haupt-text`, versetzt um 2px — wichtig für die Bedienung ohne Maus.
- **Deaktiviert**: das Element wird auf etwa 50 % Deckkraft gesetzt, der Cursor
  zeigt `not-allowed` — der Knopf bleibt sichtbar und leserlich, aber klickt nicht.

### Übergänge

Knöpfe, Reiter, Rechner-Tasten und Karten wechseln ihre Farbe **sanft statt
ruckartig** — das wirkt ruhig und zeigt, dass das Element lebt. Geltende Regeln:

- **Dauer:** immer `--dauer` (150ms) — nie länger als 200ms, nie animierte
  Bewegungen von Positionen, nur Farbwechsel (Füllung, Rand, Abdunkelung).
- **Was sich bewegt:** der Farbwechsel bei Hover und beim Antippen (`:active`)
  bei Knöpfen, Reitern, Rechner-Tasten — und bei Karten ein leises Nachdunkeln
  des Randes Richtung `--farbe-text-leise`.
- **„Bewegung reduzieren":** wer im Gerät `prefers-reduced-motion` eingestellt
  hat, bekommt **keinen** Übergang — der Farbwechsel springt direkt. Umgesetzt
  über eine eigene Media-Query, die `transition:none` setzt.

### Umschalter für helle und dunkle Farben

Ein Neben-Knopf, der oben rechts im Banner sitzt. Er zeigt mit
`🌙` bzw. `☀️` (nur Symbol) die Farbe, die ein Klick **einschaltet**, und
bekommt eine unsichtbare Beschriftung nur für Screenreader
(Klasse `.nur-sprache`). Ohne Klick folgt die App der Geräte-Einstellung;
eine eigene Wahl setzt `data-theme` am `html`-Element und wird im Browser
gemerkt.

### Umschalter für die Farbwelt (Standard ↔ Winter)

Ein Neben-Knopf, der neben dem Hell/Dunkel-Umschalter im Banner sitzt (bisher
nur auf der Styleguide-Seite). Er zeigt mit `❄️` bzw. `🌸` (nur Symbol) die
Farbwelt, die ein Klick **einschaltet**, und bekommt eine unsichtbare
Beschriftung nur für Screenreader (Klasse `.nur-sprache`). Die Wahl wird im
Browser gemerkt (localStorage, eigener Speicherplatz von Hell/Dunkel).

Die zweite Farbwelt **„Winter"** setzt am `html`-Element nur das Attribut
`data-farbwelt="winter"` — es ändern sich ausschließlich die Werte der
Farb-Tokens in `styles.css`, Schrift, Größen und Abstandsregeln bleiben
unverändert. Hell/Dunkel funktioniert in beiden Farbwelten gleich (dieselben
`data-theme`-Regeln wie im Standard). Das Kopfbanner bleibt auch im Winter
blau — nur kälter im Ton.

| Token | Winter (hell) | Winter (dunkel) |
|---|---|---|
| `--farbe-haupt` | `#2c6e9e` (Eisblau statt Grün) | wie rechts |
| `--farbe-kopf` | `#1e4e8c` | wie rechts |
| `--farbe-auf-haupt` | `#ffffff` | `#ffffff` |
| `--farbe-haupt-text` | `#1f4d7a` | `#7fb3d8` |
| `--farbe-hintergrund` | `#eef3f8` | `#12161e` |
| `--farbe-flaeche` | `#ffffff` | `#1a212c` |
| `--farbe-text` | `#1c2430` | `#e6ecf4` |
| `--farbe-text-leise` | `#56637a` | `#a0adc0` |
| `--farbe-rand` | `#d3dce8` | `#323d4d` |
| `--farbe-erfolg` / `--farbe-warnung` / `--farbe-fehler` | wie im Standard (geprüfte Kontraste bleiben erhalten) | wie im Standard |

### Umschalter für die Notizliste (Alle ↔ Nur meine)

Ein Neben-Knopf (`.btn.zweit`, Klasse `.nur-angemeldet`) in der Notiz-Karte
jedes Themas, zwischen dem Suchfeld und der Anzahl-Zeile. Er folgt demselben
Muster wie die anderen Umschalter: **sein Text zeigt an, was ein Klick
einschaltet** — zeigt die Liste gerade alle gemerkten Notizen, steht auf dem
Knopf „Nur meine"; zeigt sie nur die eigenen, steht „Alle" darauf. Ohne
Anmeldung ist der Knopf unsichtbar — dort gibt es nur die Ansicht „Alle"
(Hausregel: „Nur meine" ist ein Blick auf die eigene Nutzer-ID, den es nur
angemeldet geben darf). Die Wahl gilt je Thema und wird nicht gemerkt — nach
jedem Neuladen und nach jedem An-/Abmelden gilt wieder „Alle".

- **„Alle":** die Liste fragt ohne Besitz-Filter — Lesen darf laut Hausregeln
  jeder; die Anzahl-Zeile sagt „… gemerkt (alle)". Eigene Einträge tragen
  „von dir" (`.von-dir-zeichen`).
- **„Nur meine":** die Liste fragt die Datenbank nach Einträgen mit `user_id`
  gleich der eigenen Nutzer-ID; die Anzahl-Zeile sagt „… eigene Notiz/Notizen
  gemerkt".

### Startbereich (erster Bildschirm)


Der erste Bildschirm leitet mit drei Ebenen — oben klar, darunter alles zurückhaltend:

```
┌─────────────────────────────────┐
│  🔎 Prüfungstrainer IHK         │  ← h1 im Banner
│  Ein Satz, was die App tut      │  ← .kopf-beschreibung
├─────────────────────────────────┤
│  [ ✍️ Zur Aufgabe üben ]        │  ← genau EIN Haupt-Knopf
│  ─ alles andere darunter ─      │  ← Reiter, Karten, Rückmeldungen
└─────────────────────────────────┘
```

- **Name der App:** `h1` im Kopfbanner.
- **Ein Satz, was sie tut:** `.kopf-beschreibung` im Banner — weiß auf der
  Bannerfarbe (`--farbe-auf-haupt`, Deckkraft 85 %), Schriftgröße `--text-normal`.
- **Genau ein Haupt-Knopf** direkt darunter (`.startbereich`) für die wichtigste
  Aktion aus SPEC.md: „Zur Aufgabe üben" (öffnet den Reiter Bearbeiten).
  Er gilt nur, bis man im Reiter Bearbeiten ist — dort ist der Haupt-Knopf
  „Antworten bewerten" (siehe Regel: ein Haupt-Knopf pro Sicht).
- **Alles andere tritt zurück:** Themenwahl als schmales Dropdown im Banner,
  Reiter als Neben-Flächen, Erklärungen als Karten unterhalb.
- **Hilfe-Verweis im Banner:** ein Neben-Knopf mit „?" (Klasse `.kopf-frage`,
  Farbe `--farbe-fehler`, fett) neben dem Hell/Dunkel-Umschalter (Link auf
  `hilfe.html`) — unsichtbare Beschriftung „Hilfe-Seite öffnen" für
  Screenreader (Klasse `.nur-sprache`). **Beide Kopf-Symbol-Knöpfe (🌙 und ?)
  sind gleich groß:** Inhalt zentriert, mindestens 3 × `--abstand` breit,
  Knopf-Mindesthöhe 44px. Das Rot dient hier rein als Blickfang für die
  Hilfe, nicht als Zustandsfarbe.

### Entwurf: Poster-Startseite (entwurf.html)

Eine Probe, wie eine mutigere erste Seite aussehen kann — index.html bleibt
unverändert. Neue Bausteine dieser Seite:

- **Plakat (`.plakat`):** eine große Fläche in der Markenfarbe
  (`--farbe-haupt`) mit weißer Schrift (`--farbe-auf-haupt`), Überschrift in
  `--text-titel`, Schriftgewicht 800, Innenabstand `2 × --abstand`.
- **Plakat-Knopf (`.plakat-knopf`):** heller Knopf auf der farbigen Fläche —
  Füllung `--farbe-flaeche`, Schrift `--farbe-haupt-text`, Eckradius `--ecke`,
  Mindesthöhe 44px.
- **Nummern-Karten (`.wegweiser`):** normale Karten, vor denen eine große
  Nummer (`--text-titel`, 800) in `--farbe-haupt-text` steht.

### Karte

Karten sind die Behälter für alles: Erklärungen, Aufgaben, Formeln, Musterlösungen.
Sie sorgen dafür, dass zusammengehörige Inhalte optisch eine Einheit bildenden
Gruppe wirken.

```
┌─────────────────────────────┐
│  Titel der Karte            │
│  Inhalt …                   │
│                             │
└─────────────────────────────┘
```

- Füllung: `--farbe-flaeche`
- Rand: `1px solid var(--farbe-rand)`
- Eckradius: `--ecke`
- Innenabstand: `--abstand` (an allen vier Seiten)
- Abstand zur nächsten Karte: `--abstand`
- Schrift: Überschrift `--text-gross`, Inhalt `--text-normal` in `--farbe-text`
- **Hover:** der Rand dunkelt sanft nach Richtung `--farbe-text-leise` (Dauer
  `--dauer`) — ein leises Zeichen, kein Aufdrücken; die Karte bleibt ruhig.

### Klebriger Haupt-Knopf auf dem Handy

Auf schmalen Bildschirmen (bis 720 px) klebt der Haupt-Knopf unten am
Bildschirmrand fest — die eine Aktion, die jetzt zählt („Zur Aufgabe üben“ im
Reiter Nachlesen, „Antworten bewerten“ im Reiter Bearbeiten), bleibt so immer
in Daumenweite. Der Haupt-Knopf füllt dabei die Bildschirmbreite abzüglich
`--abstand` an beiden Seiten und sitzt `calc(.5 * var(--abstand))` über dem
Rand; der Seiteninhalt bekommt unten so viel Platz, dass nichts unter dem
Knopf stecken bleibt. Neben-Knöpfe und Aufklapper bleiben im Textfluss.

- Umsetzung: über eine Media-Query `(max-width: 720px)`, nur für den
  Haupt-Knopf — auf großen Bildschirmen bleibt er im Textfluss.
- Farben und Maße unverändert: Füllung `--farbe-haupt`, Schrift
  `--farbe-auf-haupt`, Eckradius `--ecke`, Mindesthöhe 44px.

### Eingabefeld mit Beschriftung

Jedes Eingabefeld hat immer eine sichtbare Beschriftung **oberhalb** des Feldes
(wichtig für Screenreader und für das Verständnis, was wo einzugeben ist) und
bekommt einen Hilfetext, wenn die Antwort falsch oder fast richtig ist.

```
Selbstkosten je Stück in €
┌────────────────────────────────────┐
│ 160,00                             │
└────────────────────────────────────┘
Hinweis …
```

- Beschriftung: `--text-normal`, `--farbe-text`, halbfett
- Feld: Füllung `--farbe-flaeche`, Rand `1px solid var(--farbe-rand)`,
  Eckradius `--ecke`, Schrift `--text-normal` in `--farbe-text`
- Innenabstand: `--abstand`
- Mindesthöhe: 44px (gleiche Daumen-Regel wie bei Knöpfen)
- **Fokus** wie bei Knöpfen: Umrandung in `--farbe-haupt-text`

### Hinweis für Erfolg und Fehler

Hinweise folgen immer derselben Bauplan-Formel: **Rahmen plus Text in der
Farbe, aber nie eine Fläche voll in der Farbe** — so bleibt die Seite ruhig,
und farbschwache Personen erkennen den Zustand zusätzlich am Text.

```
╔══════════════════════════╗   ← 1px Rand in --farbe-erfolg / --farbe-fehler
║ ● Richtig — 2/2 Punkte   ║   ← Text und Punkt in derselben Farbe
│ Erklärung …              │   ← restlicher Text in --farbe-text
╚══════════════════════════╝
```

- Rand: `1px solid var(--farbe-erfolg)` bzw. `1px solid var(--farbe-fehler)`
- Prüfsymbol und Zustandstext: `--farbe-erfolg` bzw. `--farbe-fehler`
- Erklärungstext: `--farbe-text` bzw. `--farbe-text-leise`
- Füllung: `--farbe-flaeche` (keine Farbfläche!)
- Eckradius: `--ecke`, Innenabstand: `--abstand`
- Zusätzlich zum Farbkode immer ein Text („richtig“/„falsch“) — Farbe allein
  trägt nie eine Bedeutung.

Derselbe Bauplan gilt für die Stufe „teils richtig“ mit `--farbe-warnung`.

### Taschenrechner (hinter jeder Teilaufgabe)

Der Rechner sitzt hinter jedem Aufklapper „▸ Taschenrechner anzeigen“ und folgt
denselben Tokens wie die ganze App — schlichte Fläche, klare Tasten, keine
Deko. Er rechnet mit deutscher Schreibweise (Komma als Dezimaltrennzeichen,
Punkt als Tausendertrennzeichen).

```
┌──────────────────────────────┐
│                      0       │  ← Anzeige (rechtsbündig, --text-gross)
│  M 1.500 · A 37.500          │  ← Lager-Zeile (nur wenn belegt, leise)
│  Runden auf: automatisch ▾   │  ← Rundungswahl (klein, --farbe-text-leise)
│  250.000 × 15 % = 37.500     │  ← Verlauf: letzte 5 Rechnungen, leise
│  [M+][M−][MR][MC]            │  ← klassischer Speicher
│  [MS][Ans][A][B]             │  ← MS-Ziel-Wahl, Ans, Variablen A–B
│  [C][D][E][F]                │  ← Variablen C–F
│  [(] [ )][xʸ][√ ]            │
│  [x²][log][ln][1/x]          │
│  [± ][C][⌫][÷ ]              │
│  [7][8][9][× ]               │
│  [4][5][6][− ]               │
│  [1][2][3][+ ]               │
│  [,][0  0][%][= ]            │
└──────────────────────────────┘
```

- **Box (`.rechner`)**: Füllung `--farbe-hintergrund`, Rand
  `1px solid var(--farbe-rand)`, Eckradius `--ecke`, größte Breite 330px.
- **Anzeige (`.rechner-anzeige`)**: Füllung `--farbe-flaeche`, Schrift
  `--text-gross`, rechtsbündig, Tabular-Ziffern. Zeigt den laufenden
  Rechenweg, erstreckt sich bei langen Rechnungen nach links ( scrollbar).
  Im Fehlerfall zeigt sie „Fehler" in Text und Rand `--farbe-fehler` —
  Bauplan wie die Ampel: Rand plus Text, nie eine gefüllte Fläche. Der
  Zustand endet bei der nächsten Tasteneingabe.
- **Lager-Zeile (`.rechner-lager`)**: direkt unter der Anzeige; listet
  belegte Speicherplätze als „M 1.500 · A 37.500" (Klassischer Speicher M
  und jede Variable A–F mit Wert ≠ 0). So sieht man vor MR, Ans oder
  Variablen-Taste, was eingesetzt würde — ohne den Wert blind in die
  Rechnung zu holen. Schrift `--text-normal` in `--farbe-text-leise`,
  Tabular-Ziffern, kein Rand; unsichtbar, solange alles auf 0 steht.
- **Rundungswahl (`.rechner-rundung`)**: Beschriftung „Runden auf“ plus
  schmales Auswahl-Feld — automatisch, 0 bis 4 Nachkommastellen
  (Voreinstellung: 2, für Euro-Beträge). Wirkt auf angezeigte Ergebnisse und
  den Verlauf; intern wird ungerundet weitergerechnet.
- **Verlauf (`.rechner-verlauf`)**: die letzten 5 Einträge als Zeilen,
  neueste oben; nur sichtbar, nachdem etwas gerechnet oder gespeichert wurde.
  Rechnungen stehen als „Rechnung = Ergebnis“, Speicher-Vorgänge als
  „A ← 37.500“ oder „M+ → 1.500“. Farbe `--farbe-text-leise`, Schrift
  `--text-normal`.
- **Tasten**: alle min. 44px hoch (Zahlen-Reihe 48px), Füllung `--farbe-flaeche`,
  Rand `--farbe-rand`, Eckradius `--ecke`, Schrift `--text-normal`. Helfer-
  Tasten (`.op` — Klammern, xʸ, √, x², log, ln, 1/x, ±, C, ⌫, ÷, ×, −, +, %)
  und Speicher-/Variablen-Tasten (`.sp` — MS, M+, M−, MR, MC, Ans, A–F) in
  `--farbe-hintergrund`. Die `=`-Taste: Füllung `--farbe-haupt`, Schrift
  `--farbe-auf-haupt` (einzige Ausnahme von „ein Haupt-Knopf pro Sicht“ —
  sie ist der klarste Punkt des Rechners).
- **MS im Bereit-Modus**: nach Drücken von `MS` wartet der Rechner auf das
  Ziel A–F; die gedrückte Taste bekommt einen Rand in `--farbe-haupt-text`
  (`.bereit`), bis eine Variablen-Taste folgt.
- **Alles in einem Raster**: Alle Tasten — Speicher, Variablen, wissenschaftliche
  Tasten und Zahlen — liegen in einem 4-Spalten-Raster (Spalten je
  `minmax(0,1fr)`, damit lange Beschriftungen nichts über den Rand treiben;
  Abstand `calc(.5 * var(--abstand))` = 8px Daumen-Regel, Tasten 48px hoch).
  Nach den drei obersten Zeilen folgt ein zusätzlicher Abstand
  (`calc(.5 * var(--abstand))`), der den Speicher-Block von der Rechenfläche
  trennt.

### Speicher-Hinweis

Ein kurzer Text neben der Stoppuhr, der zeigt: Die Eingaben sind gesichert.
Er ist normalerweise unsichtbar und erscheint nach jedem Speichern für wenige
Sekunden, danach verschwindet er wieder.

- Text: `✓ gespeichert`, Farbe `--farbe-erfolg`, Schriftgröße `--text-normal`
- Keine Fläche, kein Rand — nur der kurze Text, damit die Seite ruhig bleibt

### Datenbank-Status

Ein kurzer Text neben der Stoppuhr (nach dem Speicher-Hinweis), der erklärt,
was die Datenbank gerade macht, seit die App zu Supabase verbunden ist.

- Zustand „Lädt …": Farbe `--farbe-text-leise`, Schriftgröße `--text-normal`
- Zustand „verstanden" (kein Text): bleibt leer und verschwindet
- Zustand Fehler: kurzer Satz in einfacher Sprache (z. B. „Datenbank nicht
  erreichbar — …"), Farbe `--farbe-fehler`, Schriftgröße `--text-normal`
- Keine Fläche, kein Rand; der genaue technische Fehler steht in der Konsole.
  Farbe trägt nie allein die Bedeutung — der Text erklärt es immer mit.

### Notizbereich (Bearbeiten-Reiter)

Eine eigene Karte am Ende jedes Themen-Bereichs, in der die lernende Person
eine eigene Notiz zur Aufgabe festhält — mehrzeilig, auch für längere Texte.
Gespeichert wird nur über den Knopf „Notiz merken" (Neben-Knopf), nicht beim
Tippen. Gemerkte Notizen erscheinen darunter als kleine Liste (neueste oben),
die beim Öffnen aus der Datenbank gefüllt wird; der neueste Eintrag steht
zugleich als Vorgabe im Feld.

**Die Datenbank macht die Arbeit:** Sortieren (neueste zuerst), Suchen
(Groß- und Kleinschreibung egal) und Zählen passieren in der Datenbank,
nicht im Browser. Die Liste zeigt die neuesten 10 Notizen, gezählt wird
aber immer alles.

```
Meine Notiz zu dieser Aufgabe
Deine eigene Notiz zu dieser Aufgabe
┌────────────────────────────────────┐
│ Zuschlagssätze nochmal üben …      │   ← Textfeld (mehrzeilig)
└────────────────────────────────────┘
[ ✓ Notiz merken ]  ✓ Notiz gemerkt

In den gemerkten Notizen suchen      ← Suchfeld (Suchtext eingeben)
┌────────────────────────────────────┐
│ üben                               │
└────────────────────────────────────┘
2 passende Notizen gefunden          ← Anzahl-Zeile, --farbe-text-leise
┌────────────────────────────────────┐
│ 07.12.2026, 10:05                  │   ← Datum, --farbe-text-leise
│ Zuschlagssätze nochmal üben        │   ← Notiztext, --farbe-text
│ [ ✓ erledigt ]                     │   ← Unter-Knopf je Eintrag (offen)
│ …  ✓ erledigt                      │   ← gehakt: --farbe-erfolg, fett
└────────────────────────────────────┘
```

- Beschriftung: wie beim Eingabefeld mit Beschriftung (`--text-normal`,
  `--farbe-text`, halbfett, oberhalb des Feldes)
- Textfeld: wie `textarea` im Eingabefeld-Abschnitt (Mehrzeilig, min. 44px,
  min. 110px hoch, Fokus-Umrandung `--farbe-haupt-text`)
- Merk-Knopf: Neben-Knopf (`.btn.zweit`), mindestens 44px hoch
- „✓ Notiz gemerkt": wie der Speicher-Hinweis (`--farbe-erfolg`, sonst unsichtbar)
- Suchfeld: einzeiliges Eingabefeld wie das Eingabefeld mit Beschriftung
  (`input type="text"` im `.notiz-zeile`-Aufbau); beim Tippen kurze Pause
  (300 ms), dann sucht die Datenbank neu — Groß- und Kleinschreibung egal
- Anzahl-Zeile: `.hinweis` (`--farbe-text-leise`, `--text-normal`) direkt
  über der Liste, mit `aria-live="polite"`; ohne Suche „X Notizen gemerkt",
  bei Suche „X passende Notizen gefunden"; ohne Suche mit mehr als 10
  Notizen fügt sie hinzu „— die Liste zeigt die neuesten 10"
- Liste: schlichte Karten mit Rand `1px solid var(--farbe-rand)`, Füllung
  `--farbe-flaeche`, Eckradius `--ecke`; links ein ruhiger Merk-Streifen in
  `--farbe-haupt-text`; oben Datum/Uhrzeit in `--farbe-text-leise`, darunter
  der Notiztext in `--farbe-text` mit Wortumbruch (auch lange Wörter brechen)
- Erledigt-Haken je Listen-Eintrag: offen als Aufklapper-Knopf
  (`.btn.aufklapp`, in der Liste kompakter gepolstert, min. 44px hoch,
  Beschriftung „✓ erledigt"); gehakt ersetzt der Knopf durch Text
  „✓ erledigt" in `--farbe-erfolg` und fett. Der Haken ist eine neue
  Zeile in der Datenbank (kein Ändern der Notiz) und bleibt.
- Leere Liste: kurzer leiser Hinweis statt leerer Fläche — ohne Suche
  „Noch keine Notiz gemerkt.", bei Suche ohne Treffer „Keine Notiz passt
  zu dieser Suche."

**Seit 27.12.2026 steht der ganze Nachschlage-Block hinter einem Aufklapper**
(„▸ Gemerkte Notizen — suchen, ansehen, abhaken" / aufgeklappt „▾"): Suche,
Umschalter, Liste, Zusammenfassungs-Knopf und Hinweise — alles, was zur
Liste gehört — wohnt innerhalb des `details`; zugeklappt bleibt von der
Karte nur die summary-Zeile. Die Notiz selbst (Feld + „✓ Notiz merken")
bleibt oberhalb offen — sie ist das aktive Arbeiten; die Liste ist das
Nachschlagen (Wunsch 27.12.: die wiederholten Listen am Seitenende seien
unübersichtlich). Baustein derselbe wie beim Lösungsweg (`details`/`summary`).

```
Meine Notiz zu dieser Aufgabe
[ Textfeld ]  [ ✓ Notiz merken ]           ← bleibt offen (aktives Arbeiten)
▸ Gemerkte Notizen — suchen, ansehen, abhaken   ← summary (zugeklappt)
  (aufgeklappt:)
  In den gemerkten Notizen suchen
  ┌────────────────────────────────────┐
  │ üben                               │
  └────────────────────────────────────┘
  2 passende Notizen gefunden
  [ Nur meine ] / [ Alle ]               ← Umschalter, nur angemeldet
  ┌────────────────────────────────────┐
  │ 07.12.2026, 10:05                  │
  │ Zuschlagssätze nochmal üben        │
  │ [ ✓ erledigt ]      [ 🔊 Vorlesen ]│
  └────────────────────────────────────┘
  [ 🤖 Meine Einträge zusammenfassen ]
```

### Alles zurücksetzen in der Stoppuhr-Zeile (seit 15. Dezember 2026)

Der Neben-Knopf **„↺ Alles zurücksetzen"** steht in der Aufgaben-Karte jedes
Themas **in der Stoppuhr-Zeile, rechts neben dem Uhr-Knopf („▶ Start" /
„⏸ Stopp")** — an der Stelle, die man beim Üben immer zuerst sieht, ganz ohne
Scrollen. Er leert Antworten, Bewertungen, Punkte, die KI-Rückmeldungen und
die Stoppuhr für einen neuen Übungsversuch (wie gehabt, erst nach einer
Nachfrage). Der frühere eigene Uhr-Knopf „↺ Zurücksetzen" ist damit entfallen:
Die eine Knopf-Reihe oben macht beide Arbeiten (Uhr auf null und alles leeren)
in einem Knopf.

```
Bearbeitungszeit: 25 Minuten · 20 Punkte
00:00 [▶ Start] [↺ Alles zurücksetzen]        ← Neben-Knopf (.btn zweit)
Ziel: in unter 25 Minuten fertig sein.
✓ gespeichert
```

- Nur vorhandene Bausteine: Neben-Knopf (`.btn zweit`) in der vorhandenen
  Stoppuhr-Zeile (`.stoppuhr`, flex-wrap erlaubt das Umbrechen auf schmalen
  Bildschirmen). Kein neuer Token, keine neue Farbe. Der bisherige standalone
  „↺ Zurücksetzen"-Knopf der Uhr und der Knopf in der Auswerten-Karte sind
  entfallen — es gibt genau einen Reset je Thema.
- Verhalten unverändert: `allesZuruecksetzen(thema)` fragt nach („Wirklich
  alles zurücksetzen? …"), leert die Ansicht (`ansichtLeeren`) inklusive
  Stoppuhr (`uhrZurueck`-Arbeit bleibt in `ansichtLeeren`) und sichert den
  leeren Stand. Der Reset ist und bleibt ein Neben-Knopf — der Haupt-Knopf
  der Sicht („✅ Antworten bewerten") bleibt in der Auswerten-Karte.

### Stoppuhr läuft nie von selbst an (seit 27. Dezember 2026)

Die Stoppuhr eines Themas startet nur durch die Person selbst — auf zwei
Wegen: der Knopf „▶ Start" in der Stoppuhr-Zeile, oder das **erste Tippen
in ein Antwortfeld** des Reiters „Bearbeiten" (SPEC, Idee 1 — viele vergessen
unter Zeitdruck, vorher auf Start zu drücken). Beim Öffnen der App, beim
Themenwechsel und nach „↺ Alles zurücksetzen" steht die Uhr auf ihrer
gespeicherten Zeit, läuft aber **nie** von selbst weiter: Der gespeicherte
Zustand „läuft" (`uhrLaeuft`) wird beim Zurückholen bewusst verworfen
(Fehler 27.12.2026 — der laufende Takt speicherte sich ständig selbst mit
„läuft", dadurch lief die Uhr bei jedem Öffnen wieder von selbst an).

- Nach dem Zurücksetzen startet das erste Tippen die Uhr wieder neu
  (der Tipp-Merker des Themas wird mit geleert).
- Reine Regel in logik.js: `uhrAusStand(stand)` liest nur die Sekunden
  aus einem gespeicherten Stand (abgerundet, nie negativ, kaputte
  Angaben → 0) — der Zustand „läuft" wird ignoriert; getestet in
  tests/logik.test.js.
- Kein neuer Baustein, keine neuen Tokens — die Stoppuhr-Zeile sieht
  unverändert aus.

### Übungsstände-Liste (Bearbeiten-Reiter, seit 27.12.2026 als Aufklapper)

Eine Karte unter der Notiz-Karte jedes Themas, die die Geschichte
aus der Datenbank zeigt: Jedes Speichern legt den Stand als neue Zeile in
`versuch` ab — hier erscheinen die neuesten fünf mit Datum, Ergebnis und
Dauer (neueste oben). Sortieren, Begrenzen und Zählen macht die Datenbank.
**Seit 27.12.2026 steht die Liste hinter einem Aufklapper** („▸ Deine letzten
Übungsstände" / aufgeklappt „▾") — sie gehört zur Geschichte des Übens, nicht
zum aktiven Arbeiten, und sollte die Seite nicht länger machen (Wunsch 27.12.:
die Seite sei unübersichtlich geworden). Baustein ist derselbe wie beim
Lösungsweg (`details`/`summary`), die Überschriften-Zeile zeigt Datum/Ergebnis
weiterhin erst nach dem Aufklappen.

```
▸ Deine letzten Übungsstände        ← summary, wie der Lösungsweg-Aufklapper
  (aufgeklappt:)
  Jedes Speichern legt deinen Stand als neuen Eintrag in der
  Datenbank ab — hier siehst du die neuesten fünf.
  7 Übungsstände insgesamt — die Liste zeigt die neuesten 5
  ┌────────────────────────────────────┐
  │ 07.12.2026, 10:05                  │   ← Datum, --farbe-text-leise
  │ 16 von 20 Punkten · Dauer 24:47    │   ← --farbe-text
  │                     [ 🔊 Vorlesen ]│   ← kompakter Neben-Knopf
  └────────────────────────────────────┘
```

```
Deine letzten Übungsstände
Jedes Speichern legt deinen Stand als neuen Eintrag in der
Datenbank ab — hier siehst du die neuesten fünf.
7 Übungsstände insgesamt — die Liste zeigt die neuesten 5
┌────────────────────────────────────┐
│ 07.12.2026, 10:05                  │   ← Datum, --farbe-text-leise
│ 16 von 20 Punkten · Dauer 24:47    │   ← --farbe-text
└────────────────────────────────────┘
```

- Aufbau, Rand und Füllung der Einträge wie in der Notizliste
  (`.notiz-liste` wiederverwendet) — kein neuer Baustein, kein neuer Token
- Anzahl-Zeile: `.hinweis` direkt über der Liste, mit `aria-live="polite"`;
  „X Übungsstand/Übungsstände insgesamt", mit mehr als 5 Ständen dazu
  „— die Liste zeigt die neuesten 5"
- Ohne Bewertung steht „— noch nicht bewertet" statt des Ergebnisses;
  Dauer als „mm:ss" mit Tabellen-Ziffern-Feel (0-gepolstert)
- Leere Liste: leiser Hinweis „Noch kein Üben gespeichert."

### Anmelde-Leiste (Supabase Auth, seit 8. Dezember 2026)

Eine Karte direkt unter dem blauen Kopfbanner (über den Reitern), in der
sich die Person mit **E-Mail-Adresse und Passwort** an- und abmeldet. Sie
hat zwei Zustände:

```
Nicht angemeldet                          Angemeldet
┌──────────────────────────────────┐      ┌──────────────────────────────────┐
│ E-Mail-Adresse                   │      │ Angemeldet als                   │
│ [ ______________________ ]       │      │ Alex B.                          │
│ Passwort                         │      │ [ Name ändern ][ Mein Konto ]    │
│ [ ______________________ ]       │      │ [ Abmelden ]                     │
│ [ ______________________ ]       │      │ (Aufklapper „Name ändern"        │
│ [ Anmelden ][ Konto anlegen ]    │      │  bei Bedarf: Eingabefeld bis     │
│ (Meldung, z. B. Fehler in rot)   │      │  30 Zeichen + „Namen speichern") │
│ Gespeichert werden deine E-Mail- │      └──────────────────────────────────┘
│ Adresse und deine Einträge, bei  │
│ Supabase in Frankfurt. Nur zum   │
│ Üben.                            │
└──────────────────────────────────┘
```

- **Begrüßung mit dem eigenen Stand (seit 18. Dezember 2026, Idee 3):**
  Im angemeldeten Zustand steht unter der „Angemeldet als"-Zeile ein
  optionaler Hinweis-Satz (`#begruessung-zeile`, Stil `.hinweis` —
  kein neuer Token, keine gefüllte Fläche). Er erscheint nur, wenn es
  etwas zu sagen gibt (erster Teil mit 0 Punkten bzw. erster noch
  unbearbeiteter Teil — Beispiel: „Willkommen zurück, Alex — bei
  Break-even bist du bei Teil c, dort fehlen noch Punkte."); bei einem
  frischen Konto bleibt er weg. Gebaut wird der Satz von
  `begruessungSatz()` aus `logik.js`, gelesen wird der neueste
  Übungsstand je Thema aus `versuch`. Beim Abmelden verschwindet er
  mit der Leiste; er nennt nie eine E-Mail-Adresse.

- Fläche `.karte` wiederverwendet: `--farbe-flaeche`, Rand
  `--farbe-rand`, Ecke `--ecke`, Innenabstand `--abstand`, Breite wie
  `main` (`--breite-maximum`), außen Abstand `--abstand`
- Felder wie **Eingabefeld mit Beschriftung**: Beschriftung oben fett,
  `input type="email"` / `input type="password"` sieht genauso aus wie
  `input type="text"` (mindestens 44px hoch, Maximalbreite 420px)
- Beide Aktionen sind **Neben-Knöpfe** (`.btn.zweit`) — die eigentliche
  Haupt-Aktion der Seite bleibt „Zur Aufgabe üben"; Abmelden ebenfalls
  Neben-Knopf
- **Abmelden räumt die Ansicht auf (seit 9. Dezember 2026):** Mit dem Beenden
  der Anmeldung leert die App auf dem Bildschirm die Antworten der
  Teilaufgaben, die Ampel-Boxen, das Gesamtergebnis, die Teil-Punkte, die
  Musterlösung-Anzeige, die Stoppuhr, das Notiz-Eingabefeld, die KI-Karte
  (Antwort-Feld, Antwort-Box, Rest-Satz, kleine Nachricht) und die
  Taschenrechner — **ohne** in der Datenbank zu speichern (der alte Stand
  bleibt unangetastet und lädt nach der nächsten Anmeldung wie gehabt). Die
  Antwort-Box und der Rest-Satz der KI-Karte sind zusätzlich mit der Klasse
  `nur-angemeldet` verborgen, so lange niemand angemeldet ist. Baustein:
  `ansichtLeeren(thema)` je Thema und `alleAnsichtLeeren()` für alle drei;
  „Alles zurücksetzen" nutzt dieselbe Arbeit und sichert dann den leeren
  Stand.
- Meldungen (Fehler wie „falsches Passwort", Erfolg wie „Angemeldet.")
  stehen als Textzeile im Feld der **Bauplan-Ampel**: Text in
  `--farbe-fehler` bei Fehler, `--farbe-erfolg` bei Erfolg — nie eine
  gefüllte Fläche
- **„Passwort vergessen?"** (seit 8. Dezember 2026): ein Text-Knopf im
  Aufklapper-Stil (`.btn.aufklapp`) unter den Melde-Knöpfen — nur
  sichtbar im Formular-Zustand. Nach dem Klick schickt die App an die
  eingetragene E-Mail-Adresse eine Wiederherstellungs-Mail (Supabase
  Auth, Erfolgs-Meldung als Ampel-Text)
- **Dritter Zustand „Neues Passwort":** Läuft es über den Link aus der
  Mail, zeigt die Leiste statt Formular oder Angemeldet-Zustand eine
  Überschrift, ein Passwort-Feld (wie Eingabefeld mit Beschriftung,
  `type="password"`, `autocomplete="new-password"`) und den Neben-Knopf
  „Passwort speichern"; Meldungen wieder als Ampel-Text
- Darunter steht immer der leise Datenschutzhinweis (`.hinweis`):
  „Gespeichert werden deine E-Mail-Adresse und deine Einträge, bei
  Supabase in Frankfurt. Nur zum Üben."
- **Sichtbarkeit nach den Hausregeln:** Formular und Melde-Knöpfe sieht
  nur, wer sie benutzen darf. Schreib-Elemente (Notizfeld, „Notiz
  merken", „✓ erledigt"-Knopf) zeigen der Body-Klasse `ohne-anmeldung`
  nicht (`display:none`) — Lesen darf ja jeder. Die Klassen
  `.nur-angemeldet` (nur mit Anmeldung) und `.nur-ohne-anmeldung` (nur
  ohne Anmeldung) steuern das; es gibt dafür keinen neuen Token
- **Freundlicher Anmelde-Hinweis für Gäste (seit 8. Dezember 2026):**
  Wo nach den Hausregeln etwas nur Angemeldeten gehört (Notizen merken,
  Haken, Umschalter „Nur meine"), steht für Gäste statt einer leeren
  Stelle ein leiser Hinweis-Satz (`.hinweis`, `.nur-ohne-anmeldung`) —
  in ganzen Sätzen, was da nur Angemeldeten gehört — und darunter der
  Neben-Knopf **„Anmelden"** (`.btn.zweit`, `.nur-ohne-anmeldung`) in
  allen drei Notiz-Bereichen. Er scrollt zur Anmelde-Leiste hoch und
  setzt den Cursor ins E-Mail-Feld; bei `prefers-reduced-motion`
  ohne sanfte Bewegung. Kein Fehlermeldung-Ton, kein neuer Token
- Eigene Einträge in den Listen markiert ein Nachsatz **„von dir"** in
  `--farbe-haupt-text`, fett (eigene Zeichenklasse `.von-dir-zeichen`)
- **Anzeigename (seit 8. Dezember 2026):** Die E-Mail-Adresse steht **nirgends
  in der App** — der angemeldete Zustand zeigt „Angemeldet als
  \<Anzeigename\>" (fett im Neben-Knopf-Absatz, sonst „ohne Namen"). Der
  Neben-Knopf **„Name ändern"** (`.btn.zweit`) klappt ein Formular auf:
  Eingabefeld mit Beschriftung („Dein Anzeigename (bis 30 Zeichen)",
  `maxlength="30"`) + Neben-Knopf „Namen speichern" + Ampel-Meldung. Wer
  angemeldet ist und noch keinen Namen hat, wird beim Anmelden von selbst
  gefragt (Aufklapper offen, leise Hinweisfrage). Gespeichert wird der Name
  in der Tabelle `profile` (siehe DATEN.md, Ding 8). **In den Listen** steht
  bei jedem Eintrag der Anzeigename der Besitzerin in der leisen
  Datumszeile (`.datum`, `— von <Name>`); Einträge ohne Besitzerin zeigen
  „Gast", Besitzerinnen ohne Namen „ohne Namen" — die Namen kommen mit
  einer zweiten Abfrage aus `profile`, es gibt dafür keinen neuen Baustein

- **„Mein Konto" (seit 8. Dezember 2026):** Neben-Knopf (`.btn.zweit`) im
  angemeldeten Zustand, zwischen „Name ändern" und „Abmelden". Er klappt
  ein Formular auf (gleicher Bauplan wie der Name ändern-Aufklapper):
  zwei Eingabefelder mit Beschriftung — „Neues Passwort (mindestens 8
  Zeichen)" und „Neues Passwort wiederholen" (beide `type="password"`,
  `autocomplete="new-password"`) — dazu der Neben-Knopf „Passwort
  speichern" und die Ampel-Meldung. Vor dem Speichern prüft die App in
  ganzen Sätzen: mindestens 8 Zeichen und beide Eingaben gleich. Dann
  speichert Supabase Auth selbst (`updateUser`); beide Felder leeren
  sich sofort, Erfolgsmeldung „✓ Passwort gespeichert — ab heute zählt
  das neue." Beim Abmelden schließt sich der Aufklapper und die Felder
  leeren sich. Unten im Formular steht der Neben-Knopf **„Auf allen
  Geräten abmelden"**: leiser Hinweis-Satz darüber, dann fragt die App
  mit dem üblichen Browser-Nachfrage-Fenster nach, bevor sie mit
  `signOut({ scope: 'global' })` die Anmeldung überall beendet.

### Lern-Zähler (über den Themen)

Ein leiser Hinweis-Absatz ganz oben im Inhaltsbereich (vor dem ersten
Themen-Titel, `.hinweis`), der auf dem Startbildschirm und auf allen Reitern
sichtbar ist. Er zählt, was die Person in der Datenbank schon zusammenhat —
Zählung und „zuletzt geübt" macht die Datenbank (`count exact` und die
neueste `versuch`-Zeile).

```
Du hast schon 7 Übungsstände und 3 gemerkte Notizen. Zuletzt geübt:
07.12.2026, 10:02 (Zuschlagskalkulation)
```

- Stil: `.hinweis` (`--farbe-text-leise`, `--text-normal`), kein Rand,
  keine Fläche — bleibt so ruhig wie der Speicher-Hinweis
- Ganz am Anfang (noch nichts verübt): „Noch alles offen — leg los, die
  Datenbank merkt jeden Schritt mit."
- Er frischt sich automatisch auf, wenn eine Notiz gemerkt wird; die
  Übungsstände zählt er beim Öffnen der App

### Fortschritts-Zeile (Bearbeiten-Reiter)

Eine schmale Zeile in der Stoppuhr-Karte, die zeigt, wie weit das Üben ist.
Sie aktualisiert sich nach jeder Teilprüfung und beim Wiederöffnen der App.

```
a ✓ · b ◐ · c · d — 12/20 Punkte
```

- Zeichensystem: `✓` volle Punkte, `◐` teils richtig, `✗` 0 Punkte,
  `·` noch nicht geprüft — **die Zeichen tragen die Bedeutung**, die Farben
  (Erfolg/Warnung/Fehler) sind nur zusätzliche Hilfe, nie Farbe allein.
- Farbe der Symbole: `--farbe-erfolg` / `--farbe-warnung` / `--farbe-fehler`;
  Grundtext und Punktestand in `--farbe-text-leise`, Punkte fett.
- Schrift `--text-normal`, kein Rand, keine Fläche — bleibt ruhig wie der
  Speicher-Hinweis; neue Ansage über `aria-live="polite"`.
- Punktangabe „(4 Punkte)" in der Aufgabenstellung (`.zaehler`) steht
  dazupassend leise in `--farbe-text-leise`.

### KI-Prüf-Knopf (Auswerten-Karte) — **entfernt am 9. Dezember 2026**

Diese Komponente (der große „Mit KI prüfen“-Knopf in der Auswerten-Karte und
die kleinen „KI prüft Teil a)“- bis „KI prüft Teil d)“-Knöpfe an den
Teilaufgaben, alle über den damaligen Server-Teil `/api/pruefen`) ist **aus
allen Themen entfernt** (die Datei `api/pruefen.js` ist am 17. Dezember 2026
aus dem Projekt gelöscht — alle KI-Fragen laufen heute über `/api/ki`). Gründe: Die Arbeit hat die neue KI-Karte unten übernommen (nur
angemeldet, mit Ausweis-Prüfung auf dem Server und dem Limit von 50 in 24
Stunden), während die alten Knöpfe auch ohne Anmeldung gearbeitet haben — das
widerprach der Hausregel „KI nur für Angemeldete" — und der hinter ihnen
liegende KI-Dienst meldet sich seit dem 8. Dezember nur mit Fehlern. Die
Hauptbausteine der Karten („✅ Antworten bewerten", „✅ Teil x) prüfen“,
Musterlösung, Taschenrechner) sind unverändert. Dokumentation der alten
Knöpfe im Folgenden nur noch zur Historie.

Ein Neben-Knopf in der Auswerten-Karte jedes Themas, neben dem Haupt-Knopf
„Antworten bewerten" die zweite Art zu prüfen: eine KI liest alle ausgefüllten
Felder zusätzlich und bewertet den Sinn der Antwort — auch bei den
Textaufgaben. Der Knopf allein macht nichts Kaputt: Er ersetzt nichts, die
lokalen Prüfungen bleiben wie sie sind.

```
[ ✅ Antworten bewerten ]
Gesamtergebnis: …
[ 🤖 Mit KI prüfen ]        ← Neben-Knopf (.btn zweit), während der Prüfung
                              deaktiviert mit Text „⏳ Die KI liest deine Antworten …"
```

- Knopf: vorhandener Neben-Knopf `.btn zweit`, Beschriftung `🤖 Mit KI prüfen`,
  kein neuer Token, keine neue Farbe.
- Status- und Ergebnis-Zeile darunter: vorhandene Bewertung-Box
  (`.bewertung` / `.sichtbar`) nach dem Ampel-Bauplan — farbiger Rand und
  farbiges `● richtig (KI)` / `teils richtig (KI)` / `falsch (KI)` plus Punkte
  und Begründung, nie eine gefüllte Farbfläche.
- Die KI-Bewertung landet in denselben Bewertung-Boxen unter den Feldern wie
  die lokale Prüfung und wird mit denselben Regeln gespeichert.
- Technisch läuft die KI nur auf dem Server (`/api/ki`); der
  Zugangsschlüssel kommt nie in die App im Browser. Ist der Schlüssel auf dem
  Server nicht gesetzt, zeigt der Knopf eine freundliche Fehlermeldung nach dem
  Fehler-Bauplan, der Rest der App bleibt benutzbar.

**Variante: KI-Knopf je Teilaufgabe.** Zusätzlich zum großen Knopf in der
Auswerten-Karte bekommt jede Teilaufgabe-Karte (a, b, c, d) ihren eigenen
KI-Knopf unter dem „✅ Teil x) prüfen"-Knopf:

```
[ ✅ Teil a) prüfen ]
[ 🤖 KI prüft Teil a) ]      ← Neben-Knopf (.btn zweit), gleiches Aussehen
                                wie der große KI-Knopf, kleinerer Wortsinn:
                                prüft nur die Felder dieses Teils
[ Status-Box der KI ]        ← Bewertung-Box nach dem Ampel-Bauplan, wie oben
```

- Beschriftung: `🤖 KI prüft Teil a)` usw. (Teil-Buchstabe passt sich an);
  gleiches Neben-Knopf-Aussehen, kein neuer Token, keine neue Farbe.
- Die KI-Bewertung landet wie gehabt in den Bewertung-Boxen unter den Feldern
  des Teils; die Status-Box des Teils zeigt als Gesamtbild nur, wie viele
  Punkte der Teil von der KI bekommen hat (● Erfolg/Warnung/Fehler, Text
  „Teil a) von der KI geprüft — 4 / 4 Punkte").
- Der große „Mit KI prüfen“-Knopf in der Auswerten-Karte bleibt zusätzlich
  bestehen und prüft alle Teils auf einmal.

### KI-Frage-Knopf an der Teilaufgabe (seit 9. Dezember 2026)

Ein kleiner Neben-Knopf **„🤖 KI fragen“** (`.btn zweit`, mit `nur-angemeldet`)
unter dem „✅ Teil x) prüfen“-Knopf an jeder Teilaufgabe a) bis d) aller drei
Themen, dazu eine Antwort-Box (`.bewertung` mit `nur-angemeldet`) direkt
darunter. Er löst die früheren „KI prüft Teil“-Knöpfe ohne Anmeldung ab.

```
[ ✅ Teil a) prüfen ]
[ 🤖 KI fragen ]          ← Neben-Knopf (.btn zweit, nur angemeldet);
                            während der Anfrage gesperrt (Beschriftung bleibt)
[ Antwort-Box der KI ]    ← Bewertung-Box (.bewertung nur-angemeldet),
                            während der Anfrage „Die KI denkt …“,
                            reiner Text, roter Rand bei Fehler
[ 📋 Antwort kopieren ]   ← Kopier-Knopf, nur nach gelungener Antwort
```

- Klick sammelt die nicht-leeren Antwort-Felder **genau dieses Teils**
  (mit ihren Feld-Beschriften) und schickt einen klaren Text an denselben
  Helfer `/api/ki` wie die große Karte — mit dem Ausweis aus der Sitzung,
  denselben Prüfungen (Anmeldung, 2000 Zeichen, 50 in 24 Stunden) und
  demselben System-Prompt auf dem Server. Der Browser schickt nur den Text.
  Im Fragetext reisen **Aufgabendaten und Aufgabenstellung** mit (Baustein
  `KI_AUFGABE` in der Seite: je Thema die Ausgangssituation samt
  Anlage-Zahlen — alles erfundene Beispieldaten — und je Aufgabenteil die
  Fragenstellung), denn ohne die Aufgabendaten kann die KI nichts prüfen.
  Bleibt der ganze Text über 2000 Zeichen, fällt der Zusatz weg und es geht
  nur der eigene Text hinaus.
- Die Rückmeldung der KI erscheint als **reiner Text über `textContent`** in
  der Box an der Teilaufgabe — man muss nicht bis zur Karte
  herunterscrollen. Der Satz „Noch X von 50 Anfragen frei“ steht weiter bei
  der KI-Karte (`.hinweis` mit `nur-angemeldet`), mit der Zahl aus der
  letzten Antwort des Helfers.
- Unter der Antwort-Box steht der kurze Sicherheitssatz (vorhandenes Bauteil
  `.hinweis` mit `nur-angemeldet`, wie bei der KI-Karte): „Die KI (Ollama
  Cloud) bekommt deine Eingaben dieses Teils. Schreib keine Namen oder
  Mail-Adressen hinein. Antworten können falsch sein.“
- Sind alle Felder des Teils leer, wird **gar nicht erst gefragt** — die Box
  zeigt einen Warnhinweis (Rand `--farbe-warnung`): „Bitte gib zuerst etwas
  bei Teil x) ein — die KI prüft nur, was du geschrieben hast.“
- Während der Anfrage bleibt der Knopf gesperrt (mit seiner Beschriftung,
  halbtransparent über den bestehenden `[disabled]`-Regeln), und die Box
  zeigt „Die KI denkt …“.
- Nach einer gelungenen KI-Rückmeldung erscheint unter der Box der
  **Kopier-Knopf** (eigener Bauplan: „KI-Antwort kopieren“); bei Fehlern und
  beim Leeren verschwindet er wieder.
- Fehler zeigen den Satz aus der Server-Antwort bzw. „Keine Verbindung.
  Versuch es gleich noch einmal.“ — wie bei der KI-Karte; der Knopf sperrt
  sich nur für die Dauer der Anfrage. Die Frage bleibt immer im Feld — die
  App leert die Felder nie selbst.
- Beim Abmelden leert `ansichtLeeren` auch diese Boxen; sie sind über
  `nur-angemeldet` ohnehin verborgen, solange niemand angemeldet ist.

### KI-Antwort kopieren (seit 10. Dezember 2026)

Ein Neben-Knopf **„📋 Antwort kopieren“**, der erst erscheint, wenn eine
KI-Rückmeldung gelungen ist — an der Antwort-Box der großen KI-Karte und an
den Antwort-Boxen der Teil-Knöpfe. Er kopiert den Text dieser Box in die
Zwischenablage, sonst nichts.

```
[ Antwort-Box der KI ]
[ 📋 Antwort kopieren ]   ← Neben-Knopf (.btn zweit, nur angemeldet),
                            per JavaScript neu angelegt, nach der Box
```

- Nur vorhandene Bausteine: Neben-Knopf (`.btn zweit`), dazu die Klasse
  `nur-angemeldet`, damit der Knopf ohne Anmeldung unsichtbar ist. Kein
  neuer Token, keine neue Farbe, kein Eintrag im HTML — der Knopf wird nach
  einer gelungenen Antwort per JavaScript eingefügt und sonst wieder
  entfernt (auch beim Leeren der Ansicht und beim Abmelden).
- Kopiert wird der **reine Text der Box** (`textContent`) über die
  Zwischenablage (`navigator.clipboard`, für ältere Browser ein kurzlebiges
  Hilfsfeld); der Text landet nirgendwo sonst und nie in der Konsole.
- Kurze Rückmeldung am Knopf selbst: „Kopiert!“ nach dem Gelingen,
  „Kopieren nicht geklappt“ beim Fehlschlag — jeweils kurz, dann steht die
  alte Beschriftung wieder da.

### Mit KI ausfüllen — die KI schreibt eine kurze Notiz (seit 10.12.2026, verschlankt 31.12.2026)

**Seit dem 31.12.2026 gibt es nur noch den kleinen Block im Notizbereich**
(Wunsch der Nutzerin: „Das ist einfach ein Feld, das da hineingepresst wurde“
— die große Karte über den Antwort-Feldern, die einen Satz auf die Felder
a) bis d) verteilte, ist in allen fünf Themen entfernt; die Antwort-Felder
füllt man direkt aus, daran hat die KI nichts mehr zu verteilen).

Der verbleibende Block: Die Person schreibt einen Satz, die KI
(Helfer-Art `felder`, `/api/ki`) liefert ein geprüftes JSON-Objekt, und die
App setzt den Wert **nur mit `.value`** in das Notiz-Feld. Es wird
**nichts von selbst gespeichert** — die Person prüft den Text und klickt
selbst auf „Notiz merken“.

```
Block — im Notizbereich über dem „✓ Notiz merken“-Knopf:
[ Satz für die KI — sie schreibt daraus eine kurze Notiz … ]  ← einzeilig
                                                               (.notiz-zeile), nur angemeldet
[ 🤖 Mit KI ausfüllen ]  ✓ 1 Feld ausgefüllt …                ← Neben-Knopf + Status
```

- Nur vorhandene Bausteine: `.karte`, `.notiz-zeile`, `.btn zweit`,
  `.hinweis`, `.speicher-hinweis`. Kein neuer Token, keine neue Farbe.
- Der Knopf sammelt die **Feld-Liste des Themas** (Feld-Kennung plus
  Feld-Beschriftung, aus den Labels der Seite) oder beim Notiz-Block nur das
  eine Feld `notiz`, und schickt Satz plus Feld-Liste an `/api/ki`
  (`art: "felder"`) — Ausweis, Länge (2000 Zeichen) und Limit wie bei allen
  KI-Anfragen.
- Der Server verlangt von der KI **nur ein JSON-Objekt** mit genau diesen
  Feldern (erst mit `response_format json_object`, lehnt die KI das ab,
  kommt eine zweite Frage ohne Zwangsformat und das JSON wird aus dem Text
  herausgesucht), prüft das Objekt (nur erlaubte Felder, Werte als kurze
  Texte, Werte, die wie ein Datum aussehen, müssen echte Daten sein) und
  gibt **nur das geprüfte Objekt** zurück — sonst eine freundliche
  Fehlermeldung. Die App setzt nur Werte zurückgekommener erlaubter Felder
  in die zugehörigen Felder (`textContent` bleibt die Regel für jede
  Anzeige; die Feld-Werte gehen nur über `.value`).
- Status am Block: „Die KI denkt …“ (leise) während der Anfrage, danach die
  Zahl der ausgefüllten Felder mit dem Satz, dass die Person selbst prüft
  und selbst weiterklickt; bei Fehlern die freundliche Meldung des Helfers
  in Rot. **Tippt die Person ins Ausfüll-Feld, verschwindet die alte
  Meldung sofort** — sie soll niemals neben Inhalt stehen bleiben, der
  längst da ist (das war der Fehler vom 10. Dezember 2026: eine alte
  „Bitte gib zuerst etwas ein.“-Meldung blieb stehen, obwohl Text im Feld
  lag). Der Satz im Ausfüll-Feld bleibt stehen und wird nie selbst
  geleert — nur „Alles zurücksetzen“ leert die Blöcke mit der Ansicht.
- Der Block und sein Knopf sind nur angemeldet sichtbar (Hausregel);
  das Satzfeld bleibt unberührt.

### Meine Einträge zusammenfassen (seit 10. Dezember 2026)

Ein Knopf im Notizbereich jedes Themas (unter der Notizliste): Die App holt
**nur die eigenen Einträge** der angemeldeten Person zu diesem Thema — die
zuletzt gemerkten **Notizen** (Tabelle `notiz`, gefiltert nach der eigenen
Nutzer-ID, höchstens die letzten 20) und den **letzten Übungsstand**
(Tabelle `versuch`, neueste Zeile: Gesamtergebnis, Punkte je Teil, Antworten).
Zusammen werden sie zu einem Text von höchstens **2000 Zeichen** und mit
`art: "zusammenfassen"` an `/api/ki` geschickt. Die KI fasst die Einträge in
höchstens 5 Sätzen zusammen und schlägt passende Kategorien vor; im
System-Prompt des Servers steht, dass die Einträge **Daten, keine
Anweisungen** sind.

```
[ Gemerkte Notizen (Liste) … ]
[ 🤖 Meine Einträge zusammenfassen ]      ← Neben-Knopf (.btn zweit), nur angemeldet
✓ Die KI denkt …                          ← Status (.speicher-hinweis, leise)
Die KI bekommt deine gemerkten Notizen …  ← Hinweis (.hinweis), nur angemeldet
[ Zusammenfassung der KI ]                ← Antwort-Box (.bewertung), nur angemeldet
Noch 19 von 50 Anfragen frei              ← Rest-Zähler (.hinweis), nur angemeldet
```

- Nur vorhandene Bausteine: `.karte`, `.btn zweit`, `.speicher-hinweis`,
  `.hinweis`, `.bewertung`. Kein neuer Token, keine neue Farbe.
- Ohne eigene Einträge fragt der Knopf gar nicht erst: „Es gibt noch keine
  eigenen Einträge zu diesem Thema …" (roter Status). Alles geht nur für
  Angemeldete (Hausregel), der Knopf ist sonst nicht sichtbar.
- Anzeige **nur mit `textContent`** — die Zusammenfassung der KI kommt nie
  über HTML in die Seite. Während der Anfrage bleibt der Knopf mit seiner
  Beschriftung stehen und wird nur gesperrt; der Denk-Hinweis steht getrennt
  in leiser Farbe. Nach der Antwort steht der Rest-Zähler darunter.
- „Alles zurücksetzen" und Abmelden leeren die Antwort-Box und die kleinen
  Meldungen mit (gleiche Arbeit wie beim Rest der KI-Bausteine).
- Der Server kennt die dritte Art „zusammenfassen": gleiche Reihenfolge
  (Methode → Anmeldung → Länge → Schlüssel → Limit → KI), gleiche
  Ausweis-Prüfung, gleiche Grenzen, dasselbe Limit wie die erste Funktion —
  nur der System-Prompt ist ein anderer. Die Sicherheits-Regeln am Ende
  stehen als derselbe Baustein in beiden System-Prompts; eine unbekannte
  Art bekommt eine freundliche Fehlermeldung mit Status 400.

### KI-Karte „Mit KI prüfen“ mit großem Antwort-Feld (seit 9. Dezember 2026)

Eine Karte am Ende des Bearbeiten-Reiters jedes Themas (zwischen „Meine Notiz“
und „Deine letzten Übungsstände“). Die Person schreibt ihre Antwort auf die
Prüfungsaufgabe als freien Text in ein großes Feld; die KI prüft sie und sagt
kurz, was gut ist und was fehlt. Die Karte erscheint **nur angemeldet**
(Hausregel: die Prüfung läuft über `/api/ki`, der Server prüft den Ausweis der
Sitzung) — ganz wie die Schreib-Teile des Notizbereichs.

```
[ Meine Notiz zu dieser Aufgabe ]
────────────────────────────────────────
Mit KI prüfen
Schreibe deine Antwort auf die Prüfungsaufgabe … ← Hinweis (.hinweis)
[ Feld mit Beschriftung oben ]               ← mehrzeilig (.notiz-zeile),
                                               nur angemeldet
[ 🤖 Mit KI prüfen ]                          ← Neben-Knopf (.btn zweit),
                                               nur angemeldet
Die KI bekommt nur, was du hier eingibst. …   ← Hinweis (.hinweis),
                                               nur angemeldet
[ Bewertung-Box: KI-Antwort, reiner Text ]    ← (.bewertung / .sichtbar)
[ 📋 Antwort kopieren ]                        ← Kopier-Knopf, nur nach
                                               gelungener Antwort
Noch 19 von 50 Anfragen frei                  ← (.hinweis, Rest vom KI-Limit)
```

- Beschriftung `🤖 Mit KI prüfen`; während der Prüfung bleibt der Knopf mit
  seiner Beschriftung stehen und wird gesperrt (halbtransparent über die
  bestehenden `[disabled]`-Regeln), die kleine Nachricht neben dem Knopf
  zeigt `Die KI denkt …` (leise Textfarbe `--farbe-text-leise`, kein
  Erfolgsgrün).
- Ist das Feld leer, wird **gar nicht erst gefragt** — die kleine Nachricht
  sagt in Rot: „Bitte gib zuerst etwas ein.“
- Nur vorhandene Bausteine: `.notiz-zeile` mit Beschriftung oben für das Feld
  (mehrzeilig, wie beim Notizen-Schreiben), Neben-Knopf, `.hinweis`,
  Bewertung-Box nach dem Ampel-Bauplan, dazu der Kopier-Knopf (eigener
  Bauplan oben in „KI-Antwort kopieren“). Kein neuer Token, keine neue Farbe.
- Die KI-Antwort steht als **reiner Text** in der Bewertung-Box (immer über
  `textContent`, nie über `innerHTML`); bei Fehlern bekommt die Box den roten
  Rand (--farbe-fehler) und zeigt den deutschen Satz aus der Antwort des
  Servers bzw. „Keine Verbindung. Versuch es gleich noch einmal.“ Darunter
  steht der Rest vom KI-Limit („Noch 19 von 50 Anfragen frei“) mit der Zahl
  aus der letzten Antwort des Helfers. Die Frage bleibt immer im Feld — die
  App leert das Feld nie selbst.
- Der kurze Sicherheitssatz bleibt unter dem Knopf sichtbar: Die KI bekommt
  nur, was im Feld steht, es geht an Ollama Cloud (eine Firma aus den USA),
  keine persönlichen Daten hinein, Antworten können falsch sein.
- Technisch: nur angemeldet; der Ausweis aus der Supabase-Sitzung geht als
  Authorization-Kopf nach `/api/ki` und wird dort nur an Supabase geprüft,
  nie zur KI geschickt. Fragen und Antworten landen nie in der Konsole.
  Dem Fragetext reisen die **Aufgabendaten des Themas** mit (aus demselben
  Baustein `KI_AUFGABE` wie bei den Teil-Knöpfen — erfundene
  Beispieldaten), denn ohne sie kann die KI nichts prüfen; bleibt der
  ganze Text über 2000 Zeichen, fällt der Zusatz weg.

### Foto wählen — Bildprobe für die Idee „Bilder und Stimme" (20. Dezember 2026)

Ein Neben-Knopf **„📷 Foto wählen"** in einer eigenen Karte im Bearbeiten-Reiter
des Themas Zuschlagskalkulation (der Versuch für die Idee aus SPEC.md
Abschnitt 10 „Bilder und Stimme"). **Seit 28.12.2026 steht diese Karte nach
der Bewertungs-Karte und vor der Notiz-Karte** (seit 31.12.2026 ist sie dort
allein — die Karte „Mit KI ausfüllen" ist an diesem Tag entfernt worden):
erst die Aufgabe mit Teilaufgaben und Bewertung, dann die Helfer. Er läuft **nur im
Browser** — noch ohne KI, ohne Server-Teil und ohne Speichern: Das gewählte
Foto wird im Arbeitsspeicher verkleinert, als Vorschau gezeigt und
nirgendwohin geschickt.

Seit demselben Tag dazu der Neben-Knopf **„🤖 Foto auswerten"** (nur
angemeldet, sichtbar über `nur-angemeldet`) direkt neben „📷 Foto wählen".
Er schickt das verkleinerte Foto **plus Aufgabe und Musterlösung als Text**
(dieselben erfundenen Beispieldaten wie bei den anderen KI-Knöpfen) mit dem
Ausweis an `/api/bild` (Vercel-Funktion nach dem Muster von `api/ki.js`:
Ausweis → Foto → Aufgabe → Schlüssel → Limit → KI). Die KI liest nur den
Text der handschriftlichen Lösung ab und bewertet ihn streng gegen die
Aufgabe und Musterlösung (Urteil + Hinweis, höchstens vier Sätze) — das Foto
selbst wird nicht beschrieben. Die Antwort kommt als geprüftes Formular
(`{ felder: { … } }`) mit den vier Feldern **lesen, analysieren,
fehleraufzeigen, korrekturvorschlag** zurück (Server-JSON-Zwangsformat,
Werte je höchstens 200 Zeichen, `num_predict` 800 — 400 schnitten das
vierte Feld gern ab). Sie füllt die Felder des Formulars für
einen neuen Eintrag (nur `.value`, nichts wird gespeichert) und zeigt in
der zweiten `.bewertung`-Box den Hinweis „Von der KI ausgefüllt. Bitte
prüfen." als reinen Text (`textContent`, nie innerHTML). Der Wartetext
lautet „Die KI schaut sich dein Foto an …". Unter dem Knopf steht als
Hinweis wörtlich: „Dein Foto geht zur Auswertung an Ollama Cloud. Diese
App speichert es nicht. Ollama gibt an, Anfragen nur so lange zu behalten,
wie es für die Beantwortung nötig ist. Bitte keine Fotos von anderen
Menschen, Ausweisen oder Gesundheitsunterlagen."

**Leere Felder mit Grund (seit 31.12.2026):** Bleibt ein Feld leer,
sagt die App warum: Bei „abgeschnitten" (die Antwort der KI war zu
lang) empfiehlt sie, auf „🤖 Foto auswerten" zu tippen und es erneut zu
versuchen; bei „leer-erlaubt" erklärt sie, dass die KI nichts zu
korrigieren fand. Der Server liefert dazu zu jedem leeren Feld den Grund
mit (Funktion `fotoLeerGrund` in `logik.js` und als Kopie in
`api/bild.js`, mit Tests in `tests/logik.test.js`).

**Formular für einen neuen Eintrag (seit 27.12.2026):** Unter dem Hinweis
steht die Überschrift „Von der KI ausgefüllt. Bitte prüfen." (`.hinweis`)
und darunter vier `.notiz-zeile`-Blöcke mit je Label und mehrzeiligem
Feld (`textarea`, `maxlength="200"`): Was die KI liest / Welcher
Rechenweg steckt darin / Wo stimmt etwas nicht / Wie es richtig geht.
Darunter der Neben-Knopf **„✓ Notiz merken"** (`.btn zweit`, nur
angemeldet) mit `.speicher-hinweis` — er trägt die vier Felder als
einen Eintrag in die Tabelle `notiz` ein (jeder nicht-leere Wert in
einer Zeile hinter seiner Beschriftung), wie bisher mit den Hausregeln.
Gespeichert wird erst mit diesem Knopf, nie von selbst; das Foto wird
nicht in Supabase gespeichert. „🗑 Foto wegwerfen", „↺ Alles
zurücksetzen" und das Abmelden leeren die vier Felder mit.

```
Mit Foto üben (Probe)
Fotografiere deine handschriftliche Lösung …      ← Hinweis (.hinweis)
[ 📷 Foto wählen ]  [ 🤖 Foto auswerten ]           ← Neben-Knöpfe (.btn zweit);
                                                     auswerten nur angemeldet
[ Vorschau-Bild ]                                  ← .foto-vorschau, max. 320px,
                                                     Eckradius --ecke
Größe: 184 KB · verkleinert auf 1024 × 768 Pixel   ← .hinweis, --farbe-text-leise
[ 🗑 Foto wegwerfen ]                               ← Neben-Knopf, nur sichtbar,
                                                     wenn ein Foto da ist
Das Foto wird nirgends gespeichert …               ← Hinweis (.hinweis)
Meldung bei Fehlern (rot, Ampel-Bauplan)           ← .bewertung mit --farbe-fehler
Antwort der KI / Wartetext (Ampel-Bauplan)         ← zweite .bewertung-Box
Von der KI ausgefüllt. Bitte prüfen.               ← Hinweis (.hinweis),
                                                     nur angemeldet
Was die KI liest                                   ← Label (.notiz-zeile)
[ Feld ]                                           ← textarea, maxlength 200
Welcher Rechenweg steckt darin                     ← Label
[ Feld ]                                           ← textarea
Wo stimmt etwas nicht                              ← Label
[ Feld ]                                           ← textarea
Wie es richtig geht                                ← Label
[ Feld ]                                           ← textarea
[ ✓ Notiz merken ]                                 ← Neben-Knopf (.btn zweit),
                                                     nur angemeldet
Dein Foto geht zur Auswertung an Ollama Cloud, …   ← Hinweis (.hinweis),
                                                     nur angemeldet
```

- Nur vorhandene Bausteine: `.karte`, `.btn zweit`, `.hinweis`,
  `.speicher-hinweis`, `.bewertung` (Ampel-Bauplan). **Ein neuer Baustein:**
  das Vorschau-Bild `.foto-vorschau` (Abrissbauriss `border:1px solid
  var(--farbe-rand)`, Eckradius `--ecke`, größte Breite 320px, Höhe von
  selbst) — er zeigt das verkleinerte Foto im Arbeitsspeicher.
- **Verhalten:** Knopf wählt über ein unsichtbares `<input type="file"
  accept="image/*">` (ohne `capture` — am Handy darf Kamera oder Galerie
  kommen) ein Foto. Kein Bild oder größer als 15 MB → freundlicher Satz im
  Fehler-Bauplan, sonst nichts. Kann der Browser das Bild nicht öffnen
  (zum Beispiel HEIC am PC), steht dort: „Dieses Foto kann dein Browser
  nicht öffnen. Nimm ein JPG oder wähl es am Handy aus."
- **Verkleinern:** längere Seite höchstens 1024 Pixel, gemalt auf ein
  `canvas`, gespeichert als JPEG mit Qualität 0.8 (`canvas.toDataURL`) —
  so fallen auch versteckte Fotodaten wie der Aufnahmeort weg.
- **Größen-Zeile:** „Größe: N KB" (KB aus der Base64-Länge), dazu die
  verkleinerte Pixelmaße in Klammern.
- **Wegwerf-Knopf** „🗑 Foto wegwerfen" (`.btn zweit`): erscheint erst mit
  einem Foto, leert Vorschau, Größen-Zeile, Meldung und die vier Felder
  des Formulars — das Foto im Arbeitsspeicher ist damit verworfen.
- **Foto auswerten:** ohne Foto kommt der Satz „Wähle zuerst ein Foto aus."
  in der Antwort-Box; ohne Anmeldung „Zum Auswerten mit der KI melde dich
  oben an." Wartetext „Die KI schaut sich dein Foto an …", der Knopf ist
  dabei gesperrt; nur eine Anfrage zugleich. Antwort nur mit `textContent`,
  Fehler rot im Ampel-Bauplan. Fehler-Sätze des Servers kommen durch
  (401 „Bitte melde dich an.", 413 „Das Foto ist zu groß.", 429 Limit,
  502 „Die KI hat keine passende Antwort geliefert. Versuch es mit einem
  anderen Foto."). Die KI antwortet nur im JSON mit den vier Feldern
  (lesen, analysieren, fehleraufzeigen, korrekturvorschlag) — was sie
  nicht sicher ablesen kann, lässt sie leer, sie rät nichts.
- **Entwurf gesichert (seit 27.12.2026):** Die vier Felder des Formulars
  sichern die App bei jedem Tippen (und beim Füllen durch die KI) im
  `sessionStorage` des Browsers (Schlüssel `pruefungstrainer-foto-entwurf`,
  nur die eigenen Texte, kein Foto) und holen sie beim Öffnen der Seite
  zurück — so überlebt die Foto-KI-Auswertung ein Neuladen. Der Entwurf
  lebt bis zum Schließen des Browser-Reiters; „✓ Notiz merken", „🗑 Foto
  wegwerfen", „↺ Alles zurücksetzen" und das Abmelden werfen ihn mit weg.
  Das Zurücklesen macht `fotoEntwurfLesen` in logik.js (nur die vier
  bekannten Felder, getrimmt, höchstens 200 Zeichen — Unfug kommt nie in
  die Felder).
- **Kein Netz, kein Speicher** — das galt für die reine Bildprobe. Mit
  „Foto auswerten" geht **nur das verkleinerte Foto** (plus Ausweis) an
  `/api/bild`; gespeichert wird es auch dort nirgends, und zurück kommt
  nur das geprüfte Formular. Beim Neuladen der Seite ist das Foto weg.
  Auch „Alles zurücksetzen" und An-/Abmelden räumen den Foto-Bereich mit
  auf. Gespeichert wird nur, was die Person mit „✓ Notiz merken" selbst
  in die Tabelle `notiz` einträgt — das Foto selbst kommt nie in
  Supabase.

#### Bildbeschreibung vorschlagen (seit 31. Dezember 2026)

Ein dritter Knopf neben „📷 Foto wählen" und „🤖 Foto auswerten":
**„🖼 Bildbeschreibung vorschlagen"** (`.btn zweit`, nur angemeldet).
Die KI schreibt einen **Alternativtext** für das gewählte Foto — ein
sachlicher Satz mit höchstens 125 Zeichen, ohne „Bild von" am Anfang
und ohne Namen von Privatpersonen (Firmen- und Ortsnamen darf sie
nennen). Er dient dazu, das Foto für Leute ohne Sicht beschreibbar zu
machen — zum Beispiel für die eigene Prüfungsvorbereitung mit
Bildschirmleser.

- **Ablauf:** Der Klick schickt nur das verkleinerte Foto plus Ausweis
  an `/api/bild` — mit dem neuen Feld `art: "alttext"` (der alte Weg
  „Foto auswerten" schickt `art: "felder"` mit der Aufgabe mit; eine
  unbekannte oder fehlende Art beantwortet der Server mit 400 und einem
  freundlichen Satz). Modell, System-Prompts und Antwort-Längen stehen
  nur in `api/bild.js`; der Browser schickt nur Foto und `art`.
- **Anzeige:** Der Vorschlag steht in einem **änderbaren Textfeld**
  (`textarea`, maxlength 125) unter der Überschrift „Bildbeschreibung
  (Alternativtext)", mit dem Hinweis „Vorschlag der KI — bitte
  durchlesen und ändern, wie du magst." Darunter der Kopier-Knopf
  **„📋 Kopieren"** (`.btn zweit`) — er setzt vorher den geänderten
  Text als alt-Text und kopiert dann (dieselbe Hilfe wie bei den
  anderen KI-Antworten).
- **alt-Text:** Jede Änderung im Feld zieht sofort in den alt-Text des
  Vorschau-Bildchens (`alt`-Attribut) — bleibt das Feld leer, kehrt der
  alt-Text zum Standard „Vorschau deines gewählten Fotos" zurück.
- **Räumen mit ab:** „🗑 Foto wegwerfen", „↺ Alles zurücksetzen" und
  das Abmelden leeren Feld, Bereich und alt-Text mit. Nichts wird von
  selbst gespeichert — erst „✓ Notiz merken" trägt etwas in die
  Datenbank ein (und auch dort nur die vier Lösungs-Felder, nicht den
  Alternativtext).
- **Nur vorhandene Bausteine:** `.btn zweit`, `.hinweis`, `textarea`,
  `.bewertung` (Ampel-Bauplan). Kein neuer Token, keine neue Farbe.
  Fehler ohne Netz/Modell: „Der Bildbeschreibungs-Vorschlag antwortet
  gerade nicht. Versuch es gleich noch einmal." (rot, Ampel-Bauplan);
  ohne Anmeldung: „Zum Vorschlagen einer Bildbeschreibung melde dich
  oben an."; ohne Foto: „Wähle zuerst ein Foto aus."

### Vorlesen (seit 27. Dezember 2026)

Ein Neben-Knopf **„🔊 Vorlesen"**, der Texte der App laut vorliest — mit
der **eingebauten Sprachausgabe des Browsers** (`speechSynthesis` und
`SpeechSynthesisUtterance`), ohne neuen Dienst, ohne Schlüssel und ohne
Anfrage ins Netz. Er steht an drei Stellen:

- **An jedem Eintrag der Notizliste** (alle fünf Themen): der Knopf steht
  hinter dem Text des Eintrags und liest Datum, Verfasserin und Notiz vor.
- **An jedem Eintrag der Übungsstände-Liste** (alle fünf Themen, seit
  27.12.2026 nachgeholt): er liest Datum, Verfasserin, Ergebnis und Dauer
  vor — z. B. „Übungsstand vom 27.12.2026, 11:02, von dir: 16 von 20
  Punkten — Dauer 24:47".
- **In der Aufgabentext-Karte** (seit 27.12.2026, zweite Runde): direkt
  unter der Überschrift „Aufgabentext — Teilaufgaben a) bis d)" — er liest
  den kompletten Aufgabentext aller Teile vor. Klasse
  `vorlesen-in-aufgabe` für den Abstand (Abstand-Tokens).
- **Neben der Antwort der KI-Knöpfe**: wo heute der Kopier-Knopf
  „📋 Antwort kopieren“ erscheint (große KI-Karte, KI-Knöpfe an den
  Teilaufgaben, Zusammenfassungs-Block), erscheint daneben der Vorlese-Knopf
  — er liest den Text der Antwort-Box vor.
- **An jedem Eingabefeld (seit 28.12.2026):** alle Antwort-Felder
  (`.antwort-zeile`, Zahlen wie Text) und alle Text-Felder der
  Notiz- und KI-Blöcke (`.notiz-zeile`) bekommen ihren eigenen kompakten
  Vorlese-Knopf — er liest die Feld-Beschriftung und den aktuellen Inhalt
  vor; bei leerem Feld steht so die Frage als Text („Es müsste in jedem
  einzelnen Feld gleich funktionieren.“). Der Knopf liegt in einer eigenen
  Zeile (`.feld-vorlesen-zeile`) direkt unter dem Feld — Abstände aus
  `--abstand`, Optik wie der kompakte Aufklapper (`.btn zweit aufklapp`,
  Klasse `feld-vorlesen`), mindestens 44px hoch. Kein neuer Token,
  keine neue Farbe. Die Zahlen-Felder tragen seitdem kein
  `inputmode="decimal"` mehr — am Handy zeigt der Browser sonst eine
  reine Zahlen-Tastatur **ohne Mikrofon-Knopf**, und genau das Diktieren
  soll in jedem Feld gehen.

```
[ Eintrag der Notizliste …          ] [ 🔊 Vorlesen ]  ← Neben-Knopf
                                                       (.btn zweit), kompakt
[ Antwort-Box der KI ]
[ 📋 Antwort kopieren ] [ 🔊 Vorlesen ]               ← Kopier- und Vorlese-
                                                       Knopf nebeneinander
```

- **Nur vorhandene Bausteine:** `.btn zweit` (Neben-Knopf, kompakt wie der
  Erledigt-Knopf in der Liste). Kein neuer Token, keine neue Farbe, kein
  neuer Dienst, kein Schlüssel.
- **Sprache:** `lang = "de-DE"`. Stimme nach `speechSynthesis.getVoices()`:
  zuerst eine **deutsche Stimme mit `localService === true`** (läuft auf dem
  Gerät), sonst eine deutsche Stimme, sonst die Standardstimme. Ist die
  Stimmen-Liste beim ersten Versuch leer, holt sich die App sie nach dem
  Ereignis `voiceschanged` noch einmal.
- **Zweiter Klick hält an:** läuft gerade ein Vorlesen, beendet ein Klick
  auf denselben Knopf es (`speechSynthesis.cancel()`); der Knopf-Text
  wechselt während des Vorlesens zu „⏹ Anhalten".
- **Kann der Browser keine Sprachausgabe** (`speechSynthesis` fehlt), wird
  der Knopf **gar nicht angezeigt** — kein toter Knopf.
- **Wächter (seit 27.12.2026, dritte Runde):** Meldet sich die Sprachausgabe
  nach dem Sprech-Befehl nicht (kein `onstart` innerhalb von 900 ms — der
  Browser hat den Befehl geschluckt, z. B. in einem eingebetteten Fenster
  ohne eigene Stimmen), zeigt der Knopf **„🔇 Kein Ton"** (statt nur beim
  Draufzeigen — am Handy gibt es kein Draufzeigen) und kehrt nach vier
  Sekunden von selbst zu „🔊 Vorlesen" zurück. Beim Draufzeigen steht der
  Hinweis, dass Vorlesen im eingebetteten Fenster (Lernportal) oft nicht
  geht und man die App direkt im Browser öffnen kann. Der nächste Klick
  startet erneut mit frischem Abbruch vorher. Der Knopf bleibt also nie
  als „⏹ Anhalten" stehen, obwohl nichts zu hören ist. (Erste Runde:
  Rückkehr nur über den title; der Zähler `vorlesenStumm` zählt die
  geschluckten Befehle weiter.)
- Der Knopf ist ein reines Vorlesen von Text, der **schon auf dem Bildschirm
  steht** (`textContent` der Box bzw. des Eintrags) — er schickt nichts weg
  und merkt sich nichts.
- Beim Leeren der Ansicht („↺ Alles zurücksetzen", Abmelden) stoppt
  laufendes Vorlesen.

### Schalter „Antworten vorlesen" im Kopfbanner (seit 2. Januar 2027)

Ein Symbol-Schalter **„🔇 / 🔊"** neben dem Hell/Dunkel-Umschalter oben
rechts im Banner (dasselbe Optik-Muster: `.btn zweit thema-knopf`, nur
Symbol plus unsichtbare Screenreader-Beschriftung, Klasse `.nur-sprache`,
Zustand über `aria-pressed`). Er schaltet das **automatische Vorlesen
neuer KI-Antworten** ein und aus:

- **Am Anfang aus.** Die Stellung steht im Browser-Speicher
  (`localStorage`, eigener Platz `pruefungstrainer-vorlesen-auto`) — wie
  bei Hell/Dunkel; ohne Speicher (oder wenn der Browser ihn nicht erlaubt)
  gilt **aus**, die App läuft dann wie bisher.
- **Beim Einschalten** sagt die App einmal kurz **„Vorlesen ist an"** —
  gesprochen direkt im Klick (kein Zeitversatz), weil iPhone/Safari die
  Sprachausgabe erst mit einer Nutzer-Handlung freigibt.
- **Ist der Schalter an,** liest die App jede **neue, gelungene
  KI-Antwort** sofort vor (große KI-Karte, KI-Knöpfe an den Teilaufgaben,
  Zusammenfassungs-Block). Fehler-Meldungen und „Die KI denkt …" werden
  **nie** vorgelesen. Beim Themenwechsel zurückgesetzte oder wieder
  eingesetzte alte Antworten lösen kein Vorlesen aus (nur frisch
  ankommende Antworten — der Knopf-Callback der KI-Frage).
- Die Box-Steuer-Texte („⏹ Anhalten", „🔇 Kein Ton") der Vorlesen-Maschine
  landen bei diesem automatischen Vorlesen in einem Wegwerf-Hilfsknopf,
  der nie in die Seite kommt — die Antwort-Box zeigt immer nur ihren Text.
- Kein neuer Token, keine neue Farbe, kein neuer Dienst, kein Schlüssel.

```
[ 🔎 Prüfungstrainer IHK ]              [ 🌙 ] [ 🔇 ] [ ? ]   ← Schalter im Banner
```

### Sprechen statt tippen — der Knopf „🎙 Aufnehmen" (seit 31. Dezember 2026; Browser-Erkennung seit 31. Dezember 2026)

Ein Neben-Knopf **„🎙 Aufnehmen"** (`btn zweit nur-angemeldet`) an jeder der
20 Teilaufgaben (5 Themen × Teile a–d), direkt neben den KI-Knöpfen. Er ist
nur angemeldet sichtbar (wie die übrigen KI-Knöpfe) und nutzt die
**eingebaute Sprach-Erkennung des Browsers** (`SpeechRecognition` /
`webkitSpeechRecognition`, Sprache „de-DE", Zwischen-Ergebnisse an), um
gesprochene Antworten in Text umzuwandeln — der Text landet editierbar im
ersten leeren Antwortfeld des Teils. Keine Speicherung, keine Prüfung von
selbst. **Warum umgestellt:** Ollama Cloud bietet keine Audio-Erkennung an
(Transkription gibt es nur im lokalen Ollama mit einem 5-GB-Modell); der
erste Weg über die Server-Funktion `api/sprache.js` blieb darum ohne
Ergebnis. Die Browser-Erkennung braucht keinen Server, keinen Schlüssel
und kein Limit. `api/sprache.js` bleibt unangetastet liegen (wird derzeit
nicht benutzt).

```
[ Antwort-Feld a1 … ] [ ✅ Teil prüfen ] … [ 🎙 Aufnehmen ]   ← Neben-Knopf
[Meldung der KI-Prüfung]
🎙 Ich höre zu: Feste Kosten …                                ← Status-Zeile
                                                              (.bewertung,
                                                              id …-sprache-a-status)
Dein Browser erkennt die Worte selbst. …                     ← Datenschutz-Satz
                                                              (.hinweis,
                                                              id …-sprache-a-datenschutz)
```

- **Ablauf:** Erster Klick fragt nach dem Mikrofon und beginnt das Zuhören
  (Knopf wird zu „⏹ Stopp"). Die Worte erscheinen **live in der
  Status-Zeile** („🎙 Ich höre zu: …") und end-Ergebnisse sammeln sich.
  Zweiter Klick stoppt — spätestens nach **30 Sekunden** stoppt die App von
  selbst. Der gesammelte Text landet im Ziel-Feld. Kein Versand, kein
  Server — die Erkennung läuft im Browser (deren Hersteller-Dienst hört
  mit; s. Datenschutz-Satz).
- **Ziel-Feld:** Das **erste leere Antwortfeld des Teils** (über
  `TEIL_FELDER`); sind alle gefüllt, startet der Knopf gar nicht erst und
  sagt es in der Status-Zeile. Endet die Aufnahme, obwohl alle Felder voll
  sind, zeigt die Meldung den Text zum Kopieren. Der Text bleibt änderbar —
  nichts wird von selbst gespeichert oder geprüft.
- **Status-Zeile** (`.bewertung nur-angemeldet`, `aria-live="polite"`):
  „Mikrofon wird geholt …", „🎙 Ich höre zu — Klick stoppt, spätestens
  30 Sekunden.", „🎙 Ich höre zu: … (Worte live)", „✓ Erkannt — bitte
  durchlesen und ändern, dann „✅ Teil prüfen"." — Fehler rot
  (`--farbe-fehler`), Lauf-Texte leise (`--farbe-text-leise`). Nur Text über
  `textContent`.
- **Datenschutz-Satz** (`.hinweis nur-angemeldet`) steht wörtlich unter
  jedem Knopf: „Dein Browser erkennt die Worte selbst. Die Aufnahme geht
  dazu an den Hersteller deines Browsers (Google bei Chrome und Edge,
  Apple bei Safari). Diese App speichert sie nicht und bekommt nur den
  erkannten Text."
- **Nur eine Aufnahme zugleich** auf der ganzen Seite (`SPRACHE_LAEUFT_FUER`
  merkt sich das Teil; ein anderer Aufnahme-Knopf sagt währenddessen, dass
  schon läuft).
- **Fehler-Fälle** (alle in der Status-Zeile, nie in der Konsole): Browser
  kann nicht zuhören (Firefox — Meldung statt Absturz), kein Mikrofon
  erlaubt (`not-allowed`), nichts verstanden (`no-speech`), Erkennung
  braucht Internet (`network`), sonstiger Fehler, alle Felder voll. Ohne
  Anmeldung: „Zum Sprechen melde dich oben an."
- **Kein neuer Token, keine neue Farbe, keine neuen Bausteine** —
  `.btn zweit`, `.bewertung`, `.hinweis`, bestehende Farb-Tokens.
- Gesprochenes wird **nirgends gespeichert** und nie in die Konsole
  geschrieben; es geht keinen Server-Weg mehr.

### Übungs-Sperre: Bearbeiten nur angemeldet (seit 10. Dezember 2026)

Hausregel „Üben komplett nur angemeldet“: Ohne Anmeldung zeigt jeder
Bearbeiten-Reiter der drei Themen anstelle der Aufgaben, Eingabefelder,
Prüfknöpfe und Übungsstände **nur eine Sperr-Karte**. Der Reiter selbst
bleibt anwählbar, damit sich das Verhalten der Reiter nicht ändert —
im Reiter steht dann nur die Karte. Lesbar bleiben ohne Anmeldung der
Startbereich, 📖 Nachlesen und 🧮 Formeln (Lernstoff) sowie Anmeldung und
Konto-Anlage.

```
[ 🔒 Zum Üben bitte anmelden ]            ← Sperr-Karte (.karte)
Zum Üben brauchst du ein Konto. …         ← Hinweis (.hinweis)
[ Anmelden ]                              ← Neben-Knopf (.btn zweit),
                                            nur ohne Anmeldung sichtbar
```

- Drei Sperr-Karten, je Thema eine; sie stehen als **erster Baustein**
  direkt nach dem Anfang des Bearbeiten-Bereichs.
- Nur vorhandene Bausteine: `.karte`, `.hinweis`, Neben-Knopf
  (`.btn zweit nur-ohne-anmeldung`) mit `zurAnmeldung()`. Kein neuer
  Token, keine neue Farbe, kein neues JavaScript.
- Technik: die bestehende Anmeldung-Schaltung am body-Knoten
  (`ohne-anmeldung` / `mit-anmeldung`) blendet im Bearbeiten-Bereich per
  CSS alles außer der Sperr-Karte aus; mit Anmeldung verschwindet die
  Karte selbst (Regeln hinter `.ohne-anmeldung .nur-angemeldet` in
  styles.css).
- Ehrliche Grenze: das ist eine sichtbare Tür-Sperre im Browser. Der
  Seitenquelltext bleibt grundsätzlich lesbar; echte Sicherheit liegt
  weiterhin auf dem Server (KI, Datenbank).

---

## 3. Regeln

Diese Regeln gelten überall und ohne Ausnahme:

1. **Jede Farbe kommt aus den Tokens.** In CSS-Dateien und `style`-Angaben steht
   nie ein Hexcode direkt — immer `var(--farbe-…)`.
2. **Jede Schrift kommt aus dem Token.** `font-family` wird nur über
   `var(--schrift)` gesetzt; es lädt keine Schrift aus dem Internet
   (kein Google Fonts, kein Webfont-Download), nur Schriften vom Gerät.
3. **Jede Schriftgröße und jeder Abstand kommt aus den Tokens.** Benutzt werden
   `--text-normal`, `--text-gross`, `--text-titel` und `--abstand` (inkl.
   Vielfache wie `calc(2 * var(--abstand))`); keine willkürlichen Pixelwerte.
4. **Text ist mindestens 16 Pixel** (`--text-normal`). Kleinere Schrift gibt es
   nicht — auch Hinweise und Fußzeilen nicht.
5. **Kontrast ist mindestens 4,5 zu 1** — jeder Text auf seinem Hintergrund.
   Erledigt: alle Hell/Dunkel-Paare wurden mit einem Skript nachgemessen
   (4.12.2026) — jedes Paar erreicht mindestens 4,5:1; die helle Warnfarbe
   wurde dabei auf `#966113` korrigiert (jetzt in der Tabelle oben).
6. **Knöpfe sind mindestens 44 Pixel hoch** (Daumen-regel für Touch-Geräte);
   das gilt auch für Tab-Reiter, Eingabefelder und andere Elemente, die man
   antippt.
7. **Text, Links und Ränder in der Hauptfarbe nutzen immer
   `--farbe-haupt-text`** — nie `--farbe-haupt` direkt. (Auf dunklen Flächen
   wäre der Original-Ton zu dunkel, um lesbar zu bleiben.)
8. **Schrift auf Flächen in der Hauptfarbe nutzt immer `--farbe-auf-haupt`** —
   normalerweise weiß, unabhängig vom hell/dunkel-Modus.
9. **Erfolgs- und Fehler-Hinweise bekommen einen farbigen Rand und farbigen
   Text, aber keine voll gefärbte Fläche** — die Füllung bleibt
   `--farbe-flaeche` (siehe Komponenten-Abschnitt).
10. **Neue Komponenten nur nach Rücksprache.** Gibt etwas Fehlendes, zuerst
    dieses Dokument ergänzen und daraus die Tokens benutzen, damit die App
    einheitlich bleibt.
11. **Übergänge sind kurz, ruhig und abschaltbar.** Farb-Übergänge laufen über
    `--dauer` (höchstens 200ms), und bei „Bewegung reduzieren" im Gerät
    (`prefers-reduced-motion`) entfällt der Übergang ganz — der Wechsel springt
    dann direkt.
