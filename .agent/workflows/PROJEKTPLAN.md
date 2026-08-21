# Projektplan: Simply Switch – Versicherungsexperte Sven Kegler

> Erstellt von Semir Borogovac
>
> WICHTIG: Die generierten Rechtstexte (Impressum, Datenschutz, AGB) sind Vorlagen
> und ersetzen keine anwaltliche Beratung. Lass sie vor dem Go-Live von einem
> Fachanwalt pruefen. Du bist selbst fuer die Richtigkeit verantwortlich.

Diesen Plan nutzt du zur Steuerung des Projekts "Simply Switch" (Beamtenversorgung).
Er definiert den Workflow für die Integration des KI-Chatbots und die Pflege der Website.

---

## Aktueller Implementierungsstand – 14. Juni 2026

Die öffentliche Website basiert weiterhin auf React 19, TypeScript, Vite, Tailwind CSS,
React Router und Framer Motion.

### Fertiggestellt

- Die Startseite besitzt einen automatischen Hero-Slider mit drei vollflächigen Bildern.
- Ein gemeinsamer Unterseiten-Hero im Startseiten-Design wurde erstellt und auf
  Privatkunden, Beamte, Gewerbekunden, Schaden melden, Termin vereinbaren,
  Rückruf anfordern, Änderungen mitteilen und Über uns angewendet.
- Die Abschnittshintergründe wechseln konsistent zwischen Weiß und Hellblau.
- Der Zielgruppenbereich der Startseite wurde mit passenden Bildern neu gestaltet.
- Eindeutig ungenutzte alte Komponenten, Medien, Dashboard und Admin-Login wurden entfernt.
- `/dashboard` und `/login` leiten aktuell auf die Startseite um.
- TypeScript, ESLint und Vite-Produktions-Build laufen fehlerfrei.

### Aktuell nicht produktiv

- Das frühere Admin-Dashboard und der Admin-Login sind nicht aktiv.
- `src/lib/anfragen.ts` und Supabase bilden eine technische Grundlage, sind aber noch
  nicht vollständig mit allen Formularseiten verbunden.
- Die Formulare arbeiten teilweise mit vorbereiteten E-Mail-Anfragen beziehungsweise Calendly.
- Die Route `/premium-test` ist ein eigenständiger Designentwurf und nicht die Hauptstartseite.

### Nächster sinnvoller Arbeitsblock

1. Neue Hero-Bereiche auf Desktop, Tablet und Smartphone visuell prüfen und Bildpositionen feinjustieren.
2. Große Hero- und Zielgruppen-PNGs in WebP oder AVIF umwandeln.
3. Produktive Formularübermittlung mit Supabase, Spam-Schutz und Rate Limiting umsetzen.
4. Geschützten Datei-Upload für Schadensmeldungen planen und umsetzen.
5. Rechtstexte, Inhalte, Metadaten und Leistungsversprechen abschließend prüfen.

---

## Was wir bauen

Eine **komplette Website** fuer dein Unternehmen:

**Die Seite:**
1. Professionelle Landing Page die deine Leistungen zeigt
2. Responsive Design (Desktop, Tablet, Handy)
3. Dark Mode
4. SEO-optimiert (Meta-Tags, sitemap.xml, robots.txt, llms.txt)

**Der Chatbot (Simply Switch Bot):**
5. KI-gesteuerter Chat der Besucher-Anfragen (z.B. PKV, DU, Beihilfe) qualifiziert
6. Beamten-spezifische Folgefragen (Status, Beihilfesatz, Vorerkrankungen grob)
7. Lead-Speicherung in Supabase + E-Mail-Versand via Resend

**Das Dashboard:**
8. Alle Anfragen auf einen Blick (Kategorie, Dringlichkeit, Status)
9. Chat-Verlauf pro Anfrage
10. KPIs (Offene Anfragen, Reaktionszeit, Abschlussrate)

**Die Rechtstexte:**
11. Impressum (§ 5 DDG)
12. Datenschutzerklaerung (Art. 13/14 DSGVO, alle Dienste aufgelistet)
13. AGB mit KI-Hinweis und Haftungsausschluss

Keine externen Fonts, kein Tracking, Daten auf deutschen Servern.

---

## Voraussetzungen

Was du brauchst bevor du startest:

| Was | Wo bekommst du es | Kosten |
|-----|-------------------|--------|
| **Node.js** (v18+) | nodejs.org | Kostenlos |
| **Claude Code** | claude.ai/code | Im Claude-Abo enthalten |
| **Supabase Account** | supabase.com | Kostenlos (bis 500MB) |
| **Anthropic API Key** *(oder OpenAI)* | console.anthropic.com / platform.openai.com | ~5€/Monat bei normalem Traffic — optional, nur wenn KI gewuenscht |
| **Vercel Account** | vercel.com | Kostenlos (Hobby) |
| **Resend Account** | resend.com | Kostenlos (bis 3.000 Mails/Monat) |

**Gesamtkosten: ~5€/Monat** (nur Anthropic API, Rest kostenlos im Free Tier)

---

## Schritt-fuer-Schritt Anleitung

### Phase 1: Status Quo & Vorbereitung
Das Projekt basiert auf **Vite + React**. Die Landing Page steht bereits.
Der Fokus liegt nun auf der Integration des Chat-Widgets und des Dashboards.

### Phase 2: Chatbot-Konfiguration
Claude stellt spezifische Fragen zur Beamtenversorgung:
- Zielgruppe: Beamte auf Widerruf, Probe, Lebenszeit.
- Themen: Private Krankenversicherung (PKV), Dienstunfähigkeit (DU), Diensthaftpflicht.
- Abteilungen: Lehramt, Polizei, Verwaltung, Justiz.

### Phase 2: Gespraech mit Claude (10 Minuten)

Claude wird dir mehrere Fragen stellen (Branche, Funktion, Daten, Kategorien, Dashboard, Firmendaten).
Zusaetzlich fragt Claude:
- **"Soll der Chatbot echte KI nutzen oder reicht ein regelbasierter Flow?"**
- Falls ja: **"Welcher Anbieter — Anthropic, OpenAI oder beides?"**

Je nach Antwort wird `.env.example` mit den passenden Keys (`ANTHROPIC_API_KEY` und/oder `OPENAI_API_KEY`) und optionalem `AI_PROVIDER=...` Switch befuellt. Ohne KI werden keine LLM-Keys angelegt und der Chat laeuft komplett schema-basiert.

Beantworte die Fragen so konkret wie moeglich:

**Beispiel Kanzlei:**
- Branche: "Kanzlei fuer Arbeitsrecht und Mietrecht"
- Funktion: "Anfragen qualifizieren, Dringlichkeit bewerten, an richtigen Anwalt weiterleiten"
- Daten: "Name, E-Mail, Telefon, kurze Beschreibung des Anliegens"
- Kategorien: "Arbeitsrecht, Mietrecht, Familienrecht, Erbrecht, Sonstiges"
- Dashboard: "Ja, mit Uebersicht aller Anfragen und Status"

**Beispiel Steuerberater:**
- Branche: "Steuerkanzlei, Schwerpunkt Unternehmer und Freiberufler"
- Funktion: "Erstgespraech-Qualifizierung, Unterlagen-Checkliste"
- Daten: "Name, E-Mail, Firmenname, Jahresumsatz-Range, Art der Anfrage"
- Kategorien: "Jahresabschluss, Steuererklaerung, Gruendung, Lohnbuchhaltung, Sonstiges"
- Dashboard: "Ja, mit Prioritaet und geschaetztem Aufwand"

**Beispiel Immobilienmakler:**
- Branche: "Immobilienmakler, Kauf und Miete"
- Funktion: "Suchprofil erfassen, Budget qualifizieren, passende Objekte vorschlagen"
- Daten: "Name, E-Mail, Telefon, Budget, gewuenschte Lage, Zimmeranzahl"
- Kategorien: "Kauf, Miete, Gewerbe, Kapitalanlage"
- Dashboard: "Ja, mit Suchprofilen und Matching"

### Phase 3: Agent baut (30-60 Minuten)

Nach dem Gespraech baut Claude die KOMPLETTE Anwendung:

**Website:**
1. Landing Page mit Hero, Leistungen, So-funktioniert's, Kontakt
2. Header + Footer (mit Rechtlinks auf jeder Seite)
3. Responsive Design + Dark Mode
4. SEO Meta-Tags, Open Graph, LocalBusiness Schema

**Chatbot:**
5. Chat-Widget (Apple-like, mit Typing Indicator, Quick-Replies)
6. API-Route fuer Chat + KI-Klassifizierung
7. Branchenspezifische Folgefragen

**Dashboard:**
8. Anfragen-Uebersicht mit KPIs
9. Detail-Ansicht mit Chat-Verlauf
10. Einstellungen (Texte aendern, Kategorien bearbeiten)

**Rechtstexte:**
11. /impressum — mit den Daten die du genannt hast (**§ 5 DDG**, nicht mehr TMG — DDG hat TMG seit Mai 2024 abgeloest)
12. /datenschutz — alle Dienste aufgelistet, DPA-Links enthalten (KI-Anbieter nur wenn tatsaechlich genutzt)
13. /agb — mit KI-Hinweis (nur bei KI-Nutzung) und Haftungsausschluss

**Auf allen drei Rechtsseiten steht ganz oben ein auffaelliger Warnbanner:**
> ⚠️ "Diese Angaben sind unvollstaendig und muessen vor Go-Live vom Betreiber ausgefuellt und anwaltlich geprueft werden."

Der Banner bleibt drin, bis du ihn bewusst entfernst.

**SEO & Crawling:**
14. robots.txt (blockiert Dashboard und API)
15. sitemap.xml (alle oeffentlichen Seiten)
16. llms.txt (fuer ChatGPT, Perplexity, Claude)

**Konfiguration:**
17. .env.example mit allen Variablen + Kommentaren
18. Supabase Schema + Seed-Daten (ohne personalisierte Daten)

Du musst dabei NICHTS tun. Claude baut, du schaust zu.

### Phase 4: Einrichten (15 Minuten)

1. **Supabase Projekt erstellen** (Region: Frankfurt!)
2. **SQL ausfuehren** (Claude gibt dir das Schema)
3. **.env.local ausfuellen** (API Keys eintragen)
4. **Testen:** `npm run dev` → localhost:3000
5. **Deployen:** `npx vercel` → Live in 2 Minuten

### Phase 5: Anpassen (optional, 30 Minuten)

Sag Claude:
- "Aendere die Farben zu [deine Markenfarben]"
- "Fuege eine Kategorie [XY] hinzu"
- "Aendere den Begrüssungstext zu [XY]"
- "Ich will eine SMS-Benachrichtigung statt E-Mail"

Claude passt alles an. Du tippst nichts.

---

## Architektur (fuer Interessierte)

```
Besucher                    Dein Server                  Externe Dienste
  |                             |                              |
  |  Chattet im Widget          |                              |
  | --------------------------> |                              |
  |                             |  Speichert Nachricht         |
  |                             | ---------> Supabase (Frankfurt)
  |                             |                              |
  |                             |  Klassifiziert (nur Kategorie)|
  |                             | ---------> Anthropic API     |
  |                             |  (kein Freitext, kein Name)  |
  |                             |                              |
  |                             |  Benachrichtigt Betreiber    |
  |                             | ---------> Resend (E-Mail)   |
  |                             |                              |
  |  Bot antwortet              |                              |
  | <-------------------------- |                              |
  |                             |                              |
  
Betreiber
  |
  |  Oeffnet Dashboard
  | --------------------------> Supabase (Echtzeit-Updates)
  |  Sieht alle Anfragen
  |  Markiert als "bearbeitet"
  |  Antwortet per E-Mail/Telefon
```

**Wichtig:** Der Freitext des Besuchers geht NIE an die KI-API. Nur eine Zusammenfassung/Kategorie.

---

## Branchenbeispiele

Dieser Chatbot funktioniert fuer jede Branche. Du musst nur die Kategorien und Folgefragen anpassen:

| Branche | Kategorien | Typische Folgefragen |
|---------|-----------|---------------------|
| **Kanzlei** | Arbeitsrecht, Mietrecht, Familienrecht, Erbrecht | Dringlichkeit, bestehender Anwalt, Rechtsschutz vorhanden |
| **Steuerberater** | Jahresabschluss, ESt, USt, Gruendung, Lohn | Rechtsform, Jahresumsatz, Mitarbeiterzahl |
| **Immobilienmakler** | Kauf, Miete, Gewerbe, Kapitalanlage | Budget, Lage, Zimmer, Einzugstermin |
| **Handwerker** | Heizung, Sanitaer, Klima, Wartung, Notfall | Adresse, Wunschtermin, Beschreibung, Fotos |
| **Arztpraxis** | Terminanfrage, Rezept, Befund, Ueberweisung | Versicherung (GKV/PKV), Symptome (grob), Wunschtermin |
| **Coaching/Beratung** | Erstgespraech, Paket-Anfrage, Frage zu Angebot | Budget, Ziel, Timeline, bisherige Erfahrung |
| **Hausverwaltung** | Schaden, Nebenkostenabrechnung, Mietvertrag | Objekt, Wohnungsnummer, Dringlichkeit |

---

## Kosten im Betrieb

| Posten | Kosten/Monat | Anmerkung |
|--------|-------------|-----------|
| Supabase | 0€ | Free Tier bis 500MB + 50.000 Requests |
| Vercel | 0€ | Hobby Tier fuer 1 Projekt |
| Anthropic API | ~5-15€ | ~0,01€ pro Chat-Session |
| Resend | 0€ | Bis 3.000 Mails/Monat kostenlos |
| Domain | ~1€/Monat | Optional, Vercel-Subdomain geht auch |
| **Gesamt** | **~5-15€** | Bei bis zu 1.000 Chats/Monat |

Ab ~1.000 Chats/Monat rechnet sich Supabase Pro (25$/Mo) fuer bessere Performance.

---

## Naechste Schritte

Die ursprünglichen Einrichtungsschritte sind abgeschlossen. Für die weitere Arbeit gilt
der Abschnitt **„Aktueller Implementierungsstand – 14. Juni 2026“** am Anfang dieser Datei.

---

## Vor dem Go-Live

- [ ] Rechtstexte (Impressum, Datenschutz, AGB) von einem Fachanwalt pruefen lassen
- [ ] Platzhalter ([BITTE ERGAENZEN]) mit echten Daten ersetzen
- [ ] AVVs bei allen Anbietern akzeptieren (Links in der Datenschutzerklaerung)
- [ ] Einmal komplett durchtesten (Chat starten, Lead anlegen, E-Mail pruefen, Dashboard checken)

---

> Erstellt von Semir Borogovac
