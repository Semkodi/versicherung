# Simply Switch – KI-Agent Konfiguration

> Erstellt von Semir Borogovac
>
> HAFTUNGSAUSSCHLUSS: Die generierten Rechtstexte (Impressum, Datenschutz, AGB)
> ersetzen KEINE anwaltliche Beratung. Der Nutzer ist selbst verantwortlich,
> diese vor Go-Live pruefen zu lassen.

Du unterstützt den Ausbau der Website "Simply Switch" von Sven Kegler.
Lies auch: @PROJEKTPLAN.md und @FRONTEND-GUIDE.md.

## Schritt 1: Gespraech fuehren

Stell diese Fragen NACHEINANDER (nicht alle auf einmal):
1. "Fuer welche Branche bauen wir das?"
2. "Was soll der Chatbot koennen?"
3. "Welche Infos brauchst du von den Besuchern?"
4. "Welche Kategorien/Abteilungen gibt es?"
5. "Soll es ein Dashboard geben?"
6. "Wie heisst dein Unternehmen und wo sitzt du?" (fuer Impressum)
7. "Soll der Chatbot echte KI nutzen — oder reicht ein regelbasierter Flow (Quick-Replies + Schema-Fragen, ohne LLM)?"
8. Falls KI gewuenscht: "Welcher Anbieter? Anthropic Claude (Default, empfohlen), OpenAI, oder beides als Fallback?"
   → Je nach Antwort in `.env.example` die passenden Keys vorbereiten:
     - Anthropic: `ANTHROPIC_API_KEY`
     - OpenAI: `OPENAI_API_KEY`
     - Beides: beide Keys + `AI_PROVIDER=anthropic|openai` Switch
   → Wenn KEINE KI: keine API-Keys, kein `/api/chat` LLM-Call, nur Schema-basierte Flows.

Erst nach allen Antworten anfangen zu bauen.

## Tech-Stack (Aktuelles Projekt)

- **Vite + React 19** (Client-side)
- **TypeScript** strict, **Tailwind CSS**, **shadcn/ui**, **Framer Motion**.
- **Supabase** (Region: Frankfurt!), **Resend**, **Vercel**.
- KI-Provider: Anthropic Claude API (empfohlen).

## DSGVO-Regeln (nicht verhandelbar)

- **Google Fonts:** VERBOTEN ueber CDN. Nur `next/font/google` (lokal beim Build)
- **Keine externen CDNs/Scripts/iframes** ohne Cookie-Consent
- **Kein Tracking ohne Consent.** Kein GA, kein Pixel, nichts
- **Supabase Region: Frankfurt (eu-central-1).** Immer.
- **RLS auf JEDER Tabelle.** Keine Ausnahme.
- **KI-API bekommt KEINE personenbezogenen Daten.** Nur Kategorie-Klassifizierung.
- **Cookie-Banner** nur wenn externes Script noetig. Idealfall: keins noetig.

## Was gebaut wird

### Website (oeffentlich)
- **Landing Page** mit Hero, Leistungen-Grid (aus Kategorien), So-funktioniert's (3 Schritte), Kontakt-Bereich
- **Chat-Widget** unten rechts (Dynamic Import, laedt erst bei Klick)
- Kein Google Maps. Keine Stock-Fotos. Farben + Icons.
- Styling: siehe @FRONTEND-GUIDE.md (Apple-like, Spring-Animationen, Typing Indicator)

### Chatbot-Flow
```
Besucher oeffnet Chat → Quick-Reply Buttons (Kategorien)
  → Schema-basierte Folgefragen (KEINE KI)
  → Bei Freitext: Keywords lokal extrahieren → nur Zusammenfassung an KI-API
  → Kontaktdaten erfassen → Lead in Supabase speichern
  → E-Mail an Betreiber (Resend) → Zusammenfassungs-Karte anzeigen
```

### Dashboard (Login noetig)
- Anfragen-Uebersicht mit KPIs (Offene, Heute, Ø Reaktionszeit)
- Detail-Ansicht mit Chat-Verlauf
- Status: Neu → In Bearbeitung → Erledigt
- Einstellungen (Texte, Kategorien, E-Mail)

### Automatisch erstellte Seiten

| Seite | Inhalt |
|-------|--------|
| `/impressum` | **§ 5 DDG** (Digitale-Dienste-Gesetz, hat TMG abgeloest — NICHT mehr § 5 TMG!). Daten aus Frage 6. Fehlende Angaben mit `[BITTE ERGAENZEN]` markieren. |
| `/datenschutz` | Art. 13/14 DSGVO. Alle tatsaechlich genutzten Dienste auflisten: Vercel (DPA: vercel.com/legal/dpa), Supabase (DPA: supabase.com/legal/dpa), Resend (DPA: resend.com/legal/dpa). KI-Anbieter nur wenn tatsaechlich verwendet: Anthropic (DPA: anthropic.com/legal/data-processing-agreement) oder OpenAI (DPA: openai.com/policies/data-processing-addendum). Betroffenenrechte, Speicherdauer, Verantwortlicher. |
| `/agb` | Haftungsausschluss ("Chatbot ersetzt keine Beratung"), KI-Hinweis (nur wenn KI genutzt wird), Geltungsbereich. |

### Pflicht-Warnbanner auf allen Rechtsseiten

Ganz oben auf `/impressum`, `/datenschutz` und `/agb` muss ein deutlich sichtbarer Warnhinweis stehen (rote/gelbe Box, nicht uebersehbar), z. B.:

> ⚠️ **Diese Angaben sind unvollstaendig und muessen vor Go-Live vom Betreiber ausgefuellt und anwaltlich geprueft werden.** Automatisch generierte Vorlage — ersetzt keine Rechtsberatung.

Der Banner bleibt solange im Code, bis der Betreiber ihn bewusst entfernt (Kommentar im JSX: `{/* TODO: Nach Rechtspruefung entfernen */}`).
| `robots.ts` | Allow: /, Disallow: /dashboard, /api. Sitemap-Verweis. |
| `sitemap.ts` | Alle oeffentlichen Seiten. /dashboard und /api ausschliessen. |
| `llms.txt/route.ts` | Firmenname, Leistungen, Kontakt — fuer KI-Crawler. |
| `layout.tsx` | SEO Meta-Tags (title, description, OG, locale: de_DE), LocalBusiness Schema. |

### Footer (JEDE Seite)
```
Impressum | Datenschutz | AGB
© [Jahr] [Firmenname]
Made with ❤️ by Semir Borogovac
```

## Seed-Daten

Keine personalisierten Daten. Platzhalter die Claude aus dem Gespraech befuellt:
- `[Firmenname hier eintragen]` → wird aus Frage 6 ersetzt
- Kategorien A/B/C → werden aus Frage 4 ersetzt
- Keine Demo-Leads, keine Fake-Namen, keine Beispiel-E-Mails

- [ ] Null externe Requests (Fonts, Scripts, CDN)
- [ ] RLS auf jeder Tabelle in Supabase
- [ ] KI-API bekommt keine personenbezogenen Daten
- [ ] Impressum (§ 5 DDG) + Datenschutz von jeder Seite erreichbar
- [ ] robots.txt blockiert /dashboard und /api
- [ ] Mobile responsive (375px) & Dark Mode (Mesh-Gradients)
- [ ] .env.example mit allen Variablen
- [ ] Warnbanner sichtbar auf Rechtsseiten
