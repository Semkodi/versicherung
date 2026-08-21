# 🛠️ Verfügbare Befehle & Tools

Diese Datei gibt dir eine Übersicht über alle nützlichen Befehle, die du im Chat oder in der lokalen Entwicklung verwenden kannst.

---

## 💬 Slash-Befehle (im Chat verwenden)
Diese Befehle kannst du mir jederzeit direkt im Chat schreiben, um fortgeschrittene Workflows zu starten:

*   **`/grill-me`**  
    *   **Zweck:** Startet ein interaktives Interview. Ich werde dir gezielte Fragen stellen, um Designentscheidungen, Funktionen oder Unklarheiten abzustimmen, bevor wir mit der Implementierung beginnen.
    *   **Wann nutzen?** Wenn wir neue, komplexe Features planen und du genaue Vorstellungen abstimmen möchtest.

*   **`/goal`**  
    *   **Zweck:** Beauftragt mich mit einem langfristigen, komplexen Ziel. Ich arbeite dann extra gründlich und so lange am Stück, bis das Ziel vollständig und fehlerfrei erreicht ist.
    *   **Wann nutzen?** Für große Umbauten oder die komplette Implementierung neuer Features über Nacht.

*   **`/schedule`**  
    *   **Zweck:** Richtet einen zeitgesteuerten Timer oder einen wiederkehrenden Hintergrund-Task (Cron-Job) ein.
    *   **Wann nutzen?** Wenn du z. B. regelmäßige Kontrollen oder automatische Tests zu bestimmten Zeiten laufen lassen möchtest.

---

## 💻 Projekt-Befehle (im Terminal ausführen)
Diese Befehle werden im Hauptverzeichnis des Projekts (`/Users/semir/Developer/versicherung`) verwendet:

*   **`npm run dev`**  
    *   **Zweck:** Startet den lokalen Vite-Entwicklungsserver.
    *   **Adresse:** `http://localhost:5173/versicherung/` (mit Hot-Reloading).

*   **`npm run build`**  
    *   **Zweck:** Kompiliert den TypeScript-Code und erstellt ein optimiertes Produktions-Build im `dist`-Ordner.

*   **`npm run preview`**  
    *   **Zweck:** Startet einen lokalen Server, um das fertige Produktions-Build vor dem Deployment zu testen.

*   **`npm run lint`**  
    *   **Zweck:** Führt ESLint aus, um potenzielle Fehler, Stilprobleme oder Performance-Verstöße im Code zu finden.

---

## 🗄️ Supabase-Befehle (Datenbankverwaltung)
Da das Projekt Supabase für die Lead-Erfassung nutzt, sind hier nützliche CLI-Befehle:

*   **`npx supabase login`**  
    *   **Zweck:** Meldet dich bei deinem Supabase-Konto an.

*   **`npx supabase init`**  
    *   **Zweck:** Initialisiert die Supabase-Konfiguration im lokalen Projektordner.

*   **`npx supabase db remote commit`**  
    *   **Zweck:** Zieht die aktuellen Schemata aus deiner Live-Datenbank in das lokale Projekt.
