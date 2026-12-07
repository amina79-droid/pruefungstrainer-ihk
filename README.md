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
- Ohne Login, kostenlos, funktioniert am Handy und am Computer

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

Die Hausregeln gelten für alle Tabellen:

- **Lesen: alle.** Jede Zeile darf von jedem gelesen werden (ohne Login ist
  das die einfache Lösung; mit Login wird das später schärfer).
- **Eintragen: alle.** Neue Zeilen darf jeder anlegen — geprüft wird, dass
  die Person-Kennung zum Muster der App passt (`person-` plus vier Ziffern).
- **Ändern: niemand.** Es gibt weder Recht noch Regel zum Überschreiben —
  jede Verbesserung ist ein neuer Eintrag, die alte Zeile bleibt.
- **Löschen: niemand.** Nichts wird entfernt, auch nicht durch die App —
  „Alles zurücksetzen" legt nur eine leere neue Zeile an.

Technisch: Row Level Security ist eingeschaltet, zu jeder erlaubten Aktion
gibt es genau eine Policy, und die Rechte sind per `revoke`/`grant` auf
Lesen und Eintragen beschnitten.

## Öffnen

Die App läuft auf **pruefungstrainer-ihk.vercel.app** und ist mit der
Supabase-Datenbank verbunden. Lokal: die Datei `index.html` im Editor des
Arbeitsplatzes öffnen (Vorschau).

*Hinweis: Alle Daten sind erfundene Beispieldaten.*
