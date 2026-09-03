---
description: Anweisungen für den Agenten zur Verwendung und Installation von UI-Komponenten aus der 21st.dev Komponenten-Registry
globs: src/komponenten/**/*.tsx, src/seiten/**/*.tsx
---
# 📦 UI-Komponenten über 21st.dev Registry beziehen

Wenn in React-Komponenten oder Seiten neue UI-Komponenten benötigt werden (z. B. Formular-Inputs, Knöpfe, Modals, Banner, Kacheln), darf der Agent diese nicht eigenmächtig neu programmieren, sofern sie in der Registry vorhanden sind.

## Installation
Führe folgenden Befehl aus, um Komponenten in das Projekt einzufügen:

```bash
npx @21st-dev/registry add @simply-switch/<component-name>?api_key=$API_KEY_21ST
```

Stelle sicher, dass du den Dateipfad nach der Installation an unsere Verzeichnisstruktur anpasst (Komponenten landen standardmäßig in `src/components/ui/`, passe diese ggf. auf `src/komponenten/ui/` an).

## Veröffentlichung
Neue, wiederverwendbare UI-Komponenten werden nach Freigabe durch den Benutzer wie folgt in die Registry hochgeladen:

```bash
npx @21st-dev/registry publish ./src/komponenten/ui/<filename>.tsx --private --team simply-switch
```
