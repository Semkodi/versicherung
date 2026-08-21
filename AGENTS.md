# Projekt-Gedächtnis & Entwicklungs-Richtlinien (AGENTS.md)

Dieses Dokument hält alle Kernentscheidungen, Architekturmuster und jüngsten Änderungen für dieses Projekt fest.

---

## 📌 Projektübersicht
- **Name:** simply switch Versicherungsmakler Webanwendung
- **Tech-Stack:** React (TypeScript), Vite, Tailwind CSS, Lucide React, Framer Motion, PHP-Mailservice (Raidboxes).
- **Zielgruppe:** Beamte, Beamtenanwärter, Privatkunden & Gewerbekunden.

---

## 🏛️ Architektur & Wichtige Komponenten

1. **Tarif- & Beitragsrechner (`src/komponenten/rechner/TarifRechner.tsx`)**
   - Mehrstufiger interaktiver Wizard für **PKV** (Private Krankenversicherung) und **DU** (Dienstunfähigkeitsversicherung).
   - Dynamische Beitragsberechnung basierend auf Sparte, Berufsstatus (Beamter, Angestellter, Selbstständig, Student), Alter und Gesundheitsstatus.
   - Lead-Erfassung & direkte Übermittlung via E-Mail-Service (`mailService.ts`).

2. **Schadensmelder (`src/seiten/SchadenMelden.tsx`)**
   - Zweispaltiger interaktiver Wizard mit Schritt-Navigation, Statusanzeige und Datei-/Fotoupload für Schäden.

3. **Zielgruppen-Landingpages**
   - `Beamte.tsx`: Inklusive Referendariat-Abschnitt und eingebettetes Beamtenanwärter-Erklärvideo (`public/videos/beamtenanwaerter.mp4`).
   - `Privatkunden.tsx` & `Gewerbekunden.tsx`: Spezifische Leistungsübersichten mit direkter Formular- & Termin-Anbindung.

4. **Layout & Globales**
   - **Footer (`Fusszeile.tsx`):** VEMA-Logo-Verlinkung, Barrierefreiheit (A11y), Lazy-Loading für alle Logos und Bilder.
   - **Sticky Bottom Banner (`StickyBottomBanner.tsx`):** Blendet sich automatisch aus, sobald das Seitenende erreicht wird, um den Footer nicht zu überdecken.
   - **Sidebar & Kontakt (`SidebarActions.tsx`):** Direkter Fokus auf geführte Workflows (Terminbuchung via Calendly, Formulare, Schadensmeldung).

---

## 🎨 Design- & Text-Konventionen

- **Anrede & Tonalität:** Durchgehend **"Du"** und **"Wir"** ("Ruf uns an", "Schreib uns", "Dein persönlicher Vergleich").
- **Social Proof:** Echte Google-Rezensionen (5,0 Sterne-Rating, 70+ Bewertungen) in `Bewertungen.tsx`.
- **Aesthetics & UX:** Glassmorphism, Micro-Animations via Framer Motion, keine Standard-HTML-Inputs, hochwertige Auswahlkarten mit visueller Rückmeldung.
- **Performance & A11y:** Alle Bilder mit `loading="lazy"`, saubere Heading-Hierarchie (H1 > H2 > H3), Touch-Targets mindestens 44x44px.

---

## ⚡ Wichtige Befehle

- **Dev-Server:** `npm run dev` (unter `http://localhost:5173/versicherung/`)
- **Produktions-Build:** `npm run build`
- **Linting:** `npm run lint`

---

## 🛑 Arbeitsablauf & Sicherungs-Regel (STRIKT BEACHTEN)

- **Kein automatisches Lint / Build / Git / Doc-Update:** Während der normalen Entwicklung KEIN `npm run build`, `npm run lint`, Git-Push oder Aktualisieren der `projekt.md` ausführen.
- **Trigger-Wort "sichern":** Erst wenn der Nutzer **"sichern"** (oder einen expliziten Befehl dazu) schreibt, wird das gesamte Sicherungspaket in einem Rutsch ausgeführt:
  1. `npm run lint`
  2. `npm run build`
  3. `projekt.md` aktualisieren
  4. Git-Status / Commit / Push vorbereiten bzw. ausführen.
