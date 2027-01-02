# TESTS.md — Testplan Prüfungstrainer IHK (Stand: 27. Dezember 2026)

So benutzt du diese Tabelle: Arbeite die Fälle der Reihe nach ab und trage in
den Spalten **Laptop** und **Handy** ein ✓ (läuft) oder ✗ (fällt) ein. Bei
einem ✗ schreibst du mir die Nummer und deine Beobachtung — dann schaue ich
mir den Fall an.

**Live-Adresse:** https://pruefungstrainer-ihk.vercel.app/
Falls der Browser eine alte Kopie zeigt, hänge `?frisch=20261227` an.

**Konten für die Tests:** Konto A und Konto B sind erfundene Testkonten,
die du selbst vor den Tests anlegst (Knopf „Konto anlegen" oben in der App).
E-Mail-Adressen und Passwörter stehen hier bewusst nicht.

**Offline testen:** Nur für die Offline-Fälle: Taste F12 drücken, Reiter
**Network** wählen, bei „Throttling" **Offline** einstellen. Danach dort
wieder auf **No throttling** zurückstellen.

---

## Die Testfälle

| Nr | Art | Wenn | Dann | Laptop | Handy |
|---|---|---|---|---|---|
| 1 | Glücksfall | Wenn ich mit Konto A angemeldet bin, im Dropdown **Break-even** wähle, im Reiter **Bearbeiten** bei Teil a) den richtigen Deckungsbeitrag (**600**) und die richtige Break-even-Menge (**200**) eingebe und auf „✅ Teil a) prüfen" klicke | dann wird Teil a) als richtig bewertet, die Ampel ist grün, und meine Punkte erscheinen | ✓ | ✓ |
| 2 | Grenzfall | Wenn ich bei Break-even Teil a) im Feld für den Deckungsbeitrag „600,00" mit Komma statt „600" eingebe und auf „✅ Teil a) prüfen" klicke | dann wird die Antwort genauso als richtig erkannt | ✓ | ✓ |
| 3 | Fehlerfall | Wenn ich im Reiter **Bearbeiten** (Thema frei) ohne Internet (F12 › Network › Offline) eine Notiz schreibe und auf „✓ Notiz merken" klicke | dann sagt die App „Keine Verbindung", und mein Text bleibt im Feld | ✓ | ✓ |
| 4 | Fremder | Wenn ich mit Konto B angemeldet bin und in der Notizliste eine Notiz von Konto A als erledigt markieren will | dann gibt es dafür keinen Knopf (kein „✓ erledigt" bei fremden Einträgen), und die Notiz von Konto A bleibt unverändert | ✓ | ✓ |
| 5 | Handy | Wenn ich die App auf dem Handy öffne und eine Aufgabe bearbeite | dann passt alles in die Breite, die Eingabefelder und Knöpfe sind mit dem Daumen gut zu treffen, und der Taschenrechner lässt sich bedienen | ✓ | ✓ |
| 6 | Glücksfall | Wenn ich mich mit Konto A anmelde (E-Mail und Passwort, dann „Anmelden") | dann zeigt die Anmelde-Leiste den Anzeigenamen von Konto A, und meine gespeicherten Antworten, Notizen und Haken erscheinen wieder | ✓ | ✓ |
| 7 | Grenzfall | Wenn ich mit Konto A angemeldet bin, „Abmelden" klicke und mich danach wieder mit Konto A anmelde | dann sind meine Antworten, Notizen und Haken danach noch alle da — nichts ist beim Abmelden verloren gegangen | ✓ | ✓ |
| 8 | Grenzfall | Wenn ich den KI-Knopf „🤖 Mit KI ausfüllen" (z. B. für die Notiz) benutze, mir die vorgeschlagenen Felder ansehe und dann **nicht** selbst speichere (kein „Notiz merken", kein „Teil prüfen"), sondern die Seite neu lade | dann ist nichts gespeichert — die Felder sind danach wieder leer oder stehen auf dem alten Stand | ✓ | ✓ |
| 9 | Fehlerfall | Wenn ich die KI absichtlich blockiere (F12 › Network › Offline) und dann auf „🤖 Mit KI prüfen" klicke | dann zeigt die App einen freundlichen Satz als Meldung (nichts Technisches, keine schlauen Daten), und meine Antwort bleibt im Feld. Danach: F12 wieder auf „No throttling" stellen | ✓ | ✓ |
| 10 | Fremder | Wenn ich die App **ohne Anmeldung** (Gast ohne Konto) öffne und eine Notiz schreiben will | dann sehe ich statt „✓ Notiz merken" nur einen Anmelde-Hinweis, es gibt keinen Schreib-Knopf, und nichts wird gespeichert | ✓ | ✓ |
| 11 | Fremder | Wenn ich mich mit Konto B anmelde und mir die Ergebnisse und Listen anschaue | dann sehe ich in „Deine Übungsstände" nur die Stände von Konto B — die Stände von Konto A erscheinen nicht; in der Notizlisten stehen fremde Einträge nur mit dem Namen der Besitzerin, nie mit einer E-Mail-Adresse | ✓ | ✓ |
| 12 | Handy | Wenn ich die App auf dem Handy öffne und am Thema **Deckungsbeitrag** alles durchklicke (Dropdown, die drei Reiter, Stoppuhr Start/Stopp, Taschenrechner einblenden, ein Antwortfeld tippen, „✅ Teil a) prüfen") | dann lassen sich alle Knöpfe und Felder gut mit dem Finger bedienen, und nichts ragt über den Bildschirmrand hinaus | ✓ | ✓ |
| 21 | Sichtbar (seit 14.12.2026): Wenn ich mit Konto A angemeldet bei einem Teil „🤖 KI fragen" klicke, die Rückmeldung lese, die App schließe und wieder öffne (oder das Thema weg und zurück wechsle) | dann steht die KI-Rückmeldung noch im Kasten, mit „📋 Antwort kopieren"; Fehler-Meldungen (Fall 9) und „Die KI denkt …" werden dagegen nicht gemerkt; nach „Alles zurücksetzen" ist auch die KI-Rückmeldung weg | ✓ | |

---

## Automatische Grenzfälle und spätere Sichtfälle (seit 14.12.2026)

Die Fälle **13 bis 18** laufen automatisch mit `node --test` (Datei
tests/logik.test.js, 136 Tests) — sie brauchen keinen Browser und keine
Datenbank, deshalb stehen bei ihnen Striche statt Laptop/Handy-Haken.
Stand 18.12.2026: alle 136 Tests grün.

Die Fälle **19 bis 26** sind Sichtfälle wie oben — sie stehen hier, weil
sie zu denselben Tagen dazugekommen sind (auf Laptop geprüft; Handy-Haken
stehen teils noch offen).

| Nr | Art | Wenn | Dann | Laptop | Handy |
|----|-----|------|------|--------|-------|
| 13 | Umlaute und Emojis: Notiz nur „😀", Schlüsselwort „mänge" gegen Text „MÄNGE", Rechenweg „1+2ä" im Taschenrechner | Das Emoji gilt als echte Notiz; das Umlaut-Schlüsselwort wird auch in Großbuchstaben gefunden; „ä" wirft „unbekanntes Zeichen" | — | — |
| 14 | Genau 1 Zeichen und genau höchste Länge: Notiz „a", Notiz mit 300 Zeichen, Zahl „5" | Ein einziges Zeichen reicht als Notiz; 300 Zeichen kommen komplett durch (nichts wird abgeschnitten); „5" wird als 5 gelesen | — | — |
| 15 | Leerzeichen vorne und hinten: „  50  ", „ 1.234,50 € ", Notiz mit Zeilenumbruch und Tab an den Rändern, „  Kosten senken  " | Die Zahlen werden richtig gelesen (50 und 1234,5); die Notiz wird an den Rändern gesäubert; das Schlüsselwort wird trotzdem gefunden | — | — |
| 16 | Datum am Monatsende und unmögliches Datum: 29.02.2028 (Schaltjahr) und 31.04.2026 (gibt es nicht) | Der 29.02.2028 wird angezeigt; vom 31.04.2026 kommt leerer Text — bis zum 13.12.2026 drehte die App ihn still zum 01.05. (echter Fehler in logik.js, jetzt repariert) | — | — |
| 17 | Leere Schlüsselwort-Liste bei der Textbewertung | Ergebnis „nein", keine Treffer, kein Absturz | — | — |
| 18 | Freundliche Fehler-Sätze (seit 14.12.2026, Funktion `fehlerText` in logik.js): erfundene Fehler — kein Netz („Failed to fetch"), Timeout (AbortError), pausierte Datenbank, Hausregel-Code 42501, ungültige Eingabe (22P02/23514), unbekannter Fehler, Fehler mit Schlüssel im Text | Je Fall ein kurzer Satz in einfacher Sprache („Keine Verbindung…", „Das darfst du nicht…", …); Schlüssel und technische Details stehen nie im Satz; App zeigt den Satz am Hinweis-Ort und das Eingetippte bleibt im Feld | — | — |
| 19 | Sichtbar (seit 14.12.2026): Wenn ich mit Konto A mehrere Notizen an verschiedenen Tagen merke und die Liste ansehe (auch nachdem ich zwischendurch eine neue gemerkt habe) | dann steht die neueste Notiz oben und die ältesten darunter — die Liste ist nach Datum sortiert, neueste zuerst; bei gleicher Minute zählt der spätere Eintrag als neuerer | ✓ | |
| 20 | Sichtbar (seit 14.12.2026): Wenn ich mit Konto A angemeldet bin, den Umschalter „Nur meine" drücke und Konto B vorher eigene Notizen und Übungsstände gemerkt hat | dann zeigt die Notizliste nur noch Einträge von Konto A (mit „von dir") und die Liste „Deine Übungsstände" nur die Stände von Konto A — nichts von Konto B; beim Umschalten auf „Alle" erscheinen fremde Einträge wieder, mit dem Anzeigenamen der Besitzerin, nie mit einer E-Mail-Adresse | ✓ | |
| 22 | Sichtbar (seit 16.12.2026, Tag 10): Wenn ich im neuen Thema **Finanzierung und Investition** bei der Barwert-Aufgabe (Teil a) ins Feld **10.000 €** (Zahlung in 1 Jahr), den Zins **25** und die Laufzeit **1** eintippe und „✅ Teil a) prüfen" klicke | dann wird die Antwort als richtig bewertet (Barwert 8.000), die Ampel ist grün, und die Punkte erscheinen | ✓ | ✓ |
| 23 | Sichtbar (seit 16.12.2026, Tag 10): Wenn ich im neuen Thema **Finanzierung und Investition** bei der Kapitalwert-Aufgabe (Teil b) die Anfangs-Auszahlung **10.000 €**, die Rückflüsse **9.000 €** (Jahr 1) und **6.250 €** (Jahr 2) sowie den Zins **25** eintippe und „✅ Teil b) prüfen" klicke | dann wird die Antwort als richtig bewertet (Kapitalwert +1.200 — die Investition lohnt sich), die Ampel ist grün, und die Punkte erscheinen | ✓ | ✓ |
| 24 | Sichtbar (seit 17.12.2026, Tag 10): Wenn ich im neuen Thema **Material, Produktion und Absatz** im Reiter **Bearbeiten** bei Teil a) die vier Anlage-Angaben eintrage (Bestellkosten **50**, Jahresbedarf **1.800**, Stückpreis **20**, Lagerhaltungssatz **10**) und „✅ Teil a) prüfen" klicke | dann werden die vier Angaben als richtig bewertet, die Ampel ist grün, und die Punkte erscheinen | ✓ | ✓ |
| 25 | Sichtbar (seit 17.12.2026, Tag 10): Wenn ich im Thema **Material, Produktion und Absatz** bei Teil b) ins Feld Bestellmenge **300** und Bestellungen je Jahr **6** eintippe und „✅ Teil b) prüfen" klicke | dann wird die Antwort als richtig bewertet (Wurzel aus 90.000 = 300 Päckchen, 1.800 / 300 = 6 Bestellungen), die Ampel ist grün, und die Punkte erscheinen — auch Teil c) klappt (268,3 und 6,7 bei 12,5 %) | ✓ | ✓ |
| 26 | Sichtbar (seit 17.12.2026, Tag 10): Wenn ich im **neuen** Thema (Finanzierung und Investition oder Material, Produktion und Absatz) angemeldet bei einem Teil „🤖 KI fragen" klicke, die Rückmeldung lese, die App schließe und wieder öffne (oder das Thema weg und zurück wechsle) | dann steht die KI-Rückmeldung auch dort noch im Kasten, mit „📋 Antwort kopieren" — dieselbe Regel wie in Fall 21; Fehler-Meldungen und „Die KI denkt …" werden nicht gemerkt, und nach „Alles zurücksetzen" ist sie weg | ✓ | ✓ |
| 27 | Sichtbar (seit 18.12.2026, Idee „Begrüßung mit dem eigenen Stand"): Wenn ich mich mit Konto A anmelde, ich seit dem letzten Mal am Thema Break-even weitergearbeitet habe, dort Teil a) und b) richtig sind und Teil c) noch 0 Punkte hat | dann zeigt die App gleich nach dem Anmelden den Satz „Willkommen zurück — bei Break-even bist du bei Teil c), dort fehlen noch Punkte."; der Satz verschwindet beim Weitklicken von selbst, erscheint bei einem frischen Konto ohne gespeicherte Stände nie und nennt nie eine E-Mail-Adresse — geprüft auch nach Ab- und Wieder-Anmelden (Konto A → B → A) | ✓ | ✓ |
| 28 | Sichtbar (seit 20.12.2026, „Foto wählen", nur Browser): Wenn ich im Thema **Zuschlagskalkulation** im Reiter **Bearbeiten** auf „📷 Foto wählen" klicke und ein JPG (unter 15 MB) wähle | dann erscheint das Foto als verkleinerte Vorschau (längste Seite höchstens 1024 Pixel), darunter die Größe in KB und die Pixelmaße, und der Knopf „🗑 Foto wegwerfen" erscheint — es wurde nichts gespeichert und nichts verschickt; der Wegwerf-Knopf leert Vorschau und Zeile wieder | | |
| 29 | Sichtbar (seit 20.12.2026): Wenn ich bei „📷 Foto wählen" eine Datei wähle, **kein Bild** ist oder **über 15 MB** hat | dann steht ein freundlicher Satz in der Meldung-Box (rot), Vorschau und Größen-Zeile bleiben leer — und nichts weiter passiert; kann der Browser das Bild nicht öffnen (HEIC am PC), steht: „Dieses Foto kann dein Browser nicht öffnen. Nimm ein JPG oder wähl es am Handy aus." | | |
| 30 | Sichtbar (seit 20.12.2026): Wenn ich ein Foto gewählt habe, die App neu lade oder „↺ Alles zurücksetzen" drücke (oder mich ab- und wieder anmelde) | dann ist der Foto-Bereich wieder leer (Vorschau, Größe, Wegwerf-Knopf, Meldung) — das Foto lebte nur im Arbeitsspeicher und ist weg; es gab zu keinem Zeitpunkt eine Anfrage ins Netz | | |
| 31 | Sichtbar (seit 20.12.2026, „Foto auswerten"; 27.12.2026 geändert): Wenn ich mit Konto A angemeldet ein Foto meiner handschriftlichen Lösung gewählt habe und auf „🤖 Foto auswerten" klicke | dann steht „Die KI schaut sich dein Foto an …", der Knopf ist dabei gesperrt, und danach erscheint **„Von der KI ausgefüllt. Bitte prüfen."** und die vier Felder des Formulars für einen neuen Eintrag sind gefüllt (Was die KI liest / Welcher Rechenweg steckt darin / Wo stimmt etwas nicht / Wie es richtig geht — nicht lesbares bleibt leer); nichts ist klickbar oder ausführbar; ohne gewähltes Foto steht „Wähle zuerst ein Foto aus." | | |
| 32 | Sichtbar (seit 20.12.2026): Wenn ich **abgemeldet** (Gast) die Foto-Karte öffne | dann sehe ich den Knopf „🤖 Foto auswerten", den Hinweis-Text zur Auswertung und das Formular für einen neuen Eintrag gar nicht — nur „📷 Foto wählen", Vorschau und Wegwerf-Knopf (Fall 28–30 gelten weiter); klicke ich den Knopf doch (z. B. über die Konsole), kommt der Anmelde-Hinweis |✓ | ✓|
| 33 | Sichtbar (seit 27.12.2026, „Foto auswerten → neuer Eintrag"): Wenn ich mit Konto A angemeldet die vier Felder vom Foto ausfüllen ließ, sie durchschaue und auf „✓ Notiz merken" klicke | dann erscheint „✓ Notiz gemerkt" und die vier Felder stehen als **ein** Eintrag in der gemerkten Notiz-Liste (jeder Wert in einer Zeile hinter seiner Beschriftung: Gelesen / Rechenweg / Fehler / Korrektur) — gespeichert wurde erst durch meinen Klick, nichts von selbst; das Foto selbst steht in keinem Eintrag und wurde nie hochgeladen | ✓| ✓|
| 34 | Sichtbar (seit 27.12.2026): Wenn ich die vier Felder vom Foto ausfüllen ließ und dann „🗑 Foto wegwerfen“ drücke (oder „↺ Alles zurücksetzen“, oder mich ab- und wieder anmelde) | dann sind die vier Felder wieder leer (was ich vorher mit „✓ Notiz merken“ gemerkt hatte, bleibt in der Liste stehen) |✓ |✓ |
| 35 | Sichtbar (seit 27.12.2026, Knopf „🔊 Vorlesen“): Wenn ich einen Eintrag in der Notizliste ansehe (auch als Gast), einen Eintrag in „Deine letzten Übungsstände“ und an einer KI-Antwort den Kopier-Knopf sehe | dann steht am Notiz-Eintrag neben dem Erledigt-Knopf ein Knopf „🔊 Vorlesen“ (kompakt), am Übungsstände-Eintrag ebenfalls „🔊 Vorlesen“ (liest Datum, Ergebnis und Dauer vor) und neben „📋 Antwort kopieren“ ebenfalls „🔊 Vorlesen“; ein Klick liest den Text mit deutscher Stimme vor, ein zweiter Klick hält an (Knopf zeigt „⏹ Anhalten“); der Knopf fehlt komplett, wenn der Browser keine Sprachausgabe kann; beim „↺ Alles zurücksetzen“ oder Abmelden hört das Vorlesen von selbst auf | ✓| ✓|
| 37 | Sichtbar (seit 27.12.2026, Vorlesen in der Aufgabe; 2. Runde): Wenn ich im Reiter „Bearbeiten“ die Karte „Aufgabentext — Teilaufgaben a) bis d)“ öffne und dort auf „🔊 Vorlesen“ klicke | dann steht der Knopf direkt unter der Überschrift der Karte und liest den kompletten Aufgabentext (alle Teile a)–d)) vor; ein zweiter Klick hält an; der Knopf steht bei allen fünf Themen | | |
| 36 | Sichtbar (seit 27.12.2026, Stoppuhr läuft nie von selbst): Wenn ich die App öffne (oder das Thema wechsle), bei der die Stoppuhr beim letzten Mal lief | dann steht die gespeicherte Zeit in der Uhr, aber sie läuft **nicht** von selbst weiter — der Knopf zeigt „▶ Start“; die Uhr startet erst, wenn ich selbst „▶ Start“ drücke **oder** das erste Zeichen in ein Antwortfeld tippe; nach „↺ Alles zurücksetzen“ gilt dasselbe noch einmal (Zeit 00:00, erst Start-Knopf oder erstes Tippen) | | |
| 38 | Sichtbar (seit 27.12.2026, Aufklapper am Ende der Bearbeiten-Seite): Wenn ich im Reiter „Bearbeiten“ eines Themas nach unten scrolle | dann stehen dort zwei zugeklappte Aufklapper: „▸ Gemerkte Notizen — suchen, ansehen, abhaken“ und „▸ Deine letzten Übungsstände“ (Aufgabentext und das Notiz-Feld mit „✓ Notiz merken“ bleiben offen); klicke ich einen Aufklapper an, öffnet er sich und zeigt alles wie gewohnt (Suche, Umschalter, Liste, Zusammenfassen bzw. Datum, Ergebnis, Dauer, Vorlesen) — bei allen fünf Themen | | |
| 39 | Sichtbar (seit 27.12.2026, Vorlesen-Wächter; 2. Runde): Wenn ich auf einen „🔊 Vorlesen“-Knopf klicke und der Browser spricht nicht (z. B. eingebettetes Fenster ohne Stimmen) | dann zeigt der Knopf kurz „⏹ Anhalten“ und kehrt dann von selbst über „🔇 Kein Ton“ zu „🔊 Vorlesen“ zurück (er bleibt nirgends stehen); beim Draufzeigen steht der Hinweis, dass Vorlesen im eingebetteten Fenster (Lernportal) oft nicht geht und man die App direkt im Browser öffnen kann; spricht der Browser normal, hört man den Text und ein zweiter Klick hält an | | |
| 40 | Sichtbar (seit 27.12.2026, Foto-Entwurf gesichert): Wenn ich mit Konto A angemeldet die vier Foto-Felder von der KI ausfüllen ließ (oder selbst etwas hineingeschrieben habe) und die App dann neu lade | dann stehen meine vier Feld-Inhalte nach dem Neuladen **wieder in den Feldern** — die Foto-Vorschau selbst bleibt trotzdem leer (das Foto lebt nur im Arbeitsspeicher); ich kann den Entwurf dann mit „✓ Notiz merken” gemerkt bekommen; tippe ich in einem Feld etwas um, gilt ab jetzt der neue Text; nach „🗑 Foto wegwerfen”, „↺ Alles zurücksetzen”, Abmelden oder dem Schließen des Browser-Reiters ist der Entwurf weg (die gemerkte Notiz in der Liste bleibt stehen) | | |
| 41 | Sichtbar (seit 28.12.2026, Vorlesen an jedem Feld): Wenn ich im Reiter „Bearbeiten” ein Antwort-Feld ansehe — auch ein Zahlen-Feld wie „Materialgemeinkosten-Zuschlagssatz in %” — | dann steht direkt unter dem Feld ein kompakter Knopf „🔊 Vorlesen”; ein Klick liest die Feld-Beschriftung und meinen eingetragenen Text vor (bei leerem Feld nur die Beschriftung); ein zweiter Klick hält an; der Knopf steht an **jedem** Feld aller fünf Themen (Zahlen wie Text, auch Notiz- und KI-Felder) — ich kann mir also jede einzelne Antwort laut vorlesen lassen | | |
| 42 | Sichtbar (seit 28.12.2026, Diktieren in den Zahlen-Feldern): Wenn ich am Handy ein Zahlen-Feld antippe — z. B. „Fertigungsgemeinkosten-Zuschlagssatz in %”, nachdem ich Teil a) schon richtig geprüft habe | dann kommt die **normale Tastatur mit Mikrofon-Knopf** (keine reine Zahlen-Tastatur mehr); ich kann den Satz diktieren und das Feld füllt sich — ebenso an allen anderen Zahlen-Feldern von Teil a) bis c) aller Themen; am PC funktioniert das Feld wie gehabt (Ziffern und Komma per Tastatur) | | |
| 43 | Sichtbar (seit 28.12.2026, Helfer-Karten unter der Aufgabe; seit 31.12.2026 ohne die Karte „Mit KI ausfüllen“): Wenn ich einen Themen-Reiter (z. B. „Zuschlagskalkulation“) aufklappe und von oben nach unten lese | dann kommt **zuerst** die Aufgabe: Ausgangssituation mit Anlage, dann Aufgabentext mit Teilaufgaben a) bis d), dann „✅ Antworten bewerten“ mit Musterlösung — **danach erst** die Helfer-Karten („Mit Foto üben (Probe)“ nur bei Zuschlagskalkulation), und zum Schluss „Meine Notiz zu dieser Aufgabe“; die große Karte „Mit KI ausfüllen“ **gibt es nicht mehr** (nur der kleine Ausfüll-Block innerhalb von „Meine Notiz“ bleibt) | | |
| 44 | Sichtbar (seit 31.12.2026, Foto-Auswertung mit Grund): Wenn die Antwort der KI ein Feld abschneidet | dann steht beim betreffenden Feld der Grund: „abgeschnitten“ rät, **„🤖 Foto auswerten“ erneut zu tippen**; „leer-erlaubt“ erklärt, dass die KI nichts zu korrigieren fand — bei einer richtigen Lösung schreibt die KI selbst „Alles richtig, nichts zu korrigieren.“ in das Feld | | |
| 49 | Sichtbar (seit 2.1.2027, Schalter „Antworten vorlesen“): Wenn ich oben im Banner den Schalter 🔇 antippe | dann wechselt er zu 🔊, die App sagt einmal „Vorlesen ist an“, und danach wird jede **neue** KI-Antwort (große Karte, Teilaufgaben, Zusammenfassung) sofort vorgelesen — Fehler-Meldungen und „Die KI denkt …“ nie; die Stellung bleibt nach dem Neuladen an | | |
| 50 | Grenzfall (Schalter aus): Wenn ich den Schalter 🔊 wieder antippe (kein „Vorlesen ist an“ zu hören), die App neu lade und eine KI-Antwort anfordere | dann steht der Schalter wieder auf 🔇 (Anfangs-Stellung), und die Antwort wird **nicht** von selbst vorgelesen — die 🔊-Knöpfe an den Boxen arbeiten wie gehabt | | |

---

## Welcher Fall prüft welche Hausregel

Die Hausregeln lauten: **Lesen** — alle. **Eintragen** — nur Angemeldete.
**Ändern** — nur der Besitzer. **Löschen** — nur der Besitzer.

- **Eintragen, nur Angemeldete:** Fall 10 (Gast sieht keinen Schreib-Knopf) und Fall 3 (Offline: keine neue Zeile, Text bleibt liegen).
- **Ändern/Löschen, nur der Besitzer:** Fall 4 (Konto B bekommt keinen erledigt-Knopf an einer fremden Notiz — die App bietet das Ändern fremder Daten von vornherein nicht an) und Fall 11 (Konto B sieht nur eigene Stände).
- **Lesen, alle:** Fall 4 und Fall 11 zeigen zugleich, dass fremde Notizen in der Liste sichtbar sind (mit Anzeigename, nie mit E-Mail-Adresse) — die App zeigt also auch, dass Lesen erlaubt, aber auf die eigenen Daten gefiltert ist.

## Was die App dabei eigentlich prüft

- Fall 1, 2, 6, 7: die Hauptfunktionen aus SPEC.md (Aufgabe lösen, Bewertung,
  Speichern über Anmeldung hinweg).
- Fall 3, 9: was passiert, wenn etwas schiefgeht — die App muss dann freundlich
  weiterlaufen und darf nichts verlieren.
- Fall 4, 10, 11: die Hausregeln — die App darf niemandem Knöpfe zeigen, für
  die er keine Erlaubnis hat.
- Fall 5, 8, 12: Grenzen des normalen Gebrauchs — Handy, KI-Vorschläge ohne
  Speichern.

Ein Fall ist bestanden (✓), wenn das „Dann" genau so eintritt. Alles andere
zählt als ✗ — auch wenn es „fast" passt.

---

## Bilder und Stimme (seit 31.12.2026)

| Nr | Wenn | Dann |
|---|---|---|
| 45 | Ich bin nicht angemeldet und rufe `/api/bild` direkt auf (z. B. mit curl oder F12 › Network) | die Antwort ist **401** — ohne gültigen Ausweis wird die KI nie gefragt |
| 46 | Ich wähle ein Foto vom Piraten-Zettel (Übungs-Beispiel) und tippe auf „🤖 Foto auswerten" | in den vier Feldern stehen nur Angaben vom Zettel (oder sie bleiben leer) — die Figur auf dem Foto wird nie beschrieben, nichts von allein gespeichert |
| 47 | Auf dem Foto ist eine Angabe unlesbar (z. B. verwischt oder im Schatten) | das passende Feld im Formular bleibt **leer** — die App rät nicht |
| 48 | Ich wähle eine Datei, die kein Bild ist (z. B. eine PDF) | es kommt ein freundlicher Satz, **nichts wird verschickt** — auch keine Anfrage an die KI |

**So prüfst du von Hand:**

- **Fall 45 (401 ohne Anmeldung):** In der App abmelden. Dann im Terminal:
  `curl -i -X POST https://pruefungstrainer-ihk.vercel.app/api/bild -H "Content-Type: application/json" -d '{}'`
  — es muss `"status": 401` (bzw. `HTTP/1.1 401`) kommen.
- **Fall 46 (Zettel statt Pirat):** Mit Konto A anmelden, im Reiter
  „Bearbeiten" ein Foto der handschriftlichen Lösung machen, „🤖 Foto
  auswerten" tippen. Nach dem Laden die vier Felder lesen: Sie gehören
  zur Aufgabe — Personen, Stimmung oder Umgebung vom Foto stehen nie drin.
- **Fall 47 (unlesbar bleibt leer):** Vor dem Auswerten eine Zeile auf dem
  Zettel mit dem Finger verdecken (oder ein Foto nehmen, auf dem Schatten
  über der einen Zeile liegt). Nach dem Auswerten: genau dieses Feld ist
  leer, die anderen bleiben gefüllt.
- **Fall 48 (kein Bild):** Im Datei-Dialog eine PDF (oder TXT) wählen und
  „Öffnen" tippen. Die App zeigt einen Satz in der Meldungs-Box — und im
  F12 › Network liegt **keine** Anfrage an `/api/bild`.

### Bildbeschreibung vorschlagen (seit 31.12.2026)

| Nr | Wenn | Dann |
|---|---|---|
| 60 | Ich bin angemeldet, habe ein Foto gewählt und tippe auf „🖼 Bildbeschreibung vorschlagen" | nach kurzer Zeit steht ein **sachlicher Satz** (höchstens 125 Zeichen, kein „Bild von …", keine Privatpersonen) im Feld „Bildbeschreibung (Alternativtext)", der Hinweis darunter erinnert ans Ändern — und der Satz steht auch als alt-Text am Vorschau-Bildchen |
| 61 | Ich ändere den Text im Feld von Hand | der alt-Text am Bildchen zieht **sofort** mit; leere ich das Feld, kehrt der alt-Text zu „Vorschau deines gewählten Fotos" zurück |
| 62 | Ich tippe auf „📋 Kopieren" | der **aktuelle** (von mir geänderte) Text liegt in der Zwischenablage — nicht der ursprüngliche Vorschlag |
| 63 | Ich tippe auf „🖼 Bildbeschreibung vorschlagen", ohne ein Foto gewählt zu haben | es kommt „Wähle zuerst ein Foto aus." — keine Anfrage an den Server |
| 64 | Ich bin nicht angemeldet und tippe auf „🖼 Bildbeschreibung vorschlagen" | es kommt „Zum Vorschlagen einer Bildbeschreibung melde dich oben an." — keine Anfrage an den Server |
| 65 | Ich drücke „🗑 Foto wegwerfen" (oder „↺ Alles zurücksetzen", oder ich melde mich ab) | der Bildbeschreibungs-Bereich verschwindet mit dem Foto: Feld leer, Bereich zu, alt-Text zurück auf Standard — nichts wurde irgendwo gespeichert |
| 66 | Ich rufe `/api/bild` mit `art: "quatsch"` auf (curl, mit gültigem Ausweis) | die Antwort ist **400** mit dem Satz „Diese Anfrage sagt nicht klar, was mit dem Foto geschehen soll …" |

**So prüfst du von Hand:**

- **Fall 60 (Vorschlag kommt):** Mit Konto A anmelden, Reiter
  „Bearbeiten", ein Foto der handschriftlichen Lösung wählen, dann
  „🖼 Bildbeschreibung vorschlagen" tippen. Den Satz im Feld lesen und
  mit der Maus über das Bildchen fahren (oder F12 → Elements →
  `alt`-Attribut prüfen).
- **Fall 61/62 (ändern und kopieren):** Einen Satz dranschreiben, mit der
  Maus über das Bildchen fahren (der neue Text muss im alt stehen), dann
  „📋 Kopieren" tippen und in einen Textblock einfügen — der geänderte
  Text muss kommen.
- **Fall 65 (Wegwerfen räumt mit ab):** Nach Fall 60 „🗑 Foto wegwerfen"
  tippen: Der Bereich ist weg, das Bildchen hat wieder den Standard-alt.
- **Fall 66 (400 bei falscher art):** Mit dem Ausweis aus dem Browser
  (F12 → Network → eine `/api/bild`-Anfrage → Request Headers):
  `curl -i -X POST https://pruefungstrainer-ihk.vercel.app/api/bild -H "Content-Type: application/json" -H "Authorization: Bearer AUSWEIS" -d '{"art":"quatsch"}'`
  — es muss `"status": 400` kommen.

---

## Sprechen statt tippen (seit 31.12.2026; Browser-Erkennung seit 31.12.2026)

Der Knopf nutzt jetzt die **eingebaute Erkennung des Browsers**
(SpeechRecognition, Deutsch). Es geht keine Aufnahme mehr an die App —
`/api/sprache` wird nicht mehr benutzt (Fall 55 bleibt als Sicherheits-
Prüfung des Server-Teils, der unangetastet liegt).

| Nr | Wenn | Dann |
|---|---|---|
| 49 | Ich bin angemeldet und tippe an Teilaufgabe a) auf „🎙 Aufnehmen" | der Browser fragt nach dem **Mikrofon**; erlaube ich, wechselt der Knopf zu „⏹ Stopp" und die Status-Zeile sagt „🎙 Ich höre zu …" |
| 50 | Ich spreche und schaue auf die Status-Zeile | meine Worte erscheinen **live** in der Status-Zeile („🎙 Ich höre zu: …") |
| 51 | Ich tippe während des Zuhörens erneut auf denselben Knopf | das Zuhören stoppt, der Knopf kehrt zu „🎙 Aufnehmen" zurück, die Status-Zeile sagt „✓ Erkannt …" und der Text steht im Feld |
| 52 | Ich lasse das Zuhören einfach laufen und warte | nach spätestens **30 Sekunden** stoppt die App von selbst (Auto-Stopp), als hätte ich gestoppt |
| 53 | Nach einem erfolgreichen Lauf schaue ich auf die Teilaufgabe | der erkannte Text steht **im ersten leeren Antwortfeld** des Teils, ist ganz normal änderbar — gespeichert oder geprüft hat die App nichts von selbst |
| 54 | Ich verweigere das Mikrofon (Browser-Frage: „Blockieren") | die Status-Zeile sagt „Kein Mikrofon erlaubt …", der Knopf kehrt zu „🎙 Aufnehmen" zurück — kein Absturz |
| 55 | Ich tippe während eines Laufs auf „🎙 Aufnehmen" an einem **anderen** Teil | es startet kein zweiter Lauf; die Status-Zeile sagt, dass schon eine Aufnahme läuft |
| 56 | Ich tippe bei allen Feldern eines Teils schon etwas hinein und nehme dann auf | es startet kein Lauf; die Status-Zeile sagt „Alle Felder dieses Teils sind schon gefüllt …" — kein Feld wird überschrieben |
| 57 | Ich nehme im **Firefox** auf | die Status-Zeile sagt, dass dieser Browser nicht zuhören kann (Firefox fehlt die Erkennung) — kein Absturz, Tastatur weiter nutzbar |
| 58 | Ich spreche nichts und stoppe (oder lasse den Auto-Stopp kommen) | die Status-Zeile sagt „Ich habe nichts verstanden …" — kein Feld ändert sich |
| 59 | Ich bin **nicht** angemeldet und rufe `/api/sprache` direkt auf (curl) | die Antwort ist **401** — der (nun unbenutzte) Server-Teil bleibt gesichert |

**So prüfst du von Hand:**

- **Fall 49/50/51 (Aufnehmen, live sehen, Stopp):** Mit Konto A in **Chrome
  oder Edge** (am besten am Laptop) anmelden, Reiter „Bearbeiten",
  Teilaufgabe a). Auf „🎙 Aufnehmen" tippen, Mikrofon erlauben, einen Satz
  sprechen (z. B. „Der Deckungsbeitrag ist 500 Euro") — die Worte erscheinen
  schon beim Sprechen in der Status-Zeile. Auf „⏹ Stopp" tippen — der Satz
  steht im Feld a1.
- **Fall 52 (Auto-Stopp):** Aufnehmen, Uhr stellen, nichts tun. Nach 30
  Sekunden stoppt die App von selbst; spricht man nichts, kommt die Meldung
  „Ich habe nichts verstanden …" (Fall 58).
- **Fall 53 (Text im Feld):** Vorher alle Felder bis auf b2 leeren, dann an
  Teil b) aufnehmen. Der Text landet in b2 — nicht in b1 (voll) und nicht
  irgendwo sonst.
- **Fall 54 (Mikrofon verweigern):** Aufnehmen und in der Browser-Frage
  „Blockieren" wählen. Meldung lesen, Knopf prüfen — er ist wieder
  klickbar.
- **Fall 55 (nur eine Aufnahme):** Aufnehmen bei a), dann bei b) tippen.
  Bei b) steht die Meldung, bei a) läuft es weiter.
- **Fall 56 (kein Überschreiben):** Erst alle Felder von Teil c) füllen,
  dann aufnehmen wollen. Es kommt die Meldung — es startet gar kein Lauf.
- **Fall 57 (Firefox):** In Firefox dieselbe Seite öffnen und aufnehmen
  wollen. Die Meldung „Dieser Browser kann nicht zuhören …" steht in der
  Status-Zeile; tippen im Feld geht normal weiter.
- **Fall 59 (401 ohne Anmeldung):** In der App abmelden. Dann im Terminal:
  `curl -i -X POST https://pruefungstrainer-ihk.vercel.app/api/sprache -H "Content-Type: application/json" -d '{}'`
  — es muss `"status": 401` (bzw. `HTTP/1.1 401`) kommen.
