# SPEC.md — Prüfungstrainer IHK, Version 1

## 1. Problem

Wer sich auf die IHK-Prüfung vorbereitet, findet alte Prüfungsaufgaben und Lösungen — aber keine Lösungswege, die Schritt für Schritt erklären: Welche Formel nehme ich aus der Formelsammlung, und warum genau diesen Schritt?

## 2. Für wen

Teilnehmende an IHK-Weiterbildungen, zum Beispiel Technische Betriebswirte und Technische Fachwirte. Sie lernen neben Beruf und Familie — die App muss deshalb gut am Handy und am Computer funktionieren. Version 1 ist für einen Einzelnutzer zum privaten Lernen.

## 3. Version 1: genau diese Funktionen

Drei Themen (**Zuschlagskalkulation** — Selbstkosten und Verkaufspreis, **Deckungsbeitrag** — kurzfristige Erfolgsrechnung, **Break-even** — Gewinnschwelle) mit **je einer** Aufgabe im echten IHK-Prüfungsstil — ohne KI, kostenlos, ohne API-Zugang.

- Der Nutzer kann per Dropdown eines der drei Themen „Zuschlagskalkulation", „Deckungsbeitrag" oder „Break-even" auswählen (alle drei: Rechnungswesen).
- Der Nutzer kann in jedem Thema zwischen drei Reitern wechseln: **Nachlesen**, **Formeln**, **Bearbeiten**.
- Der Nutzer kann im Reiter „Nachlesen" das Thema als verständliche Erklärung in ganzen Sätzen lesen, alle Abkürzungen ausgeschrieben.
- Der Nutzer kann im Reiter „Formeln" alle Formeln in eigener, klarer Darstellung sehen — geschrieben so, dass man sie direkt neben der Formelsammlung benutzen kann, mit Fundstelle zum Nachblättern (alle drei Themen: Kapitel 2 Rechnungswesen).
- Der Nutzer kann im Reiter „Bearbeiten" eine Prüfungsaufgabe mit Ausgangssituation, Teilaufgaben a bis d und Anlagentabelle sehen.
- Der Nutzer kann die Bearbeitungszeit mit einer Stoppuhr (Start/Stopp) messen; die vorgesehene Zeit ist angegeben.
- Der Nutzer kann unter jeder Teilaufgabe sein Ergebnis in ein großes Eingabefeld tippen (Zahl oder eigener Text).
- Der Nutzer kann über einen Button einen Taschenrechner einblenden und nutzen.
- Der Nutzer kann seine Antworten über einen Button „Auswerten" prüfen lassen.
- Der Nutzer kann die Bewertung sehen: Ampel (grün = richtig, gelb = teilweise richtig, rot = falsch) und Punkte dafür.
- Der Nutzer kann unter jeder Teilaufgabe die Musterlösung sehen, inklusive Bewertung des Sinns — nicht des Wortlauts (Zahlenergebnisse mit kleiner Toleranz, Textantworten über Schlüsselwörter).
- Der Nutzer kann unter jeder Teilaufgabe den Lösungsweg aufklappen: Was ist gesucht? Welche Formel (mit Fundstelle)? Warum dieser Schritt, in ganzen Sätzen? Alle Zwischenrechnungen einzeln.
- Der Nutzer kann die App ohne Login starten.
- Der Nutzer verliert nichts: Eingaben und Ergebnisse werden automatisch gespeichert.
- Der Nutzer kann die App gut lesen: immer dieselbe Schriftart und -größe, übersichtliches, modernes Design ohne visuelle Ablenkungen.

## 4. Später, nicht in Version 1

- KI-Bewertung der Antworten (Claude-API, Abruf nur über einen kleinen Server-Teil — der API-Schlüssel kommt nie in die App im Browser).
- Login, Benutzerkonten und E-Mail.
- Weitere Themen nach Prüfungsteil 1: Rechnungswesen → Investition/Finanzierung → Material/Produktion/Absatz; weitere Aufgaben je Thema.
- Multiple-Choice-Fragen zum Allgemeinwissen.

## 5. Bewusst nicht — nichts festgelegt

Version 1 trifft keine Aussage über: konkrete KI-Kosten und Datenschutz im Detail, technische Umsetzung (Datenbank, Hosting), Anzahl und Reihenfolge der Aufgaben nach Version 1, Design-Feinheiten (Farben, Layout). Das bleibt offen, bis es gebraucht wird.

## 6. Bildschirme

- **Themenwahl** (Start): Dropdown mit den Themen der Version 1 (drei Themen). Von hier in die drei Reiter.
- **Nachlesen**: Erklärung des Themas in ganzen Sätzen, Abkürzungen ausgeschrieben.
- **Formeln**: Formeln in eigener Darstellung, mit Fundstelle (Kapitel, Seitenzahl) zum Nachblättern in der Formelsammlung.
- **Bearbeiten**: Aufgabe mit Anlagen, Stoppuhr, große Antwortfelder, Taschenrechner-Button. Button „Auswerten", danach Ampel + Punkte pro Teilaufgabe, Musterlösung und aufklappbarer Lösungsweg darunter.

## 7. Daten (nur erfundene Beispieldaten)

Jedes Thema hat denselben Aufbau: Erklärtext, Formelliste mit Fundstelle (Kapitel 2 Rechnungswesen), dann eine Aufgabe mit Anlagetabelle, Teilaufgaben a) bis d), Bearbeitungszeit und Musterlösung. Antworten und Punkte werden pro Thema getrennt im Browser gespeichert.

**Thema 1 — Zuschlagskalkulation.**
- **Aufgabe:** Ausgangssituation „Nordblech Maschinenbau GmbH, geplanter Angebotspreis für die Bohrmaschine „NB 200", 6.000 Stück". Teilaufgaben: a) Material- und Fertigungsgemeinkostenzuschlagssatz (je 2 Punkte), b) Selbstkosten je Auftrag und je Stück (je 4 Punkte), c) Angebotspreis netto je Stück (4 Punkte), d) Beurteilung: durchsetzbar bei 155 € Konkurrenzpreis? Zwei Reaktionsmöglichkeiten (4 Punkte). Bearbeitungszeit 25 Minuten, 20 Punkte.
- **Ergebnisse:** a) 50 % / 120 %; b) Selbstkosten 960.000 €, je Stück 160,00 €; c) Angebotspreis netto je Stück 168,00 € (Auftrag 1.008.000 €, Gewinn 48.000 €); d) Bewertung über Schlüsselwörter.
- **Anlage:** Materialeinzelkosten 250.000 €, Materialgemeinkosten 125.000 €, Fertigungslöhne (Lohnsumme) 180.000 €, Fertigungsgemeinkosten 216.000 €, Sondereinzelkosten der Fertigung 29.000 €, Verwaltungsgemeinkosten 8 % (auf Herstellkosten), Vertriebsgemeinkosten 12 % (auf Herstellkosten), kalkulatorischer Gewinnaufschlag 5 % (auf Selbstkosten).
- **Musterlösung:** Kalkulationsschema mit allen Zwischenschritten, dazu Schlüsselwörter zur Textbewertung, z. B. „Kosten senken", „Gewinn", „Qualität".

**Thema 2 — Deckungsbeitrag.**
- **Aufgabe:** Ausgangssituation „Lichtblick Leuchten GmbH, kurzfristiges Ergebnis der Leuchte „Luna 50", geplante Absatzmenge 900 Stück im Monat". Teilaufgaben: a) variable Kosten je Stück und Deckungsbeitrag je Stück (je 2 Punkte), b) Deckungsbeitrag gesamt, DB in % vom Umsatz und Betriebsergebnis (3/2/3 Punkte), c) Deckungsbeitrag eines Zusatzauftrags — 300 zusätzliche Stück à 60,00 € netto (4 Punkte), d) Beurteilung: Zusatzauftrag annehmen? (4 Punkte). Bearbeitungszeit 20 Minuten, 20 Punkte.
- **Ergebnisse:** a) variable Kosten 52,00 € (darin Provision 4,00 € = 5 % vom Preis), DB je Stück 28,00 €; b) DB gesamt 25.200,00 €, DB 35 % vom Umsatz, Betriebsergebnis 5.600,00 €; c) 2.400,00 € (je Stück 60,00 − 52,00 = 8,00); d) Bewertung über Schlüsselwörter (annehmen, DB positiv, Fixkosten fallen ohnehin an, Ergebnis steigt).
- **Anlage:** Nettoverkaufspreis je Stück 80,00 €, Materialkosten je Stück 30,00 €, Fertigungslöhne je Stück 16,00 €, Verpackung und Versand je Stück 2,00 €, Verkaufsprovision 5 % vom Nettoverkaufspreis, Fixkosten im Monat 19.600,00 €, geplante Absatzmenge 900 Stück.

**Thema 3 — Break-even (Gewinnschwelle).**
- **Aufgabe:** Ausgangssituation „Nordrad Fahrradwerke GmbH, Gewinnschwelle für das E-Bike „Volt 7"". Teilaufgaben: a) Deckungsbeitrag je Stück und Break-even-Menge (je 2 Punkte), b) Break-even-Umsatz und Betriebsergebnis bei 260 Stück (je 4 Punkte), c) neue Break-even-Menge, wenn die Fixkosten um 18.000,00 € steigen (4 Punkte), d) Beurteilung: zwei Möglichkeiten, die Break-even-Menge zu senken (4 Punkte). Bearbeitungszeit 20 Minuten, 20 Punkte.
- **Ergebnisse:** a) DB je Stück 600,00 €, BE-Menge 200 Stück; b) BE-Umsatz 320.000,00 €, Betriebsergebnis 36.000,00 €; c) Fixkosten 138.000,00 € → BE-Menge 230 Stück; d) Bewertung über Schlüsselwörter (Preis erhöhen, variable Kosten senken, Fixkosten senken).
- **Anlage:** Nettoverkaufspreis je Stück 1.600,00 €, variable Kosten je Stück 1.000,00 €, Fixkosten im Monat 120.000,00 €, geplante Absatzmenge 260 Stück.
- **Ergebnisse des Nutzers:** Antwort pro Teilaufgabe, Ampel und Punkte, gespeicherte Zeit.

## 8. Fertig ist Version 1, wenn:

1. Am Handy und am Computer öffnet die App mit der Themawahl (Zuschlagskalkulation · Deckungsbeitrag · Break-even) und ohne Login.
2. Im Reiter „Nachlesen" steht die Erklärung in ganzen Sätzen; im Reiter „Formeln" sieht man die Formeln der Zuschlagskalkulation mit Fundstelle.
3. Im Reiter „Bearbeiten" startet die Stoppuhr, man tippt die Antworten in große Felder und rechnet mit dem eingebauten Taschenrechner nach.
4. Nach Klick auf „Auswerten" erscheint pro Teilaufgabe Ampel und Punkte, darunter Musterlösung und aufklappbarer Lösungsweg mit Fundstelle und Begründung „Was mache ich — und warum?".
5. Schließt man die App und öffnet sie wieder, sind Antworten und Ergebnisse noch da — und jeder Schritt des Lösungswegs beantwortet die Frage: Was mache ich, und warum?
