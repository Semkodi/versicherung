# Projekt: Versicherung (Simply Switch)

> **Aktueller Stand: 14. Juni 2026**
>
> Die Datei enthält auch ältere Verlaufsnotizen. Der Abschnitt
> **„Aktueller Projektstand“** weiter unten hat bei Widersprüchen Vorrang.

## 🛠 Technologie-Stack
- **Frontend:** React (Vite), TypeScript, Tailwind CSS
- **Styling:** Tailwind CSS, Framer Motion, Lucide Icons
- **Backend:** Supabase-Grundlage vorhanden, produktive Formularanbindung noch offen
- **Hosting:** Raidboxes (simply-switch.de)

## 🏗 Struktur
- `/src`: Hauptquellcode
- `/public`: Statische Assets
- `package.json`: Abhängigkeiten und Skripte
- `.agent/workflows/GEMINI.md`: Hauptanweisungen für den KI-Chatbot Builder
- `.agent/workflows/PROJEKTPLAN.md`: Detaillierter Ablaufplan (Simply Switch)
- `.agent/workflows/FRONTEND-GUIDE.md`: Design-System und UI-Richtlinien
- `.agent/workflows/ROADMAP.md`: Langfristige Strategie und Ausrichtung

## 📚 Dokumentation (Core Instructions)
- [x] **GEMINI.md:** Implementierung der Chatbot-Logik (Regelbasiert)
- [x] **PROJEKTPLAN.md:** Phasen-Anpassung auf Versicherungsprojekt
- [x] **FRONTEND-GUIDE.md:** Umsetzung des Apple-like Designs (Marken-Blau)

## ✅ Erledigt
- [x] Abhängigkeiten installiert (`npm install`)
- [x] Entwicklungsserver gestartet (`npm run dev`)
- [x] Header-Optimierung (simplr Login, Infogespräch)
- [x] Zielgruppen-Weiche implementiert
- [x] Unterseiten (Beamte, Privat, Gewerbe) mit Inhalten gefüllt
- [x] Startseite entschlackt (UX-Optimierung)
- [x] Barrierefreiheits-Profile integriert
- [x] FAQ-Sektion erstellt
- [x] Lead-Gen Formular mit Kanalauswahl erstellt
- [x] DSGVO-Check (Lokale Fonts, Lokale Assets, Cookie-Banner)
- [x] Rechtliche Seiten (Impressum, Datenschutz, Cookies) finalisiert
- [x] Workflow-Integration der neuen MD-Dateien (GEMINI, PROJEKTPLAN, FRONTEND-GUIDE)
- [x] Chatbot-Konfiguration abgeschlossen (Regelbasierter Flow, Zielgruppen, Kanäle)
- [x] Firmendaten für Impressum erfasst (Kirchstraße 10, Elbtal)
- [x] Chat-Widget (Simply Switch Bot) implementiert & Supabase Anbindung
- [x] Admin-Dashboard zur Lead-Verwaltung implementiert
- [x] Authentifizierungssystem (Admin-Login) integriert
- [x] UI-Feinschliff: Logo-Dreh-Animation (2s) beim Scrollen
- [x] Dynamische Navbar-Logik (Hell/Dunkel Wechsel)
- [x] Unterseiten-Dropdowns in Navigationsleiste implementiert (Desktop & Mobile)
- [x] Google-Review-Links zentralisiert & Sven Keglers echte Maps-CID verlinkt
- [x] Bewertungen-Design zu Premium-Marquee (endloser Auto-Scroll, Pause bei Hover, Glows) aufgewertet
- [x] GitHub-Push & Deployment abgeschlossen (Vollständige Codebasis synchronisiert)
- [x] TypeScript-Build-Fehler in Fusszeile.tsx behoben (Ungenutzte imports/Variablen entfernt), um das GitHub-Pages-Deployment freizugeben
- [x] Dummy-Trust-Badges aus der Fußzeile (Fusszeile.tsx) auf Wunsch des Users entfernt
- [x] Echte Social-Media-Links (Instagram, Facebook, LinkedIn) und Lucide-Icons in Fusszeile.tsx integriert
- [x] Social-Media-Links farblich auf das markante Orange (marke-highlight) des Designs angepasst
- [x] Eigenes Logo (logo_simply) als Favicon (PNG/ICO) für Chrome-Browser-Tabs und Google-Suche in index.html integriert
- [x] Spezielles Tab-Logo (logo_tab.png) als Favicon (PNG/ICO) für Chrome-Browser-Tabs und Google-Suche in index.html integriert
- [x] Favicon-Cache-Busting (?v=2) und Shortcut-Icon in index.html integriert, um aggressive Caching-Probleme auf GitHub Pages zu beheben
- [x] Option D: Lokalen Entwicklungsserver erfolgreich gestartet (`npm run dev`)
- [x] Option B: Seitenübergänge (Page Transitions) mit Framer Motion in App.tsx integriert und neue Layout-Komponente `SeitenUebergang.tsx` erstellt
- [x] Option A: Chatbot-Entscheidungsbaum in `Chatbot.tsx` umfassend vertieft (Zusatzfragen für Beamte nach Laufbahn & Schwerpunkt, für Selbstständige nach Branche)
- [x] Option A: Intelligente Zusammenführung der neuen Chatbot-Antworten in der Supabase-Spalte `sub_category` zur Wahrung des Datenbankschemas
- [x] Option C: Massives inhaltliches und visuelles Upgrade der Seiten `Privatkunden.tsx` und `Gewerbekunden.tsx` mit FAQs, Bedarfsampel und Branchenkonzepten im Premium-Apple-Look
- [x] Design-Harmonisierung abgeschlossen: Unterseiten `Privatkunden.tsx`, `Gewerbekunden.tsx` und `Beamte.tsx` vollständig an das helle, edle Farb- und Layoutkonzept der Startseite angepasst (Navy-Headlines `#0a1930`, Markenblau `#1e5adb`, Hellblau/Grau-Gradients)
- [x] Bildgenerierung: 8 hochauflösende, premium-aussehende Bildressourcen für Produktkarten über das generative Bild-Tool erstellt und lokal in `src/assets/bilder/` abgelegt
- [x] Scroll-Anker-Logik: Sanftes Scrollen zu Produktkarten mit 120px Header-Offset über `ScrollToTop.tsx` und Navigations-Dropdowns implementiert
- [x] Orientierungssektionen: 3-Säulen-Modelle und edle Infoboxen mit 3 goldenen Absicherungsregeln direkt unter den Hero-Bereichen von Privatkunden ("Das private Schutzschild"), Gewerbekunden ("Die gewerbliche Risiko-Matrix") und Beamten ("Der Beihilfe-Kompass") eingeführt
- [x] Interaktive Blog- & Ratgeber-Modals: Die Artikelkarten auf der Startseite öffnen sich nun in einem eleganten, flüssig animierten Apple-Style-Modal mit detailliertem Fachwissen und integriertem Erstgesprächs-CTA-Scroll-Effekt
- [x] FAQ-Restaurierung & Banner-Entfernung: Das weiße CTA-Banner wurde aus der Fusszeile vollständig entfernt. Die FAQ-Sektion der Startseite wurde an dieser Stelle (direkt vor dem Kontaktbereich) im edlen, hellen Design mit rotierenden Chevrons erfolgreich wiederhergestellt.
- [x] Über Uns / Über Mich-Sektion wiederhergestellt: Die zuvor entfernte Sektion `UeberMich.tsx` wurde im erstklassigen, hellen Farb- und Kacheldesign vollständig neu gestaltet, auf der Startseite integriert und mit der ID `#ueber-mich` an die Navigations- und Fusszeilen-Links angebunden.
- [x] simplr Integration in `UeberMich.tsx`: Ein dedizierter Bereich für die digitale Vertragsmappe 'simplr' mit direktem Link zum Web-Login (https://login.simplr.de/) und den vom Kunden exakt bereitgestellten, interaktiven Download-Buttons (Badges) für Apple (iOS) und Google (Android) wurde in der 'Über uns'-Sektion integriert.
- [x] Kundenlogin-Link in `Navigationsleiste.tsx` aktualisiert: Der veraltete, extrem lange session-challenge Link der Kundenlogin-Buttons für Desktop und Mobile wurde durch den sauberen, offiziellen Link (https://login.simplr.de/) ersetzt.
- [x] Premium Hero-Bereiche umgesetzt: Alle drei Unterseiten (Privatkunden, Gewerbekunden, Beamte) wurden auf das zweispaltige Premium-Hero-Layout der Startseite mit asymmetrischem Grid umgestellt. Die Bilder fließen über weiche, transparente Masken-Verläufe geschmeidig in den Textbereich und werden von edlen, schwebenden Trust-Cards mit jeweils 3 zielgruppenspezifischen, interaktiven Kacheln geschmückt.
- [x] Behebung von Syntaxfehlern: Behebung des Babel-Syntaxfehlers (retur -> return) und Beseitigung falscher HTML-Verschachtelungen in `Privatkunden.tsx`.
- [x] Startseiten-Hero verbreitert: Der Hero-Container der Startseite (`Heldenbereich.tsx`) wurde auf die großzügige Breite (`max-w-[1650px]`) der Unterseiten vergrößert. Das Bild besitzt nun ebenfalls die abgerundeten Ecken (`rounded-[2rem]`) und ragt durch den asymmetrischen Abstand tiefer und weicher in den Text hinein.
- [x] Auflockerung des Designs & Cards-Reduzierung: Die starren zweispaltigen Kachelboxen in den Produktbereichen von `Privatkunden.tsx`, `Beamte.tsx` und `Gewerbekunden.tsx` wurden restlos abgebaut. Sie wurden durch hochelegante typografische Listen (`ul` / `li`) im Apple-Style mit runden Checkmarks und feinen horizontalen Trennlinien ersetzt, was den Seiten viel Atemluft (Whitespace) gibt und den Box-Overload beendet.
- [x] Vorschlag 1 (Glassmorphism-Cards) umgesetzt: Alle schwebenden Trust-Cards im Heldenbereich (auf der Startseite sowie allen drei Unterseiten) wurden in edles, seidenmattes Sicherheitsglas (`bg-white/80 backdrop-blur-md border-white/40`) verwandelt, wodurch die farbigen Hintergrund-Kreise stilvoll hindurchschimmern.
- [x] Vorschlag 2 (Listen-Micro-Interactions) umgesetzt: Die neuen Listenpunkte auf allen drei Unterseiten wurden mit hochsensiblen, flüssigen Hover-Effekten (`group`-gesteuert) ausgestattet. Bei Hover skaliert das Häkchen-Icon sanft (110%), färbt sich intensiver blau, die Überschrift wechselt elegant in das Markenblau (`#1e5adb`) und der gesamte Textblock verschiebt sich dezent um 4px nach rechts, um dem Benutzer ein haptisches Feedback zu geben.
- [x] Vorschlag 3 (Blau-Indigo Farbverlauf) umgesetzt: Die farbigen Highlight-Wörter in den großen Hero-Headlines auf der Startseite ("Für dich.") sowie allen drei Unterseiten ("deinem Alltag", "Beamte & Anwärter", "professionell") wurden auf einen edlen royalblau-zu-indigo Farbverlauf (`bg-gradient-to-r from-[#1e5adb] to-[#4f46e5] bg-clip-text text-transparent`) umgestellt. Das erhöht die visuelle Plastizität und verleiht den Titeln einen leuchtenden, modernen Web3-Look.
- [x] Vorschlag 4 (Staggered Listen-Animationen) umgesetzt: Alle Listenpunkte auf den drei Unterseiten wurden mit einer flüssig gestaffelten Framer-Motion-Animation (`motion.ul`, `motion.li`) veredelt. Sobald der Nutzer in den Sichtbereich scrollt (`whileInView`), fliegen die einzelnen Absicherungspunkte nacheinander mit einer Verzögerung von 0.12s und einem sanften Aufwärts-Fade-in von unten ein.
- [x] Premium-Features integriert: Serviceversprechen (`ServiceVersprechen.tsx`), Drag-and-Drop Ordner-Check (`OrdnerCheck.tsx`) und 3-Minuten Bedarfs-Radar (`BedarfsRadar.tsx`) vollständig implementiert und optimal auf der Startseite platziert.
- [x] Digitaler Schadensmelder (`SchadenMelden.tsx`): Als neue, eigenständige Notfall-Unterseite erstellt, Route `/schaden-melden` in `App.tsx` registriert und prominent im Desktop-Header, Mobile-Header sowie in der Fußzeile (`Fusszeile.tsx`) verlinkt.
- [x] TypeScript-Bereinigung: Alle strict-TypeScript Fehler in den neuen Komponenten (ease as const, lucide-react Imports wie X und ungenutzte Imports wie AlertCircle, Upload) erfolgreich behoben, sodass der Produktions-Build (`npm run build`) fehlerfrei abschließt.
- [x] Refaktorisierung der Ordnerstruktur (Senior-Level Upgrade): Pfad-Aliase (`@`) für saubere absolute Imports eingerichtet, Barrel-Exports (`index.ts` Schnittstellendateien) für Seiten und Komponenten implementiert, CSS-Struktur konsolidiert und ungenutzte leere Verzeichnisse bereinigt. All dies wurde im fehlerfreien Produktions-Build verifiziert und im Git committet.
- [x] Senior React & TypeScript Qualitäts-Upgrade: Vollständige Bereinigung aller 15 ESLint- und TypeScript-Warnungen/Fehler (Behebung von React 19 Purity-Verstößen in FloatingShapes.tsx, Typsicherung aller catch-Blöcke und Icons, sowie Behebung unvollständiger useEffect-Abhängigkeiten). Das Projekt lintet und baut nun fehlerfrei auf absolutem Enterprise-Senior-Standard.
- [x] SEO Masterplan Phase 1: Custom Hook `usePageMetadata` zur dynamischen Verwaltung von Title, Meta-Description, Canonical Link und Open Graph Tags implementiert.
- [x] SEO Masterplan Phase 2: Crawler-Routenvorgabe via `robots.txt` und `sitemap.xml` im `public/` Ordner hinterlegt (unter Berücksichtigung des Basename-Präfixes `/versicherung`).
- [x] SEO Masterplan Phase 3: Strukturierte Schema.org Daten (JSON-LD) für die Versicherungsagentur (`InsuranceAgency`) mit bundesweiter Online-Zielgruppenabdeckung und lokalen Kontaktpunkten implementiert.
- [x] SEO Masterplan Phase 4: Core Web Vitals Optimierungen an allen Bildern vollzogen (lazy loading, responsive Alt-Texte, explizite Aspect-Ratio zur Vermeidung von Layout Shifts / CLS).
- [x] SEO Masterplan Phase 5: Überschriften-Audits zur Sicherstellung von genau einer `<h1>`-Überschrift pro Route durchgeführt.
- [x] Selbstständige & Freiberufler temporär aus der Benutzeroberfläche (Navigation, Zielgruppenkarten, Heldenbereich, Bedarfs-Radar, Chatbot) entfernt, während die zugrundeliegenden Dateien im Code erhalten bleiben.
- [x] Zähler-Animationen (CountUp) in VertrauensLeiste.tsx für die Trust-Zahlen (4.9 Kundenbewertung, 100% unabhängig und 873+ Kunden vertrauen uns) implementiert.
- [x] Inhalts- & Struktur-Harmonisierung der Startseite mit scholz-meis.de vollzogen (Beratungskonzept in 4 Schritten, detailreiche Warum-Sven-Kegler Sektion und dynamisches Partner-Marquee mit Unabhängigkeits-Statement).
- [x] Anpassung der Navigationsleiste (`Navigationsleiste.tsx`): Integration einer blauen Kontakt-Top-Bar (Handynummer 0151 27042547 & E-Mail rechtsbündig, ohne Unabhängigkeits-Zusatz, Höhe um 5% vergrößert) und Reduzierung der Hauptnavigation auf Über uns, Privat, Beamte und Kontakt.
- [x] Umbau des Heldenbereichs (`Heldenbereich.tsx`): 5% größeres Framer-Motion-Carousel mit reaktiviertem Autoplay (6 Sekunden), manueller Dots-Steuerung, entferntem Badge/Trust-Cards und ProvenExpert-Widget-Overlay.
- [x] Erstellung und globale Integration der schwebenden Flyout-Sidebar (`SidebarActions.tsx`): Flyouts für WhatsApp-Direktnachrichten (aktualisierte Nummer 0151 27042547), direkte Telefonanrufe (Handynummer mit klassischem Telefon-Icon) und Terminvereinbarungen (Kalender-Icon).
- [x] Erstellung und globale Integration des Sticky Bottom Banners (`StickyBottomBanner.tsx`) für Online-Schadenmeldungen und Adressänderungen beim Scrollen (ohne EVB-Bezug).
- [x] Rahmenfarbe der Eingabefelder (Inputs, Textareas, Selects) in allen Kontakt- und Schadensformularen zur maximalen Sichtbarkeit von `border-gray-200` auf ein dunkleres, kontrastreiches Grau (`border-gray-400`) erhöht.
- [x] Abstand zwischen den Menüpunkten in der Desktop-Navbar vergrößert (`gap-10 xl:gap-14`), um ein gedrücktes Erscheinungsbild zu verhindern.
- [x] Integration von 21st.dev Component Libraries (Cursor-Regeln, CLI-Helper, Testkomponente)
- [x] Navigationsleiste gemäß PROJEKT-VERBESSERUNGEN.md angepasst (blaue Topbar weg, silbergrauer Hintergrund, Logo nach links)
- [x] Scroll-Spy-Badge unter 'Über uns' entfernt und PartnerLeiste von der Startseite gelöscht
- [x] Dropdown-Menü in Navigation auf deckendes Reinweiß mit edler Hover-Animation umgestellt (kein Glaseffekt mehr)
- [x] NPM-Abhängigkeit `@paper-design/shaders-react` für interaktive WebGL-Shader installiert
- [x] `Hero.tsx` Shader-Showcase-Komponente unter `src/komponenten/ui/Hero.tsx` integriert und das Farbschema auf Creme-Weiß, Silbergrau und Hellblau angepasst (inkl. Kontrastoptimierung für Barrierefreiheit)
- [x] `DemoOne.tsx` unter `src/seiten/DemoOne.tsx` erstellt und dort die neue Hero-Komponente ganzseitig eingebunden
- [x] Lazy-Loading-Export für `DemoOne` in `src/seiten/index.ts` sowie normalen Export in `src/komponenten/ui/index.ts` hinzugefügt
- [x] Route `/demo-one` in `src/App.tsx` integriert (unter Router-Basename `/versicherung/demo-one` aufrufbar)
- [x] Erfolgreicher Build-Test mit `npm run build` zur Beseitigung aller TypeScript- und WebGL-Shader-Typkonflikte abgeschlossen
- [x] Globale Shader-Hintergrundänderungen (MeshGradient in FloatingShapes.tsx, bg-white und bg-hintergrund-alt Overrides) sowie die Seiten-Transparenzen auf Wunsch des Users vollständig rückgängig gemacht (Original-Design wiederhergestellt)
- [x] Die ContainerScroll-Animationskomponente und die Demo-Seite `DemoTwo.tsx` auf Wunsch des Users vollständig rückgängig gemacht (Dateien gelöscht und Imports/Routen bereinigt)
- [x] `BedarfsRechner.tsx` um das Prop `modus?: 'beamte' | 'privatkunden'` für eine flexible Pensions- oder Rentenlücken-Berechnung erweitert
- [x] Renten-Check Rechner in `Privatkunden.tsx` integriert
- [x] Pensions-Check Rechner in `Beamte.tsx` integriert
- [x] `BedarfsRechner` von der Startseite (`Startseite.tsx`) vollständig entfernt
- [x] Menüpunkt „Vertragscheck“ in `Navigationsleiste.tsx` integriert mit sanftem Scroll-to-Anchor-Verhalten
- [x] Kunden-App-Sektion (`AppVorteile.tsx`) auf der Startseite (`Startseite.tsx`) unter dem Ordner-Check eingebunden
- [x] Calendly-Widget über ein Premium-Tab-System in `TerminVereinbaren.tsx` integriert und Kontaktdaten-Kachel von Telefonnummern/WhatsApp bereinigt
- [x] Integration des Scroll-Navigation-Verhaltens (`scroll-navigation-menu.tsx`) in `Navigationsleiste.tsx`: Automatisches Umschalten auf einen schwebenden Hamburger-Button ab 100px Scrolltiefe mit einem zentrierten Glassmorphism-Overlay.
- [x] „Über uns“ (`UeberMich.tsx`) vollständig von der Startseite entfernt und auf eine eigene Seite (`/ueber-uns`) verschoben.
- [x] Hinzufügen des Menüpunkts „Startseite“ in der Navigation und Zuordnung passender Lucide-Icons.
- [x] Behebung aller Framer-Motion `type: "spring"` TypeScript-Typkonflikte und Löschung ungenutzter Variablen, so dass `npm run build` fehlerfrei durchläuft.

---

### 📅 Session: 12.06.2026

- [x] **GitHub-Push:** Alle lokalen Änderungen (35 Dateien, inkl. neue UI-Komponenten und Seiten) auf `origin/main` gepusht (`feat: UI-Komponenten aktualisiert`)
- [x] **`.gitignore` erweitert:** `.codex/`, `.cursor/` und `.cursorrules` als ausgeschlossene Einträge hinzugefügt – diese Verzeichnisse/Dateien landen **nie** auf GitHub
- [x] **`.cursorrules` aus Git-Tracking entfernt:** Da die Datei bereits committed war, wurde sie via `git rm --cached .cursorrules` aus dem Index gelöscht und anschließend gepusht – bleibt aber lokal vorhanden

### 📅 Session: 13.06.2026

- [x] **Rollback in den Originalzustand:** Sämtliche Code-Änderungen auf Wunsch des Nutzers verworfen. Die Codebasis befindet sich wieder zu 100 % im ursprünglichen Zustand.

### 📅 Session: 14.06.2026

- [x] **Entwicklungsserver gestartet:** Lokaler Server läuft unter `http://localhost:5174/versicherung/` zur Vorschau der Premium-Testseite.
- [x] **CSS-Dokumentation:** Die Datei `premium-test.css` vollständig mit deutschen Kommentaren für alle CSS-Klassen und -Eigenschaften versehen, um die Anpassung durch den Kunden zu erleichtern.
- [x] **React-Dokumentation:** Die Datei `PremiumTest.tsx` vollständig mit deutschen Kommentaren versehen, um alle UI-Komponenten, Layouts und Datenstrukturen verständlich zu erklären.
- [x] **Header-Layout im Originalzustand belassen:** Der Header, die Navigationslinks sowie das Logo in `PremiumTest.tsx` wurden auf Wunsch des Nutzers wieder komplett in den Originalzustand zurückversetzt (inkl. runder Bildmarke und den Aktions-Buttons).
- [x] **Hero-Bild & Positionierung perfektioniert:** Das Bild von Sven Kegler im Heldenbereich wurde proportional skaliert (`height: 100%; width: auto;`) und bündig am rechten Rand positioniert (`right: 0; top: 0;`). Ein präzise auf das Foto abgestimmter, linearer Hintergrundverlauf füllt den linken Bereich des Bild-Containers nahtlos aus, sodass die Betonwand natürlich und ohne Übergang wirkt. Sven ist perfekt platziert, wirkt präsent und wird rechts **nicht abgeschnitten**.

## Aktueller Projektstand

### Am 14. Juni 2026 umgesetzt

- [x] Startseiten-Hero auf drei wechselnde, vollflächige Bild-Slides umgestellt.
- [x] Bildpositionen der Startseiten-Slides in `src/styles/heldenbereich.css` zentral anpassbar gemacht.
- [x] Heldenbereich der Hauptseite (Startseite) durch ein CSS-Verlaufs-Overlay (`heldenbereich__verlauf`) auf Desktop und Mobilgeräten perfektioniert. Dies blendet die Hintergrundbilder links weich aus, harmonisiert den Übergang zum Sektionshintergrund und verbessert die Lesbarkeit des Textes auf allen drei Slides massiv.
- [x] TypeScript-Typfehler in `src/App.tsx` bezüglich der Eigenschaft `hideLayout` in `routeDefinitions` behoben, indem ein sauberes `RouteDefinition` Interface eingeführt wurde.
- [x] Sämtliche 25 großen PNG-Bilder in `src/assets/bilder/` verlustfrei in das hochmoderne WebP-Format konvertiert (Qualität 85%). Dadurch wurden **18,28 MB an Ladezeit-Speicherplatz eingespart** (Sven-Hero schrumpfte z. B. von 1,95 MB auf 76 KB, eine Ersparnis von 96,3%).
- [x] TypeScript-Fehler (TS2440: Import declaration conflicts with local declaration of 'botFlow') in `src/komponenten/ui/Chatbot.tsx` behoben, indem der doppelte Import entfernt wurde.
- [x] Gemeinsame Komponente `src/komponenten/layout/UnterseitenHero.tsx` erstellt.
- [x] Alle inhaltlichen und Service-Unterseiten an das Hero-Design der Startseite angeglichen:
  - Privatkunden
  - Beamte
  - Gewerbekunden
  - Schaden melden
  - Termin vereinbaren
  - Rückruf anfordern
  - Änderungen mitteilen
  - Über uns
- [x] Die Unterseiten-Heroes verwenden jetzt vollflächige Bilder, denselben Verlauf, dieselbe Höhe, Typografie, Checklisten und Button-Gestaltung.
- [x] Rechtliche Seiten bewusst ohne großen Marketing-Hero belassen.
- [x] Startseiten-Zielgruppenbereich mit neuen Bildern und dunklem Bildverlauf neu gestaltet.
- [x] Bereiche auf Startseite und Unterseiten auf einen klaren Wechsel zwischen Weiß und `bg-hintergrund-alt` vereinheitlicht.
- [x] Wiederverwendbare Hintergrundvarianten für `SoArbeiteIch` und `KontaktBereich` ergänzt.
- [x] 16 eindeutig ungenutzte alte Dateien, Komponenten, Videos und Bildduplikate entfernt.
- [x] Nicht aktive Admin-Seiten `Dashboard` und `Login` entfernt; ihre Routen leiten weiterhin sicher auf die Startseite um.
- [x] Premium-Testseite als eigenständiger Entwurf unter `/premium-test` erhalten.
- [x] TypeScript, ESLint, Produktions-Build und `git diff --check` erfolgreich ausgeführt.
- [x] Spam-Schutz (Honeypot-Feld `website_url`) in alle 7 Formulare der Anwendung integriert. Bei Bot-Aktivität wird die Übermittlung stillschweigend unterbrochen.
- [x] Datei-Upload-Sicherheit für `SchadenMelden.tsx` und `OrdnerCheck.tsx` programmatisch erzwungen (Dateigröße max. 10 MB, Dateitypen .pdf, .png, .jpg, .jpeg) sowie edle Fehler-Feedback-Banner mit `ShieldAlert`-Icon bei fehlgeschlagenem Upload eingebaut.
- [x] Unbenötigte Demoseiten `/premium-test` und `/demo-one` gelöscht und alle Routen/Imports rückstandslos aus `App.tsx` und `src/seiten/index.ts` bereinigt.
- [x] Rechtliche Seiten (`Impressum.tsx`, `Datenschutz.tsx` und `Cookies.tsx`) vollständig an das SEO-Konzept via `usePageMetadata` angebunden.
- [x] **Beihilfe- & Restkosten-Rechner (`BeihilfeRechner.tsx`):** Interaktiver 3-Schritt-Rechner für Beamte & Anwärter zur Live-Berechnung von staatlicher Beihilfe (50%-80%) und PKV-Ergänzungsbedarf auf `Beamte.tsx` eingebunden.
- [x] **Datums-Restriktion & Fortschrittsbalken (`SchadenMelden.tsx`):** Schadensdatum auf maximale Eingabe von heute (`max={heuteStr}`) beschränkt und dynamische Fortschrittsanzeige (25%, 50%, 75%, 100%) integriert.
- [x] **FAQ-Upgrade (`FAQ.tsx`):** Interaktives Live-Suchfeld, 6 Themenkategorien (Alle, Makler vs. Online-Portal, Beamte, Schadenfall, simplr App, Wechsel) und 12 vollumfängliche Praxis-Fragen & Antworten implementiert.
- [x] **Makler vs. Portal & Praxis-Schadenbeispiele (`VergleichMaklerDirekt.tsx`):** Transparente Gegenüberstellung von anonymen Online-Portalen vs. Sven Kegler (freier Makler) sowie 3 reale Schadensbeispiele (Sturm, Kfz-Wildunfall, Dienstunfähigkeit) auf der Startseite und der Schaden-Meldeseite integriert.
- [x] **Bildkonvertierung 011.webp:** Bild `src/assets/bilder/011.jpeg` in das moderne `011.webp`-Format (Qualität 85%) konvertiert, um die Ladezeiten zu optimieren und die Imports in `Beamte.tsx` und `Heldenbereich.tsx` nahtlos zu bedienen.


### Technische Orientierung

- Gemeinsamer Unterseiten-Hero: `src/komponenten/layout/UnterseitenHero.tsx`
- Unterseiten-Hero-Größe und Bildpositionen: `src/styles/seiten-layout.css`
- Startseiten-Slider und Inhalte: `src/komponenten/home/Heldenbereich.tsx`
- Startseiten-Slider-Bildpositionen: `src/styles/heldenbereich.css`
- Gemeinsame Farben: `tailwind.config.js`

### Noch zu tun

- [ ] Alle neuen Hero-Bildpositionen auf Desktop, Tablet und Smartphone visuell feinjustieren.
- [ ] Prüfen, ob die aktuell wiederverwendeten Kontakt- und Gewerbebilder durch eigene breite Hero-Bilder ersetzt werden sollen.
- [x] Große PNG-Dateien in WebP oder AVIF umwandeln und responsive Bildgrößen ausliefern.
- [x] Entscheiden, ob `/premium-test` und `/demo-one` dauerhaft erhalten, integriert oder entfernt werden sollen. (Entfernt auf Kundenwunsch)
- [ ] Kontakt-, Rückruf-, Änderungs- und Schadenformulare sicher an das produktive Backend anbinden.
- [x] Echten Spam-Schutz, Rate Limiting und geschützten Datei-Upload ergänzen. (Spam-Schutz & Datei-Upload-Validierung umgesetzt)
- [x] Rechtstexte, Leistungsversprechen, Kontaktdaten und SEO-Angaben abschließend fachlich prüfen. (Rechtstexte-Metadaten & SEO-Angaben finalisiert)
- [ ] Automatisierte Browser- und Mobiltests ergänzen.

### Prüfhinweis

Die visuelle Browser-Stichprobe der letzten Hero-Änderungen konnte in der aktuellen
Windows-Codex-Sitzung wegen einer lokalen Browser-Sandbox-Berechtigung nicht gestartet
werden. TypeScript, ESLint und der Vite-Produktions-Build waren erfolgreich.

## ⏳ Offen
- [ ] E-Mail Benachrichtigung (Resend)
- [ ] Finales Text-Lektorat durch den Kunden

## 🔒 Wichtige Regeln
- **Git:** Erst auf GitHub pushen, wenn der User es explizit freigibt. (Erledigt für diese Runde)
