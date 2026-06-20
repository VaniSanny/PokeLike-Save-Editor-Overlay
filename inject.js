(function () {
  const RUN_KEY = 'poke_current_run';
  const MONEY_KEY = 'poke_pokedollars';
  const SPENT_KEY = 'poke_pokedollars_spent';
  const DIRTY_KEY = 'poke_save_dirty';
  const SETTINGS_KEY = 'poke_settings';
  const DEX_KEY = 'poke_dex';
  const DEX_FILTERS_KEY = 'poke_dex_filters';
  const SHINY_DEX_KEY = 'poke_shiny_dex';
  const SELECTED_GEN_KEY = 'poke_selected_gen';
  const TRAINER_KEY = 'poke_trainer';
  const WIN_STREAK_KEY = 'poke_win_streak';
  const ELITE_WINS_KEY = 'poke_elite_wins';
  const HOF_INDEX_KEY = 'poke_hof_index';
  const ACHIEVEMENTS_KEY = 'poke_achievements';
  const USED_STARTERS_KEY = 'poke_used_starters';
  const TUTORIAL_SEEN_KEY = 'poke_tutorial_seen';
  const HISTORY_NUZLOCKE_KEY = 'poke_history_nuzlocke';

  // ---- Toggle: zweiter Klick auf das Icon schließt das Panel + stoppt den Dirty-Enforcer ----
  const already = document.getElementById('poke-cheat-overlay');
  if (already) {
    already.remove();
    if (window.__pokeDirtyInterval) {
      clearInterval(window.__pokeDirtyInterval);
      window.__pokeDirtyInterval = null;
    }
    return;
  }

  const DEX_NAMES = {1:"Bulbasaur",2:"Ivysaur",3:"Venusaur",4:"Charmander",5:"Charmeleon",6:"Charizard",7:"Squirtle",8:"Wartortle",9:"Blastoise",10:"Caterpie",11:"Metapod",12:"Butterfree",13:"Weedle",14:"Kakuna",15:"Beedrill",16:"Pidgey",17:"Pidgeotto",18:"Pidgeot",19:"Rattata",20:"Raticate",21:"Spearow",22:"Fearow",23:"Ekans",24:"Arbok",25:"Pikachu",26:"Raichu",27:"Sandshrew",28:"Sandslash",29:"Nidoran-f",30:"Nidorina",31:"Nidoqueen",32:"Nidoran-m",33:"Nidorino",34:"Nidoking",35:"Clefairy",36:"Clefable",37:"Vulpix",38:"Ninetales",39:"Jigglypuff",40:"Wigglytuff",41:"Zubat",42:"Golbat",43:"Oddish",44:"Gloom",45:"Vileplume",46:"Paras",47:"Parasect",48:"Venonat",49:"Venomoth",50:"Diglett",51:"Dugtrio",52:"Meowth",53:"Persian",54:"Psyduck",55:"Golduck",56:"Mankey",57:"Primeape",58:"Growlithe",59:"Arcanine",60:"Poliwag",61:"Poliwhirl",62:"Poliwrath",63:"Abra",64:"Kadabra",65:"Alakazam",66:"Machop",67:"Machoke",68:"Machamp",69:"Bellsprout",70:"Weepinbell",71:"Victreebel",72:"Tentacool",73:"Tentacruel",74:"Geodude",75:"Graveler",76:"Golem",77:"Ponyta",78:"Rapidash",79:"Slowpoke",80:"Slowbro",81:"Magnemite",82:"Magneton",83:"Farfetchd",84:"Doduo",85:"Dodrio",86:"Seel",87:"Dewgong",88:"Grimer",89:"Muk",90:"Shellder",91:"Cloyster",92:"Gastly",93:"Haunter",94:"Gengar",95:"Onix",96:"Drowzee",97:"Hypno",98:"Krabby",99:"Kingler",100:"Voltorb",101:"Electrode",102:"Exeggcute",103:"Exeggutor",104:"Cubone",105:"Marowak",106:"Hitmonlee",107:"Hitmonchan",108:"Lickitung",109:"Koffing",110:"Weezing",111:"Rhyhorn",112:"Rhydon",113:"Chansey",114:"Tangela",115:"Kangaskhan",116:"Horsea",117:"Seadra",118:"Goldeen",119:"Seaking",120:"Staryu",121:"Starmie",122:"Mr-mime",123:"Scyther",124:"Jynx",125:"Electabuzz",126:"Magmar",127:"Pinsir",128:"Tauros",129:"Magikarp",130:"Gyarados",131:"Lapras",132:"Ditto",133:"Eevee",134:"Vaporeon",135:"Jolteon",136:"Flareon",137:"Porygon",138:"Omanyte",139:"Omastar",140:"Kabuto",141:"Kabutops",142:"Aerodactyl",143:"Snorlax",144:"Articuno",145:"Zapdos",146:"Moltres",147:"Dratini",148:"Dragonair",149:"Dragonite",150:"Mewtwo",151:"Mew",152:"Chikorita",153:"Bayleef",154:"Meganium",155:"Cyndaquil",156:"Quilava",157:"Typhlosion",158:"Totodile",159:"Croconaw",160:"Feraligatr",161:"Sentret",162:"Furret",163:"Hoothoot",164:"Noctowl",165:"Ledyba",166:"Ledian",167:"Spinarak",168:"Ariados",169:"Crobat",170:"Chinchou",171:"Lanturn",172:"Pichu",173:"Cleffa",174:"Igglybuff",175:"Togepi",176:"Togetic",177:"Natu",178:"Xatu",179:"Mareep",180:"Flaaffy",181:"Ampharos",182:"Bellossom",183:"Marill",184:"Azumarill",185:"Sudowoodo",186:"Politoed",187:"Hoppip",188:"Skiploom",189:"Jumpluff",190:"Aipom",191:"Sunkern",192:"Sunflora",193:"Yanma",194:"Wooper",195:"Quagsire",196:"Espeon",197:"Umbreon",198:"Murkrow",199:"Slowking",200:"Misdreavus",201:"Unown",202:"Wobbuffet",203:"Girafarig",204:"Pineco",205:"Forretress",206:"Dunsparce",207:"Gligar",208:"Steelix",209:"Snubbull",210:"Granbull",211:"Qwilfish",212:"Scizor",213:"Shuckle",214:"Heracross",215:"Sneasel",216:"Teddiursa",217:"Ursaring",218:"Slugma",219:"Magcargo",220:"Swinub",221:"Piloswine",222:"Corsola",223:"Remoraid",224:"Octillery",225:"Delibird",226:"Mantine",227:"Skarmory",228:"Houndour",229:"Houndoom",230:"Kingdra",231:"Phanpy",232:"Donphan",233:"Porygon2",234:"Stantler",235:"Smeargle",236:"Tyrogue",237:"Hitmontop",238:"Smoochum",239:"Elekid",240:"Magby",241:"Miltank",242:"Blissey",243:"Raikou",244:"Entei",245:"Suicune",246:"Larvitar",247:"Pupitar",248:"Tyranitar",249:"Lugia",250:"Ho-oh",251:"Celebi"};

  // ---- Generische Storage-Helfer ----
  function rawGet(key) { return localStorage.getItem(key); }
  function rawSet(key, value) { localStorage.setItem(key, value); }
  function parsedGet(key, fallback) {
    const raw = rawGet(key);
    if (raw === null || raw === undefined) return fallback;
    try { return JSON.parse(raw); } catch (e) { return raw; }
  }
  function jsonSet(key, value) { localStorage.setItem(key, JSON.stringify(value)); }
  function forceCleanDirty() { localStorage.setItem(DIRTY_KEY, '0'); }
  function getAllKeys() {
    const keys = [];
    for (let i = 0; i < localStorage.length; i++) {
      const k = localStorage.key(i);
      if (k) keys.push(k);
    }
    return keys.sort();
  }
  function toast(msg) {
    const ind = document.getElementById('pc-toast');
    if (!ind) { alert(msg); return; }
    ind.textContent = msg;
    ind.style.opacity = '1';
    clearTimeout(window.__pokeToastTimer);
    window.__pokeToastTimer = setTimeout(() => { ind.style.opacity = '0'; }, 1800);
  }

  let run = parsedGet(RUN_KEY, null);
  if (!run || !run.team) {
    alert('Kein gültiger Save unter "poke_current_run" gefunden.');
    return;
  }
  function saveRun() { jsonSet(RUN_KEY, run); forceCleanDirty(); }

  // ---- Panel-Grundgerüst ----
  const panel = document.createElement('div');
  panel.id = 'poke-cheat-overlay';
  panel.style.cssText = `
    position:fixed; top:20px; right:20px; z-index:2147483647;
    background:#1e1e2e; color:#eee; font-family:monospace; font-size:12px;
    border:1px solid #444; border-radius:8px; width:340px;
    box-shadow:0 4px 20px rgba(0,0,0,0.5);
  `;

  const TABS = ['Team', 'Wirtschaft', 'Fortschritt', 'Dex', 'Settings', 'Raw'];

  panel.innerHTML = `
    <div id="pc-header" style="padding:8px 12px; background:#2a2a3e; border-radius:8px 8px 0 0; cursor:pointer; display:flex; justify-content:space-between; align-items:center;">
      <strong>🛠 Save Editor</strong>
      <span id="pc-toggle">▼</span>
    </div>
    <div id="pc-tabs" style="display:flex; flex-wrap:wrap; background:#26263a; border-bottom:1px solid #444;">
      ${TABS.map(t => `<button class="pc-tab-btn" data-tab="${t}" style="flex:1 1 33%; padding:6px 2px; background:none; border:none; color:#aaa; cursor:pointer; font-size:11px; border-bottom:2px solid transparent;">${t}</button>`).join('')}
    </div>
    <div id="pc-body" style="padding:10px 12px; max-height:500px; overflow-y:auto;">
      ${TABS.map(t => `<div class="pc-tab-content" data-tab="${t}" style="display:none;"></div>`).join('')}
    </div>
    <div style="padding:8px 12px; border-top:1px solid #444; display:flex; gap:6px; align-items:center;">
      <button id="pc-reload" style="flex:1; background:#a53; color:white; border:none; border-radius:4px; padding:6px; cursor:pointer;">💾 Reload</button>
      <span id="pc-toast" style="font-size:10px; color:#5c5; opacity:0; transition:opacity .3s; white-space:nowrap;">gespeichert</span>
    </div>
  `;
  document.body.appendChild(panel);

  // Collapse/Expand übers Header
  const header = document.getElementById('pc-header');
  const body = document.getElementById('pc-body');
  const tabsBar = document.getElementById('pc-tabs');
  const toggleIcon = document.getElementById('pc-toggle');
  header.addEventListener('click', () => {
    const collapsed = body.style.display === 'none';
    body.style.display = collapsed ? 'block' : 'none';
    tabsBar.style.display = collapsed ? 'flex' : 'none';
    toggleIcon.textContent = collapsed ? '▼' : '▶';
  });

  // Tab-Switching
  const tabButtons = panel.querySelectorAll('.pc-tab-btn');
  const tabContents = panel.querySelectorAll('.pc-tab-content');
  function activateTab(name) {
    tabButtons.forEach(b => {
      const active = b.dataset.tab === name;
      b.style.borderBottomColor = active ? '#3a7' : 'transparent';
      b.style.color = active ? '#fff' : '#aaa';
    });
    tabContents.forEach(c => { c.style.display = c.dataset.tab === name ? 'block' : 'none'; });
  }
  tabButtons.forEach(btn => btn.addEventListener('click', () => activateTab(btn.dataset.tab)));

  document.getElementById('pc-reload').addEventListener('click', () => location.reload());

  const tabEl = name => panel.querySelector(`.pc-tab-content[data-tab="${name}"]`);

  // =========================================================
  // TAB: TEAM
  // =========================================================
  function buildTeamTab() {
    const el = tabEl('Team');
    el.innerHTML = `
      <label>Team-Slot:</label>
      <select id="pc-select" style="width:100%; margin-bottom:8px;"></select>

      <label>Spezies ändern:</label>
      <select id="pc-species" style="width:100%; margin-bottom:8px;"></select>
      <button id="pc-apply-species" style="width:100%; margin-bottom:8px; background:#36a; color:white; border:none; border-radius:4px; padding:6px; cursor:pointer;">Spezies übernehmen</button>

      <div style="display:grid; grid-template-columns:1fr 1fr; gap:6px;">
        <label>Level <input id="pc-level" type="number" style="width:100%"></label>
        <label>Cur. HP <input id="pc-currentHp" type="number" style="width:100%"></label>
        <label>Max HP <input id="pc-maxHp" type="number" style="width:100%"></label>
        <label>ATK <input id="pc-atk" type="number" style="width:100%"></label>
        <label>DEF <input id="pc-def" type="number" style="width:100%"></label>
        <label>Speed <input id="pc-speed" type="number" style="width:100%"></label>
        <label>Special <input id="pc-special" type="number" style="width:100%"></label>
        <label>SpDef <input id="pc-spdef" type="number" style="width:100%"></label>
      </div>
      <button id="pc-maxall" style="width:100%; margin-top:8px; padding:6px; cursor:pointer;">Alle Stats auf 255</button>
      <button id="pc-apply-pokemon" style="width:100%; margin-top:6px; background:#3a7; color:white; border:none; border-radius:4px; padding:6px; cursor:pointer;">Stats übernehmen</button>
    `;

    const select = el.querySelector('#pc-select');
    const speciesSelect = el.querySelector('#pc-species');

    function populateSelect() {
      select.innerHTML = '';
      run.team.forEach((p, i) => {
        const opt = document.createElement('option');
        opt.value = i;
        opt.textContent = `${p.name} (Lv.${p.level})`;
        select.appendChild(opt);
      });
    }
    function populateSpeciesDropdown() {
      speciesSelect.innerHTML = '';
      Object.keys(DEX_NAMES).map(Number).sort((a, b) => a - b).forEach(id => {
        const opt = document.createElement('option');
        opt.value = id;
        opt.textContent = `${String(id).padStart(3, '0')} ${DEX_NAMES[id]}`;
        speciesSelect.appendChild(opt);
      });
    }
    function fillFields(idx) {
      const p = run.team[idx];
      el.querySelector('#pc-level').value = p.level;
      el.querySelector('#pc-currentHp').value = p.currentHp;
      el.querySelector('#pc-maxHp').value = p.maxHp;
      el.querySelector('#pc-atk').value = p.baseStats.atk;
      el.querySelector('#pc-def').value = p.baseStats.def;
      el.querySelector('#pc-speed').value = p.baseStats.speed;
      el.querySelector('#pc-special').value = p.baseStats.special;
      el.querySelector('#pc-spdef').value = p.baseStats.spdef;
      speciesSelect.value = p.speciesId;
    }

    populateSpeciesDropdown();
    populateSelect();
    fillFields(0);

    select.addEventListener('change', () => fillFields(Number(select.value)));

    el.querySelector('#pc-maxall').addEventListener('click', () => {
      el.querySelector('#pc-atk').value = 255;
      el.querySelector('#pc-def').value = 255;
      el.querySelector('#pc-speed').value = 255;
      el.querySelector('#pc-special').value = 255;
      el.querySelector('#pc-spdef').value = 255;
      el.querySelector('#pc-maxHp').value = 9999;
      el.querySelector('#pc-currentHp').value = 9999;
    });

    el.querySelector('#pc-apply-pokemon').addEventListener('click', () => {
      const idx = Number(select.value);
      const p = run.team[idx];
      p.level = Number(el.querySelector('#pc-level').value);
      p.currentHp = Number(el.querySelector('#pc-currentHp').value);
      p.maxHp = Number(el.querySelector('#pc-maxHp').value);
      p.baseStats.atk = Number(el.querySelector('#pc-atk').value);
      p.baseStats.def = Number(el.querySelector('#pc-def').value);
      p.baseStats.speed = Number(el.querySelector('#pc-speed').value);
      p.baseStats.special = Number(el.querySelector('#pc-special').value);
      p.baseStats.spdef = Number(el.querySelector('#pc-spdef').value);
      saveRun();
      populateSelect();
      select.value = idx;
      toast('Stats gespeichert ✓');
    });

    el.querySelector('#pc-apply-species').addEventListener('click', async () => {
      const idx = Number(select.value);
      const newId = Number(speciesSelect.value);
      const p = run.team[idx];
      p.speciesId = newId;
      p.name = DEX_NAMES[newId];
      p.spriteUrl = `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/${newId}.png`;
      try {
        const res = await fetch(`https://pokeapi.co/api/v2/pokemon/${newId}`);
        const data = await res.json();
        p.types = data.types.map(t => t.type.name.charAt(0).toUpperCase() + t.type.name.slice(1));
      } catch (e) {
        console.warn('Typen konnten nicht geladen werden, bleiben unverändert.', e);
      }
      saveRun();
      populateSelect();
      select.value = idx;
      toast(`${p.name} gesetzt ✓`);
    });
  }

  // =========================================================
  // TAB: WIRTSCHAFT
  // =========================================================
  function buildEconomyTab() {
    const el = tabEl('Wirtschaft');
    el.innerHTML = `
      <label>Pokédollar <input id="pc-money" type="number" style="width:100%"></label>
      <label style="margin-top:6px; display:block;">Ausgegeben <input id="pc-spent" type="number" style="width:100%"></label>
      <label style="margin-top:6px; display:block;">Orden / Badges <input id="pc-badges" type="number" style="width:100%"></label>
      <button id="pc-apply-econ" style="width:100%; margin-top:8px; background:#3a7; color:white; border:none; border-radius:4px; padding:6px; cursor:pointer;">Übernehmen</button>
    `;
    el.querySelector('#pc-money').value = parsedGet(MONEY_KEY, 0);
    el.querySelector('#pc-spent').value = parsedGet(SPENT_KEY, 0);
    el.querySelector('#pc-badges').value = run.badges ?? 0;

    el.querySelector('#pc-apply-econ').addEventListener('click', () => {
      rawSet(MONEY_KEY, String(Number(el.querySelector('#pc-money').value)));
      rawSet(SPENT_KEY, String(Number(el.querySelector('#pc-spent').value)));
      run.badges = Number(el.querySelector('#pc-badges').value);
      saveRun();
      forceCleanDirty();
      toast('Wirtschaft gespeichert ✓');
    });
  }

  // =========================================================
  // TAB: FORTSCHRITT
  // =========================================================
  function buildProgressTab() {
    const el = tabEl('Fortschritt');
    const achievements = parsedGet(ACHIEVEMENTS_KEY, []);
    const usedStarters = parsedGet(USED_STARTERS_KEY, []);
    el.innerHTML = `
      <label>Win-Streak <input id="pc-winstreak" type="number" style="width:100%"></label>
      <label style="margin-top:6px; display:block;">Elite-Siege <input id="pc-elitewins" type="number" style="width:100%"></label>
      <label style="margin-top:6px; display:block;">HoF-Index <input id="pc-hofindex" type="number" style="width:100%"></label>
      <label style="margin-top:6px; display:block;">Nuzlocke-History <input id="pc-nuzlocke" type="number" style="width:100%"></label>
      <label style="margin-top:6px; display:block;">Trainer
        <select id="pc-trainer" style="width:100%;">
          <option value="boy">boy</option>
          <option value="girl">girl</option>
        </select>
      </label>
      <label style="margin-top:6px; display:block;"><input id="pc-tutorial" type="checkbox" style="margin-right:6px;">Tutorial gesehen</label>
      <label style="margin-top:6px; display:block;">Achievements (Komma-getrennt)
        <textarea id="pc-achievements" style="width:100%; height:50px;"></textarea>
      </label>
      <label style="margin-top:6px; display:block;">Genutzte Starter (Dex-IDs, Komma-getrennt)
        <input id="pc-usedstarters" type="text" style="width:100%;">
      </label>
      <button id="pc-apply-progress" style="width:100%; margin-top:8px; background:#3a7; color:white; border:none; border-radius:4px; padding:6px; cursor:pointer;">Übernehmen</button>
    `;
    el.querySelector('#pc-winstreak').value = parsedGet(WIN_STREAK_KEY, 0);
    el.querySelector('#pc-elitewins').value = parsedGet(ELITE_WINS_KEY, 0);
    el.querySelector('#pc-hofindex').value = parsedGet(HOF_INDEX_KEY, 0);
    el.querySelector('#pc-nuzlocke').value = parsedGet(HISTORY_NUZLOCKE_KEY, 0);
    el.querySelector('#pc-trainer').value = parsedGet(TRAINER_KEY, 'boy');
    el.querySelector('#pc-tutorial').checked = !!Number(parsedGet(TUTORIAL_SEEN_KEY, 0));
    el.querySelector('#pc-achievements').value = Array.isArray(achievements) ? achievements.join(', ') : '';
    el.querySelector('#pc-usedstarters').value = Array.isArray(usedStarters) ? usedStarters.join(', ') : '';

    el.querySelector('#pc-apply-progress').addEventListener('click', () => {
      rawSet(WIN_STREAK_KEY, String(Number(el.querySelector('#pc-winstreak').value)));
      rawSet(ELITE_WINS_KEY, String(Number(el.querySelector('#pc-elitewins').value)));
      rawSet(HOF_INDEX_KEY, String(Number(el.querySelector('#pc-hofindex').value)));
      rawSet(HISTORY_NUZLOCKE_KEY, String(Number(el.querySelector('#pc-nuzlocke').value)));
      rawSet(TRAINER_KEY, el.querySelector('#pc-trainer').value);
      rawSet(TUTORIAL_SEEN_KEY, el.querySelector('#pc-tutorial').checked ? '1' : '0');
      const ach = el.querySelector('#pc-achievements').value.split(',').map(s => s.trim()).filter(Boolean);
      jsonSet(ACHIEVEMENTS_KEY, ach);
      const starters = el.querySelector('#pc-usedstarters').value.split(',').map(s => Number(s.trim())).filter(n => !isNaN(n));
      jsonSet(USED_STARTERS_KEY, starters);
      forceCleanDirty();
      toast('Fortschritt gespeichert ✓');
    });
  }

  // =========================================================
  // TAB: DEX
  // =========================================================
  function buildDexTab() {
    const el = tabEl('Dex');
    const filters = parsedGet(DEX_FILTERS_KEY, { gen: 1, hideCaught: false });
    el.innerHTML = `
      <label>Aktive Generation <input id="pc-selgen" type="number" style="width:100%"></label>
      <label style="margin-top:6px; display:block;">Filter-Gen <input id="pc-filtergen" type="number" style="width:100%"></label>
      <label style="margin-top:6px; display:block;"><input id="pc-hidecaught" type="checkbox" style="margin-right:6px;">Gefangene ausblenden</label>
      <button id="pc-apply-dexfilter" style="width:100%; margin-top:8px; background:#3a7; color:white; border:none; border-radius:4px; padding:6px; cursor:pointer;">Filter übernehmen</button>
      <hr style="margin:10px 0; border-color:#444;">
      <button id="pc-dex-all" style="width:100%; margin-bottom:6px; padding:6px; cursor:pointer;">Alle Gen1+2 als gefangen markieren</button>
      <button id="pc-dex-reset" style="width:100%; margin-bottom:6px; padding:6px; cursor:pointer;">Dex zurücksetzen</button>
      <button id="pc-shiny-all" style="width:100%; margin-bottom:6px; padding:6px; cursor:pointer;">Alle Gen1+2 als Shiny markieren</button>
      <button id="pc-shiny-reset" style="width:100%; padding:6px; cursor:pointer;">Shiny-Dex zurücksetzen</button>
    `;
    el.querySelector('#pc-selgen').value = parsedGet(SELECTED_GEN_KEY, 1);
    el.querySelector('#pc-filtergen').value = filters.gen ?? 1;
    el.querySelector('#pc-hidecaught').checked = !!filters.hideCaught;

    el.querySelector('#pc-apply-dexfilter').addEventListener('click', () => {
      rawSet(SELECTED_GEN_KEY, String(Number(el.querySelector('#pc-selgen').value)));
      jsonSet(DEX_FILTERS_KEY, {
        gen: Number(el.querySelector('#pc-filtergen').value),
        hideCaught: el.querySelector('#pc-hidecaught').checked
      });
      forceCleanDirty();
      toast('Dex-Filter gespeichert ✓');
    });

    function allIdsMap() {
      const obj = {};
      Object.keys(DEX_NAMES).forEach(id => { obj[id] = 1; });
      return obj;
    }
    el.querySelector('#pc-dex-all').addEventListener('click', () => {
      jsonSet(DEX_KEY, allIdsMap());
      forceCleanDirty();
      toast('Dex komplett ✓');
    });
    el.querySelector('#pc-dex-reset').addEventListener('click', () => {
      jsonSet(DEX_KEY, {});
      forceCleanDirty();
      toast('Dex zurückgesetzt ✓');
    });
    el.querySelector('#pc-shiny-all').addEventListener('click', () => {
      jsonSet(SHINY_DEX_KEY, allIdsMap());
      forceCleanDirty();
      toast('Shiny-Dex komplett ✓');
    });
    el.querySelector('#pc-shiny-reset').addEventListener('click', () => {
      jsonSet(SHINY_DEX_KEY, {});
      forceCleanDirty();
      toast('Shiny-Dex zurückgesetzt ✓');
    });
  }

  // =========================================================
  // TAB: SETTINGS (dynamisch aus poke_settings generiert)
  // =========================================================
  function buildSettingsTab() {
    const el = tabEl('Settings');
    const settings = parsedGet(SETTINGS_KEY, {});
    if (typeof settings !== 'object' || settings === null) {
      el.innerHTML = `<p>Kein gültiges "poke_settings"-Objekt gefunden.</p>`;
      return;
    }
    const rows = Object.keys(settings).map(key => {
      const val = settings[key];
      if (typeof val === 'boolean') {
        return `<label style="display:block; margin-bottom:6px;"><input type="checkbox" data-key="${key}" data-type="bool" ${val ? 'checked' : ''} style="margin-right:6px;">${key}</label>`;
      } else if (typeof val === 'number') {
        return `<label style="display:block; margin-bottom:6px;">${key} <input type="number" data-key="${key}" data-type="number" value="${val}" style="width:100%;"></label>`;
      } else {
        return `<label style="display:block; margin-bottom:6px;">${key} <input type="text" data-key="${key}" data-type="string" value="${String(val)}" style="width:100%;"></label>`;
      }
    }).join('');
    el.innerHTML = rows + `<button id="pc-apply-settings" style="width:100%; margin-top:8px; background:#3a7; color:white; border:none; border-radius:4px; padding:6px; cursor:pointer;">Settings übernehmen</button>`;

    el.querySelector('#pc-apply-settings').addEventListener('click', () => {
      const newSettings = { ...settings };
      el.querySelectorAll('[data-key]').forEach(input => {
        const key = input.dataset.key;
        const type = input.dataset.type;
        if (type === 'bool') newSettings[key] = input.checked;
        else if (type === 'number') newSettings[key] = Number(input.value);
        else newSettings[key] = input.value;
      });
      jsonSet(SETTINGS_KEY, newSettings);
      forceCleanDirty();
      toast('Settings gespeichert ✓');
    });
  }

  // =========================================================
  // TAB: RAW (Fallback für ALLE übrigen Keys)
  // =========================================================
  function buildRawTab() {
    const el = tabEl('Raw');
    el.innerHTML = `
      <label>Key auswählen:</label>
      <select id="pc-raw-key" style="width:100%; margin-bottom:8px;"></select>
      <textarea id="pc-raw-value" style="width:100%; height:260px; font-family:monospace; font-size:11px;"></textarea>
      <button id="pc-raw-save" style="width:100%; margin-top:8px; background:#3a7; color:white; border:none; border-radius:4px; padding:6px; cursor:pointer;">Speichern</button>
      <p style="font-size:10px; color:#888; margin-top:6px;">Achtung: Hier wird der Rohwert 1:1 in den localStorage geschrieben. JSON-Objekte/Arrays werden automatisch wieder als JSON gespeichert, einfache Texte/Zahlen bleiben als Klartext.</p>
    `;
    const keySelect = el.querySelector('#pc-raw-key');
    const textarea = el.querySelector('#pc-raw-value');

    function refreshKeyList() {
      const current = keySelect.value;
      keySelect.innerHTML = '';
      getAllKeys().forEach(k => {
        const opt = document.createElement('option');
        opt.value = k;
        opt.textContent = k;
        keySelect.appendChild(opt);
      });
      if (current && getAllKeys().includes(current)) keySelect.value = current;
    }
    function loadKeyIntoTextarea(key) {
      const raw = rawGet(key);
      try { textarea.value = JSON.stringify(JSON.parse(raw), null, 2); }
      catch (e) { textarea.value = raw ?? ''; }
    }

    refreshKeyList();
    if (keySelect.options.length) {
      // poke_current_run als Default vorauswählen, falls vorhanden
      if (getAllKeys().includes(RUN_KEY)) keySelect.value = RUN_KEY;
      loadKeyIntoTextarea(keySelect.value);
    }

    keySelect.addEventListener('change', () => loadKeyIntoTextarea(keySelect.value));

    el.querySelector('#pc-raw-save').addEventListener('click', () => {
      const key = keySelect.value;
      const text = textarea.value;
      try {
        const parsed = JSON.parse(text);
        rawSet(key, JSON.stringify(parsed));
      } catch (e) {
        rawSet(key, text); // Klartext, kein JSON
      }
      if (key === DIRTY_KEY) forceCleanDirty(); // dirty darf nicht manuell auf != 0 gesetzt werden
      else forceCleanDirty();
      // Falls poke_current_run über Raw geändert wurde, lokale Kopie synchronisieren
      if (key === RUN_KEY) run = parsedGet(RUN_KEY, run);
      refreshKeyList();
      toast(`"${key}" gespeichert ✓`);
    });
  }

  buildTeamTab();
  buildEconomyTab();
  buildProgressTab();
  buildDexTab();
  buildSettingsTab();
  buildRawTab();
  activateTab('Team');

  // ---- Dirty-Flag dauerhaft auf 0 erzwingen, solange das Panel offen ist ----
  forceCleanDirty();
  window.__pokeDirtyInterval = setInterval(forceCleanDirty, 500);
})();
