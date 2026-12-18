# Idee.md — Prüfungstrainer IHK

## Steckbrief

**Arbeitstitel:** Prüfungstrainer bauen

**Problem:** Wer sich auf die IHK Prüfung vorbereitet, findet alte Prüfungsaufgaben und Lösungen — aber keine Lösungswege, die Schritt für Schritt erklären, welche Formel man aus der Formelsammlung nimmt und warum.

**Für wen:** Teilnehmende an IHK Weiterbildungen, zum Beispiel Technische Betriebswirte oder Technische Fachwirte. Sie lernen neben dem Beruf und neben der Familie — daher vor allem Nutzung auf dem Handy und am Computer.

**In einem Satz:** Die App stellt echte Prüfungsaufgaben und führt per Klick Schritt für Schritt durch den Lösungsweg — mit Formel, Fundstelle in der Formelsammlung und kurzer Erklärung: Was mache ich und warum?

## Antworten auf die fünf Verständnisfragen

### 1. Welcher Prüfungsteil? (Fokus und Reihenfolge)

Start: Prüfungsteil 1 „Wirtschaftliches Handeln und betrieblicher Leistungsprozess" der **Geprüften Technischen Betriebswirtin (IHK)** — nur Rechenaufgaben.

Reihenfolge zum Ausbau:

1. Rechnungswesen (Kosten- und Leistungsrechnung: Zuschlagskalkulation, Deckungsbeitrag, Break-even)
2. Finanzierung und Investition (statische und dynamische Investitionsrechnung)
3. Material-, Produktions- und Absatzwirtschaft (z. B. optimale Bestellmenge, Bedarfsermittlung)

Multiple-Choice-Fragen zum Allgemeinwissen kommen erst später als Erweiterung.

### 2. Nachlesen oder abfragen? (Aufbau der App)

Pro Thema kann man jederzeit zwischen drei Reitern wechseln:

**Navigation oben:** Leiste mit Dropdown zur Themenauswahl (z. B. Zuschlagskalkulation, Deckungsbeitrag, Break-even).

**Reiter 1: NACHLESEN**
- strukturierte Erklärung des Themas, verständlich, in ganzen Sätzen
- alle Abkürzungen ausgeschrieben

**Reiter 2: FORMELN**
- alle Formeln genau so, wie sie in der IHK-Formelsammlung stehen, mit Seitenzahl

**Reiter 3: BEARBEITEN**
- Aufgabe wie in der echten Prüfung: Ausgangssituation, Aufgabentext mit allen Teilaufgaben, Anlagen
- Bearbeitungszeit angegeben, dazu Stoppuhr mit Start und Stopp
- pro Teilaufgabe ein Eingabefeld für die eigene Antwort (Zahlen oder eigene Worte)
- Bewertung der Antwort mit Ampel (Grün = richtig, Gelb = teilweise richtig, Rot = falsch) und Punkten
- bewertet wird der Sinn, nicht der genaue Wortlaut
- danach Musterlösung
- unter jeder Aufgabe ein aufklappbarer Lösungsweg: was gesucht ist, welche Formel (wie in der Formelsammlung, mit Seitenzahl), warum dieser Schritt (ganze Sätze), alle Zwischenrechnungen einzeln ausgeschrieben

### 3. Welches Thema für Version 1?

**Zuschlagskalkulation** (Selbstkosten und Verkaufspreis). Die Aufgabe wird von mir im echten IHK-Prüfungsstil geschrieben (Technische Betriebswirtin, Teil 1, Rechnungswesen):

- Ausgangssituation in einem Industrieunternehmen
- mehrere Teilaufgaben: z. B. Selbstkosten, Angebotspreis, eine Interpretationsfrage
- Anlage mit allen Zahlen als Tabelle
- Bearbeitungszeit und Punkte wie in der echten Prüfung

### 4. Welche Formelsammlung?

- **Worum es geht:** die Formelsammlung, die in der Prüfung zugelassen ist
- **Fundstellen:** Kapitel im Buch — Verlag, Ausgabe und Seitenzahlen werden
  bewusst nicht genannt

### 5. Wie läuft die App — und wann ist sie „gelungen"?

**Betrieb:** einfache Web-App im Browser, bedienbar am Handy und am Computer.

**Maßstab für „gelungen":** Die Erklärungen müssen wirklich verständlich sein. Jeder Schritt beantwortet die Frage: **Was mache ich — und warum?** Erklärt Schritt für Schritt, in ganzen Sätzen. Verständlichkeit hat Vorrang vor jedem anderen Merkmal der App.

## Bewertung — Jetzt (Version 1) und später

**Version 1 (ohne KI, kostenlos, ohne API-Zugang):**
- Zahlenergebnisse: Vergleich mit kleiner Toleranz
- Textantworten: Prüfung über hinterlegte Schlüsselwörter
- Bewertung nach Sinn, nicht nach Wortlaut

**Spätere Erweiterung (KI-Bewertung):**
- Bewertung des Sinns über die Claude-API (API-Schlüssel aus der Anthropic Console)
- Wichtig: API-Schlüssel nie in der App im Browser — Abfrage läuft über einen kleinen Server-Teil
- Kosten: pro Nutzung, keine Grundgebühr; grobe Größenordnung 0,1–0,3 Cent pro Aufgabe mit kleinem Modell, etwa 1–3 Cent mit großem Modell — gefühlt unter 1 € pro Monat beim täglichen Üben
- Datenschutz: Antworten gehen dann an den Anbieter der KI (für privates Lernen üblich)

## Umfang Version 1

- ein Thema: Zuschlagskalkulation
- eine Aufgabe im echten Prüfungsstil
- drei Reiter: Nachlesen, Formeln, Bearbeiten
- einfache Bewertung ohne KI

Danach erweitern: weitere Themen (Reihenfolge siehe oben), mehr Aufgaben, später KI-Bewertung und Multiple-Choice-Fragen.

## Ideen-Sammlung: Was könnte von selbst passieren? (18. Dezember 2026)

Frage von heute: Was passiert bisher nur, wenn jemand klickt — könnte aber
auch von selbst geschehen? Drei Ideen (nur gesammelt, noch nichts gebaut;
alle drei brauchen keine neuen Daten und keine neuen Tabellen, denn die App
speichert Stoppuhr-Stand, Teil-Stände und Datum schon):

1. **Stoppuhr startet von selbst.** Sobald jemand im Reiter „Bearbeiten" das
   erste Zeichen in ein Antwortfeld tippt, läuft die Uhr an — denn viele
   vergessen unter Prüfungsdruck, vorher auf „▶ Start" zu drücken. Für alle,
   die wie in der Prüfung gegen die Zielzeit üben.
2. **Lösungswege gehen von selbst auf.** Nach dem Klick auf „✅ Antworten
   bewerten" klappt die App für jeden Teil mit 0 Punkten den Lösungsweg von
   selbst auf — dann muss man nicht bei jedem roten Teil erst einzeln suchen.
   Für die lernende Person genau dann, wenn sie gemerkt hat, wo es hakt.
3. **Begrüßung mit dem eigenen Stand beim Wiederkommen.** Wenn sich jemand
   mit Konto anmeldet, zeigt die App kurz: „Willkommen zurück — bei
   Break-even bist du bei Teil c), dort fehlen noch Punkte." Heute muss
   jeder erst selbst klicken und suchen, wo er aufgehört hat. Für
   angemeldete Personen, die über mehrere Tage in verschiedenen Themen üben.
