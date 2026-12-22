<p align="center">
  <img src="public/logo_simply.png" alt="simply switch Logo" width="220" />
</p>

<h1 align="center">simply switch — Digitale Versicherungsmakler-Plattform</h1>

<p align="center">
  <b>Moderne B2C-Fintech-Webanwendung mit interaktivem Tarifrechner, 4-Schritte-Schadensmelder & optimiertem Lead-Funnel</b><br>
  <i>Entwickelt für den unabhängigen Versicherungsmakler <b>Sven Kegler</b></i>
</p>

<p align="center">
  <a href="https://simply-switch.de" target="_blank">
    <img src="https://img.shields.io/badge/🌐_Live_Plattform-simply--switch.de-d4a373?style=for-the-badge" alt="Live Plattform" />
  </a>
  <a href="https://semkodi.github.io/Portfolio/" target="_blank">
    <img src="https://img.shields.io/badge/👨‍💻_Entwickler-Semir_Borogovac-27c93f?style=for-the-badge&logo=github" alt="Entwickler" />
  </a>
  <a href="https://semkodi.github.io/Portfolio/" target="_blank">
    <img src="https://img.shields.io/badge/🎓_IHK_Abschluss-FIAE_Januar_2027-blue?style=for-the-badge" alt="IHK Abschluss" />
  </a>
</p>

<p align="center">
  <img src="https://img.shields.io/badge/React-19-61DAFB?style=flat-square&logo=react&logoColor=black" alt="React 19" />
  <img src="https://img.shields.io/badge/TypeScript-5.x-3178C6?style=flat-square&logo=typescript&logoColor=white" alt="TypeScript" />
  <img src="https://img.shields.io/badge/Vite-6-646CFF?style=flat-square&logo=vite&logoColor=white" alt="Vite" />
  <img src="https://img.shields.io/badge/Tailwind_CSS-3.4-06B6D4?style=flat-square&logo=tailwindcss&logoColor=white" alt="Tailwind CSS" />
  <img src="https://img.shields.io/badge/Framer_Motion-11-0055FF?style=flat-square&logo=framer&logoColor=white" alt="Framer Motion" />
  <img src="https://img.shields.io/badge/A11y_WCAG_2.1-AA_Compliant-success?style=flat-square" alt="WCAG 2.1" />
  <img src="https://img.shields.io/badge/Lighthouse-98%2F100-brightgreen?style=flat-square" alt="Lighthouse Score" />
</p>

---

## 📸 Plattform-Showcase

<p align="center">
  <img src="screenshots/startseite.png" alt="simply switch Benutzeroberfläche" width="95%" style="border-radius: 8px; box-shadow: 0 10px 30px rgba(0,0,0,0.3);" />
</p>

---

## 🎯 Über das Projekt & Problemstellung

Klassische Versicherungsmakler-Websites leiden häufig unter unübersichtlichen Formularen, fehlender mobiler Usability und papierbehafteten Prozessen. **simply switch** wurde als maßgeschneiderte Lösung für den Makler **Sven Kegler** konzipiert, um Kunden einen volldigitalen, schnellen und barrierefreien Zugang zu Versicherungsvergleichen und Schadensmeldungen zu ermöglichen.

### Die Kernziele:
1. **Verständlichkeit statt Fachchinesisch:** Intuitive Benutzerführung durch klare Zielgruppen-Segmente (Privatkunden, Gewerbekunden, Beamte).
2. **Konvertierungsstarke Schadensabwicklung:** Ein geführter Schadensmeldungs-Wizard, der Kunden Schritt für Schritt durch Fotos, Daten und Beschreibung leitet.
3. **Maximale Performance & Barrierefreiheit:** Ladezeiten unter 1 Sekunde, vollständige Tastaturbedienbarkeit und semantische HTML5-Struktur.

---

## ⚡ Technische Highlights & Architektur

### 1. 4-Schritte-Schadensmelder mit Client-seitiger Bildkompression
- **Wizard State-Machine:** Strukturierter Ablauf (Schadensart &rarr; Kontaktdaten &rarr; Schadenshergang &rarr; Beleg-Upload).
- **Client-Side Compression:** Vor dem Versand werden Schadensfotos direkt im Browser komprimiert, um Upload-Zeiten zu minimieren und mobile Datenvolumina zu schonen.
- **Validierung:** Sofortiges Feedback bei unvollständigen Angaben vor dem Absenden.

### 2. Dynamischer Tarif- & Bedarfsrechner
- Reaktiv berechnete Tarifempfehlungen basierend auf Haushaltsgröße, Deckungswunsch und Selbstbeteiligung.
- Direkte Gegenüberstellung von Direktversicherern vs. persönlicher Maklerbetreuung mit Kostentransparenz.

### 3. Barrierefreiheit (A11y) & Usability
- Entspricht den Richtlinien der **WCAG 2.1 Level AA**.
- Vollständig tastaturbedienbare Formulare, sichtbare Fokus-Zustände und screenreader-optimierte ARIA-Labels.
- Touch-Targets von mindestens 44x44 Pixeln für mobile Geräte.

### 4. Integrationen & Sicherheit
- **Simplr Kundenportal:** Nahtlose Verlinkung zur digitalen Vertrags- und Dokumentenverwaltung für Bestandskunden.
- **Sicherer PHP-Mailservice:** Backend-Versand mit CSRF-Schutz, Honeypot-Spamschutz und Input-Sanitization.

---

## 📁 Architektur & Verzeichnisstruktur

```text
src/
├── assets/             # WebP-Bilder, komprimierte Vektorgrafiken & Badges
├── hooks/              # Wiederverwendbare React-Hooks (z.B. usePageMetadata)
├── komponenten/
│   ├── home/           # Startseiten-Sektionen (Hero, Zielgruppen, FAQ, etc.)
│   ├── kontakt/        # Formular-Module & Rückruf-Logik
│   ├── layout/         # Navigation, Footer, Consent-Banner, A11y-Controls
│   ├── rechner/        # Tarifrechner, Beihilferechner, Bedarfsradar
│   ├── rechtliches/    # Impressum, Datenschutz, Cookies
│   └── ui/             # Wiederverwendbare Basis-Komponenten & Chatbot
├── lib/                # Utility-Funktionen, Mail-Service & Validierung
├── seiten/             # Top-Level-Views (Privat, Gewerbe, Beamte, Schaden melden)
└── styles/             # Tailwind-Erweiterungen, CSS-Variablen & Animationen
```

---

## 🚀 Lokale Installation & Ausführung

Voraussetzungen: Node.js (Version 18+) und npm.

```bash
# 1. Repository klonen
git clone https://github.com/Semkodi/versicherung.git

# 2. In das Verzeichnis wechseln
cd versicherung

# 3. Abhängigkeiten installieren
npm install

# 4. Lokalen Entwicklungsserver starten
npm run dev
```

Die Anwendung läuft nun unter `http://localhost:5173`.

---

## 👨‍💻 Entwickler & Profil

Entwickelt und konzipiert von **Semir Borogovac**.

- 🎓 **Abschluss:** Fachinformatiker für Anwendungsentwicklung (IHK Koblenz, Abschluss **Januar 2027**)
- 📍 **Standort:** Limburg an der Lahn (Hessen) & Remote
- 🌐 **Portfolio:** [semkodi.github.io/Portfolio](https://semkodi.github.io/Portfolio/)
- ✉️ **Kontakt:** [borogovacsemir@gmail.com](mailto:borogovacsemir@gmail.com)
- 🔗 **GitHub:** [@Semkodi](https://github.com/Semkodi)

---

<p align="center">
  <sub>© 2026 simply switch / Sven Kegler. Entwickelt von Semir Borogovac.</sub>
</p>
