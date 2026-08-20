# Simply Switch: Verbesserungen und nächste Schritte

Stand: 14. Juni 2026

> Diese Datei liegt absichtlich im lokalen Ordner `.agents/`.
> Der Ordner ist in `.gitignore` eingetragen. Die Datei wird deshalb nicht zu Git oder GitHub hochgeladen.

## Ziel der Überarbeitung

Die bestehende React-Anwendung wurde verbessert, ohne React, Vite, TypeScript, Tailwind CSS, React Router, Framer Motion oder Supabase durch andere Technologien zu ersetzen.

Schwerpunkte waren:

- ehrliche und zuverlässige Kontaktformulare
- bessere Barrierefreiheit
- bessere Performance
- ein konsistenterer Markenauftritt
- weniger unbelegte Werbeversprechen
- sauberes responsives Verhalten

## Bereits umgesetzt

### Hero-System, Zielgruppen und Seitenfarben

- Die Startseite besitzt einen automatischen Hero-Slider mit drei vollflächigen Bildern.
- Die Bildpositionen der Startseiten-Slides sind zentral in `src/styles/heldenbereich.css` anpassbar.
- Mit `src/komponenten/layout/UnterseitenHero.tsx` wurde ein gemeinsamer Unterseiten-Hero im Design der Startseite erstellt.
- Der gemeinsame Hero wird auf Privatkunden, Beamte, Gewerbekunden, Schaden melden, Termin vereinbaren, Rückruf anfordern, Änderungen mitteilen und Über uns verwendet.
- Die Unterseiten-Heroes besitzen dieselbe Höhe, Typografie, Checklisten, Buttons, Bildfläche und Verlaufslogik wie der Startseiten-Hero.
- Rechtliche Seiten bleiben bewusst kompakte Inhaltsseiten ohne großen Marketing-Hero.
- Der Zielgruppenbereich wurde mit neuen Bildern, Text-Overlay und dunklem Bildverlauf neu gestaltet.
- Weiße und hellblaue Abschnittshintergründe wechseln jetzt konsistenter auf Startseite und Unterseiten.
- Gemeinsame Hintergrundvarianten wurden für `SoArbeiteIch` und `KontaktBereich` ergänzt.

### Navigation und Startseite

- Die blaue Kontaktleiste oberhalb der Navigation wurde entfernt.
- Die Navigation wurde auf ein deutlich sichtbares Silbergrau (`#dde1e6`) umgestellt.
- Das Logo wurde weiter links positioniert.
- Die Navigationspunkte erhielten mehr Abstand.
- Das mobile Menü verwendet dieselbe silbergraue Fläche.
- Die Vertrauensleiste wurde wieder auf die gewünschte Zähler-Darstellung zurückgestellt:
  - mehr als 873 Kunden
  - über 17 Jahre Erfahrung
  - mehr als 80 Versicherungspartner
  - immer 100 % transparent
- Verschiedene Startseitenbereiche wurden in Abständen, Lesbarkeit und responsivem Verhalten verfeinert.

### Formulare und Anfragen

- Eine gemeinsame Übermittlungsgrundlage liegt in `src/lib/anfragen.ts`.
- Diese Grundlage ist aktuell noch nicht vollständig mit allen Formularseiten verbunden.
- Termin-, Rückruf-, Änderungs- und Schadenformulare arbeiten derzeit teilweise mit vorbereiteten E-Mail-Anfragen beziehungsweise Calendly.
- Die zwischenzeitlich vorhandene, aber ungenutzte Komponente `AnfrageStatus.tsx` wurde entfernt.
- Der Chatbot besitzt weiterhin eine direkte Supabase-Anbindung, sofern Supabase konfiguriert ist.
- Die unechte hCaptcha-Darstellung wurde entfernt.
- Ausgewählte Dateien werden nicht mehr fälschlich als hochgeladen dargestellt.
- Beim Schadenformular wird klar erklärt, dass Dateien sicher nachgereicht werden müssen.
- Datenschutzlinks und Formulierung zur Verarbeitung der Angaben wurden verbessert.

### Supabase und technische Zuverlässigkeit

- Die Anwendung erkennt nun zuverlässiger, ob echte Supabase-Zugangsdaten vorhanden sind.
- Platzhalterwerte werden als Offline-Konfiguration erkannt.
- Bei fehlender Konfiguration bleibt die Anwendung nutzbar und bietet den E-Mail-Versand als Rückfalllösung an.
- Fehler bei der direkten Übertragung führen nicht mehr zu einer falschen Erfolgsmeldung.

### Barrierefreiheit und Bedienung

- Formularfelder erhielten bessere Labels und zugängliche Bezeichnungen.
- Schalter und mobile Navigation erhielten passende ARIA-Zustände.
- Der Chatbot kann mit der Escape-Taste geschlossen werden.
- Bewegungen werden bei `prefers-reduced-motion` stark reduziert.
- Das ADHS-Barrierefreiheitsprofil reduziert störende Animationen.
- Fokus, Lesbarkeit und mobile Bedienung verschiedener Overlays wurden verbessert.
- Der mobile Sticky-Bereich wurde so angepasst, dass er Inhalte nicht unnötig verdeckt.

### Performance

- Chatbot, Cookie-Banner, Barrierefreiheitsmenü, Seitenaktionen und Sticky-Banner werden verzögert geladen.
- Unnötige Preloader-Logik wurde entfernt.
- Nur die benötigten lateinischen Inter-Schriftstärken werden geladen.
- Bilder erhielten an passenden Stellen Lazy Loading oder asynchrones Decoding.
- Der zentrale JavaScript-Bundle-Anteil wurde deutlich reduziert:
  - vorher ungefähr 638 kB
  - jetzt ungefähr 381 kB

### Gestaltung und Inhalte

- Gemeinsame Farbwerte wurden als Tailwind-Tokens ergänzt.
- Die globale Überschreibung aller weißen Hintergründe wurde entfernt.
- Die globale Schriftgröße wurde auf einen lesbaren Browserstandard zurückgesetzt.
- Mehrere Texte wurden verständlicher und verantwortungsvoller formuliert.
- Unbelegte Garantien, künstliche Versprechen und falsche Erfolgsaussagen wurden reduziert.
- Externe Platzhalter-Profilbilder wurden entfernt.
- React und die bestehende Projektarchitektur wurden vollständig beibehalten.
- `ui-ux-pro-max` wurde als umfassender Ideen- und UX-Ratgeber für das Projekt freigegeben.
- Die vollständige Version mit Design-Datenbank und Suchskripten wurde lokal unter `.codex/skills/ui-ux-pro-max/` installiert.
- Glassmorphism und glasartige, stark transparente oder verschwommene Oberflächen wurden als feste Ausnahme ausgeschlossen.

### Code- und Dateibereinigung

- 16 eindeutig ungenutzte alte Dateien, Komponenten, Videos und Bildduplikate wurden entfernt.
- Nicht aktive Seiten für Dashboard und Admin-Login wurden entfernt.
- Die Routen `/dashboard` und `/login` leiten weiterhin auf die Startseite um.
- Ungenutzte Exporte wurden aus den jeweiligen `index.ts`-Dateien entfernt.
- Die Supabase-Grundlage wurde für eine spätere sichere Backend-Anbindung beibehalten.

## Durchgeführte Prüfungen

- [x] TypeScript-Prüfung mit `tsc -b`
- [x] ESLint-Prüfung
- [x] Vite-Produktions-Build
- [x] Prüfung auf problematische Git-Diffs
- [x] Browserprüfung ohne Konsolenfehler
- [x] Prüfung auf horizontales Überlaufen
- [x] Prüfung wichtiger Formulare und Datenschutzlinks
- [x] Prüfung der mobilen Navigation und Escape-Bedienung
- [x] Prüfung der Vertrauenszähler

Die echte Übertragung an das produktive Supabase-Projekt wurde absichtlich nicht ausgeführt, damit kein Testkontakt als echte Kundenanfrage gespeichert wird.

Für die Änderungen vom 14. Juni 2026 wurden TypeScript, ESLint, Vite-Build und
`git diff --check` erfolgreich ausgeführt. Die visuelle Browser-Stichprobe konnte in
der aktuellen Windows-Codex-Sitzung wegen einer lokalen Browser-Sandbox-Berechtigung
nicht gestartet werden.

## Noch sinnvoll zu erledigen

### Priorität 1: Vor einem produktiven Einsatz

- [ ] Supabase-Tabelle `leads` und ihre Spalten gegen `src/lib/anfragen.ts` prüfen.
- [ ] Row Level Security und Insert-Berechtigungen für öffentliche Anfragen sicher konfigurieren.
- [ ] Eine sichere serverseitige Spam-Schutzlösung einbauen, zum Beispiel echtes hCaptcha oder Turnstile.
- [ ] Rate Limiting für öffentliche Formulare und den Chatbot ergänzen.
- [ ] Formulare einmal kontrolliert mit einem gekennzeichneten Testkontakt gegen das echte Backend prüfen.
- [ ] Sicherstellen, dass keine geheimen API-Schlüssel als `VITE_*` im Browser ausgeliefert werden. Insbesondere darf ein Resend-API-Schlüssel nicht im Frontend verwendet werden.
- [ ] Datenschutztexte und Einwilligungen fachlich beziehungsweise rechtlich prüfen lassen.

### Priorität 2: Dateien und Kundenprozesse

- [ ] Einen echten, geschützten Datei-Upload für Schäden und Änderungen umsetzen.
- [ ] Dateitypen, Dateigrößen, Virenprüfung und Aufbewahrungsfristen festlegen.
- [ ] Für sensible Dokumente private Supabase-Storage-Buckets und zeitlich begrenzte Links verwenden.
- [ ] E-Mail-Benachrichtigungen serverseitig auslösen, sobald eine Anfrage eingeht.
- [ ] Einen nachvollziehbaren Bearbeitungsstatus für Kundenanfragen definieren.

### Priorität 3: Qualität und Wartbarkeit

- [ ] Automatisierte End-to-End-Tests mit Playwright für Navigation, Formulare und mobile Ansichten ergänzen.
- [ ] Neue Hero-Bereiche auf Desktop, Tablet und Smartphone visuell prüfen und Bildpositionen feinjustieren.
- [ ] Komponenten- beziehungsweise Integrationstests für die Anfrage-Übermittlungslogik ergänzen.
- [ ] Fehlerprotokollierung und Monitoring für fehlgeschlagene Übertragungen einrichten.
- [ ] README und technische Dokumentation an den aktuellen Supabase-Stand anpassen.
- [ ] Noch vorhandene große PNG-Bilder in WebP oder AVIF umwandeln und responsiv ausliefern.
- [x] Nicht aktive Dashboard- und Login-Seiten entfernt und ihre Routen auf die Startseite umgeleitet.
- [ ] Entscheiden, ob `/premium-test` und `/demo-one` integriert oder entfernt werden sollen.

### Priorität 4: Inhaltliche Feinarbeit

- [ ] Alle Aussagen zu Erfahrung, Kundenzahlen, Partnerzahlen und Leistungen mit echten Nachweisen abgleichen.
- [ ] Noch vorhandene starke Werbeformulierungen fachlich prüfen und gegebenenfalls abschwächen.
- [ ] Kontaktdaten, Impressum, Datenschutz und Erreichbarkeitsangaben abschließend abgleichen.
- [ ] SEO-Metadaten und strukturierte Daten für alle wichtigen Seiten vervollständigen.

## Empfohlene Reihenfolge

1. Supabase-Sicherheit, Spam-Schutz und echter Backend-Test
2. Geschützter Datei-Upload
3. Automatisierte End-to-End-Tests
4. Bildoptimierung
5. Rechtliche und inhaltliche Abschlussprüfung

## Hinweise für spätere Änderungen

- React 19, TypeScript, Vite und Tailwind CSS sollen beibehalten werden.
- Neue Änderungen sollen den lokalen Skill `.agents/skills/simply-switch-brand/SKILL.md` beachten.
- Bei UI/UX-Aufgaben darf `ui-ux-pro-max` sein vollständiges Ideenspektrum als Ratgeber einsetzen; Glassmorphism bleibt ausgeschlossen.
- Keine Erfolgsmeldung anzeigen, bevor eine Anfrage wirklich übertragen wurde.
- Keine vertraulichen Schlüssel in `VITE_*`-Variablen speichern.
- Diese Datei nach größeren Verbesserungen aktualisieren.
