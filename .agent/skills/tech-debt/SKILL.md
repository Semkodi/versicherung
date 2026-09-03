---
name: tech-debt
description: Identify, categorize, and prioritize technical debt. Trigger with "technische Schulden", "was sollten wir refactoren", "Code-Qualität", "Wartungsrückstand".
---

# Tech Debt Management

Technische Schulden systematisch erfassen, kategorisieren, priorisieren.

## Kategorien

| Typ | Beispiele | Risiko |
|---|---|---|
| **Code-Schuld** | duplizierte Logik, magische Zahlen, schlechte Abstraktionen | Bugs, langsame Entwicklung |
| **Architektur-Schuld** | falscher Datenspeicher, monolithisch wo Trennung nötig wäre | Skalierungsgrenzen |
| **Test-Schuld** | niedrige Abdeckung, flaky Tests | Regressionen gehen live |
| **Dependency-Schuld** | veraltete Libraries, unmaintained Packages | Sicherheitslücken |
| **Doku-Schuld** | fehlende/veraltete READMEs | Einarbeitungsaufwand |
| **Infra-Schuld** | manuelle Deploys, kein Monitoring | Ausfälle, langsame Recovery |

## Priorisierung

Pro Item bewerten:
- **Impact**: wie sehr bremst es aus? (1-5)
- **Risiko**: was passiert, wenn nicht behoben? (1-5)
- **Aufwand**: wie schwer zu fixen? (1-5, invertiert)

Priorität = (Impact + Risiko) × (6 − Aufwand)

## Output

Priorisierte Liste mit Aufwandsschätzung, Begründung, und einem Umsetzungsplan, der sich neben Feature-Arbeit einschieben lässt.
