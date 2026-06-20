# 🛠️ PokéLike Save Editor Overlay

Eine übersichtliche Chrome Extension, die ein interaktives In-Game-Overlay bereitstellt. Sie ermöglicht es, Spielstände (`poke_current_run`) und Währungen (`poke_pokedollars`) im `localStorage` des PokéLike-Roguelikes direkt über eine grafische Oberfläche im Browser zu bearbeiten.

![Poke Save Editor Overlay Screenshot](preview.png)

---

## ✨ Features

* 🔄 **On-Demand Overlay:** Ein- und Ausblenden des Editors über das Extension-Icon in der Chrome-Leiste.
* 🎛️ **Team-Slot-Wahl:** Schnelles Umschalten zwischen allen Pokémon deines aktuellen Teams.
* 🧬 **Spezies-Wechsel:** Tausche Pokémon gegen beliebige Spezies der Generationen 1 und 2 aus. Typen und Sprites werden automatisch über die PokéAPI nachgeladen.
* 📈 **Stat-Editor:** Editiere Level, aktuelle HP, maximale HP, ATK, DEF, Speed, Special und Sp.Def deines Teams.
* ⚡ **Max-All Option:** Setzt alle Kampf-Stats des gewählten Pokémon mit einem Klick auf das Maximum (255) und die HP auf 9999.
* 💰 **Geld-Editor:** Passe dein Pokédollar-Guthaben direkt an.
* 💾 **Smart Reload:** Direkter Reload-Button im Panel, um das Spiel neu zu laden und den geänderten Save im `localStorage` sofort zu aktivieren.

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
3. Wähle das gewünschte Pokémon im Dropdown aus.
4. Nimm deine Änderungen an den Werten vor und klicke auf **„Stats übernehmen“** oder **„Spezies übernehmen“**.
5. Trage dein gewünschtes Guthaben ein und klicke auf **„Geld übernehmen“**.
6. Klicke auf **💾 Reload** im Panel, um das Spiel neu zu laden, damit es den geänderten Speicherstand übernimmt.
7. Klicke erneut auf das Extension-Icon, um das Panel wieder auszublenden.

---

## 🔒 Sicherheit & Berechtigungen

Die Erweiterung wurde mit Fokus auf minimalen Berechtigungen entworfen:
* **`activeTab`:** Ermöglicht den Zugriff auf die Seite nur dann, wenn der Benutzer explizit auf das Icon der Extension klickt.
* **`scripting`:** Erlaubt das Injizieren des Editor-Interface (`inject.js`) in den aktuellen Tab.
* Keine Hintergrundprozesse, kein Tracking, kein Sammeln von Nutzerdaten.

---

## ⚠️ Wichtige Hinweise

* **Stat-Berechnung:** Wenn nach einem Reload Werte wie die maximalen HP wieder auf den Standard zurückspringen, berechnet das Spiel diese vermutlich bei Spielaktionen neu aus den Basis-Werten (`baseStats`) und dem Level. Erhöhe in diesem Fall die Basis-Werte im Editor und das Level des Pokémon.
* **Backup:** Es wird empfohlen, vor größeren Änderungen ein Backup deines `localStorage` zu exportieren (über die Browsereinstellungen oder die In-Game-Settings), falls ein unvollständiger Spielstand gespeichert wird.
