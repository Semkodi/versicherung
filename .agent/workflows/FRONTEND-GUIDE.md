# Frontend Style Guide

> Dieser Guide definiert das visuelle Erscheinungsbild des Chatbots.
> Claude Code liest diese Datei automatisch und wendet die Regeln an.
> Ziel: Apple-level UI/UX. Smooth, polished, jedes Detail stimmt.

---

## Design-Philosophie

- **Apple-like.** Jede Animation, jeder Uebergang, jedes Micro-Interaction muss sich anfuehlen wie ein natives iOS-Element.
- **Buttery smooth.** 60fps ueberall. Keine Ruckler, keine Spruenge, keine harten Cuts.
- **Serioes, nicht langweilig.** Das ist ein Business-Tool das Freude macht.
- **Deutsch, nicht eingedeutscht.** Alle Texte von Anfang an auf Deutsch denken.
- **Mobile-first.** 70% der Besucher kommen vom Handy. Das muss sich anfuehlen wie eine native App.

## Farbsystem (Simply Switch)

Die Farben orientieren sich an der `tailwind.config.js` für ein konsistentes Premium-Gefühl.

### Hauptfarben
```css
--marke-primaer: #0253ee;    /* Strahlendes Blau — Vertrauen & Moderne */
--marke-sekundaer: #020A39;  /* Tiefes Navy — Premium-Hintergründe */
--marke-akzent: #0B154D;     /* Mittleres Navy — Karten-Hintergründe */
--marke-highlight: #FFBE36;  /* Gold — Akzente & Badges */
```

/* Die Branchenfarben entfallen, da das System auf die Versicherung optimiert ist */

### Neutrale Farben (fuer alle Branchen)

```css
/* Light Mode */
--bg: #ffffff;
--bg-subtle: #f8fafc;
--bg-muted: #f1f5f9;
--text: #0f172a;
--text-muted: #64748b;
--border: #e2e8f0;

/* Dark Mode */
--bg: #0f172a;
--bg-subtle: #1e293b;
--bg-muted: #334155;
--text: #f8fafc;
--text-muted: #94a3b8;
--border: #334155;
```

---

## Typografie

```css
/* System Font Stack — Apple-native Gefuehl, null externe Requests */
font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', system-ui, sans-serif;

/* KEINE Google Fonts ueber CDN. Wenn Custom Font gewuenscht:
   next/font/google (wird beim Build lokal eingebunden) */

/* Groessen */
--text-xs: 0.75rem;    /* 12px — Labels, Timestamps */
--text-sm: 0.875rem;   /* 14px — Chat-Nachrichten */
--text-base: 1rem;     /* 16px — Standard */
--text-lg: 1.125rem;   /* 18px — Ueberschriften klein */
--text-xl: 1.25rem;    /* 20px — Ueberschriften */
--text-2xl: 1.5rem;    /* 24px — Seitentitel */

/* Zeilenhoehe */
line-height: 1.6;      /* Fliesstext */
line-height: 1.2;      /* Ueberschriften */

/* Font Weight: Nur 2 Stufen — Regular (400) und Semibold (600) */
```

---

## Chat-Widget Design

### Trigger Button (unten rechts)

```
Position: fixed, bottom: 24px, right: 24px
Groesse: 60px x 60px (rund)
Farbe: var(--accent)
Icon: MessageCircle (Lucide), 24px, white

Shadow: 
  0 2px 8px rgba(0,0,0,0.08),
  0 8px 24px rgba(0,0,0,0.12)

Hover:
  transform: scale(1.08)
  shadow verstaerken
  transition: all 0.2s cubic-bezier(0.34, 1.56, 0.64, 1)  /* Leichter Bounce */

Active (gedrueckt):
  transform: scale(0.95)
  transition: 0.1s ease

Pulse-Animation (wenn noch nie geklickt):
  Subtiler Ring-Pulse alle 3 Sekunden
  Stoppt nach 3x oder nach erstem Klick
  
  @keyframes pulse-ring {
    0% { box-shadow: 0 0 0 0 rgba(var(--accent-rgb), 0.4) }
    70% { box-shadow: 0 0 0 12px rgba(var(--accent-rgb), 0) }
    100% { box-shadow: 0 0 0 0 rgba(var(--accent-rgb), 0) }
  }

Mobile: bottom: 20px, right: 20px
```

### Chat-Fenster oeffnen (die wichtigste Animation)

```
Das Fenster "waechst" aus dem Button heraus — wie iMessage oeffnen:

Oeffnen:
  initial:  { scale: 0, opacity: 0, originX: 1, originY: 1, borderRadius: 28 }
  animate:  { scale: 1, opacity: 1, borderRadius: 16 }
  transition: {
    type: "spring",
    damping: 28,
    stiffness: 350,
    mass: 0.8
  }
  
  Gleichzeitig: Button morpht zu Close-Icon (X)
  → Icon rotiert 90° rein, MessageCircle rotiert 90° raus
  → transition: 0.3s cubic-bezier(0.4, 0, 0.2, 1)

Schliessen:
  Umgekehrt, aber schneller (damping: 35, stiffness: 400)
  Fenster "schrumpft" zurueck in den Button

Backdrop (Mobile Fullscreen):
  Hintergrund dimmt sanft (opacity 0 → 0.3)
  transition: 0.3s ease
```

### Chat-Fenster Layout

```
Desktop:
  Position: fixed, bottom: 96px, right: 24px
  Groesse: 400px breit, 560px hoch (etwas groesser als Standard)
  Border-Radius: 16px
  Border: 1px solid var(--border)
  Shadow: 
    0 4px 16px rgba(0,0,0,0.06),
    0 16px 48px rgba(0,0,0,0.12)
  Background: var(--bg) mit backdrop-filter: blur(20px) saturate(180%)

Mobile:
  Position: fixed, inset: 0 (Fullscreen)
  Border-Radius: 0
  Safe-Area-Insets (iPhone Notch + Home Indicator)
  
Struktur:
  ┌─── Header (56px) ──────────────────┐
  │  [Avatar] Firmenname    [X Close]   │
  │  ● Online                           │
  ├─────────────────────────────────────┤
  │                                     │
  │  Chat-Nachrichten                   │
  │  (scrollbar, smooth scroll)         │
  │                                     │
  │  Auto-Scroll zu neuester Nachricht  │
  │  (aber User kann hochscrollen       │
  │   ohne dass es zurueckspringt)      │
  │                                     │
  ├─────────────────────────────────────┤
  │  [Eingabefeld]            [Send ↑]  │
  └─────────────────────────────────────┘
```

---

## Chat-Bubbles (das Herzsueck der UX)

### Bot-Nachricht erscheint

```
Phase 1: Typing Indicator (0.8-1.5s)
  Drei Dots in einer Bubble, links ausgerichtet
  Jeder Dot bounct versetzt (stagger: 0.15s)
  
  @keyframes typing-dot {
    0%, 60%, 100% { 
      transform: translateY(0);
      opacity: 0.4;
    }
    30% { 
      transform: translateY(-4px);
      opacity: 1;
    }
  }
  
  Dot-Groesse: 6px, Abstand: 4px
  Dot-Farbe: var(--text-muted)
  Bubble-Background: var(--bg-muted)
  
  Dauer: variiert je nach Nachrichtenlaenge
  - Kurze Antwort (< 50 Zeichen): 0.8s
  - Mittlere Antwort (50-150 Zeichen): 1.2s
  - Lange Antwort (> 150 Zeichen): 1.5s
  → Fuehlt sich an wie echtes Tippen

Phase 2: Typing Indicator verschwindet
  { opacity: 0, scale: 0.8, height: 0 }
  transition: 0.2s ease

Phase 3: Nachricht erscheint
  initial:  { opacity: 0, y: 8, scale: 0.95 }
  animate:  { opacity: 1, y: 0, scale: 1 }
  transition: {
    type: "spring",
    damping: 25,
    stiffness: 300
  }
  
  Text baut sich NICHT Buchstabe fuer Buchstabe auf
  (das ist ein Chat, kein Terminal — Nachricht erscheint komplett)
```

### User-Nachricht erscheint

```
Sofort, kein Typing Indicator (ist ja der User selbst)

initial:  { opacity: 0, y: 8, scale: 0.95 }
animate:  { opacity: 1, y: 0, scale: 1 }
transition: 0.15s ease-out

Send-Button Animation beim Klick:
  1. Button pulsiert kurz (scale 0.9 → 1.0)
  2. Icon "fliegt" nach oben raus (y: -4, opacity: 0)
  3. Checkmark erscheint kurz (0.3s)
  4. Send-Icon kommt zurueck
  
  → Gibt dem User Feedback: "Nachricht gesendet"
```

### Bubble-Styling

```
Bot-Nachricht:
  Background: var(--bg-muted)
  Border-Radius: 16px 16px 16px 4px  /* Spitze unten links */
  Padding: 12px 16px
  Max-Width: 85%
  Align: links
  Font: var(--text-sm), var(--text)
  
  Mehrzeilig: Line-Height 1.5
  Links/URLs: var(--accent), underline on hover

User-Nachricht:
  Background: var(--accent)
  Text: white
  Border-Radius: 16px 16px 4px 16px  /* Spitze unten rechts */
  Padding: 12px 16px
  Max-Width: 85%
  Align: rechts

Aufeinanderfolgende Nachrichten vom gleichen Sender:
  Reduzierter Abstand (4px statt 12px)
  Kein Avatar-Repeat
  Border-Radius passt sich an:
    Erste:  16px 16px 16px 4px
    Mitte:  4px 16px 16px 4px
    Letzte: 4px 16px 16px 16px
  → Wie iMessage Gruppierung

Timestamp:
  Farbe: var(--text-muted)
  Groesse: var(--text-xs)
  Erscheint erst bei Hover/Tap (nicht staendig sichtbar)
  Fade-in: 0.15s ease
```

---

## Spezial-Elemente im Chat

### Quick-Reply Buttons (Auswahlmoeglichkeiten)

```
Wenn der Bot Optionen anbietet (z.B. "Welches Anliegen?"):

Layout: Horizontal scrollbar, oder Grid bei > 3 Optionen
Jeder Button:
  Background: transparent
  Border: 1.5px solid var(--accent)
  Border-Radius: 12px
  Padding: 8px 16px
  Color: var(--accent)
  Font: var(--text-sm), font-weight: 500

Hover:
  Background: var(--accent-subtle)
  Border-Color: var(--accent)
  transition: 0.15s ease

Active:
  Background: var(--accent)
  Color: white
  Scale: 0.97
  
Nach Auswahl:
  Gewaehlter Button bleibt (accent filled)
  Andere Buttons faden aus (opacity 0, height 0)
  transition: 0.3s ease, stagger: 0.05s
  → Sieht aus wie die anderen "loesen sich auf"
```

### Zusammenfassungs-Karte (nach Qualifizierung)

```
Erscheint am Ende des Chats als spezielle Bubble:

┌─────────────────────────────────────┐
│  📋 Zusammenfassung                 │
│                                     │
│  Kategorie:    Heizungswartung      │
│  Dringlichkeit: ● Mittel            │
│  Name:          Max Mustermann      │
│  Kontakt:       max@example.de      │
│                                     │
│  "Ihre Anfrage wurde weitergeleitet.│
│   Wir melden uns innerhalb von 2h." │
│                                     │
│  [✓ Verstanden]                     │
└─────────────────────────────────────┘

Animation: Gleitet von unten rein mit leichtem Bounce
Background: var(--bg-subtle)
Border: 1px solid var(--border)
Border-Radius: 16px
Shadow: 0 2px 8px rgba(0,0,0,0.04)

Checkmark-Button:
  Nach Klick: Gruen pulsieren, dann Chat schliesst sich sanft
```

### Fortschrittsbalken (waehrend Qualifizierung)

```
Duenner Balken unter dem Header der zeigt wie weit der Chat ist:

Hoehe: 2px
Background: var(--accent)
Width: animiert von 0% bis 100%
transition: width 0.5s cubic-bezier(0.4, 0, 0.2, 1)

Schritte: Begruessung (20%) → Anliegen (40%) → Details (60%) → Kontakt (80%) → Fertig (100%)

Subtle, nicht aufdringlich. User merkt es kaum, aber es gibt unterbewusst Struktur.
```

---

## Eingabefeld

```
Resting State:
  Background: var(--bg-subtle)
  Border: 1.5px solid var(--border)
  Border-Radius: 24px (Pill-Shape, wie iMessage)
  Padding: 12px 48px 12px 16px (rechts Platz fuer Send-Button)
  Placeholder: "Schreiben Sie Ihre Nachricht..."
  Placeholder-Color: var(--text-muted)

Focus State:
  Border-Color: var(--accent)
  Shadow: 0 0 0 3px var(--accent-subtle)
  transition: 0.15s ease
  Placeholder verschwindet sanft (opacity 0)

Send-Button (im Eingabefeld, rechts):
  Groesse: 32px rund
  Background: var(--accent) wenn Text vorhanden, sonst var(--bg-muted)
  Icon: ArrowUp (Lucide), 18px
  
  Wenn Eingabefeld leer: Button ist grau, nicht klickbar
  Wenn Text getippt wird: Button "erwacht"
    → Background morpht von grau zu accent
    → transition: 0.2s ease
    → Leichter Scale-Pulse (1.0 → 1.05 → 1.0)
  
Autosize:
  Waechst mit bis max 4 Zeilen
  transition: height 0.15s ease
  Danach scroll innerhalb des Feldes
```

---

## Dashboard Design

### Layout

```
Desktop (>= 1024px):
  Sidebar (260px) + Content
  Sidebar:
    Background: var(--bg-subtle)
    Border-Right: 1px solid var(--border)
    Logo/Firmenname oben (Padding: 20px)
    Navigation-Items:
      Padding: 10px 16px
      Border-Radius: 8px
      Hover: Background var(--bg-muted)
      Active: Background var(--accent-subtle), Color var(--accent)
      transition: 0.15s ease
      Icon (20px) + Label

Tablet (768-1023px):
  Collapsed Sidebar (64px, nur Icons)
  Tooltip auf Hover (nach rechts, 0.3s delay)

Mobile (< 768px):
  Kein Sidebar
  Bottom-Navigation (3 Tabs): Anfragen, Statistik, Einstellungen
  Safe-Area padding-bottom
  Tab-Wechsel: Content slided horizontal (wie iOS Tabs)
```

### Anfragen-Liste

```
Jede Anfrage als Karte mit Micro-Interactions:

┌─────────────────────────────────────┐
│ [Kategorie-Badge]     vor 5 Min  🔴 │
│ Max Mustermann                      │
│ "Mir wurde letzte Woche..."         │
│ 📧 max@example.de  📱 0172...      │
└─────────────────────────────────────┘

Hover:
  Background: var(--bg-subtle)
  Transform: translateX(2px)  /* Subtiler Shift nach rechts */
  transition: 0.15s ease

Neue Anfrage erscheint:
  Slided von oben rein
  initial: { opacity: 0, y: -20, height: 0 }
  animate: { opacity: 1, y: 0, height: auto }
  transition: { type: "spring", damping: 25 }
  
  + Dezenter Glow-Effekt fuer 2 Sekunden
  box-shadow: 0 0 0 2px var(--accent-subtle)

Kategorie-Badge:
  Farbe je Kategorie (Pill-Shape, Border-Radius: 9999px)
  Font: var(--text-xs), font-weight: 600, uppercase, letter-spacing: 0.05em

Dringlichkeit:
  Punkt (8px) mit Farbe
  Hoch: Rot mit subtiler Pulse-Animation
  Mittel: Gelb, statisch
  Normal: Gruen, statisch

Status-Wechsel Animation:
  "Neu" → "In Bearbeitung" → "Erledigt"
  Linke Border-Farbe morpht (2px breit)
  Karte shuffled in der Liste nach unten wenn erledigt
  exit: { opacity: 0, x: 100 } (slided nach rechts raus)
```

### KPI-Leiste

```
4 Karten in einer Reihe (2x2 auf Mobile):

┌──────────┐ ┌──────────┐ ┌──────────┐ ┌──────────┐
│ 📬 Offen │ │ 📊 Heute │ │ ⏱ Ø Zeit │ │ ✅ Rate  │
│    12    │ │     4    │ │   1.2h   │ │   89%    │
└──────────┘ └──────────┘ └──────────┘ └──────────┘

Zahlen animieren beim Laden:
  CountUp-Animation von 0 zum Zielwert
  Dauer: 0.8s
  Easing: ease-out
  
  Dezimal-Werte (1.2h): Zaehlt in 0.1er Schritten
  Prozent (89%): Zaehlt in 1er Schritten

Karten:
  Background: var(--bg)
  Border: 1px solid var(--border)
  Border-Radius: 12px
  Padding: 16px
  Hover: Shadow verstaerken, subtle lift (translateY: -1px)
```

---

## Page Transitions

```
Seitenwechsel im Dashboard (zwischen Tabs):

Content faded sanft:
  exit:  { opacity: 0, y: 4 }
  enter: { opacity: 1, y: 0 }
  transition: 0.2s ease

AnimatePresence mit mode="wait" (kein Flackern)

Loading States:
  Skeleton-Animation (Shimmer von links nach rechts)
  Wie Apple News / iOS Loading States
  
  background: linear-gradient(
    90deg,
    var(--bg-muted) 25%,
    var(--bg-subtle) 50%,
    var(--bg-muted) 75%
  )
  background-size: 200% 100%
  animation: shimmer 1.5s infinite ease-in-out
```

---

## Micro-Interactions (die Details die es Apple-like machen)

### Online-Status Dot

```
Im Chat-Header neben dem Firmennamen:
  Gruener Dot (8px) mit sanftem Pulse
  
  @keyframes online-pulse {
    0%, 100% { opacity: 1; transform: scale(1); }
    50% { opacity: 0.7; transform: scale(1.3); }
  }
  animation: online-pulse 2s infinite ease-in-out
```

### Scroll-to-Bottom Button

```
Erscheint wenn User hochscrollt und neue Nachrichten kommen:
  Runder Button (36px) mit Pfeil nach unten
  Badge mit Anzahl neuer Nachrichten
  
  initial: { opacity: 0, scale: 0.8, y: 8 }
  animate: { opacity: 1, scale: 1, y: 0 }
  transition: 0.2s spring
  
  Nach Klick: Smooth scroll nach unten, Button faded aus
```

### Haptic-like Feedback (visuell)

```
Bei wichtigen Aktionen kurzes visuelles Feedback:
  - Lead als erledigt markieren: Gruener Flash (0.3s)
  - Neue Anfrage: Dezenter Shake des Notification-Icons
  - Fehler: Rotes Shake des Eingabefeldes (3px links-rechts, 0.3s)
  
  @keyframes shake {
    0%, 100% { transform: translateX(0); }
    25% { transform: translateX(-3px); }
    75% { transform: translateX(3px); }
  }
```

### Empty States

```
Wenn keine Anfragen da sind:
  Dezente Illustration (SVG, monochrom)
  "Noch keine Anfragen heute"
  "Der Chatbot laeuft — neue Anfragen erscheinen hier automatisch"
  
  Illustration: Subtle float-Animation
  @keyframes float {
    0%, 100% { transform: translateY(0); }
    50% { transform: translateY(-6px); }
  }
  animation: float 3s infinite ease-in-out
```

---

## Responsive Breakpoints

```css
sm: 640px    /* Grosses Handy */
md: 768px    /* Tablet */
lg: 1024px   /* Desktop */
xl: 1280px   /* Grosser Desktop */
```

**Chat-Widget:**
- < 640px: Fullscreen mit native-App-Feeling
- >= 640px: Floating Window

**Dashboard:**
- < 768px: Bottom-Tabs, Cards statt Tabelle
- >= 768px: Collapsed Sidebar
- >= 1024px: Full Sidebar

---

## Performance-Regeln

- **Framer Motion** fuer alle Animationen (GPU-beschleunigt)
- **will-change: transform** auf animierte Elemente
- **Keine Layout-Shifts:** Alle animierten Elemente haben feste Dimensionen oder nutzen absolute Positionierung
- **Reduced Motion:** `prefers-reduced-motion: reduce` → Alle Animationen aus, nur Fade-Ins behalten
- **Lazy Loading:** Chat-Widget Code erst laden wenn Button geklickt wird (Dynamic Import)

---

## Warnbanner auf Rechtsseiten (/impressum, /datenschutz, /agb)

Auf allen drei Rechtsseiten steht **ganz oben** (vor dem Content, nach dem Header) ein auffaelliger Warnhinweis. Er darf nicht uebersehen werden.

```
┌─────────────────────────────────────────────────────────┐
│ ⚠  Diese Angaben sind unvollstaendig.                   │
│    Sie muessen vor Go-Live vom Betreiber ausgefuellt    │
│    und anwaltlich geprueft werden.                      │
│    Automatisch generierte Vorlage — keine Rechtsberatung.│
└─────────────────────────────────────────────────────────┘
```

Styling:
- Background: `#fef3c7` (Light) / `#78350f` (Dark), Border-Left: 4px `#f59e0b`
- Border-Radius: 12px, Padding: 16px 20px
- Icon: `AlertTriangle` (Lucide), 20px, `#d97706`
- Font: var(--text-sm), Weight 500, Color: `#78350f` (Light) / `#fef3c7` (Dark)
- Margin-Bottom: 32px (deutlich abgesetzt vom Fliesstext)
- **Nicht dismissbar.** Kein X-Button. Bleibt bis der Entwickler ihn aus dem JSX entfernt (TODO-Kommentar).

## Icons

Nutze **Lucide React** (in shadcn/ui enthalten):

```
Chat: MessageCircle, Send, ArrowUp, Paperclip, X
Dashboard: LayoutDashboard, Inbox, BarChart3, Settings, Bell
Status: Clock, CheckCircle2, AlertCircle, XCircle
Kontakt: Mail, Phone, User, Building2
Navigation: ChevronRight, ChevronLeft, Menu, ArrowDown
```

---

## Do's and Don'ts

- **Mesh Gradients:** Nutze die `mesh-gradient` Klasse für Hintergründe.
- **Spring-Animations:** Nutze Framer Motion mit `type: "spring"` für alle UI-Elemente.
- **Dark Mode Support:** Alle Komponenten müssen auf Navy-Hintergrund perfekt lesbar sein.
