// 1. 6-Screen Interactive Apple TV 4K Gallery + Real Simulator Screenshot Auto-Loader

const tabs = Array.from(document.querySelectorAll('[data-screen-tab]'));
const panels = Array.from(document.querySelectorAll('[data-screen-panel]'));
const captionEl = document.getElementById('showcase-caption');

const captions = {
  dashboard: 'Authentic Home Assistant Lovelace Sections, Mushroom, Bubble Card, and live countdown timers over your server wallpaper.',
  cameras: 'Sub-second LiveKitWebRTC + Metal multi-camera wall (2×2, 3×2, 3×3) with automatic Doorbell & Motion Picture-in-Picture.',
  energy: 'Animated Solar, Grid, Home, and Battery distribution flow with 4-card KPIs, live Watt consumers, and stacked Swift Charts.',
  areas: 'Rooms grouped by your Home Assistant floors, with live temperature and humidity. Open a room for its lights, climate and cameras.',
  ambient: 'OLED-safe Ambient Wall-Display with pixel-shift burn-in protection, live weather forecast, and Apple TV Home Screen Top Shelf.',
  settings: 'Grouped Settings: HA or TV layout, four 10-foot text sizes, per-room viewing profiles, Guest mode, and a Play/Pause shortcut.',
};

function selectScreen(screenKey) {
  tabs.forEach((btn) => {
    btn.setAttribute('aria-selected', String(btn.dataset.screenTab === screenKey));
  });
  panels.forEach((panel) => {
    panel.classList.toggle('hidden', panel.dataset.screenPanel !== screenKey);
  });
  if (captionEl && captions[screenKey]) {
    captionEl.textContent = captions[screenKey];
  }
}

tabs.forEach((btn) => {
  btn.addEventListener('click', () => selectScreen(btn.dataset.screenTab));
});

// Interactive micro-controls inside the Dashboard preview
const lightToggle = document.getElementById('demo-light-toggle');
const lightStatus = document.getElementById('demo-light-status');
const lightDot = document.getElementById('demo-light-dot');
let lightOn = true;

if (lightToggle && lightStatus && lightDot) {
  lightToggle.addEventListener('click', () => {
    lightOn = !lightOn;
    lightStatus.textContent = lightOn ? 'On · 78%' : 'Off';
    lightDot.classList.toggle('bg-ha-amber', lightOn);
    lightDot.classList.toggle('bg-slate-600', !lightOn);
    lightToggle.setAttribute('aria-pressed', String(lightOn));
  });
}

// Live ticking countdown timer inside the Dashboard preview
const timerEl = document.getElementById('demo-timer-value');
if (timerEl) {
  let remaining = 14 * 60 + 32;
  setInterval(() => {
    remaining = remaining > 0 ? remaining - 1 : 14 * 60 + 32;
    const m = String(Math.floor(remaining / 60)).padStart(2, '0');
    const s = String(remaining % 60).padStart(2, '0');
    timerEl.textContent = `${m}:${s}`;
  }, 1000);
}

// 2. Searchable & Filterable Compatible Home Assistant & HACS Cards Directory

const COMPATIBLE_CARDS = [
  // Core Lovelace
  { yaml: 'tile', wide: true, img: 'security-tiles', variants: true, name: 'Tile Card', category: 'core', desc: 'Native icon tiles with inline features, color accents, and live timer countdowns.' },
  { yaml: 'entities', img: 'entities', variants: true, name: 'Entities Card', category: 'core', desc: 'Multi-row entity list with interactive toggles, states, and secondary info.' },
  { yaml: 'entity', name: 'Entity & Statistic', category: 'core', desc: 'Big-number hero state and long-term recorder statistics.' },
  { yaml: 'sensor', img: 'sensor-graph', variants: true, name: 'Sensor Card', category: 'core', desc: 'Big current value with a smooth history graph.' },
  { yaml: 'button', name: 'Button Card', category: 'core', desc: 'Large tactile Apple TV action buttons with tap & hold actions.' },
  { yaml: 'thermostat', img: 'thermostat', variants: true, name: 'Thermostat Dial', category: 'core', desc: 'Interactive climate dial with target temperature, HVAC mode, and presets.' },
  { yaml: 'light', name: 'Light Card', category: 'core', desc: 'Circular brightness arc with one-tap toggle and More Info color controls.' },
  { yaml: 'media-control', wide: true, img: 'media-control', variants: true, name: 'Media Control', category: 'core', desc: 'Artwork-tinted media card with transport, power, and volume controls.' },
  { yaml: 'weather-forecast', img: 'weather-forecast', name: 'Weather Forecast', category: 'weather', desc: 'Current conditions with daily, hourly, and day/night forecasts.' },
  { yaml: 'gauge', name: 'Gauge Card', category: 'core', desc: 'Color-segmented circular arc gauge with severity thresholds.' },
  { yaml: 'glance', name: 'Glance Card', category: 'core', desc: 'Compact multi-column status overview for sensors and switches.' },
  { yaml: 'badges', wide: true, img: 'badges', variants: true, name: 'View Badges', category: 'core', desc: 'Entity, state-label and template badges across the top of a view, with live states.' },
  { yaml: 'heading', name: 'Section Heading', category: 'core', desc: 'Lovelace Sections headers with interactive entity badges.' },
  { yaml: 'area', name: 'Area Card', category: 'core', desc: 'Room summary with live climate sensors and quick navigation.' },
  { yaml: 'picture-entity', wide: true, img: 'camera-mosaic', name: 'Picture / Picture Entity', category: 'cameras', desc: 'Live camera snapshots and authenticated Home Assistant artwork.' },
  { yaml: 'picture-glance', name: 'Picture Glance / Elements', category: 'cameras', desc: 'Live camera or photo background with interactive overlay controls.' },
  { yaml: 'history-graph', name: 'History & Statistics Graph', category: 'core', desc: 'Native Swift Charts time-series lines and state timelines.' },
  { yaml: 'alarm-panel', name: 'Alarm Panel', category: 'core', desc: 'Protected arm/disarm controls with optional Guest-Room guard.' },
  { yaml: 'markdown', name: 'Markdown & Webpage', category: 'core', desc: 'Rich formatted Markdown with live Jinja2 template rendering.' },
  { yaml: 'calendar', name: 'Calendar Card', category: 'core', desc: 'Upcoming Home Assistant calendar events formatted for 10-foot reading.' },
  { yaml: 'todo-list', name: 'To-Do & Shopping List', category: 'core', desc: 'Interactive checklists synced live with Home Assistant.' },
  { yaml: 'map', name: 'Map & Zone Card', category: 'core', desc: 'Native MapKit view plotting tracked persons and zones.' },
  { yaml: 'grid / stacks', name: 'Grid, Stacks & Conditional', category: 'core', desc: 'Full support for horizontal/vertical stacks, grids, and visibility rules.' },
  { yaml: 'clock', name: 'Clock Card', category: 'core', desc: 'Crisp 10-foot living-room clock tile.' },

  // Complete Mushroom Suite (16 Cards)
  { yaml: 'custom:mushroom-light-card', name: 'Mushroom Light', category: 'mushroom', desc: 'Soft-pill light tile with inline brightness and color temperature controls.' },
  { yaml: 'custom:mushroom-climate-card', name: 'Mushroom Climate', category: 'mushroom', desc: 'Compact thermostat card with HVAC mode pills.' },
  { yaml: 'custom:mushroom-entity-card', name: 'Mushroom Entity', category: 'mushroom', desc: 'Clean Mushroom status and toggle tile.' },
  { yaml: 'custom:mushroom-chips-card', name: 'Mushroom Chips', category: 'mushroom', desc: 'Wrapping top-of-view pill chips for quick status and navigation.' },
  { yaml: 'custom:mushroom-template-card', name: 'Mushroom Template', category: 'mushroom', desc: 'Dynamic Jinja2 primary/secondary text, icon, and badge templates.' },
  { yaml: 'custom:mushroom-cover-card', name: 'Mushroom Cover', category: 'mushroom', desc: 'Blinds, curtains, and garage controls with position indicators.' },
  { yaml: 'custom:mushroom-media-player-card', name: 'Mushroom Media Player', category: 'mushroom', desc: 'Artwork, playback transport, and volume controls.' },
  { yaml: 'custom:mushroom-fan-card', name: 'Mushroom Fan', category: 'mushroom', desc: 'Speed percentage and oscillation controls.' },
  { yaml: 'custom:mushroom-lock-card', name: 'Mushroom Lock', category: 'mushroom', desc: 'Lock status tile with Guest-Room unlock protection.' },
  { yaml: 'custom:mushroom-alarm-control-panel-card', name: 'Mushroom Alarm', category: 'mushroom', desc: 'Alarm state and arming actions.' },
  { yaml: 'custom:mushroom-person-card', name: 'Mushroom Person', category: 'mushroom', desc: 'Presence avatar with home/away zone indicator.' },
  { yaml: 'custom:mushroom-vacuum-card', name: 'Mushroom Vacuum', category: 'mushroom', desc: 'Start, pause, and return-to-dock robot vacuum controls.' },
  { yaml: 'custom:mushroom-humidifier-card', name: 'Mushroom Humidifier', category: 'mushroom', desc: 'Target humidity and mode controls.' },
  { yaml: 'custom:mushroom-number-card', name: 'Mushroom Number', category: 'mushroom', desc: 'Step controls for numeric helpers.' },
  { yaml: 'custom:mushroom-select-card', name: 'Mushroom Select', category: 'mushroom', desc: 'Option picker for input_select and select entities.' },
  { yaml: 'custom:mushroom-title-card', name: 'Mushroom Title & Update', category: 'mushroom', desc: 'Templated section headers and firmware update cards.' },

  // Energy & Power Flow
  { yaml: 'custom:power-flow-card-plus', name: 'Power Flow Card Plus', category: 'energy', desc: 'Animated live Watt flow conduits between Solar, Grid, Battery, and Home.' },
  { yaml: 'custom:energy-flow-card-plus', name: 'Energy Flow Card Plus', category: 'energy', desc: 'Animated daily kWh distribution flow with tap-to-More-Info nodes.' },
  { yaml: 'energy-distribution', wide: true, img: 'energy-power-flow', name: 'HA Energy Distribution', category: 'energy', desc: 'Native Home Assistant Solar, Grid, Battery, and Home energy graph.' },
  { yaml: 'energy-usage-graph', wide: true, img: 'energy-usage-chart', name: 'Energy Usage Graph', category: 'energy', desc: 'Stacked Grid + Self-Consumed Solar vs Returned kWh Swift Chart.' },
  { yaml: 'energy-solar-graph', name: 'Solar, Gas & Water Graphs', category: 'energy', desc: 'Dedicated resource bar charts for solar, gas, and water.' },
  { yaml: 'energy-devices-graph', img: 'energy-device-ranking', name: 'Individual Devices Energy', category: 'energy', desc: 'Ranked kWh consumption bars per device.' },
  { yaml: 'energy-sources-table', name: 'Energy Sources Table', category: 'energy', desc: 'Per-source totals with tariff cost and drill-down.' },
  { yaml: 'energy-self-sufficiency-gauge', name: 'Energy Gauges', category: 'energy', desc: 'Self-sufficiency, solar self-consumption, and carbon gauges.' },

  // Cameras & Media HACS
  { yaml: 'custom:advanced-camera-card', name: 'Advanced Camera / Frigate Card', category: 'cameras', desc: 'Sub-second LiveKitWebRTC + Metal live view with fullscreen & mosaic.' },
  { yaml: 'custom:webrtc-camera', name: 'WebRTC Camera Card', category: 'cameras', desc: 'Direct low-latency WebRTC video streaming.' },
  { yaml: 'custom:mini-media-player', name: 'Mini Media Player / Sonos', category: 'cameras', desc: 'Compact artwork media card with mute and source selector pills.' },

  // Weather & Radar HACS
  { yaml: 'custom:clock-weather-card', name: 'Clock Weather & Platinum Weather', category: 'weather', desc: 'Live clock + multi-day temperature range forecast bars.' },
  { yaml: 'custom:weather-radar-card', name: 'Weather Radar & Windy', category: 'weather', desc: 'Animated precipitation radar overlay.' },
  { yaml: 'custom:hourly-weather', name: 'Hourly Weather & Weather Chart', category: 'weather', desc: 'Hour-by-hour forecast strip and temperature curve.' },
  { yaml: 'custom:windrose-card', name: 'Windrose & Compass Card', category: 'weather', desc: 'Directional wind speed and bearing compass.' },
  { yaml: 'custom:sun-card', name: 'Sun, Moon & Horizon Cards', category: 'weather', desc: 'Golden-hour solar horizon arc, elevation, and lunar phases.' },
  { yaml: 'custom:meteoalarm-card', name: 'MeteoAlarm & Blitzortung', category: 'weather', desc: 'Weather alerts and nearby lightning strike telemetry.' },

  // Community HACS Powerhouses
  { yaml: 'custom:bubble-card', img: 'light-bubble-slider', name: 'Bubble Card', category: 'hacs', desc: 'Pill buttons, sliders, sub-buttons, separators, horizontal stacks, and popups.' },
  { yaml: 'custom:button-card', name: 'Button Card (JS Templates)', category: 'hacs', desc: 'JavaScriptCore [[[ ... ]]] template evaluation, state blocks, and custom styles.' },
  { yaml: 'custom:auto-entities', name: 'Auto-Entities', category: 'hacs', desc: 'Live filter.include / exclude engine by domain, state, glob, area, and sort.' },
  { yaml: 'custom:apexcharts-card', name: 'ApexCharts & Mini Graph', category: 'hacs', desc: 'High-resolution multi-series Swift Charts line and bar graphs.' },
  { yaml: 'custom:vacuum-card', name: 'Vacuum Card', category: 'hacs', desc: 'Battery, fan speed menu, Start, Pause, Dock, and Locate controls.' },
  { yaml: 'custom:timer-bar-card', name: 'Timer Bar Card', category: 'hacs', desc: 'Live 1-second draining progress bar with Start/Pause/Cancel.' },
  { yaml: 'custom:battery-state-card', name: 'Battery State Card', category: 'hacs', desc: 'Lowest-first sorted battery health list with low-battery alerts.' },
  { yaml: 'custom:trash-card', name: 'Trash & Atomic Calendar', category: 'hacs', desc: 'Color-coded waste pickup and agenda countdown badges.' },
  { yaml: 'custom:room-summary-card', img: 'room-summary', variants: true, name: 'Room Summary Card', category: 'hacs', desc: 'Compact room tile with climate sensors and subview navigation.' },
  { yaml: 'custom:better-thermostat-ui-card', name: 'Better & Simple Thermostat', category: 'hacs', desc: 'Enhanced climate dial with preset mode selectors.' },
  { yaml: 'custom:bar-card', name: 'Bar Card & Stack-In-Card', category: 'hacs', desc: 'Horizontal level bars, layout-card, mod-card, and stack-in-card.' },
  { yaml: 'custom:hue-like-light-card', name: 'Hue-Like Light & WashData', category: 'hacs', desc: 'Dedicated Hue-style light control and appliance cycle hero cards.' },
];

const cardsGrid = document.getElementById('cards-grid');
const cardFilterButtons = Array.from(document.querySelectorAll('[data-card-filter]'));
const cardSearchInput = document.getElementById('card-search-input');
const cardsCountEl = document.getElementById('cards-visible-count');

let activeCardCategory = 'all';
let cardQuery = '';
let cardStyle = 'dark';
const cardStyleButtons = Array.from(document.querySelectorAll('[data-card-style]'));

function renderCards() {
  if (!cardsGrid) return;
  const q = cardQuery.trim().toLowerCase();
  const filtered = COMPATIBLE_CARDS.filter((c) => {
    const matchesCat = activeCardCategory === 'all' || c.category === activeCardCategory;
    if (!matchesCat) return false;
    if (!q) return true;
    return c.name.toLowerCase().includes(q) || c.yaml.toLowerCase().includes(q) || c.desc.toLowerCase().includes(q);
  });

  if (cardsCountEl) {
    cardsCountEl.textContent = `${filtered.length} of ${COMPATIBLE_CARDS.length} supported cards`;
  }

  if (filtered.length === 0) {
    cardsGrid.innerHTML = `<div class="col-span-full rounded-2xl border border-white/10 bg-white/[0.03] p-8 text-center text-sm text-slate-400">No cards matched “${q}”. Unlisted HACS cards automatically render via HATV’s smart entity fallback tile.</div>`;
    return;
  }

  const ordered = [...filtered].sort((a, b) => Number(Boolean(b.img)) - Number(Boolean(a.img)));
  cardsGrid.innerHTML = ordered
    .map(
      (c) => `
      <article class="${c.wide && c.img ? 'sm:col-span-2 lg:col-span-3 ' : ''}rounded-2xl border border-white/[0.08] bg-white/[0.03] p-5 transition hover:border-white/[0.16] hover:bg-white/[0.055]">
        ${c.img ? `<div class="mb-4 flex ${c.wide ? 'min-h-24' : 'h-44'} items-center justify-center overflow-hidden rounded-xl bg-[#0d1117] p-2"><img src="/screenshots/cards/${c.variants ? `${c.img}-${cardStyle}` : c.img}.webp" alt="${c.name} as rendered by HASS TV Companion on Apple TV" loading="lazy" decoding="async" class="max-h-full max-w-full rounded-lg object-contain" /></div>` : ''}
        <div class="flex items-start justify-between gap-2">
          <h3 class="text-sm font-bold text-white">${c.name}</h3>
          <span class="shrink-0 rounded-md bg-emerald-500/12 px-2 py-0.5 text-[10px] font-semibold text-emerald-300">Native</span>
        </div>
        <p class="mt-1 font-mono text-[11px] text-[#4CD0FA]">${c.yaml}</p>
        <p class="mt-2.5 text-xs leading-relaxed text-slate-400">${c.desc}</p>
      </article>`
    )
    .join('');
}

cardFilterButtons.forEach((btn) => {
  btn.addEventListener('click', () => {
    activeCardCategory = btn.dataset.cardFilter;
    cardFilterButtons.forEach((b) => b.setAttribute('aria-selected', String(b === btn)));
    renderCards();
  });
});

cardStyleButtons.forEach((btn) => {
  btn.addEventListener('click', () => {
    cardStyle = btn.dataset.cardStyle;
    cardStyleButtons.forEach((b) => b.setAttribute('aria-pressed', String(b === btn)));
    renderCards();
  });
});

if (cardSearchInput) {
  cardSearchInput.addEventListener('input', (e) => {
    cardQuery = e.target.value;
    renderCards();
  });
}

renderCards();
