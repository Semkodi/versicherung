# Projekt-Gedächtnis & Entwicklungs-Richtlinien (AGENTS.md)

Dieses Dokument hält alle Kernentscheidungen, Architekturmuster und jüngsten Änderungen für dieses Projekt fest.

---

## 📌 Projektübersicht
- **Name:** simply switch Versicherungsmakler Webanwendung
- **Tech-Stack:** React (TypeScript), Vite, Tailwind CSS, Lucide React, Framer Motion, Supabase.
- **Zielgruppe:** Beamte, Beamtenanwärter, Privatkunden & Gewerbekunden.

---

## 🏛️ Architektur & Wichtige Komponenten

1. **Tarif- & Beitragsrechner (`src/komponenten/rechner/TarifRechner.tsx`)**
   - Mehrstufiger interaktiver Wizard für **PKV** (Private Krankenversicherung) und **DU** (Dienstunfähigkeitsversicherung).
   - Dynamische Beitragsberechnung basierend auf Sparte, Berufsstatus (Beamter, Angestellter, Selbstständig, Student), Alter und Gesundheitsstatus.
   - Lead-Erfassung & persistente Speicherung direkt in **Supabase**.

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
- **Slash-Befehle:**
  - `/grill-me` – Interaktives Interview vor großen Refactorings/Features
  - `/goal` – Autonome Langzeit-Tasks
  - `/schedule` – Hintergrund-Timer & Cron-Jobs
