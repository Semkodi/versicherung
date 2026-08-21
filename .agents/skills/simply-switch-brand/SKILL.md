---
name: simply-switch-brand
description: Projektspezifische React-, Architektur-, Marken-, Inhalts- und UI/UX-Regeln fuer die Versicherungsplattform Simply Switch. Diesen Skill bei jeder Umsetzung, Gestaltung, Ueberarbeitung, Texterstellung oder technischen Planung innerhalb des Simply-Switch-Repositories verwenden, besonders bei React-Komponenten, Seiten, Formularen, Navigation, Tailwind-Styling, Barrierefreiheit, Versicherungsinhalten und bei der Nutzung von ui-ux-pro-max als umfassendem Design-Ratgeber.
---

# Simply Switch Marke

## Ziel

Simply Switch konsistent als moderne, vertrauenswuerdige und leicht verstaendliche digitale Versicherungsplattform weiterentwickeln. Die bestehende React-Anwendung und ihre Architektur bewahren.

## Unverhandelbare technische Leitplanken

- React 19, TypeScript und Vite beibehalten.
- Tailwind CSS, React Router, Framer Motion, Lucide React und Supabase in ihren bestehenden Rollen weiterverwenden.
- Nicht zu Next.js, Vue, statischem HTML oder einem anderen Framework migrieren, ausser der Nutzer verlangt dies ausdruecklich.
- Vor Aenderungen benachbarte Komponenten, vorhandene Hilfsfunktionen und bestehende Stile lesen.
- Deutsche Ordner- und Komponentennamen sowie den Alias `@/` beibehalten.
- Bestehende Funktionen, Routen, Barrierefreiheitsprofile, Cookie-Einwilligung und rechtliche Seiten nicht unbeabsichtigt entfernen.
- Keine grossflaechige Umgestaltung oder Architekturmigration aus einer kleinen Aufgabe ableiten.
- Glassmorphism und glasartige Gestaltung mit stark transparenten, verschwommenen oder milchigen Oberflaechen nicht verwenden.

## UI/UX Pro Max als umfassender Ratgeber

- Bei jeder visuellen, interaktiven oder nutzerbezogenen Aufgabe die vollstaendige projektlokale Version `.codex/skills/ui-ux-pro-max/SKILL.md` als umfassenden Ideen- und Qualitaetsratgeber verwenden.
- Das gesamte Ideenspektrum des Ratgebers beruecksichtigen: Informationsarchitektur, Seitenstruktur, Layout, Farben, Typografie, Abstaende, Komponenten, Navigation, Formulare, Interaktionen, Animationen, Responsive Design, Barrierefreiheit, Conversion, Performance und Qualitaetspruefung.
- Auch mutige oder ungewohnte Ideen duerfen vorgeschlagen werden. Vor der Umsetzung erklaeren, welchen konkreten Nutzen sie fuer Vertrauen, Verstaendlichkeit oder Bedienbarkeit bringen.
- Vorschlaege des Ratgebers nicht automatisch ueber bestehende Marken-, Inhalts-, Datenschutz- oder Technikregeln stellen. Dieser Skill und die vorhandene React-Anwendung bleiben die verbindliche Grundlage.
- Fuer Simply Switch bevorzugt mit vertrauensbildenden, klaren, persoenlichen und zugaenglichen Richtungen arbeiten, insbesondere `Trust & Authority`, `Accessible & Ethical`, ruhigem Minimalismus, klarer Conversion-Fuehrung und sinnvoller visueller Tiefe.
- Ausgeschlossen sind Glassmorphism sowie glasartige Varianten anderer Stile. Keine grossen halbtransparenten Karten, Frosted-Glass-Flaechen, dekorativen Hintergrund-Unschärfen oder schwer lesbaren transparenten Overlays verwenden.
- Der Ratgeber darf Alternativen vollstaendig ausarbeiten und bei einem Umsetzungsauftrag auch implementieren. Bei mehreren guten Richtungen die passendste empfehlen und relevante Alternativen knapp benennen.

## Relevante Referenzen

- Bei Code-, Komponenten-, Routing- oder Strukturarbeiten zuerst [references/react-architektur.md](references/react-architektur.md) lesen.
- Bei Gestaltung, Texten, Markenauftritt oder neuen Seiten zuerst [references/marke-und-inhalte.md](references/marke-und-inhalte.md) lesen.
- Wenn eine Aufgabe beide Bereiche betrifft, beide Referenzen lesen.

## Arbeitsablauf

1. Die konkrete Aufgabe und die betroffenen Nutzergruppen bestimmen.
2. Die bestehenden Dateien und Muster im unmittelbaren Umfeld lesen.
3. Bei UI/UX-Aufgaben das komplette relevante Ideenspektrum von `ui-ux-pro-max` pruefen und Glassmorphism herausfiltern.
4. Eine eng begrenzte Umsetzung planen, die zum aktuellen React-Projekt passt.
5. Vorhandene Komponenten, Tailwind-Tokens und lokale Medien bevorzugen.
6. Texte klar, konkret und verantwortungsvoll formulieren.
7. Responsive Verhalten, Tastaturbedienung, Fokusdarstellung und reduzierte Bewegung beruecksichtigen.
8. Nach Codeaenderungen mindestens Build und passende Tests oder Browserpruefungen ausfuehren.

## Entscheidungsregeln

- Konsistenz mit dem vorhandenen Produkt ist wichtiger als ein modischer Komplettumbau.
- Neue Komponenten nur erstellen, wenn keine passende bestehende Komponente vorhanden ist.
- Neue Farben bevorzugt als benannte Tailwind-Tokens einfuehren; keine weitere Streuung willkuerlicher Hex-Werte.
- Animationen gezielt und sparsam einsetzen. `prefers-reduced-motion` und bestehende Barrierefreiheitsprofile respektieren.
- Bei Versicherungs-, Rechts- oder Leistungsversprechen keine unbestaetigten Fakten, Garantien oder Superlative erfinden.
- Bei widerspruechlichen bestehenden Mustern die fuer Nutzer verstaendlichere und barriereaermere Variante waehlen und die Abweichung kurz begruenden.
