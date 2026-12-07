// Interactive Apple TV 4K Screen Showcase + Automatic Real Simulator Screenshot Loader

const tabs = Array.from(document.querySelectorAll('[data-screen-tab]'));
const panels = Array.from(document.querySelectorAll('[data-screen-panel]'));
const captionEl = document.getElementById('showcase-caption');

const captions = {
  dashboard: 'Native Lovelace Sections, Mushroom, Bubble Card, and live countdown timers designed for 10-foot Apple TV legibility.',
  cameras: 'Sub-second LiveKitWebRTC multi-camera wall with hardware 4-stream coordination and automatic Doorbell PiP alerts.',
  energy: 'Real-time Solar, Grid, Home, and Battery flow diagram with live Watt consumers and stacked Swift Charts.',
  ambient: 'OLED-safe Ambient Wall-Display with pixel-shift burn-in protection, live weather, and Apple TV Top Shelf.',
};

function selectScreen(screenKey) {
  tabs.forEach((btn) => {
    const active = btn.dataset.screenTab === screenKey;
    btn.setAttribute('aria-selected', String(active));
  });
  panels.forEach((panel) => {
    const active = panel.dataset.screenPanel === screenKey;
    panel.classList.toggle('hidden', !active);
  });
  if (captionEl && captions[screenKey]) {
    captionEl.textContent = captions[screenKey];
  }
}

tabs.forEach((btn) => {
  btn.addEventListener('click', () => selectScreen(btn.dataset.screenTab));
});

// Check if real Xcode tvOS Simulator screenshots exist in /screenshots/*.png and display them automatically
panels.forEach((panel) => {
  const key = panel.dataset.screenPanel;
  const img = panel.querySelector('img[data-real-screenshot]');
  const interactiveFallback = panel.querySelector('[data-interactive-ui]');
  if (!img || !interactiveFallback) return;

  const probe = new Image();
  probe.onload = () => {
    img.src = `/screenshots/${key}.png`;
    img.classList.remove('hidden');
    interactiveFallback.classList.add('hidden');
  };
  probe.src = `/screenshots/${key}.png`;
});

// Interactive micro-controls inside the Dashboard preview so visitors can feel the app immediately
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

// Live ticking pasta timer inside the Dashboard preview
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
