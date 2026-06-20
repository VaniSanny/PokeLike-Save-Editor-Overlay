# Changelog - Poke Save Editor

Alle wichtigen Änderungen an dieser Chrome Extension werden in dieser Datei dokumentiert.

---

## [1.1] - 2026-06-20

### Hinzugefügt
* **Erweitertes 6-Tab-Interface:** Das Overlay wurde in sechs thematische Bereiche unterteilt, um die Bearbeitung übersichtlicher zu machen:
  * **Team:** Editieren von Level, aktuellen/maximalen HP, Kampf-Stats und Pokémon-Spezies (Gen 1+2).
  * **Wirtschaft:** Anpassung von Pokédollar, Gesamtausgaben und den verdienten Orden (Badges).
  * **Fortschritt:** Editieren von Win-Streak, Elite-Siegen, Ruhmeshallen-Index, Nuzlocke-Historie, Trainer-Skin, Tutorial-Flags, Achievements und genutzten Starter-Pokémon.
  * **Dex:** Fülle oder resette den Pokédex sowie den Shiny-Pokédex mit einem Klick. Anpassung von aktiver Generation und Filtern.
  * **Settings:** Dynamische UI-Generierung aus dem `poke_settings`-Objekt des Spiels (Checkboxen für Booleans, Eingabefelder für Zahlen und Texte).
  * **Raw:** Catch-All JSON-Editor für sämtliche `localStorage`-Schlüssel des Spiels (z. B. `poke_hall_of_fame`, `poke_endless_state`, `konsolen_test`).
* **Automatische Anti-Erkennung (`poke_save_dirty`):**
  * Der `localStorage`-Schlüssel `poke_save_dirty` wird beim Öffnen des Panels sowie nach jedem Speichervorgang in jedem Tab automatisch auf `0` erzwungen.
  * Ein Hintergrund-Intervall setzt diesen Wert alle 500 ms auf `0`, solange das Panel geöffnet ist, um Spiel-interne Dirty-Flags zu neutralisieren.

### Geändert
* **Strukturierte Datenpflege:** Der Raw-Tab speichert komplexe Datenstrukturen (Objekte/Arrays) als JSON, während einfache Text-/Zahlenwerte nativ zurückgeschrieben werden.

---

## [1.0] - 2026-06-20
* **Initialer Release:** Basisversion mit Unterstützung für die Bearbeitung von Team-Stats, Spezies-Tausch via PokéAPI und Pokédollar-Anpassung.
