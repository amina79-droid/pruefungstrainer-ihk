# SPEC.md — Prüfungstrainer IHK, Version 1

## 1. Problem

Wer sich auf die IHK-Prüfung vorbereitet, findet alte Prüfungsaufgaben und Lösungen — aber keine Lösungswege, die Schritt für Schritt erklären: Welche Formel nehme ich aus der Formelsammlung, und warum genau diesen Schritt?

## 2. Für wen

Teilnehmende an IHK-Weiterbildungen, zum Beispiel Technische Betriebswirte und Technische Fachwirte. Sie lernen neben Beruf und Familie — die App muss deshalb gut am Handy und am Computer funktionieren. Version 1 ist für einen Einzelnutzer zum privaten Lernen.

## 3. Version 1: genau diese Funktionen

Fünf Themen (**Zuschlagskalkulation** — Selbstkosten und Verkaufspreis, **Deckungsbeitrag** — kurzfristige Erfolgsrechnung, **Break-even** — Gewinnschwelle, **Finanzierung und Investition** — Barwert und Kapitalwert, **Material, Produktion und Absatz** — optimale Bestellmenge) mit **je einer** Aufgabe im echten IHK-Prüfungsstil — kostenlos, ohne API-Zugang. (KI-Knöpfe und Anmeldung kamen später dazu — siehe Abschnitt 4.)

- Der Nutzer kann per Dropdown eines der fünf Themen „Zuschlagskalkulation", „Deckungsbeitrag", „Break-even", „Finanzierung und Investition" oder „Material, Produktion und Absatz" auswählen.
- Der Nutzer kann in jedem Thema zwischen drei Reitern wechseln: **Nachlesen**, **Formeln**, **Bearbeiten**.
- Der Nutzer kann im Reiter „Nachlesen" das Thema als verständliche Erklärung in ganzen Sätzen lesen, alle Abkürzungen ausgeschrieben.
- Der Nutzer kann im Reiter „Formeln" alle Formeln in eigener, klarer Darstellung sehen — geschrieben so, dass man sie direkt neben der Formelsammlung benutzen kann, mit Fundstelle zum Nachblättern (Zuschlag, Deckung, Break-even: Kapitel 2 Rechnungswesen; Investition: Kapitel 3; Material: Kapitel 2 Materialwirtschaft).
- Der Nutzer kann im Reiter „Bearbeiten" eine Prüfungsaufgabe mit Ausgangssituation, Teilaufgaben a bis d und Anlagentabelle sehen.
- Der Nutzer kann die Bearbeitungszeit mit einer Stoppuhr (Start/Stopp) messen; die vorgesehene Zeit ist angegeben.
- Der Nutzer kann unter jeder Teilaufgabe sein Ergebnis in ein großes Eingabefeld tippen (Zahl oder eigener Text).
- Der Nutzer kann über einen Button einen Taschenrechner einblenden und nutzen.
- Der Nutzer kann seine Antworten über einen Button „Auswerten" prüfen lassen.
- Der Nutzer kann die Bewertung sehen: Ampel (grün = richtig, gelb = teilweise richtig, rot = falsch) und Punkte dafür.
- Der Nutzer kann unter jeder Teilaufgabe die Musterlösung sehen, inklusive Bewertung des Sinns — nicht des Wortlauts (Zahlenergebnisse mit kleiner Toleranz, Textantworten über Schlüsselwörter).
- Der Nutzer kann unter jeder Teilaufgabe den Lösungsweg aufklappen: Was ist gesucht? Welche Formel (mit Fundstelle)? Warum dieser Schritt, in ganzen Sätzen? Alle Zwischenrechnungen einzeln.
- Der Nutzer kann die App ohne Login starten.
- Der Nutzer verliert nichts: Eingaben und Ergebnisse werden automatisch gespeichert — auch die Rückmeldungen der KI-Knöpfe an den Teilaufgaben gehören seit 17.12.2026 mit zum gespeicherten Übungsstand (nur fertige Antworten, keine Fehler- und „Die KI denkt …"-Meldungen).
- Der Nutzer kann die App gut lesen: immer dieselbe Schriftart und -größe, übersichtliches, modernes Design ohne visuelle Ablenkungen.

## 4. Später, nicht in Version 1

**Dazugekommen ist inzwischen:**

- **Anmeldung** mit Konto und E-Mail (seit 8. Dezember 2026, Supabase Auth — die Anmeldung ist freiwillig; ohne Konto lernt man als Gast).
- **KI-Bewertung** der Antworten (seit 9. Dezember 2026, über Ollama Cloud — der Abruf läuft nur über einen kleinen Server-Teil, der API-Schlüssel kommt nie in die App im Browser).
- **Weitere Themen** nach Prüfungsteil 1: „Finanzierung und Investition" (seit 16. Dezember 2026) und „Material, Produktion und Absatz" (seit 17. Dezember 2026).

**Weiterhin offen:**

- Weitere Aufgaben je Thema.
- Multiple-Choice-Fragen zum Allgemeinwissen.
- Automatik-Ideen: eingeschätzt in Abschnitt 9 „Automatisch" — nichts gebaut.

## 5. Bewusst nicht — nichts festgelegt

Version 1 trifft keine Aussage über: konkrete KI-Kosten und Datenschutz im Detail, technische Umsetzung (Datenbank, Hosting), Anzahl und Reihenfolge der Aufgaben nach Version 1, Design-Feinheiten (Farben, Layout). Das bleibt offen, bis es gebraucht wird.

## 6. Bildschirme

- **Themenwahl** (Start): Dropdown mit den Themen der Version 1 (fünf Themen). Von hier in die drei Reiter.
- **Nachlesen**: Erklärung des Themas in ganzen Sätzen, Abkürzungen ausgeschrieben.
- **Formeln**: Formeln in eigener Darstellung, mit Fundstelle (Kapitel, Seitenzahl) zum Nachblättern in der Formelsammlung.
- **Bearbeiten**: Aufgabe mit Anlagen, Stoppuhr, große Antwortfelder, Taschenrechner-Button. Button „Auswerten", danach Ampel + Punkte pro Teilaufgabe, Musterlösung und aufklappbarer Lösungsweg darunter.

## 7. Daten (nur erfundene Beispieldaten)

Jedes Thema hat denselben Aufbau: Erklärtext, Formelliste mit Fundstelle, dann eine Aufgabe mit Anlagetabelle, Teilaufgaben a) bis d), Bearbeitungszeit und Musterlösung. Antworten und Punkte werden pro Thema getrennt gespeichert — seit dem 7. Dezember 2026 bei Supabase (siehe DATEN.md), ohne Anmeldung im Browser.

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

**Thema 4 — Finanzierung und Investition (seit 16. Dezember 2026).**
- **Aufgabe:** Ausgangssituation „Südpack Verpackungswerke GmbH, geplante Anschaffung der Abpackmaschine „Paketa 5"". Teilaufgaben: a) Barwert der Zahlung in Jahr 1 (4 Punkte), b) Kapitalwert der Investition (8 Punkte), c) Kapitalwert bei 0 % Zins, mit Erklärung (4 Punkte), d) Interpretationsfrage: Was passiert mit dem Kapitalwert, wenn der Zins steigt? (4 Punkte). Bearbeitungszeit 25 Minuten, 20 Punkte.
- **Ergebnisse:** a) 8.000,00 €; b) +1.200,00 € (die Investition lohnt sich); c) +5.250,00 € (bei 0 % sind die Barwerte die Zahlungen selbst); d) Bewertung über Schlüsselwörter.
- **Anlage:** Anfangs-Auszahlung 10.000,00 € (heute), Rückfluss Jahr 1 9.000,00 €, Rückfluss Jahr 2 6.250,00 €, Kalkulationszins 25 %. Fundstelle: Kapitel 3 (Investition und Finanzierung).

**Thema 5 — Material, Produktion und Absatz (seit 17. Dezember 2026).**
- **Aufgabe:** Ausgangssituation „Schnellbaustein GmbH, optimale Bestellmenge für Montage-Päckchen". Teilaufgaben: a) die vier Anlage-Angaben übertragen (4 Punkte), b) optimale Bestellmenge und Bestellungen je Jahr (8 Punkte), c) Bestellmenge und Bestellungen bei 12,5 % Lagerhaltungssatz (4 Punkte), d) Interpretationsfrage: Warum ist einmal im Jahr alles auf einmal bestellen falsch? (4 Punkte). Bearbeitungszeit 25 Minuten, 20 Punkte.
- **Ergebnisse:** b) 300 Päckchen, 6 Bestellungen; c) 268,3 Päckchen, 6,7 Bestellungen; d) Bewertung über Schlüsselwörter.
- **Anlage:** Bestellkosten je Bestellung 50,00 €, Jahresbedarf 1.800 Päckchen, Stückpreis 20,00 €, Lagerhaltungssatz 10 %. Fundstelle: Kapitel 2 (Materialwirtschaft und Beschaffung).

- **Ergebnisse des Nutzers:** Antwort pro Teilaufgabe, Ampel und Punkte, gespeicherte Zeit.

## 8. Fertig ist Version 1, wenn:

1. Am Handy und am Computer öffnet die App mit der Themawahl (Zuschlagskalkulation · Deckungsbeitrag · Break-even · Finanzierung und Investition · Material, Produktion und Absatz) und ohne Login.
2. Im Reiter „Nachlesen" steht die Erklärung in ganzen Sätzen; im Reiter „Formeln" sieht man die Formeln der Zuschlagskalkulation mit Fundstelle.
3. Im Reiter „Bearbeiten" startet die Stoppuhr, man tippt die Antworten in große Felder und rechnet mit dem eingebauten Taschenrechner nach.
4. Nach Klick auf „Auswerten" erscheint pro Teilaufgabe Ampel und Punkte, darunter Musterlösung und aufklappbarer Lösungsweg mit Fundstelle und Begründung „Was mache ich — und warum?".
5. Schließt man die App und öffnet sie wieder, sind Antworten und Ergebnisse noch da — und jeder Schritt des Lösungswegs beantwortet die Frage: Was mache ich, und warum?

## 9. Automatisch (nur Einschätzung, nichts gebaut)

Drei Ideen, was die App von selbst tun soll — jede mit Auslöser, Baustoff und Schwierigkeit. Ideen, die einen neuen Dienst bräuchten (zum Beispiel Mails oder Nachrichten an Nutzer), bekommen „später".

| # | Idee | Auslöser | Womit man sie baut | Schwierigkeit |
|---|---|---|---|---|
| 1 | **Stoppuhr startet von selbst** — beim ersten Zeichen in ein Antwortfeld im Reiter „Bearbeiten" läuft die Uhr an. Viele vergessen unter Zeitdruck, vorher auf „▶ Start" zu drücken. | Ereignis in der App selbst (Tastendruck im Antwortfeld) | Ganz normal im Code der App (`index.html`): das erste Tippen in ein Antwortfeld ruft dieselbe Start-Funktion auf wie der Knopf „▶ Start". Kein Datenbank-Anteil. | **leicht** |
| 2 | **Lösungswege gehen von selbst auf** — nach „✅ Antworten bewerten" klappt die App für jeden Teil mit 0 Punkten den Lösungsweg auf. Man sucht nicht erst bei jedem roten Teil einzeln. | Ereignis in der App selbst (Klick auf „Bewerten") | Ebenfalls normal im Code der App (`index.html`): nach dem Bewerten öffnet die App die Lösungsweg-Kästen aller 0-Punkte-Teile. Kein Datenbank-Anteil. | **leicht** |
| 3 | **Begrüßung mit dem eigenen Stand beim Wiederkommen** — die App zeigt beim Anmelden kurz: „Willkommen zurück — bei Break-even bist du bei Teil c), dort fehlen noch Punkte." | Ereignis in der Datenbank (beim Anmelden den gespeicherten Stand lesen) | Nach dem Anmelden liest die App die gespeicherten Übungsstände (die sind schon da) und baut daraus den Satz. Geht mit **Supabase** allein — ein Datenbank-Trigger wäre nur nötig, wenn die App den Stand **neu** berechnen müsste (hat sie nicht: Antworten und Punkte liegen schon gespeichert). Kein neuer Dienst. | **mittel** (weil der Satz aus den vielen gespeicherten Daten gut gebaut sein will) |

**Keine der drei Ideen braucht einen neuen Dienst** — also keine „später"-Idee, kein Supabase Cron, keine GitHub Actions nötig (GitHub Actions läuft hier schon für die Tests, passt aber zu keiner der drei Ideen, weil alle drei beim Benutzen der App passieren, nicht beim Hochladen).
