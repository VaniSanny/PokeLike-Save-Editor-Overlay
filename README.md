# 🛠️ PokéLike Save Editor Overlay

Eine übersichtliche Chrome Extension, die ein interaktives In-Game-Overlay bereitstellt. Sie ermöglicht es, Spielstände, Einstellungen, Pokédex und Währungen im `localStorage` des PokéLike-Roguelikes direkt über eine strukturierte grafische Oberfläche im Browser zu bearbeiten.

![Poke Save Editor Overlay Screenshot](preview.png)

---

## ✨ Features

* 🔄 **On-Demand Overlay:** Ein- und Ausblenden des Editors über das Extension-Icon in der Chrome-Leiste.
* 🛡️ **Automatische Anti-Erkennung (`poke_save_dirty`):**
  * Der `localStorage`-Schlüssel `poke_save_dirty` wird beim Öffnen des Panels sowie nach jedem Speichervorgang in jedem Tab automatisch auf `0` erzwungen.
  * Zusätzlich läuft ein 500ms-Hintergrund-Intervall, um zu verhindern, dass das Spiel den Save-State während der Bearbeitung als manipuliert markiert.
* 🎛️ **Strukturiertes 6-Tab-Interface:**
  * **Team:** Editieren von Level, aktuellen/maximalen HP, Kampf-Stats und Pokémon-Spezies (Gen 1+2). Inklusive automatischer Typenabfrage via PokéAPI.
  * **Wirtschaft:** Anpassung von Pokédollar, Gesamtausgaben und den verdienten Orden (Badges).
  * **Fortschritt:** Editieren von Win-Streak, Elite-Siegen, Ruhmeshallen-Index, Nuzlocke-Historie, Trainer-Skin, Achievements und genutzten Starter-Pokémon.
  * **Dex:** Fülle oder resette den Pokédex sowie den Shiny-Pokédex mit einem Klick.
  * **Settings:** Dynamische UI-Generierung aus dem `poke_settings`-Objekt des Spiels (Checkboxen für Booleans, Eingabefelder für Zahlen und Texte).
  * **Raw:** Catch-All JSON-Editor für sämtliche `localStorage`-Schlüssel des Spiels (z. B. `poke_hall_of_fame`, `poke_endless_state`).

---

## 📦 Installation (Developer Mode)

Da diese Extension privat genutzt wird, kann sie über den Chrome-Entwicklermodus installiert werden:

1. **Repository herunterladen:** Klicke auf GitHub auf *Code* -> *Download ZIP* und entpacke den Ordner (oder klone es direkt per `git clone`).
2. **Erweiterungen öffnen:** Öffne Google Chrome und navigiere zu `chrome://extensions/`.
3. **Entwicklermodus aktivieren:** Schalte den Schalter **„Entwicklermodus“** oben rechts ein.
4. **Erweiterung laden:** Klicke oben links auf **„Entpackte Erweiterung laden“**.
5. **Ordner auswählen:** Wähle den entpackten Ordner `poke-save-editor` aus, der die `manifest.json` enthält.
6. **Anpinnen (optional):** Klicke auf das Puzzle-Symbol in deiner Chrome-Leiste und pinne den **Poke Save Editor** an.

---

## 🚀 Benutzung

1. Starte das Spiel **PokéLike** (auf `https://pokelike.xyz/`).
2. Klicke auf das **Poke Save Editor**-Icon in deiner Chrome-Leiste, um das Overlay einzublenden.
3. Wähle den gewünschten Tab aus (Team, Wirtschaft, Fortschritt, Dex, Settings, Raw).
4. Nimm deine Änderungen an den Werten vor und klicke auf **„...übernehmen“** bzw. **„Speichern“** unter dem jeweiligen Feld.
5. Klicke auf **💾 Reload** im Panel, um das Spiel neu zu laden, damit es den geänderten Speicherstand übernimmt.
6. Klicke erneut auf das Extension-Icon, um das Panel wieder auszublenden (das Anti-Erkennungs-Intervall stoppt dann automatisch).

---

## 🔒 Sicherheit & Berechtigungen

Die Erweiterung wurde mit Fokus auf minimalen Berechtigungen entworfen:
* **`activeTab`:** Ermöglicht den Zugriff auf die Seite nur dann, wenn der Benutzer explizit auf das Icon der Extension klickt.
* **`scripting`:** Erlaubt das Injizieren des Editor-Interface (`inject.js`) in den aktuellen Tab.
* Keine Hintergrundprozesse, kein Tracking, kein Sammeln von Nutzerdaten.

---

## ⚠️ Wichtige Hinweise

* **Stat-Berechnung:** Wenn nach einem Reload Werte wie die maximalen HP wieder auf den Standard zurückspringen, berechnet das Spiel diese vermutlich bei Spielaktionen neu aus den Basis-Werten (`baseStats`) und dem Level. Erhöhe in diesem Fall die Basis-Werte im Editor und das Level des Pokémon.
* **Raw-Tab Speicherung:** Der Raw-Tab speichert komplexe Objekte und Arrays als valides JSON zurück, während einfache Zahlen- oder Textwerte nativ als Klartext geschrieben werden.
* **Backup:** Es wird empfohlen, vor größeren Änderungen ein Backup deines `localStorage` zu exportieren, falls ein unvollständiger Spielstand gespeichert wird.
