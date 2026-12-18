# 💎 CodeKhazana — Copy. Paste. Ship.

**The treasure vault of ready code for developers.** Stop losing 40 minutes to Google for a login page you'll rewrite 15 times this year. CodeKhazana is a free library of *tested* snippets — logins, dashboards, navbars, forms, components and full backend starters — each with a **live preview**, organized files, and **one-click copy or download**.

[![Live Demo](https://img.shields.io/badge/Live%20Demo-2ea44f?style=for-the-badge)](https://atharva2565-glitch.github.io/codekhazana/)
[![GitHub Stars](https://img.shields.io/github/stars/Atharva2565-glitch/codekhazana?style=for-the-badge)](https://github.com/Atharva2565-glitch/codekhazana/stargazers)
![License](https://img.shields.io/github/license/Atharva2565-glitch/codekhazana?style=for-the-badge)

![CodeKhazana home: bright aurora-glass theme, floating code window, Snippet of the Day card, search bar, stats and category chips](docs/screenshot.png)

**Live site:** https://atharva2565-glitch.github.io/codekhazana/

## ✨ What's inside (172 snippets — and growing)

| Category | Snippets |
|---|---|
| 🔐 Login & Auth | Glass · Minimal · Neon Cyber · Gradient Mesh · Split Brand Panel · Top-Bar Minimal · 3D Tilt · Neumorphic Soft · Terminal · Flip Login/Register · Mobile OTP · OTP Flow · Split OTP · Signup Strength · Register Form · Forgot Password · Social Buttons · Tailwind · React |
| ⏳ Loading Animations | Ring Spinner · Bouncing Dots · Progress Bars · 3D Cube · Heartbeat · Typing Indicator · Liquid Fill · Radar Scan · Orbit Atoms · Shimmer Button · Barber Pole · Dual Ring · Box Chase · Morph Loader |
| 📊 Dashboards & Layouts | Admin Dashboard · Analytics Chart · Donut Chart · Collapsible Sidebar · Tailwind Dashboard |
| 🧭 Navigation | Responsive Navbar · Sidebar Nav · Mega Menu · Tailwind Navbar |
| 🚀 Landing Sections | Hero · Tailwind Hero · SaaS Hero+Pricing · Pricing (light/dark/toggle) · Portfolio Hero · Projects Grid · Blog Cards · Team · Timeline · Stats Band · Features Grid · CTA Banner |
| 🧩 UI Components | FAQ · Accordion · Modal+Toast · Toast System · Tabs · Gallery Lightbox · Testimonials · Theme Toggle · Badges · Avatar Group · Dropdown · Carousel · Sortable Table · Music Player UI |
| ✨ Animations & Effects | Gradient Text · Bubbles · Parallax · Magnetic Button · Typing Effect · Confetti · Tilt Card · Marquee · Scroll Reveal · Morphing Blob · Skeleton Loading · Cursor Glow · Outlined Text · Wave Divider · Progress Steps |
| ✉️ Forms & Inputs | Contact Form · Profile Settings · Advanced Search · Multi-step Wizard · Range Sliders · File Dropzone · Upload Progress |
| 🎮 Games & Fun | Snake · Memory Match · Typing Speed · Quiz · Drawing Canvas · Rock-Paper-Scissors · Guess the Number |
| 🛠️ Developer Tools | JSON Formatter · Markdown Editor/Preview · Color Palette · QR Generator · API Tester · Image Compressor · Password Generator · Weather Widget · Voice Tools · Word Counter · HTML Cheat Sheet · React Fetch |
| ⚙️ JavaScript Utilities | Counters · Live Search · Debounce · Infinite Scroll · Countdown |
| 💰 Finance & Math | EMI · BMI · CGPA · Tip Splitter · Unit Converter · Age Calculator · Scientific Calculator · Expense/Budget Trackers |
| 🍅 Productivity | Pomodoro · Habit Tracker · Stopwatch/Lap Timer · Todo (basic + priority) · Kanban Board/Lite |
| 🛒 Commerce UI | Shop Grid+Cart · Product Detail Page · React Product Card |
| 📦 Full Mini Apps | Todo App · Expense Tracker · Kanban Board |
| 🐍 Python & C Basics | Python Calculator · Python File Tools · C Arrays · C Strings |
| 🛠️ Backend Starters | Express CRUD · Blog API · JWT Auth · Cookie Auth · Password Reset · MongoDB CRUD · File Upload · Email API · Rate Limit · Pagination · Zod Validation · Socket.io Chat · REST Best Practices |
| ⚛️ React | Counter+Todo · Data Fetching · Product Card · Login Component |

## 🎯 Features built to be used *frequently*

- **Live previews that actually run** — 148 UI snippets render in a sandbox iframe ("what you see is what you copy"), with a **Desktop/Mobile device toggle** so you can check responsiveness before copying
- **Search everywhere** — hero search with relevance ranking, quick-search pills, category chips, stack filter (HTML / Tailwind / React / Node / Python / C), sorting (featured, most copied, A–Z, newest, favorites-first), **Trending / Beginner Picks / Live-previews view modes**, and a **Ctrl+K command palette** with ↑↓+Enter keyboard navigation
- **Daily!** — a date-seeded **Snippet of the Day**, a **🎲 Surprise me** random picker, and **More gems you may like** on every snippet page
- **Copy your way** — quick-copy from any card (with a 🎉 confetti burst + button feedback), copy a single file, copy all files, or **download the whole snippet as a ZIP** (JSZip) with a HOW-TO-USE.txt
- **⭐ Treasure chest** — star favorites persist in `localStorage` (with a header count badge); copy counts track *your* usage locally
- **Honest metadata** — difficulty, tags, requirements in every "How to use" note ("needs Tailwind CDN", "set JWT_SECRET in .env"…)
- **Shareable deep links** — `?snippet=jwt-auth` opens that snippet directly
- **Bright aurora-glass design (v3)** — light lavender/cream/gold gradients, cursor-following glow, floating snippet chips, a tilted code window, staggered card reveals, confetti on copy, and hover micro-interactions everywhere; fully responsive and an installable offline **PWA**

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
style.css       # bright aurora-glass theme (lavender + gold + pink), cursor glow, floating chips, cards, modal, palette
script.js       # rendering + reveals, search/filters/sort/view-modes (incl. Beginner Picks),
                # detail modal (device toggle, related gems), quick/full copy + confetti,
                # ZIP download, favorites, Ctrl+K palette, PWA
snippets.js     # the library data: 172 snippets with previews + files (generated)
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
