# 💎 CodeKhazana — Copy. Paste. Ship.

**The treasure vault of ready code for developers.** Stop losing 40 minutes to Google for a login page you'll rewrite 15 times this year. CodeKhazana is a free library of *tested* snippets — logins, dashboards, navbars, forms, components and full backend starters — each with a **live preview**, organized files, and **one-click copy or download**.

[![Live Demo](https://img.shields.io/badge/Live%20Demo-2ea44f?style=for-the-badge)](https://atharva2565-glitch.github.io/codekhazana/)
[![GitHub Stars](https://img.shields.io/github/stars/Atharva2565-glitch/codekhazana?style=for-the-badge)](https://github.com/Atharva2565-glitch/codekhazana/stargazers)
![License](https://img.shields.io/github/license/Atharva2565-glitch/codekhazana?style=for-the-badge)

![CodeKhazana home: bright aurora-glass theme, floating code window, Snippet of the Day card, search bar, stats and category chips](docs/screenshot.png)

**Live site:** https://atharva2565-glitch.github.io/codekhazana/

## ✨ What's inside (60 snippets — and growing)

| Category | Snippets |
|---|---|
| 🔐 Login & Auth | Glass Login · Minimal Light Login · OTP Verification · Signup + Password Strength · Forgot Password · Tailwind Login · React Login |
| 📊 Dashboards & Layouts | Admin Dashboard · Analytics Chart · Donut Chart · Collapsible Sidebar |
| 🧭 Navigation | Responsive Navbar · Tailwind Navbar |
| 🚀 Landing Sections | Gradient Hero · Pricing · Portfolio Hero · Portfolio Projects Grid |
| 🧩 UI Components | FAQ · Modal+Toast · Buttons/Loaders · Toast System · Tabs · Gallery+Lightbox · Testimonials · Theme Toggle |
| ✉️ Forms & Inputs | Contact Form · File Dropzone |
| 🎮 Games & Fun | Snake Game · Memory Match · Typing Speed Test · Quiz App · Drawing Canvas |
| 🛠️ Developer Tools | JSON Formatter · Markdown Preview · Color Palette · QR Generator · API Tester · Image Compressor · Password Generator · Weather Widget · Voice Tools |
| ⚙️ JavaScript Utilities | Animated Counters · Live Search · Debounce · Infinite Scroll |
| 💰 Finance & Math | EMI Calculator · BMI Calculator · CGPA Calculator |
| 🍅 Productivity | Pomodoro Timer · Habit Tracker · Stopwatch with Laps |
| 🛒 Commerce UI | Shop Grid + Cart · React Product Card |
| 📦 Full Mini Apps | Todo App · Expense Tracker |
| 🛠️ Backend Starters | Express CRUD · JWT Auth · MongoDB CRUD · File Upload (Multer) · Email API (Nodemailer) |

## 🎯 Features built to be used *frequently*

- **Live previews that actually run** — 52 UI snippets render in a sandbox iframe ("what you see is what you copy"), with a **Desktop/Mobile device toggle** so you can check responsiveness before copying
- **Search everywhere** — hero search with relevance ranking, quick-search pills, category chips, stack filter (HTML / Tailwind / React / Node), sorting (featured, most copied, A–Z, newest, favorites-first), **Trending / Live-previews view modes**, and a **Ctrl+K command palette** with ↑↓+Enter keyboard navigation
- **Daily!** — a date-seeded **Snippet of the Day**, a **🎲 Surprise me** random picker, and **More gems you may like** on every snippet page
- **Copy your way** — quick-copy from any card, copy a single file, copy all files, or **download the whole snippet as a ZIP** (JSZip) with a HOW-TO-USE.txt
- **⭐ Treasure chest** — star favorites persist in `localStorage` (with a header count badge); copy counts track *your* usage locally
- **Honest metadata** — difficulty, tags, requirements in every "How to use" note ("needs Tailwind CDN", "set JWT_SECRET in .env"…)
- **Shareable deep links** — `?snippet=jwt-auth` opens that snippet directly
- **Bright aurora-glass design** — light lavender/cream gradients, floating snippet chips, a tilted code window, staggered card reveals and hover micro-interactions; fully responsive and an installable offline **PWA**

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
index.html      # hero (daily gem + code window), toolbar, view modes, grid, how-it-works, FAQ, palette, detail modal
style.css       # bright aurora-glass theme (lavender + gold + pink), floating chips, cards, modal, palette
script.js       # rendering + reveals, search/filters/sort/view-modes, detail modal (device toggle,
                # related gems), quick/full copy, ZIP download, favorites, Ctrl+K palette, PWA
snippets.js     # the library data: 60 snippets with previews + files (generated)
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
