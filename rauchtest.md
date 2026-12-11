# Rauchtest für den Prüfungstrainer

Der Rauchtest ist der schnelle Grund-Check: Er prüft die wichtigsten
Funktionen der App in fester Reihenfolge. Mach ihn nach jedem neuen
Hochladen („push“) auf der Live-Adresse, im Browser, am Computer —
danach kannst du ihn noch einmal in der Handy-Ansicht wiederholen.

**Live-Adresse:** https://pruefungstrainer-ihk.vercel.app/

So geht jeder Schritt: Klick die Schritte von oben nach unten ab.
Bedeutet „1“, dass ein Schritt läuft? Dann mach weiter. Bedeutet „0“,
dass er fällt? Schreib die Nummer auf und mach trotzdem mit den restlichen
Schritten weiter — so weißt du hinterher, wie viele Stellen fallen.
Ein Schritt, der fällt, ist kein Fehlermuster für immer: Nach einem
neuen Hochladen kann der Schritt plötzlich laufen. Dann sag mir einfach
die Nummer und was du gesehen hast — ich suche dann die Stelle im Code.
Wenn du einen Schritt nicht lösen kannst (zum Beispiel, weil du gerade
nicht angemeldet sein willst), lass ihn aus.

Der Rauchtest prüft nur das Wichtigste. Feinheiten wie Farben,
Schreibweisen oder Sonderfälle prüfe ich (die Assistentin) separat im Code.
Kurz: Läuft alles? Dann ist der Grundbetrieb sauber. Fällt etwas?
Dann schau zuerst, ob es genau nach einem „push“ passiert ist.

## Die Schritte

1. **Seite aufrufen** — [ ] *(1 = läuft / 0 = fällt)*
   Öffne https://pruefungstrainer-ihk.vercel.app/ im Browser.
   **Läuft =** Die App zeigt den blauen Kopfbanner, den Titel
   „Prüfungstrainer IHK“ und die drei Reiter Nachlesen, Formeln, Bearbeiten.
   **Fällt =** Weißer Bildschirm, Fehlermeldung oder keine Reiter.
2. **Aufgabe laden** — [ ]
   Reiter **Bearbeiten** öffnen.
   **Läuft =** Die Aufgabe „Zuschlagskalkulation“ erscheint mit
   Anlagentabelle, Stoppuhr und Taschenrechner.
   **Fällt =** Der Reiter bleibt leer oder zeigt eine Fehlermeldung.
3. **Felder befüllen und „Auswerten“ klicken** — [ ]
   Trage in mindestens ein Antwortfeld eine Zahl ein (zum Beispiel 600) und
   klicke auf „Auswerten“.
   **Läuft =** Eine Ampel (grün/gelb/rot), Punkte und die Musterlösung
   erscheinen, und der aufklappbare Lösungsweg lässt sich öffnen.
   **Fällt =** Der Knopf tut nichts, oder es kommt keine Bewertung.
4. **Notiz merken und Anzeige prüfen** — [ ]
   Trage eine kurze Test-Notiz ein („Test vom Rauchtest“) und klicke auf
   „✓ Notiz merken“.
   **Läuft =** Die Notiz erscheint in der Liste mit heutigem Datum, und
   eine kleine grüne Meldung bestätigt das Merken.
   **Fällt =** Die Notiz verschwindet im Nichts oder es kommt eine
   rote Fehlermeldung.
5. **Anmelden oder Konto prüfen (wenn du angemeldet bist)** — [ ]
   Melde dich im Anmelde-Bereich unter dem Kopfbanner an.
   **Läuft =** Nach der Anmeldung zeigt die Leiste deinen Anzeigenamen,
   und die Schreib-Knöpfe sind sichtbar.
   **Fällt =** Die Anmeldung bricht mit einer roten Meldung ab, oder die
   Leiste zeigt gar nichts an.
6. **Speichern testen (angemeldet)** — [ ]
   Nach der Anmeldung: Trage in ein Antwortfeld eine Zahl ein und klicke auf
   „Speichern“ (Übungsstand speichern).
   **Läuft =** Eine grüne Meldung bestätigt das Speichern. Du kannst in
   der Supabase-Website nachsehen, ob eine neue Zeile in der Tabelle
   `versuch` steht.
   **Fällt =** Eine rote Meldung oder keine Reaktion auf den Knopf.
7. **KI-Knopf „Mit KI prüfen“** — [ ]
   (Nur angemeldet. Wenn dein Kontingent leer ist, überspringe den Schritt.)
   Trage etwas in das große KI-Feld einer Karte ein und klicke auf
   „🤖 Mit KI prüfen“.
   **Läuft =** Die KI antwortet — oder sie sagt in einer freundlichen
   Meldung, dass sie gerade nicht erreichbar ist (das gilt auch als
   gelaufen, weil die App dann in sich sicher bleibt).
   **Fällt =** Die App hängt an der Stelle oder du siehst eine
   unbekannte Fehlermeldung statt der beiden erwarteten Antworten.
8. **Rückweg: Abmelden und Seite verlassen** — [ ]
   Klicke auf „Abmelden“ und dann lade die Seite neu.
   **Läuft =** Die Leiste zeigt wieder den Anmelde-Bereich, und die
   Felder sind leer (die Arbeit des Abmeldens wurde aufgeräumt).
   **Fällt =** Die Leiste zeigt weiter deinen Namen oder die Felder
   bleiben gefüllt.

## Notiz-Zettel für deine Ergebnisse

| Nr | Schritt | 1 oder 0 | Was habe ich gesehen? |
|---|---|---|---|
| 1 | Seite aufrufen |1  |  |
| 2 | Aufgabe laden | 1|  |
| 3 | Felder und „Auswerten“ |1  |  |
| 4 | Notiz merken |1  |  |
| 5 | Anmeldung | 1 |  |
| 6 | Speichern | 1 |  |
| 7 | KI-Knopf | 1 |  |
| 8 | Abmelden | 1 |  |
