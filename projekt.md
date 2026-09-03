# 📘 Vollständige Projektdokumentation: simply switch Webanwendung

Dieses Dokument dient als zentrale Wissensbasis, Architekturübersicht und lückenloses Protokoll aller implementierten Funktionen, Komponenten und Backend-Dienste der **simply switch Versicherungsmakler** Webplattform.

---

## 📌 1. Projekt-Steckbrief & Unternehmensdaten

* **Unternehmen:** simply switch Versicherungsmakler
* **Inhaber:** Sven Kegler (Freier & unabhängiger Versicherungsmakler nach § 34d GewO)
* **Anschrift:** Kirchstraße 10, 65627 Elbtal
* **Kontakt:** Telefon/WhatsApp: `0151 27042547` | E-Mail: `kegler@simply-switch.de`
* **Website:** [www.simply-switch.de](https://simply-switch.de)
* **Repräsentanz:** VEMA-Verbundpartner, 5,0-Sterne Google-Bewertungen (70+ verifizierte Rezensionen)
* **Design & Technische Realisierung:** Semir Borogovac ([www.semirborogovac.de](https://www.semirborogovac.de))

---

## 💻 2. Technologie-Stack & Infrastruktur

### Frontend
* **Core:** React 19 (TypeScript), Vite 7
* **Styling & Design-System:** Tailwind CSS 3.4, PostCSS, Google Fonts (Inter / Outfit)
* **Animationen & Interaktion:** Framer Motion (Glassmorphism, Scroll-Reveals, sanfte Seitenübergänge)
* **Icons & UI:** Lucide React (vollständiges semantisches Icon-Set)
* **PWA:** Web App Manifest (`manifest.webmanifest`), Apple Touch Icons, Service Worker Vorbereitung

### Backend & Hosting
* **Hosting-Provider:** Raidboxes (Serverstandort Deutschland, DSGVO-konform, Apache mit optimierter `.htaccess`)
* **Backend-Mailhandler:** `public/send-mail.php` (PHP 8+, sichere Multipart-Verarbeitung, UTF-8 Base64 Encodings)
* **Dateianhänge:** Native Unterstützung von Bild- und Dokumenten-Uploads (JPG, PNG, PDF bis 25 MB)
* **Versionskontrolle:** GitHub Repository (`Semkodi/versicherung`) auf Branch `main`

---

## 🏛️ 3. Seiten- & Routing-Architektur

Die Anwendung verfügt über ein performantes Client-Side-Routing mit dynamic Page-Metadata und Scroll-to-Top:

| Route | Seite / Komponente | Kernfunktionen & Inhalte |
| :--- | :--- | :--- |
| `/` | [`Startseite.tsx`](file:///Users/semir/Developer/Sven/versicherung/src/seiten/Startseite.tsx) | Heldenbereich, Vertrauensleiste, Zielgruppen-Kacheln, Warum Simply Switch, Vergleich Makler vs. Vertreter, Ordner-Check, App-Vorteile, Über mich, Google-Bewertungen, FAQ, Blog/Wissen |
| `/beamte` | [`Beamte.tsx`](file:///Users/semir/Developer/Sven/versicherung/src/seiten/Beamte.tsx) | Spezialseite für Beamte & Lehramtsreferendare, Beihilfe-Erklärung, PKV vs. GKV, Dienstunfähigkeit (DU), echtes Erklärvideo (`beamtenanwaerter.mp4`), Beihilfe-Rechner |
| `/privatkunden` | [`Privatkunden.tsx`](file:///Users/semir/Developer/Sven/versicherung/src/seiten/Privatkunden.tsx) | Haftpflicht, Hausrat, Wohngebäude, Rechtsschutz, KFZ, Existenzschutz, Vorsorge; direkte Beratungsanbindung |
| `/gewerbekunden` | [`Gewerbekunden.tsx`](file:///Users/semir/Developer/Sven/versicherung/src/seiten/Gewerbekunden.tsx) | Betriebshaftpflicht, Inhaltsversicherung, Cyber-Risk, Flotten-/Fuhrparkversicherung, Spezialkonzepte für KMU & Selbstständige |
| `/termin-vereinbaren` | [`TerminVereinbaren.tsx`](file:///Users/semir/Developer/Sven/versicherung/src/seiten/TerminVereinbaren.tsx) | Zwei-Wege-Terminbuchung: Tab 1 = Calendly Live-Widget, Tab 2 = Formular-Wunschtermin (Video, Telefon, Vor Ort) inkl. `.ics`-Kalendereinladung |
| `/rueckruf` | [`RueckrufAnfordern.tsx`](file:///Users/semir/Developer/Sven/versicherung/src/seiten/RueckrufAnfordern.tsx) | Express-Rückruf-Formular mit Wunschdatum und flexibler Zeitfenster-Wahl (`.ics`-Kalendereintrag) |
| `/schaden-melden` | [`SchadenMelden.tsx`](file:///Users/semir/Developer/Sven/versicherung/src/seiten/SchadenMelden.tsx) | Zweispaltiger Schadensmelde-Wizard mit Schritt-Navigation, Statusanzeige, Drag & Drop Datei-/Fotoupload und direkter Weiterleitung an den Mailserver |
| `/aenderungen-mitteilen` | [`AenderungenMitteilen.tsx`](file:///Users/semir/Developer/Sven/versicherung/src/seiten/AenderungenMitteilen.tsx) | Serviceportal für Adressänderungen, neue Bankverbindungen (IBAN), Namensänderungen oder Versicherungsschein-Anfragen |
| `/ueber-uns` | [`UeberUns.tsx`](file:///Users/semir/Developer/Sven/versicherung/src/seiten/UeberUns.tsx) | Sven Keglers Philosophie, Qualifikationen, Kundenstimmen, Einblicke in die Arbeitsweise |
| `/impressum` | [`Impressum.tsx`](file:///Users/semir/Developer/Sven/versicherung/src/komponenten/rechtliches/Impressum.tsx) | Vollständige rechtliche Pflichtangaben nach § 5 DDG & § 34d GewO, VEMA-Angaben, Schlichtungsstellen |
| `/datenschutz` | [`Datenschutz.tsx`](file:///Users/semir/Developer/Sven/versicherung/src/komponenten/rechtliches/Datenschutz.tsx) | Lückenlose DSGVO-Erklärung, Raidboxes Hosting, Kontaktformulare & Dateiuploads, Calendly-Terminbuchung, Chatbot, Verschlüsselung |
| `/cookies` | [`Cookies.tsx`](file:///Users/semir/Developer/Sven/versicherung/src/komponenten/rechtliches/Cookies.tsx) | Detaillierte Cookie-Richtlinie und Einstellungsmöglichkeiten |
| `*` | [`NotFound.tsx`](file:///Users/semir/Developer/Sven/versicherung/src/seiten/NotFound.tsx) | Hochwertige 404-Fehlerseite mit Schnellnavigation zurück zur Startseite |

---

## 🧮 4. Interaktive Rechner & Lead-Funnels

1. **Tarif- & Beitragsrechner (`src/komponenten/rechner/TarifRechner.tsx`):**
   - Interaktiver Step-Wizard für **Private Krankenversicherung (PKV)** und **Dienstunfähigkeit (DU)**.
   - Dynamische Beitragsindikation basierend auf Alter, Berufsstatus (Beamter, Angestellter, Selbstständig, Student) und Gesundheitszustand.
   - Integrierter Abschluss-Funnel mit direkter Mail-Übermittlung.
2. **Beihilfe-Rechner (`src/komponenten/rechner/BeihilfeRechner.tsx`):**
   - Spezifische Berechnung des Beihilfesatzes (50 %, 70 %, 80 %) je nach Bundesland, Familienstand und Kinderanzahl.
3. **BedarfsRadar (`src/komponenten/rechner/BedarfsRadar.tsx`):**
   - Visuelle Analyse des persönlichen Schutzbedarfs mit Checklisten-Auswertung.
4. **ErsparnisRechner (`src/komponenten/rechner/ErsparnisRechner.tsx`):**
   - Verdeutlicht das Einsparpotenzial bei Tarifoptimierung oder Wechsel.
5. **Digitaler Ordner-Check (`src/komponenten/home/OrdnerCheck.tsx`):**
   - Einfacher Upload bestehender Versicherungspolicen zur kostenfreien Überprüfung auf Überversicherung, Lücken und Sparpotenzial.

---

## 📬 5. E-Mail-System & 1-Klick-Kalenderintegration (`.ics`)

Das System besitzt eine eigenentwickelte, hochsichere E-Mail-Infrastruktur ([`send-mail.php`](file:///Users/semir/Developer/Sven/versicherung/public/send-mail.php) & [`mailService.ts`](file:///Users/semir/Developer/Sven/versicherung/src/lib/mailService.ts)):

### 📅 Automatische 1-Klick-Kalenderintegration (RFC 5545)
* **Funktionsweise:** Sobald in einem Formular ein Datum/Zeitfenster ausgewählt wird, generiert das PHP-Backend im Speicher eine standardkonforme `termin.ics`-Datei.
* **Unterstützte Clients:** Native 1-Klick-Übernahme in **Apple Kalender (iPhone, iPad, Mac)**, **Microsoft Outlook** und **Google Calendar**.
* **Enthaltene Termindaten:**
  * **Titel:** `Simply Switch: [Terminart] - [Kundenname]`
  * **Ort:** Telefonnummer (auf Smartphones direkt antippbar), Video-Call-Link oder Vor-Ort-Adresse
  * **Beschreibung/Notizen:** Name, Telefonnummer, E-Mail-Adresse, Wunsch-Zeitfenster sowie alle Kundennotizen
  * **Teilnehmer & Organisator:** Sven Kegler (`kegler@simply-switch.de`) und der Kunde
* **Zwei-Wege-Zustellung:** Die `.ics`-Datei wird sowohl an Sven Kegler als auch im automatischen Autoresponder an den Kunden übermittelt.

### 🛡️ Sicherheits- & Zuverlässigkeitsfeatures
* **Spam-Schutz:** Unsichtbares Honeypot-Feld (`webseite_url`) stoppt Bots geräuschlos ohne nervige Captchas für echte Nutzer.
* **Offline-/Dev-Fallback:** Im lokalen Entwicklungsmodus (`npm run dev`) simuliert `mailService.ts` erfolgreichen Versand, ohne PHP-Fehler zu werfen.
* **Server-Backup-Logging:** Jede Nachricht wird zusätzlich in eine verschlüsselte Logdatei (`.anfragen_backup.log`) geschrieben, falls der Mailserver temporär ausfällt.
* **Autoresponder:** Der Kunde erhält sofort eine ansprechende Bestätigung im Simply-Switch-Design mit klarer Angabe der Reaktionszeit (24–48 Stunden) und Notfallkontakt.

---

## 🤖 6. Interaktiver Chatbot & Schnellhilfe

* **Komponente:** [`Chatbot.tsx`](file:///Users/semir/Developer/Sven/versicherung/src/komponenten/ui/Chatbot.tsx) mit State-Machine [`chatFlow.ts`](file:///Users/semir/Developer/Sven/versicherung/src/komponenten/ui/chatFlow.ts).
* **Funktionen:**
  * Geführte Fragebäume für Beamte, Privatkunden, Gewerbe und Schadensfälle.
  * Schnellnavigation zu den passenden Unterseiten und Rechnern.
  * Direkte Lead-Erfassung im Chat mit Übermittlung an Sven.

---

## ♿ 7. UI/UX, Barrierefreiheit (A11y) & SEO

* **Barrierefreiheit ([`Barrierefreiheit.tsx`](file:///Users/semir/Developer/Sven/versicherung/src/komponenten/layout/Barrierefreiheit.tsx)):**
  * Integriertes Accessibility-Widget (Schriftgrößen-Skalierung, Kontrastmodus, reduzierte Bewegung).
  * Touch-Targets sind durchgehend mindestens 44x44 Pixel groß.
* **Intelligentes Sticky Bottom Banner ([`StickyBottomBanner.tsx`](file:///Users/semir/Developer/Sven/versicherung/src/komponenten/layout/StickyBottomBanner.tsx)):**
  * Zeigt auf Mobilgeräten Schnellaktionen (Anrufen, WhatsApp, Termin buchen).
  * Blendet sich per IntersectionObserver automatisch aus, sobald der Footer erreicht wird, um keine Inhalte zu verdecken.
* **SEO & Social Sharing:**
  * Dynamische Meta-Tags & Open-Graph-Tags via [`usePageMetadata.ts`](file:///Users/semir/Developer/Sven/versicherung/src/hooks/usePageMetadata.ts).
  * Strukturierte Daten (Schema.org / JSON-LD) für lokale Unternehmen via [`StructuredData.tsx`](file:///Users/semir/Developer/Sven/versicherung/src/komponenten/layout/StructuredData.tsx).
  * `sitemap.xml` und `robots.txt` für Google & Suchmaschinen im `public/`-Ordner gepflegt.

---

## 📁 8. Medien, Assets & Begleitdokumente

* **Video:** `public/videos/beamtenanwaerter.mp4` (Optimiertes Erklärvideo für Lehramts- und Beamtenanwärter).
* **Bilder:** WebP-Format mit Lazy Loading (`loading="lazy"`) in `src/assets/bilder/`.
* **PDF-Publikationen & Leitfäden:**
  * `simply_switch_funktionsuebersicht_kundenhandbuch.pdf`
  * `konzept_leitfaden_beamtenanwaerter.pdf`
  * `konzept_jahres_check.pdf`

---

## 🔄 9. Entwicklungs-Historie & Wichtige Meilensteine

1. **Initialer Aufbau & Design-System:** Einrichtung von React, Vite, Tailwind CSS und Markenfarben von Simply Switch.
2. **Zielgruppen-Portal:** Fertigstellung der Hauptbereiche Beamte (inkl. Video-Player), Privatkunden und Gewerbekunden (Gewerbe vorerst auf Eis gelegt).
3. **Schadensmelder & Serviceportal:** Interaktiver 24/7 Schadensmelder mit Fotoupload sowie Adress-/Bankdaten-Änderungsportal (100% digital, optionale Telefonangabe).
4. **Rechner-Suite & Beihilfe:** Integration von modularem PKV/DU-Tarifrechner (getrennt nach Zielgruppe & Sparte), Beihilferechner mit 70% Beihilfe im Ruhestand / Pension sowie Teilzeit-Garantie und BedarfsRadar.
5. **Raidboxes Mailserver-Anbindung:** Entwicklung des multipartfähigen PHP-Mailers `send-mail.php` mit Autoresponder und Logging.
6. **1-Klick-Kalenderintegration (.ics):** Vollständige RFC 5545-Kalendergenerierung für alle Terminformulare mit nativer Apple Mail- und Outlook-Unterstützung.
7. **Lead-Magnet Beamtenanwärter (`/beamte`):** Sektion mit 16-Bundesländer-Matrix, Aufklärung zu GKV vs. PKV, 1-Klick-PDF-Download und Direktsprung zum Tarif-Finder.
8. **Über-uns-Redesign (`/ueber-uns`):** Neutraler 3-Wege-Vergleich (Makler vs. Vertreter vs. Portal ohne Fremdmarken), 100% Kostenfrei-Transparenzbox, VEMA-Genossenschaft und vertikale Werdegang-Timeline.
9. **simplr App-Integration:** Offizielles blaues simplr-Icon in Originalfarben eingebunden, Apple App Store Download-Link repariert (`id1048913800`) und Direktlink zum Google Play Store hinterlegt.
10. **Mobile Navigation & Accessibility:** Klick auf Hauptmenüpunkte leitet mobil direkt zur Seite weiter; Akkordeon-Pfeil klappt Unterseiten auf; Wisch-Container für mobile Tabellen implementiert.
11. **Design-Konventionen (AGENTS.md):** Verbot von künstlichen Pill-Badges mit Rahmen und verspielten Deko-Icons in Spaltenköpfen fest verankert.
12. **Rechtsseiten-Überarbeitung (Impressum, Datenschutz, Cookies):**
    - **Impressum:** Telefon lesbar formatiert (`06436 2869917`) und Mobil-/WhatsApp-Nummer (`0151 27042547`) ergänzt; neue Pflichtabschnitte „Beteiligungen gemäß § 15 Abs. 1 Nr. 3 und 4 VersVermV" und „Beratungs- und Vergütungsgrundlage" (Courtage – vom Betreiber zu bestätigen); Abschnitt „Berufsrechtliche Regelungen" mit Verweis auf gesetze-im-internet.de; alter „Der Autor"-Haftungstext ersetzt durch DDG-konforme Abschnitte „Haftung für Inhalte" (§ 7 Abs. 1, §§ 8–10 DDG) und „Haftung für Links"; „Urheberrecht" neu formuliert (Betreibername statt „der Autor").
    - **Datenschutz:** Block „Verantwortliche Stelle" mit vollständigen Kontaktdaten ergänzt; neue Abschnitte „Speicherdauer" (inkl. Server-Logfiles max. 30 Tage, gesetzliche Aufbewahrungsfristen), „E-Mail-Versand und Kalenderdatei (.ics)" und „Empfänger der Daten und Auftragsverarbeitung" (Versicherer/VEMA eG, Raidboxes, Calendly als Auftragsverarbeiter); Stand-Datum ergänzt.
    - **Cookies:** Statistik- und Marketing-Cookie-Beschreibungen entfernt (Widerspruch zur tracking-freien Umsetzung beseitigt); nur noch technisch notwendige Cookies/lokale Speicherung + Calendly-Hinweis; Rechtsgrundlage auf § 25 Abs. 2 TDDDG umgestellt.
    - **Cookie-Banner (`ConsentBanner.tsx`):** Scheinauswahl „Alle akzeptieren / Nur Notwendige" durch einen einzelnen „Verstanden"-Button und einen reinen Hinweistext ersetzt.
    - Hinweis: Alle Rechtstexte sind vor Go-Live anwaltlich zu prüfen.
