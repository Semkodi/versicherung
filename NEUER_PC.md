# 🚀 Anleitung: Umzug auf den neuen PC & GitHub Bereinigung

Diese Anleitung erklärt Schritt für Schritt, wie du dein Projekt **vollständig und sicher** auf deinen neuen Computer umziehst und anschließend GitHub wieder sauber aufräumst.

---

## 🚀 1. Auf dem neuen PC einrichten & starten

### Voraussetzungen (falls noch nicht installiert):
1. **Node.js (LTS)**: [nodejs.org](https://nodejs.org)
2. **Git**: [git-scm.com](https://git-scm.com)
3. **Editor / Terminal** (z. B. VS Code, Cursor oder Terminal)

### Befehle im Terminal ausführen:

```bash
# 1. Repository auf den neuen PC klonen
git clone https://github.com/Semkodi/versicherung.git

# 2. In den Projektordner wechseln
cd versicherung

# 3. Alle Abhängigkeiten (node_modules) passend für das neue System installieren
npm install

# 4. Lokalen Entwicklungsserver starten
npm run dev
```

Unter `http://localhost:5173/versicherung/` (bzw. `http://localhost:5173`) läuft die Website nun 1:1 wie gewohnt!

---

## 🧹 2. Auf dem neuen PC: `.gitignore` wiederherstellen & GitHub bereinigen

Sobald alles auf deinem neuen PC heruntergeladen ist und funktioniert, kannst du die temporär hochgeladenen Build- und Cache-Ordner (`dist/`, `.vercel/`, etc.) wieder aus dem Git-Tracking entfernen.

### Schritt A: `.gitignore` wiederherstellen
Kopiere diesen Original-Inhalt wieder vollständig in deine [`.gitignore`](file:///.gitignore)-Datei:

```gitignore
# Logs
logs
*.log
npm-debug.log*
yarn-debug.log*
yarn-error.log*
pnpm-debug.log*
lerna-debug.log*

node_modules
dist
dist-ssr
*.local
.env
.env.*

# Editor directories and files
.vscode/*
!.vscode/extensions.json
.idea
.DS_Store
*.suo
*.ntvs*
*.njsproj
*.sln
*.sw?

.vercel
.agents/
.agent/
.codex/
.cursor/
.cursorrules
*.pdf
HOSTING.md

# Temporaere HTML-Snapshots & Reports
outputs/
simply.html
simply_desktop.html
simply_full.html
simply_node.html
lint_errors.txt
skills-lock.json
```

### Schritt B: Aus GitHub / Git-Tracking entfernen & hochladen
Führe danach diese Befehle im Terminal aus, um die temporär getrackten Build-Dateien aus GitHub zu entfernen (lokal auf deinem neuen PC bleiben sie natürlich erhalten):

```bash
# Cache für die temporär ignorierten Ordner aus Git entfernen
git rm -r --cached dist .vercel 2>/dev/null || true

# Änderungen committen und zu GitHub pushen
git add .gitignore NEUER_PC.md
git commit -m "chore: .gitignore wiederhergestellt und temporäre Build-Dateien aus Git entfernt"
git push origin main
```

---

## 📋 Übersicht der hochgeladenen Inhalte
- **Vollständiger Quellcode:** `src/`, `public/`, `supabase/`, Konfigurationsdateien (`vite.config.ts`, `tailwind.config.js`, etc.)
- **Dokumentation:** `AGENTS.md`, `BEFEHLE.md`, `README.md`, `NEUER_PC.md`
- **Temporär mit hochgeladen:** `dist/`, `.vercel/`, `outputs/`
- *(Hinweis: `node_modules` wird bei `npm install` auf dem neuen PC automatisch und perfekt passend für das jeweilige Betriebssystem erzeugt).*
