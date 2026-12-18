# 💎 CodeKhazana — Copy. Paste. Ship.

**The treasure vault of ready code for developers.** Stop losing 40 minutes to Google for a login page you'll rewrite 15 times this year. CodeKhazana is a free library of *tested* snippets — logins, dashboards, navbars, forms, components and full backend starters — each with a **live preview**, organized files, and **one-click copy or download**.

[![Live Demo](https://img.shields.io/badge/Live%20Demo-2ea44f?style=for-the-badge)](https://atharva2565-glitch.github.io/codekhazana/)
[![GitHub Stars](https://img.shields.io/github/stars/Atharva2565-glitch/codekhazana?style=for-the-badge)](https://github.com/Atharva2565-glitch/codekhazana/stargazers)
![License](https://img.shields.io/github/license/Atharva2565-glitch/codekhazana?style=for-the-badge)

![CodeKhazana home: dark treasure theme, gold Copy-Paste-Ship headline, search bar, stats, category chips and snippet cards with copy counts](docs/screenshot.png)

**Live site:** https://atharva2565-glitch.github.io/codekhazana/

## ✨ What's inside (19 snippets — and growing)

| Category | Snippets |
|---|---|
| 🔐 Login & Auth | Glass Login (Dark) · Minimal Light Login · Split-Screen Login · Tailwind Login · React Login Component |
| 📊 Dashboards & Layouts | Admin Dashboard (sidebar + stats + table) |
| 🧭 Navigation | Responsive Navbar (hamburger collapse) |
| 🚀 Landing Sections | Gradient Hero · 3-Tier Pricing |
| 🧩 UI Components | FAQ Accordion · Modal + Toast · Buttons & Loaders |
| ✉️ Forms | Contact Form with Validation |
| ⚙️ JavaScript Utilities | Animated Counters · Live Search Filter · Debounce |
| 🛠️ Backend Starters | Express REST CRUD · JWT Auth API · MongoDB Mongoose CRUD |

## 🎯 Features built to be used *frequently*

- **Live previews that actually run** — every UI snippet renders in a sandbox iframe ("what you see is what you copy"), including Tailwind (CDN) previews
- **Search everywhere** — hero search, category chips, stack filter (HTML / Tailwind / React / Node), sorting (featured, most copied, A–Z, newest), and a **Ctrl+K command palette**
- **Copy your way** — copy a single file, copy all files, or **download the whole snippet as a ZIP** (JSZip) with a HOW-TO-USE.txt
- **⭐ Treasure chest** — star favorites persist in `localStorage`; copy counts track *your* usage locally
- **Honest metadata** — difficulty, tags, requirements in every "How to use" note ("needs Tailwind CDN", "set JWT_SECRET in .env"…)
- **Shareable deep links** — `?snippet=jwt-auth` opens that snippet directly
- **Unique dark-with-gold treasure theme**, animated gradient orbs, fully responsive, installable offline **PWA**

## 🚀 Run locally

No build step, no dependencies (Snippets data ships as a plain JS file):

```bash
git clone https://github.com/Atharva2565-glitch/codekhazana.git
cd codekhazana
python -m http.server 8000
# visit http://localhost:8000
```

(Note: previews use `srcdoc` iframes, so everything works from `file://` too — but the service worker needs http(s). Tailwind previews load the Tailwind CDN once.)

## ➕ Add a snippet

1. Add an entry to the generator data (`gen_snippets.py` in the repo root of the author's workspace, or edit `snippets.js` directly):
   - `id`, `title`, `category`, `desc`, `icon`, `difficulty`, `tags`, `stacks`
   - `preview` (full standalone HTML) or `null` for code-only snippets
   - `files`: `[{name, lang, code}]` — exactly what users copy/download
   - `howto`: setup notes (requirements, env vars, next steps)
2. Open it, preview it, copy it — if it doesn't run in the sandbox, it doesn't ship.

## 📁 Project structure

```
index.html      # hero, toolbar, grid, favorites band, how-it-works, FAQ, search palette, detail modal
style.css       # dark treasure theme (deep violet + gold), cards, chips, modal, palette
script.js       # rendering, search/filters/sort, detail modal, copy, ZIP download,
                # favorites, Ctrl+K palette, deep links, PWA registration
snippets.js     # the library data: 19 snippets with previews + files (generated)
gen_snippets.py # source of snippets.js (author workspace; snippets.js is the shipped artifact)
sw.js + manifest.webmanifest + icons/   # PWA offline support
docs/           # screenshot.png, social-preview.png
```

## 🔒 Privacy & license

Everything runs in the browser: favorites and copy counts live in `localStorage`, previews are sandboxed, nothing is uploaded or tracked. Snippets are free to use in personal and commercial projects, no attribution required (MIT — see [LICENSE](LICENSE)).

## Tech

HTML · CSS · Vanilla JavaScript · sandboxed iframe previews · JSZip (CDN, on-demand) · service-worker PWA — no backend, no build step.

## ⭐ Star this repo

If a snippet here saved you an evening, a star helps the next developer find the vault — thank you!

## Author

**Atharva Suryawanshi** — BCA student & developer
Portfolio: https://atharva2565-glitch.github.io/code-with-atharva-portfolio/

## License

MIT — see [LICENSE](LICENSE).
