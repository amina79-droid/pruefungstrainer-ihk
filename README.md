[![Wächter](https://github.com/amina79-droid/pruefungstrainer-ihk/actions/workflows/waechter.yml/badge.svg)](https://github.com/amina79-droid/pruefungstrainer-ihk/actions/workflows/waechter.yml)

Live ansehen: pruefungstrainer-ihk.vercel.app

# Prüfungstrainer IHK

Ein Prüfungstrainer für die IHK-Weiterbildung: Er zeigt eine Prüfungsaufgabe und führt per Klick Schritt für Schritt durch den Lösungsweg — mit Formel, Fundstelle und Erklärung „Was mache ich — und warum?".

**Für wen?** Für Teilnehmende an IHK-Weiterbildungen (z. B. Technische Betriebswirte und Fachwirte), die neben Beruf und Familie lernen.

## Funktionen in Version 1

- Fünf Themen: **Zuschlagskalkulation**, **Deckungsbeitrag**, **Break-even**, **Finanzierung und Investition** (Barwert und Kapitalwert) und **Material, Produktion und Absatz** (optimale Bestellmenge) — je eine Aufgabe im Prüfungsstil
- Drei Reiter: **Nachlesen** (Erklärung in ganzen Sätzen), **Formeln** (mit Fundstelle in der Formelsammlung), **Bearbeiten**
- Im Reiter „Bearbeiten": Prüfungsaufgabe mit Anlagentabelle, Stoppuhr und eingebautem Taschenrechner
- Große Antwortfelder für jede Teilaufgabe (Zahl oder eigener Text)
- Button „Auswerten": Ampel-Bewertung (grün/gelb/rot) mit Punkten, Musterlösung und aufklappbarem Lösungsweg
- Kostenlos, funktioniert am Handy und am Computer; die Anmeldung ist freiwillig (siehe „Anmeldung und Datenschutz“)

## KI in meiner App

Die App hat drei KI-Funktionen. Alle schicken ihre Frage über denselben
Helfer im Server (`api/ki.js`) an **Ollama Cloud** und zählen zusammen auf
dasselbe Kontingent:

- **Mit KI prüfen:** Die KI liest die Antwort auf die Aufgabe und sagt kurz,
  was gut ist und was fehlt.
- **Rückmeldungen bleiben erhalten:** Die Antworten der KI-Knöpfe an den
  Teilaufgaben gehören mit zum Übungsstand — schließt du die App und öffnest
  sie wieder, steht die Rückmeldung noch im Kasten. Fehler-Meldungen werden
  nie gemerkt; nach „Alles zurücksetzen" ist die Rückmeldung mit weg.
- **Mit KI ausfüllen (Notiz):** Im Notiz-Bereich schreibt die KI aus einem
  kurzen Satz eine fertige Notiz in das Notiz-Feld. Gespeichert wird nichts
  von allein — die Person liest den Vorschlag und nimmt ihn erst mit einem
  eigenen Klick („Notiz merken") auf.
- **Meine Einträge zusammenfassen:** Die KI fasst die eigenen Notizen und den
  letzten Übungsstand zu einem Thema in wenigen Sätzen zusammen und schlägt
  am Ende passende Kategorien vor.

**Wer fragen darf:** Die KI-Funktionen gibt es nur für angemeldete Personen.
Jede Person darf höchstens **50 Anfragen in 24 Stunden** senden — alle drei
Funktionen zählen zusammen.

**Welche Daten zur KI gehen:** Nur der Text, den die Person in der App
einträgt — bei der Prüfung der Antworttext, beim Ausfüllen der Satz mit den
Feld-Beschriften, beim Zusammenfassen die eigenen Notizen und der letzte
Übungsstand. Konto-Daten (E-Mail-Adresse, Passwort, Anzeigename) gehen die
KI nie. Trotzdem gilt: **Schreib keine Namen oder Mail-Adressen in
Antworten oder Notizen.** Die App weist auch direkt neben den KI-Knöpfen
darauf hin.

**Wo der Schlüssel liegt:** Der Zugangs-Schlüssel für Ollama Cloud steht nur
bei Vercel als Umgebungsvariable `OLLAMA_API_KEY`. Im Repository liegt kein
Schlüssel — im Code steht nur der Name `process.env.OLLAMA_API_KEY` in
`api/ki.js`, nie der Wert. Der Browser bekommt den Schlüssel nie zu sehen,
und Fragen und Antworten stehen in keinem Protokoll.

**Was es kostet:** Ein fester Betrag lässt sich hier nicht angeben — er
hängt vom Tarif der KI-Anmeldung und von der Nutzung ab. Das Limit von 50
Anfragen je Person und Tag hält die Zahl der Anfragen klein.

**Wenn die KI nicht antwortet:** Die App sagt es in einer freundlichen
Meldung. Alles andere in der App läuft weiter, gespeicherte Daten bleiben
unverändert.

**Was man beim Nutzen wissen sollte:** KI-Antworten können falsch sein —
prüfe sie nach, bevor du mit ihnen weiterlernst. Die App zeigt KI-Antworten
nur als reinen Text an; sie ändern keine Daten und lösen nichts aus.

## Design

Das Aussehen der App folgt einem Design-System (Tokens, Komponenten, Regeln —
beschrieben in DESIGN.md). Alle Farben, Schriftgrößen und Bausteine kann man
auf der Styleguide-Seite ansehen, auch hell und dunkel:
**[pruefungstrainer-ihk.vercel.app/styleguide.html](https://pruefungstrainer-ihk.vercel.app/styleguide.html)**

## Datenbank

Die Daten liegen bei **Supabase in Frankfurt** (Projekt „Prüfungstrainer
Frankfurt"). Es stehen **nur erfundene Testdaten** darin — keine echten
Prüfungsaufgaben und keine echten Personendaten. Die Tabellen und Regeln
stehen in `datenbank.sql` (mehrfach ausführbar), die ausführliche Beschreibung
der Daten in `DATEN.md`.

Diese Tabellen gibt es:

| Tabelle | Wofür |
|---|---|
| `person` | Die lernende Person: feste Kennung (z. B. `person-4821`), angezeigter Name, zuletzt offenes Thema |
| `versuch` | Der Übungsstand je Thema — jedes Speichern legt eine neue Zeile an, so bleibt die Geschichte erhalten (Antworten, Ampeln, Punkte, Stoppuhr, ganzer Stand als JSON) |
| `notiz` | Eigene Notizen zur Aufgabe — eine Zeile je gemerkter Notiz, mit Datum |
| `notiz_erledigt` | Erledigt-Haken zu Notizen — eine Zeile je Haken |
| `profile` | Der Anzeigename je Konto — maximal eine Zeile pro Konto |
| `ki_nutzung` | Zähler für die KI-Anfragen — eine Zeile je Anfrage, für das Limit von 50 in 24 Stunden |

Die Hausregeln gelten für alle Tabellen (seit der Anmeldung mit Supabase
Auth, 8. Dezember 2026):

- **Lesen: alle.** Jede Zeile darf von jedem gelesen werden — die App fragt
  angemeldet nach der Kontokennung (`user_id`), sonst nach der Geräte-Kennung.
- **Eintragen: nur Angemeldete.** Neue Zeilen anlegen darf nur, wer
  angemeldet ist — die Besitzer-Kennung trägt die Datenbank von selbst ein.
- **Ändern: nur der Besitzer.** Überschreiben darf nur, wem die Zeile gehört,
  und auch das nur auf den Datenspalten, nie auf der Kennung.
- **Löschen: nur der Besitzer.** Entfernen darf nur, wem die Zeile gehört.

Zwei Ausnahmen in `datenbank.sql`: Bei `profile` darf **niemand löschen**
(Anlegen und Ändern nur der Besitzer), und ein Erledigt-Haken darf nur
eingetragen werden, wenn die abgehakte Notiz **demselben Konto gehört**
(Block 15). Beim Zähler `ki_nutzung` gilt die schärfste Regel: Lesen und
Eintragen nur der Besitzer, Ändern und Löschen **niemandem** — sonst könnte
man sein eigenes KI-Limit zurücksetzen.

Technisch: Row Level Security ist eingeschaltet, zu jeder erlaubten Aktion
gibt es genau eine Policy, und die Rechte sind per `revoke`/`grant` beschnitten.

## Öffnen

Die App läuft auf **pruefungstrainer-ihk.vercel.app** und ist mit der
Supabase-Datenbank verbunden. Lokal: die Datei `index.html` im Editor des
Arbeitsplatzes öffnen (Vorschau).

*Hinweis: Alle Daten sind erfundene Beispieldaten.*

## Anmeldung und Datenschutz

**Wie man ein Konto anlegt:** Im Anmelde-Bereich unter dem Kopfbanner
trägt man eine E-Mail-Adresse und ein Passwort ein (mindestens 6 Zeichen)
und drückt auf „Konto anlegen". Danach fragt die App nach dem **Anzeigenamen**
— er steht in den Listen neben den eigenen Einträgen; die E-Mail-Adresse
sieht außer einem selbst niemand. Später kommt man mit „Anmelden" wieder
hinein, mit „Abmelden" heraus, und über „Passwort vergessen?" verschickt
Supabase eine E-Mail mit einem Link für ein neues Passwort.

**Die Hausregeln in einem Satz je Aktion:**

- **Lesen:** Alle dürfen jede Zeile lesen — die App fragt angemeldet nach
  der Kontokennung, ohne Anmeldung nach der Geräte-Kennung.
- **Eintragen:** Anlegen darf nur, wer angemeldet ist, und als Besitzerin
  wird immer das eigene Konto eingetragen.
- **Ändern:** Ändern darf nur die Besitzerin einer Zeile, und nur die
  Datenspalten — nie die Kennung.
- **Löschen:** Löschen darf nur die Besitzerin einer Zeile. Bei `profile`
  darf niemand löschen, und ein Erledigt-Haken gehört immer zu einer Notiz
  desselben Kontos.

**Welche Daten gespeichert werden:** die **E-Mail-Adresse**, der
**Anzeigename** und die **Einträge** der angemeldeten Person
(Übungsstände, Notizen und Erledigt-Haken). Bei **Supabase** speichert die
Anmeldung außerdem den **Zeitpunkt**, die **IP-Adresse** und den
**Browser** der Anmeldung als Protokollzeile. Diese Daten liegen bei
**Supabase in Frankfurt** (Projekt „Prüfungstrainer Frankfurt").

**Passwörter:** Supabase speichert Passwörter **nie im Klartext** und die
App kennt sie nicht — von jedem Passwort bleibt nur ein daraus gebauter,
unumkehrbarer **Prüfwert** übrig, mit dem beim Anmelden verglichen wird.

**Konten:** Es gibt nur **Testkonten** der Betreiberin mit deren eigenen
Adressen. Das Anlegen neuer Konten ist **ausgeschaltet** — die obigen
Schritte beschreiben den Ablauf, falls sie wieder eingeschaltet wird.

## So testest du die App

### 1. Automatische Tests (`node --test`)

Im Projektordner ausführen:

```
node --test
```

Die Tests stehen in `tests/logik.test.js` und prüfen den reinen Rechen-
und Prüfteil (`logik.js`) — ohne Netz, ohne Datenbank, ohne heutiges
Datum. **Grün** heißt: Alle Erwartungen trafen zu. **Rot** heißt: Eine
Erwartung traf nicht zu — die Ausgabe zeigt, welcher Test fiel und was
gekommen ist gegen was erwartet war. Nach jeder Änderung laufen die
Tests; hochgeladen wird nur, wenn alle grün sind. Bestehende Tests werden
nie nur zum Grünwerden geändert.

### 2. Sichttests von Hand (`TESTS.md`)

`TESTS.md` ist der Testplan für alles, was man **sehen** muss: Ampel und
Punkte nach dem Auswerten, Notizen am Handy, Anmeldung und Abmeldung,
„Nur meine"-Liste. Die Fälle trägst du als Tabelle mit ✓/✗ am Laptop und
am Handy ab — neue Funktionen bekommen dort neue Fälle. Diesen Plan gehst
du von Hand durch, **nach jedem Hochladen** und vor jedem neuen Stand,
der sichtbar etwas ändert.

### 3. Prüfprogramm gegen die echte Datenbank (`pruefen/hausregeln.mjs`)

Das Programm prüft die Hausregeln (Lesen erlaubt, Eintragen verboten,
Ändern/Löschen verboten) von außen — als **Gast ohne Konto**, direkt an
der REST-Schnittstelle von Supabase:

```
node pruefen/hausregeln.mjs
```

**Wichtig:** Es spricht mit der **echten** Datenbank — deshalb startest
du es selbst, wann du prüfen willst. Damit es etwas zum Anfassen hat,
braucht es **eine Zeile „Test von außen"** von Konto A: Vor dem Lauf in
der App (angemeldet) eine Notiz mit genau diesem Text merken. Das
Programm fasst **nur solche Testzeilen** an — echte Einträge bleiben
unberührt (Ändern/Löschen gehen nur an die Zeile mit diesem Text, ausgewählt
über ihre Nummer). Es liest `config.js` (dort steht nur der Publishable
Key), niemals die `.env`.

Exit-Codes: `0` = Alles richtig, `1` = FALSCH gefunden, `2` = Prüfung
nicht möglich.

### 4. Code Review vor dem Hochladen (`REVIEW.md`)

Vor jedem Hochladen wird die Änderung mit einem Review geprüft. Der
Ablauf: Die Reviewerin schreibt die Funde als Tabelle in `REVIEW.md`
(Datei, Zeile, Schwere, Vorschlag) — **ohne** Schlüssel, Passwörter und
E-Mail-Adressen. Du entscheidest in der Spalte „Entscheidung", was
übernommen wird; erst danach committen und hochladen.

### 5. Rauchtest nach jedem Hochladen

Nach jedem neuen Stand auf der Live-Adresse den schnellen Grund-Check in
**drei Schritten** (genauer: `rauchtest.md`):

1. **Seite öffnen** — Kopfbanner, Titel, drei Reiter da?
2. **Bearbeiten öffnen** — Aufgabe lädt, ein Antwortfeld tippen,
   „Auswerten" zeigt Ampel und Punkte?
3. **Notiz merken** — Testnotiz erscheint in der Liste mit heutigem Datum?

Läuft alles: Grundbetrieb sauber. Fällt etwas: Nummer aufschreiben und
mitteilen — nach dem nächsten Hochladen kann derselbe Schritt wieder
laufen.
