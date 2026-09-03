# React-Architektur

## Bestehender Stack

- React 19 mit TypeScript
- Vite 7 als Entwicklungs- und Build-Werkzeug
- React Router 7 fuer das Routing
- Tailwind CSS 3 fuer Styling und Design-Tokens
- Framer Motion fuer gezielte Animationen
- Lucide React fuer Icons
- Supabase fuer geplante beziehungsweise vorhandene Backend-Funktionen

React ist die feste Grundlage des Projekts. Keine Aufgabe darf stillschweigend zu einem Frameworkwechsel, einer statischen HTML-Neuentwicklung oder einem Neubau ausserhalb der bestehenden App fuehren.

## Projektstruktur

- `src/seiten/`: routbare Hauptseiten
- `src/komponenten/home/`: Sektionen der Startseite
- `src/komponenten/kontakt/`: Kontakt- und Formularbausteine
- `src/komponenten/layout/`: Navigation, Fusszeile und globale Layoutfunktionen
- `src/komponenten/rechner/`: Bedarfsanalyse und Rechner
- `src/komponenten/rechtliches/`: Impressum, Datenschutz und Cookies
- `src/komponenten/ui/`: allgemeine UI-Komponenten
- `src/lib/`: Dienste und Konfiguration
- `src/styles/`: globale und thematische CSS-Dateien

Den Alias `@/` fuer Imports aus `src/` verwenden. Bestehende Barrel Exports ueber `index.ts` beibehalten, wenn der jeweilige Bereich sie bereits nutzt.

## Routing und globale Oberflaeche

Das Routing liegt in `src/App.tsx` und verwendet den Basispfad `/versicherung`. Neue Seiten als React-Komponenten integrieren und in die bestehende Layoutstruktur einhaengen.

Globale Elemente wie Navigation, Fusszeile, Consent-Banner, Barrierefreiheit, Chatbot, Seitenuebergaenge und Sticky-Aktionen nicht duplizieren. Bestehende Komponenten erweitern oder wiederverwenden.

## Implementierungsregeln

- Komponenten klein und auf eine klare Aufgabe ausrichten.
- Bestehende Props-, State- und Styling-Muster im betroffenen Bereich uebernehmen.
- Semantisches HTML innerhalb von React verwenden.
- Formulare mit eindeutigen Labels, Fehlermeldungen und Tastaturbedienung bauen.
- Lokale Medien aus `src/assets/` bevorzugen.
- Keine Abhaengigkeit hinzufuegen, wenn React, Browser-APIs oder vorhandene Pakete die Aufgabe sauber loesen.
- Keine unbeteiligten Dateien refaktorieren.

## Verifikation

Nach Aenderungen nach Moeglichkeit ausfuehren:

```powershell
npm run build
npm run lint
```

Bei sichtbaren UI-Aenderungen die betroffenen Seiten im Browser auf Desktop- und Mobilbreite pruefen. Interaktionen, Konsole, Fokuszustand und reduzierte Bewegung kontrollieren.
