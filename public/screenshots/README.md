# HATV Apple TV screenshots

Captured at 3840×2160 on the Apple TV 4K (4th generation) simulator, tvOS 27.2, running HATV `main` connected to a real Home Assistant setup with a Lovelace dashboard, a custom wallpaper, custom cards and the built-in TV screens. `onboarding.png` comes from a fresh install.

Private details are blurred: people's avatars, camera views of the home, room photos, and the town and place names in the dashboard title, the weather card, Ambient and Settings.

`dashboard`, `areas`, `cameras`, `energy`, `ambient` and `settings` match the website's `data-screen-panel` keys, so `src/main.js` loads them automatically. The files are 2.5–4.7 MB each, so consider converting them to WebP or AVIF for the site.

| File | Shows |
| --- | --- |
| `onboarding.png` | First launch: iPhone QR sign-in with a PIN, Bonjour discovery, URL/token entry and Try Sample Home |
| `dashboard.png` | A real Lovelace sections dashboard over a custom wallpaper: greeting card, badges, room summary cards with controls, a live camera card and a weather card |
| `areas.png` | Rooms grouped by floor, with temperature, humidity and entity counts |
| `cameras.png` | Camera wall with Mosaic, Patrol and area filters (feeds blurred) |
| `security.png` | Alarm armed away, alarm modes and life-safety sensors |
| `energy.png` | Energy tab with live power, cost, distribution flow, self-sufficiency, grid balance and hourly usage |
| `assist.png` | Assist with suggested prompts and a text/dictation field |
| `search.png` | Quick entity search with domain filters |
| `settings.png` | Settings › General with layout, 10-foot text size, viewing profiles and Play/Pause shortcut |
| `ambient.png` | Ambient display with clock, weather forecast, home status chips and a camera picture-in-picture |
