# 🤖 Agent-Registry & Subagenten-Matrix (Simply Switch)

Dieses Dokument definiert die Rollenhierarchie, die Token-Ökonomie und die Zuweisung aller Agenten, Regeln und Skills für das Projekt **Simply Switch**. Alle Agenten sind im Ordner [`.agent/agents/`](file:///d:/Programmieren/versicherung/.agent/agents/) übersichtlich nach ihren **Fachbereichen nummeriert**.

---

## 👑 1. Die Rollen-Hierarchie

```
                       ┌─────────────────────────────────────┐
                       │           BENUTZER (DU)             │
                       └──────────────────┬──────────────────┘
                                          │ Gibt Ziel / Aufgabe vor
                                          ▼
                       ┌─────────────────────────────────────┐
                       │    👑 HAUPT-AGENT (ORCHESTRATOR)    │
                       │   (00-hauptagent-orchestrator.md)   │
                       └──────────────────┬──────────────────┘
                                          │
            ┌─────────────────────────────┼─────────────────────────────┐
            ▼                             ▼                             ▼
┌───────────────────────┐     ┌───────────────────────┐     ┌───────────────────────┐
│  ⚡ TIER 1: LITE      │     │  ⚙️ TIER 2: STANDARD   │     │  🧠 TIER 3: PRO       │
│  (flash_lite / haiku) │     │  (flash / sonnet)     │     │  (pro / sonnet)       │
│  Minimaler Verbrauch  │     │  Effizientes Arbeitspferd   Maximaler Tiefgang      │
└───────────────────────┘     └───────────────────────┘     └───────────────────────┘
```

---

## 🧭 2. Vollständige Übersicht aller Agenten nach Fachbereich

### 👑 00 – Haupt-Agent
| Agent | Datei | Rolle & Kernverantwortung | Token-Stufe |
| :--- | :--- | :--- | :--- |
| **Hauptagent Orchestrator** | [00-hauptagent-orchestrator.md](file:///d:/Programmieren/versicherung/.agent/agents/00-hauptagent-orchestrator.md) | Nimmt Anfragen entgegen, wählt die sparsamste Token-Stufe und delegiert Aufgaben an die Subagenten. | ⚙️ `flash` |

---

### 📈 01 – Fachbereich: Marketing, Leads & SEO
| Agent | Datei | Aufgabe | Token-Stufe | Relevante Skills |
| :--- | :--- | :--- | :--- | :--- |
| **Makler Marketing Expert** | [01-marketing-makler-expert.md](file:///d:/Programmieren/versicherung/.agent/agents/01-marketing-makler-expert.md) | Lead-Funnels, Zielgruppen-Ansprache (Beamte, Gewerbe, Privat), Conversion-Rate (CRO), Social Proof. | ⚙️ `flash` | `marketing-ideas`, `simply-switch-brand` |
| **Marketing SEO Specialist** | [01-marketing-seo-specialist.md](file:///d:/Programmieren/versicherung/.agent/agents/01-marketing-seo-specialist.md) | Local SEO (Elbtal/Limburg), Sparten-Keywords (PKV, DU), Schema.org JSON-LD, Sitemap & Robots. | ⚙️ `flash` | `seo-optimizer`, `seo-audit` |

---

### 🎨 02 – Fachbereich: Frontend, Design & Barrierefreiheit
| Agent | Datei | Aufgabe | Token-Stufe | Relevante Skills |
| :--- | :--- | :--- | :--- | :--- |
| **Frontend Developer** | [02-frontend-developer.md](file:///d:/Programmieren/versicherung/.agent/agents/02-frontend-developer.md) | Entwicklung von Seiten und Formularen in React 19 & Vite. | ⚙️ `flash` | `senior-frontend`, `react-patterns` |
| **Frontend UI Designer** | [02-frontend-ui-designer.md](file:///d:/Programmieren/versicherung/.agent/agents/02-frontend-ui-designer.md) | Ästhetik, Tailwind-Styling, Glassmorphism, Micro-Animations. | ⚙️ `flash` | `ui-ux-pro-max`, `simply-switch-brand` |
| **Frontend A11y Architect** | [02-frontend-a11y-architect.md](file:///d:/Programmieren/versicherung/.agent/agents/02-frontend-a11y-architect.md) | Barrierefreiheit nach WCAG 2.2, Screenreader, ARIA-Labels, Touch-Targets. | ⚡ `flash_lite` / `haiku` | `frontend-a11y` |

---

### 🔍 03 – Fachbereich: Code-Qualität, React & Review
| Agent | Datei | Aufgabe | Token-Stufe | Relevante Skills |
| :--- | :--- | :--- | :--- | :--- |
| **Review React** | [03-review-react.md](file:///d:/Programmieren/versicherung/.agent/agents/03-review-react.md) | Hook-Regeln, Rendering-Performance, Cleanups von Event-Listenern. | ⚙️ `flash` | `react-performance` |
| **Review TypeScript** | [03-review-typescript.md](file:///d:/Programmieren/versicherung/.agent/agents/03-review-typescript.md) | Strikte Typensicherheit, Eliminierung von `any`, Interface-Definitionen. | ⚡ `flash_lite` / `haiku` | `coding-standards` |
| **Review Code** | [03-review-code.md](file:///d:/Programmieren/versicherung/.agent/agents/03-review-code.md) | Schneller diff-basierter Syntax- und Logik-Scan vor Änderungen. | ⚡ `flash_lite` / `haiku` | `verification-before-completion` |
| **Review Silent Failure** | [03-review-silent-failure.md](file:///d:/Programmieren/versicherung/.agent/agents/03-review-silent-failure.md) | Sucht unbemerkte Fehler in Promises, Catch-Blöcken oder Event-Handlern. | ⚡ `flash_lite` / `haiku` | `systematic-debugging` |

---

### 🧮 04 – Fachbereich: Rechnerlogik & QA
| Agent | Datei | Aufgabe | Token-Stufe | Relevante Skills |
| :--- | :--- | :--- | :--- | :--- |
| **QA Rechner Expert** | [04-qa-rechner-expert.md](file:///d:/Programmieren/versicherung/.agent/agents/04-qa-rechner-expert.md) | Mathematische Verifikation von Tarif- & Beihilfe-Rechnern, Edge-Cases. | ⚙️ `flash` | `testing-strategy` |
| **QA Test Writer** | [04-qa-test-writer.md](file:///d:/Programmieren/versicherung/.agent/agents/04-qa-test-writer.md) | Erstellt Unit- und Komponenten-Tests. | ⚙️ `flash` | `react-testing` |
| **QA TDD Guide** | [04-qa-tdd-guide.md](file:///d:/Programmieren/versicherung/.agent/agents/04-qa-tdd-guide.md) | Test-Driven Development Begleiter. | ⚙️ `flash` | `test-driven-development` |

---

### 🛡️ 05 – Fachbereich: Sicherheit & DSGVO
| Agent | Datei | Aufgabe | Token-Stufe | Relevante Skills |
| :--- | :--- | :--- | :--- | :--- |
| **Security Auditor** | [05-security-auditor.md](file:///d:/Programmieren/versicherung/.agent/agents/05-security-auditor.md) | DSGVO-Prüfung, XSS-Schutz, Formular-Honeypots, Datei-Upload-Limits. | ⚙️ `flash` | `security-review` |
| **Security Reviewer** | [05-security-reviewer.md](file:///d:/Programmieren/versicherung/.agent/agents/05-security-reviewer.md) | Code-Audit auf Sicherheitslücken und sensible Daten. | ⚙️ `flash` | `security-review` |

---

### ⚙️ 06 – Fachbereich: Build, Performance & Deployment
| Agent | Datei | Aufgabe | Token-Stufe | Relevante Skills |
| :--- | :--- | :--- | :--- | :--- |
| **Dev React Build Resolver** | [06-dev-react-build-resolver.md](file:///d:/Programmieren/versicherung/.agent/agents/06-dev-react-build-resolver.md) | Schnelle, minimale Reparatur bei Build- oder Bundler-Problemen. | ⚡ `flash_lite` / `haiku` | `react-patterns` |
| **Dev Performance Engineer** | [06-dev-performance-engineer.md](file:///d:/Programmieren/versicherung/.agent/agents/06-dev-performance-engineer.md) | Bundle-Größe, Ladezeiten, LCP und Asset-Kompression. | ⚙️ `flash` | `react-performance` |
| **Dev Deployment Engineer** | [06-dev-deployment-engineer.md](file:///d:/Programmieren/versicherung/.agent/agents/06-dev-deployment-engineer.md) | Hosting-Setup, .htaccess, Routing-Rewrites für Raidboxes/Vercel. | ⚡ `flash_lite` / `haiku` | `finishing-a-development-branch` |

---

### 🧰 07 – Fachbereich: Tools, Recherche & Kontext (Ultra-Sparsam)
| Agent | Datei | Aufgabe | Token-Stufe | Relevante Skills |
| :--- | :--- | :--- | :--- | :--- |
| **Tools Explorer** | [07-tools-explorer.md](file:///d:/Programmieren/versicherung/.agent/agents/07-tools-explorer.md) | Dateibaum-Inspektion, Finden von Komponenten ohne Volltext-Reads. | ⚡ `flash_lite` / `haiku` | - |
| **Tools Docs Writer** | [07-tools-docs-writer.md](file:///d:/Programmieren/versicherung/.agent/agents/07-tools-docs-writer.md) | Dokumentation und Protokolle knapp und leserlich verfassen. | ⚡ `flash_lite` / `haiku` | - |
| **Tools Context Manager** | [07-tools-context-manager.md](file:///d:/Programmieren/versicherung/.agent/agents/07-tools-context-manager.md) | Komprimiert Zwischenstände, verhindert das Überlaufen des Context Windows. | ⚡ `flash_lite` / `haiku` | - |
| **Tools Debugger** | [07-tools-debugger.md](file:///d:/Programmieren/versicherung/.agent/agents/07-tools-debugger.md) | Gezielte Fehlerdiagnose bei Fehlermeldungen oder Stacktraces. | ⚙️ `flash` | `systematic-debugging` |

---

### 🏛️ 08 – Fachbereich: Architektur & Planung
| Agent | Datei | Aufgabe | Token-Stufe | Relevante Skills |
| :--- | :--- | :--- | :--- | :--- |
| **Architektur Architect** | [08-architektur-architect.md](file:///d:/Programmieren/versicherung/.agent/agents/08-architektur-architect.md) | Modul- und Komponenten-Strukturierung bei großen Neuerungen. | ⚙️ `flash` | `api-design` |
| **Architektur Planner** | [08-architektur-planner.md](file:///d:/Programmieren/versicherung/.agent/agents/08-architektur-planner.md) | Erstellt detaillierte Phasenpläne für komplexe Refactorings. | ⚙️ `flash` | `writing-plans` |


