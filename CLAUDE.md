# TrashCan Drums – Übergabe an Claude Code

Drum-Maschine im Schrottplatz-Look, „powered by HotSpot“ (Band des Nutzers). Dies ist der Web-Prototyp, Stand 2.11.3 (01.01.2027). Ziel: VST3/AU/Standalone, später AAX und iOS. **Alles zu Aufbau, Look und Entscheidungen steht in `docs/KONZEPT.md`. Vor Änderungen lesen.**

Antworte dem Nutzer auf Deutsch, knapp und ohne Fachjargon. Schlagzeug ja, Entwicklung nein.

## Starten
```
python3 -m http.server 8000      # dann http://localhost:8000
npm install && npm test          # Rauchtest (Playwright, braucht Google Chrome)
```
Ein Doppelklick auf index.html reicht nicht: Die 3D-Presse braucht einen Webserver, weil sie Bilder in WebGL lädt.

Kein Build-Schritt: einfaches HTML, CSS und JavaScript. GitHub Pages kann den Ordner direkt ausliefern.

## Dateien
| Pfad | Inhalt |
|---|---|
| `index.html` | Gerüst, SVG-Filter und Logo-Symbole. Regeln mit `url(#…)` stehen absichtlich hier inline, in einer externen CSS-Datei greifen sie nicht überall |
| `css/style.css` | gesamte Gestaltung. **Historisch gewachsen:** Spätere Blöcke überschreiben frühere, oft mit `!important`. Aktuell gültig ist vor allem der Block ab „v2.0: plastische Oberfläche“ und ganz unten „v2.5“ |
| `css/fonts.css`, `assets/fonts/` | Schriften, mitgeliefert. Nichts wird von fremden Servern geladen, das soll so bleiben |
| `js/art.js` | Liste der gerenderten Bauteile, setzt sie als CSS-Variablen `--name` und als `TC_ART` |
| `js/app.js` | Klang, Sequencer, Effekte, Arrangement, Export, Ladebildschirm, Demo-Ablauf |
| `js/grooves.js` | Start-Beat und je ein Groove pro Bandmitglied als Codes, leer = noch nicht gebaut |
| `js/press3d.js` | 3D-Schrottpresse. `update(X,t)` ist eine reine Funktion der Zeit, der Zeitplan steht in `TL` |
| `js/crush-data.js` | vorab berechnete Blech-Simulation (erzeugt, nicht von Hand ändern) |
| `vendor/` | three.js + fflate (Auswahl in `three-entry.js`), MP3-Encoder |
| `manifest.webmanifest`, `sw.js` | installierbare App und Offline-Speicher. **Neue Dateien in `FILES` in `sw.js` eintragen.** Netz zuerst. **Bei jeder Veröffentlichung dieselbe Version in `package.json` und viermal als `?v=` in `index.html` setzen:** Daraus kommen die Anzeige unten (`VER`) und der Hinweis „Neue Version da“ (`verCheck()`) in schon offenen Seiten |
| `lizenzen.html`, `licenses/` | Lizenzhinweise, im Plugin unten rechts verlinkt |
| `assets/` | fertige Bilder und App-Symbole |
| `tools/` | Quellen: Blender-Renderings, Simulation in C, Banner, Texturen, Originalfotos |

## js/app.js in Kürze
- **Zustand** `S`: `pats[0..3]` (Pattern A–D, je 11 Spuren, im aktuellen Raster), `raw` (dieselben Pattern auf 48 Zeitpunkten je Takt, Grundlage für jeden Rasterwechsel), `pat` (aktives), `inst` (je Spur `vol`, `mute`, `solo` und `v[1..4]` = eigene Regler je Variante: pitch, decay, drive, rust, pan, vol), `res` (8, 12, 16 oder 24), `swing` (0..1), `human`, `swag`/`lean`, `fx`, `arr` (Arrangement mit `bars` 1–64, `cells`, `mfx` und `pre` = vorn weggenommene Takte), `view`.
- **Pattern ändern** nur über `setCell()` oder `setPat()`, sonst laufen `pats` und `raw` auseinander. Raster wechseln über `setRes()`/`toRes()`.
- **Schrittwerte:** 0 aus, 1 A laut, 2 A leise, 3 B laut, 4 B leise.
- **Stimmen:** `V[i]` (A) und `VB[i]` (B) sind synthetische Platzhalter. `hit(i,t,v,extra,w)` löst aus (`w` = Schrittwert 1 bis 4). **Leise Schritte:** Leiter, Wand, Röhren, Chimes haben eigene Töne (`TON`), Besen A leise einen eigenen Klang (`VL`), alle anderen sind Ghost Notes: erst hinter der Sättigung auf `GHOSTV` abgesenkt (davor würde sie den Unterschied wegdrücken), Länge mal `GHOSTD`. Jede Variante hat einen eigenen Kanal `chan(i,w)` (Sättigung → Pegel → Pan → Spur), der erst beim ersten Schlag entsteht. **Hier kommen später die Original-Samples hinein.** Jeder Schlag klingt gleich, das ist dem Nutzer wichtig: Zufall in Stimmen nur über `vr()` (feste Folge je Stimme), nie `Math.random()`. Eigene Töne je Stufe stehen in `TON` (Leiter, Wand, Röhren, Chimes). Rauschen und Hallfahne kommen ebenfalls aus festen Folgen (`festeFolge`).
- **Humanize = eine Gruppe von Trommlern** (Block „Humanize“ in `app.js`): `CREW` gibt jedem Instrument einen Spielertyp, `HAND` sind bis zu drei leisere Mitspieler je Schlag mit eigenem Kanal (`chan(i,w,k)`). Bassfass ist der Anker ohne Mitspieler. **Schritt 0 bleibt immer exakt, Mitspieler dort nur danach** (saubere 1 für den Loop). Kein Würfeln: Gleiche Stellung klingt immer gleich.
- **Live = Bounce ist Pflicht** (Producer-Werkzeug, Wunsch des Nutzers). Live läuft mit 44,1 kHz wie der Export, alles Zufällige im Klangweg kommt aus festen Folgen, beide nutzen `trig()` und `buildGraph()`. Nach jeder Änderung am Klang echte Live-Aufnahme gegen `exRender()` vergleichen: `tests/live-gegen-bounce.js` in einer Testkopie laden, die am Ende von `app.js` die inneren Werte als `window.__T` herausgibt (S, ac, master, setV, exRender). Zuletzt Übereinstimmung ab 0,9994, größte Abweichung unter 0,8 dB.
- **Effekte ändern den Charakter, nicht den Pegel** (Wunsch des Nutzers). Die Zerre hat dafür einen eingebauten Ausgleich (`ZK`, dB je Art und Drive, `arr` = Zerre im Arrangement). Nach Änderungen an der Zerre mit `tests/lautheit.js` nachmessen (`__T` wie beim Live-Vergleich): Zerre an gegen aus soll im Mittel über mehrere Grooves höchstens etwa 1 dB ausmachen, eher leiser als lauter.
- **Klangweg:** Spuren → Zerre → Schrott → Filter → (Echo, Halle) → Presse → Master-Kette → Limiter → weiche Begrenzung. Aufgebaut in `buildGraph()`.
- **Ablauf:** `sched()` plant 180 ms voraus. `trig()` löst einen Schritt aus und wird von Wiedergabe **und** Export benutzt, Änderungen gelten also für beide.
- **Arrangement anbauen:** `arrExt('v+'|'v-'|'h+'|'h-')` ergänzt oder entfernt vorn/hinten einen Takt und verschiebt bei laufender Wiedergabe `songBar` und die Anzeige-Warteschlange mit. Listen immer über `arrPad()` auffüllen, nie 16 Takte annehmen. Der Rahmen bleibt fest, die Felder werden schmaler (kein seitliches Schieben, Wunsch des Nutzers); ab 21 Takten nur noch jede vierte Zahl, ab 37 keine Buchstaben.
- **Filterfahrt (Spur „Sweep“):** Hochpass `G.mH` (zwei Stufen) vor dem Master-Filter, Wert je Takt 0 = aus, 1 = High→Low (10 kHz bis ganz offen), 2 = Low→High. `sweepAuto()` fährt 48 kleine Schritte je Takt statt einer Rampe (Safari-NaN).
- **Kaputter Loop in der Presse:** `ghostStart()` spielt den zuletzt offenen Loop (Pattern oder Arrangement) 8 s lang leise im Hintergrund (Pegel `.15`), verzerrt, mit Aussetzern, langsamer und tiefer werdend. Danach stellt `rebuildGraph()` den normalen Klangweg wieder her.
- **Vorhören:** Klick auf den Spurnamen spielt reihum Variante 1 bis 4 und öffnet deren Regler (`nextVar()`). Nach 5 s Pause oder einem anderen Instrument wieder ab 1.
- **Grooves:** `makeGroove(m)` macht aus dem aktiven Pattern samt Raster, Tempo, Feel, Klang und Effekten einen kurzen Code, `readGroove()` liest und prüft ihn (kommt von außen, daher nur bekannte Werte in Grenzen), `applyGroove()` setzt ihn. Derselbe Code steckt im Link (`#g=…`), im Gerätespeicher (`tcd.g1` bis `tcd.g7`, hat Vorrang, nicht für den Start-Beat) und in `js/grooves.js`. **Schickt der Nutzer einen Groove-Link: den Teil hinter `#g=` in `js/grooves.js` auf den Platz eintragen, der im Code unter `m` steht, sonst nichts ändern.** Format `v:1` nie brechen, alte Links müssen lesbar bleiben.
- **Letzter Stand:** `autoSave()`/`keep()` legen den selbst gebauten Gesamtzustand unter `tcd.last` ab, `restore()` holt ihn zurück. Vor allem, was Gebautes überschreibt, `keep()` aufrufen, danach `mark()`.
- **Export:** `exRender()` tauscht die globalen Audio-Variablen kurz gegen einen OfflineAudioContext und stellt sie danach wieder her. Das muss synchron bleiben.

## Stolperfallen (alle schon passiert)
- **AudioContext nie vor der ersten Berührung anlegen**, sonst bleiben iPhone und iPad stumm. Darüber wacht `touched` in `audio()`: Läuft die Demo-Uhr ohne Berührung ab, presst die Presse stumm.
- **Ziehen immer je Finger verfolgen** (`kd`, `paint`, `ads` nach `pointerId`) und auch `pointercancel` behandeln, dafür gibt es `dragEnd()`.
- **Schritte im Raster:** Wischen füllt nur waagrecht in der angefassten Spur, senkrecht setzt nie etwas (Touch: Seite rollt, `touch-action:pan-y`). Schlag 0,6 s halten (`HOLD`) löscht ihn. Gesetzt wird beim Loslassen, nur die Maus setzt leere Schritte sofort. `pointercancel` darf nichts setzen.
- **Safari liefert vereinzelt ungültige Audiowerte (NaN).** In Rückkopplungen (Echo), Hall und Kompressor bleiben sie hängen, dann ist alles stumm. Deshalb gehen Pressengeräusche und Gong (`fx`) direkt zum Ausgang, und `healAudio()` baut den Klangweg bei Bedarf neu auf. Filterfrequenzen in Geräuschen nicht per Rampe fahren.
- **Immer auch in Safari testen.** Die 3D-Presse stürzte dort einmal beim Start ab, und die alte 2D-Presse sprang unbemerkt ein. Der Grund steht seitdem klein in der Meldung „Verschrottet“ und in `Press3D.error`.
- `position:fixed` funktioniert nicht innerhalb von `.stage` (hat `perspective`). Fenster gehören außerhalb.
- Live-Filter (Unschärfe, Turbulenz) kosten viel. Solche Flächen liegen auf eigenen Ebenen (`will-change`) oder werden beim Laden zu Bildern gerendert (`bakeTex`).
- Im Offline-Export hält eine stille Quelle den Klanggraphen wach, sonst kann der Browser den Hall zu früh abschneiden.
- `inClaude()`/`claude.use('downloads')` gilt nur für die Vorschau in Claude. Gehostet greift automatisch der normale Download, WAV dann direkt statt als ZIP.

- **Oszillatoren:** `frequency.value` vor `setValueAtTime` setzen, sonst schwingen sie je nach Startsample mit 440 Hz an und kein Schlag gleicht dem anderen.
- **Zerre mischen:** `WaveShaper` mit Oversampling verzögert. Der trockene Weg läuft deshalb durch `G.dLin`, einen geraden Verzerrer mit gleicher Verzögerung. Kennlinien immer mit ungerader Punktzahl, sonst entsteht ein Gleichanteil.

## Für Tests
`window.__pressManual=1` setzen, `#pressNow` klicken, warten bis `Press3D.cur.step` existiert, dann `Press3D.cur.step(t)` mit t = 0 bis 15,4 s aufrufen.

## Bauteile neu erzeugen
- **Renderings:** Python-Umgebung mit `bpy`, `numpy`, `pillow`, `opencv-python-headless` (Blender als Python-Paket, Version muss zur Python-Version passen). `python tools/render/parts.py knob` rendert ein Teil nach `tools/render/out/`, `sign.py sign` und `sign.py hat` Schild und Helm. Danach `python tools/render/build_assets.py`, das schreibt nach `assets/`.
- **Oberflächen ab 2.5** (Rostblech, Rahmen, Tasten, Drehknopf, Play-Leuchte, Kabel auf der Platine): `ruby tools/render/webgl/server.rb`, dann `http://localhost:8011/tools/render/webgl/gen.html` öffnen und in der Konsole `await save('plate')` usw. Schreibt nach `assets/`. Die Blender-Fassungen dieser Teile sind damit überholt.
- **Simulation:** in `tools/sim`: `gcc -O3 -march=native -ffast-math crush.c -o crush -lm && ./crush 6500 100 && python pack.py`.
- **3D-Bibliothek:** `npx esbuild vendor/three-entry.js --bundle --minify --format=iife --global-name=THREE --outfile=vendor/three.press.min.js` (braucht `three` und `fflate`).

## Offen
1. Original-Samples von HotSpot, je Instrument eine A- und eine B-Aufnahme (liefert der Nutzer)
2. Presse auf echtem iPad und iPhone auf Flüssigkeit prüfen
3. GitHub-Repo und GitHub Pages. Bandfotos und Logo sind freigegeben. `sw.js` in echtem Safari und auf dem iPad testen: Der eingebaute Browser der Claude-App blockt Service Worker, geprüft ist bisher nur die Logik. Danach Export über das Teilen-Menü in der installierten iPad-App testen
4. CSS entrümpeln
5. JUCE-Projekt: VST3, AU, Standalone. Oberfläche über WebView, Klang neu in C++
6. Sieben Grooves der HotSpot-Mitglieder (bauen die Mitglieder, kommen als Link), dann den Titel in `MEMBER` anpassen. Wunsch: Alliteration oder Anspielung auf einen Songtitel, wie „Tili's Bounce“ nach „Billie's Bounce“
7. Noch nicht entschieden: mehrere Patterns im selben Takt, weitere Master-Effekte (Tape-Stop, Stotter)

## Rechte
Bandfotos und Logo gehören HotSpot. Der Nutzer ist Teil der Band und hat am 24.12.2026 bestätigt, dass alle Freigaben vorliegen, auch für die Veröffentlichung. `tools/originale` bleibt trotzdem per `.gitignore` draußen, die App braucht den Ordner nicht. three.js, fflate und wasm-media-encoders: MIT. Der MP3-Encoder enthält LAME (LGPL), beim Veröffentlichen in den Lizenzhinweisen nennen.
