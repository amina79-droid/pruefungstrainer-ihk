# Spec — Prüfungstrainer IHK (Version 1)

Dies ist die Arbeitsanweisung für den Bau von Version 1. Grundlage: `idee.md` (Steckbrief + Antworten) und `mindmap.html` (Überblick). Geschrieben in kurzen, klaren Sätzen.

## 1. Ziel

Ein Lernender bereitet sich auf die IHK-Prüfung „Geprüfte/r Technische/r Betriebswirt/-in" vor. Die App zeigt echte Prüfungsaufgaben im echten Format — und dazu den Lösungsweg Schritt für Schritt: welche Formel aus der Formelsammlung, an welcher Fundstelle, und warum jeder Schritt nötig ist.

**Wichtigste Regel:** Verständlichkeit geht vor allem anderen. Jeder Erklärungsschritt beantwortet: „Was mache ich — und warum?"

## 2. Nutzer

- Teilnehmende an IHK-Weiterbildungen (Start: Technische/r Betriebswirt/-in, Prüfungsteil 1)
- Lernen neben Beruf und Familie → kurze Lerneinheiten, Nutzung abends/auf dem Weg
- Mehrere Teilnehmende können die App unabhängig voneinander nutzen. Version 1 ohne Anmeldung: Der Lernfortschritt wird nur im eigenen Browser gespeichert.
- Spätere Erweiterung: Anmeldung, damit der Fortschritt geräteübergreifend gespeichert wird und ggf. Dozierende Ergebnisse einsehen können.

## 3. Funktionen Version 1 (Muss)

### 3.1 Navigation
- Leiste oben mit Dropdown zur Themenauswahl
- In Version 1 gibt es genau ein aktives Thema: **Zuschlagskalkulation** (Rechnungswesen)
- Andere Themen stehen sichtbar in der Liste, aber ausgegraut („erscheint später")

### 3.2 Drei Reiter pro Thema
Der Nutzer springt jederzeit zwischen den Reitern hin und her, ohne etwas zu verlieren.

**Reiter 1 — Nachlesen:**
- Erklärung des Themas in ganzen Sätzen, strukturiert in Abschnitte
- Alle Abkürzungen beim ersten Auftreten ausgeschrieben (z. B. „Materialgemeinkosten (MGK)")

**Reiter 2 — Formeln:**
- Alle Formeln des Themas, geschrieben wie in der IHK-Formelsammlung
- Jede Formel hat eine Fundstelle: Kapitel + Seitenzahl der Formelsammlung

**Reiter 3 — Bearbeiten:**
- Prüfungsaufgabe im echten Format: Ausgangssituation (Industrieunternehmen), Aufgabentext mit Teilaufgaben a)–d), Anlage als Tabelle
- Bearbeitungszeit angegeben (25 Minuten) und Stoppuhr mit Start/Stopp/Zurücksetzen
- Pro Teilaufgabe ein Eingabefeld (Zahlen oder eigener Text)
- Button „Antworten bewerten" → Bewertung aller Antworten mit Ampel + Punkten:
  - 🟢 Grün = richtig → volle Punkte
  - 🟡 Gelb = teilweise richtig → halbe Punkte
  - 🔴 Rot = falsch → 0 Punkte
- Gesamtpunktzahl mit kurzer Einschätzung (z. B. „Prüfungsreif" / „Solider Anfänger")
- Button „Musterlösung anzeigen" → vollständiges Kalkulationsschema als Tabelle
- Unter JEDER Teilaufgabe ein aufklappbarer Lösungsweg (für den Fall, dass man hängt):
  1. Was ist gesucht?
  2. Welche Formel (wie Formelsammlung, mit Fundstelle)?
  3. Warum dieser Schritt? (ganze Sätze)
  4. Alle Zwischenrechnungen einzeln ausgeschrieben

### 3.3 Bewertung ohne KI (V1)
- Zahlenergebnisse: Vergleich mit kleiner Toleranz (bei Geldbeträgen und Prozenten ±0,5 %); deutsche Zahlenformate werden erkannt (1.008.000,00 und 1008000 oder „960000" gelten als gleich)
- Textantworten: Prüfung über hinterlegte Schlüsselwörter; 3+ Treffer = grün, 1–2 = gelb, 0 = rot
- Bewertet wird der Sinn, nicht der Wortlaut — das ist bei Schlüsselwörtern eine Annäherung, mehr verspricht V1 nicht

## 4. Inhalte Version 1

| Inhalt | Vorgabe |
|---|---|
| Thema | Zuschlagskalkulation |
| Aufgabe | 1 Aufgabe im IHK-Stil (Teil 1, Rechnungswesen), 20 Punkte, 25 Minuten |
| Anlage | Tabelle mit allen Zahlen (Material, Löhne, GGK, Sonder-EK, Zuschlagssätze, Gewinn) |
| Formeln | ca. 8–10 Formeln mit Fundstelle |
| Musterlösung | Vollständiges Schema bis zum Angebotspreis je Stück |

## 5. Nicht in Version 1 (später)

- Weitere Themen: 1. Rechnungswesen (Deckungsbeitrag, Break-even) → 2. Finanzierung/Investition → 3. Material/Produktion/Absatz
- Mehr Aufgaben pro Thema
- KI-Bewertung des Sinns (Claude-API, über kleinen Server, Kosten unter 1 €/Monat)
- Multiple-Choice-Fragen zum Allgemeinwissen
- Hosted-Betrieb, Konten, Speichern von Ergebnissen

## 6. Technik

- Eine Web-App: HTML + CSS + kleines JavaScript, alles in einer Datei, lädt nichts aus dem Internet
- Läuft im Browser auf Handy und Computer, Layout passt sich an (mobil stapelt sich, desktop nebeneinander)
- Kein Server, keine Datenbank, keine Anmeldung, keine Cookies nötig

## 7. Erfolgskriterien (Wann ist V1 gelungen?)

1. Am Handy kann ich die Aufgabe bearbeiten und den Lösungsweg aufklappen, ohne zu scrollen, bis es unlesbar wird
2. Die Erklärungen versteht jemand ohne Vorkenntnis: Jeder Schritt sagt, was und warum
3. Die Formeln sehen aus wie in der Formelsammlung und haben eine Fundstelle
4. Nach Klick auf „bewerten" sehe ich Ampel, Punkte und — wenn falsch — den Hinweis auf den richtigen Weg
5. Der Lösungsweg rettet mich, wenn ich hänge: Ich kann danach selbst rechnen, nicht nur ablesen

## 8. Offene Punkte

1. ~~Seitenzahl der Zuschlagskalkulation~~ ✅ erledigt: Die Fundstelle ist in der App vermerkt; Verlag, Ausgabe und Seitenzahl werden bewusst nicht genannt
2. **KI-Bewertung**: späterer Schritt, braucht API-Key + Server-Teil (nie im Browser)
3. Rechtefrage: Bei Aufgaben, die aus echten Prüfungen stammen, klären, wie sie genutzt werden dürfen (in V1 ist die Aufgabe selbst geschrieben)
Aufklappbarer Taschenrechner einbauen