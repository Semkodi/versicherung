# Marke und Inhalte

## Markenrolle

Simply Switch ist eine digitale Versicherungsplattform fuer Privatkunden, Beamte, Selbstaendige und Unternehmen. Die Marke soll Orientierung geben, Vertrauen aufbauen und den Zugang zu Versicherungen vereinfachen, ohne Risiken oder Komplexitaet kleinzureden.

Der Auftritt ist modern, persoenlich, klar und kompetent. Er soll nicht wie eine anonyme Vergleichsmaschine oder eine aggressive Verkaufsseite wirken.

## Farb- und Schriftsystem

Neue Gestaltung bevorzugt die bestehenden Tailwind-Tokens aus `tailwind.config.js`:

| Token | Wert | Hauptverwendung |
|---|---:|---|
| `marke-primaer` | `#0253EE` | Aktionen, Links, aktive Elemente |
| `marke-sekundaer` | `#020A39` | Navigation, Footer, dunkle Flaechen, Haupttext |
| `marke-akzent` | `#0B154D` | Karten und Flaechen auf dunklem Hintergrund |
| `marke-nav` | `#68838B` | spezielle Navigationsflaechen |
| `marke-highlight` | `#FFBE36` | sparsame Highlights und Fokusakzente |
| `hintergrund` | `#F5F6F8` | allgemeiner Seitenhintergrund |
| `hintergrund-alt` | `#F0F4FF` | wechselnde Sektionen |
| `hintergrund-hell` | `#F8FAFC` | helle App- und Dashboardbereiche |
| `text-haupt` | `#020A39` | Haupttext |
| `text-neben` | `#4B5A8A` | Sekundaertext |

Inter ist die bestehende Hauptschrift. Neue Schriften nur mit einer klaren gestalterischen Begruendung und ohne die Lesbarkeit zu verschlechtern einfuehren.

Die bestehende Codebasis enthaelt teilweise weitere Hex-Werte. Diese bei eng begrenzten Aenderungen nicht massenhaft ersetzen. Fuer neue gemeinsame Muster jedoch benannte Tokens bevorzugen.

## Gestaltungsprinzipien

- Vertrauen durch klare Hierarchie, ruhige Flaechen und nachvollziehbare Handlungswege erzeugen.
- Blau und Navy als tragende Markenfarben verwenden; Gold nur als gezielten Akzent.
- Bilder und Illustrationen muessen zur jeweiligen Zielgruppe und Versicherungssituation passen.
- Karten, Verlaeufe, Schatten und Animationen nur einsetzen, wenn sie Orientierung oder Verstaendnis verbessern.
- Das visuelle Signaturelement soll zum konkreten Inhalt passen, etwa BedarfsRadar, persoenliche Beratung oder Zielgruppenorientierung.
- Auf Mobilgeraeten zuerst Lesbarkeit, einfache Bedienung und klare Aktionen sichern.
- `ui-ux-pro-max` darf als vollstaendiger Ideen- und UX-Ratgeber alle passenden Stilrichtungen, Layouts, Komponenten und Interaktionsmuster vorschlagen.
- Vorschlaege duerfen kreativ und umfassend sein, muessen vor einer Umsetzung aber mit Markenwirkung, Vertrauen, Versicherungsinhalten und bestehender React-Struktur abgeglichen werden.
- Glassmorphism und glasartige Gestaltung sind ausgeschlossen. Keine grossen halbtransparenten oder milchig verschwommenen Flaechen, Frosted-Glass-Karten oder dekorative Hintergrund-Unschärfe als Hauptstil verwenden.
- Zulaessige visuelle Tiefe bevorzugt mit klar abgegrenzten Flaechen, feinen Linien, kontrollierten Schatten, ruhigen Farbwechseln und gezielten Verlaeufen erzeugen.

## Sprache und Ton

- Kurze, aktive und verstaendliche deutsche Saetze verwenden.
- Fachbegriffe erklaeren oder durch alltagstaugliche Formulierungen ergaenzen.
- In Marketing- und Beratungsbereichen bevorzugt persoenlich mit `du` ansprechen; in rechtlichen Texten und bestehenden formellen Ablaeufen den vorhandenen Ton bewahren.
- Aktionen eindeutig benennen, zum Beispiel `Termin vereinbaren`, `Rueckruf anfordern` oder `Schaden melden`.
- Vorteile konkret beschreiben, ohne Druck, Angst oder kuenstliche Verknappung.

## Verantwortung bei Versicherungsinhalten

- Keine Tarife, Preise, Deckungen, Rechtslagen, Garantien oder Leistungsversprechen erfinden.
- Keine Aussagen wie `immer der guenstigste Tarif`, `garantiert abgesichert` oder `vollstaendig risikofrei` verwenden.
- Unsichere oder individuelle Aussagen als beratungsbeduerftig kennzeichnen.
- Datenschutz, Einwilligung und sensible Kundendaten besonders sorgfaeltig behandeln.
- Rechtliche Texte nur gezielt und mit passender fachlicher Pruefung veraendern.

## Barrierefreiheit

- Ausreichenden Farbkontrast und sichtbare Fokuszustaende sicherstellen.
- Inhalte nicht ausschliesslich durch Farbe vermitteln.
- Animationen reduzierbar halten und die bestehenden Profile fuer Epilepsie, Sehbeeintraechtigung, ADHS, Kognition und Dyslexie nicht beeintraechtigen.
- Formulare mit Labels, klaren Pflichtfeldhinweisen und verstaendlichen Fehlertexten gestalten.
