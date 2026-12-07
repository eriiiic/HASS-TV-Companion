# HASS TV Companion Website

Official website for **HASS TV Companion** (Apple TV / tvOS 26), deployed on Cloudflare Workers at `https://HASSTVCompanion.delattre.me`.

## Stack
- **Tailwind CSS v4** (`@tailwindcss/vite`)
- **Vite** multi-page static build (`index.html`, `privacy.html`, `terms.html`)
- **Cloudflare Workers Static Assets** (`wrangler.jsonc`)
- **SEO & LLM-Engine Friendly**: `SoftwareApplication` + `FAQPage` JSON-LD, `llms.txt`, `sitemap.xml`, `robots.txt`

## Local Development & Build
```bash
npm install
npm run dev
npm run build
```

## Capturing Real Xcode tvOS Simulator Screenshots
On your Mac with Xcode tvOS Simulator booted and HATV running:
```bash
./scripts/capture-simulator-screenshots.sh dashboard
./scripts/capture-simulator-screenshots.sh cameras
./scripts/capture-simulator-screenshots.sh energy
./scripts/capture-simulator-screenshots.sh ambient
```
The website automatically detects `public/screenshots/{dashboard,cameras,energy,ambient}.png` when present and seamlessly falls back to interactive 16:9 Apple TV UI previews otherwise.