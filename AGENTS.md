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
- **Aesthetics & UX:** Keine Standard-HTML-Inputs, hochwertige Auswahlkarten mit visueller Rückmeldung, saubere Micro-Animations via Framer Motion.
- **Keine künstlichen Pill-Rahmen & keine Deko-Icons (WICHTIG):** Keine bunten Kapsel-/Pill-Badges mit Rahmen (wie "100% Kostenfrei", "Empfohlen") über Überschriften – dies wirkt billig. Botschaften und USPs natürlich und typografisch in Headline und Fließtext einbetten. Keine dekorativen Mini-Icons (Shield, Globe, User) in Spaltenköpfen oder Headern.
- **Responsivität:** Tabellen und komplexe Vergleiche mobil immer mit horizontalem Wisch-Container (`overflow-x-auto min-w-[...]`) absichern, damit auf Smartphone und Tablet kein Umbruch-Chaos entsteht.
- **Performance & A11y:** Alle Bilder mit `loading="lazy"`, saubere Heading-Hierarchie (H1 > H2 > H3), Touch-Targets mindestens 44x44px.

---

## 🤖 Token-Ökonomie & Subagenten-Workflow (STRIKT BEACHTEN)

- **Context-Schutz:** Der Haupt-Agent bleibt schlank und fungiert als Orchestrator. Keine unbegrenzten Volltext-Reads (> 150 Zeilen) im Hauptkontext.
- **Minimal-Modell-Prinzip (Model Routing nach Bedarf):**
  - Reine Datei-Existenz-, Interface- & Typen-Lookups -> `flash_lite` (minimaler Verbrauch).
  - Code-Recherchen, Audits, Standard-Refactorings -> `flash` (Standard-Arbeitspferd).
  - Komplexe algorithmische Groß-Refactorings -> `pro` oder `inherit` (nur wenn `flash` nachweislich nicht ausreicht).
- **Subagents bevorzugen:** 
  - Code-Recherchen & Multi-File-Suchen -> Subagent `research` (Model: `flash` oder `flash_lite`).
  - UI/UX-, Tailwind- & A11y-Audits -> Subagent `ui_ux_auditor` (Model: `flash`).
  - Berechnungs- & Rechnerlogik-Audits -> Subagent `logic_qa_auditor` (Model: `flash`).
- **Blueprint & Leitfaden:** Siehe [.agent/AGENT_REGISTRY.md](file:///d:/Programmieren/versicherung/.agent/AGENT_REGISTRY.md), [.agent/workflows/FRONTEND-GUIDE.md](file:///d:/Programmieren/versicherung/.agent/workflows/FRONTEND-GUIDE.md) und [.agent/workflows/PROJEKT-VERBESSERUNGEN.md](file:///d:/Programmieren/versicherung/.agent/workflows/PROJEKT-VERBESSERUNGEN.md).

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
