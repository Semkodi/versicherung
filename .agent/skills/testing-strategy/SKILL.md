---
name: testing-strategy
description: Design test strategies and test plans. Trigger with "wie testen wir", "Teststrategie für", "Tests schreiben für", "Testplan", "welche Tests brauchen wir".
---

# Testing Strategy

Effektive Teststrategie: Balance zwischen Abdeckung, Geschwindigkeit und Wartungsaufwand.

## Test-Pyramide

```
        /  E2E  \         wenige, langsam, hohe Aussagekraft
       / Integration \     einige, mittlere Geschwindigkeit
      /    Unit Tests  \   viele, schnell, fokussiert
```

## Strategie je Komponententyp

- **API-Endpunkte**: Unit-Tests für Business-Logik, Integrationstests für HTTP-Layer
- **Frontend (React/Expo)**: Component-Tests, Interaktions-Tests, kritische User-Flows
- **Supabase/DB-Zugriff**: Eingabevalidierung, Transformationslogik, Idempotenz bei Retries

## Was abdecken

Fokus: geschäftskritische Pfade, Fehlerbehandlung, Edge Cases, Sicherheitsgrenzen (Auth, Formulare), Datenintegrität.

Überspringen: triviale Getter/Setter, Framework-Code, Einmal-Skripte.

## Output

Testplan mit: was getestet wird, Testart pro Bereich, Abdeckungsziele, Beispiel-Testfälle. Lücken in bestehender Abdeckung benennen.
