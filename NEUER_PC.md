# 🚀 Anleitung: Projekt auf neuen PC übertragen (Simply Switch)

Diese Anleitung erklärt Schritt für Schritt, wie du dein Projekt **vollständig, sicher und ohne Datenverlust** auf deinen neuen Computer umziehst.

---

## 💡 Wichtiger Hinweis zu GitHub & `node_modules`

Du brauchst **keine Angst** zu haben, dass Dateien fehlen, wenn `node_modules` in der `.gitignore` steht:
* **`node_modules`** enthält nur heruntergeladene Bibliotheken (über 200 MB und zehntausende Dateien). Wenn man diese auf GitHub pusht, verweigert GitHub oft den Upload wegen Dateigrößen-Limits oder es dauert ewig.
* Durch die vorhandene [`package.json`](file:///Users/semir/Desktop/Programmieren/webapp/Sven/versicherung/package.json) und [`package-lock.json`](file:///Users/semir/Desktop/Programmieren/webapp/Sven/versicherung/package-lock.json) reicht auf dem neuen PC ein einziger Befehl (`npm install`), und der neue Computer lädt exakt dieselben Bibliotheken in wenigen Sekunden passend für das neue Betriebssystem herunter.
* Alle deine eigenen Texte, Komponenten, Bilder, Videos und Styles werden auf GitHub gesichert.

---

## 🌟 Methode 1: Über GitHub (Empfohlen & Standard)

### Schritt 1: Auf dem ALTEN PC (Aktuellen Stand sichern & zu GitHub senden)

Führe im Terminal im Projektordner folgende Befehle aus:

```bash
# 1. Alle geänderten und neuen Dateien vormerken
git add .

# 2. Stand mit einer Nachricht festschreiben
git commit -m "Vollstaendiger Stand vor PC-Wechsel"

# 3. Zu GitHub hochladen
git push origin main
```

---

### Schritt 2: Auf dem NEUEN PC vorbereiten

Installiere auf deinem neuen Computer folgende Programme (kostenlos):
1. **Node.js** (LTS-Version): [nodejs.org](https://nodejs.org)
2. **Git**: [git-scm.com](https://git-scm.com)
3. **Editor** (z. B. VS Code, Cursor oder dein AI-Editor): [code.visualstudio.com](https://code.visualstudio.com)

---

### Schritt 3: Auf dem NEUEN PC das Projekt laden & starten

Öffne das Terminal / die Eingabeaufforderung auf dem neuen PC:

```bash
# 1. In deinen gewünschten Projekt-Ordner wechseln (z. B. Desktop/Projekte)
cd Desktop

# 2. Repository von GitHub herunterladen
git clone https://github.com/Semkodi/versicherung.git

# 3. In den Projektordner wechseln
cd versicherung

# 4. Alle Abhängigkeiten / node_modules automatisch installieren
npm install

# 5. Lokalen Entwicklungsserver starten
npm run dev
```

Sobald `npm run dev` läuft, öffnest du im Browser `http://localhost:5173` – deine Website läuft 1:1 wie vorher!

---

## 💾 Methode 2: 1-zu-1 Komplett-Umzug (USB-Stick / AirDrop / Cloud / ZIP)

Wenn du wirklich **alles** (inklusive lokaler Cache-Dateien, versteckter Agent-Konfigurationen usw.) ohne GitHub-Download übertragen möchtest:

1. **Alten PC:**
   - Kopiere den gesamten Ordner `versicherung` auf einen **USB-Stick** oder erstelle eine **ZIP-Datei**.
   *(Tipp: Wenn du den Ordner `node_modules` vorher weglässt oder löschst, kopiert es in 5 Sekunden statt 5 Minuten).*
2. **Neuen PC:**
   - Kopiere den Ordner auf deinen neuen PC (z. B. auf den Schreibtisch).
   - Öffne das Terminal im Ordner und tippe:
     ```bash
     npm install
     npm run dev
     ```

---

## 📋 Checkliste für den neuen PC

| Schritt | Status | Befehl / Aktion |
| :--- | :--- | :--- |
| **1. Node.js installiert** | [ ] | `node -v` im Terminal prüfen (sollte z.B. v20+ anzeigen) |
| **2. Git installiert** | [ ] | `git -v` im Terminal prüfen |
| **3. Code geklont** | [ ] | `git clone https://github.com/Semkodi/versicherung.git` |
| **4. Module installiert** | [ ] | `npm install` |
| **5. Server gestartet** | [ ] | `npm run dev` |

---

## ❓ Häufige Fragen

**Was ist mit meinen `.env` Umgebungsvariablen?**  
In diesem Projekt wird aktuell keine externe Datenbank (Supabase) benötigt. Die `.env` enthält keine geheimen Schlüssel, alles Notwendige ist direkt im Code vorhanden.

**Was ist, wenn ich auf dem neuen PC Änderungen mache?**  
Du kannst ganz normal mit `git add .`, `git commit -m "Deine Nachricht"` und `git push origin main` weiterarbeiten.
