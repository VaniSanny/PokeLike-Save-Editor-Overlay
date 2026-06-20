(function () {
  const STORAGE_KEY = 'poke_current_run';
  const MONEY_KEY = 'poke_pokedollars';

  // Toggle: wenn das Panel schon existiert, einfach entfernen (Button = Ein/Aus-Schalter)
  const already = document.getElementById('poke-cheat-overlay');
  if (already) {
    already.remove();
    return;
  }

  const DEX_NAMES = {1:"Bulbasaur",2:"Ivysaur",3:"Venusaur",4:"Charmander",5:"Charmeleon",6:"Charizard",7:"Squirtle",8:"Wartortle",9:"Blastoise",10:"Caterpie",11:"Metapod",12:"Butterfree",13:"Weedle",14:"Kakuna",15:"Beedrill",16:"Pidgey",17:"Pidgeotto",18:"Pidgeot",19:"Rattata",20:"Raticate",21:"Spearow",22:"Fearow",23:"Ekans",24:"Arbok",25:"Pikachu",26:"Raichu",27:"Sandshrew",28:"Sandslash",29:"Nidoran-f",30:"Nidorina",31:"Nidoqueen",32:"Nidoran-m",33:"Nidorino",34:"Nidoking",35:"Clefairy",36:"Clefable",37:"Vulpix",38:"Ninetales",39:"Jigglypuff",40:"Wigglytuff",41:"Zubat",42:"Golbat",43:"Oddish",44:"Gloom",45:"Vileplume",46:"Paras",47:"Parasect",48:"Venonat",49:"Venomoth",50:"Diglett",51:"Dugtrio",52:"Meowth",53:"Persian",54:"Psyduck",55:"Golduck",56:"Mankey",57:"Primeape",58:"Growlithe",59:"Arcanine",60:"Poliwag",61:"Poliwhirl",62:"Poliwrath",63:"Abra",64:"Kadabra",65:"Alakazam",66:"Machop",67:"Machoke",68:"Machamp",69:"Bellsprout",70:"Weepinbell",71:"Victreebel",72:"Tentacool",73:"Tentacruel",74:"Geodude",75:"Graveler",76:"Golem",77:"Ponyta",78:"Rapidash",79:"Slowpoke",80:"Slowbro",81:"Magnemite",82:"Magneton",83:"Farfetchd",84:"Doduo",85:"Dodrio",86:"Seel",87:"Dewgong",88:"Grimer",89:"Muk",90:"Shellder",91:"Cloyster",92:"Gastly",93:"Haunter",94:"Gengar",95:"Onix",96:"Drowzee",97:"Hypno",98:"Krabby",99:"Kingler",100:"Voltorb",101:"Electrode",102:"Exeggcute",103:"Exeggutor",104:"Cubone",105:"Marowak",106:"Hitmonlee",107:"Hitmonchan",108:"Lickitung",109:"Koffing",110:"Weezing",111:"Rhyhorn",112:"Rhydon",113:"Chansey",114:"Tangela",115:"Kangaskhan",116:"Horsea",117:"Seadra",118:"Goldeen",119:"Seaking",120:"Staryu",121:"Starmie",122:"Mr-mime",123:"Scyther",124:"Jynx",125:"Electabuzz",126:"Magmar",127:"Pinsir",128:"Tauros",129:"Magikarp",130:"Gyarados",131:"Lapras",132:"Ditto",133:"Eevee",134:"Vaporeon",135:"Jolteon",136:"Flareon",137:"Porygon",138:"Omanyte",139:"Omastar",140:"Kabuto",141:"Kabutops",142:"Aerodactyl",143:"Snorlax",144:"Articuno",145:"Zapdos",146:"Moltres",147:"Dratini",148:"Dragonair",149:"Dragonite",150:"Mewtwo",151:"Mew",152:"Chikorita",153:"Bayleef",154:"Meganium",155:"Cyndaquil",156:"Quilava",157:"Typhlosion",158:"Totodile",159:"Croconaw",160:"Feraligatr",161:"Sentret",162:"Furret",163:"Hoothoot",164:"Noctowl",165:"Ledyba",166:"Ledian",167:"Spinarak",168:"Ariados",169:"Crobat",170:"Chinchou",171:"Lanturn",172:"Pichu",173:"Cleffa",174:"Igglybuff",175:"Togepi",176:"Togetic",177:"Natu",178:"Xatu",179:"Mareep",180:"Flaaffy",181:"Ampharos",182:"Bellossom",183:"Marill",184:"Azumarill",185:"Sudowoodo",186:"Politoed",187:"Hoppip",188:"Skiploom",189:"Jumpluff",190:"Aipom",191:"Sunkern",192:"Sunflora",193:"Yanma",194:"Wooper",195:"Quagsire",196:"Espeon",197:"Umbreon",198:"Murkrow",199:"Slowking",200:"Misdreavus",201:"Unown",202:"Wobbuffet",203:"Girafarig",204:"Pineco",205:"Forretress",206:"Dunsparce",207:"Gligar",208:"Steelix",209:"Snubbull",210:"Granbull",211:"Qwilfish",212:"Scizor",213:"Shuckle",214:"Heracross",215:"Sneasel",216:"Teddiursa",217:"Ursaring",218:"Slugma",219:"Magcargo",220:"Swinub",221:"Piloswine",222:"Corsola",223:"Remoraid",224:"Octillery",225:"Delibird",226:"Mantine",227:"Skarmory",228:"Houndour",229:"Houndoom",230:"Kingdra",231:"Phanpy",232:"Donphan",233:"Porygon2",234:"Stantler",235:"Smeargle",236:"Tyrogue",237:"Hitmontop",238:"Smoochum",239:"Elekid",240:"Magby",241:"Miltank",242:"Blissey",243:"Raikou",244:"Entei",245:"Suicune",246:"Larvitar",247:"Pupitar",248:"Tyranitar",249:"Lugia",250:"Ho-oh",251:"Celebi"};

  function loadRun() { try { return JSON.parse(localStorage.getItem(STORAGE_KEY)); } catch (e) { return null; } }
  function saveRun(run) { localStorage.setItem(STORAGE_KEY, JSON.stringify(run)); }
  function loadMoney() {
    const raw = localStorage.getItem(MONEY_KEY);
    try { return JSON.parse(raw); } catch (e) { return Number(raw) || 0; }
  }
  function saveMoney(value) {
    const raw = localStorage.getItem(MONEY_KEY);
    try { JSON.parse(raw); localStorage.setItem(MONEY_KEY, JSON.stringify(Number(value))); }
    catch (e) { localStorage.setItem(MONEY_KEY, String(value)); }
  }

  const run = loadRun();
  if (!run || !run.team || !run.team.length) {
    alert('Kein gültiger Save unter "poke_current_run" gefunden. Bist du auf der richtigen Seite?');
    return;
  }

  const panel = document.createElement('div');
  panel.id = 'poke-cheat-overlay';
  panel.style.cssText = `
    position:fixed; top:20px; right:20px; z-index:2147483647;
    background:#1e1e2e; color:#eee; font-family:monospace; font-size:13px;
    border:1px solid #444; border-radius:8px; width:300px;
    box-shadow:0 4px 20px rgba(0,0,0,0.5);
  `;

  panel.innerHTML = `
    <div id="poke-cheat-header" style="padding:8px 12px; background:#2a2a3e; border-radius:8px 8px 0 0; cursor:pointer; display:flex; justify-content:space-between; align-items:center;">
      <strong>🛠 Save Editor</strong>
      <span id="poke-cheat-toggle">▼</span>
    </div>
    <div id="poke-cheat-body" style="padding:10px 12px; max-height:550px; overflow-y:auto;">
      <label>Team-Slot:</label>
      <select id="pc-select" style="width:100%; margin-bottom:8px;"></select>

      <label>Spezies ändern:</label>
      <select id="pc-species" style="width:100%; margin-bottom:8px;"></select>
      <button id="pc-apply-species" style="width:100%; margin-bottom:8px; background:#36a; color:white;">Spezies übernehmen</button>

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
      <button id="pc-maxall" style="width:100%; margin-top:8px;">Alle Stats auf 255</button>
      <button id="pc-apply-pokemon" style="width:100%; margin-top:6px; background:#3a7; color:white;">Stats übernehmen</button>
      <hr style="margin:10px 0; border-color:#444;">
      <label>Pokédollar <input id="pc-money" type="number" style="width:100%"></label>
      <button id="pc-apply-money" style="width:100%; margin-top:6px; background:#3a7; color:white;">Geld übernehmen</button>
      <hr style="margin:10px 0; border-color:#444;">
      <button id="pc-reload" style="width:100%; background:#a53; color:white;">💾 Reload</button>
    </div>
  `;
  document.body.appendChild(panel);

  const header = document.getElementById('poke-cheat-header');
  const body = document.getElementById('poke-cheat-body');
  const toggle = document.getElementById('poke-cheat-toggle');
  header.addEventListener('click', () => {
    const collapsed = body.style.display === 'none';
    body.style.display = collapsed ? 'block' : 'none';
    toggle.textContent = collapsed ? '▼' : '▶';
  });

  const select = document.getElementById('pc-select');
  const speciesSelect = document.getElementById('pc-species');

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
    document.getElementById('pc-level').value = p.level;
    document.getElementById('pc-currentHp').value = p.currentHp;
    document.getElementById('pc-maxHp').value = p.maxHp;
    document.getElementById('pc-atk').value = p.baseStats.atk;
    document.getElementById('pc-def').value = p.baseStats.def;
    document.getElementById('pc-speed').value = p.baseStats.speed;
    document.getElementById('pc-special').value = p.baseStats.special;
    document.getElementById('pc-spdef').value = p.baseStats.spdef;
    speciesSelect.value = p.speciesId;
  }

  populateSpeciesDropdown();
  populateSelect();
  fillFields(0);

  select.addEventListener('change', () => fillFields(Number(select.value)));

  document.getElementById('pc-maxall').addEventListener('click', () => {
    document.getElementById('pc-atk').value = 255;
    document.getElementById('pc-def').value = 255;
    document.getElementById('pc-speed').value = 255;
    document.getElementById('pc-special').value = 255;
    document.getElementById('pc-spdef').value = 255;
    document.getElementById('pc-maxHp').value = 9999;
    document.getElementById('pc-currentHp').value = 9999;
  });

  document.getElementById('pc-apply-pokemon').addEventListener('click', () => {
    const idx = Number(select.value);
    const p = run.team[idx];
    p.level = Number(document.getElementById('pc-level').value);
    p.currentHp = Number(document.getElementById('pc-currentHp').value);
    p.maxHp = Number(document.getElementById('pc-maxHp').value);
    p.baseStats.atk = Number(document.getElementById('pc-atk').value);
    p.baseStats.def = Number(document.getElementById('pc-def').value);
    p.baseStats.speed = Number(document.getElementById('pc-speed').value);
    p.baseStats.special = Number(document.getElementById('pc-special').value);
    p.baseStats.spdef = Number(document.getElementById('pc-spdef').value);
    saveRun(run);
    populateSelect();
    select.value = idx;
    alert('Stats gespeichert!');
  });

  document.getElementById('pc-apply-species').addEventListener('click', async () => {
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

    saveRun(run);
    populateSelect();
    select.value = idx;
    alert(`${p.name} gesetzt! (Typen: ${p.types?.join('/') || '–'})`);
  });

  document.getElementById('pc-money').value = loadMoney();
  document.getElementById('pc-apply-money').addEventListener('click', () => {
    saveMoney(Number(document.getElementById('pc-money').value));
    alert('Geld gespeichert!');
  });

  document.getElementById('pc-reload').addEventListener('click', () => location.reload());
})();
