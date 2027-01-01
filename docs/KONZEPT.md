# TrashCan Drums – Konzept (Stand 01.01.2027, Prototyp 2.11.3)

**Was:** Drum-Sampler für Studios und Produzent*innen. Erwachsen, industriell, dunkel; nicht verspielt, kein Comic. Klänge später aus Original-Samples der HotSpot-Schrottinstrumente. Eigene Samples hineinziehen ist **nicht** geplant.

**Gerät:** zuerst iPad. Der Sequencer passt im Querformat komplett auf den ersten Bildschirm. Alles kompakt halten.

## Aufbau
1. **Ladebildschirm:** HotSpot-Logo als graue Gravur auf Riffelblech, füllt sich mit dem Ladefortschritt von links nach rechts gelb.
2. **Banner:** Fotocollage in Graustufen, nur Gelb bleibt farbig. Titel schräg aufgesprüht, unten rechts „powered by“ und HotSpot-Aufkleber.
3. **Transport:** Play als große gelbe Signalleuchte (glimmt aus, springt flackernd an, pulsiert im Tempo; Dreieck und Quadrat sind ins Glas eingegossen), Tempo, Master, Muster-Anzeige wie an der Supermarktkasse, Würfeln, Leeren. Rechts das Stoppschild mit Bauhelm (Schirm nach vorn): stoppt den Beat mit Metall-Gong, ein HotSpot-Insider-Gag.
4. **Step Sequencer:** Pattern A–D (Wechsel am Taktende). 11 Spuren: Bassfass, Alukiste, Leiter, Wand, Tonne High, Tonne Low, Röhren, Eimer, Splash, Chimes, Besen. Antippen schaltet durch die vier Varianten und wieder aus, Halten (0,6 s) löscht den Schlag sofort, waagrecht wischen füllt ein Instrument, senkrecht wird nichts gesetzt. Zweifarbiges Display, darunter Raster, Swing, Humanize, Swag immer in einer Zeile. Effekt-Bank nur auf dieser Seite.
5. **Arrangement:** 4, 8, 12 oder 16 Takte per Schnellwahl, dazu vorn und hinten taktweise mit + und − erweiterbar, 1 bis 64 Takte. Der Rahmen bleibt fest, die Takte werden schmaler: Das ganze Arrangement ist immer auf einen Blick zu sehen. Pro Takt ein Pattern. Master-Kette (Filter, Sweep, Zerre, Echo, Halle) pro Takt schaltbar. Sweep ist eine Filterfahrt über genau einen Takt: High→Low macht von 10 kHz ganz auf, Low→High dreht zu. Export Audio.
6. **Demo-Uhr** ganz unten, ragt in den Block darüber.

## Klang und Bedienung
- **Schritt antippen:** A laut → A leise → B laut → B leise → aus. A gelb, B türkis, leise nur umrandet.
- **Feste Töne:** Jede Stufe klingt bei jedem Schlag gleich, nichts wechselt zufällig oder nach Position. Leiter, Wand, Röhren und Chimes haben auf den vier Stufen vier verschiedene Töne, bei den anderen ist „leise“ eine Ghost Note: derselbe Klang, deutlich leiser und kürzer. So hat jedes Instrument vier Optionen. Umstimmen über den Regler Tonhöhe.
- **Vorhören:** Jeder Klick auf den Instrumentennamen spielt die nächste der vier Varianten. Nach 5 Sekunden Pause geht es wieder bei der ersten los.
- **Regler je Variante:** Tonhöhe, Ausklang, Zerre, Rost, Pan und Pegel gelten für die gewählte Variante. „Auf alle 4“ überträgt sie. Der Pegel vorn in der Spur gilt für alle vier.
- **Presets:** zuerst „Schrottplatz-Swag“, der Start-Beat: Wer die App öffnet, drückt nur auf Play. Calypso-Gefühl, alles Tiefe auf Viertel, Knall auf 1a, 2+, 3a und 4+, Besenstock auf jedes Und, ohne Chimes und Swoosh. Danach ein Platz je HotSpot-Mitglied, alphabetisch. Die sind leer, bis jeder seinen Spezialgroove gebaut hat. Ein Preset bringt Pattern, Tempo, Feel, Klang und Effekte mit.
- **Groove sichern:** auf dem Gerät speichern oder als Link verschicken. Wer den Link öffnet, hat den Groove sofort geladen. „Letzten Stand zurückholen“ rettet Gebautes nach Neuladen, Preset-Wechsel oder Schrottpresse.
- **B-Sounds:** Bassfass Rand, Alukiste Kante, Leiter offen, Wand Deckel, Tonne High Rand, Tonne Low gedämpft, Röhren tief, Eimer Seite, Splash gestoppt, Chimes abwärts. Besen: A laut langes Fegen (Swoosh), A leise kurzes „Sch“ auf den Punkt, B laut kräftiger Klopfer mit dem Stockende, B leise derselbe als Ghost Note.
- **Raster:** 1/8, 1/8T, 1/16 und 1/16T. Ein Rasterwechsel verliert keine Noten, das Raster ist nur die Ansicht. Beim Wechsel läuft der Beat an derselben Stelle im Takt weiter.
- **Swing:** 0 bis 100 %, nur bei 1/8 und 1/16. 0 % ist gerade, 67 % fühlt sich triolisch an, 100 % punktiert. Der Swing richtet sich immer nach dem gewählten Raster, eine eigene Auswahl gibt es nicht. Bei 1/8T und 1/16T ist das Rad ausgegraut und gesperrt, ohne Hinweistext.
- **Humanize und Swag klar trennen:** Humanize macht aus einem Trommler eine Gruppe, wie HotSpot selbst oder eine Samba-Truppe: Die Instrumente laufen leicht auseinander und jeder Schlag bekommt Mitspieler, es wird größer und bewegter. Bassfass ist der Anker, die 1 bleibt immer exakt. Bis 30 % lebendig, bis 70 % Gruppe, bis 90 % große Truppe, ganz oben stolpern alle (für Fills). Feste Funktion: Dieselbe Stellung klingt immer gleich. Idee für später: Humanize pro Takt als Spur im Arrangement. Swag ist ein bewusst eingesetztes Element: einzelne Spuren auswählen, Richtung geben, hindrehen. Kein Chaos-Werkzeug. Spielerischer Ansatz, aber am Ende sehr fein einstellbar. Swag wird noch einmal überarbeitet.
- **Swag-Rad:** kippt markierte Spuren nach hinten und Gegenspieler nach vorn, bis ±35 ms, links gedreht umgekehrt.
- **Effekte nicht lauter als das Original:** Die Zerre verzerrt, hebt aber den Masterpegel nicht an, der Ausgleich ist eingebaut. Zum Nachregeln gibt es Output, auch bei der Zerre im Arrangement.
- **Effekte,** alle mit Output von −24 bis +6 dB: Zerre (Distortion, Grunge, High Gain, Soft Clip), Schrott (Bits), Filter (Hoch- und Tiefpass gleichzeitig plus semiparametrische Mitte), Echo, Halle (Room als Standard, Hall, Spring), Presse (Kompressor oder Pump). Jedes Modul hat ein Detailfenster mit Oszilloskop-Display.
- **Live ist gleich Bounce:** Was live gebaut wird, muss im Bounce genauso ankommen, auch in Kleinigkeiten.
- **Export:** „Arrangement bouncen“ als MP3 (320 kbit/s) oder WAV, ausklingend oder als nahtloser Loop. Für Loops WAV nehmen.

## Schrottpresse (Demo, alle 10 Minuten)
Drei Signaltöne, rotes Licht, das Bild friert ein. Der ganze Bildschirm samt Hintergrund wird als Blech von Backen, Rammen und einer HotSpot-Platte zum Klotz gepresst, drumherum schwarzes Nichts. Beim ersten Pressengeräusch läuft der zuletzt offene Loop noch rund acht Sekunden kaputt mit (leise im Hintergrund, eher spürbar als hörbar, verzerrt, ausblendend). Der Helm landet auf dem Klotz. Alles ist weg, beim Neu-Öffnen wird der Klotz weggeschnippt. Bewusst langsam, nicht gehetzt. Später auch in der App Drumlabland.

## Look
- **Grund:** Riffelblech, 38° gedreht, steht im Betrieb fest. Nie Grau durchscheinen lassen.
- **Plugin:** fast schwarzes Fassblech, darauf Rostbleche in genieteten Stahlrahmen. Bauteile sind 3D-gerendert, Licht immer von oben links. Hinter den Effekten eine bestückte Platine mit Kabelsträngen.
- **Graffiti sehr dezent,** „nicht wie eine Teenie-Zeitschrift“. Einzelstücke dürfen über Kanten ragen, aber keine Funktion verdecken.
- **Schriften:** Caveat Brush für Beschriftungen, auf Rost als heller Lackstift, VT323 (Kassendisplay) für Werte, Saira Stencil One für den Titel.
- **Farben:** Signalgelb #ffe600, Türkis als zweite Displayfarbe. HotSpot immer mit dem echten Logo.

## Weg zum Produkt
1. Web-App auf GitHub Pages zum Testen, installierbar auf iPad und iPhone. Manifest, App-Symbol (leuchtende Play-Lampe auf Rost) und Offline-Speicher sind fertig, veröffentlicht ist noch nichts.
2. JUCE 8: VST3, AU, Standalone. Web-Oberfläche über WebView, Klang neu in C++. GitHub Actions baut Mac- und Windows-Versionen (Vorlage z. B. Pamplejuce).
3. Später AAX (Avid-Entwicklerkonto, PACE-Signierung, iLok) und iOS/AUv3 (TestFlight, App Store). Für Mac ein Apple-Developer-Konto zum Signieren.
