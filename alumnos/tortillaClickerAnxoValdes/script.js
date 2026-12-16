(() => {
  "use strict";

  /* =========================================================
     1. DATOS DEL JUEGO
     ========================================================= */
  const STORAGE_KEY = "tortilla_espanola_clicker_save_v1";
  const FRENZY_MS = 10000;
  const MAX_TOASTS = 4;

  // nextTotal se calcula a partir de la receta siguiente (evita desajustes)
  const EVOLUTIONS = [
    { level: 1, minTotal: 0, icon: "🥔", short: "Clásica", name: "Tortilla clásica", multiplier: 1 },
    { level: 2, minTotal: 500, icon: "🧅", short: "Cebolla", name: "Tortilla con cebolla", multiplier: 1.5 },
    { level: 3, minTotal: 5000, icon: "🧀", short: "Queso", name: "Tortilla de queso fundido", multiplier: 2 },
    { level: 4, minTotal: 50000, icon: "👑", short: "Suprema", name: "Suprema de queso y chorizo", multiplier: 3 }
  ];

  const BUILDINGS_DATA = [
    { id: "sarten", name: "Sartén", svg: `<svg viewBox="0 0 48 48" aria-hidden="true">
      <path d="M33 30l11 9" stroke="#3a2416" stroke-width="5" stroke-linecap="round"/>
      <ellipse cx="21" cy="24" rx="18" ry="15" fill="#3d3d3d" stroke="#1f1f1f" stroke-width="2"/>
      <ellipse cx="21" cy="23" rx="14" ry="11" fill="#2a2a2a"/>
      <ellipse cx="21" cy="23" rx="11" ry="8.5" fill="#f0ae3a" stroke="#b8681a" stroke-width="1.5"/>
      <ellipse cx="19" cy="21" rx="5" ry="3" fill="#ffd970" opacity=".8"/>
    </svg>`, desc: "Sartén antiadherente", baseCost: 15, baseTps: 0.5 },
    { id: "gallina", name: "Gallina", icon: "🐔", desc: "Gallina ponedora", baseCost: 100, baseTps: 2 },
    { id: "huerto", name: "Huerto", icon: "🥔", desc: "Huerto de patatas gallegas", baseCost: 550, baseTps: 8 },
    { id: "abuela", name: "Abuela", icon: "👵", desc: "Abuela cocinera", baseCost: 3000, baseTps: 25 },
    { id: "restaurante", name: "Bar de tapas", icon: "🍷", desc: "Restaurante de tapas", baseCost: 15000, baseTps: 100 },
    { id: "fabrica", name: "Fábrica", icon: "🏭", desc: "Fábrica industrial de pinchos", baseCost: 80000, baseTps: 500 }
  ];

  // Iconos SVG propios para ingredientes sin emoji fiable
  // (🫒 no existe en Windows 10, y no hay emoji de chorizo ni de patata Kennebec)
  const SVG_ICONS = {
    espatula: `<svg viewBox="0 0 48 48" aria-hidden="true">
      <g transform="rotate(-35 24 24)" stroke="#6e4520" stroke-width="1.8" stroke-linejoin="round">
        <rect x="21.5" y="24" width="5" height="21" rx="2.5" fill="#b9814a"/>
        <path d="M15 4h18a2 2 0 0 1 2 2v13c0 3-3 5-6 5H19c-3 0-6-2-6-5V6a2 2 0 0 1 2-2z" fill="#dcae72"/>
        <path d="M19.5 8v11M24 8v11M28.5 8v11" stroke="#9c6a36" stroke-width="1.8" stroke-linecap="round"/>
        <circle cx="24" cy="41" r="1.1" fill="#6e4520" stroke="none"/>
      </g>
    </svg>`,
    aceite: `<svg viewBox="0 0 48 48" aria-hidden="true">
      <rect x="20" y="3" width="8" height="5" rx="1.5" fill="#3a2416"/>
      <path d="M20.5 8h7v6l4 5v22a4 4 0 0 1-4 4h-7a4 4 0 0 1-4-4V19l4-5z" fill="#b9b62c" stroke="#5c6418" stroke-width="2" stroke-linejoin="round"/>
      <path d="M19.5 21v18" stroke="#fff" stroke-opacity=".5" stroke-width="2" stroke-linecap="round"/>
      <rect x="18.5" y="23" width="11" height="12" rx="1.5" fill="#fff4d6"/>
      <ellipse cx="23" cy="30" rx="2.8" ry="3.4" fill="#4f6b1d"/>
      <path d="M24.5 27c2.5-2.6 4.6-2 4.6-2s-.8 2.8-4 3.1z" fill="#7f9b2f"/>
    </svg>`,
    patata: `<svg viewBox="0 0 48 48" aria-hidden="true">
      <path d="M8 27c-2-9 6-18 17-18 10 0 16 6 15 15-1 9-9 16-19 15-7-.6-12-5-13-12z" fill="#c99350" stroke="#7a4f1f" stroke-width="2"/>
      <path d="M14 21c2-4 6-6.5 11-6.5" stroke="#ecc790" stroke-width="2.5" fill="none" stroke-linecap="round"/>
      <g fill="#6b4218"><circle cx="30" cy="19" r="1.4"/><circle cx="19" cy="30" r="1.3"/><circle cx="32" cy="30" r="1.5"/><circle cx="25" cy="34" r="1"/></g>
    </svg>`,
    chorizo: `<svg viewBox="0 0 48 48" aria-hidden="true">
      <path d="M38 11l4-4M10 34l-4 3" stroke="#d9c39a" stroke-width="2.2" stroke-linecap="round"/>
      <path d="M8 30c2-12 14-20 28-18 4 .6 5 5 1.5 6.5C26 20 17 26 15 34c-1 4-8 2-7-4z" fill="#b3261e" stroke="#6e120c" stroke-width="2" stroke-linejoin="round"/>
      <g fill="#f7cdb0"><circle cx="19" cy="22" r="1.4"/><circle cx="27" cy="17" r="1.2"/><circle cx="13" cy="29" r="1.2"/><circle cx="33" cy="14.5" r="1"/></g>
      <circle cx="35" cy="35" r="7.5" fill="#c8321f" stroke="#6e120c" stroke-width="2"/>
      <g fill="#f7cdb0"><circle cx="33" cy="33" r="1.4"/><circle cx="37.5" cy="36.5" r="1.6"/><circle cx="33.5" cy="38" r="1"/></g>
    </svg>`
  };

  // tags: efectos cortos que se muestran como badges
  const UPGRADES_DATA = [
    { id: "espatula", name: "Espátula de madera", svg: SVG_ICONS.espatula, desc: "Clic ×2", cost: 75, tags: [["click", "👆 ×2"]] },
    { id: "aceite", name: "Aceite de oliva", svg: SVG_ICONS.aceite, desc: "Clic y producción +25%", cost: 350, tags: [["click", "👆 +25%"], ["prod", "⚡ +25%"]] },
    { id: "huevos", name: "Huevos camperos", icon: "🥚", desc: "Gallinas ×2", cost: 1200, tags: [["prod", "🐔 ×2"]] },
    { id: "patata", name: "Patata Kennebec", svg: SVG_ICONS.patata, desc: "Huertos ×2", cost: 5500, tags: [["prod", "🥔 ×2"]] },
    { id: "queso", name: "Queso manchego", icon: "🧀", desc: "Producción +50%", cost: 18000, tags: [["prod", "⚡ +50%"]] },
    { id: "chorizo", name: "Chorizo ibérico", svg: SVG_ICONS.chorizo, desc: "Clic y producción ×2", cost: 75000, tags: [["click", "👆 ×2"], ["prod", "⚡ ×2"]] }
  ];

  // pinta un icono: SVG propio (constante interna) o emoji
  function setIcon(node, item) {
    if (item.svg) node.innerHTML = item.svg;
    else node.textContent = item.icon;
  }

  const ACHIEVEMENTS_DATA = [
    { id: "primer_pincho", title: "Primer pincho", desc: "1 clic", icon: "🍴", check: (s) => s.totalClicks >= 1 },
    { id: "pinche_cocina", title: "Pinche", desc: "100 tortillas", icon: "👨‍🍳", check: (s) => s.totalEarned >= 100 },
    { id: "cebolla_maestra", title: "Con cebolla", desc: "Receta 🧅", icon: "🧅", check: (s) => s.totalEarned >= EVOLUTIONS[1].minTotal },
    { id: "mil_tortillas", title: "1.000 tortillas", desc: "1.000 en total", icon: "🏅", check: (s) => s.totalEarned >= 1000 },
    { id: "abuela_orgullosa", title: "Sazón de abuela", desc: "5 abuelas", icon: "❤️", check: (s) => (s.buildings.abuela || 0) >= 5 },
    { id: "fiebre_queso", title: "Corazón fundido", desc: "Receta 🧀", icon: "🧀", check: (s) => s.totalEarned >= EVOLUTIONS[2].minTotal },
    { id: "cazador_pinchos", title: "Cazador de tapas", desc: "1 pincho dorado", icon: "✨", check: (s) => s.goldenClicked >= 1 },
    { id: "maestro_tortillero", title: "Maestro", desc: "100 /s", icon: "🔥", check: (_, tps) => tps >= 100 },
    { id: "receta_suprema", title: "Receta suprema", desc: "Receta 👑", icon: "👑", check: (s) => s.totalEarned >= EVOLUTIONS[3].minTotal },
    { id: "imperio_pinxo", title: "Imperio del pincho", desc: "250.000 en total", icon: "🏆", check: (s) => s.totalEarned >= 250000 }
  ];

  // colores de migas según la receta
  const CRUMB_COLORS = {
    1: ["#ffd15c", "#f4b41a", "#fff0b3", "#d98c1c"],
    2: ["#ffd15c", "#b8692a", "#e8a957", "#8a4510"],
    3: ["#ffe066", "#ffd54a", "#fff6c4", "#f0a52a"],
    4: ["#d8412c", "#ffd54a", "#3f8a2c", "#a8231a"]
  };

  /* =========================================================
     2. SONIDO (WEB AUDIO API)
     ========================================================= */
  class SoundEngine {
    constructor() {
      this.ctx = null;
      this.muted = false;
      this.unlocked = false; // el navegador solo permite audio tras un gesto del usuario
    }

    unlock() {
      this.unlocked = true;
      this.init();
    }

    init() {
      if (!this.ctx) {
        const AudioCtx = window.AudioContext || window.webkitAudioContext;
        if (!AudioCtx) return;
        try {
          this.ctx = new AudioCtx();
        } catch (err) {
          return;
        }
      }
      if (this.ctx.state === "suspended") {
        this.ctx.resume().catch(() => {});
      }
    }

    playTone(freq, type, duration, gainVal = 0.12, delay = 0) {
      if (this.muted || !this.unlocked) return;
      this.init();
      if (!this.ctx) return;

      const now = this.ctx.currentTime + delay;
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();

      osc.type = type;
      osc.frequency.setValueAtTime(freq, now);
      gain.gain.setValueAtTime(0.001, now);
      gain.gain.exponentialRampToValueAtTime(gainVal, now + 0.015);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);

      osc.connect(gain);
      gain.connect(this.ctx.destination);
      osc.start(now);
      osc.stop(now + duration + 0.02);
    }

    playClick() {
      const pitch = 260 + Math.random() * 55;
      this.playTone(pitch, "triangle", 0.09, 0.14);
      this.playTone(pitch * 1.5, "sine", 0.06, 0.06, 0.01);
    }

    playBuy() {
      this.playTone(523.25, "sine", 0.12, 0.12, 0);
      this.playTone(659.25, "sine", 0.16, 0.12, 0.07);
    }

    playAchievement() {
      [523.25, 659.25, 783.99, 1046.5].forEach((f, i) => this.playTone(f, "triangle", 0.2 + i * 0.05, 0.13, i * 0.09));
    }

    playGolden() {
      [783.99, 987.77, 1174.66, 1567.98].forEach((f, i) => this.playTone(f, "sine", 0.15 + i * 0.07, 0.14, i * 0.07));
    }
  }

  const sound = new SoundEngine();

  /* =========================================================
     3. ESTADO Y FORMATO DE NÚMEROS
     ========================================================= */
  function createDefaultState() {
    const buildings = {};
    BUILDINGS_DATA.forEach((b) => (buildings[b.id] = 0));
    const upgrades = {};
    UPGRADES_DATA.forEach((u) => (upgrades[u.id] = false));

    return {
      tortillas: 0,
      totalEarned: 0,
      totalClicks: 0,
      goldenClicked: 0,
      buildings,
      upgrades,
      achievements: {},
      muted: false
    };
  }

  // Limpia cualquier partida cargada/importada: evita NaN, negativos, strings o claves desconocidas
  function sanitizeState(raw) {
    const clean = createDefaultState();
    if (!raw || typeof raw !== "object") return clean;

    const num = (v) => {
      const n = Number(v);
      return Number.isFinite(n) && n > 0 ? n : 0;
    };

    clean.tortillas = num(raw.tortillas);
    clean.totalEarned = Math.max(num(raw.totalEarned), clean.tortillas);
    clean.totalClicks = Math.floor(num(raw.totalClicks));
    clean.goldenClicked = Math.floor(num(raw.goldenClicked));
    clean.muted = raw.muted === true;

    const rb = raw.buildings && typeof raw.buildings === "object" ? raw.buildings : {};
    BUILDINGS_DATA.forEach((b) => (clean.buildings[b.id] = Math.floor(num(rb[b.id]))));

    const ru = raw.upgrades && typeof raw.upgrades === "object" ? raw.upgrades : {};
    UPGRADES_DATA.forEach((u) => (clean.upgrades[u.id] = ru[u.id] === true));

    const ra = raw.achievements && typeof raw.achievements === "object" ? raw.achievements : {};
    ACHIEVEMENTS_DATA.forEach((a) => {
      if (ra[a.id] === true) clean.achievements[a.id] = true;
    });

    return clean;
  }

  let state = createDefaultState();
  let frenzyEndTime = 0;
  let lastTick = performance.now();
  let currentEvoLevel = 1;   // nivel lógico (para detectar subidas)
  let renderedEvoLevel = 0;  // nivel pintado en pantalla (0 = aún sin pintar)
  let goldenTimer = null;

  const UNITS = [
    { value: 1e18, symbol: "T" },
    { value: 1e15, symbol: "mil B" },
    { value: 1e12, symbol: "B" },
    { value: 1e9, symbol: "mil M" },
    { value: 1e6, symbol: "M" }
  ];

  const groupThousands = (n) => String(Math.floor(n)).replace(/\B(?=(\d{3})+(?!\d))/g, ".");

  // < 1.000: con 1 decimal opcional · < 1 millón: "12.345" · resto: "1,23 M"
  function formatNumber(num, decimals = false) {
    if (!Number.isFinite(num) || num <= 0) return "0";

    if (num < 1000) {
      if (decimals) {
        const r = Math.round(num * 10) / 10;
        return Number.isInteger(r) ? String(r) : r.toFixed(1).replace(".", ",");
      }
      return String(Math.floor(num));
    }
    if (num < 1e6) return groupThousands(num);

    if (num >= 1e21) return num.toExponential(2).replace(".", ",");
    for (const unit of UNITS) {
      if (num >= unit.value) {
        // truncar (no redondear) evita mostrar "1.000,00 M"
        const v = Math.floor((num / unit.value) * 100) / 100;
        return `${v.toFixed(2).replace(".", ",")} ${unit.symbol}`;
      }
    }
    return groupThousands(num);
  }

  /* =========================================================
     4. CÁLCULOS DE PRODUCCIÓN
     ========================================================= */
  function getCurrentEvolution() {
    let active = EVOLUTIONS[0];
    for (const evo of EVOLUTIONS) {
      if (state.totalEarned >= evo.minTotal) active = evo;
    }
    return active;
  }

  function getNextEvolution(evo) {
    return EVOLUTIONS.find((e) => e.level === evo.level + 1) || null;
  }

  function isFrenzyActive() {
    return performance.now() < frenzyEndTime;
  }

  function getBuildingCost(building) {
    const owned = state.buildings[building.id] || 0;
    return Math.floor(building.baseCost * Math.pow(1.15, owned));
  }

  function getBuildingUnitTps(building) {
    let tps = building.baseTps;
    if (building.id === "gallina" && state.upgrades.huevos) tps *= 2;
    if (building.id === "huerto" && state.upgrades.patata) tps *= 2;
    return tps;
  }

  function getGlobalTpsMultiplier() {
    let mult = getCurrentEvolution().multiplier;
    if (state.upgrades.aceite) mult *= 1.25;
    if (state.upgrades.queso) mult *= 1.5;
    if (state.upgrades.chorizo) mult *= 2;
    if (isFrenzyActive()) mult *= 5;
    return mult;
  }

  function getTotalTps() {
    let base = 0;
    for (const b of BUILDINGS_DATA) {
      base += (state.buildings[b.id] || 0) * getBuildingUnitTps(b);
    }
    return base * getGlobalTpsMultiplier();
  }

  function getTpc() {
    let tpc = 1;
    if (state.upgrades.espatula) tpc *= 2;
    tpc *= getCurrentEvolution().multiplier;
    if (state.upgrades.aceite) tpc *= 1.25;
    if (state.upgrades.chorizo) tpc *= 2;
    if (isFrenzyActive()) tpc *= 5;
    return tpc;
  }

  function addTortillas(amount) {
    if (!Number.isFinite(amount) || amount <= 0) return;
    state.tortillas += amount;
    state.totalEarned += amount;
  }

  function spend(amount) {
    state.tortillas = Math.max(0, state.tortillas - amount);
  }

  /* =========================================================
     5. DOM
     ========================================================= */
  const $ = (id) => document.getElementById(id);
  const dom = {
    tortillaCount: $("tortilla-count"),
    tpsDisplay: $("tps-display"),
    tpcDisplay: $("tpc-display"),
    multiplierBadge: $("multiplier-badge"),
    evoBadge: $("evo-badge"),
    evoMultTag: $("evo-mult-tag"),
    evoSteps: $("evo-steps"),
    evoBar: document.querySelector(".evo-bar"),
    evoProgressFill: $("evo-progress-fill"),
    evoProgressText: $("evo-progress-text"),
    arena: $("tortilla-arena"),
    tortillaBtn: $("tortilla-btn"),
    fxLayer: $("fx-layer"),
    levelupPop: $("levelup-pop"),
    totalEarned: $("total-earned-display"),
    totalClicks: $("total-clicks-display"),
    autosaveStatus: $("autosave-status"),
    buildingsList: $("buildings-list"),
    upgradesList: $("upgrades-list"),
    ownedUpgrades: $("owned-upgrades"),
    achievementsList: $("achievements-list"),
    prodBadge: $("prod-badge"),
    upgradesBadge: $("upgrades-badge"),
    achievementsBadge: $("achievements-badge"),
    frenzyBanner: $("frenzy-banner"),
    frenzyTimer: $("frenzy-timer"),
    frenzyBarFill: $("frenzy-bar-fill"),
    goldenLayer: $("golden-event-layer"),
    toastContainer: $("toast-container"),
    btnSound: $("btn-sound"),
    btnSave: $("btn-save"),
    btnExport: $("btn-export"),
    btnImport: $("btn-import"),
    btnReset: $("btn-reset"),
    menu: $("menu"),
    modal: $("io-modal"),
    modalTitle: $("modal-title"),
    modalDesc: $("modal-desc"),
    modalTextarea: $("modal-textarea"),
    modalActionBtn: $("modal-action-btn"),
    modalCancelBtn: $("modal-cancel-btn"),
    modalClose: $("modal-close")
  };

  // referencias cacheadas de cada tarjeta (evita getElementById 10 veces por segundo)
  let buildingRefs = {};
  let upgradeRefs = {};

  // solo toca el DOM si el texto cambia
  function setText(el, text) {
    if (el && el.textContent !== text) el.textContent = text;
  }

  function el(tag, className, text) {
    const node = document.createElement(tag);
    if (className) node.className = className;
    if (text !== undefined) node.textContent = text;
    return node;
  }

  function showToast(title, body = "") {
    while (dom.toastContainer.children.length >= MAX_TOASTS) {
      dom.toastContainer.firstElementChild.remove();
    }
    const toast = el("div", "toast");
    toast.append(el("b", "", title));
    if (body) toast.append(el("span", "", body));
    dom.toastContainer.appendChild(toast);

    setTimeout(() => {
      toast.classList.add("out");
      setTimeout(() => toast.remove(), 260);
    }, 3000);
  }

  function updateSoundButton() {
    dom.btnSound.textContent = state.muted ? "🔇" : "🔊";
    dom.btnSound.setAttribute("aria-pressed", String(!state.muted));
    dom.btnSound.title = state.muted ? "Sonido desactivado" : "Sonido activado";
  }

  /* ---------- Tienda: producción ---------- */
  function renderBuildingsShop() {
    dom.buildingsList.innerHTML = "";
    buildingRefs = {};

    for (const b of BUILDINGS_DATA) {
      const card = el("div", "item");
      card.title = b.desc;

      const icon = el("div", "item-icon");
      setIcon(icon, b); // primero el icono (setIcon reemplaza el contenido)
      const qty = el("span", "item-qty");
      icon.append(qty);

      const info = el("div", "item-info");
      const name = el("div", "item-name", b.name);
      const meta = el("div", "item-meta");
      const unit = el("span", "tag prod");
      const total = el("span", "");
      meta.append(unit, total);
      info.append(name, meta);

      const btn = el("button", "buy");
      btn.type = "button";
      const price = el("span", "");
      btn.append(el("span", "coin"), price);
      btn.addEventListener("click", () => buyBuilding(b.id));

      card.append(icon, info, btn);
      dom.buildingsList.appendChild(card);
      buildingRefs[b.id] = { card, qty, unit, total, btn, price };
    }
  }

  /* ---------- Tienda: mejoras ---------- */
  function renderUpgradesShop() {
    dom.upgradesList.innerHTML = "";
    dom.ownedUpgrades.innerHTML = "";
    upgradeRefs = {};

    const pending = UPGRADES_DATA.filter((u) => !state.upgrades[u.id]).sort((a, b) => a.cost - b.cost);
    const owned = UPGRADES_DATA.filter((u) => state.upgrades[u.id]);

    for (const u of pending) {
      const card = el("div", "item");
      card.title = u.desc;

      const icon = el("div", "item-icon");
      setIcon(icon, u);
      const info = el("div", "item-info");
      const meta = el("div", "item-meta");
      u.tags.forEach(([type, label]) => meta.append(el("span", `tag ${type}`, label)));
      info.append(el("div", "item-name", u.name), meta);

      const btn = el("button", "buy");
      btn.type = "button";
      btn.append(el("span", "coin"), el("span", "", formatNumber(u.cost)));
      btn.addEventListener("click", () => buyUpgrade(u.id));

      card.append(icon, info, btn);
      dom.upgradesList.appendChild(card);
      upgradeRefs[u.id] = { card, btn };
    }

    if (pending.length === 0) {
      dom.upgradesList.append(el("div", "empty", "✅ ¡Todas compradas!"));
    }

    dom.ownedUpgrades.hidden = owned.length === 0;
    if (owned.length) {
      dom.ownedUpgrades.append(el("span", "", "Compradas:"));
      owned.forEach((u) => {
        const chip = el("span", "");
        setIcon(chip, u);
        chip.title = `${u.name} · ${u.desc}`;
        dom.ownedUpgrades.append(chip);
      });
    }
  }

  /* ---------- Logros ---------- */
  function renderAchievements() {
    dom.achievementsList.innerHTML = "";
    let unlockedCount = 0;

    for (const ach of ACHIEVEMENTS_DATA) {
      const unlocked = Boolean(state.achievements[ach.id]);
      if (unlocked) unlockedCount++;

      const item = el("div", `ach ${unlocked ? "unlocked" : "locked"}`);
      const text = el("div", "ach-text");
      text.append(el("div", "ach-title", ach.title), el("div", "ach-desc", ach.desc));
      item.append(el("span", "ach-icon", unlocked ? ach.icon : "🔒"), text);
      dom.achievementsList.appendChild(item);
    }

    dom.achievementsBadge.textContent = `${unlockedCount}/${ACHIEVEMENTS_DATA.length}`;
  }

  /* ---------- Evolución ---------- */
  /* ---------- Ingredientes sobre la foto ---------- */
  // [left %, top %, giro en grados] dentro de la tortilla de la foto
  const TOPPINGS = {
    onion: [[30, 32, 20], [58, 24, -30], [74, 44, 60], [40, 55, 110], [24, 62, -70], [55, 72, 15], [70, 66, 150], [46, 38, 200], [80, 30, 40], [36, 80, -20]],
    cheeseLobe: [[12, 48, 20], [88, 52, -15], [50, 12, 80], [42, 88, 10], [78, 78, 40], [22, 24, -30]],
    chorizo: [[33, 30, 10], [63, 27, -20], [50, 50, 40], [27, 58, 0], [73, 55, 70], [44, 76, -30], [69, 78, 20]],
    leaf: [[44, 20, 30], [80, 41, -40], [19, 45, 80], [58, 63, 10], [36, 66, -60], [58, 88, 120], [85, 66, 30]]
  };

  function renderToppings() {
    const box = $("toppings");
    if (!box) return;
    box.innerHTML = "";
    const add = (cls, [x, y, r], i) => {
      const s = el("span", `tp ${cls}`);
      s.style.left = `${x}%`;
      s.style.top = `${y}%`;
      s.style.setProperty("--r", `${r}deg`);
      s.style.setProperty("--d", `${i * 0.05}s`); // aparecen uno tras otro
      box.appendChild(s);
    };
    // orden = capas: cebolla, queso, chorizo y perejil encima
    TOPPINGS.onion.forEach((p, i) => add("tp-onion", p, i));
    TOPPINGS.cheeseLobe.forEach((p, i) => add("tp-cheese-lobe", p, i));
    add("tp-cheese", [50, 50, 0], 0);
    add("tp-cheese-sheen", [50, 50, 0], 0);
    TOPPINGS.chorizo.forEach((p, i) => add("tp-chorizo", p, i));
    TOPPINGS.leaf.forEach((p, i) => add("tp-leaf", p, i));
  }

  function renderEvoSteps() {
    dom.evoSteps.innerHTML = "";
    EVOLUTIONS.forEach((evo) => {
      const li = el("li", "", evo.icon);
      li.title = `${evo.name} · ×${String(evo.multiplier).replace(".", ",")}`;
      li.dataset.level = evo.level;
      dom.evoSteps.appendChild(li);
    });
  }

  // silent = true al cargar/importar/reiniciar: no celebra el cambio de nivel
  function updateEvolution(silent = false) {
    const evo = getCurrentEvolution();

    if (evo.level !== renderedEvoLevel) {
      const leveledUp = evo.level > currentEvoLevel;
      currentEvoLevel = evo.level;
      renderedEvoLevel = evo.level;
      document.body.dataset.level = String(evo.level);

      const mult = String(evo.multiplier).replace(".", ",");
      dom.evoBadge.textContent = `${evo.icon} ${evo.short}`;
      dom.evoBadge.title = evo.name;
      dom.evoMultTag.textContent = `×${mult}`;
      dom.tortillaBtn.setAttribute("aria-label", `Cocinar: ${evo.name}`);
      dom.evoSteps.querySelectorAll("li").forEach((li) => {
        const lvl = Number(li.dataset.level);
        li.classList.toggle("done", lvl < evo.level);
        li.classList.toggle("current", lvl === evo.level);
      });

      if (leveledUp && !silent) celebrateLevelUp(evo);
    }

    // barra de progreso hacia la siguiente receta
    const next = getNextEvolution(evo);
    let pct = 100;
    if (next) {
      const span = next.minTotal - evo.minTotal;
      pct = Math.min(100, Math.max(0, ((state.totalEarned - evo.minTotal) / span) * 100));
      setText(dom.evoProgressText, `${formatNumber(state.totalEarned)} / ${formatNumber(next.minTotal)} → ${next.icon}`);
    } else {
      setText(dom.evoProgressText, "👑 Receta máxima");
    }
    dom.evoProgressFill.style.width = `${pct.toFixed(1)}%`;
    dom.evoBar.setAttribute("aria-valuenow", String(Math.round(pct)));
  }

  function celebrateLevelUp(evo) {
    sound.playAchievement();

    dom.levelupPop.innerHTML = "";
    dom.levelupPop.append(
      el("span", "lu-icon", evo.icon),
      el("div", "lu-title", `¡Nivel ${evo.level}! ${evo.short}`),
      el("div", "lu-mult", `Producción ×${String(evo.multiplier).replace(".", ",")}`)
    );
    // reiniciar la animación
    dom.levelupPop.hidden = true;
    void dom.levelupPop.offsetWidth;
    dom.levelupPop.hidden = false;
    clearTimeout(celebrateLevelUp.timer);
    celebrateLevelUp.timer = setTimeout(() => (dom.levelupPop.hidden = true), 2400);

    const ring = el("div", "fx-ring");
    dom.fxLayer.appendChild(ring);
    setTimeout(() => ring.remove(), 950);

    const rect = dom.fxLayer.getBoundingClientRect();
    spawnParticles(rect.width / 2, rect.height / 2, 24, 140);
  }

  /* ---------- Actualización periódica ---------- */
  function updateUI() {
    const tps = getTotalTps();
    const tpc = getTpc();
    const globalMult = getGlobalTpsMultiplier();

    setText(dom.tortillaCount, formatNumber(state.tortillas));
    setText(dom.tpsDisplay, formatNumber(tps, true));
    setText(dom.tpcDisplay, formatNumber(tpc, true));
    setText(dom.multiplierBadge, `×${formatNumber(globalMult, true)}`);
    setText(dom.totalEarned, formatNumber(state.totalEarned));
    setText(dom.totalClicks, formatNumber(state.totalClicks));

    updateEvolution();

    // edificios
    let affordableBuildings = 0;
    for (const b of BUILDINGS_DATA) {
      const refs = buildingRefs[b.id];
      if (!refs) continue;
      const owned = state.buildings[b.id] || 0;
      const cost = getBuildingCost(b);
      const unitTps = getBuildingUnitTps(b) * globalMult;
      const canAfford = state.tortillas >= cost;
      if (canAfford) affordableBuildings++;

      setText(refs.qty, String(owned));
      refs.qty.classList.toggle("zero", owned === 0);
      setText(refs.unit, `+${formatNumber(unitTps, true)}/s`);
      setText(refs.total, owned > 0 ? `total ${formatNumber(unitTps * owned, true)}/s` : "");
      setText(refs.price, formatNumber(cost));
      refs.btn.disabled = !canAfford;
      refs.btn.style.setProperty("--p", `${Math.min(100, (state.tortillas / cost) * 100).toFixed(1)}%`);
      refs.card.classList.toggle("affordable", canAfford);
      refs.card.classList.toggle("locked", !canAfford);
    }
    setText(dom.prodBadge, String(affordableBuildings));
    dom.prodBadge.hidden = affordableBuildings === 0;

    // mejoras
    let affordableUpgrades = 0;
    for (const u of UPGRADES_DATA) {
      const refs = upgradeRefs[u.id];
      if (!refs || state.upgrades[u.id]) continue;
      const canAfford = state.tortillas >= u.cost;
      if (canAfford) affordableUpgrades++;

      refs.btn.disabled = !canAfford;
      refs.btn.style.setProperty("--p", `${Math.min(100, (state.tortillas / u.cost) * 100).toFixed(1)}%`);
      refs.card.classList.toggle("affordable", canAfford);
      refs.card.classList.toggle("locked", !canAfford);
    }
    setText(dom.upgradesBadge, String(affordableUpgrades));
    dom.upgradesBadge.hidden = affordableUpgrades === 0;

    // frenesí
    if (isFrenzyActive()) {
      const remaining = Math.max(0, (frenzyEndTime - performance.now()) / 1000);
      dom.frenzyBanner.hidden = false;
      setText(dom.frenzyTimer, remaining.toFixed(1).replace(".", ","));
      dom.frenzyBarFill.style.width = `${(remaining / (FRENZY_MS / 1000)) * 100}%`;
    } else {
      dom.frenzyBanner.hidden = true;
    }
  }

  function renderAll() {
    renderBuildingsShop();
    renderUpgradesShop();
    renderAchievements();
    updateSoundButton();
    updateEvolution(true);
    updateUI();
  }

  /* =========================================================
     6. CLICS, PARTÍCULAS Y COMPRAS
     ========================================================= */
  function spawnParticles(x, y, count = 8, spread = 55) {
    // límite de nodos para que el spam de clics no sature el DOM
    if (dom.fxLayer.childElementCount > 120) return;
    const colors = CRUMB_COLORS[currentEvoLevel] || CRUMB_COLORS[1];

    for (let i = 0; i < count; i++) {
      const p = el("span", "particle");
      const size = 5 + Math.random() * 6;
      const angle = (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.5;
      const dist = spread * 0.8 + Math.random() * spread;

      p.style.width = `${size}px`;
      p.style.height = `${size}px`;
      p.style.left = `${x}px`;
      p.style.top = `${y}px`;
      p.style.backgroundColor = colors[i % colors.length];
      p.style.setProperty("--dx", `${Math.cos(angle) * dist}px`);
      p.style.setProperty("--dy", `${Math.sin(angle) * dist - 15}px`);
      dom.fxLayer.appendChild(p);
      setTimeout(() => p.remove(), 720);
    }
  }

  function spawnClickEffects(event, amount) {
    const rect = dom.fxLayer.getBoundingClientRect();
    // con teclado (Enter/Espacio) event.detail es 0 → usar el centro
    const fromPointer = event && event.detail > 0;
    const x = fromPointer ? event.clientX - rect.left : rect.width / 2;
    const y = fromPointer ? event.clientY - rect.top : rect.height / 2;

    if (dom.fxLayer.childElementCount < 120) {
      const num = el("div", "floating-number", `+${formatNumber(amount, true)}`);
      num.style.left = `${x}px`;
      num.style.top = `${y}px`;
      dom.fxLayer.appendChild(num);
      setTimeout(() => num.remove(), 920);
    }
    spawnParticles(x, y);
  }

  function animateTortilla() {
    if (typeof dom.tortillaBtn.animate !== "function") return;
    dom.tortillaBtn.animate(
      [
        { transform: "scale(1)" },
        { transform: "scale(0.93) rotate(-2deg)" },
        { transform: "scale(1.04) rotate(1deg)" },
        { transform: "scale(1)" }
      ],
      { duration: 260, easing: "ease-out" }
    );
  }

  function handleTortillaClick(event) {
    const gain = getTpc();
    addTortillas(gain);
    state.totalClicks += 1;

    sound.playClick();
    animateTortilla();
    spawnClickEffects(event, gain);
    checkAchievements();
    updateUI();
  }

  function flashCard(card) {
    if (!card) return;
    card.classList.remove("bought");
    void card.offsetWidth;
    card.classList.add("bought");
  }

  function buyBuilding(buildingId) {
    const building = BUILDINGS_DATA.find((b) => b.id === buildingId);
    if (!building) return;

    const cost = getBuildingCost(building);
    if (state.tortillas < cost) return;

    spend(cost);
    state.buildings[buildingId] = (state.buildings[buildingId] || 0) + 1;

    sound.playBuy();
    flashCard(buildingRefs[buildingId] && buildingRefs[buildingId].card);
    checkAchievements();
    updateUI();
  }

  function buyUpgrade(upgradeId) {
    const upgrade = UPGRADES_DATA.find((u) => u.id === upgradeId);
    if (!upgrade || state.upgrades[upgradeId]) return;
    if (state.tortillas < upgrade.cost) return;

    spend(upgrade.cost);
    state.upgrades[upgradeId] = true;

    sound.playBuy();
    showToast(`${upgrade.icon || "✨"} ${upgrade.name}`, upgrade.desc);
    renderUpgradesShop();
    checkAchievements();
    updateUI();
  }

  function checkAchievements() {
    const tps = getTotalTps();
    let unlockedNew = false;

    for (const ach of ACHIEVEMENTS_DATA) {
      if (!state.achievements[ach.id] && ach.check(state, tps)) {
        state.achievements[ach.id] = true;
        unlockedNew = true;
        showToast(`🏆 ${ach.title}`, ach.desc);
      }
    }

    if (unlockedNew) {
      sound.playAchievement();
      renderAchievements();
    }
  }

  /* =========================================================
     7. EVENTO ALEATORIO: PINCHO DORADO / TAPA GRATIS
     ========================================================= */
  function spawnGoldenEvent() {
    if (dom.goldenLayer.children.length > 0 || document.hidden) return;

    const isFrenzyType = Math.random() < 0.55;
    const btn = el("button", "golden-pincho", isFrenzyType ? "✨" : "🎁");
    btn.type = "button";
    btn.setAttribute("aria-label", isFrenzyType ? "Pincho dorado: frenesí ×5" : "Tapa gratis");
    btn.append(el("small", "", isFrenzyType ? "×5" : "Gratis"));

    const size = 76;
    const maxX = Math.max(20, window.innerWidth - size - 20);
    const maxY = Math.max(90, window.innerHeight - size - 40);
    btn.style.left = `${20 + Math.random() * (maxX - 20)}px`;
    btn.style.top = `${80 + Math.random() * Math.max(0, maxY - 80)}px`;

    const autoRemove = setTimeout(() => btn.remove(), 9000);

    btn.addEventListener("click", () => {
      clearTimeout(autoRemove);
      btn.remove();

      state.goldenClicked += 1;
      sound.playGolden();

      if (isFrenzyType) {
        frenzyEndTime = performance.now() + FRENZY_MS;
        showToast("🔥 ¡Frenesí ×5!", "10 segundos");
      } else {
        const bonus = Math.max(50, Math.floor(getTotalTps() * 15 + getTpc() * 25));
        addTortillas(bonus);
        showToast("🎁 Tapa gratis", `+${formatNumber(bonus)} tortillas`);
      }

      checkAchievements();
      updateUI();
    });

    dom.goldenLayer.appendChild(btn);
  }

  function scheduleNextGoldenEvent(delayMs = 28000 + Math.random() * 25000) {
    clearTimeout(goldenTimer);
    goldenTimer = setTimeout(() => {
      spawnGoldenEvent();
      scheduleNextGoldenEvent();
    }, delayMs);
  }

  /* =========================================================
     8. GUARDADO, EXPORTAR, IMPORTAR Y REINICIAR
     ========================================================= */
  function saveGame(manual = false) {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
      const time = new Date().toLocaleTimeString("es-ES", { hour: "2-digit", minute: "2-digit" });
      setText(dom.autosaveStatus, `💾 ${time}`);
      if (manual) showToast("💾 Guardado");
    } catch (err) {
      console.warn("No se pudo guardar la partida:", err);
      if (manual) showToast("⚠️ No se pudo guardar", "Almacenamiento no disponible");
    }
  }

  function loadGame() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) state = sanitizeState(JSON.parse(raw));
    } catch (err) {
      console.warn("Partida guardada corrupta, se empieza de cero:", err);
      state = createDefaultState();
    }
    sound.muted = state.muted;
    currentEvoLevel = getCurrentEvolution().level;
  }

  // aplica un estado nuevo (importar / reiniciar) dejando todo sincronizado
  function applyState(newState) {
    state = newState;
    sound.muted = state.muted;
    frenzyEndTime = 0;
    currentEvoLevel = getCurrentEvolution().level;
    dom.goldenLayer.innerHTML = "";
    dom.fxLayer.innerHTML = "";
    dom.levelupPop.hidden = true;
    renderAll();
    saveGame(false);
  }

  function closeMenu() {
    dom.menu.open = false;
  }

  function openModal() {
    closeMenu();
    dom.modal.hidden = false;
    dom.modalTextarea.focus();
  }

  function closeModal() {
    dom.modal.hidden = true;
  }

  function copyText(text) {
    const fallback = () => {
      dom.modalTextarea.select();
      try {
        return document.execCommand("copy");
      } catch (err) {
        return false;
      }
    };
    if (navigator.clipboard && window.isSecureContext) {
      return navigator.clipboard.writeText(text).then(() => true, fallback);
    }
    return Promise.resolve(fallback());
  }

  function openExportModal() {
    const code = btoa(encodeURIComponent(JSON.stringify(state)));
    dom.modalTitle.textContent = "📤 Exportar";
    dom.modalDesc.textContent = "Guarda este código como copia de seguridad.";
    dom.modalTextarea.value = code;
    dom.modalTextarea.readOnly = true;
    dom.modalActionBtn.textContent = "Copiar";
    dom.modalActionBtn.onclick = () => {
      copyText(code).then((ok) => {
        showToast(ok ? "📋 Copiado" : "⚠️ Cópialo a mano");
        if (ok) closeModal();
      });
    };
    openModal();
    dom.modalTextarea.select();
  }

  function openImportModal() {
    dom.modalTitle.textContent = "📥 Importar";
    dom.modalDesc.textContent = "Pega un código exportado.";
    dom.modalTextarea.value = "";
    dom.modalTextarea.readOnly = false;
    dom.modalActionBtn.textContent = "Cargar";
    dom.modalActionBtn.onclick = () => {
      const rawCode = dom.modalTextarea.value.trim();
      if (!rawCode) return;
      try {
        const decoded = JSON.parse(decodeURIComponent(atob(rawCode)));
        if (!decoded || typeof decoded !== "object") throw new Error("Formato no válido");
        applyState(sanitizeState(decoded));
        closeModal();
        showToast("✅ Partida importada");
      } catch (err) {
        showToast("⚠️ Código no válido");
      }
    };
    openModal();
  }

  function resetGame() {
    closeMenu();
    if (!window.confirm("¿Reiniciar todo el progreso?")) return;

    try {
      localStorage.removeItem(STORAGE_KEY);
    } catch (err) {
      /* sin almacenamiento: no pasa nada */
    }
    applyState(createDefaultState());
    showToast("🔄 Cocina reiniciada");
  }

  /* =========================================================
     9. EVENTOS E INICIO
     ========================================================= */
  function setupEvents() {
    dom.tortillaBtn.addEventListener("click", handleTortillaClick);

    // desbloquear el audio con el primer gesto real del usuario
    // si la foto no carga, se muestra una tortilla hecha con CSS
    const img = $("tortilla-img");
    if (img) {
      const onImgError = () => dom.tortillaBtn.classList.add("no-img");
      img.addEventListener("error", onImgError);
      if (img.complete && img.naturalWidth === 0) onImgError();
    }

    const unlockAudio = (e) => {
      if (!e.isTrusted) return;
      sound.unlock();
      document.removeEventListener("pointerdown", unlockAudio, true);
      document.removeEventListener("keydown", unlockAudio, true);
    };
    document.addEventListener("pointerdown", unlockAudio, true);
    document.addEventListener("keydown", unlockAudio, true);

    // pestañas
    const tabs = document.querySelectorAll(".tab");
    tabs.forEach((tab) => {
      tab.addEventListener("click", () => {
        tabs.forEach((t) => {
          t.classList.toggle("active", t === tab);
          t.setAttribute("aria-selected", String(t === tab));
        });
        document.querySelectorAll(".tab-panel").forEach((p) => {
          p.classList.toggle("active", p.id === `tab-${tab.dataset.tab}`);
        });
      });
    });

    dom.btnSound.addEventListener("click", () => {
      state.muted = !state.muted;
      sound.muted = state.muted;
      updateSoundButton();
      if (!state.muted) sound.playClick();
    });

    dom.btnSave.addEventListener("click", () => saveGame(true));
    dom.btnExport.addEventListener("click", openExportModal);
    dom.btnImport.addEventListener("click", openImportModal);
    dom.btnReset.addEventListener("click", resetGame);

    // cerrar menú al hacer clic fuera
    document.addEventListener("click", (e) => {
      if (dom.menu.open && !dom.menu.contains(e.target)) closeMenu();
    });

    // modal: botones, clic en el fondo y tecla Escape
    dom.modalClose.addEventListener("click", closeModal);
    dom.modalCancelBtn.addEventListener("click", closeModal);
    dom.modal.addEventListener("click", (e) => {
      if (e.target === dom.modal) closeModal();
    });
    document.addEventListener("keydown", (e) => {
      if (e.key !== "Escape") return;
      if (!dom.modal.hidden) closeModal();
      closeMenu();
    });

    // guardar al cambiar de pestaña o cerrar la página
    document.addEventListener("visibilitychange", () => {
      if (document.hidden) saveGame(false);
    });
    window.addEventListener("pagehide", () => saveGame(false));
  }

  function gameLoop() {
    const now = performance.now();
    // límite de 1 h por tick por si el navegador congela la pestaña
    const dt = Math.min(3600, Math.max(0, (now - lastTick) / 1000));
    lastTick = now;

    const tps = getTotalTps();
    if (tps > 0 && dt > 0) {
      addTortillas(tps * dt);
      checkAchievements();
    }
    updateUI();
  }

  function init() {
    loadGame();
    renderEvoSteps();
    renderToppings();
    setupEvents();
    renderAll();

    lastTick = performance.now();
    setInterval(gameLoop, 100);
    setInterval(() => saveGame(false), 10000);

    // primer pincho dorado a los 18 s, luego cada 28–53 s
    scheduleNextGoldenEvent(18000);
  }

  init();
})();
