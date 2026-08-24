# Projekt-Dokumentation: simply switch Webanwendung

Dieses Dokument hält den aktuellen Entwicklungsstand, die Architektur, alle Funktionen und die jüngsten Änderungen der simply switch Versicherungsmakler-Plattform fest.

---

## 📌 Projektübersicht
- **Unternehmen:** simply switch Versicherungsmakler (Sven Kegler, Kirchstraße 10, 65627 Elbtal)
- **Tech-Stack:** React 19 (TypeScript), Vite, Tailwind CSS, Lucide React, Framer Motion
- **Hosting & Backend:** Raidboxes (PHP Mail-Handler `send-mail.php`), GitHub Repository
- **Zielgruppen:** Beamte & Beamtenanwärter, Privatkunden, Gewerbekunden

---

## 🏛️ Architektur & Kernkomponenten

### 1. E-Mail- & Kalender-Service (`public/send-mail.php` & `src/lib/mailService.ts`)
- **Zentraler Mail-Handler:** Sendet formatierte Multipart-E-Mails verschlüsselt an `kegler@simply-switch.de`.
- **Automatische 1-Klick-Kalenderintegration (`.ics` / iCal):**
  - Erkennt bei Terminanfragen automatisch Datum & Uhrzeit/Zeitfenster.
  - Generiert eine RFC 5545-konforme `termin.ics`-Datei mit Terminart, Kundenname, Telefonnummer, E-Mail und Notizen.
  - Ermöglicht in Apple Mail (iPhone / Mac), Google Kalender und Outlook das direkte Eintragen mit **einem Klick**.
  - Versendet die `.ics`-Datei auch in der automatischen Eingangsbestätigung an den Kunden.
- **Ausfallsicherheit:** Lokales JSON-Logging (`.anfragen_backup.log`) auf dem Server.
- **Spam-Schutz:** Unsichtbares Honeypot-Feld (`webseite_url`).

### 2. Formular- & Terminseiten
- **Termin vereinbaren (`src/seiten/TerminVereinbaren.tsx`):**
  - Umschaltung zwischen interaktivem Calendly-Live-Widget und Formular-Wunschtermin (Online-Video, Telefon, Vor Ort).
  - Volle `.ics`-Unterstützung bei Formularauswahl.
- **Rückruf anfordern (`src/seiten/RueckrufAnfordern.tsx`):**
  - Schnelle Erfassung von Rückrufwünschen mit Wunschdatum und Zeitfenster (`.ics`-Unterstützung).
- **Kontaktbereich (`src/komponenten/kontakt/KontaktBereich.tsx`):**
  - Flexibler Kontaktkanal-Wähler (Telefon, WhatsApp, E-Mail, Video-Call) mit optionalem Wunschtermin.
- **Schadensmelder (`src/seiten/SchadenMelden.tsx`):**
  - Geführter Schaden-Upload mit Bild- und Dokumentenanhang.
- **Änderungen mitteilen (`src/seiten/AenderungenMitteilen.tsx`):**
  - Schnelle Mitteilung von Adress-, Bank- oder Namensänderungen.

### 3. Rechner & Beratungstools
- **Tarif- & Beitragsrechner (`src/komponenten/rechner/TarifRechner.tsx`):**
  - Wizard für **PKV** (Private Krankenversicherung) und **DU** (Dienstunfähigkeitsversicherung) mit Live-Beitragsindikation.
- **BedarfsRadar (`src/komponenten/rechner/BedarfsRadar.tsx`):**
  - Schneller Bedarfs-Check für die optimale Absicherung.

### 4. Zielgruppen-Landingpages
- **Beamte & Beamtenanwärter (`src/seiten/Beamte.tsx`):**
  - Beihilfe-Erklärung, PKV-Tarife, Dienstunfähigkeit, Referendariat und eingebettetes Erklärvideo.
- **Privatkunden (`src/seiten/Privatkunden.tsx`):**
  - Haftpflicht, Hausrat, Rechtsschutz, Wohngebäude, KFZ, Altersvorsorge.
- **Gewerbekunden (`src/seiten/Gewerbekunden.tsx`):**
  - Betriebshaftpflicht, Inhaltsversicherung, Cyber, Fuhrpark/Flotte.

---

## 🎨 UI/UX & Design-Richtlinien
- **Tonalität:** Durchgehend persönliches „Du“ und transparentes „Wir“.
- **Design-System:** Modernes Corporate-Design mit Glassmorphism, dezenten Farbverläufen (`#0253ee` Primärblau) und sanften Micro-Animations via Framer Motion.
- **Performance & Barrierefreiheit (A11y):** Touch-Targets ≥ 44x44px, semantische HTML5-Struktur, `loading="lazy"` für alle Medien.

---

## ⚡ Befehle
- **Entwicklungs-Server:** `npm run dev`
- **Linter:** `npm run lint`
- **Produktions-Build:** `npm run build`
