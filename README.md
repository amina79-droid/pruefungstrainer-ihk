Live ansehen: pruefungstrainer-ihk.vercel.app

# Prüfungstrainer IHK

Ein Prüfungstrainer für die IHK-Weiterbildung: Er zeigt eine Prüfungsaufgabe und führt per Klick Schritt für Schritt durch den Lösungsweg — mit Formel, Fundstelle und Erklärung „Was mache ich — und warum?".

**Für wen?** Für Teilnehmende an IHK-Weiterbildungen (z. B. Technische Betriebswirte und Fachwirte), die neben Beruf und Familie lernen.

## Funktionen in Version 1

- Ein Thema: **Zuschlagskalkulation** (Selbstkosten und Verkaufspreis), eine Aufgabe im Prüfungsstil
- Drei Reiter: **Nachlesen** (Erklärung in ganzen Sätzen), **Formeln** (mit Fundstelle in der Formelsammlung), **Bearbeiten**
- Im Reiter „Bearbeiten": Prüfungsaufgabe mit Anlagentabelle, Stoppuhr und eingebautem Taschenrechner
- Große Antwortfelder für jede Teilaufgabe (Zahl oder eigener Text)
- Button „Auswerten": Ampel-Bewertung (grün/gelb/rot) mit Punkten, Musterlösung und aufklappbarem Lösungsweg
- Kostenlos, funktioniert am Handy und am Computer; die Anmeldung ist freiwillig (siehe „Anmeldung und Datenschutz“)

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
(Block 15).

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
