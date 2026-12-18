window.CODEKHAZANA_SNIPPETS = [
 {
  "id": "login-glass",
  "title": "Glass Login (Dark)",
  "category": "Login & Auth",
  "desc": "A glassmorphism login card over a deep gradient — frosted blur, glow button and friendly inline validation.",
  "icon": "🔐",
  "difficulty": "Beginner",
  "tags": [
   "login",
   "glassmorphism",
   "dark",
   "form-validation"
  ],
  "stacks": [
   "html"
  ],
  "preview": "<!DOCTYPE html>\n<html lang=\"en\"><head><meta charset=\"UTF-8\"><meta name=\"viewport\" content=\"width=device-width, initial-scale=1.0\">\n<title>Welcome back</title><style>\n*{box-sizing:border-box}body{margin:0;min-height:100vh;display:grid;place-items:center;background:radial-gradient(600px 400px at 20% 10%,#312e81,transparent 60%),radial-gradient(500px 400px at 85% 90%,#701a75,transparent 60%),#0b0812;font-family:'Segoe UI',Arial,sans-serif;padding:20px}\n.card{width:100%;max-width:400px;background:rgba(255,255,255,.06);backdrop-filter:blur(16px);-webkit-backdrop-filter:blur(16px);border:1px solid rgba(255,255,255,.14);border-radius:18px;padding:34px 30px;box-shadow:0 24px 60px rgba(0,0,0,.45)}\nh1{color:#fff;margin:0 0 6px;font-size:1.6rem}p.sub{color:#a8a29e;margin:0 0 22px;font-size:.92rem}\nlabel{display:block;color:#d6d3d1;font-size:.8rem;font-weight:700;letter-spacing:.06em;margin:14px 0 6px}\ninput{width:100%;background:#0c0a09;border:1px solid #44403c;border-radius:11px;padding:13px 14px;color:#fff;font-size:.98rem}input:focus{outline:2px solid #f59e0b;border-color:transparent}\nbutton.main{width:100%;margin-top:20px;border:0;border-radius:12px;padding:14px;font-size:1rem;font-weight:800;cursor:pointer;background:#f59e0b;color:#fff}\nbutton.main:hover{filter:brightness(1.12)}\n.row{display:flex;justify-content:space-between;align-items:center;margin-top:14px;font-size:.86rem}\n.row a{color:#f59e0b;text-decoration:none;font-weight:700}\n.alts{display:grid;grid-template-columns:1fr 1fr;gap:10px;margin-top:16px}\na.alt{text-align:center;border:1px solid #44403c;color:#e7e5e4;border-radius:11px;padding:11px;text-decoration:none;font-weight:700;font-size:.9rem}\n.foot{text-align:center;color:#a8a29e;font-size:.86rem;margin-top:20px}\n.foot a{color:#f59e0b;font-weight:700;text-decoration:none}\n.err{display:none;background:#7f1d1d;color:#fecaca;border-radius:10px;padding:10px 12px;font-size:.88rem;margin-bottom:12px}\n</style></head><body>\n<form class=\"card\" id=\"f\" novalidate>\n<h1>Welcome back</h1><p class=\"sub\">Welcome back — sign in to continue.</p>\n<div class=\"err\" id=\"err\"></div>\n<label for=\"email\">EMAIL</label><input id=\"email\" type=\"email\" placeholder=\"you@example.com\" autocomplete=\"email\">\n<label for=\"password\">PASSWORD</label><input id=\"password\" type=\"password\" placeholder=\"••••••••\" autocomplete=\"current-password\">\n<div class=\"row\"><label style=\"margin:0;display:flex;gap:7px;align-items:center;font-weight:500\"><input type=\"checkbox\" id=\"remember\"> Remember me</label><a href=\"#\">Forgot password?</a></div>\n<button class=\"main\" type=\"submit\">Sign in →</button>\n<div class=\"alts\"><a class=\"alt\" href=\"#\">Continue with Google</a><a class=\"alt\" href=\"#\">Continue with GitHub</a></div>\n<div class=\"foot\">New here? <a href=\"#\">Create account</a></div>\n</form>\n<script>\ndocument.getElementById('f').addEventListener('submit',function(e){e.preventDefault();\nvar em=document.getElementById('email').value.trim(),pw=document.getElementById('password').value,err=document.getElementById('err');\nif(!/^[^\\s@]+@[^\\s@]+\\.[^\\s@]+$/.test(em)){err.textContent='Please enter a valid email address.';err.style.display='block';return;}\nif(pw.length<8){err.textContent='Password must be at least 8 characters.';err.style.display='block';return;}\nerr.style.display='none';document.querySelector('button.main').textContent='Signed in ✓ (demo)';\n});\n</script></body></html>",
  "previewHeight": 520,
  "files": [
   {
    "name": "index.html",
    "lang": "html",
    "code": "<body>\n<form class=\"card\" id=\"f\" novalidate>\n<h1>Welcome back</h1><p class=\"sub\">Welcome back — sign in to continue.</p>\n<div class=\"err\" id=\"err\"></div>\n<label for=\"email\">EMAIL</label><input id=\"email\" type=\"email\" placeholder=\"you@example.com\" autocomplete=\"email\">\n<label for=\"password\">PASSWORD</label><input id=\"password\" type=\"password\" placeholder=\"••••••••\" autocomplete=\"current-password\">\n<div class=\"row\"><label style=\"margin:0;display:flex;gap:7px;align-items:center;font-weight:500\"><input type=\"checkbox\" id=\"remember\"> Remember me</label><a href=\"#\">Forgot password?</a></div>\n<button class=\"main\" type=\"submit\">Sign in →</button>\n<div class=\"alts\"><a class=\"alt\" href=\"#\">Continue with Google</a><a class=\"alt\" href=\"#\">Continue with GitHub</a></div>\n<div class=\"foot\">New here? <a href=\"#\">Create account</a></div>\n</form>"
   },
   {
    "name": "style.css",
    "lang": "css",
    "code": "*{box-sizing:border-box}body{margin:0;min-height:100vh;display:grid;place-items:center;background:radial-gradient(600px 400px at 20% 10%,#312e81,transparent 60%),radial-gradient(500px 400px at 85% 90%,#701a75,transparent 60%),#0b0812;font-family:'Segoe UI',Arial,sans-serif;padding:20px}\n.card{width:100%;max-width:400px;background:rgba(255,255,255,.06);border-radius:18px;padding:34px 30px;box-shadow:0 24px 60px rgba(0,0,0,.45)}\nh1{color:#fff;margin:0 0 6px;font-size:1.6rem}p.sub{color:#a8a29e;margin:0 0 22px;font-size:.92rem}\nlabel{display:block;color:#d6d3d1;font-size:.8rem;font-weight:700;letter-spacing:.06em;margin:14px 0 6px}\ninput{width:100%;background:#0c0a09;border:1px solid #44403c;border-radius:11px;padding:13px 14px;color:#fff;font-size:.98rem}input:focus{outline:2px solid #f59e0b;border-color:transparent}\nbutton.main{width:100%;margin-top:20px;border:0;border-radius:12px;padding:14px;font-size:1rem;font-weight:800;cursor:pointer;background:#f59e0b;color:#fff}\nbutton.main:hover{filter:brightness(1.12)}\n.row{display:flex;justify-content:space-between;align-items:center;margin-top:14px;font-size:.86rem}\n.row a{color:#f59e0b;text-decoration:none;font-weight:700}\n.alts{display:grid;grid-template-columns:1fr 1fr;gap:10px;margin-top:16px}\na.alt{text-align:center;border:1px solid #44403c;color:#e7e5e4;border-radius:11px;padding:11px;text-decoration:none;font-weight:700;font-size:.9rem}\n.foot{text-align:center;color:#a8a29e;font-size:.86rem;margin-top:20px}\n.foot a{color:#f59e0b;font-weight:700;text-decoration:none}\n.err{display:none;background:#7f1d1d;color:#fecaca;border-radius:10px;padding:10px 12px;font-size:.88rem;margin-bottom:12px}"
   },
   {
    "name": "script.js",
    "lang": "js",
    "code": "document.getElementById('f').addEventListener('submit',function(e){e.preventDefault();\nvar em=document.getElementById('email').value.trim(),pw=document.getElementById('password').value,err=document.getElementById('err');\nif(!/^[^\\s@]+@[^\\s@]+\\.[^\\s@]+$/.test(em)){err.textContent='Please enter a valid email address.';err.style.display='block';return;}\nif(pw.length<8){err.textContent='Password must be at least 8 characters.';err.style.display='block';return;}\nerr.style.display='none';document.querySelector('button.main').textContent='Signed in ✓ (demo)';\n});"
   }
  ],
  "howto": "Copy all 3 files into your project, open index.html, and style away. Wire the submit handler to your API (the demo validates email + 8-char password).",
  "featured": true
 },
 {
  "id": "login-minimal",
  "title": "Minimal Light Login",
  "category": "Login & Auth",
  "desc": "Clean white card with underline inputs and violet accents. Great for SaaS and admin panels.",
  "icon": "✨",
  "difficulty": "Beginner",
  "tags": [
   "login",
   "minimal",
   "light",
   "saas"
  ],
  "stacks": [
   "html"
  ],
  "preview": "<!DOCTYPE html>\n<html lang=\"en\"><head><meta charset=\"UTF-8\"><meta name=\"viewport\" content=\"width=device-width, initial-scale=1.0\">\n<title>Sign in</title><style>\n*{box-sizing:border-box}body{margin:0;min-height:100vh;display:grid;place-items:center;background:#f5f3ff;font-family:'Segoe UI',Arial,sans-serif;padding:20px}\n.card{width:100%;max-width:400px;background:#ffffff;border-radius:18px;padding:34px 30px;box-shadow:0 24px 60px rgba(0,0,0,.45)}\nh1{color:#111827;margin:0 0 6px;font-size:1.6rem}p.sub{color:#6b7280;margin:0 0 22px;font-size:.92rem}\nlabel{display:block;color:#374151;font-size:.8rem;font-weight:700;letter-spacing:.06em;margin:14px 0 6px}\ninput{width:100%;background:transparent;border:0;border-bottom:2px solid #ddd6fe;border-radius:0;padding:12px 2px;color:#111827;font-size:1rem}input:focus{outline:none;border-color:#7c3aed}\nbutton.main{width:100%;margin-top:20px;border:0;border-radius:12px;padding:14px;font-size:1rem;font-weight:800;cursor:pointer;background:#7c3aed;color:#fff}\nbutton.main:hover{filter:brightness(1.12)}\n.row{display:flex;justify-content:space-between;align-items:center;margin-top:14px;font-size:.86rem}\n.row a{color:#7c3aed;text-decoration:none;font-weight:700}\n.alts{display:grid;grid-template-columns:1fr 1fr;gap:10px;margin-top:16px}\na.alt{text-align:center;border:1px solid #44403c;color:#e7e5e4;border-radius:11px;padding:11px;text-decoration:none;font-weight:700;font-size:.9rem}\n.foot{text-align:center;color:#a8a29e;font-size:.86rem;margin-top:20px}\n.foot a{color:#7c3aed;font-weight:700;text-decoration:none}\n.err{display:none;background:#7f1d1d;color:#fecaca;border-radius:10px;padding:10px 12px;font-size:.88rem;margin-bottom:12px}\n</style></head><body>\n<form class=\"card\" id=\"f\" novalidate>\n<h1>Sign in</h1><p class=\"sub\">Welcome back — sign in to continue.</p>\n<div class=\"err\" id=\"err\"></div>\n<label for=\"email\">EMAIL</label><input id=\"email\" type=\"email\" placeholder=\"you@example.com\" autocomplete=\"email\">\n<label for=\"password\">PASSWORD</label><input id=\"password\" type=\"password\" placeholder=\"••••••••\" autocomplete=\"current-password\">\n<div class=\"row\"><label style=\"margin:0;display:flex;gap:7px;align-items:center;font-weight:500\"><input type=\"checkbox\" id=\"remember\"> Remember me</label><a href=\"#\">Forgot password?</a></div>\n<button class=\"main\" type=\"submit\">Sign in →</button>\n\n<div class=\"foot\">New here? <a href=\"#\">Create account</a></div>\n</form>\n<script>\ndocument.getElementById('f').addEventListener('submit',function(e){e.preventDefault();\nvar em=document.getElementById('email').value.trim(),pw=document.getElementById('password').value,err=document.getElementById('err');\nif(!/^[^\\s@]+@[^\\s@]+\\.[^\\s@]+$/.test(em)){err.textContent='Please enter a valid email address.';err.style.display='block';return;}\nif(pw.length<8){err.textContent='Password must be at least 8 characters.';err.style.display='block';return;}\nerr.style.display='none';document.querySelector('button.main').textContent='Signed in ✓ (demo)';\n});\n</script></body></html>",
  "previewHeight": 520,
  "files": [
   {
    "name": "index.html",
    "lang": "html",
    "code": "<body>\n<form class=\"card\" id=\"f\" novalidate>\n<h1>Sign in</h1><p class=\"sub\">Welcome back — sign in to continue.</p>\n<div class=\"err\" id=\"err\"></div>\n<label for=\"email\">EMAIL</label><input id=\"email\" type=\"email\" placeholder=\"you@example.com\" autocomplete=\"email\">\n<label for=\"password\">PASSWORD</label><input id=\"password\" type=\"password\" placeholder=\"••••••••\" autocomplete=\"current-password\">\n<div class=\"row\"><label style=\"margin:0;display:flex;gap:7px;align-items:center;font-weight:500\"><input type=\"checkbox\" id=\"remember\"> Remember me</label><a href=\"#\">Forgot password?</a></div>\n<button class=\"main\" type=\"submit\">Sign in →</button>\n\n<div class=\"foot\">New here? <a href=\"#\">Create account</a></div>\n</form>"
   },
   {
    "name": "style.css",
    "lang": "css",
    "code": "*{box-sizing:border-box}body{margin:0;min-height:100vh;display:grid;place-items:center;background:#f5f3ff;font-family:'Segoe UI',Arial,sans-serif;padding:20px}\n.card{width:100%;max-width:400px;background:#ffffff;border-radius:18px;padding:34px 30px;box-shadow:0 24px 60px rgba(0,0,0,.45)}\nh1{color:#fff;margin:0 0 6px;font-size:1.6rem}p.sub{color:#a8a29e;margin:0 0 22px;font-size:.92rem}\nlabel{display:block;color:#d6d3d1;font-size:.8rem;font-weight:700;letter-spacing:.06em;margin:14px 0 6px}\ninput{width:100%;background:transparent;border:0;border-bottom:2px solid #ddd6fe;border-radius:0;padding:12px 2px;color:#111827;font-size:1rem}input:focus{outline:none;border-color:#7c3aed}\nbutton.main{width:100%;margin-top:20px;border:0;border-radius:12px;padding:14px;font-size:1rem;font-weight:800;cursor:pointer;background:#7c3aed;color:#fff}\nbutton.main:hover{filter:brightness(1.12)}\n.row{display:flex;justify-content:space-between;align-items:center;margin-top:14px;font-size:.86rem}\n.row a{color:#7c3aed;text-decoration:none;font-weight:700}\n.alts{display:grid;grid-template-columns:1fr 1fr;gap:10px;margin-top:16px}\na.alt{text-align:center;border:1px solid #44403c;color:#e7e5e4;border-radius:11px;padding:11px;text-decoration:none;font-weight:700;font-size:.9rem}\n.foot{text-align:center;color:#a8a29e;font-size:.86rem;margin-top:20px}\n.foot a{color:#7c3aed;font-weight:700;text-decoration:none}\n.err{display:none;background:#7f1d1d;color:#fecaca;border-radius:10px;padding:10px 12px;font-size:.88rem;margin-bottom:12px}"
   },
   {
    "name": "script.js",
    "lang": "js",
    "code": "document.getElementById('f').addEventListener('submit',function(e){e.preventDefault();\nvar em=document.getElementById('email').value.trim(),pw=document.getElementById('password').value,err=document.getElementById('err');\nif(!/^[^\\s@]+@[^\\s@]+\\.[^\\s@]+$/.test(em)){err.textContent='Please enter a valid email address.';err.style.display='block';return;}\nif(pw.length<8){err.textContent='Password must be at least 8 characters.';err.style.display='block';return;}\nerr.style.display='none';document.querySelector('button.main').textContent='Signed in ✓ (demo)';\n});"
   }
  ],
  "howto": "Light minimal card for SaaS/admin UIs. Text colors assume a white card — keep the body background light like the preview.",
  "featured": true
 },
 {
  "id": "dashboard",
  "title": "Admin Dashboard Layout",
  "category": "Dashboards & Layouts",
  "desc": "Interactive admin layout with live search, status filters, sidebar navigation, stat cards and a data table.",
  "icon": "📊",
  "difficulty": "Intermediate",
  "tags": [
   "dashboard",
   "sidebar",
   "admin",
   "table",
   "responsive",
   "search"
  ],
  "stacks": [
   "html"
  ],
  "preview": "<!DOCTYPE html>\n<html lang=\"en\"><head><meta charset=\"UTF-8\"><meta name=\"viewport\" content=\"width=device-width, initial-scale=1.0\">\n<title>Dashboard</title><style>\n*{{box-sizing:border-box}}body{{margin:0;font-family:'Segoe UI',Arial,sans-serif;background:#0f1115;color:#e5e7eb;display:flex;min-height:100vh}}\n.sidebar{{width:240px;background:#171a21;border-right:1px solid #262b36;padding:20px 14px;display:flex;flex-direction:column;gap:6px}}\n.brand{{font-weight:800;font-size:1.15rem;color:#fff;padding:6px 10px 18px}}.brand b{{color:#38bdf8}}\n.nav a{{display:block;color:#9ca3af;text-decoration:none;padding:11px 12px;border-radius:10px;font-weight:600}}\n.nav a.active,.nav a:hover{{background:#1f2531;color:#fff}}\n.side-foot{{margin-top:auto;color:#6b7280;font-size:.82rem;padding:10px}}\n.main{{flex:1;padding:26px;min-width:0}}\nh1{{margin:0 0 4px;color:#fff}}p.sub{{color:#9ca3af;margin:0 0 22px}}\n.cards{{display:grid;grid-template-columns:repeat(auto-fit,minmax(170px,1fr));gap:14px;margin-bottom:22px}}\n.stat{{background:#171a21;border:1px solid #262b36;border-radius:14px;padding:18px}}\n.stat span{{color:#9ca3af;font-size:.75rem;letter-spacing:.12em}}.stat b{{display:block;font-size:1.7rem;color:#fff;margin-top:4px}}\n.panel{{background:#171a21;border:1px solid #262b36;border-radius:14px;padding:18px}}\ntable{{width:100%;border-collapse:collapse;font-size:.92rem}}th,td{{text-align:left;padding:10px 8px;border-bottom:1px solid #262b36}}th{{color:#9ca3af;font-size:.75rem;letter-spacing:.08em}}\n.pill{{background:#14532d;color:#86efac;border-radius:999px;padding:3px 10px;font-size:.75rem;font-weight:700}}\n@media(max-width:700px){{.sidebar{{width:64px}}.sidebar .lbl,.brand span{{display:none}}}}\n</style></head><body>\n<aside class=\"sidebar\">\n<div class=\"brand\">◆ <span>Dash<b>Board</b></span></div>\n<nav class=\"nav\">\n<a class=\"active\" href=\"#\">🏠 <span class=\"lbl\">Overview</span></a>\n<a href=\"#\">🛍️ <span class=\"lbl\">Orders</span></a>\n<a href=\"#\">👥 <span class=\"lbl\">Customers</span></a>\n<a href=\"#\">📊 <span class=\"lbl\">Analytics</span></a>\n<a href=\"#\">⚙️ <span class=\"lbl\">Settings</span></a>\n</nav>\n<div class=\"side-foot lbl\">v1.0 · demo data</div>\n</aside>\n<main class=\"main\">\n<h1>Good morning 👋</h1><p class=\"sub\">Here's what's happening in your store today.</p>\n<div class=\"cards\">\n<div class=\"stat\"><span>REVENUE</span><b>₹84,200</b></div>\n<div class=\"stat\"><span>ORDERS</span><b>342</b></div>\n<div class=\"stat\"><span>VISITORS</span><b>12,408</b></div>\n<div class=\"stat\"><span>CONVERSION</span><b>2.8%</b></div>\n</div>\n<div class=\"panel\"><table>\n<tr><th>ORDER</th><th>CUSTOMER</th><th>AMOUNT</th><th>STATUS</th></tr>\n<tr><td>#1042</td><td>Priya Sharma</td><td>₹2,499</td><td><span class=\"pill\">Delivered</span></td></tr>\n<tr><td>#1043</td><td>Rahul Verma</td><td>₹899</td><td><span class=\"pill\">Shipped</span></td></tr>\n<tr><td>#1044</td><td>Sneha Patel</td><td>₹4,150</td><td><span class=\"pill\">Processing</span></td></tr>\n</table></div>\n</main>\n</body></html>",
  "previewHeight": 520,
  "files": [
   {
    "name": "index.html",
    "lang": "html",
    "code": "<body>\n<aside class=\"sidebar\">\n<div class=\"brand\">◆ <span>Dash<b>Board</b></span></div>\n<nav class=\"nav\">\n<a class=\"active\" href=\"#\">🏠 <span class=\"lbl\">Overview</span></a>\n<a href=\"#\">🛍️ <span class=\"lbl\">Orders</span></a>\n<a href=\"#\">👥 <span class=\"lbl\">Customers</span></a>\n<a href=\"#\">📊 <span class=\"lbl\">Analytics</span></a>\n<a href=\"#\">⚙️ <span class=\"lbl\">Settings</span></a>\n</nav>\n<div class=\"side-foot lbl\">v1.0 · demo data</div>\n</aside>\n<main class=\"main\">\n<h1>Good morning 👋</h1><p class=\"sub\">Here's what's happening in your store today.</p>\n<div class=\"cards\">\n<div class=\"stat\"><span>REVENUE</span><b>₹84,200</b></div>\n<div class=\"stat\"><span>ORDERS</span><b>342</b></div>\n<div class=\"stat\"><span>VISITORS</span><b>12,408</b></div>\n<div class=\"stat\"><span>CONVERSION</span><b>2.8%</b></div>\n</div>\n<div class=\"panel\"><table>\n<tr><th>ORDER</th><th>CUSTOMER</th><th>AMOUNT</th><th>STATUS</th></tr>\n<tr><td>#1042</td><td>Priya Sharma</td><td>₹2,499</td><td><span class=\"pill\">Delivered</span></td></tr>\n<tr><td>#1043</td><td>Rahul Verma</td><td>₹899</td><td><span class=\"pill\">Shipped</span></td></tr>\n<tr><td>#1044</td><td>Sneha Patel</td><td>₹4,150</td><td><span class=\"pill\">Processing</span></td></tr>\n</table></div>\n</main>"
   },
   {
    "name": "style.css",
    "lang": "css",
    "code": "*{{box-sizing:border-box}}body{{margin:0;font-family:'Segoe UI',Arial,sans-serif;background:#0f1115;color:#e5e7eb;display:flex;min-height:100vh}}\n.sidebar{{width:240px;background:#171a21;border-right:1px solid #262b36;padding:20px 14px;display:flex;flex-direction:column;gap:6px}}\n.brand{{font-weight:800;font-size:1.15rem;color:#fff;padding:6px 10px 18px}}.brand b{{color:#38bdf8}}\n.nav a{{display:block;color:#9ca3af;text-decoration:none;padding:11px 12px;border-radius:10px;font-weight:600}}\n.nav a.active,.nav a:hover{{background:#1f2531;color:#fff}}\n.side-foot{{margin-top:auto;color:#6b7280;font-size:.82rem;padding:10px}}\n.main{{flex:1;padding:26px;min-width:0}}\nh1{{margin:0 0 4px;color:#fff}}p.sub{{color:#9ca3af;margin:0 0 22px}}\n.cards{{display:grid;grid-template-columns:repeat(auto-fit,minmax(170px,1fr));gap:14px;margin-bottom:22px}}\n.stat{{background:#171a21;border:1px solid #262b36;border-radius:14px;padding:18px}}\n.stat span{{color:#9ca3af;font-size:.75rem;letter-spacing:.12em}}.stat b{{display:block;font-size:1.7rem;color:#fff;margin-top:4px}}\n.panel{{background:#171a21;border:1px solid #262b36;border-radius:14px;padding:18px}}\ntable{{width:100%;border-collapse:collapse;font-size:.92rem}}th,td{{text-align:left;padding:10px 8px;border-bottom:1px solid #262b36}}th{{color:#9ca3af;font-size:.75rem;letter-spacing:.08em}}\n.pill{{background:#14532d;color:#86efac;border-radius:999px;padding:3px 10px;font-size:.75rem;font-weight:700}}\n@media(max-width:700px){{.sidebar{{width:64px}}.sidebar .lbl,.brand span{{display:none}}}}"
   }
  ],
  "howto": "Real layout code — sidebar navigation, stat cards and a table. Swap the demo numbers for your API data; the media query collapses labels on mobile.",
  "featured": true
 },
 {
  "id": "navbar",
  "title": "Responsive Navbar",
  "category": "Navigation",
  "desc": "Sticky navbar that collapses into a hamburger menu under 720px.",
  "icon": "🧭",
  "difficulty": "Beginner",
  "tags": [
   "navbar",
   "responsive",
   "hamburger",
   "mobile-menu"
  ],
  "stacks": [
   "html"
  ],
  "preview": "<!DOCTYPE html>\n<html lang=\"en\"><head><meta charset=\"UTF-8\"><meta name=\"viewport\" content=\"width=device-width, initial-scale=1.0\">\n<title>Responsive Navbar</title><style>\n*{{box-sizing:border-box}}body{{margin:0;font-family:'Segoe UI',Arial,sans-serif;background:#0b1220;color:#e5e7eb}}\nnav{{display:flex;align-items:center;gap:22px;padding:16px 24px;background:#0f172a;border-bottom:1px solid #1e293b;position:relative}}\n.logo{{font-weight:800;font-size:1.2rem;color:#fff}}.logo b{{color:#38bdf8}}\n.links{{display:flex;gap:20px;margin-left:auto}}\n.links a{{color:#cbd5e1;text-decoration:none;font-weight:600}}.links a:hover{{color:#38bdf8}}\n.cta{{background:#0284c7;color:#fff;border:0;border-radius:999px;padding:10px 18px;font-weight:800;cursor:pointer}}\n.burger{{display:none;margin-left:auto;background:none;border:0;color:#fff;font-size:1.5rem;cursor:pointer}}\n.hero{{padding:70px 24px;text-align:center}}\n.hero h1{{color:#fff;font-size:clamp(2rem,6vw,3.4rem);margin:0 0 12px}}\n.hero p{{color:#94a3b8;max-width:560px;margin:0 auto;line-height:1.6}}\n@media(max-width:720px){{\n.links{{display:none;position:absolute;top:100%;left:0;right:0;background:#0f172a;flex-direction:column;padding:14px 24px 20px;border-bottom:1px solid #1e293b}}\n.links.open{{display:flex}}.burger{{display:block}}.links .cta{{text-align:center}}\n}}\n</style></head><body>\n<nav>\n<div class=\"logo\">◆ Nova<b>Dev</b></div>\n<button class=\"burger\" id=\"burger\" aria-label=\"Toggle menu\">☰</button>\n<div class=\"links\" id=\"links\">\n<a href=\"#\">Home</a><a href=\"#\">Features</a><a href=\"#\">Pricing</a><a href=\"#\">Docs</a>\n<button class=\"cta\">Get started</button>\n</div>\n</nav>\n<script>\ndocument.getElementById('burger').addEventListener('click',function(){{\ndocument.getElementById('links').classList.toggle('open');\n}});\n</script>\n<section class=\"hero\"><h1>Resize me — I collapse into a burger menu 📱</h1><p>Try narrowing the preview: links tuck into a hamburger menu with a smooth toggle.</p></section>\n</body></html>",
  "previewHeight": 520,
  "files": [
   {
    "name": "index.html",
    "lang": "html",
    "code": "<body>\n<nav>\n<div class=\"logo\">◆ Nova<b>Dev</b></div>\n<button class=\"burger\" id=\"burger\" aria-label=\"Toggle menu\">☰</button>\n<div class=\"links\" id=\"links\">\n<a href=\"#\">Home</a><a href=\"#\">Features</a><a href=\"#\">Pricing</a><a href=\"#\">Docs</a>\n<button class=\"cta\">Get started</button>\n</div>\n</nav>"
   },
   {
    "name": "style.css",
    "lang": "css",
    "code": "*{{box-sizing:border-box}}body{{margin:0;font-family:'Segoe UI',Arial,sans-serif;background:#0b1220;color:#e5e7eb}}\nnav{{display:flex;align-items:center;gap:22px;padding:16px 24px;background:#0f172a;border-bottom:1px solid #1e293b;position:relative}}\n.logo{{font-weight:800;font-size:1.2rem;color:#fff}}.logo b{{color:#38bdf8}}\n.links{{display:flex;gap:20px;margin-left:auto}}\n.links a{{color:#cbd5e1;text-decoration:none;font-weight:600}}.links a:hover{{color:#38bdf8}}\n.cta{{background:#0284c7;color:#fff;border:0;border-radius:999px;padding:10px 18px;font-weight:800;cursor:pointer}}\n.burger{{display:none;margin-left:auto;background:none;border:0;color:#fff;font-size:1.5rem;cursor:pointer}}\n.hero{{padding:70px 24px;text-align:center}}\n.hero h1{{color:#fff;font-size:clamp(2rem,6vw,3.4rem);margin:0 0 12px}}\n.hero p{{color:#94a3b8;max-width:560px;margin:0 auto;line-height:1.6}}\n@media(max-width:720px){{\n.links{{display:none;position:absolute;top:100%;left:0;right:0;background:#0f172a;flex-direction:column;padding:14px 24px 20px;border-bottom:1px solid #1e293b}}\n.links.open{{display:flex}}.burger{{display:block}}.links .cta{{text-align:center}}\n}}"
   },
   {
    "name": "script.js",
    "lang": "js",
    "code": "document.getElementById('burger').addEventListener('click',function(){{\ndocument.getElementById('links').classList.toggle('open');\n}});"
   }
  ],
  "howto": "Resize the preview below 720px to see the burger menu. The toggle is 5 lines of vanilla JS — no framework needed.",
  "featured": true
 },
 {
  "id": "hero",
  "title": "Gradient Hero Section",
  "category": "Landing Sections",
  "desc": "Badge pill, giant gradient headline and dual CTAs — a landing-page opener that pops.",
  "icon": "🚀",
  "difficulty": "Beginner",
  "tags": [
   "hero",
   "landing",
   "gradient",
   "cta"
  ],
  "stacks": [
   "html"
  ],
  "preview": "<!DOCTYPE html>\n<html lang=\"en\"><head><meta charset=\"UTF-8\"><meta name=\"viewport\" content=\"width=device-width, initial-scale=1.0\">\n<title>Hero Section</title><style>\n*{{box-sizing:border-box}}body{{margin:0;font-family:'Segoe UI',Arial,sans-serif;background:radial-gradient(700px 420px at 20% 0%,#312e81,transparent 60%),radial-gradient(600px 400px at 85% 15%,#701a75,transparent 60%),#0b0812;color:#fff;text-align:center;padding:90px 24px 110px}}\n.pill{{display:inline-block;border:1px solid #4c1d95;background:rgba(124,58,237,.15);color:#c4b5fd;border-radius:999px;padding:7px 16px;font-size:.82rem;font-weight:700;margin-bottom:22px}}\nh1{{font-size:clamp(2.4rem,7vw,4.4rem);line-height:1.05;margin:0 auto 18px;max-width:820px}}\nh1 span{{background:linear-gradient(90deg,#f5b942,#fb7185,#a78bfa);-webkit-background-clip:text;background-clip:text;color:transparent}}\np{{color:#b6aed6;max-width:580px;margin:0 auto 32px;line-height:1.65;font-size:1.05rem}}\n.btns{{display:flex;gap:12px;justify-content:center;flex-wrap:wrap}}\na.b1{{background:linear-gradient(120deg,#f59e0b,#f43f5e);color:#fff;text-decoration:none;font-weight:800;border-radius:999px;padding:15px 30px}}\na.b2{{border:1.5px solid #4c1d95;color:#e9d5ff;text-decoration:none;font-weight:800;border-radius:999px;padding:15px 30px}}\n.mini{{margin-top:34px;color:#8b85a6;font-size:.85rem}}\n</style></head><body>\n<span class=\"pill\">🚀 New: v2.0 is live</span>\n<h1>Build products people <span>actually love</span></h1>\n<p>The all-in-one platform that helps small teams plan, ship and grow — without the enterprise bloat.</p>\n<div class=\"btns\"><a class=\"b1\" href=\"#\">Start free →</a><a class=\"b2\" href=\"#\">Watch demo ▶</a></div>\n<p class=\"mini\">Free 14-day trial · No credit card · Cancel anytime</p>\n</body></html>",
  "previewHeight": 520,
  "files": [
   {
    "name": "index.html",
    "lang": "html",
    "code": "<body>\n<span class=\"pill\">🚀 New: v2.0 is live</span>\n<h1>Build products people <span>actually love</span></h1>\n<p>The all-in-one platform that helps small teams plan, ship and grow — without the enterprise bloat.</p>\n<div class=\"btns\"><a class=\"b1\" href=\"#\">Start free →</a><a class=\"b2\" href=\"#\">Watch demo ▶</a></div>\n<p class=\"mini\">Free 14-day trial · No credit card · Cancel anytime</p>"
   },
   {
    "name": "style.css",
    "lang": "css",
    "code": "*{{box-sizing:border-box}}body{{margin:0;font-family:'Segoe UI',Arial,sans-serif;background:radial-gradient(700px 420px at 20% 0%,#312e81,transparent 60%),radial-gradient(600px 400px at 85% 15%,#701a75,transparent 60%),#0b0812;color:#fff;text-align:center;padding:90px 24px 110px}}\n.pill{{display:inline-block;border:1px solid #4c1d95;background:rgba(124,58,237,.15);color:#c4b5fd;border-radius:999px;padding:7px 16px;font-size:.82rem;font-weight:700;margin-bottom:22px}}\nh1{{font-size:clamp(2.4rem,7vw,4.4rem);line-height:1.05;margin:0 auto 18px;max-width:820px}}\nh1 span{{background:linear-gradient(90deg,#f5b942,#fb7185,#a78bfa);-webkit-background-clip:text;background-clip:text;color:transparent}}\np{{color:#b6aed6;max-width:580px;margin:0 auto 32px;line-height:1.65;font-size:1.05rem}}\n.btns{{display:flex;gap:12px;justify-content:center;flex-wrap:wrap}}\na.b1{{background:linear-gradient(120deg,#f59e0b,#f43f5e);color:#fff;text-decoration:none;font-weight:800;border-radius:999px;padding:15px 30px}}\na.b2{{border:1.5px solid #4c1d95;color:#e9d5ff;text-decoration:none;font-weight:800;border-radius:999px;padding:15px 30px}}\n.mini{{margin-top:34px;color:#8b85a6;font-size:.85rem}}"
   }
  ],
  "howto": "Pure CSS hero — just swap the headline, copy and links. Works as a section inside any page.",
  "featured": true
 },
 {
  "id": "pricing",
  "title": "Pricing Table (3 Tiers)",
  "category": "Landing Sections",
  "desc": "Three plans with a highlighted middle tier. No JS needed.",
  "icon": "💎",
  "difficulty": "Beginner",
  "tags": [
   "pricing",
   "cards",
   "saas"
  ],
  "stacks": [
   "html"
  ],
  "preview": "<!DOCTYPE html>\n<html lang=\"en\"><head><meta charset=\"UTF-8\"><meta name=\"viewport\" content=\"width=device-width, initial-scale=1.0\">\n<title>Pricing</title><style>\n*{{box-sizing:border-box}}body{{margin:0;font-family:'Segoe UI',Arial,sans-serif;background:#14100c;color:#f5ead9;padding:56px 20px;text-align:center}}\nh1{{color:#fff;margin:0 0 8px}}p.sub{{color:#a8a29e;margin:0 0 34px}}\n.grid{{display:grid;grid-template-columns:repeat(auto-fit,minmax(230px,1fr));gap:16px;max-width:940px;margin:0 auto}}\n.card{{background:#1e1a14;border:1px solid #3f3423;border-radius:18px;padding:28px 22px;text-align:left}}\n.card.hot{{border-color:#f59e0b;transform:scale(1.03);background:#241a0d}}\n.name{{font-weight:800;letter-spacing:.1em;color:#fbbf24;font-size:.82rem}}\n.price{{font-size:2.4rem;font-weight:800;color:#fff;margin:10px 0 4px}}.price small{{font-size:.9rem;color:#a8a29e}}\nul{{list-style:none;padding:0;margin:16px 0 22px;color:#d6d3d1;line-height:2}}\nul li:before{{content:\"✓ \";color:#f59e0b;font-weight:900}}\na.btn{{display:block;text-align:center;text-decoration:none;font-weight:800;border-radius:999px;padding:13px;border:1.5px solid #f59e0b;color:#fbd38d}}\n.card.hot a.btn{{background:#f59e0b;color:#1c1206}}\n</style></head><body>\n<h1>Simple pricing</h1><p class=\"sub\">Start free. Upgrade when you grow.</p>\n<div class=\"grid\">\n<div class=\"card\"><div class=\"name\">STARTER</div><div class=\"price\">₹0<small>/mo</small></div>\n<ul><li>3 projects</li><li>1 GB storage</li><li>Community support</li></ul><a class=\"btn\" href=\"#\">Start free</a></div>\n<div class=\"card hot\"><div class=\"name\">PRO ★ POPULAR</div><div class=\"price\">₹499<small>/mo</small></div>\n<ul><li>Unlimited projects</li><li>50 GB storage</li><li>Priority support</li><li>Custom domain</li></ul><a class=\"btn\" href=\"#\">Go Pro</a></div>\n<div class=\"card\"><div class=\"name\">TEAM</div><div class=\"price\">₹1,499<small>/mo</small></div>\n<ul><li>Everything in Pro</li><li>10 seats</li><li>SSO & audit logs</li></ul><a class=\"btn\" href=\"#\">Contact sales</a></div>\n</div>\n</body></html>",
  "previewHeight": 520,
  "files": [
   {
    "name": "index.html",
    "lang": "html",
    "code": "<body>\n<h1>Simple pricing</h1><p class=\"sub\">Start free. Upgrade when you grow.</p>\n<div class=\"grid\">\n<div class=\"card\"><div class=\"name\">STARTER</div><div class=\"price\">₹0<small>/mo</small></div>\n<ul><li>3 projects</li><li>1 GB storage</li><li>Community support</li></ul><a class=\"btn\" href=\"#\">Start free</a></div>\n<div class=\"card hot\"><div class=\"name\">PRO ★ POPULAR</div><div class=\"price\">₹499<small>/mo</small></div>\n<ul><li>Unlimited projects</li><li>50 GB storage</li><li>Priority support</li><li>Custom domain</li></ul><a class=\"btn\" href=\"#\">Go Pro</a></div>\n<div class=\"card\"><div class=\"name\">TEAM</div><div class=\"price\">₹1,499<small>/mo</small></div>\n<ul><li>Everything in Pro</li><li>10 seats</li><li>SSO & audit logs</li></ul><a class=\"btn\" href=\"#\">Contact sales</a></div>\n</div>"
   },
   {
    "name": "style.css",
    "lang": "css",
    "code": "*{{box-sizing:border-box}}body{{margin:0;font-family:'Segoe UI',Arial,sans-serif;background:#14100c;color:#f5ead9;padding:56px 20px;text-align:center}}\nh1{{color:#fff;margin:0 0 8px}}p.sub{{color:#a8a29e;margin:0 0 34px}}\n.grid{{display:grid;grid-template-columns:repeat(auto-fit,minmax(230px,1fr));gap:16px;max-width:940px;margin:0 auto}}\n.card{{background:#1e1a14;border:1px solid #3f3423;border-radius:18px;padding:28px 22px;text-align:left}}\n.card.hot{{border-color:#f59e0b;transform:scale(1.03);background:#241a0d}}\n.name{{font-weight:800;letter-spacing:.1em;color:#fbbf24;font-size:.82rem}}\n.price{{font-size:2.4rem;font-weight:800;color:#fff;margin:10px 0 4px}}.price small{{font-size:.9rem;color:#a8a29e}}\nul{{list-style:none;padding:0;margin:16px 0 22px;color:#d6d3d1;line-height:2}}\nul li:before{{content:\"✓ \";color:#f59e0b;font-weight:900}}\na.btn{{display:block;text-align:center;text-decoration:none;font-weight:800;border-radius:999px;padding:13px;border:1.5px solid #f59e0b;color:#fbd38d}}\n.card.hot a.btn{{background:#f59e0b;color:#1c1206}}"
   }
  ],
  "howto": "Three-tier pricing with highlighted middle plan. Change prices/features freely — layout is pure CSS grid.",
  "featured": true
 },
 {
  "id": "faq",
  "title": "FAQ Accordion",
  "category": "UI Components",
  "desc": "Smooth single-open accordion built with vanilla JS. Accessible buttons included.",
  "icon": "❓",
  "difficulty": "Beginner",
  "tags": [
   "faq",
   "accordion",
   "vanilla-js"
  ],
  "stacks": [
   "html"
  ],
  "preview": "<!DOCTYPE html>\n<html lang=\"en\"><head><meta charset=\"UTF-8\"><meta name=\"viewport\" content=\"width=device-width, initial-scale=1.0\">\n<title>FAQ Accordion</title><style>\n*{{box-sizing:border-box}}body{{margin:0;font-family:'Segoe UI',Arial,sans-serif;background:#0d1117;color:#e6edf3;padding:48px 20px}}\nh1{{text-align:center;color:#fff;margin:0 0 26px}}\n.wrap{{max-width:720px;margin:0 auto;display:grid;gap:10px}}\n.item{{background:#161b22;border:1px solid #30363d;border-radius:14px;overflow:hidden}}\n.q{{width:100%;text-align:left;background:none;border:0;color:#fff;font-size:1rem;font-weight:700;padding:17px 20px;cursor:pointer;display:flex;justify-content:space-between;gap:12px}}\n.q .chev{{transition:transform .25s;color:#58a6ff}}\n.item.open .chev{{transform:rotate(180deg)}}\n.a{{max-height:0;overflow:hidden;transition:max-height .3s ease}}\n.a p{{margin:0;padding:0 20px 18px;color:#9da7b3;line-height:1.65}}\n</style></head><body>\n<h1>Frequently asked questions</h1>\n<div class=\"wrap\" id=\"wrap\"></div>\n<script>\nvar faqs=[\n[\"Is it free to start?\",\"Yes — the starter plan is free forever, no credit card required.\"],\n[\"Can I cancel anytime?\",\"Absolutely. Cancel in one click from settings; you keep access until the end of your billing period.\"],\n[\"Do you offer refunds?\",\"Paid plans come with a 14-day money-back guarantee, no questions asked.\"],\n[\"Which languages is support available in?\",\"English and Hindi, Monday to Saturday, 9am–9pm IST.\"]\n];\nvar wrap=document.getElementById('wrap');\nfaqs.forEach(function(f,i){\nvar item=document.createElement('div');item.className='item'+(i===0?' open':'');\nvar btn=document.createElement('button');btn.className='q';btn.type='button';\nbtn.innerHTML='<span></span><span class=\"chev\">⌄</span>';btn.firstChild.textContent=f[0];\nvar ans=document.createElement('div');ans.className='a';\nvar p=document.createElement('p');p.textContent=f[1];ans.appendChild(p);\nbtn.addEventListener('click',function(){\nvar wasOpen=item.classList.contains('open');\nwrap.querySelectorAll('.item').forEach(function(el){el.classList.remove('open');el.querySelector('.a').style.maxHeight='0px';});\nif(!wasOpen){item.classList.add('open');ans.style.maxHeight=ans.scrollHeight+'px';}\n});\nitem.appendChild(btn);item.appendChild(ans);wrap.appendChild(item);\n});\nrequestAnimationFrame(function(){var first=wrap.querySelector('.item.open .a');if(first)first.style.maxHeight=first.scrollHeight+'px';});\n</script>\n</body></html>",
  "previewHeight": 520,
  "files": [
   {
    "name": "index.html",
    "lang": "html",
    "code": "<body>\n<h1>Frequently asked questions</h1>\n<div class=\"wrap\" id=\"wrap\"></div>"
   },
   {
    "name": "style.css",
    "lang": "css",
    "code": "*{{box-sizing:border-box}}body{{margin:0;font-family:'Segoe UI',Arial,sans-serif;background:#0d1117;color:#e6edf3;padding:48px 20px}}\nh1{{text-align:center;color:#fff;margin:0 0 26px}}\n.wrap{{max-width:720px;margin:0 auto;display:grid;gap:10px}}\n.item{{background:#161b22;border:1px solid #30363d;border-radius:14px;overflow:hidden}}\n.q{{width:100%;text-align:left;background:none;border:0;color:#fff;font-size:1rem;font-weight:700;padding:17px 20px;cursor:pointer;display:flex;justify-content:space-between;gap:12px}}\n.q .chev{{transition:transform .25s;color:#58a6ff}}\n.item.open .chev{{transform:rotate(180deg)}}\n.a{{max-height:0;overflow:hidden;transition:max-height .3s ease}}\n.a p{{margin:0;padding:0 20px 18px;color:#9da7b3;line-height:1.65}}"
   },
   {
    "name": "script.js",
    "lang": "js",
    "code": "var faqs=[\n[\"Is it free to start?\",\"Yes — the starter plan is free forever, no credit card required.\"],\n[\"Can I cancel anytime?\",\"Absolutely. Cancel in one click from settings; you keep access until the end of your billing period.\"],\n[\"Do you offer refunds?\",\"Paid plans come with a 14-day money-back guarantee, no questions asked.\"],\n[\"Which languages is support available in?\",\"English and Hindi, Monday to Saturday, 9am–9pm IST.\"]\n];\nvar wrap=document.getElementById('wrap');\nfaqs.forEach(function(f,i){\nvar item=document.createElement('div');item.className='item'+(i===0?' open':'');\nvar btn=document.createElement('button');btn.className='q';btn.type='button';\nbtn.innerHTML='<span></span><span class=\"chev\">⌄</span>';btn.firstChild.textContent=f[0];\nvar ans=document.createElement('div');ans.className='a';\nvar p=document.createElement('p');p.textContent=f[1];ans.appendChild(p);\nbtn.addEventListener('click',function(){\nvar wasOpen=item.classList.contains('open');\nwrap.querySelectorAll('.item').forEach(function(el){el.classList.remove('open');el.querySelector('.a').style.maxHeight='0px';});\nif(!wasOpen){item.classList.add('open');ans.style.maxHeight=ans.scrollHeight+'px';}\n});\nitem.appendChild(btn);item.appendChild(ans);wrap.appendChild(item);\n});\nrequestAnimationFrame(function(){var first=wrap.querySelector('.item.open .a');if(first)first.style.maxHeight=first.scrollHeight+'px';});"
   }
  ],
  "howto": "Data is in the faqs array at the top of script.js — edit the questions there and the accordion rebuilds itself.",
  "featured": true
 },
 {
  "id": "modal-toast",
  "title": "Modal + Toast Confirm",
  "category": "UI Components",
  "desc": "Delete-confirmation modal with backdrop click and Escape handling, plus a success toast.",
  "icon": "🪟",
  "difficulty": "Intermediate",
  "tags": [
   "modal",
   "toast",
   "confirmation",
   "dialog"
  ],
  "stacks": [
   "html"
  ],
  "preview": "<!DOCTYPE html>\n<html lang=\"en\"><head><meta charset=\"UTF-8\"><meta name=\"viewport\" content=\"width=device-width, initial-scale=1.0\">\n<title>Modal + Toast</title><style>\n*{{box-sizing:border-box}}body{{margin:0;font-family:'Segoe UI',Arial,sans-serif;background:linear-gradient(140deg,#1e1b4b,#0f0a1e);color:#fff;min-height:100vh;display:grid;place-items:center;text-align:center;padding:24px}}\n.btn{{border:0;border-radius:999px;padding:15px 28px;font-weight:800;font-size:1rem;cursor:pointer;background:linear-gradient(120deg,#8b5cf6,#ec4899);color:#fff}}\n.backdrop{{position:fixed;inset:0;background:rgba(5,3,12,.72);display:none;place-items:center;padding:16px}}\n.backdrop.show{{display:grid}}\n.modal{{background:#1b1530;border:1px solid #3b2a63;border-radius:18px;max-width:420px;width:100%;padding:28px;text-align:left}}\n.modal h2{{margin:0 0 8px}}.modal p{{color:#b6aed6;line-height:1.6}}\n.row{{display:flex;gap:10px;margin-top:20px}}\n.ghost{{background:transparent;border:1.5px solid #4c1d95;color:#e9d5ff;border-radius:999px;padding:12px 20px;font-weight:700;cursor:pointer}}\n.toast{{position:fixed;left:50%;bottom:24px;transform:translateX(-50%) translateY(80px);background:#052e16;color:#bbf7d0;border:1px solid #166534;border-radius:999px;padding:13px 22px;font-weight:700;transition:transform .35s ease;max-width:92vw;text-align:center}}\n.toast.show{{transform:translateX(-50%) translateY(0)}}\n</style></head><body>\n<div>\n<h1>Modal + Toast demo</h1>\n<p style=\"color:#b6aed6\">Click the button — confirm something, get feedback.</p>\n<button class=\"btn\" id=\"openBtn\">Open modal</button>\n</div>\n<div class=\"backdrop\" id=\"backdrop\">\n<div class=\"modal\" role=\"dialog\" aria-modal=\"true\">\n<h2>Delete this item?</h2>\n<p>This action cannot be undone. The item will be removed permanently from your project.</p>\n<div class=\"row\">\n<button class=\"ghost\" id=\"cancelBtn\">Cancel</button>\n<button class=\"btn\" id=\"confirmBtn\" style=\"flex:1\">Yes, delete</button>\n</div>\n</div>\n</div>\n<div class=\"toast\" id=\"toast\">✅ Item deleted successfully.</div>\n<script>\nvar backdrop=document.getElementById('backdrop'),toast=document.getElementById('toast');\ndocument.getElementById('openBtn').addEventListener('click',function(){backdrop.classList.add('show');});\ndocument.getElementById('cancelBtn').addEventListener('click',function(){backdrop.classList.remove('show');});\nbackdrop.addEventListener('click',function(e){if(e.target===backdrop)backdrop.classList.remove('show');});\ndocument.getElementById('confirmBtn').addEventListener('click',function(){\nbackdrop.classList.remove('show');toast.classList.add('show');\nsetTimeout(function(){toast.classList.remove('show');},2800);\n});\ndocument.addEventListener('keydown',function(e){if(e.key==='Escape')backdrop.classList.remove('show');});\n</script>\n</body></html>",
  "previewHeight": 520,
  "files": [
   {
    "name": "index.html",
    "lang": "html",
    "code": "<body>\n<div>\n<h1>Modal + Toast demo</h1>\n<p style=\"color:#b6aed6\">Click the button — confirm something, get feedback.</p>\n<button class=\"btn\" id=\"openBtn\">Open modal</button>\n</div>\n<div class=\"backdrop\" id=\"backdrop\">\n<div class=\"modal\" role=\"dialog\" aria-modal=\"true\">\n<h2>Delete this item?</h2>\n<p>This action cannot be undone. The item will be removed permanently from your project.</p>\n<div class=\"row\">\n<button class=\"ghost\" id=\"cancelBtn\">Cancel</button>\n<button class=\"btn\" id=\"confirmBtn\" style=\"flex:1\">Yes, delete</button>\n</div>\n</div>\n</div>\n<div class=\"toast\" id=\"toast\">✅ Item deleted successfully.</div>"
   },
   {
    "name": "style.css",
    "lang": "css",
    "code": "*{{box-sizing:border-box}}body{{margin:0;font-family:'Segoe UI',Arial,sans-serif;background:linear-gradient(140deg,#1e1b4b,#0f0a1e);color:#fff;min-height:100vh;display:grid;place-items:center;text-align:center;padding:24px}}\n.btn{{border:0;border-radius:999px;padding:15px 28px;font-weight:800;font-size:1rem;cursor:pointer;background:linear-gradient(120deg,#8b5cf6,#ec4899);color:#fff}}\n.backdrop{{position:fixed;inset:0;background:rgba(5,3,12,.72);display:none;place-items:center;padding:16px}}\n.backdrop.show{{display:grid}}\n.modal{{background:#1b1530;border:1px solid #3b2a63;border-radius:18px;max-width:420px;width:100%;padding:28px;text-align:left}}\n.modal h2{{margin:0 0 8px}}.modal p{{color:#b6aed6;line-height:1.6}}\n.row{{display:flex;gap:10px;margin-top:20px}}\n.ghost{{background:transparent;border:1.5px solid #4c1d95;color:#e9d5ff;border-radius:999px;padding:12px 20px;font-weight:700;cursor:pointer}}\n.toast{{position:fixed;left:50%;bottom:24px;transform:translateX(-50%) translateY(80px);background:#052e16;color:#bbf7d0;border:1px solid #166534;border-radius:999px;padding:13px 22px;font-weight:700;transition:transform .35s ease;max-width:92vw;text-align:center}}\n.toast.show{{transform:translateX(-50%) translateY(0)}}"
   },
   {
    "name": "script.js",
    "lang": "js",
    "code": "var backdrop=document.getElementById('backdrop'),toast=document.getElementById('toast');\ndocument.getElementById('openBtn').addEventListener('click',function(){backdrop.classList.add('show');});\ndocument.getElementById('cancelBtn').addEventListener('click',function(){backdrop.classList.remove('show');});\nbackdrop.addEventListener('click',function(e){if(e.target===backdrop)backdrop.classList.remove('show');});\ndocument.getElementById('confirmBtn').addEventListener('click',function(){\nbackdrop.classList.remove('show');toast.classList.add('show');\nsetTimeout(function(){toast.classList.remove('show');},2800);\n});\ndocument.addEventListener('keydown',function(e){if(e.key==='Escape')backdrop.classList.remove('show');});"
   }
  ],
  "howto": "Backdrop click and Escape both close the modal. Hook confirmBtn to your delete API call, then show the toast.",
  "featured": true
 },
 {
  "id": "contact-form",
  "title": "Contact Form with Validation",
  "category": "Forms",
  "desc": "Per-field error messages and a success banner. Wire the submit to your API.",
  "icon": "✉️",
  "difficulty": "Beginner",
  "tags": [
   "contact",
   "form-validation",
   "accessibility"
  ],
  "stacks": [
   "html"
  ],
  "preview": "<!DOCTYPE html>\n<html lang=\"en\"><head><meta charset=\"UTF-8\"><meta name=\"viewport\" content=\"width=device-width, initial-scale=1.0\">\n<title>Contact Form</title><style>\n*{{box-sizing:border-box}}body{{margin:0;font-family:'Segoe UI',Arial,sans-serif;background:#ecfdf5;color:#064e3b;padding:44px 18px}}\n.wrap{{max-width:560px;margin:0 auto;background:#fff;border-radius:20px;padding:34px 30px;box-shadow:0 24px 50px rgba(6,78,59,.14)}}\nh1{{margin:0 0 6px;color:#022c22}}p.sub{{color:#6b7280;margin:0 0 22px}}\nlabel{{display:block;font-weight:700;font-size:.85rem;letter-spacing:.04em;margin:16px 0 6px;color:#065f46}}\ninput,textarea,select{{width:100%;border:1.5px solid #a7f3d0;border-radius:11px;padding:13px 14px;font-size:1rem;font-family:inherit;background:#f0fdf9}}\ninput:focus,textarea:focus,select:focus{{outline:2px solid #10b981;border-color:transparent}}\n.err{{display:none;color:#b91c1c;font-size:.85rem;margin-top:5px}}\nbutton{{width:100%;margin-top:22px;border:0;border-radius:999px;padding:15px;font-size:1rem;font-weight:800;cursor:pointer;background:#059669;color:#fff}}\n.ok{{display:none;background:#dcfce7;color:#166534;border-radius:11px;padding:13px 15px;font-weight:700;margin-top:16px}}\n</style></head><body>\n<form class=\"wrap\" id=\"f\" novalidate>\n<h1>Talk to us 👋</h1><p class=\"sub\">We usually reply within one business day.</p>\n<div class=\"ok\" id=\"ok\">✅ Thanks! Your message demo was validated — wire this form to your API/email service to go live.</div>\n<label for=\"name\">NAME</label><input id=\"name\" placeholder=\"Your full name\"><div class=\"err\" id=\"e-name\">Please enter your name.</div>\n<label for=\"email\">EMAIL</label><input id=\"email\" type=\"email\" placeholder=\"you@example.com\"><div class=\"err\" id=\"e-email\">Enter a valid email address.</div>\n<label for=\"topic\">TOPIC</label><select id=\"topic\"><option>General question</option><option>Project quote</option><option>Support</option><option>Other</option></select>\n<label for=\"msg\">MESSAGE</label><textarea id=\"msg\" rows=\"4\" placeholder=\"How can we help?\"></textarea><div class=\"err\" id=\"e-msg\">Please write at least 10 characters.</div>\n<button type=\"submit\">Send message →</button>\n</form>\n<script>\ndocument.getElementById('f').addEventListener('submit',function(e){{e.preventDefault();\nvar ok=true;\nfunction show(id,bad){{document.getElementById(id).style.display=bad?'block':'none';if(bad)ok=false;}}\nshow('e-name',document.getElementById('name').value.trim().length<2);\nshow('e-email',!/^[^\\s@]+@[^\\s@]+\\.[^\\s@]+$/.test(document.getElementById('email').value.trim()));\nshow('e-msg',document.getElementById('msg').value.trim().length<10);\nif(ok)document.getElementById('ok').style.display='block';\n}});\n</script>\n</body></html>",
  "previewHeight": 520,
  "files": [
   {
    "name": "index.html",
    "lang": "html",
    "code": "<body>\n<form class=\"wrap\" id=\"f\" novalidate>\n<h1>Talk to us 👋</h1><p class=\"sub\">We usually reply within one business day.</p>\n<div class=\"ok\" id=\"ok\">✅ Thanks! Your message demo was validated — wire this form to your API/email service to go live.</div>\n<label for=\"name\">NAME</label><input id=\"name\" placeholder=\"Your full name\"><div class=\"err\" id=\"e-name\">Please enter your name.</div>\n<label for=\"email\">EMAIL</label><input id=\"email\" type=\"email\" placeholder=\"you@example.com\"><div class=\"err\" id=\"e-email\">Enter a valid email address.</div>\n<label for=\"topic\">TOPIC</label><select id=\"topic\"><option>General question</option><option>Project quote</option><option>Support</option><option>Other</option></select>\n<label for=\"msg\">MESSAGE</label><textarea id=\"msg\" rows=\"4\" placeholder=\"How can we help?\"></textarea><div class=\"err\" id=\"e-msg\">Please write at least 10 characters.</div>\n<button type=\"submit\">Send message →</button>\n</form>"
   },
   {
    "name": "style.css",
    "lang": "css",
    "code": "*{{box-sizing:border-box}}body{{margin:0;font-family:'Segoe UI',Arial,sans-serif;background:#ecfdf5;color:#064e3b;padding:44px 18px}}\n.wrap{{max-width:560px;margin:0 auto;background:#fff;border-radius:20px;padding:34px 30px;box-shadow:0 24px 50px rgba(6,78,59,.14)}}\nh1{{margin:0 0 6px;color:#022c22}}p.sub{{color:#6b7280;margin:0 0 22px}}\nlabel{{display:block;font-weight:700;font-size:.85rem;letter-spacing:.04em;margin:16px 0 6px;color:#065f46}}\ninput,textarea,select{{width:100%;border:1.5px solid #a7f3d0;border-radius:11px;padding:13px 14px;font-size:1rem;font-family:inherit;background:#f0fdf9}}\ninput:focus,textarea:focus,select:focus{{outline:2px solid #10b981;border-color:transparent}}\n.err{{display:none;color:#b91c1c;font-size:.85rem;margin-top:5px}}\nbutton{{width:100%;margin-top:22px;border:0;border-radius:999px;padding:15px;font-size:1rem;font-weight:800;cursor:pointer;background:#059669;color:#fff}}\n.ok{{display:none;background:#dcfce7;color:#166534;border-radius:11px;padding:13px 15px;font-weight:700;margin-top:16px}}"
   },
   {
    "name": "script.js",
    "lang": "js",
    "code": "document.getElementById('f').addEventListener('submit',function(e){{e.preventDefault();\nvar ok=true;\nfunction show(id,bad){{document.getElementById(id).style.display=bad?'block':'none';if(bad)ok=false;}}\nshow('e-name',document.getElementById('name').value.trim().length<2);\nshow('e-email',!/^[^\\s@]+@[^\\s@]+\\.[^\\s@]+$/.test(document.getElementById('email').value.trim()));\nshow('e-msg',document.getElementById('msg').value.trim().length<10);\nif(ok)document.getElementById('ok').style.display='block';\n}});"
   }
  ],
  "howto": "Inline per-field errors. Replace the success demo line with a fetch() to your mail/API endpoint.",
  "featured": true
 },
 {
  "id": "buttons-loaders",
  "title": "Buttons & Loading States",
  "category": "UI Components",
  "desc": "Three button styles with spinner-on-click, plus CSS dots and ring loaders.",
  "icon": "⏳",
  "difficulty": "Beginner",
  "tags": [
   "buttons",
   "spinner",
   "loading",
   "css-animation"
  ],
  "stacks": [
   "html"
  ],
  "preview": "<!DOCTYPE html>\n<html lang=\"en\"><head><meta charset=\"UTF-8\"><meta name=\"viewport\" content=\"width=device-width, initial-scale=1.0\">\n<title>Buttons & Loaders</title><style>\n*{{box-sizing:border-box}}body{{margin:0;font-family:'Segoe UI',Arial,sans-serif;background:#0f172a;color:#e2e8f0;padding:44px 20px;text-align:center}}\nh1{{color:#fff}}p{{color:#94a3b8}}\n.row{{display:flex;gap:12px;justify-content:center;flex-wrap:wrap;margin:26px 0}}\nbutton{{font:inherit;font-weight:800;border-radius:999px;padding:14px 24px;cursor:pointer;border:0}}\n.b1{{background:#0284c7;color:#fff}}.b2{{background:#7c3aed;color:#fff}}.b3{{background:transparent;border:2px solid #38bdf8;color:#7dd3fc}}\n.spin{{width:20px;height:20px;border:3px solid rgba(255,255,255,.35);border-top-color:#fff;border-radius:50%;display:inline-block;vertical-align:-4px;margin-right:8px;animation:sp .7s linear infinite}}\n@keyframes sp{{to{{transform:rotate(360deg)}}}}\n.dots span{{display:inline-block;width:9px;height:9px;margin:0 3px;border-radius:50%;background:#f472b6;animation:b 1s infinite}}\n.dots span:nth-child(2){{animation-delay:.15s}}.dots span:nth-child(3){{animation-delay:.3s}}\n@keyframes b{{0%,100%{{transform:translateY(0);opacity:.5}}50%{{transform:translateY(-8px);opacity:1}}}}\n.ring{{width:56px;height:56px;margin:8px auto;border-radius:50%;border:5px solid #1e293b;border-top-color:#38bdf8;animation:sp 1s linear infinite}}\n</style></head><body>\n<h1>Buttons & loaders</h1><p>Click a button to see its loading state.</p>\n<div class=\"row\">\n<button class=\"b1\" id=\"b1\">Save changes</button>\n<button class=\"b2\" id=\"b2\">Send invite</button>\n<button class=\"b3\" id=\"b3\">Download report</button>\n</div>\n<div class=\"dots\"><span></span><span></span><span></span></div>\n<div class=\"ring\"></div><p>Three-dot pulse and ring spinner, pure CSS.</p>\n<script>\n[['b1','Saved ✓'],['b2','Invite sent ✓'],['b3','Downloaded ✓']].forEach(function(pair){{\nvar btn=document.getElementById(pair[0]),orig=btn.innerHTML;\nbtn.addEventListener('click',function(){{\nbtn.innerHTML='<span class=\"spin\"></span>Working…';btn.disabled=true;\nsetTimeout(function(){{btn.innerHTML=pair[1];btn.disabled=false;\nsetTimeout(function(){{btn.innerHTML=orig;}},1600);}},1200);\n}});\n}});\n</script>\n</body></html>",
  "previewHeight": 520,
  "files": [
   {
    "name": "index.html",
    "lang": "html",
    "code": "<body>\n<h1>Buttons & loaders</h1><p>Click a button to see its loading state.</p>\n<div class=\"row\">\n<button class=\"b1\" id=\"b1\">Save changes</button>\n<button class=\"b2\" id=\"b2\">Send invite</button>\n<button class=\"b3\" id=\"b3\">Download report</button>\n</div>\n<div class=\"dots\"><span></span><span></span><span></span></div>\n<div class=\"ring\"></div><p>Three-dot pulse and ring spinner, pure CSS.</p>"
   },
   {
    "name": "style.css",
    "lang": "css",
    "code": "*{{box-sizing:border-box}}body{{margin:0;font-family:'Segoe UI',Arial,sans-serif;background:#0f172a;color:#e2e8f0;padding:44px 20px;text-align:center}}\nh1{{color:#fff}}p{{color:#94a3b8}}\n.row{{display:flex;gap:12px;justify-content:center;flex-wrap:wrap;margin:26px 0}}\nbutton{{font:inherit;font-weight:800;border-radius:999px;padding:14px 24px;cursor:pointer;border:0}}\n.b1{{background:#0284c7;color:#fff}}.b2{{background:#7c3aed;color:#fff}}.b3{{background:transparent;border:2px solid #38bdf8;color:#7dd3fc}}\n.spin{{width:20px;height:20px;border:3px solid rgba(255,255,255,.35);border-top-color:#fff;border-radius:50%;display:inline-block;vertical-align:-4px;margin-right:8px;animation:sp .7s linear infinite}}\n@keyframes sp{{to{{transform:rotate(360deg)}}}}\n.dots span{{display:inline-block;width:9px;height:9px;margin:0 3px;border-radius:50%;background:#f472b6;animation:b 1s infinite}}\n.dots span:nth-child(2){{animation-delay:.15s}}.dots span:nth-child(3){{animation-delay:.3s}}\n@keyframes b{{0%,100%{{transform:translateY(0);opacity:.5}}50%{{transform:translateY(-8px);opacity:1}}}}\n.ring{{width:56px;height:56px;margin:8px auto;border-radius:50%;border:5px solid #1e293b;border-top-color:#38bdf8;animation:sp 1s linear infinite}}"
   },
   {
    "name": "script.js",
    "lang": "js",
    "code": "[['b1','Saved ✓'],['b2','Invite sent ✓'],['b3','Downloaded ✓']].forEach(function(pair){{\nvar btn=document.getElementById(pair[0]),orig=btn.innerHTML;\nbtn.addEventListener('click',function(){{\nbtn.innerHTML='<span class=\"spin\"></span>Working…';btn.disabled=true;\nsetTimeout(function(){{btn.innerHTML=pair[1];btn.disabled=false;\nsetTimeout(function(){{btn.innerHTML=orig;}},1600);}},1200);\n}});\n}});"
   }
  ],
  "howto": "Click any button: it swaps to a spinner, then a success state. The dots/ring loaders are pure CSS you can drop anywhere.",
  "featured": true
 },
 {
  "id": "counter",
  "title": "Animated Counters",
  "category": "JavaScript Utilities",
  "desc": "Numbers count up with easing when the section appears. Replay button included.",
  "icon": "🔢",
  "difficulty": "Beginner",
  "tags": [
   "counter",
   "animation",
   "stats",
   "intersection"
  ],
  "stacks": [
   "html"
  ],
  "preview": "<!DOCTYPE html>\n<html lang=\"en\"><head><meta charset=\"UTF-8\"><meta name=\"viewport\" content=\"width=device-width, initial-scale=1.0\">\n<title>Animated Counter</title><style>\n*{{box-sizing:border-box}}body{{margin:0;font-family:'Segoe UI',Arial,sans-serif;background:linear-gradient(150deg,#111827,#0b1220);color:#e5e7eb;padding:56px 20px;text-align:center}}\nh1{{color:#fff}}p{{color:#9ca3af}}\n.grid{{display:flex;gap:16px;justify-content:center;flex-wrap:wrap;margin-top:36px}}\n.stat{{background:#1f2937;border:1px solid #374151;border-radius:16px;padding:26px 30px;min-width:170px}}\n.stat b{{display:block;font-size:2.2rem;color:#38bdf8;font-family:'Courier New',monospace}}\n.stat span{{color:#9ca3af;font-size:.8rem;letter-spacing:.12em}}\nbutton{{margin-top:30px;border:0;border-radius:999px;padding:13px 24px;font-weight:800;cursor:pointer;background:#0284c7;color:#fff}}\n</style></head><body>\n<h1>Animated counters</h1><p>Numbers count up smoothly when they enter the viewport.</p>\n<div class=\"grid\">\n<div class=\"stat\"><b data-count=\"12500\" data-suffix=\"+\">0</b><span>USERS</span></div>\n<div class=\"stat\"><b data-count=\"480\" data-suffix=\"+\">0</b><span>PROJECTS</span></div>\n<div class=\"stat\"><b data-count=\"99\" data-suffix=\"%\">0</b><span>HAPPY CLIENTS</span></div>\n</div>\n<button id=\"replay\" type=\"button\">↻ Replay animation</button>\n<script>\nfunction animate(el){{\nvar target=parseInt(el.getAttribute('data-count'),10),suffix=el.getAttribute('data-suffix')||'',start=null;\nfunction step(ts){{\nif(!start)start=ts;\nvar p=Math.min(1,(ts-start)/1600);\nvar eased=1-Math.pow(1-p,3);\nel.textContent=Math.floor(target*eased).toLocaleString('en-IN')+suffix;\nif(p<1)requestAnimationFrame(step);\n}}\nrequestAnimationFrame(step);\n}}\nfunction run(){{document.querySelectorAll('[data-count]').forEach(animate);}}\nrun();\ndocument.getElementById('replay').addEventListener('click',run);\n</script>\n</body></html>",
  "previewHeight": 520,
  "files": [
   {
    "name": "index.html",
    "lang": "html",
    "code": "<body>\n<h1>Animated counters</h1><p>Numbers count up smoothly when they enter the viewport.</p>\n<div class=\"grid\">\n<div class=\"stat\"><b data-count=\"12500\" data-suffix=\"+\">0</b><span>USERS</span></div>\n<div class=\"stat\"><b data-count=\"480\" data-suffix=\"+\">0</b><span>PROJECTS</span></div>\n<div class=\"stat\"><b data-count=\"99\" data-suffix=\"%\">0</b><span>HAPPY CLIENTS</span></div>\n</div>\n<button id=\"replay\" type=\"button\">↻ Replay animation</button>"
   },
   {
    "name": "style.css",
    "lang": "css",
    "code": "*{{box-sizing:border-box}}body{{margin:0;font-family:'Segoe UI',Arial,sans-serif;background:linear-gradient(150deg,#111827,#0b1220);color:#e5e7eb;padding:56px 20px;text-align:center}}\nh1{{color:#fff}}p{{color:#9ca3af}}\n.grid{{display:flex;gap:16px;justify-content:center;flex-wrap:wrap;margin-top:36px}}\n.stat{{background:#1f2937;border:1px solid #374151;border-radius:16px;padding:26px 30px;min-width:170px}}\n.stat b{{display:block;font-size:2.2rem;color:#38bdf8;font-family:'Courier New',monospace}}\n.stat span{{color:#9ca3af;font-size:.8rem;letter-spacing:.12em}}\nbutton{{margin-top:30px;border:0;border-radius:999px;padding:13px 24px;font-weight:800;cursor:pointer;background:#0284c7;color:#fff}}"
   },
   {
    "name": "script.js",
    "lang": "js",
    "code": "function animate(el){{\nvar target=parseInt(el.getAttribute('data-count'),10),suffix=el.getAttribute('data-suffix')||'',start=null;\nfunction step(ts){{\nif(!start)start=ts;\nvar p=Math.min(1,(ts-start)/1600);\nvar eased=1-Math.pow(1-p,3);\nel.textContent=Math.floor(target*eased).toLocaleString('en-IN')+suffix;\nif(p<1)requestAnimationFrame(step);\n}}\nrequestAnimationFrame(step);\n}}\nfunction run(){{document.querySelectorAll('[data-count]').forEach(animate);}}\nrun();\ndocument.getElementById('replay').addEventListener('click',run);"
   }
  ],
  "howto": "Set data-count and data-suffix on any element. Easing is cubic ease-out over 1.6s — tweak duration in script.js.",
  "featured": true
 },
 {
  "id": "live-search",
  "title": "Live Search Filter",
  "category": "JavaScript Utilities",
  "desc": "Instant filter-as-you-type over cards. No libraries, 30 lines of JS.",
  "icon": "🔍",
  "difficulty": "Beginner",
  "tags": [
   "search",
   "filter",
   "instant",
   "vanilla-js"
  ],
  "stacks": [
   "html"
  ],
  "preview": "<!DOCTYPE html>\n<html lang=\"en\"><head><meta charset=\"UTF-8\"><meta name=\"viewport\" content=\"width=device-width, initial-scale=1.0\">\n<title>Live Search Filter</title><style>\n*{{box-sizing:border-box}}body{{margin:0;font-family:'Segoe UI',Arial,sans-serif;background:#fff7ed;color:#431407;padding:40px 20px}}\n.wrap{{max-width:760px;margin:0 auto}}\nh1{{margin:0 0 6px}}p{{color:#78716c;margin:0 0 20px}}\ninput[type=search]{{width:100%;border:2px solid #fed7aa;border-radius:999px;padding:15px 20px;font-size:1rem;background:#fff}}\ninput:focus{{outline:2px solid #f97316;border-color:transparent}}\n.grid{{display:grid;grid-template-columns:repeat(auto-fill,minmax(210px,1fr));gap:14px;margin-top:22px}}\n.card{{background:#fff;border:1px solid #ffedd5;border-radius:16px;padding:18px;box-shadow:0 8px 24px rgba(154,52,18,.08)}}\n.card h3{{margin:0 0 4px}}.card p{{margin:0;font-size:.88rem}}\n.tag{{display:inline-block;margin-top:10px;background:#ffedd5;color:#9a3412;border-radius:999px;padding:4px 10px;font-size:.72rem;font-weight:800}}\n.none{{display:none;text-align:center;color:#a8a29e;padding:30px 0}}\n</style></head><body>\n<div class=\"wrap\">\n<h1>🍎 Fruit finder</h1><p>Type to filter instantly — no button, no reload.</p>\n<input type=\"search\" id=\"q\" placeholder=\"Search fruit or category…\" aria-label=\"Search fruit\">\n<div class=\"grid\" id=\"grid\"></div>\n<p class=\"none\" id=\"none\">No matches — try “ap”, “citrus” or “berry”.</p>\n</div>\n<script>\nvar items=[\n[\"Apple\",\"Fruit · crisp and sweet\",\"fruit\"],[\"Banana\",\"Fruit · tropical\",\"fruit\"],\n[\"Orange\",\"Citrus · juicy\",\"citrus\"],[\"Lemon\",\"Citrus · sour\",\"citrus\"],\n[\"Strawberry\",\"Berry · sweet\",\"berry\"],[\"Blueberry\",\"Berry · tiny & blue\",\"berry\"],\n[\"Mango\",\"Fruit · king of fruits\",\"fruit\"],[\"Pineapple\",\"Tropical · spiky outside\",\"tropical\"],\n[\"Grapes\",\"Fruit · grows in bunches\",\"fruit\"],[\"Peach\",\"Stone fruit · fuzzy\",\"fruit\"]\n];\nvar grid=document.getElementById('grid'),none=document.getElementById('none'),q=document.getElementById('q');\nfunction render(list){{\ngrid.innerHTML='';none.style.display=list.length?'none':'block';\nlist.forEach(function(it){{\nvar d=document.createElement('div');d.className='card';\nvar h=document.createElement('h3');h.textContent=it[0];\nvar p=document.createElement('p');p.textContent=it[1];\nvar t=document.createElement('span');t.className='tag';t.textContent=it[2];\nd.appendChild(h);d.appendChild(p);d.appendChild(t);grid.appendChild(d);\n}});\n}}\nrender(items);\nq.addEventListener('input',function(){{\nvar v=q.value.trim().toLowerCase();\nrender(items.filter(function(it){{\nreturn (it[0]+' '+it[1]+' '+it[2]).toLowerCase().indexOf(v)>=0;\n}}));\n}});\n</script>\n</body></html>",
  "previewHeight": 520,
  "files": [
   {
    "name": "index.html",
    "lang": "html",
    "code": "<body>\n<div class=\"wrap\">\n<h1>🍎 Fruit finder</h1><p>Type to filter instantly — no button, no reload.</p>\n<input type=\"search\" id=\"q\" placeholder=\"Search fruit or category…\" aria-label=\"Search fruit\">\n<div class=\"grid\" id=\"grid\"></div>\n<p class=\"none\" id=\"none\">No matches — try “ap”, “citrus” or “berry”.</p>\n</div>"
   },
   {
    "name": "style.css",
    "lang": "css",
    "code": "*{{box-sizing:border-box}}body{{margin:0;font-family:'Segoe UI',Arial,sans-serif;background:#fff7ed;color:#431407;padding:40px 20px}}\n.wrap{{max-width:760px;margin:0 auto}}\nh1{{margin:0 0 6px}}p{{color:#78716c;margin:0 0 20px}}\ninput[type=search]{{width:100%;border:2px solid #fed7aa;border-radius:999px;padding:15px 20px;font-size:1rem;background:#fff}}\ninput:focus{{outline:2px solid #f97316;border-color:transparent}}\n.grid{{display:grid;grid-template-columns:repeat(auto-fill,minmax(210px,1fr));gap:14px;margin-top:22px}}\n.card{{background:#fff;border:1px solid #ffedd5;border-radius:16px;padding:18px;box-shadow:0 8px 24px rgba(154,52,18,.08)}}\n.card h3{{margin:0 0 4px}}.card p{{margin:0;font-size:.88rem}}\n.tag{{display:inline-block;margin-top:10px;background:#ffedd5;color:#9a3412;border-radius:999px;padding:4px 10px;font-size:.72rem;font-weight:800}}\n.none{{display:none;text-align:center;color:#a8a29e;padding:30px 0}}"
   },
   {
    "name": "script.js",
    "lang": "js",
    "code": "var items=[\n[\"Apple\",\"Fruit · crisp and sweet\",\"fruit\"],[\"Banana\",\"Fruit · tropical\",\"fruit\"],\n[\"Orange\",\"Citrus · juicy\",\"citrus\"],[\"Lemon\",\"Citrus · sour\",\"citrus\"],\n[\"Strawberry\",\"Berry · sweet\",\"berry\"],[\"Blueberry\",\"Berry · tiny & blue\",\"berry\"],\n[\"Mango\",\"Fruit · king of fruits\",\"fruit\"],[\"Pineapple\",\"Tropical · spiky outside\",\"tropical\"],\n[\"Grapes\",\"Fruit · grows in bunches\",\"fruit\"],[\"Peach\",\"Stone fruit · fuzzy\",\"fruit\"]\n];\nvar grid=document.getElementById('grid'),none=document.getElementById('none'),q=document.getElementById('q');\nfunction render(list){{\ngrid.innerHTML='';none.style.display=list.length?'none':'block';\nlist.forEach(function(it){{\nvar d=document.createElement('div');d.className='card';\nvar h=document.createElement('h3');h.textContent=it[0];\nvar p=document.createElement('p');p.textContent=it[1];\nvar t=document.createElement('span');t.className='tag';t.textContent=it[2];\nd.appendChild(h);d.appendChild(p);d.appendChild(t);grid.appendChild(d);\n}});\n}}\nrender(items);\nq.addEventListener('input',function(){{\nvar v=q.value.trim().toLowerCase();\nrender(items.filter(function(it){{\nreturn (it[0]+' '+it[1]+' '+it[2]).toLowerCase().indexOf(v)>=0;\n}}));\n}});"
   }
  ],
  "howto": "Filters on every keystroke. For API-backed search, debounce the input (see the Debounce utility snippet) and fetch results.",
  "featured": true
 },
 {
  "id": "debounce",
  "title": "Debounce Utility",
  "category": "JavaScript Utilities",
  "desc": "Run a function only after typing pauses — essential for search boxes and resize handlers. Includes a live demo.",
  "icon": "⏱️",
  "difficulty": "Beginner",
  "tags": [
   "debounce",
   "performance",
   "search"
  ],
  "stacks": [
   "html"
  ],
  "preview": "<!DOCTYPE html><html><head><meta charset=\"utf-8\"><style>body{margin:0;font-family:'Segoe UI',Arial;background:#0f172a;color:#e2e8f0;padding:40px 24px}input{width:100%;max-width:420px;padding:14px 16px;border-radius:12px;border:1.5px solid #334155;background:#1e293b;color:#fff;font-size:1rem}input:focus{outline:2px solid #38bdf8}#log{color:#7dd3fc;margin-top:16px;font-family:monospace}</style></head><body><h2 style=\"color:#fff\">Type slowly…</h2><input id=\"searchInput\" placeholder=\"Start typing…\" autocomplete=\"off\"><p id=\"log\">Waiting for input…</p><script>\nfunction debounce(fn,wait){var t=null;return function(){var a=arguments,c=this;clearTimeout(t);t=setTimeout(function(){fn.apply(c,a)},wait);};}\nvar box=document.getElementById('searchInput'),log=document.getElementById('log');\nvar search=debounce(function(v){log.textContent=v?('Searching for \"'+v+'\"… (300ms after you stopped)'):'Cleared.';},300);\nbox.addEventListener('input',function(){search(box.value);});\n</script></body></html>",
  "previewHeight": 320,
  "files": [
   {
    "name": "debounce.js",
    "lang": "js",
    "code": "/* Debounce: run fn only after `wait` ms of quiet.\n   Perfect for search boxes, resize handlers and API calls. */\nfunction debounce(fn, wait) {\n  var timer = null;\n  return function () {\n    var args = arguments, ctx = this;\n    clearTimeout(timer);\n    timer = setTimeout(function () { fn.apply(ctx, args); }, wait);\n  };\n}\n\n// Demo: live search that \"queries\" 300ms after you stop typing\nvar box = document.getElementById('searchInput');\nvar log = document.getElementById('log');\nvar search = debounce(function (value) {\n  log.textContent = value ? 'Searching for \"' + value + '\"…' : 'Cleared.';\n}, 300);\nbox.addEventListener('input', function () { search(box.value); });"
   }
  ],
  "howto": "Copy debounce() into any project. Wrap expensive handlers (search, resize, scroll) so they run once typing pauses.",
  "featured": false
 },
 {
  "id": "express-api",
  "title": "Express API Starter (CRUD)",
  "category": "Backend Starters",
  "desc": "A complete REST API in one file: health check + items CRUD. Run it, then grow it.",
  "icon": "🛠️",
  "difficulty": "Intermediate",
  "tags": [
   "express",
   "rest-api",
   "nodejs",
   "crud"
  ],
  "stacks": [
   "node"
  ],
  "preview": null,
  "previewHeight": 0,
  "files": [
   {
    "name": "server.js",
    "lang": "js",
    "code": "// Minimal Express API starter — copy into server.js\nconst express = require('express');\nconst cors = require('cors');\nrequire('dotenv').config();\n\nconst app = express();\napp.use(cors());\napp.use(express.json());\n\napp.get('/health', (req, res) => res.json({ status: 'ok' }));\n\n// Example resource: items CRUD in memory (swap with MongoDB later)\nlet items = [\n  { id: 1, name: 'First item' },\n  { id: 2, name: 'Second item' },\n];\nlet nextId = 3;\n\napp.get('/api/items', (req, res) => res.json(items));\n\napp.post('/api/items', (req, res) => {\n  const name = String(req.body.name || '').trim();\n  if (!name) return res.status(400).json({ message: 'name is required' });\n  const item = { id: nextId++, name };\n  items.push(item);\n  res.status(201).json(item);\n});\n\napp.delete('/api/items/:id', (req, res) => {\n  const id = Number(req.params.id);\n  const before = items.length;\n  items = items.filter((i) => i.id !== id);\n  if (items.length === before) return res.status(404).json({ message: 'Not found' });\n  res.json({ message: 'Deleted', id });\n});\n\nconst PORT = process.env.PORT || 5000;\napp.listen(PORT, () => console.log('API running on port ' + PORT));"
   },
   {
    "name": ".env.example",
    "lang": "bash",
    "code": "PORT=5000\n"
   },
   {
    "name": "package.json (deps)",
    "lang": "json",
    "code": "{\n  \"dependencies\": {\n    \"express\": \"^4.19.2\",\n    \"cors\": \"^2.8.5\",\n    \"dotenv\": \"^16.4.5\"\n  }\n}"
   }
  ],
  "howto": "npm i express cors dotenv → copy server.js → node server.js. Endpoints: GET /health, GET/POST /api/items, DELETE /api/items/:id.",
  "featured": true
 },
 {
  "id": "jwt-auth",
  "title": "JWT Auth API (Register/Login)",
  "category": "Backend Starters",
  "desc": "Register, login and a protected /api/me route with bcrypt passwords and JSON Web Tokens.",
  "icon": "🔑",
  "difficulty": "Advanced",
  "tags": [
   "jwt",
   "auth",
   "bcrypt",
   "express"
  ],
  "stacks": [
   "node"
  ],
  "preview": null,
  "previewHeight": 0,
  "files": [
   {
    "name": "auth.js",
    "lang": "js",
    "code": "// JWT auth starter: register + login + protected route\n// npm i express jsonwebtoken bcrypt cors dotenv\nconst express = require('express');\nconst jwt = require('jsonwebtoken');\nconst bcrypt = require('bcrypt');\nrequire('dotenv').config();\n\nconst app = express();\napp.use(express.json());\nconst SECRET = process.env.JWT_SECRET || 'change-me-in-env';\n\n// Demo user store — replace with MongoDB/Mongoose in production.\nconst users = [];\n\napp.post('/api/register', async (req, res) => {\n  const { name, email, password } = req.body;\n  if (!name || !email || !password || password.length < 8)\n    return res.status(400).json({ message: 'name, email and 8+ char password required' });\n  if (users.some((u) => u.email === email))\n    return res.status(409).json({ message: 'Email already registered' });\n  const hash = await bcrypt.hash(password, 10);\n  users.push({ id: users.length + 1, name, email, password: hash });\n  res.status(201).json({ message: 'Registered. Now login.' });\n});\n\napp.post('/api/login', async (req, res) => {\n  const { email, password } = req.body;\n  const user = users.find((u) => u.email === email);\n  if (!user || !(await bcrypt.compare(password || '', user.password)))\n    return res.status(401).json({ message: 'Invalid email or password' });\n  const token = jwt.sign({ id: user.id, email: user.email }, SECRET, { expiresIn: '1d' });\n  res.json({ token });\n});\n\nfunction auth(req, res, next) {\n  const header = req.headers.authorization || '';\n  const token = header.startsWith('Bearer ') ? header.slice(7) : null;\n  if (!token) return res.status(401).json({ message: 'Login required' });\n  try { req.user = jwt.verify(token, SECRET); next(); }\n  catch { res.status(401).json({ message: 'Invalid or expired token' }); }\n}\n\napp.get('/api/me', auth, (req, res) => res.json({ user: req.user }));\napp.listen(process.env.PORT || 5000, () => console.log('auth API running'));"
   },
   {
    "name": ".env.example",
    "lang": "bash",
    "code": "PORT=5000\nJWT_SECRET=change-me-to-a-long-random-string\n"
   },
   {
    "name": "package.json (deps)",
    "lang": "json",
    "code": "{\n  \"dependencies\": {\n    \"express\": \"^4.19.2\",\n    \"jsonwebtoken\": \"^9.0.2\",\n    \"bcrypt\": \"^5.1.1\",\n    \"dotenv\": \"^16.4.5\"\n  }\n}"
   }
  ],
  "howto": "Set JWT_SECRET in .env (never commit a real one). POST /api/register, POST /api/login returns {token}, send it as Authorization: Bearer <token> to /api/me.",
  "featured": true
 },
 {
  "id": "mongo-crud",
  "title": "MongoDB CRUD with Mongoose",
  "category": "Backend Starters",
  "desc": "Full CRUD wired to MongoDB — schema, create/read/update/delete routes, validation and timestamps.",
  "icon": "🍃",
  "difficulty": "Intermediate",
  "tags": [
   "mongodb",
   "mongoose",
   "crud",
   "rest-api"
  ],
  "stacks": [
   "node"
  ],
  "preview": null,
  "previewHeight": 0,
  "files": [
   {
    "name": "server.js",
    "lang": "js",
    "code": "// MongoDB + Mongoose CRUD starter\n// npm i express mongoose cors dotenv\nconst express = require('express');\nconst mongoose = require('mongoose');\nconst cors = require('cors');\nrequire('dotenv').config();\n\nconst app = express();\napp.use(cors());\napp.use(express.json());\n\nmongoose.connect(process.env.MONGO_URI)\n  .then(() => console.log('MongoDB connected'))\n  .catch((e) => console.error('Mongo error:', e.message));\n\nconst itemSchema = new mongoose.Schema({\n  name: { type: String, required: true, trim: true },\n  price: { type: Number, default: 0 },\n}, { timestamps: true });\nconst Item = mongoose.model('Item', itemSchema);\n\n// CREATE\napp.post('/api/items', async (req, res) => {\n  try {\n    const item = await Item.create({ name: req.body.name, price: req.body.price || 0 });\n    res.status(201).json(item);\n  } catch (e) { res.status(400).json({ message: e.message }); }\n});\n\n// READ (list + one)\napp.get('/api/items', async (req, res) => res.json(await Item.find().sort({ createdAt: -1 })));\napp.get('/api/items/:id', async (req, res) => {\n  const item = await Item.findById(req.params.id);\n  if (!item) return res.status(404).json({ message: 'Not found' });\n  res.json(item);\n});\n\n// UPDATE\napp.put('/api/items/:id', async (req, res) => {\n  const item = await Item.findByIdAndUpdate(\n    req.params.id,\n    { name: req.body.name, price: req.body.price },\n    { new: true, runValidators: true }\n  );\n  if (!item) return res.status(404).json({ message: 'Not found' });\n  res.json(item);\n});\n\n// DELETE\napp.delete('/api/items/:id', async (req, res) => {\n  const item = await Item.findByIdAndDelete(req.params.id);\n  if (!item) return res.status(404).json({ message: 'Not found' });\n  res.json({ message: 'Deleted', id: item._id });\n});\n\napp.listen(process.env.PORT || 5000, () => console.log('API running'));"
   },
   {
    "name": ".env.example",
    "lang": "bash",
    "code": "PORT=5000\nMONGO_URI=mongodb+srv://<user>:<pass>@<cluster>.mongodb.net/<db>\n"
   },
   {
    "name": "package.json (deps)",
    "lang": "json",
    "code": "{\n  \"dependencies\": {\n    \"express\": \"^4.19.2\",\n    \"mongoose\": \"^8.5.1\",\n    \"cors\": \"^2.8.5\",\n    \"dotenv\": \"^16.4.5\"\n  }\n}"
   }
  ],
  "howto": "Create a free Atlas cluster, put its URI in .env as MONGO_URI, then run the server. Routes: POST/GET /api/items, GET/PUT/DELETE /api/items/:id.",
  "featured": false
 },
 {
  "id": "tailwind-login",
  "title": "Tailwind Login Page",
  "category": "Login & Auth",
  "desc": "The classic dark login, rebuilt with Tailwind utility classes via CDN. Zero custom CSS.",
  "icon": "🌊",
  "difficulty": "Beginner",
  "tags": [
   "tailwind",
   "login",
   "dark"
  ],
  "stacks": [
   "tailwind"
  ],
  "preview": "<!DOCTYPE html><html><head><meta charset=\"utf-8\"><meta name=\"viewport\" content=\"width=device-width, initial-scale=1\"><script src=\"https://cdn.tailwindcss.com\"></script></head><body>\n<div class=\"min-h-screen flex items-center justify-center bg-slate-950 px-4\">\n  <form id=\"loginForm\" class=\"w-full max-w-sm rounded-3xl bg-slate-900 border border-slate-800 p-8 shadow-2xl\">\n    <h1 class=\"text-2xl font-extrabold text-white\">Welcome back</h1>\n    <p class=\"text-slate-400 text-sm mt-1 mb-6\">Sign in to your account</p>\n    <label class=\"block text-xs font-bold tracking-wider text-slate-300 mb-1\">EMAIL</label>\n    <input id=\"email\" type=\"email\" placeholder=\"you@example.com\" class=\"w-full rounded-xl bg-slate-950 border border-slate-700 px-4 py-3 text-white focus:outline-none focus:ring-2 focus:ring-amber-400\">\n    <label class=\"block text-xs font-bold tracking-wider text-slate-300 mt-4 mb-1\">PASSWORD</label>\n    <input id=\"password\" type=\"password\" placeholder=\"••••••••\" class=\"w-full rounded-xl bg-slate-950 border border-slate-700 px-4 py-3 text-white focus:outline-none focus:ring-2 focus:ring-amber-400\">\n    <p id=\"err\" class=\"hidden mt-3 rounded-lg bg-red-950 text-red-300 px-3 py-2 text-sm\"></p>\n    <button class=\"mt-6 w-full rounded-full bg-amber-400 py-3 font-extrabold text-slate-950 hover:bg-amber-300\">Sign in →</button>\n    <p class=\"mt-5 text-center text-sm text-slate-400\">New here? <a href=\"#\" class=\"text-amber-400 font-bold\">Create account</a></p>\n  </form>\n</div>\n<script>\ndocument.getElementById('loginForm').addEventListener('submit', function (e) {\n  e.preventDefault();\n  var err = document.getElementById('err');\n  var email = document.getElementById('email').value.trim();\n  if (!/^[^\\s@]+@[^\\s@]+\\.[^\\s@]+$/.test(email)) { err.textContent = 'Please enter a valid email.'; err.classList.remove('hidden'); return; }\n  err.classList.add('hidden'); this.querySelector('button').textContent = 'Signed in ✓ (demo)';\n});\n</script></body></html>",
  "previewHeight": 540,
  "files": [
   {
    "name": "tailwind-login.html",
    "lang": "html",
    "code": "<!-- Tailwind via CDN, then this markup anywhere in your page -->\n<script src=\"https://cdn.tailwindcss.com\"></script>\n<div class=\"min-h-screen flex items-center justify-center bg-slate-950 px-4\">\n  <form id=\"loginForm\" class=\"w-full max-w-sm rounded-3xl bg-slate-900 border border-slate-800 p-8 shadow-2xl\">\n    <h1 class=\"text-2xl font-extrabold text-white\">Welcome back</h1>\n    <p class=\"text-slate-400 text-sm mt-1 mb-6\">Sign in to your account</p>\n    <label class=\"block text-xs font-bold tracking-wider text-slate-300 mb-1\">EMAIL</label>\n    <input id=\"email\" type=\"email\" placeholder=\"you@example.com\"\n      class=\"w-full rounded-xl bg-slate-950 border border-slate-700 px-4 py-3 text-white focus:outline-none focus:ring-2 focus:ring-amber-400\">\n    <label class=\"block text-xs font-bold tracking-wider text-slate-300 mt-4 mb-1\">PASSWORD</label>\n    <input id=\"password\" type=\"password\" placeholder=\"••••••••\"\n      class=\"w-full rounded-xl bg-slate-950 border border-slate-700 px-4 py-3 text-white focus:outline-none focus:ring-2 focus:ring-amber-400\">\n    <p id=\"err\" class=\"hidden mt-3 rounded-lg bg-red-950 text-red-300 px-3 py-2 text-sm\"></p>\n    <button class=\"mt-6 w-full rounded-full bg-amber-400 py-3 font-extrabold text-slate-950 hover:bg-amber-300\">Sign in →</button>\n    <p class=\"mt-5 text-center text-sm text-slate-400\">New here? <a href=\"#\" class=\"text-amber-400 font-bold\">Create account</a></p>\n  </form>\n</div>\n<script>\ndocument.getElementById('loginForm').addEventListener('submit', function (e) {\n  e.preventDefault();\n  var err = document.getElementById('err');\n  var email = document.getElementById('email').value.trim();\n  if (!/^[^\\s@]+@[^\\s@]+\\.[^\\s@]+$/.test(email)) {\n    err.textContent = 'Please enter a valid email.'; err.classList.remove('hidden'); return;\n  }\n  err.classList.add('hidden');\n  this.querySelector('button').textContent = 'Signed in ✓ (demo)';\n});\n</script>"
   }
  ],
  "howto": "Needs the Tailwind CDN script (included). For production, install Tailwind properly instead of the CDN play script.",
  "featured": true
 },
 {
  "id": "react-login",
  "title": "React Login Component",
  "category": "Login & Auth",
  "desc": "A drop-in React login component with validation state — for Vite, CRA or Next.js pages.",
  "icon": "⚛️",
  "difficulty": "Intermediate",
  "tags": [
   "react",
   "login",
   "component",
   "forms"
  ],
  "stacks": [
   "react"
  ],
  "preview": null,
  "previewHeight": 0,
  "files": [
   {
    "name": "LoginPage.jsx",
    "lang": "jsx",
    "code": "// React login component (works in any React app — Vite/CRA/Next).\n// No extra dependencies. Styling is inline via a <style> tag you can\n// move into your CSS file.\nimport { useState } from 'react';\n\nexport default function LoginPage() {\n  const [email, setEmail] = useState('');\n  const [password, setPassword] = useState('');\n  const [error, setError] = useState('');\n  const [done, setDone] = useState(false);\n\n  function onSubmit(e) {\n    e.preventDefault();\n    if (!/^[^\\s@]+@[^\\s@]+\\.[^\\s@]+$/.test(email)) {\n      setError('Please enter a valid email address.'); return;\n    }\n    if (password.length < 8) {\n      setError('Password must be at least 8 characters.'); return;\n    }\n    setError('');\n    setDone(true);\n    // TODO: call your API here, e.g.\n    // fetch('/api/auth/login', { method: 'POST', headers: {'Content-Type':'application/json'},\n    //   body: JSON.stringify({ email, password }) })\n  }\n\n  return (\n    <div style={{ minHeight: '100vh', display: 'grid', placeItems: 'center', background: '#0b0812', fontFamily: 'Segoe UI, Arial, sans-serif', padding: 20 }}>\n      <form onSubmit={onSubmit} style={{ width: '100%', maxWidth: 400, background: '#151022', border: '1px solid #2c2145', borderRadius: 18, padding: 32 }}>\n        <h1 style={{ color: '#fff', margin: '0 0 6px' }}>Welcome back</h1>\n        <p style={{ color: '#a79fc0', margin: '0 0 20px' }}>Sign in to continue.</p>\n        {error && <div style={{ background: '#7f1d1d', color: '#fecaca', borderRadius: 10, padding: '10px 12px', marginBottom: 12 }}>{error}</div>}\n        <label style={{ display: 'block', color: '#d6c9f5', fontSize: '.8rem', fontWeight: 700, margin: '12px 0 6px' }}>EMAIL</label>\n        <input type=\"email\" value={email} onChange={(e) => setEmail(e.target.value)} placeholder=\"you@example.com\"\n          style={{ width: '100%', boxSizing: 'border-box', background: '#0a0714', border: '1px solid #2c2145', borderRadius: 11, padding: '13px 14px', color: '#fff' }} />\n        <label style={{ display: 'block', color: '#d6c9f5', fontSize: '.8rem', fontWeight: 700, margin: '14px 0 6px' }}>PASSWORD</label>\n        <input type=\"password\" value={password} onChange={(e) => setPassword(e.target.value)} placeholder=\"••••••••\"\n          style={{ width: '100%', boxSizing: 'border-box', background: '#0a0714', border: '1px solid #2c2145', borderRadius: 11, padding: '13px 14px', color: '#fff' }} />\n        <button type=\"submit\" style={{ width: '100%', marginTop: 20, border: 0, borderRadius: 999, padding: 14, fontWeight: 800, cursor: 'pointer', background: 'linear-gradient(120deg,#f5b942,#ff8a3d)', color: '#1a1206' }}>\n          {done ? 'Signed in ✓ (demo)' : 'Sign in →'}\n        </button>\n      </form>\n    </div>\n  );\n}"
   }
  ],
  "howto": "Copy LoginPage.jsx into your React app and render <LoginPage />. Replace the TODO comment with your fetch() call to your auth API.",
  "featured": false
 },
 {
  "id": "otp-verification",
  "title": "OTP Verification Flow",
  "category": "Login & Auth",
  "desc": "Auto-advancing OTP boxes with paste support, countdown and success/error states.",
  "icon": "📲",
  "difficulty": "Intermediate",
  "tags": [
   "otp",
   "verification",
   "auth",
   "input"
  ],
  "stacks": [
   "html"
  ],
  "preview": "<!DOCTYPE html>\n<html lang=\"en\"><head><meta charset=\"UTF-8\"><meta name=\"viewport\" content=\"width=device-width, initial-scale=1.0\">\n<title>OTP Verification</title><style>\n*{box-sizing:border-box}body{margin:0;min-height:100vh;display:grid;place-items:center;background:linear-gradient(135deg,#ecfeff,#f5f3ff);font-family:Inter,system-ui,sans-serif;padding:20px;color:#172554}\n.card{width:min(430px,100%);background:white;border:1px solid #dbeafe;border-radius:28px;padding:34px;box-shadow:0 24px 70px rgba(37,99,235,.15)}\n.badge{display:inline-block;background:#dbeafe;color:#1d4ed8;font-weight:800;padding:7px 12px;border-radius:999px;font-size:.78rem}\nh1{margin:16px 0 8px;font-size:1.8rem}p{color:#64748b;line-height:1.6}.otp{display:flex;gap:10px;justify-content:center;margin:24px 0}\n.otp input{width:52px;height:62px;text-align:center;font-size:1.5rem;font-weight:800;border:2px solid #bfdbfe;border-radius:16px;color:#1e3a8a}.otp input:focus{outline:none;border-color:#2563eb;box-shadow:0 0 0 4px #dbeafe}\nbutton{width:100%;padding:15px;border:0;border-radius:999px;background:linear-gradient(90deg,#0284c7,#7c3aed);color:white;font-weight:800;cursor:pointer}\n.msg{min-height:24px;text-align:center;font-weight:700;margin-top:14px}.ok{color:#059669}.bad{color:#dc2626}.hint{text-align:center;color:#94a3b8;font-size:.85rem}\n</style></head><body><form class=\"card\" id=\"f\"><span class=\"badge\">🔐 Demo code: 1234</span><h1>Check your inbox</h1><p>We sent a 4-digit verification code to <b>you@example.com</b>. Enter it below — anything except 1234 fails, just like a real flow.</p><div class=\"otp\"><input maxlength=\"1\" inputmode=\"numeric\"><input maxlength=\"1\" inputmode=\"numeric\"><input maxlength=\"1\" inputmode=\"numeric\"><input maxlength=\"1\" inputmode=\"numeric\"></div><button type=\"submit\">Verify code</button><p class=\"msg\" id=\"msg\"></p><p class=\"hint\" id=\"timer\">Resend available in 10s</p></form><script>\nvar boxes=Array.from(document.querySelectorAll('.otp input'));\nboxes.forEach(function(input,i){\n input.addEventListener('input',function(){ input.value=input.value.replace(/[^0-9]/g,''); if(input.value&&i<3)boxes[i+1].focus(); });\n input.addEventListener('keydown',function(e){ if(e.key==='Backspace'&&!input.value&&i>0)boxes[i-1].focus(); });\n input.addEventListener('paste',function(e){ e.preventDefault(); var t=(e.clipboardData||window.clipboardData).getData('text').replace(/[^0-9]/g,'').slice(0,4); boxes.forEach(function(b,j){b.value=t[j]||'';}); if(t.length===4)boxes[3].focus(); });\n});\nvar left=10,timer=document.getElementById('timer');\nvar countdown=setInterval(function(){ left--; timer.textContent=left>0?('Resend available in '+left+'s'):'Didn’t receive it? Request a new code.'; if(left<=0)clearInterval(countdown); },1000);\ndocument.getElementById('f').addEventListener('submit',function(e){e.preventDefault();var code=boxes.map(function(b){return b.value}).join('');var msg=document.getElementById('msg');msg.className='msg '+(code==='1234'?'ok':'bad');msg.textContent=code==='1234'?'✓ Verified — welcome aboard!':'✕ Incorrect code. Try 1234 for this demo.';});\n</script></body></html>",
  "previewHeight": 600,
  "files": [
   {
    "name": "index.html",
    "lang": "html",
    "code": "<body><form class=\"card\" id=\"f\"><span class=\"badge\">🔐 Demo code: 1234</span><h1>Check your inbox</h1><p>We sent a 4-digit verification code to <b>you@example.com</b>. Enter it below — anything except 1234 fails, just like a real flow.</p><div class=\"otp\"><input maxlength=\"1\" inputmode=\"numeric\"><input maxlength=\"1\" inputmode=\"numeric\"><input maxlength=\"1\" inputmode=\"numeric\"><input maxlength=\"1\" inputmode=\"numeric\"></div><button type=\"submit\">Verify code</button><p class=\"msg\" id=\"msg\"></p><p class=\"hint\" id=\"timer\">Resend available in 10s</p></form>"
   },
   {
    "name": "style.css",
    "lang": "css",
    "code": "*{box-sizing:border-box}body{margin:0;min-height:100vh;display:grid;place-items:center;background:linear-gradient(135deg,#ecfeff,#f5f3ff);font-family:Inter,system-ui,sans-serif;padding:20px;color:#172554}\n.card{width:min(430px,100%);background:white;border:1px solid #dbeafe;border-radius:28px;padding:34px;box-shadow:0 24px 70px rgba(37,99,235,.15)}\n.badge{display:inline-block;background:#dbeafe;color:#1d4ed8;font-weight:800;padding:7px 12px;border-radius:999px;font-size:.78rem}\nh1{margin:16px 0 8px;font-size:1.8rem}p{color:#64748b;line-height:1.6}.otp{display:flex;gap:10px;justify-content:center;margin:24px 0}\n.otp input{width:52px;height:62px;text-align:center;font-size:1.5rem;font-weight:800;border:2px solid #bfdbfe;border-radius:16px;color:#1e3a8a}.otp input:focus{outline:none;border-color:#2563eb;box-shadow:0 0 0 4px #dbeafe}\nbutton{width:100%;padding:15px;border:0;border-radius:999px;background:linear-gradient(90deg,#0284c7,#7c3aed);color:white;font-weight:800;cursor:pointer}\n.msg{min-height:24px;text-align:center;font-weight:700;margin-top:14px}.ok{color:#059669}.bad{color:#dc2626}.hint{text-align:center;color:#94a3b8;font-size:.85rem}"
   },
   {
    "name": "script.js",
    "lang": "js",
    "code": "var boxes=Array.from(document.querySelectorAll('.otp input'));\nboxes.forEach(function(input,i){\n input.addEventListener('input',function(){ input.value=input.value.replace(/[^0-9]/g,''); if(input.value&&i<3)boxes[i+1].focus(); });\n input.addEventListener('keydown',function(e){ if(e.key==='Backspace'&&!input.value&&i>0)boxes[i-1].focus(); });\n input.addEventListener('paste',function(e){ e.preventDefault(); var t=(e.clipboardData||window.clipboardData).getData('text').replace(/[^0-9]/g,'').slice(0,4); boxes.forEach(function(b,j){b.value=t[j]||'';}); if(t.length===4)boxes[3].focus(); });\n});\nvar left=10,timer=document.getElementById('timer');\nvar countdown=setInterval(function(){ left--; timer.textContent=left>0?('Resend available in '+left+'s'):'Didn’t receive it? Request a new code.'; if(left<=0)clearInterval(countdown); },1000);\ndocument.getElementById('f').addEventListener('submit',function(e){e.preventDefault();var code=boxes.map(function(b){return b.value}).join('');var msg=document.getElementById('msg');msg.className='msg '+(code==='1234'?'ok':'bad');msg.textContent=code==='1234'?'✓ Verified — welcome aboard!':'✕ Incorrect code. Try 1234 for this demo.';});"
   }
  ],
  "howto": "Try code 1234. Replace the fixed demo check with your API response and add a real resend endpoint.",
  "featured": true
 },
 {
  "id": "signup-strength",
  "title": "Signup + Password Strength",
  "category": "Login & Auth",
  "desc": "Live password meter and checklist as the user types — because weak signup forms lose users.",
  "icon": "🛡️",
  "difficulty": "Beginner",
  "tags": [
   "signup",
   "password",
   "validation",
   "meter"
  ],
  "stacks": [
   "html"
  ],
  "preview": "<!DOCTYPE html>\n<html lang=\"en\"><head><meta charset=\"UTF-8\"><meta name=\"viewport\" content=\"width=device-width, initial-scale=1.0\">\n<title>Create Account</title><style>\n*{box-sizing:border-box}body{margin:0;min-height:100vh;display:grid;place-items:center;background:linear-gradient(135deg,#fff7ed,#fdf2f8);font-family:Inter,system-ui,sans-serif;padding:20px;color:#431407}\n.card{width:min(460px,100%);background:rgba(255,255,255,.9);border:1px solid #fed7aa;border-radius:28px;padding:34px;box-shadow:0 24px 70px rgba(154,52,18,.15)}\nh1{margin:0 0 6px}p{color:#78716c;margin:0 0 20px;line-height:1.55}label{display:block;font-size:.78rem;font-weight:800;letter-spacing:.07em;margin:15px 0 7px}\ninput{width:100%;padding:14px 15px;border:1.5px solid #fed7aa;border-radius:14px;font-size:1rem;background:white}input:focus{outline:3px solid #ffedd5;border-color:#f97316}\n.meter{height:10px;background:#ffedd5;border-radius:99px;overflow:hidden;margin:10px 0 6px}.bar{height:100%;width:0;background:#ef4444;transition:.3s}\n.rules{margin:12px 0 0;padding:0;list-style:none;color:#78716c;font-size:.9rem}.rules li:before{content:'○ '}.rules li.ok{color:#059669;font-weight:700}.rules li.ok:before{content:'✓ '}\nbutton{width:100%;margin-top:22px;padding:15px;border:0;border-radius:999px;background:linear-gradient(90deg,#f97316,#db2777);color:white;font-weight:900;cursor:pointer}\n</style></head><body><form class=\"card\" id=\"f\"><h1>Create your account</h1><p>Start free. We’ll help you choose a password you can actually remember.</p><label>EMAIL</label><input id=\"email\" type=\"email\" placeholder=\"you@example.com\"><label>PASSWORD</label><input id=\"password\" type=\"password\" placeholder=\"Create a strong password\"><div class=\"meter\"><div class=\"bar\" id=\"bar\"></div></div><div id=\"label\">Start typing…</div><ul class=\"rules\"><li id=\"r-length\">At least 10 characters</li><li id=\"r-case\">Uppercase and lowercase</li><li id=\"r-digit\">One number</li><li id=\"r-symbol\">One symbol</li></ul><button>Create account</button></form><script>\nvar pw=document.getElementById('password'),bar=document.getElementById('bar'),label=document.getElementById('label');\nfunction paint(){\n var v=pw.value; var checks=[v.length>=10,/[a-z]/.test(v)&&/[A-Z]/.test(v),/[0-9]/.test(v),/[^A-Za-z0-9]/.test(v)];\n ['r-length','r-case','r-digit','r-symbol'].forEach(function(id,i){document.getElementById(id).className=checks[i]?'ok':'';});\n var score=checks.filter(Boolean).length, labels=['Too weak','Weak','Fair','Strong','Excellent'], colors=['#ef4444','#f97316','#eab308','#22c55e','#16a34a'];\n bar.style.width=(score*25)+'%'; bar.style.background=colors[score]; label.textContent=v?labels[score]+' password':'Start typing…';\n}\npw.addEventListener('input',paint);\n</script></body></html>",
  "previewHeight": 640,
  "files": [
   {
    "name": "index.html",
    "lang": "html",
    "code": "<body><form class=\"card\" id=\"f\"><h1>Create your account</h1><p>Start free. We’ll help you choose a password you can actually remember.</p><label>EMAIL</label><input id=\"email\" type=\"email\" placeholder=\"you@example.com\"><label>PASSWORD</label><input id=\"password\" type=\"password\" placeholder=\"Create a strong password\"><div class=\"meter\"><div class=\"bar\" id=\"bar\"></div></div><div id=\"label\">Start typing…</div><ul class=\"rules\"><li id=\"r-length\">At least 10 characters</li><li id=\"r-case\">Uppercase and lowercase</li><li id=\"r-digit\">One number</li><li id=\"r-symbol\">One symbol</li></ul><button>Create account</button></form>"
   },
   {
    "name": "style.css",
    "lang": "css",
    "code": "*{box-sizing:border-box}body{margin:0;min-height:100vh;display:grid;place-items:center;background:linear-gradient(135deg,#fff7ed,#fdf2f8);font-family:Inter,system-ui,sans-serif;padding:20px;color:#431407}\n.card{width:min(460px,100%);background:rgba(255,255,255,.9);border:1px solid #fed7aa;border-radius:28px;padding:34px;box-shadow:0 24px 70px rgba(154,52,18,.15)}\nh1{margin:0 0 6px}p{color:#78716c;margin:0 0 20px;line-height:1.55}label{display:block;font-size:.78rem;font-weight:800;letter-spacing:.07em;margin:15px 0 7px}\ninput{width:100%;padding:14px 15px;border:1.5px solid #fed7aa;border-radius:14px;font-size:1rem;background:white}input:focus{outline:3px solid #ffedd5;border-color:#f97316}\n.meter{height:10px;background:#ffedd5;border-radius:99px;overflow:hidden;margin:10px 0 6px}.bar{height:100%;width:0;background:#ef4444;transition:.3s}\n.rules{margin:12px 0 0;padding:0;list-style:none;color:#78716c;font-size:.9rem}.rules li:before{content:'○ '}.rules li.ok{color:#059669;font-weight:700}.rules li.ok:before{content:'✓ '}\nbutton{width:100%;margin-top:22px;padding:15px;border:0;border-radius:999px;background:linear-gradient(90deg,#f97316,#db2777);color:white;font-weight:900;cursor:pointer}"
   },
   {
    "name": "script.js",
    "lang": "js",
    "code": "var pw=document.getElementById('password'),bar=document.getElementById('bar'),label=document.getElementById('label');\nfunction paint(){\n var v=pw.value; var checks=[v.length>=10,/[a-z]/.test(v)&&/[A-Z]/.test(v),/[0-9]/.test(v),/[^A-Za-z0-9]/.test(v)];\n ['r-length','r-case','r-digit','r-symbol'].forEach(function(id,i){document.getElementById(id).className=checks[i]?'ok':'';});\n var score=checks.filter(Boolean).length, labels=['Too weak','Weak','Fair','Strong','Excellent'], colors=['#ef4444','#f97316','#eab308','#22c55e','#16a34a'];\n bar.style.width=(score*25)+'%'; bar.style.background=colors[score]; label.textContent=v?labels[score]+' password':'Start typing…';\n}\npw.addEventListener('input',paint);"
   }
  ],
  "howto": "Connect submit to /api/auth/register. The scoring logic is intentionally transparent — adjust rules inside paint().",
  "featured": true
 },
 {
  "id": "shop-grid-cart",
  "title": "Shop Grid + Cart Counter",
  "category": "Commerce UI",
  "desc": "Filterable product grid with a working cart counter and add-to-cart micro-feedback.",
  "icon": "🛍️",
  "difficulty": "Intermediate",
  "tags": [
   "ecommerce",
   "products",
   "cart",
   "filter"
  ],
  "stacks": [
   "html"
  ],
  "preview": "<!DOCTYPE html>\n<html lang=\"en\"><head><meta charset=\"UTF-8\"><meta name=\"viewport\" content=\"width=device-width, initial-scale=1.0\">\n<title>Mini Shop</title><style>\n*{box-sizing:border-box}body{margin:0;font-family:Inter,system-ui,sans-serif;background:#f8fafc;color:#0f172a;padding:26px}\nheader{display:flex;justify-content:space-between;align-items:center;max-width:980px;margin:auto}h1{margin:0}.cart{background:#111827;color:white;padding:10px 16px;border-radius:999px;font-weight:800}\n.filters{display:flex;gap:8px;justify-content:center;margin:22px 0;flex-wrap:wrap}.filters button{border:1px solid #cbd5e1;background:white;border-radius:999px;padding:9px 15px;font-weight:800;cursor:pointer}.filters button.active{background:#0f172a;color:white}\n.grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(205px,1fr));gap:16px;max-width:980px;margin:auto}\n.card{background:white;border:1px solid #e2e8f0;border-radius:22px;padding:18px;box-shadow:0 10px 30px rgba(15,23,42,.06)}.emoji{font-size:3rem;text-align:center;background:#f1f5f9;border-radius:16px;padding:22px}.card h3{margin:14px 0 4px}.card p{color:#64748b;margin:0 0 12px}.row{display:flex;justify-content:space-between;align-items:center}.price{font-weight:900}.add{border:0;background:#f97316;color:white;border-radius:999px;padding:10px 14px;font-weight:800;cursor:pointer}\n</style></head><body><header><h1>Mini Shop</h1><div class=\"cart\">🛒 Cart · <span id=\"count\">0</span></div></header><div class=\"filters\" id=\"filters\"></div><main class=\"grid\" id=\"grid\"></main><script>\nvar products=[['Bluetooth Headphones','🎧',2999,'audio'],['Smart Watch','⌚',4999,'wearables'],['Mechanical Keyboard','⌨️',3499,'computing'],['Desk Lamp','💡',1299,'home'],['Wireless Mouse','🖱️',999,'computing'],['Speaker','🔊',2499,'audio'],['Fitness Band','🏃',1999,'wearables'],['Coffee Mug','☕',499,'home']];\nvar cart=0,active='all';\nvar filters=document.getElementById('filters'),grid=document.getElementById('grid');\n['all','audio','computing','wearables','home'].forEach(function(cat){var b=document.createElement('button');b.textContent=cat;b.className=cat===active?'active':'';b.onclick=function(){active=cat;filters.querySelectorAll('button').forEach(function(x){x.classList.toggle('active',x.textContent===cat)});render();};filters.appendChild(b);});\nfunction render(){grid.innerHTML='';products.filter(function(p){return active==='all'||p[3]===active}).forEach(function(p){var d=document.createElement('article');d.className='card';d.innerHTML='<div class=\"emoji\">'+p[1]+'</div><h3>'+p[0]+'</h3><p>'+p[3]+'</p><div class=\"row\"><span class=\"price\">₹'+p[2].toLocaleString('en-IN')+'</span><button class=\"add\">Add +</button></div>';d.querySelector('.add').onclick=function(){cart++;document.getElementById('count').textContent=cart;this.textContent='Added ✓';setTimeout(()=>this.textContent='Add +',1100)};grid.appendChild(d);});}\nrender();\n</script></body></html>",
  "previewHeight": 680,
  "files": [
   {
    "name": "index.html",
    "lang": "html",
    "code": "<body><header><h1>Mini Shop</h1><div class=\"cart\">🛒 Cart · <span id=\"count\">0</span></div></header><div class=\"filters\" id=\"filters\"></div><main class=\"grid\" id=\"grid\"></main>"
   },
   {
    "name": "style.css",
    "lang": "css",
    "code": "*{box-sizing:border-box}body{margin:0;font-family:Inter,system-ui,sans-serif;background:#f8fafc;color:#0f172a;padding:26px}\nheader{display:flex;justify-content:space-between;align-items:center;max-width:980px;margin:auto}h1{margin:0}.cart{background:#111827;color:white;padding:10px 16px;border-radius:999px;font-weight:800}\n.filters{display:flex;gap:8px;justify-content:center;margin:22px 0;flex-wrap:wrap}.filters button{border:1px solid #cbd5e1;background:white;border-radius:999px;padding:9px 15px;font-weight:800;cursor:pointer}.filters button.active{background:#0f172a;color:white}\n.grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(205px,1fr));gap:16px;max-width:980px;margin:auto}\n.card{background:white;border:1px solid #e2e8f0;border-radius:22px;padding:18px;box-shadow:0 10px 30px rgba(15,23,42,.06)}.emoji{font-size:3rem;text-align:center;background:#f1f5f9;border-radius:16px;padding:22px}.card h3{margin:14px 0 4px}.card p{color:#64748b;margin:0 0 12px}.row{display:flex;justify-content:space-between;align-items:center}.price{font-weight:900}.add{border:0;background:#f97316;color:white;border-radius:999px;padding:10px 14px;font-weight:800;cursor:pointer}"
   },
   {
    "name": "script.js",
    "lang": "js",
    "code": "var products=[['Bluetooth Headphones','🎧',2999,'audio'],['Smart Watch','⌚',4999,'wearables'],['Mechanical Keyboard','⌨️',3499,'computing'],['Desk Lamp','💡',1299,'home'],['Wireless Mouse','🖱️',999,'computing'],['Speaker','🔊',2499,'audio'],['Fitness Band','🏃',1999,'wearables'],['Coffee Mug','☕',499,'home']];\nvar cart=0,active='all';\nvar filters=document.getElementById('filters'),grid=document.getElementById('grid');\n['all','audio','computing','wearables','home'].forEach(function(cat){var b=document.createElement('button');b.textContent=cat;b.className=cat===active?'active':'';b.onclick=function(){active=cat;filters.querySelectorAll('button').forEach(function(x){x.classList.toggle('active',x.textContent===cat)});render();};filters.appendChild(b);});\nfunction render(){grid.innerHTML='';products.filter(function(p){return active==='all'||p[3]===active}).forEach(function(p){var d=document.createElement('article');d.className='card';d.innerHTML='<div class=\"emoji\">'+p[1]+'</div><h3>'+p[0]+'</h3><p>'+p[3]+'</p><div class=\"row\"><span class=\"price\">₹'+p[2].toLocaleString('en-IN')+'</span><button class=\"add\">Add +</button></div>';d.querySelector('.add').onclick=function(){cart++;document.getElementById('count').textContent=cart;this.textContent='Added ✓';setTimeout(()=>this.textContent='Add +',1100)};grid.appendChild(d);});}\nrender();"
   }
  ],
  "howto": "Products live in the products array — swap it for your API response and persist cart in localStorage.",
  "featured": true
 },
 {
  "id": "analytics-chart",
  "title": "Analytics Dashboard + Chart",
  "category": "Dashboards & Layouts",
  "desc": "Switchable week/month views with animated bars, hover values and computed summary stats.",
  "icon": "📈",
  "difficulty": "Intermediate",
  "tags": [
   "dashboard",
   "chart",
   "analytics",
   "svg"
  ],
  "stacks": [
   "html"
  ],
  "preview": "<!DOCTYPE html>\n<html lang=\"en\"><head><meta charset=\"UTF-8\"><meta name=\"viewport\" content=\"width=device-width, initial-scale=1.0\">\n<title>Sales Analytics</title><style>\n*{box-sizing:border-box}body{margin:0;font-family:Inter,system-ui,sans-serif;background:#f8fafc;color:#0f172a;padding:28px}main{max-width:940px;margin:auto}\nheader{display:flex;justify-content:space-between;gap:14px;align-items:center;flex-wrap:wrap}h1{margin:0}.controls{display:flex;gap:8px}.controls button{border:1px solid #cbd5e1;background:white;border-radius:999px;padding:9px 15px;font-weight:800;cursor:pointer}.controls button.active{background:#2563eb;color:white;border-color:#2563eb}\n.stats{display:grid;grid-template-columns:repeat(auto-fit,minmax(170px,1fr));gap:14px;margin:22px 0}.stat{background:white;border:1px solid #e2e8f0;border-radius:18px;padding:18px}.stat span{color:#64748b;font-size:.78rem;letter-spacing:.08em;font-weight:800}.stat b{display:block;font-size:1.65rem;margin-top:5px}\n.panel{background:white;border:1px solid #e2e8f0;border-radius:22px;padding:22px}svg{width:100%;height:auto}.bar{fill:#2563eb;transition:.3s}.bar:hover{fill:#7c3aed}text{font-size:12px;fill:#64748b;font-weight:700}\n</style></head><body><main><header><div><h1>Sales analytics</h1><p>Switch ranges — totals and bars update instantly.</p></div><div class=\"controls\" id=\"controls\"></div></header><section class=\"stats\" id=\"stats\"></section><section class=\"panel\"><svg id=\"chart\" viewBox=\"0 0 720 300\" role=\"img\" aria-label=\"Bar chart\"></svg></section></main><script>\nvar data={week:[['Mon',42],['Tue',68],['Wed',55],['Thu',91],['Fri',76],['Sat',118],['Sun',84]],month:[['Week 1',320],['Week 2',410],['Week 3',365],['Week 4',502]]};\nvar active='week';\nfunction render(){\n document.querySelectorAll('.controls button').forEach(function(b){b.classList.toggle('active',b.textContent===active)});\n var rows=data[active],total=rows.reduce(function(s,r){return s+r[1]},0),max=Math.max.apply(null,rows.map(function(r){return r[1]}));\n stats.innerHTML='<div class=\"stat\"><span>TOTAL SALES</span><b>'+total.toLocaleString()+'</b></div><div class=\"stat\"><span>BEST PERIOD</span><b>'+rows.filter(function(r){return r[1]===max})[0][0]+'</b></div><div class=\"stat\"><span>AVERAGE</span><b>'+Math.round(total/rows.length)+'</b></div>';\n var step=680/rows.length;\n chart.innerHTML=rows.map(function(r,i){var h=30+(r[1]/max)*210,x=25+i*step;return '<rect class=\"bar\" x=\"'+x+'\" y=\"'+(260-h)+'\" width=\"'+(step*.58)+'\" height=\"'+h+'\" rx=\"9\"><title>'+r[0]+': '+r[1]+'</title></rect><text x=\"'+(x+step*.29)+'\" y=\"282\" text-anchor=\"middle\">'+r[0]+'</text><text x=\"'+(x+step*.29)+'\" y=\"'+(248-h)+'\" text-anchor=\"middle\">'+r[1]+'</text>'}).join('');\n}\n['week','month'].forEach(function(k){var b=document.createElement('button');b.textContent=k;b.onclick=function(){active=k;render()};controls.appendChild(b)});\nrender();\n</script></body></html>",
  "previewHeight": 620,
  "files": [
   {
    "name": "index.html",
    "lang": "html",
    "code": "<body><main><header><div><h1>Sales analytics</h1><p>Switch ranges — totals and bars update instantly.</p></div><div class=\"controls\" id=\"controls\"></div></header><section class=\"stats\" id=\"stats\"></section><section class=\"panel\"><svg id=\"chart\" viewBox=\"0 0 720 300\" role=\"img\" aria-label=\"Bar chart\"></svg></section></main>"
   },
   {
    "name": "style.css",
    "lang": "css",
    "code": "*{box-sizing:border-box}body{margin:0;font-family:Inter,system-ui,sans-serif;background:#f8fafc;color:#0f172a;padding:28px}main{max-width:940px;margin:auto}\nheader{display:flex;justify-content:space-between;gap:14px;align-items:center;flex-wrap:wrap}h1{margin:0}.controls{display:flex;gap:8px}.controls button{border:1px solid #cbd5e1;background:white;border-radius:999px;padding:9px 15px;font-weight:800;cursor:pointer}.controls button.active{background:#2563eb;color:white;border-color:#2563eb}\n.stats{display:grid;grid-template-columns:repeat(auto-fit,minmax(170px,1fr));gap:14px;margin:22px 0}.stat{background:white;border:1px solid #e2e8f0;border-radius:18px;padding:18px}.stat span{color:#64748b;font-size:.78rem;letter-spacing:.08em;font-weight:800}.stat b{display:block;font-size:1.65rem;margin-top:5px}\n.panel{background:white;border:1px solid #e2e8f0;border-radius:22px;padding:22px}svg{width:100%;height:auto}.bar{fill:#2563eb;transition:.3s}.bar:hover{fill:#7c3aed}text{font-size:12px;fill:#64748b;font-weight:700}"
   },
   {
    "name": "script.js",
    "lang": "js",
    "code": "var data={week:[['Mon',42],['Tue',68],['Wed',55],['Thu',91],['Fri',76],['Sat',118],['Sun',84]],month:[['Week 1',320],['Week 2',410],['Week 3',365],['Week 4',502]]};\nvar active='week';\nfunction render(){\n document.querySelectorAll('.controls button').forEach(function(b){b.classList.toggle('active',b.textContent===active)});\n var rows=data[active],total=rows.reduce(function(s,r){return s+r[1]},0),max=Math.max.apply(null,rows.map(function(r){return r[1]}));\n stats.innerHTML='<div class=\"stat\"><span>TOTAL SALES</span><b>'+total.toLocaleString()+'</b></div><div class=\"stat\"><span>BEST PERIOD</span><b>'+rows.filter(function(r){return r[1]===max})[0][0]+'</b></div><div class=\"stat\"><span>AVERAGE</span><b>'+Math.round(total/rows.length)+'</b></div>';\n var step=680/rows.length;\n chart.innerHTML=rows.map(function(r,i){var h=30+(r[1]/max)*210,x=25+i*step;return '<rect class=\"bar\" x=\"'+x+'\" y=\"'+(260-h)+'\" width=\"'+(step*.58)+'\" height=\"'+h+'\" rx=\"9\"><title>'+r[0]+': '+r[1]+'</title></rect><text x=\"'+(x+step*.29)+'\" y=\"282\" text-anchor=\"middle\">'+r[0]+'</text><text x=\"'+(x+step*.29)+'\" y=\"'+(248-h)+'\" text-anchor=\"middle\">'+r[1]+'</text>'}).join('');\n}\n['week','month'].forEach(function(k){var b=document.createElement('button');b.textContent=k;b.onclick=function(){active=k;render()};controls.appendChild(b)});\nrender();"
   }
  ],
  "howto": "Data sits in one object at the top of script.js. Replace it with your API payload — rendering stays the same.",
  "featured": true
 },
 {
  "id": "memory-game",
  "title": "Memory Match Game",
  "category": "Games & Fun",
  "desc": "A complete flip-and-match memory game with move counter, shuffle and win state.",
  "icon": "🃏",
  "difficulty": "Intermediate",
  "tags": [
   "game",
   "memory",
   "cards",
   "interactive"
  ],
  "stacks": [
   "html"
  ],
  "preview": "<!DOCTYPE html>\n<html lang=\"en\"><head><meta charset=\"UTF-8\"><meta name=\"viewport\" content=\"width=device-width, initial-scale=1.0\">\n<title>Memory Match</title><style>\n*{box-sizing:border-box}body{margin:0;min-height:100vh;display:grid;place-items:center;background:linear-gradient(135deg,#fff7ed,#fdf4ff);font-family:Inter,system-ui,sans-serif;padding:22px;color:#431407}\nmain{text-align:center;width:min(560px,100%)}h1{margin:0}.meta{display:flex;justify-content:center;gap:12px;margin:16px}.pill{background:white;border:1px solid #fed7aa;border-radius:999px;padding:9px 16px;font-weight:800}\n.board{display:grid;grid-template-columns:repeat(4,1fr);gap:12px}.tile{aspect-ratio:1;border-radius:20px;border:2px solid #fed7aa;background:white;font-size:2rem;cursor:pointer;transition:.25s}.tile:hover{transform:translateY(-3px)}.tile.open{background:#312e81}.tile.done{background:#bbf7d0;border-color:#22c55e;cursor:default}\nbutton.restart{margin-top:18px;border:0;background:#f97316;color:white;padding:12px 22px;border-radius:999px;font-weight:900;cursor:pointer}\n</style></head><body><main><h1>🧠 Memory Match</h1><p>Flip pairs, fewest moves wins.</p><div class=\"meta\"><span class=\"pill\">Moves: <b id=\"moves\">0</b></span><span class=\"pill\">Pairs: <b id=\"pairs\">0</b>/8</span></div><div class=\"board\" id=\"board\"></div><button class=\"restart\" id=\"restart\">↻ Shuffle & restart</button><p id=\"msg\"></p></main><script>\nvar emojis=['🚀','🍩','🎧','🌈','🐼','⚽','🎸','🍍'],first=null,second=null,lock=false,moves=0,pairs=0;\nfunction shuffle(a){for(var i=a.length-1;i>0;i--){var j=Math.floor(Math.random()*(i+1)),t=a[i];a[i]=a[j];a[j]=t}return a}\nfunction render(){\n board.innerHTML='';moves=0;pairs=0;first=second=null;lock=false;msg.textContent='';\n document.getElementById('moves').textContent=0;document.getElementById('pairs').textContent=0;\n shuffle(emojis.concat(emojis)).forEach(function(e){\n  var b=document.createElement('button');b.className='tile';b.textContent='❔';b.dataset.emoji=e;\n  b.onclick=function(){if(lock||b.classList.contains('done')||b.classList.contains('open'))return;b.classList.add('open');b.textContent=e;\n   if(!first){first=b;return;}\n   second=b;moves++;document.getElementById('moves').textContent=moves;\n   if(first.dataset.emoji===second.dataset.emoji){first.classList.add('done');second.classList.add('done');pairs++;document.getElementById('pairs').textContent=pairs;first=second=null;if(pairs===8)msg.textContent='🎉 You won in '+moves+' moves!';}\n   else{lock=true;var a=first,c=second;setTimeout(function(){a.classList.remove('open');a.textContent='❔';c.classList.remove('open');c.textContent='❔';first=second=null;lock=false;},650);}\n  };board.appendChild(b);\n });\n}\ndocument.getElementById('restart').onclick=render;render();\n</script></body></html>",
  "previewHeight": 660,
  "files": [
   {
    "name": "index.html",
    "lang": "html",
    "code": "<body><main><h1>🧠 Memory Match</h1><p>Flip pairs, fewest moves wins.</p><div class=\"meta\"><span class=\"pill\">Moves: <b id=\"moves\">0</b></span><span class=\"pill\">Pairs: <b id=\"pairs\">0</b>/8</span></div><div class=\"board\" id=\"board\"></div><button class=\"restart\" id=\"restart\">↻ Shuffle & restart</button><p id=\"msg\"></p></main>"
   },
   {
    "name": "style.css",
    "lang": "css",
    "code": "*{box-sizing:border-box}body{margin:0;min-height:100vh;display:grid;place-items:center;background:linear-gradient(135deg,#fff7ed,#fdf4ff);font-family:Inter,system-ui,sans-serif;padding:22px;color:#431407}\nmain{text-align:center;width:min(560px,100%)}h1{margin:0}.meta{display:flex;justify-content:center;gap:12px;margin:16px}.pill{background:white;border:1px solid #fed7aa;border-radius:999px;padding:9px 16px;font-weight:800}\n.board{display:grid;grid-template-columns:repeat(4,1fr);gap:12px}.tile{aspect-ratio:1;border-radius:20px;border:2px solid #fed7aa;background:white;font-size:2rem;cursor:pointer;transition:.25s}.tile:hover{transform:translateY(-3px)}.tile.open{background:#312e81}.tile.done{background:#bbf7d0;border-color:#22c55e;cursor:default}\nbutton.restart{margin-top:18px;border:0;background:#f97316;color:white;padding:12px 22px;border-radius:999px;font-weight:900;cursor:pointer}"
   },
   {
    "name": "script.js",
    "lang": "js",
    "code": "var emojis=['🚀','🍩','🎧','🌈','🐼','⚽','🎸','🍍'],first=null,second=null,lock=false,moves=0,pairs=0;\nfunction shuffle(a){for(var i=a.length-1;i>0;i--){var j=Math.floor(Math.random()*(i+1)),t=a[i];a[i]=a[j];a[j]=t}return a}\nfunction render(){\n board.innerHTML='';moves=0;pairs=0;first=second=null;lock=false;msg.textContent='';\n document.getElementById('moves').textContent=0;document.getElementById('pairs').textContent=0;\n shuffle(emojis.concat(emojis)).forEach(function(e){\n  var b=document.createElement('button');b.className='tile';b.textContent='❔';b.dataset.emoji=e;\n  b.onclick=function(){if(lock||b.classList.contains('done')||b.classList.contains('open'))return;b.classList.add('open');b.textContent=e;\n   if(!first){first=b;return;}\n   second=b;moves++;document.getElementById('moves').textContent=moves;\n   if(first.dataset.emoji===second.dataset.emoji){first.classList.add('done');second.classList.add('done');pairs++;document.getElementById('pairs').textContent=pairs;first=second=null;if(pairs===8)msg.textContent='🎉 You won in '+moves+' moves!';}\n   else{lock=true;var a=first,c=second;setTimeout(function(){a.classList.remove('open');a.textContent='❔';c.classList.remove('open');c.textContent='❔';first=second=null;lock=false;},650);}\n  };board.appendChild(b);\n });\n}\ndocument.getElementById('restart').onclick=render;render();"
   }
  ],
  "howto": "Change the emojis array for themes (animals, foods, tech icons). No images needed.",
  "featured": true
 },
 {
  "id": "snake-game",
  "title": "Classic Snake Game",
  "category": "Games & Fun",
  "desc": "Canvas snake with score, best score, keyboard + touch buttons and smooth grid movement.",
  "icon": "🐍",
  "difficulty": "Intermediate",
  "tags": [
   "game",
   "canvas",
   "snake",
   "keyboard"
  ],
  "stacks": [
   "html"
  ],
  "preview": "<!DOCTYPE html>\n<html lang=\"en\"><head><meta charset=\"UTF-8\"><meta name=\"viewport\" content=\"width=device-width, initial-scale=1.0\">\n<title>Snake</title><style>\n*{box-sizing:border-box}body{margin:0;min-height:100vh;display:grid;place-items:center;background:#052e16;font-family:Inter,system-ui,sans-serif;color:#dcfce7;padding:20px;text-align:center}\ncanvas{background:#071a0d;border:3px solid #22c55e;border-radius:18px;max-width:92vw;height:auto;box-shadow:0 24px 70px rgba(0,0,0,.4)}\n.meta{display:flex;gap:10px;justify-content:center;margin-bottom:14px}.pill{background:#14532d;border-radius:999px;padding:9px 15px;font-weight:800}\nbutton{margin-top:14px;border:0;border-radius:999px;padding:12px 22px;background:#22c55e;color:#052e16;font-weight:900;cursor:pointer}.touch{display:flex;gap:8px;justify-content:center;margin-top:12px}.touch button{background:#166534;color:white;padding:11px 17px}\n</style></head><body><main><h1>🐍 Snake</h1><div class=\"meta\"><span class=\"pill\">Score <b id=\"score\">0</b></span><span class=\"pill\">Best <b id=\"best\">0</b></span></div><canvas id=\"game\" width=\"420\" height=\"420\"></canvas><div><button id=\"start\">▶ Start / Restart</button></div><div class=\"touch\"><button data-dir=\"up\">↑</button><button data-dir=\"left\">←</button><button data-dir=\"down\">↓</button><button data-dir=\"right\">→</button></div><p>Arrow keys / WASD also work.</p></main><script>\nvar c=document.getElementById('game'),x=c.getContext('2d'),box=21,N=20,snake,dir,food,score=0,timer=null,best=Number(localStorage.getItem('snakeBest')||0);\ndocument.getElementById('best').textContent=best;\nfunction placeFood(){food={x:Math.floor(Math.random()*N),y:Math.floor(Math.random()*N)}}\nfunction reset(){snake=[{x:9,y:10},{x:8,y:10},{x:7,y:10}];dir={x:1,y:0};score=0;document.getElementById('score').textContent=0;placeFood();draw();}\nfunction draw(){x.fillStyle='#071a0d';x.fillRect(0,0,420,420);x.fillStyle='#f87171';x.beginPath();x.arc(food.x*box+10,food.y*box+10,8,0,7);x.fill();snake.forEach(function(s,i){x.fillStyle=i?'#22c55e':'#86efac';x.beginPath();x.roundRect(s.x*box+2,s.y*box+2,17,17,5);x.fill();});}\nfunction step(){var h={x:snake[0].x+dir.x,y:snake[0].y+dir.y};if(h.x<0||h.y<0||h.x>=N||h.y>=N||snake.some(function(s){return s.x===h.x&&s.y===h.y})){clearInterval(timer);timer=null;best=Math.max(best,score);localStorage.setItem('snakeBest',best);document.getElementById('best').textContent=best;return;}snake.unshift(h);if(h.x===food.x&&h.y===food.y){score+=10;document.getElementById('score').textContent=score;placeFood();}else snake.pop();draw();}\nfunction setDir(nx,ny){if(snake.length&&(dir.x===-nx&&nx!==0||dir.y===-ny&&ny!==0))return;dir={x:nx,y:ny};}\ndocument.addEventListener('keydown',function(e){var k=e.key.toLowerCase();if(k==='arrowup'||k==='w')setDir(0,-1);if(k==='arrowdown'||k==='s')setDir(0,1);if(k==='arrowleft'||k==='a')setDir(-1,0);if(k==='arrowright'||k==='d')setDir(1,0);});\ndocument.querySelectorAll('[data-dir]').forEach(function(b){b.onclick=function(){var d=b.dataset.dir;setDir(d==='left'?-1:d==='right'?1:0,d==='up'?-1:d==='down'?1:0);}});\ndocument.getElementById('start').onclick=function(){reset();clearInterval(timer);timer=setInterval(step,135);};\nreset();\n</script></body></html>",
  "previewHeight": 700,
  "files": [
   {
    "name": "index.html",
    "lang": "html",
    "code": "<body><main><h1>🐍 Snake</h1><div class=\"meta\"><span class=\"pill\">Score <b id=\"score\">0</b></span><span class=\"pill\">Best <b id=\"best\">0</b></span></div><canvas id=\"game\" width=\"420\" height=\"420\"></canvas><div><button id=\"start\">▶ Start / Restart</button></div><div class=\"touch\"><button data-dir=\"up\">↑</button><button data-dir=\"left\">←</button><button data-dir=\"down\">↓</button><button data-dir=\"right\">→</button></div><p>Arrow keys / WASD also work.</p></main>"
   },
   {
    "name": "style.css",
    "lang": "css",
    "code": "*{box-sizing:border-box}body{margin:0;min-height:100vh;display:grid;place-items:center;background:#052e16;font-family:Inter,system-ui,sans-serif;color:#dcfce7;padding:20px;text-align:center}\ncanvas{background:#071a0d;border:3px solid #22c55e;border-radius:18px;max-width:92vw;height:auto;box-shadow:0 24px 70px rgba(0,0,0,.4)}\n.meta{display:flex;gap:10px;justify-content:center;margin-bottom:14px}.pill{background:#14532d;border-radius:999px;padding:9px 15px;font-weight:800}\nbutton{margin-top:14px;border:0;border-radius:999px;padding:12px 22px;background:#22c55e;color:#052e16;font-weight:900;cursor:pointer}.touch{display:flex;gap:8px;justify-content:center;margin-top:12px}.touch button{background:#166534;color:white;padding:11px 17px}"
   },
   {
    "name": "script.js",
    "lang": "js",
    "code": "var c=document.getElementById('game'),x=c.getContext('2d'),box=21,N=20,snake,dir,food,score=0,timer=null,best=Number(localStorage.getItem('snakeBest')||0);\ndocument.getElementById('best').textContent=best;\nfunction placeFood(){food={x:Math.floor(Math.random()*N),y:Math.floor(Math.random()*N)}}\nfunction reset(){snake=[{x:9,y:10},{x:8,y:10},{x:7,y:10}];dir={x:1,y:0};score=0;document.getElementById('score').textContent=0;placeFood();draw();}\nfunction draw(){x.fillStyle='#071a0d';x.fillRect(0,0,420,420);x.fillStyle='#f87171';x.beginPath();x.arc(food.x*box+10,food.y*box+10,8,0,7);x.fill();snake.forEach(function(s,i){x.fillStyle=i?'#22c55e':'#86efac';x.beginPath();x.roundRect(s.x*box+2,s.y*box+2,17,17,5);x.fill();});}\nfunction step(){var h={x:snake[0].x+dir.x,y:snake[0].y+dir.y};if(h.x<0||h.y<0||h.x>=N||h.y>=N||snake.some(function(s){return s.x===h.x&&s.y===h.y})){clearInterval(timer);timer=null;best=Math.max(best,score);localStorage.setItem('snakeBest',best);document.getElementById('best').textContent=best;return;}snake.unshift(h);if(h.x===food.x&&h.y===food.y){score+=10;document.getElementById('score').textContent=score;placeFood();}else snake.pop();draw();}\nfunction setDir(nx,ny){if(snake.length&&(dir.x===-nx&&nx!==0||dir.y===-ny&&ny!==0))return;dir={x:nx,y:ny};}\ndocument.addEventListener('keydown',function(e){var k=e.key.toLowerCase();if(k==='arrowup'||k==='w')setDir(0,-1);if(k==='arrowdown'||k==='s')setDir(0,1);if(k==='arrowleft'||k==='a')setDir(-1,0);if(k==='arrowright'||k==='d')setDir(1,0);});\ndocument.querySelectorAll('[data-dir]').forEach(function(b){b.onclick=function(){var d=b.dataset.dir;setDir(d==='left'?-1:d==='right'?1:0,d==='up'?-1:d==='down'?1:0);}});\ndocument.getElementById('start').onclick=function(){reset();clearInterval(timer);timer=setInterval(step,135);};\nreset();"
   }
  ],
  "howto": "Change speed by editing the 135ms interval; N controls grid size. The full version can add levels and wrap mode.",
  "featured": true
 },
 {
  "id": "todo-app",
  "title": "Todo App with Filters",
  "category": "Full Mini Apps",
  "desc": "Persistent todo list with all/active/done filters — the perfect first CRUD interface to extend.",
  "icon": "✅",
  "difficulty": "Beginner",
  "tags": [
   "todo",
   "crud",
   "localstorage",
   "filters"
  ],
  "stacks": [
   "html"
  ],
  "preview": "<!DOCTYPE html>\n<html lang=\"en\"><head><meta charset=\"UTF-8\"><meta name=\"viewport\" content=\"width=device-width, initial-scale=1.0\">\n<title>Todo App</title><style>\n*{box-sizing:border-box}body{margin:0;min-height:100vh;display:grid;place-items:center;background:linear-gradient(135deg,#eff6ff,#fdf4ff);font-family:Inter,system-ui,sans-serif;color:#172554;padding:20px}\nmain{width:min(620px,100%)}h1{text-align:center}.form{display:flex;gap:9px;background:white;padding:10px;border-radius:999px;border:1px solid #bfdbfe;box-shadow:0 16px 40px rgba(37,99,235,.12)}.form input{flex:1;border:0;outline:0;font-size:1rem;padding:0 12px}.form button{border:0;background:#2563eb;color:white;border-radius:999px;padding:13px 20px;font-weight:900;cursor:pointer}\n.filters{display:flex;gap:8px;justify-content:center;margin:18px 0}.filters button{border:1px solid #bfdbfe;background:white;border-radius:999px;padding:9px 15px;font-weight:800;cursor:pointer}.filters button.active{background:#172554;color:white}\nul{list-style:none;padding:0;display:grid;gap:10px}.task{display:flex;gap:11px;align-items:center;background:white;border:1px solid #dbeafe;border-radius:16px;padding:14px 16px}.task span{flex:1}.task.done span{text-decoration:line-through;color:#94a3b8}.task button{border:0;background:#fee2e2;color:#b91c1c;border-radius:10px;padding:8px 11px;cursor:pointer;font-weight:900}\n</style></head><body><main><h1>✓ TodoFlow</h1><form class=\"form\" id=\"form\"><input id=\"input\" placeholder=\"Add a task and press Enter…\" autocomplete=\"off\"><button>Add</button></form><div class=\"filters\"><button data-f=\"all\" class=\"active\">All</button><button data-f=\"active\">Active</button><button data-f=\"done\">Done</button></div><ul id=\"list\"></ul><p id=\"empty\">No tasks here yet.</p></main><script>\nvar tasks=JSON.parse(localStorage.getItem('todoDemo')||'[]'),filter='all';\nfunction save(){localStorage.setItem('todoDemo',JSON.stringify(tasks))}\nfunction render(){var list=document.getElementById('list');list.innerHTML='';var shown=tasks.filter(function(t){return filter==='all'||(filter==='done'?t.done:!t.done)});document.getElementById('empty').style.display=shown.length?'none':'block';\nshown.forEach(function(t){var li=document.createElement('li');li.className='task'+(t.done?' done':'');var cb=document.createElement('input');cb.type='checkbox';cb.checked=t.done;cb.onchange=function(){t.done=cb.checked;save();render();};var s=document.createElement('span');s.textContent=t.text;var del=document.createElement('button');del.textContent='✕';del.onclick=function(){tasks=tasks.filter(function(x){return x!==t});save();render();};li.append(cb,s,del);list.appendChild(li);});}\ndocument.getElementById('form').addEventListener('submit',function(e){e.preventDefault();var v=input.value.trim();if(!v)return;tasks.unshift({text:v,done:false});input.value='';save();render();});\ndocument.querySelectorAll('.filters button').forEach(function(b){b.onclick=function(){filter=b.dataset.f;document.querySelectorAll('.filters button').forEach(function(x){x.classList.toggle('active',x===b)});render();}});\nrender();\n</script></body></html>",
  "previewHeight": 620,
  "files": [
   {
    "name": "index.html",
    "lang": "html",
    "code": "<body><main><h1>✓ TodoFlow</h1><form class=\"form\" id=\"form\"><input id=\"input\" placeholder=\"Add a task and press Enter…\" autocomplete=\"off\"><button>Add</button></form><div class=\"filters\"><button data-f=\"all\" class=\"active\">All</button><button data-f=\"active\">Active</button><button data-f=\"done\">Done</button></div><ul id=\"list\"></ul><p id=\"empty\">No tasks here yet.</p></main>"
   },
   {
    "name": "style.css",
    "lang": "css",
    "code": "*{box-sizing:border-box}body{margin:0;min-height:100vh;display:grid;place-items:center;background:linear-gradient(135deg,#eff6ff,#fdf4ff);font-family:Inter,system-ui,sans-serif;color:#172554;padding:20px}\nmain{width:min(620px,100%)}h1{text-align:center}.form{display:flex;gap:9px;background:white;padding:10px;border-radius:999px;border:1px solid #bfdbfe;box-shadow:0 16px 40px rgba(37,99,235,.12)}.form input{flex:1;border:0;outline:0;font-size:1rem;padding:0 12px}.form button{border:0;background:#2563eb;color:white;border-radius:999px;padding:13px 20px;font-weight:900;cursor:pointer}\n.filters{display:flex;gap:8px;justify-content:center;margin:18px 0}.filters button{border:1px solid #bfdbfe;background:white;border-radius:999px;padding:9px 15px;font-weight:800;cursor:pointer}.filters button.active{background:#172554;color:white}\nul{list-style:none;padding:0;display:grid;gap:10px}.task{display:flex;gap:11px;align-items:center;background:white;border:1px solid #dbeafe;border-radius:16px;padding:14px 16px}.task span{flex:1}.task.done span{text-decoration:line-through;color:#94a3b8}.task button{border:0;background:#fee2e2;color:#b91c1c;border-radius:10px;padding:8px 11px;cursor:pointer;font-weight:900}"
   },
   {
    "name": "script.js",
    "lang": "js",
    "code": "var tasks=JSON.parse(localStorage.getItem('todoDemo')||'[]'),filter='all';\nfunction save(){localStorage.setItem('todoDemo',JSON.stringify(tasks))}\nfunction render(){var list=document.getElementById('list');list.innerHTML='';var shown=tasks.filter(function(t){return filter==='all'||(filter==='done'?t.done:!t.done)});document.getElementById('empty').style.display=shown.length?'none':'block';\nshown.forEach(function(t){var li=document.createElement('li');li.className='task'+(t.done?' done':'');var cb=document.createElement('input');cb.type='checkbox';cb.checked=t.done;cb.onchange=function(){t.done=cb.checked;save();render();};var s=document.createElement('span');s.textContent=t.text;var del=document.createElement('button');del.textContent='✕';del.onclick=function(){tasks=tasks.filter(function(x){return x!==t});save();render();};li.append(cb,s,del);list.appendChild(li);});}\ndocument.getElementById('form').addEventListener('submit',function(e){e.preventDefault();var v=input.value.trim();if(!v)return;tasks.unshift({text:v,done:false});input.value='';save();render();});\ndocument.querySelectorAll('.filters button').forEach(function(b){b.onclick=function(){filter=b.dataset.f;document.querySelectorAll('.filters button').forEach(function(x){x.classList.toggle('active',x===b)});render();}});\nrender();"
   }
  ],
  "howto": "point form at your API and swap localStorage for fetch calls — the UI stays identical.",
  "featured": true
 },
 {
  "id": "json-formatter",
  "title": "JSON Formatter & Validator tool",
  "category": "Developer Tools",
  "desc": "Format messy JSON, catch syntax errors instantly, and copy clean output.",
  "icon": "🧾",
  "difficulty": "Beginner",
  "tags": [
   "json",
   "formatter",
   "validator",
   "utility"
  ],
  "stacks": [
   "html"
  ],
  "preview": "<!DOCTYPE html>\n<html lang=\"en\"><head><meta charset=\"UTF-8\"><meta name=\"viewport\" content=\"width=device-width, initial-scale=1.0\">\n<title>JSON Formatter</title><style>\n*{box-sizing:border-box}body{margin:0;font-family:Inter,system-ui,sans-serif;background:#0f172a;color:#e2e8f0;padding:28px}main{max-width:900px;margin:auto}h1{color:white}textarea{width:100%;min-height:180px;background:#020617;color:#a5f3fc;border:1px solid #334155;border-radius:16px;padding:16px;font-family:Consolas,monospace}button{border:0;border-radius:999px;padding:12px 19px;margin:10px 8px 0 0;font-weight:900;cursor:pointer}.go{background:#38bdf8;color:#082f49}.copy{background:#334155;color:white}pre{background:#020617;border:1px solid #1e293b;border-radius:16px;padding:18px;overflow:auto}.ok{color:#4ade80}.bad{color:#f87171}\n</style></head><body><main><h1>JSON Formatter</h1><p>Paste messy JSON — get clean output or a clear error.</p><textarea id=\"input\" spellcheck=\"false\">{\"name\":\"CodeKhazana\",\"free\":true,\"snippets\":[1,2,3]}</textarea><br><button class=\"go\" id=\"format\">Format JSON</button><button class=\"copy\" id=\"copy\">Copy formatted</button><p id=\"status\"></p><pre id=\"output\"></pre></main><script>\nvar last='';\ndocument.getElementById('format').onclick=function(){try{var obj=JSON.parse(document.getElementById('input').value);last=JSON.stringify(obj,null,2);output.textContent=last;status.innerHTML='<span class=ok>✓ Valid JSON — formatted successfully.</span>';}catch(e){last='';output.textContent='';status.innerHTML='<span class=bad>✕ '+e.message+'</span>';}};\ndocument.getElementById('copy').onclick=function(){if(!last)return;document.getElementById('format').click();navigator.clipboard&&navigator.clipboard.writeText(last);status.innerHTML='<span class=ok>Copied formatted JSON ✓</span>';};\ndocument.getElementById('format').click();\n</script></body></html>",
  "previewHeight": 640,
  "files": [
   {
    "name": "index.html",
    "lang": "html",
    "code": "<body><main><h1>JSON Formatter</h1><p>Paste messy JSON — get clean output or a clear error.</p><textarea id=\"input\" spellcheck=\"false\">{\"name\":\"CodeKhazana\",\"free\":true,\"snippets\":[1,2,3]}</textarea><br><button class=\"go\" id=\"format\">Format JSON</button><button class=\"copy\" id=\"copy\">Copy formatted</button><p id=\"status\"></p><pre id=\"output\"></pre></main>"
   },
   {
    "name": "style.css",
    "lang": "css",
    "code": "*{box-sizing:border-box}body{margin:0;font-family:Inter,system-ui,sans-serif;background:#0f172a;color:#e2e8f0;padding:28px}main{max-width:900px;margin:auto}h1{color:white}textarea{width:100%;min-height:180px;background:#020617;color:#a5f3fc;border:1px solid #334155;border-radius:16px;padding:16px;font-family:Consolas,monospace}button{border:0;border-radius:999px;padding:12px 19px;margin:10px 8px 0 0;font-weight:900;cursor:pointer}.go{background:#38bdf8;color:#082f49}.copy{background:#334155;color:white}pre{background:#020617;border:1px solid #1e293b;border-radius:16px;padding:18px;overflow:auto}.ok{color:#4ade80}.bad{color:#f87171}"
   },
   {
    "name": "script.js",
    "lang": "js",
    "code": "var last='';\ndocument.getElementById('format').onclick=function(){try{var obj=JSON.parse(document.getElementById('input').value);last=JSON.stringify(obj,null,2);output.textContent=last;status.innerHTML='<span class=ok>✓ Valid JSON — formatted successfully.</span>';}catch(e){last='';output.textContent='';status.innerHTML='<span class=bad>✕ '+e.message+'</span>';}};\ndocument.getElementById('copy').onclick=function(){if(!last)return;document.getElementById('format').click();navigator.clipboard&&navigator.clipboard.writeText(last);status.innerHTML='<span class=ok>Copied formatted JSON ✓</span>';};\ndocument.getElementById('format').click();"
   }
  ],
  "howto": "For production, add file upload/drop support and JSONPath highlighting in the same layout.",
  "featured": true
 },
 {
  "id": "color-palette",
  "title": "Color Palette Generator",
  "category": "Developer Tools",
  "desc": "Generate harmonious five-color palettes with Space/click and copy any hex instantly.",
  "icon": "🎨",
  "difficulty": "Beginner",
  "tags": [
   "colors",
   "palette",
   "design",
   "random"
  ],
  "stacks": [
   "html"
  ],
  "preview": "<!DOCTYPE html>\n<html lang=\"en\"><head><meta charset=\"UTF-8\"><meta name=\"viewport\" content=\"width=device-width, initial-scale=1.0\">\n<title>Palette Forge</title><style>*{box-sizing:border-box}body{margin:0;font-family:Inter,system-ui,sans-serif;background:#fff;color:#111827;padding:26px}main{max-width:900px;margin:auto;text-align:center}h1{margin:0}.pal{display:grid;grid-template-columns:repeat(5,1fr);gap:12px;margin:24px 0}.sw{height:150px;border-radius:20px;cursor:pointer;display:flex;align-items:flex-end;justify-content:center;padding:12px;font-weight:900;border:1px solid rgba(0,0,0,.08)}button{border:0;background:#111827;color:white;padding:14px 24px;border-radius:999px;font-weight:900;cursor:pointer}@media(max-width:640px){.pal{grid-template-columns:repeat(2,1fr)}}</style></head><body><main><h1>🎨 Palette Forge</h1><p>Press Space or click Generate. Click any color to copy its hex.</p><div class=\"pal\" id=\"pal\"></div><button id=\"gen\">Generate palette</button><p id=\"msg\"></p></main><script>\nfunction make(){var bases=['#f59e0b','#ef4444','#8b5cf6','#06b6d4','#22c55e','#ec4899','#f97316','#3b82f6'];var base=bases[Math.floor(Math.random()*bases.length)];var c=document.getElementById('pal');c.innerHTML='';for(var i=0;i<5;i++){var d=document.createElement('div');d.className='sw';var col=shade(base,(i-2)*22);d.style.background=col;d.textContent=col;d.onclick=(function(hex){return function(){navigator.clipboard&&navigator.clipboard.writeText(hex);msg.textContent='Copied '+hex;}})(col);c.appendChild(d);}}\nfunction shade(hex,amt){var n=parseInt(hex.slice(1),16),r=Math.min(255,Math.max(0,(n>>16)+amt)),g=Math.min(255,Math.max(0,((n>>8)&255)+amt)),b=Math.min(255,Math.max(0,(n&255)+amt));return '#'+((1<<24)+(r<<16)+(g<<8)+b).toString(16).slice(1)}\ndocument.getElementById('gen').onclick=make;document.addEventListener('keydown',function(e){if(e.code==='Space'){e.preventDefault();make();}});make();\n</script></body></html>",
  "previewHeight": 520,
  "files": [
   {
    "name": "index.html",
    "lang": "html",
    "code": "<body><main><h1>🎨 Palette Forge</h1><p>Press Space or click Generate. Click any color to copy its hex.</p><div class=\"pal\" id=\"pal\"></div><button id=\"gen\">Generate palette</button><p id=\"msg\"></p></main>"
   },
   {
    "name": "style.css",
    "lang": "css",
    "code": "*{box-sizing:border-box}body{margin:0;font-family:Inter,system-ui,sans-serif;background:#fff;color:#111827;padding:26px}main{max-width:900px;margin:auto;text-align:center}h1{margin:0}.pal{display:grid;grid-template-columns:repeat(5,1fr);gap:12px;margin:24px 0}.sw{height:150px;border-radius:20px;cursor:pointer;display:flex;align-items:flex-end;justify-content:center;padding:12px;font-weight:900;border:1px solid rgba(0,0,0,.08)}button{border:0;background:#111827;color:white;padding:14px 24px;border-radius:999px;font-weight:900;cursor:pointer}@media(max-width:640px){.pal{grid-template-columns:repeat(2,1fr)}}"
   },
   {
    "name": "script.js",
    "lang": "js",
    "code": "function make(){var bases=['#f59e0b','#ef4444','#8b5cf6','#06b6d4','#22c55e','#ec4899','#f97316','#3b82f6'];var base=bases[Math.floor(Math.random()*bases.length)];var c=document.getElementById('pal');c.innerHTML='';for(var i=0;i<5;i++){var d=document.createElement('div');d.className='sw';var col=shade(base,(i-2)*22);d.style.background=col;d.textContent=col;d.onclick=(function(hex){return function(){navigator.clipboard&&navigator.clipboard.writeText(hex);msg.textContent='Copied '+hex;}})(col);c.appendChild(d);}}\nfunction shade(hex,amt){var n=parseInt(hex.slice(1),16),r=Math.min(255,Math.max(0,(n>>16)+amt)),g=Math.min(255,Math.max(0,((n>>8)&255)+amt)),b=Math.min(255,Math.max(0,(n&255)+amt));return '#'+((1<<24)+(r<<16)+(g<<8)+b).toString(16).slice(1)}\ndocument.getElementById('gen').onclick=make;document.addEventListener('keydown',function(e){if(e.code==='Space'){e.preventDefault();make();}});make();"
   }
  ],
  "howto": "Great for UI kickoff. Extend with harmony modes (analogous, triadic) by generating hue rotations instead of lightness steps.",
  "featured": true
 },
 {
  "id": "typing-speed-test",
  "title": "Typing Speed Test",
  "category": "Games & Fun",
  "desc": "Live character coloring, WPM, accuracy and error tracking for a classic speed test.",
  "icon": "⌨️",
  "difficulty": "Intermediate",
  "tags": [
   "typing",
   "wpm",
   "speed",
   "game"
  ],
  "stacks": [
   "html"
  ],
  "preview": "<!DOCTYPE html>\n<html lang=\"en\"><head><meta charset=\"UTF-8\"><meta name=\"viewport\" content=\"width=device-width, initial-scale=1.0\">\n<title>TypeRush</title><style>*{box-sizing:border-box}body{margin:0;min-height:100vh;display:grid;place-items:center;background:linear-gradient(135deg,#eff6ff,#ecfeff);font-family:Inter,system-ui,sans-serif;color:#0f172a;padding:22px}main{width:min(760px,100%)}.card{background:white;border:1px solid #bfdbfe;border-radius:26px;padding:28px;box-shadow:0 22px 60px rgba(37,99,235,.13)}h1{margin:0 0 8px}.text{font-size:1.25rem;line-height:1.8;color:#94a3b8}.text .ok{color:#059669}.text .bad{color:#dc2626;background:#fee2e2}input{width:100%;padding:15px;border-radius:14px;border:1.5px solid #bfdbfe;font-size:1.05rem;margin-top:18px}input:focus{outline:3px solid #dbeafe}.stats{display:flex;gap:10px;flex-wrap:wrap;margin-top:16px}.pill{background:#eff6ff;border-radius:999px;padding:9px 14px;font-weight:800}button{border:0;background:#2563eb;color:white;border-radius:999px;padding:12px 20px;font-weight:900;cursor:pointer;margin-top:16px}</style></head><body><main><div class=\"card\"><h1>⌨️ TypeRush</h1><p>Type the sentence exactly. Green = correct, red = mistake.</p><p class=\"text\" id=\"text\"></p><input id=\"input\" autocomplete=\"off\" placeholder=\"Start typing here…\"><div class=\"stats\"><span class=\"pill\">WPM <b id=\"wpm\">0</b></span><span class=\"pill\">Accuracy <b id=\"acc\">100%</b></span><span class=\"pill\">Errors <b id=\"err\">0</b></span></div><button id=\"restart\">New sentence</button></div></main><script>\nvar sentences=['The quick brown fox jumps over the lazy dog.','Practice typing every day and speed follows naturally.','Small daily habits build unbreakable skills over time.','Code a little, test a little, ship a little more.'];\nvar target='',started=null;\nfunction renderText(typed){text.innerHTML=target.split('').map(function(ch,i){return '<span class=\"'+(i<typed.length?(typed[i]===ch?'ok':'bad'):'')+'\">'+ch+'</span>'}).join('');}\nfunction restart(){target=sentences[Math.floor(Math.random()*sentences.length)];input.value='';started=null;err.textContent=0;acc.textContent='100%';wpm.textContent=0;renderText('');input.focus();}\ninput.addEventListener('input',function(){if(!started)started=Date.now();var v=input.value,errors=0;for(var i=0;i<v.length;i++)if(v[i]!==target[i])errors++;err.textContent=errors;acc.textContent=v.length?Math.round(((v.length-errors)/v.length)*100)+'%':'100%';var mins=(Date.now()-started)/60000;wpm.textContent=mins>0?Math.round((v.length/5)/mins):0;renderText(v);if(v===target){wpm.textContent+=' 🎉';input.value='';}});\ndocument.getElementById('restart').onclick=restart;restart();\n</script></body></html>",
  "previewHeight": 620,
  "files": [
   {
    "name": "index.html",
    "lang": "html",
    "code": "<body><main><div class=\"card\"><h1>⌨️ TypeRush</h1><p>Type the sentence exactly. Green = correct, red = mistake.</p><p class=\"text\" id=\"text\"></p><input id=\"input\" autocomplete=\"off\" placeholder=\"Start typing here…\"><div class=\"stats\"><span class=\"pill\">WPM <b id=\"wpm\">0</b></span><span class=\"pill\">Accuracy <b id=\"acc\">100%</b></span><span class=\"pill\">Errors <b id=\"err\">0</b></span></div><button id=\"restart\">New sentence</button></div></main>"
   },
   {
    "name": "style.css",
    "lang": "css",
    "code": "*{box-sizing:border-box}body{margin:0;min-height:100vh;display:grid;place-items:center;background:linear-gradient(135deg,#eff6ff,#ecfeff);font-family:Inter,system-ui,sans-serif;color:#0f172a;padding:22px}main{width:min(760px,100%)}.card{background:white;border:1px solid #bfdbfe;border-radius:26px;padding:28px;box-shadow:0 22px 60px rgba(37,99,235,.13)}h1{margin:0 0 8px}.text{font-size:1.25rem;line-height:1.8;color:#94a3b8}.text .ok{color:#059669}.text .bad{color:#dc2626;background:#fee2e2}input{width:100%;padding:15px;border-radius:14px;border:1.5px solid #bfdbfe;font-size:1.05rem;margin-top:18px}input:focus{outline:3px solid #dbeafe}.stats{display:flex;gap:10px;flex-wrap:wrap;margin-top:16px}.pill{background:#eff6ff;border-radius:999px;padding:9px 14px;font-weight:800}button{border:0;background:#2563eb;color:white;border-radius:999px;padding:12px 20px;font-weight:900;cursor:pointer;margin-top:16px}"
   },
   {
    "name": "script.js",
    "lang": "js",
    "code": "var sentences=['The quick brown fox jumps over the lazy dog.','Practice typing every day and speed follows naturally.','Small daily habits build unbreakable skills over time.','Code a little, test a little, ship a little more.'];\nvar target='',started=null;\nfunction renderText(typed){text.innerHTML=target.split('').map(function(ch,i){return '<span class=\"'+(i<typed.length?(typed[i]===ch?'ok':'bad'):'')+'\">'+ch+'</span>'}).join('');}\nfunction restart(){target=sentences[Math.floor(Math.random()*sentences.length)];input.value='';started=null;err.textContent=0;acc.textContent='100%';wpm.textContent=0;renderText('');input.focus();}\ninput.addEventListener('input',function(){if(!started)started=Date.now();var v=input.value,errors=0;for(var i=0;i<v.length;i++)if(v[i]!==target[i])errors++;err.textContent=errors;acc.textContent=v.length?Math.round(((v.length-errors)/v.length)*100)+'%':'100%';var mins=(Date.now()-started)/60000;wpm.textContent=mins>0?Math.round((v.length/5)/mins):0;renderText(v);if(v===target){wpm.textContent+=' 🎉';input.value='';}});\ndocument.getElementById('restart').onclick=restart;restart();"
   }
  ],
  "howto": "Swap sentences with coding vocabulary or fetch paragraphs from an API; timing logic stays identical.",
  "featured": true
 },
 {
  "id": "pomodoro-timer",
  "title": "Pomodoro Focus Timer",
  "category": "Productivity Tools",
  "desc": "25/5/50 modes, persistent session counter, keyboard-friendly controls.",
  "icon": "🍅",
  "difficulty": "Beginner",
  "tags": [
   "pomodoro",
   "focus",
   "timer",
   "productivity"
  ],
  "stacks": [
   "html"
  ],
  "preview": "<!DOCTYPE html>\n<html lang=\"en\"><head><meta charset=\"UTF-8\"><meta name=\"viewport\" content=\"width=device-width, initial-scale=1.0\">\n<title>FocusFlow</title><style>*{box-sizing:border-box}body{margin:0;min-height:100vh;display:grid;place-items:center;background:linear-gradient(135deg,#fff1f2,#fff7ed);font-family:Inter,system-ui,sans-serif;color:#881337;padding:22px}.card{width:min(560px,100%);background:white;border:1px solid #fecdd3;border-radius:30px;padding:32px;text-align:center;box-shadow:0 24px 70px rgba(190,24,93,.14)}h1{margin:0}.modes{display:flex;gap:8px;justify-content:center;margin:20px}.modes button{border:1px solid #fbcfe8;background:white;border-radius:999px;padding:9px 15px;font-weight:800;cursor:pointer}.modes button.active{background:#e11d48;color:white;border-color:#e11d48}.time{font-size:5rem;font-weight:900;font-family:Consolas,monospace;color:#881337}.actions{display:flex;gap:10px;justify-content:center;margin:18px}.actions button{border:0;border-radius:999px;padding:13px 22px;font-weight:900;cursor:pointer}.primary{background:#e11d48;color:white}.ghost{background:#fff1f2;color:#881337;border:1px solid #fecdd3!important}.sessions{font-weight:800;color:#9f1239}</style></head><body><main class=\"card\"><h1>🍅 FocusFlow</h1><div class=\"modes\"><button data-min=\"25\" class=\"active\">Focus 25</button><button data-min=\"5\">Break 5</button><button data-min=\"50\">Deep 50</button></div><div class=\"time\" id=\"time\">25:00</div><p id=\"taskLabel\">Ready when you are.</p><div class=\"actions\"><button class=\"primary\" id=\"toggle\">Start</button><button class=\"ghost\" id=\"reset\">Reset</button></div><p class=\"sessions\">Completed focus sessions: <b id=\"count\">0</b></p></main><script>\nvar total=25*60,left=total,timer=null,count=Number(localStorage.getItem('pomoCount')||0);\ndocument.getElementById('count').textContent=count;\nfunction paint(){var m=Math.floor(left/60),s=left%60;time.textContent=(m<10?'0':'')+m+':'+(s<10?'0':'')+s;}\nfunction stop(){clearInterval(timer);timer=null;toggle.textContent='Start';}\ntoggle.onclick=function(){if(timer){stop();return;}toggle.textContent='Pause';timer=setInterval(function(){left--;paint();if(left<=0){stop();left=0;paint();count++;localStorage.setItem('pomoCount',count);document.getElementById('count').textContent=count;taskLabel.textContent='🎉 Session complete — take a break!';try{new AudioContext().resume();}catch(e){}}},1000);};\ndocument.getElementById('reset').onclick=function(){stop();left=total;paint();};\ndocument.querySelectorAll('.modes button').forEach(function(b){b.onclick=function(){document.querySelectorAll('.modes button').forEach(function(x){x.classList.toggle('active',x===b)});stop();total=left=Number(b.dataset.min)*60;paint();taskLabel.textContent=b.textContent+' selected.';}});\npaint();\n</script></body></html>",
  "previewHeight": 620,
  "files": [
   {
    "name": "index.html",
    "lang": "html",
    "code": "<body><main class=\"card\"><h1>🍅 FocusFlow</h1><div class=\"modes\"><button data-min=\"25\" class=\"active\">Focus 25</button><button data-min=\"5\">Break 5</button><button data-min=\"50\">Deep 50</button></div><div class=\"time\" id=\"time\">25:00</div><p id=\"taskLabel\">Ready when you are.</p><div class=\"actions\"><button class=\"primary\" id=\"toggle\">Start</button><button class=\"ghost\" id=\"reset\">Reset</button></div><p class=\"sessions\">Completed focus sessions: <b id=\"count\">0</b></p></main>"
   },
   {
    "name": "style.css",
    "lang": "css",
    "code": "*{box-sizing:border-box}body{margin:0;min-height:100vh;display:grid;place-items:center;background:linear-gradient(135deg,#fff1f2,#fff7ed);font-family:Inter,system-ui,sans-serif;color:#881337;padding:22px}.card{width:min(560px,100%);background:white;border:1px solid #fecdd3;border-radius:30px;padding:32px;text-align:center;box-shadow:0 24px 70px rgba(190,24,93,.14)}h1{margin:0}.modes{display:flex;gap:8px;justify-content:center;margin:20px}.modes button{border:1px solid #fbcfe8;background:white;border-radius:999px;padding:9px 15px;font-weight:800;cursor:pointer}.modes button.active{background:#e11d48;color:white;border-color:#e11d48}.time{font-size:5rem;font-weight:900;font-family:Consolas,monospace;color:#881337}.actions{display:flex;gap:10px;justify-content:center;margin:18px}.actions button{border:0;border-radius:999px;padding:13px 22px;font-weight:900;cursor:pointer}.primary{background:#e11d48;color:white}.ghost{background:#fff1f2;color:#881337;border:1px solid #fecdd3!important}.sessions{font-weight:800;color:#9f1239}"
   },
   {
    "name": "script.js",
    "lang": "js",
    "code": "var total=25*60,left=total,timer=null,count=Number(localStorage.getItem('pomoCount')||0);\ndocument.getElementById('count').textContent=count;\nfunction paint(){var m=Math.floor(left/60),s=left%60;time.textContent=(m<10?'0':'')+m+':'+(s<10?'0':'')+s;}\nfunction stop(){clearInterval(timer);timer=null;toggle.textContent='Start';}\ntoggle.onclick=function(){if(timer){stop();return;}toggle.textContent='Pause';timer=setInterval(function(){left--;paint();if(left<=0){stop();left=0;paint();count++;localStorage.setItem('pomoCount',count);document.getElementById('count').textContent=count;taskLabel.textContent='🎉 Session complete — take a break!';try{new AudioContext().resume();}catch(e){}}},1000);};\ndocument.getElementById('reset').onclick=function(){stop();left=total;paint();};\ndocument.querySelectorAll('.modes button').forEach(function(b){b.onclick=function(){document.querySelectorAll('.modes button').forEach(function(x){x.classList.toggle('active',x===b)});stop();total=left=Number(b.dataset.min)*60;paint();taskLabel.textContent=b.textContent+' selected.';}});\npaint();"
   }
  ],
  "howto": "Persist settings and add task names per session. Web Audio beep can replace the completion state.",
  "featured": true
 },
 {
  "id": "emi-calculator",
  "title": "EMI Calculator",
  "category": "Finance & Math Tools",
  "desc": "Loan sliders with live EMI, total interest and a principal-vs-interest breakdown bar.",
  "icon": "🏦",
  "difficulty": "Beginner",
  "tags": [
   "emi",
   "loan",
   "finance",
   "calculator"
  ],
  "stacks": [
   "html"
  ],
  "preview": "<!DOCTYPE html>\n<html lang=\"en\"><head><meta charset=\"UTF-8\"><meta name=\"viewport\" content=\"width=device-width, initial-scale=1.0\">\n<title>EMI Calculator</title><style>\n*{box-sizing:border-box}body{margin:0;font-family:Inter,system-ui,sans-serif;background:#f0fdf4;color:#14532d;padding:28px}main{max-width:820px;margin:auto}h1{text-align:center}.grid{display:grid;grid-template-columns:1fr 1fr;gap:18px}@media(max-width:700px){.grid{grid-template-columns:1fr}}.card{background:white;border:1px solid #bbf7d0;border-radius:22px;padding:24px;box-shadow:0 16px 44px rgba(22,163,74,.1)}label{display:block;font-weight:800;font-size:.82rem;letter-spacing:.05em;margin:16px 0 7px}input[type=range]{width:100%;accent-color:#16a34a}input[type=number]{width:100%;padding:12px;border:1.5px solid #bbf7d0;border-radius:12px;font-size:1rem}.out b{font-size:2rem;color:#166534}.bar{height:18px;border-radius:99px;overflow:hidden;display:flex;margin-top:16px}.bar i{display:block;height:100%}\n</style></head><body><main><h1>🏦 EMI Calculator</h1><div class=\"grid\"><section class=\"card\"><label>Loan amount (₹)</label><input type=\"number\" id=\"amount\" value=\"500000\" min=\"10000\" step=\"10000\"><label>Annual interest (%)</label><input type=\"range\" id=\"rate\" min=\"5\" max=\"18\" step=\"0.1\" value=\"9.5\"><span id=\"rateVal\"></span><label>Tenure (years)</label><input type=\"range\" id=\"years\" min=\"1\" max=\"30\" value=\"5\"><span id=\"yearsVal\"></span></section><section class=\"card out\"><span>Monthly EMI</span><br><b id=\"emi\">—</b><p id=\"summary\"></p><div class=\"bar\"><i id=\"principalBar\" style=\"background:#22c55e\"></i><i id=\"interestBar\" style=\"background:#f97316\"></i></div><p>🟢 Principal &nbsp; 🟠 Interest</p></section></div></main><script>\nfunction fmt(n){return '₹'+Math.round(n).toLocaleString('en-IN')}\nfunction calc(){var P=Number(amount.value)||0,annual=Number(rate.value),y=Number(years.value),r=annual/1200,n=y*12;var emi=r===0?P/n:P*r*(1+r)**n/((1+r)**n-1);var total=emi*n,interest=total-P;document.getElementById('emi').textContent=fmt(emi);summary.textContent='Total interest '+fmt(interest)+' · Total payable '+fmt(total);rateVal.textContent=annual.toFixed(1)+'%';yearsVal.textContent=y+' years ('+n+' months)';principalBar.style.width=(P/total*100)+'%';interestBar.style.width=(interest/total*100)+'%';}\n['amount','rate','years'].forEach(function(id){document.getElementById(id).addEventListener('input',calc)});calc();\n</script></body></html>",
  "previewHeight": 560,
  "files": [
   {
    "name": "index.html",
    "lang": "html",
    "code": "<body><main><h1>🏦 EMI Calculator</h1><div class=\"grid\"><section class=\"card\"><label>Loan amount (₹)</label><input type=\"number\" id=\"amount\" value=\"500000\" min=\"10000\" step=\"10000\"><label>Annual interest (%)</label><input type=\"range\" id=\"rate\" min=\"5\" max=\"18\" step=\"0.1\" value=\"9.5\"><span id=\"rateVal\"></span><label>Tenure (years)</label><input type=\"range\" id=\"years\" min=\"1\" max=\"30\" value=\"5\"><span id=\"yearsVal\"></span></section><section class=\"card out\"><span>Monthly EMI</span><br><b id=\"emi\">—</b><p id=\"summary\"></p><div class=\"bar\"><i id=\"principalBar\" style=\"background:#22c55e\"></i><i id=\"interestBar\" style=\"background:#f97316\"></i></div><p>🟢 Principal &nbsp; 🟠 Interest</p></section></div></main>"
   },
   {
    "name": "style.css",
    "lang": "css",
    "code": "*{box-sizing:border-box}body{margin:0;font-family:Inter,system-ui,sans-serif;background:#f0fdf4;color:#14532d;padding:28px}main{max-width:820px;margin:auto}h1{text-align:center}.grid{display:grid;grid-template-columns:1fr 1fr;gap:18px}@media(max-width:700px){.grid{grid-template-columns:1fr}}.card{background:white;border:1px solid #bbf7d0;border-radius:22px;padding:24px;box-shadow:0 16px 44px rgba(22,163,74,.1)}label{display:block;font-weight:800;font-size:.82rem;letter-spacing:.05em;margin:16px 0 7px}input[type=range]{width:100%;accent-color:#16a34a}input[type=number]{width:100%;padding:12px;border:1.5px solid #bbf7d0;border-radius:12px;font-size:1rem}.out b{font-size:2rem;color:#166534}.bar{height:18px;border-radius:99px;overflow:hidden;display:flex;margin-top:16px}.bar i{display:block;height:100%}"
   },
   {
    "name": "script.js",
    "lang": "js",
    "code": "function fmt(n){return '₹'+Math.round(n).toLocaleString('en-IN')}\nfunction calc(){var P=Number(amount.value)||0,annual=Number(rate.value),y=Number(years.value),r=annual/1200,n=y*12;var emi=r===0?P/n:P*r*(1+r)**n/((1+r)**n-1);var total=emi*n,interest=total-P;document.getElementById('emi').textContent=fmt(emi);summary.textContent='Total interest '+fmt(interest)+' · Total payable '+fmt(total);rateVal.textContent=annual.toFixed(1)+'%';yearsVal.textContent=y+' years ('+n+' months)';principalBar.style.width=(P/total*100)+'%';interestBar.style.width=(interest/total*100)+'%';}\n['amount','rate','years'].forEach(function(id){document.getElementById(id).addEventListener('input',calc)});calc();"
   }
  ],
  "howto": "Formula is the standard reducing-balance EMI. Add prepayment ignored-note in production UI.",
  "featured": true
 },
 {
  "id": "bmi-calculator",
  "title": "BMI Calculator",
  "category": "Finance & Math Tools",
  "desc": "Instant BMI with category and a visual scale marker — a clean health-tool pattern.",
  "icon": "⚖️",
  "difficulty": "Beginner",
  "tags": [
   "bmi",
   "health",
   "calculator"
  ],
  "stacks": [
   "html"
  ],
  "preview": "<!DOCTYPE html>\n<html lang=\"en\"><head><meta charset=\"UTF-8\"><meta name=\"viewport\" content=\"width=device-width, initial-scale=1.0\">\n<title>BMI Calculator</title><style>\n*{box-sizing:border-box}body{margin:0;font-family:Inter,system-ui,sans-serif;background:linear-gradient(135deg,#eff6ff,#fdf4ff);color:#1e3a8a;padding:28px}main{max-width:760px;margin:auto}.card{background:white;border:1px solid #bfdbfe;border-radius:24px;padding:28px;box-shadow:0 20px 55px rgba(37,99,235,.12)}h1{margin-top:0}.row{display:grid;grid-template-columns:1fr 1fr;gap:16px}@media(max-width:600px){.row{grid-template-columns:1fr}}label{font-weight:800;font-size:.82rem}input{width:100%;padding:14px;border:1.5px solid #bfdbfe;border-radius:13px;margin:8px 0 16px;font-size:1rem}.result{text-align:center;background:#eff6ff;border-radius:18px;padding:22px}.result b{font-size:3rem}.scale{height:14px;border-radius:99px;background:linear-gradient(90deg,#38bdf8,#22c55e,#eab308,#ef4444);position:relative;margin:18px 0 8px}.marker{position:absolute;top:-6px;width:4px;height:26px;background:#111827;border-radius:99px;transition:left .3s}\n</style></head><body><main><div class=\"card\"><h1>⚖️ BMI Calculator</h1><div class=\"row\"><div><label>Height (cm)</label><input id=\"height\" type=\"number\" value=\"170\"></div><div><label>Weight (kg)</label><input id=\"weight\" type=\"number\" value=\"68\"></div></div><div class=\"result\"><span>Your BMI</span><br><b id=\"bmi\">—</b><p id=\"cat\"></p><div class=\"scale\"><div class=\"marker\" id=\"marker\"></div></div><small>Under 18.5 · Healthy 18.5–24.9 · Overweight 25–29.9 · Obese 30+</small></div></div></main><script>\nfunction calc(){var h=Number(height.value)/100,w=Number(weight.value);if(!h||!w){bmi.textContent='—';return;}var v=w/(h*h);bmi.textContent=v.toFixed(1);cat.textContent=v<18.5?'Underweight':v<25?'Healthy range ✓':v<30?'Overweight':'Obese range';marker.style.left=Math.max(0,Math.min(96,(v-14)/22*100))+'%';}\n['height','weight'].forEach(function(id){document.getElementById(id).addEventListener('input',calc)});calc();\n</script></body></html>",
  "previewHeight": 540,
  "files": [
   {
    "name": "index.html",
    "lang": "html",
    "code": "<body><main><div class=\"card\"><h1>⚖️ BMI Calculator</h1><div class=\"row\"><div><label>Height (cm)</label><input id=\"height\" type=\"number\" value=\"170\"></div><div><label>Weight (kg)</label><input id=\"weight\" type=\"number\" value=\"68\"></div></div><div class=\"result\"><span>Your BMI</span><br><b id=\"bmi\">—</b><p id=\"cat\"></p><div class=\"scale\"><div class=\"marker\" id=\"marker\"></div></div><small>Under 18.5 · Healthy 18.5–24.9 · Overweight 25–29.9 · Obese 30+</small></div></div></main>"
   },
   {
    "name": "style.css",
    "lang": "css",
    "code": "*{box-sizing:border-box}body{margin:0;font-family:Inter,system-ui,sans-serif;background:linear-gradient(135deg,#eff6ff,#fdf4ff);color:#1e3a8a;padding:28px}main{max-width:760px;margin:auto}.card{background:white;border:1px solid #bfdbfe;border-radius:24px;padding:28px;box-shadow:0 20px 55px rgba(37,99,235,.12)}h1{margin-top:0}.row{display:grid;grid-template-columns:1fr 1fr;gap:16px}@media(max-width:600px){.row{grid-template-columns:1fr}}label{font-weight:800;font-size:.82rem}input{width:100%;padding:14px;border:1.5px solid #bfdbfe;border-radius:13px;margin:8px 0 16px;font-size:1rem}.result{text-align:center;background:#eff6ff;border-radius:18px;padding:22px}.result b{font-size:3rem}.scale{height:14px;border-radius:99px;background:linear-gradient(90deg,#38bdf8,#22c55e,#eab308,#ef4444);position:relative;margin:18px 0 8px}.marker{position:absolute;top:-6px;width:4px;height:26px;background:#111827;border-radius:99px;transition:left .3s}"
   },
   {
    "name": "script.js",
    "lang": "js",
    "code": "function calc(){var h=Number(height.value)/100,w=Number(weight.value);if(!h||!w){bmi.textContent='—';return;}var v=w/(h*h);bmi.textContent=v.toFixed(1);cat.textContent=v<18.5?'Underweight':v<25?'Healthy range ✓':v<30?'Overweight':'Obese range';marker.style.left=Math.max(0,Math.min(96,(v-14)/22*100))+'%';}\n['height','weight'].forEach(function(id){document.getElementById(id).addEventListener('input',calc)});calc();"
   }
  ],
  "howto": "BMI is a screening estimate, not a diagnosis — keep that disclaimer in production.",
  "featured": false
 },
 {
  "id": "cgpa-calculator",
  "title": "CGPA / SGPA Calculator",
  "category": "Finance & Math Tools",
  "desc": "Dynamic subject rows with instant SGPA — built for Indian university grading.",
  "icon": "🎓",
  "difficulty": "Beginner",
  "tags": [
   "cgpa",
   "sgpa",
   "calculator",
   "education"
  ],
  "stacks": [
   "html"
  ],
  "preview": "<!DOCTYPE html>\n<html lang=\"en\"><head><meta charset=\"UTF-8\"><meta name=\"viewport\" content=\"width=device-width, initial-scale=1.0\">\n<title>CGPA Calculator</title><style>\n*{box-sizing:border-box}body{margin:0;font-family:Inter,system-ui,sans-serif;background:#fffbeb;color:#451a03;padding:28px}main{max-width:780px;margin:auto}.card{background:white;border:1px solid #fde68a;border-radius:24px;padding:26px;box-shadow:0 20px 55px rgba(245,158,11,.14)}h1{margin-top:0}.row{display:grid;grid-template-columns:1.5fr .7fr .9fr auto;gap:9px;align-items:end;margin-bottom:10px}@media(max-width:620px){.row{grid-template-columns:1fr 1fr}}label{font-size:.75rem;font-weight:800;letter-spacing:.05em}input{width:100%;padding:12px;border:1.5px solid #fde68a;border-radius:11px}.btns{display:flex;gap:9px;flex-wrap:wrap;margin:16px 0}button{border:0;border-radius:999px;padding:12px 18px;font-weight:900;cursor:pointer}.add{background:#f59e0b;color:#451a03}.calc{background:#451a03;color:#fde68a}.del{background:#fee2e2;color:#991b1b}.result{font-size:1.15rem;background:#fffbeb;border:1px solid #fde68a;border-radius:16px;padding:18px}.result b{font-size:2rem;color:#b45309}\n</style></head><body><main><div class=\"card\"><h1>🎓 SGPA / CGPA Calculator</h1><p>Enter subjects, credits and grade points (O=10 … F=0). SGPA = Σ(credit × grade point) ÷ Σcredits.</p><div id=\"rows\"></div><div class=\"btns\"><button class=\"add\" id=\"add\" type=\"button\">+ Add subject</button><button class=\"calc\" id=\"calc\" type=\"button\">Calculate</button></div><div class=\"result\" id=\"result\">Add subjects and press Calculate.</div></div></main><script>\nvar rows=document.getElementById('rows');\nfunction addRow(name,credit,gp){var d=document.createElement('div');d.className='row';d.innerHTML='<div><label>SUBJECT</label><input class=\"name\" value=\"'+(name||'')+'\" placeholder=\"Maths\"></div><div><label>CREDITS</label><input class=\"credit\" type=\"number\" min=\"0\" step=\"0.5\" value=\"'+(credit||4)+'\"></div><div><label>GRADE PT</label><input class=\"gp\" type=\"number\" min=\"0\" max=\"10\" step=\"0.5\" value=\"'+(gp||8)+'\"></div><button type=\"button\" class=\"del\">✕</button>';d.querySelector('.del').onclick=function(){d.remove();calc();};rows.appendChild(d);}\nfunction calc(){var total=0,weighted=0;rows.querySelectorAll('.row').forEach(function(r){var c=Number(r.querySelector('.credit').value)||0,g=Number(r.querySelector('.gp').value)||0;total+=c;weighted+=c*g;});result.innerHTML=total?('Your SGPA: <b>'+(weighted/total).toFixed(2)+'</b> over '+total+' credits'):'Add at least one subject.';}\ndocument.getElementById('add').onclick=function(){addRow('',3,8)};\ndocument.getElementById('calc').onclick=calc;\naddRow('Mathematics',4,9);addRow('Physics',4,8);addRow('Programming',5,9);addRow('English',2,7);calc();\n</script></body></html>",
  "previewHeight": 620,
  "files": [
   {
    "name": "index.html",
    "lang": "html",
    "code": "<body><main><div class=\"card\"><h1>🎓 SGPA / CGPA Calculator</h1><p>Enter subjects, credits and grade points (O=10 … F=0). SGPA = Σ(credit × grade point) ÷ Σcredits.</p><div id=\"rows\"></div><div class=\"btns\"><button class=\"add\" id=\"add\" type=\"button\">+ Add subject</button><button class=\"calc\" id=\"calc\" type=\"button\">Calculate</button></div><div class=\"result\" id=\"result\">Add subjects and press Calculate.</div></div></main>"
   },
   {
    "name": "style.css",
    "lang": "css",
    "code": "*{box-sizing:border-box}body{margin:0;font-family:Inter,system-ui,sans-serif;background:#fffbeb;color:#451a03;padding:28px}main{max-width:780px;margin:auto}.card{background:white;border:1px solid #fde68a;border-radius:24px;padding:26px;box-shadow:0 20px 55px rgba(245,158,11,.14)}h1{margin-top:0}.row{display:grid;grid-template-columns:1.5fr .7fr .9fr auto;gap:9px;align-items:end;margin-bottom:10px}@media(max-width:620px){.row{grid-template-columns:1fr 1fr}}label{font-size:.75rem;font-weight:800;letter-spacing:.05em}input{width:100%;padding:12px;border:1.5px solid #fde68a;border-radius:11px}.btns{display:flex;gap:9px;flex-wrap:wrap;margin:16px 0}button{border:0;border-radius:999px;padding:12px 18px;font-weight:900;cursor:pointer}.add{background:#f59e0b;color:#451a03}.calc{background:#451a03;color:#fde68a}.del{background:#fee2e2;color:#991b1b}.result{font-size:1.15rem;background:#fffbeb;border:1px solid #fde68a;border-radius:16px;padding:18px}.result b{font-size:2rem;color:#b45309}"
   },
   {
    "name": "script.js",
    "lang": "js",
    "code": "var rows=document.getElementById('rows');\nfunction addRow(name,credit,gp){var d=document.createElement('div');d.className='row';d.innerHTML='<div><label>SUBJECT</label><input class=\"name\" value=\"'+(name||'')+'\" placeholder=\"Maths\"></div><div><label>CREDITS</label><input class=\"credit\" type=\"number\" min=\"0\" step=\"0.5\" value=\"'+(credit||4)+'\"></div><div><label>GRADE PT</label><input class=\"gp\" type=\"number\" min=\"0\" max=\"10\" step=\"0.5\" value=\"'+(gp||8)+'\"></div><button type=\"button\" class=\"del\">✕</button>';d.querySelector('.del').onclick=function(){d.remove();calc();};rows.appendChild(d);}\nfunction calc(){var total=0,weighted=0;rows.querySelectorAll('.row').forEach(function(r){var c=Number(r.querySelector('.credit').value)||0,g=Number(r.querySelector('.gp').value)||0;total+=c;weighted+=c*g;});result.innerHTML=total?('Your SGPA: <b>'+(weighted/total).toFixed(2)+'</b> over '+total+' credits'):'Add at least one subject.';}\ndocument.getElementById('add').onclick=function(){addRow('',3,8)};\ndocument.getElementById('calc').onclick=calc;\naddRow('Mathematics',4,9);addRow('Physics',4,8);addRow('Programming',5,9);addRow('English',2,7);\ncalc();\n"
   }
  ],
  "howto": "Grade scales vary by university — keep the credit formula visible and let users map marks to points.",
  "featured": true
 },
 {
  "id": "qr-generator",
  "title": "QR Code Generator",
  "category": "Developer Tools",
  "desc": "Instant QR codes for URLs and text via a free public API — with a one-click demo.",
  "icon": "🔲",
  "difficulty": "Beginner",
  "tags": [
   "qr",
   "api",
   "utility",
   "generator"
  ],
  "stacks": [
   "html"
  ],
  "preview": "<!DOCTYPE html>\n<html lang=\"en\"><head><meta charset=\"UTF-8\"><meta name=\"viewport\" content=\"width=device-width, initial-scale=1.0\">\n<title>QR Generator</title><style>\n*{box-sizing:border-box}body{margin:0;font-family:Inter,system-ui,sans-serif;background:#f5f3ff;color:#4c1d95;padding:28px}main{max-width:680px;margin:auto;text-align:center}.card{background:white;border:1px solid #ddd6fe;border-radius:24px;padding:28px;box-shadow:0 20px 55px rgba(124,58,237,.14)}input{width:100%;padding:15px;border:1.5px solid #ddd6fe;border-radius:14px;font-size:1rem}button{border:0;background:#7c3aed;color:white;border-radius:999px;padding:14px 24px;font-weight:900;cursor:pointer;margin-top:14px}img{margin:22px auto;max-width:280px;border-radius:16px;border:1px solid #ede9fe}\n</style></head><body><main><div class=\"card\"><h1>🔲 QR Generator</h1><p>Type text or a URL, generate a QR using the free qrserver API.</p><input id=\"text\" value=\"https://example.com\" placeholder=\"Text or URL\"><button id=\"gen\">Generate QR</button><div><img id=\"qr\" alt=\"Generated QR code\"></div><p id=\"msg\"></p></div></main><script>\nfunction gen(){var v=text.value.trim();if(!v){msg.textContent='Enter something first.';return;}qr.src='https://api.qrserver.com/v1/create-qr-code/?size=320x320&data='+encodeURIComponent(v);msg.textContent='QR ready — right-click / long-press to save.';}\ndocument.getElementById('gen').onclick=gen;gen();\n</script></body></html>",
  "previewHeight": 560,
  "files": [
   {
    "name": "index.html",
    "lang": "html",
    "code": "<body><main><div class=\"card\"><h1>🔲 QR Generator</h1><p>Type text or a URL, generate a QR using the free qrserver API.</p><input id=\"text\" value=\"https://example.com\" placeholder=\"Text or URL\"><button id=\"gen\">Generate QR</button><div><img id=\"qr\" alt=\"Generated QR code\"></div><p id=\"msg\"></p></div></main>"
   },
   {
    "name": "style.css",
    "lang": "css",
    "code": "*{box-sizing:border-box}body{margin:0;font-family:Inter,system-ui,sans-serif;background:#f5f3ff;color:#4c1d95;padding:28px}main{max-width:680px;margin:auto;text-align:center}.card{background:white;border:1px solid #ddd6fe;border-radius:24px;padding:28px;box-shadow:0 20px 55px rgba(124,58,237,.14)}input{width:100%;padding:15px;border:1.5px solid #ddd6fe;border-radius:14px;font-size:1rem}button{border:0;background:#7c3aed;color:white;border-radius:999px;padding:14px 24px;font-weight:900;cursor:pointer;margin-top:14px}img{margin:22px auto;max-width:280px;border-radius:16px;border:1px solid #ede9fe}"
   },
   {
    "name": "script.js",
    "lang": "js",
    "code": "function gen(){var v=text.value.trim();if(!v){msg.textContent='Enter something first.';return;}qr.src='https://api.qrserver.com/v1/create-qr-code/?size=320x320&data='+encodeURIComponent(v);msg.textContent='QR ready — right-click / long-press to save.';}\ndocument.getElementById('gen').onclick=gen;gen();"
   }
  ],
  "howto": "Uses api.qrserver.com (free, no key). For offline/privacy-critical use, swap in a local QR library such as qrcode.js.",
  "featured": false
 },
 {
  "id": "markdown-preview",
  "title": "Markdown Previewer",
  "category": "Developer Tools",
  "desc": "Live Markdown rendering with headings, lists, quotes, bold/italic/code — input is escaped first.",
  "icon": "📝",
  "difficulty": "Intermediate",
  "tags": [
   "markdown",
   "preview",
   "editor",
   "vanilla-js"
  ],
  "stacks": [
   "html"
  ],
  "preview": "<!DOCTYPE html>\n<html lang=\"en\"><head><meta charset=\"UTF-8\"><meta name=\"viewport\" content=\"width=device-width, initial-scale=1.0\">\n<title>Markdown Preview</title><style>\n*{box-sizing:border-box}body{margin:0;font-family:Inter,system-ui,sans-serif;background:#f8fafc;color:#0f172a;padding:26px}main{max-width:980px;margin:auto}h1{margin-top:0}.grid{display:grid;grid-template-columns:1fr 1fr;gap:16px}@media(max-width:760px){.grid{grid-template-columns:1fr}}textarea{width:100%;height:420px;border:1px solid #cbd5e1;border-radius:18px;padding:18px;font-family:Consolas,monospace;background:white}.preview{background:white;border:1px solid #e2e8f0;border-radius:18px;padding:22px;min-height:420px;line-height:1.65}.preview h1,.preview h2{margin-top:0}code{background:#f1f5f9;padding:2px 6px;border-radius:6px}pre{background:#0f172a;color:#e2e8f0;padding:16px;border-radius:14px;overflow:auto}\n</style></head><body><main><h1>📝 Markdown Preview</h1><div class=\"grid\"><textarea id=\"src\"># Hello CodeKhazana\n\nType **bold**, *italic* and `code`.\n\n- First item\n- Second item\n\n> A quote block\n\n1. Numbered\n2. List</textarea><div class=\"preview\" id=\"out\"></div></div></main><script>\nfunction esc(s){return s.replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;');}\nfunction inline(s){return s.replace(/\\*\\*([^*]+)\\*\\*/g,'<strong>$1</strong>').replace(/\\*([^*]+)\\*/g,'<em>$1</em>').replace(/`([^`]+)`/g,'<code>$1</code>');}\nfunction render(){var lines=src.value.split('\\n'),html='',inList=false,inNum=false;\nfunction closeLists(){if(inList){html+='</ul>';inList=false;}if(inNum){html+='</ol>';inNum=false;}}\nlines.forEach(function(line){line=esc(line);\n if(/^### /.test(line)){closeLists();html+='<h3>'+inline(line.slice(4))+'</h3>';}\n else if(/^## /.test(line)){closeLists();html+='<h2>'+inline(line.slice(3))+'</h2>';}\n else if(/^# /.test(line)){closeLists();html+='<h1>'+inline(line.slice(2))+'</h1>';}\n else if(/^> /.test(line)){closeLists();html+='<blockquote>'+inline(line.slice(2))+'</blockquote>';}\n else if(/^- /.test(line)){if(!inList){closeLists();html+='<ul>';inList=true;}html+='<li>'+inline(line.slice(2))+'</li>';}\n else if(/^\\d+\\. /.test(line)){if(!inNum){closeLists();html+='<ol>';inNum=true;}html+='<li>'+inline(line.replace(/^\\d+\\. /,''))+'</li>';}\n else if(line.trim()===''){closeLists();}\n else{closeLists();html+='<p>'+inline(line)+'</p>';}\n});closeLists();out.innerHTML=html;}\nsrc.addEventListener('input',render);render();\n</script></body></html>",
  "previewHeight": 620,
  "files": [
   {
    "name": "index.html",
    "lang": "html",
    "code": "<body><main><h1>📝 Markdown Preview</h1><div class=\"grid\"><textarea id=\"src\"># Hello CodeKhazana\n\nType **bold**, *italic* and `code`.\n\n- First item\n- Second item\n\n> A quote block\n\n1. Numbered\n2. List</textarea><div class=\"preview\" id=\"out\"></div></div></main>"
   },
   {
    "name": "style.css",
    "lang": "css",
    "code": "*{box-sizing:border-box}body{margin:0;font-family:Inter,system-ui,sans-serif;background:#f8fafc;color:#0f172a;padding:26px}main{max-width:980px;margin:auto}h1{margin-top:0}.grid{display:grid;grid-template-columns:1fr 1fr;gap:16px}@media(max-width:760px){.grid{grid-template-columns:1fr}}textarea{width:100%;height:420px;border:1px solid #cbd5e1;border-radius:18px;padding:18px;font-family:Consolas,monospace;background:white}.preview{background:white;border:1px solid #e2e8f0;border-radius:18px;padding:22px;min-height:420px;line-height:1.65}.preview h1,.preview h2{margin-top:0}code{background:#f1f5f9;padding:2px 6px;border-radius:6px}pre{background:#0f172a;color:#e2e8f0;padding:16px;border-radius:14px;overflow:auto}"
   },
   {
    "name": "script.js",
    "lang": "js",
    "code": "function esc(s){return s.replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;');}\nfunction inline(s){return s.replace(/\\*\\*([^*]+)\\*\\*/g,'<strong>$1</strong>').replace(/\\*([^*]+)\\*/g,'<em>$1</em>').replace(/`([^`]+)`/g,'<code>$1</code>');}\nfunction render(){var lines=src.value.split('\\n'),html='',inList=false,inNum=false;\nfunction closeLists(){if(inList){html+='</ul>';inList=false;}if(inNum){html+='</ol>';inNum=false;}}\nlines.forEach(function(line){line=esc(line);\n if(/^### /.test(line)){closeLists();html+='<h3>'+inline(line.slice(4))+'</h3>';}\n else if(/^## /.test(line)){closeLists();html+='<h2>'+inline(line.slice(3))+'</h2>';}\n else if(/^# /.test(line)){closeLists();html+='<h1>'+inline(line.slice(2))+'</h1>';}\n else if(/^> /.test(line)){closeLists();html+='<blockquote>'+inline(line.slice(2))+'</blockquote>';}\n else if(/^- /.test(line)){if(!inList){closeLists();html+='<ul>';inList=true;}html+='<li>'+inline(line.slice(2))+'</li>';}\n else if(/^\\d+\\. /.test(line)){if(!inNum){closeLists();html+='<ol>';inNum=true;}html+='<li>'+inline(line.replace(/^\\d+\\. /,''))+'</li>';}\n else if(line.trim()===''){closeLists();}\n else{closeLists();html+='<p>'+inline(line)+'</p>';}\n});closeLists();out.innerHTML=html;}\nsrc.addEventListener('input',render);render();"
   }
  ],
  "howto": "This tiny renderer escapes HTML before applying emphasis — safe for demos. For production use marked/DOMPurify.",
  "featured": true
 },
 {
  "id": "image-compressor",
  "title": "Image Compressor (Browser)",
  "category": "Developer Tools",
  "desc": "Compress JPG/PNG locally with a quality slider and live before/after sizes — no upload.",
  "icon": "🗜️",
  "difficulty": "Intermediate",
  "tags": [
   "image",
   "compress",
   "canvas",
   "jpeg"
  ],
  "stacks": [
   "html"
  ],
  "preview": "<!DOCTYPE html>\n<html lang=\"en\"><head><meta charset=\"UTF-8\"><meta name=\"viewport\" content=\"width=device-width, initial-scale=1.0\">\n<title>Image Compressor</title><style>\n*{box-sizing:border-box}body{margin:0;font-family:Inter,system-ui,sans-serif;background:#ecfeff;color:#164e63;padding:26px}main{max-width:820px;margin:auto}h1{margin-top:0}.card{background:white;border:1px solid #a5f3fc;border-radius:22px;padding:24px;box-shadow:0 18px 50px rgba(8,145,178,.12)}input[type=file]{width:100%;padding:16px;border:2px dashed #67e8f9;border-radius:16px;background:#ecfeff}label{font-weight:800;display:block;margin:18px 0 8px}input[type=range]{width:100%;accent-color:#0891b2}img{max-width:100%;border-radius:16px;margin-top:16px}.row{display:flex;gap:10px;flex-wrap:wrap;margin-top:16px}button{border:0;border-radius:999px;padding:13px 20px;font-weight:900;cursor:pointer;background:#0891b2;color:white}a.dl{background:#164e63;color:white;text-decoration:none;border-radius:999px;padding:13px 20px;font-weight:900}\n</style></head><body><main><div class=\"card\"><h1>🖼️ Image Compressor</h1><p>Drop an image, slide quality, download a smaller JPEG — all locally.</p><input type=\"file\" id=\"file\" accept=\"image/*\"><label>Quality: <span id=\"qVal\">70%</span></label><input type=\"range\" id=\"quality\" min=\"10\" max=\"95\" value=\"70\"><div id=\"preview\"></div><p id=\"info\"></p><div class=\"row\"><a class=\"dl\" id=\"download\" hidden download=\"compressed.jpg\">⬇ Download compressed</a></div></div></main><script>\nvar current=null;\nfile.addEventListener('change',function(){var f=file.files[0];if(!f)return;current=f;var img=new Image();img.onload=function(){process(img)};img.src=URL.createObjectURL(f);});\nquality.addEventListener('input',function(){qVal.textContent=quality.value+'%';if(current){var img=new Image();img.onload=function(){process(img)};img.src=URL.createObjectURL(current);}});\nfunction process(img){var c=document.createElement('canvas');c.width=img.naturalWidth;c.height=img.naturalHeight;c.getContext('2d').drawImage(img,0,0);c.toBlob(function(blob){preview.innerHTML='';preview.appendChild(img);img.style.maxWidth='100%';var before=current.size/1024;info.textContent='Original: '+Math.round(before)+' KB → Compressed: '+Math.round(blob.size/1024)+' KB ('+Math.max(0,Math.round((1-blob.size/current.size)*100))+'% smaller)';download.href=URL.createObjectURL(blob);download.hidden=false;},'image/jpeg',Number(quality.value)/100);}\n</script></body></html>",
  "previewHeight": 680,
  "files": [
   {
    "name": "index.html",
    "lang": "html",
    "code": "<body><main><div class=\"card\"><h1>🖼️ Image Compressor</h1><p>Drop an image, slide quality, download a smaller JPEG — all locally.</p><input type=\"file\" id=\"file\" accept=\"image/*\"><label>Quality: <span id=\"qVal\">70%</span></label><input type=\"range\" id=\"quality\" min=\"10\" max=\"95\" value=\"70\"><div id=\"preview\"></div><p id=\"info\"></p><div class=\"row\"><a class=\"dl\" id=\"download\" hidden download=\"compressed.jpg\">⬇ Download compressed</a></div></div></main>"
   },
   {
    "name": "style.css",
    "lang": "css",
    "code": "*{box-sizing:border-box}body{margin:0;font-family:Inter,system-ui,sans-serif;background:#ecfeff;color:#164e63;padding:26px}main{max-width:820px;margin:auto}h1{margin-top:0}.card{background:white;border:1px solid #a5f3fc;border-radius:22px;padding:24px;box-shadow:0 18px 50px rgba(8,145,178,.12)}input[type=file]{width:100%;padding:16px;border:2px dashed #67e8f9;border-radius:16px;background:#ecfeff}label{font-weight:800;display:block;margin:18px 0 8px}input[type=range]{width:100%;accent-color:#0891b2}img{max-width:100%;border-radius:16px;margin-top:16px}.row{display:flex;gap:10px;flex-wrap:wrap;margin-top:16px}button{border:0;border-radius:999px;padding:13px 20px;font-weight:900;cursor:pointer;background:#0891b2;color:white}a.dl{background:#164e63;color:white;text-decoration:none;border-radius:999px;padding:13px 20px;font-weight:900}"
   },
   {
    "name": "script.js",
    "lang": "js",
    "code": "var current=null;\nfile.addEventListener('change',function(){var f=file.files[0];if(!f)return;current=f;var img=new Image();img.onload=function(){process(img)};img.src=URL.createObjectURL(f);});\nquality.addEventListener('input',function(){qVal.textContent=quality.value+'%';if(current){var img=new Image();img.onload=function(){process(img)};img.src=URL.createObjectURL(current);}});\nfunction process(img){var c=document.createElement('canvas');c.width=img.naturalWidth;c.height=img.naturalHeight;c.getContext('2d').drawImage(img,0,0);c.toBlob(function(blob){preview.innerHTML='';preview.appendChild(img);img.style.maxWidth='100%';var before=current.size/1024;info.textContent='Original: '+Math.round(before)+' KB → Compressed: '+Math.round(blob.size/1024)+' KB ('+Math.max(0,Math.round((1-blob.size/current.size)*100))+'% smaller)';download.href=URL.createObjectURL(blob);download.hidden=false;},'image/jpeg',Number(quality.value)/100);}"
   }
  ],
  "howto": "Runs fully client-side with canvas. Add resize/max-width for social-media presets in production.",
  "featured": true
 },
 {
  "id": "stopwatch-laps",
  "title": "Stopwatch with Laps",
  "category": "Productivity Tools",
  "desc": "Precise stopwatch with lap splits, pause/resume and reset.",
  "icon": "⏱️",
  "difficulty": "Beginner",
  "tags": [
   "stopwatch",
   "timer",
   "laps"
  ],
  "stacks": [
   "html"
  ],
  "preview": "<!DOCTYPE html>\n<html lang=\"en\"><head><meta charset=\"UTF-8\"><meta name=\"viewport\" content=\"width=device-width, initial-scale=1.0\">\n<title>Stopwatch</title><style>\n*{box-sizing:border-box}body{margin:0;min-height:100vh;display:grid;place-items:center;background:#111827;color:#f9fafb;font-family:Inter,system-ui,sans-serif;padding:22px}.card{width:min(560px,100%);background:#1f2937;border:1px solid #374151;border-radius:28px;padding:32px;text-align:center}h1{margin:0}.time{font-size:clamp(3rem,12vw,5rem);font-family:Consolas,monospace;font-weight:900;color:#fbbf24;margin:18px}.row{display:flex;gap:10px;justify-content:center;flex-wrap:wrap}button{border:0;border-radius:999px;padding:13px 22px;font-weight:900;cursor:pointer}.go{background:#f59e0b;color:#111827}.ghost{background:#374151;color:white}.laps{text-align:left;margin:22px auto 0;max-width:420px;padding:0;list-style:none}.laps li{display:flex;justify-content:space-between;border-bottom:1px solid #374151;padding:10px 2px}\n</style></head><body><main class=\"card\"><h1>⏱️ LapStopwatch</h1><div class=\"time\" id=\"time\">00:00.00</div><div class=\"row\"><button class=\"go\" id=\"toggle\">Start</button><button class=\"ghost\" id=\"lap\">Lap</button><button class=\"ghost\" id=\"reset\">Reset</button></div><ul class=\"laps\" id=\"laps\"></ul></main><script>\nvar startAt=null,elapsed=0,timer=null,lastLap=0;\nfunction fmt(ms){var m=Math.floor(ms/60000),s=Math.floor(ms/1000)%60,c=Math.floor(ms/10)%100;return (m<10?'0':'')+m+':'+(s<10?'0':'')+s+'.'+(c<10?'0':'')+c;}\nfunction now(){return elapsed+(startAt?Date.now()-startAt:0)}\nfunction paint(){time.textContent=fmt(now())}\ntoggle.onclick=function(){if(timer){clearInterval(timer);timer=null;elapsed=now();startAt=null;toggle.textContent='Start';}else{startAt=Date.now();timer=setInterval(paint,31);toggle.textContent='Pause';}};\nlap.onclick=function(){var t=now(),split=t-lastLap;lastLap=t;var li=document.createElement('li');li.innerHTML='<span>Lap '+String(laps.children.length+1).padStart(2,'0')+'</span><span>+'+fmt(split)+'</span><span>'+fmt(t)+'</span>';laps.prepend(li);};\ndocument.getElementById('reset').onclick=function(){clearInterval(timer);timer=null;elapsed=0;startAt=null;lastLap=0;laps.innerHTML='';toggle.textContent='Start';paint();};\npaint();\n</script></body></html>",
  "previewHeight": 560,
  "files": [
   {
    "name": "index.html",
    "lang": "html",
    "code": "<body><main class=\"card\"><h1>⏱️ LapStopwatch</h1><div class=\"time\" id=\"time\">00:00.00</div><div class=\"row\"><button class=\"go\" id=\"toggle\">Start</button><button class=\"ghost\" id=\"lap\">Lap</button><button class=\"ghost\" id=\"reset\">Reset</button></div><ul class=\"laps\" id=\"laps\"></ul></main>"
   },
   {
    "name": "style.css",
    "lang": "css",
    "code": "*{box-sizing:border-box}body{margin:0;min-height:100vh;display:grid;place-items:center;background:#111827;color:#f9fafb;font-family:Inter,system-ui,sans-serif;padding:22px}.card{width:min(560px,100%);background:#1f2937;border:1px solid #374151;border-radius:28px;padding:32px;text-align:center}h1{margin:0}.time{font-size:clamp(3rem,12vw,5rem);font-family:Consolas,monospace;font-weight:900;color:#fbbf24;margin:18px}.row{display:flex;gap:10px;justify-content:center;flex-wrap:wrap}button{border:0;border-radius:999px;padding:13px 22px;font-weight:900;cursor:pointer}.go{background:#f59e0b;color:#111827}.ghost{background:#374151;color:white}.laps{text-align:left;margin:22px auto 0;max-width:420px;padding:0;list-style:none}.laps li{display:flex;justify-content:space-between;border-bottom:1px solid #374151;padding:10px 2px}"
   },
   {
    "name": "script.js",
    "lang": "js",
    "code": "var startAt=null,elapsed=0,timer=null,lastLap=0;\nfunction fmt(ms){var m=Math.floor(ms/60000),s=Math.floor(ms/1000)%60,c=Math.floor(ms/10)%100;return (m<10?'0':'')+m+':'+(s<10?'0':'')+s+'.'+(c<10?'0':'')+c;}\nfunction now(){return elapsed+(startAt?Date.now()-startAt:0)}\nfunction paint(){time.textContent=fmt(now())}\ntoggle.onclick=function(){if(timer){clearInterval(timer);timer=null;elapsed=now();startAt=null;toggle.textContent='Start';}else{startAt=Date.now();timer=setInterval(paint,31);toggle.textContent='Pause';}};\nlap.onclick=function(){var t=now(),split=t-lastLap;lastLap=t;var li=document.createElement('li');li.innerHTML='<span>Lap '+String(laps.children.length+1).padStart(2,'0')+'</span><span>+'+fmt(split)+'</span><span>'+fmt(t)+'</span>';laps.prepend(li);};\ndocument.getElementById('reset').onclick=function(){clearInterval(timer);timer=null;elapsed=0;startAt=null;lastLap=0;laps.innerHTML='';toggle.textContent='Start';paint();};\npaint();"
   }
  ],
  "howto": "Uses timestamps (not tick counting) so splits stay accurate even if the tab throttles timers.",
  "featured": false
 },
 {
  "id": "password-generator",
  "title": "Password Generator",
  "category": "Developer Tools",
  "desc": "Crypto-random passwords with character options and entropy estimate.",
  "icon": "🔐",
  "difficulty": "Beginner",
  "tags": [
   "password",
   "security",
   "random",
   "crypto"
  ],
  "stacks": [
   "html"
  ],
  "preview": "<!DOCTYPE html>\n<html lang=\"en\"><head><meta charset=\"UTF-8\"><meta name=\"viewport\" content=\"width=device-width, initial-scale=1.0\">\n<title>Password Generator</title><style>\n*{box-sizing:border-box}body{margin:0;min-height:100vh;display:grid;place-items:center;background:linear-gradient(135deg,#faf5ff,#eff6ff);font-family:Inter,system-ui,sans-serif;color:#3b0764;padding:22px}.card{width:min(520px,100%);background:white;border:1px solid #e9d5ff;border-radius:26px;padding:30px;box-shadow:0 22px 60px rgba(124,58,237,.14)}h1{margin-top:0}.out{display:flex;gap:9px}.out input{flex:1;padding:15px;border:1.5px solid #ddd6fe;border-radius:14px;font-family:Consolas,monospace;font-size:1.05rem}.out button{border:0;border-radius:14px;background:#7c3aed;color:white;font-weight:900;padding:0 18px;cursor:pointer}label{display:flex;justify-content:space-between;font-weight:800;margin-top:18px}input[type=range]{width:100%;accent-color:#7c3aed;margin-top:8px}.checks{display:grid;grid-template-columns:1fr 1fr;gap:10px;margin-top:16px}.checks label{justify-content:flex-start;font-weight:600}.gen{width:100%;margin-top:20px;border:0;border-radius:999px;padding:15px;background:linear-gradient(90deg,#7c3aed,#2563eb);color:white;font-weight:900;cursor:pointer}.meter{height:9px;background:#f3e8ff;border-radius:99px;overflow:hidden;margin-top:12px}.bar{height:100%;width:0;background:#7c3aed;transition:.3s}\n</style></head><body><main class=\"card\"><h1>🔐 Password Forge</h1><p>Cryptographically random passwords, generated locally. Nothing is stored or sent.</p><div class=\"out\"><input id=\"out\" readonly placeholder=\"Press Generate\"><button id=\"copy\">Copy</button></div><div class=\"meter\"><div class=\"bar\" id=\"bar\"></div></div><p id=\"strength\"></p><label>Length <span><b id=\"lenVal\">16</b></span></label><input type=\"range\" id=\"len\" min=\"8\" max=\"64\" value=\"16\"><div class=\"checks\"><label><input type=\"checkbox\" id=\"upper\" checked> ABC</label><label><input type=\"checkbox\" id=\"lower\" checked> abc</label><label><input type=\"checkbox\" id=\"digits\" checked> 123</label><label><input type=\"checkbox\" id=\"symbols\" checked> #$&</label></div><button class=\"gen\" id=\"gen\">Generate password</button></main><script>\nfunction pool(){var p='';if(upper.checked)p+='ABCDEFGHIJKLMNOPQRSTUVWXYZ';if(lower.checked)p+='abcdefghijklmnopqrstuvwxyz';if(digits.checked)p+='0123456789';if(symbols.checked)p+='!@#$%&*?';return p||'abc123';}\nfunction gen(){var chars=pool(),arr=new Uint32Array(Number(len.value)),outArr=[];crypto.getRandomValues(arr);for(var i=0;i<arr.length;i++)outArr.push(chars[arr[i]%chars.length]);var val=outArr.join('');out.value=val;var bits=Math.round(val.length*Math.log2(chars.length));bar.style.width=Math.min(100,bits)+'%;';bar.style.background=bits<50?'#ef4444':bits<80?'#f59e0b':'#22c55e';strength.textContent='≈ '+bits+' bits of entropy'+(bits>=80?' — strong ✓':'');}\ndocument.getElementById('gen').onclick=gen;len.oninput=function(){lenVal.textContent=len.value;gen();};\ndocument.getElementById('copy').onclick=function(){out.select();navigator.clipboard&&navigator.clipboard.writeText(out.value);};\ngen();\n</script></body></html>",
  "previewHeight": 620,
  "files": [
   {
    "name": "index.html",
    "lang": "html",
    "code": "<body><main class=\"card\"><h1>🔐 Password Forge</h1><p>Cryptographically random passwords, generated locally. Nothing is stored or sent.</p><div class=\"out\"><input id=\"out\" readonly placeholder=\"Press Generate\"><button id=\"copy\">Copy</button></div><div class=\"meter\"><div class=\"bar\" id=\"bar\"></div></div><p id=\"strength\"></p><label>Length <span><b id=\"lenVal\">16</b></span></label><input type=\"range\" id=\"len\" min=\"8\" max=\"64\" value=\"16\"><div class=\"checks\"><label><input type=\"checkbox\" id=\"upper\" checked> ABC</label><label><input type=\"checkbox\" id=\"lower\" checked> abc</label><label><input type=\"checkbox\" id=\"digits\" checked> 123</label><label><input type=\"checkbox\" id=\"symbols\" checked> #$&</label></div><button class=\"gen\" id=\"gen\">Generate password</button></main>"
   },
   {
    "name": "style.css",
    "lang": "css",
    "code": "*{box-sizing:border-box}body{margin:0;min-height:100vh;display:grid;place-items:center;background:linear-gradient(135deg,#faf5ff,#eff6ff);font-family:Inter,system-ui,sans-serif;color:#3b0764;padding:22px}.card{width:min(520px,100%);background:white;border:1px solid #e9d5ff;border-radius:26px;padding:30px;box-shadow:0 22px 60px rgba(124,58,237,.14)}h1{margin-top:0}.out{display:flex;gap:9px}.out input{flex:1;padding:15px;border:1.5px solid #ddd6fe;border-radius:14px;font-family:Consolas,monospace;font-size:1.05rem}.out button{border:0;border-radius:14px;background:#7c3aed;color:white;font-weight:900;padding:0 18px;cursor:pointer}label{display:flex;justify-content:space-between;font-weight:800;margin-top:18px}input[type=range]{width:100%;accent-color:#7c3aed;margin-top:8px}.checks{display:grid;grid-template-columns:1fr 1fr;gap:10px;margin-top:16px}.checks label{justify-content:flex-start;font-weight:600}.gen{width:100%;margin-top:20px;border:0;border-radius:999px;padding:15px;background:linear-gradient(90deg,#7c3aed,#2563eb);color:white;font-weight:900;cursor:pointer}.meter{height:9px;background:#f3e8ff;border-radius:99px;overflow:hidden;margin-top:12px}.bar{height:100%;width:0;background:#7c3aed;transition:.3s}"
   },
   {
    "name": "script.js",
    "lang": "js",
    "code": "function pool(){var p='';if(upper.checked)p+='ABCDEFGHIJKLMNOPQRSTUVWXYZ';if(lower.checked)p+='abcdefghijklmnopqrstuvwxyz';if(digits.checked)p+='0123456789';if(symbols.checked)p+='!@#$%&*?';return p||'abc123';}\nfunction gen(){var chars=pool(),arr=new Uint32Array(Number(len.value)),outArr=[];crypto.getRandomValues(arr);for(var i=0;i<arr.length;i++)outArr.push(chars[arr[i]%chars.length]);var val=outArr.join('');out.value=val;var bits=Math.round(val.length*Math.log2(chars.length));bar.style.width=Math.min(100,bits)+'%;';bar.style.background=bits<50?'#ef4444':bits<80?'#f59e0b':'#22c55e';strength.textContent='≈ '+bits+' bits of entropy'+(bits>=80?' — strong ✓':'');}\ndocument.getElementById('gen').onclick=gen;len.oninput=function(){lenVal.textContent=len.value;gen();};\ndocument.getElementById('copy').onclick=function(){out.select();navigator.clipboard&&navigator.clipboard.writeText(out.value);};\ngen();"
   }
  ],
  "howto": "Uses crypto.getRandomValues — never Math.random for secrets. Add memorable-word mode for passphrases.",
  "featured": true
 },
 {
  "id": "file-dropzone",
  "title": "Drag & Drop File Zone",
  "category": "Forms & Inputs",
  "desc": "Drag-and-drop uploads with instant image previews — the same zone every SaaS product needs.",
  "icon": "📁",
  "difficulty": "Intermediate",
  "tags": [
   "upload",
   "drag-drop",
   "files",
   "preview"
  ],
  "stacks": [
   "html"
  ],
  "preview": "<!DOCTYPE html>\n<html lang=\"en\"><head><meta charset=\"UTF-8\"><meta name=\"viewport\" content=\"width=device-width, initial-scale=1.0\">\n<title>File Dropzone</title><style>\n*{box-sizing:border-box}body{margin:0;font-family:Inter,system-ui,sans-serif;background:#f8fafc;color:#0f172a;padding:28px}main{max-width:760px;margin:auto;text-align:center}h1{margin-top:0}.zone{border:3px dashed #93c5fd;background:white;border-radius:24px;padding:44px 20px;cursor:pointer}.zone.over{background:#dbeafe;border-color:#2563eb}.grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(150px,1fr));gap:12px;margin-top:18px}.item{background:white;border:1px solid #e2e8f0;border-radius:16px;padding:10px}.item img{width:100%;height:110px;object-fit:cover;border-radius:11px}.item p{margin:8px 0 0;font-size:.82rem;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}\n</style></head><body><main><h1>📁 Dropzone</h1><p>Drag files anywhere, click to browse. Images preview instantly; everything stays local.</p><div class=\"zone\" id=\"zone\">⬆ Drop files here<br><small>or click to browse</small></div><input type=\"file\" id=\"file\" multiple hidden><div class=\"grid\" id=\"grid\"></div></main><script>\nvar zone=document.getElementById('zone');\nzone.onclick=function(){file.click()};\n['dragenter','dragover'].forEach(function(ev){zone.addEventListener(ev,function(e){e.preventDefault();zone.classList.add('over')})});\n['dragleave','drop'].forEach(function(ev){zone.addEventListener(ev,function(e){e.preventDefault();zone.classList.remove('over')})});\nzone.addEventListener('drop',function(e){addFiles(e.dataTransfer.files)});\nfile.addEventListener('change',function(){addFiles(file.files)});\nfunction addFiles(list){Array.from(list).forEach(function(f){var d=document.createElement('div');d.className='item';if(f.type.startsWith('image/')){var im=document.createElement('img');im.src=URL.createObjectURL(f);d.appendChild(im);}else{var icon=document.createElement('div');icon.style.cssText='height:110px;display:grid;place-items:center;font-size:2.4rem;background:#f1f5f9;border-radius:11px';icon.textContent='📄';d.appendChild(icon);}var p=document.createElement('p');p.textContent=f.name+' · '+Math.max(1,Math.round(f.size/1024))+' KB';p.title=f.name;d.appendChild(p);grid.appendChild(d);});}\n</script></body></html>",
  "previewHeight": 560,
  "files": [
   {
    "name": "index.html",
    "lang": "html",
    "code": "<body><main><h1>📁 Dropzone</h1><p>Drag files anywhere, click to browse. Images preview instantly; everything stays local.</p><div class=\"zone\" id=\"zone\">⬆ Drop files here<br><small>or click to browse</small></div><input type=\"file\" id=\"file\" multiple hidden><div class=\"grid\" id=\"grid\"></div></main>"
   },
   {
    "name": "style.css",
    "lang": "css",
    "code": "*{box-sizing:border-box}body{margin:0;font-family:Inter,system-ui,sans-serif;background:#f8fafc;color:#0f172a;padding:28px}main{max-width:760px;margin:auto;text-align:center}h1{margin-top:0}.zone{border:3px dashed #93c5fd;background:white;border-radius:24px;padding:44px 20px;cursor:pointer}.zone.over{background:#dbeafe;border-color:#2563eb}.grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(150px,1fr));gap:12px;margin-top:18px}.item{background:white;border:1px solid #e2e8f0;border-radius:16px;padding:10px}.item img{width:100%;height:110px;object-fit:cover;border-radius:11px}.item p{margin:8px 0 0;font-size:.82rem;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}"
   },
   {
    "name": "script.js",
    "lang": "js",
    "code": "var zone=document.getElementById('zone');\nzone.onclick=function(){file.click()};\n['dragenter','dragover'].forEach(function(ev){zone.addEventListener(ev,function(e){e.preventDefault();zone.classList.add('over')})});\n['dragleave','drop'].forEach(function(ev){zone.addEventListener(ev,function(e){e.preventDefault();zone.classList.remove('over')})});\nzone.addEventListener('drop',function(e){addFiles(e.dataTransfer.files)});\nfile.addEventListener('change',function(){addFiles(file.files)});\nfunction addFiles(list){Array.from(list).forEach(function(f){var d=document.createElement('div');d.className='item';if(f.type.startsWith('image/')){var im=document.createElement('img');im.src=URL.createObjectURL(f);d.appendChild(im);}else{var icon=document.createElement('div');icon.style.cssText='height:110px;display:grid;place-items:center;font-size:2.4rem;background:#f1f5f9;border-radius:11px';icon.textContent='📄';d.appendChild(icon);}var p=document.createElement('p');p.textContent=f.name+' · '+Math.max(1,Math.round(f.size/1024))+' KB';p.title=f.name;d.appendChild(p);grid.appendChild(d);});}"
   }
  ],
  "howto": "Previews are local object URLs. For production, POST files with progress (XHR/fetch) and validate type/size server-side.",
  "featured": true
 },
 {
  "id": "infinite-scroll",
  "title": "Infinite Scroll List",
  "category": "JavaScript Utilities",
  "desc": "IntersectionObserver-powered endless list with a loading/end state.",
  "icon": "♾️",
  "difficulty": "Intermediate",
  "tags": [
   "infinite-scroll",
   "observer",
   "pagination",
   "performance"
  ],
  "stacks": [
   "html"
  ],
  "preview": "<!DOCTYPE html>\n<html lang=\"en\"><head><meta charset=\"UTF-8\"><meta name=\"viewport\" content=\"width=device-width, initial-scale=1.0\">\n<title>Infinite List</title><style>\n*{box-sizing:border-box}body{margin:0;font-family:Inter,system-ui,sans-serif;background:#fffbeb;color:#451a03;padding:26px}.wrap{max-width:720px;margin:auto}h1{margin-top:0}.card{background:white;border:1px solid #fde68a;border-radius:18px;padding:18px;margin:12px 0;display:flex;gap:14px;align-items:center}.num{width:52px;height:52px;flex:none;display:grid;place-items:center;border-radius:16px;background:#f59e0b;color:#451a03;font-weight:900}.card h3{margin:0}.card p{margin:3px 0 0;color:#78716c}.status{text-align:center;color:#b45309;font-weight:800;padding:18px}\n</style></head><body><div class=\"wrap\"><h1>♾️ Infinite Scroll List</h1><p>Scroll down — more items load automatically via IntersectionObserver.</p><div id=\"list\"></div><div class=\"status\" id=\"status\">Loading…</div><div id=\"sentinel\"></div></div><script>\nvar count=0,done=false,list=document.getElementById('list'),status=document.getElementById('status');\nfunction load(){if(done)return;status.textContent='Loading more…';setTimeout(function(){for(var i=0;i<8;i++){count++;var d=document.createElement('div');d.className='card';d.innerHTML='<div class=\"num\">'+count+'</div><div><h3>Item '+count+'</h3><p>Loaded in batches of 8 — no pagination buttons needed.</p></div>';list.appendChild(d);}status.textContent=count>=80?'✓ All 80 items loaded':'Scroll for more…';if(count>=80)done=true;},450);}\nvar obs=new IntersectionObserver(function(es){if(es[0].isIntersecting)load();},{threshold:.1});\nobs.observe(document.getElementById('sentinel'));load();\n</script></body></html>",
  "previewHeight": 640,
  "files": [
   {
    "name": "index.html",
    "lang": "html",
    "code": "<body><div class=\"wrap\"><h1>♾️ Infinite Scroll List</h1><p>Scroll down — more items load automatically via IntersectionObserver.</p><div id=\"list\"></div><div class=\"status\" id=\"status\">Loading…</div><div id=\"sentinel\"></div></div>"
   },
   {
    "name": "style.css",
    "lang": "css",
    "code": "*{box-sizing:border-box}body{margin:0;font-family:Inter,system-ui,sans-serif;background:#fffbeb;color:#451a03;padding:26px}.wrap{max-width:720px;margin:auto}h1{margin-top:0}.card{background:white;border:1px solid #fde68a;border-radius:18px;padding:18px;margin:12px 0;display:flex;gap:14px;align-items:center}.num{width:52px;height:52px;flex:none;display:grid;place-items:center;border-radius:16px;background:#f59e0b;color:#451a03;font-weight:900}.card h3{margin:0}.card p{margin:3px 0 0;color:#78716c}.status{text-align:center;color:#b45309;font-weight:800;padding:18px}"
   },
   {
    "name": "script.js",
    "lang": "js",
    "code": "var count=0,done=false,list=document.getElementById('list'),status=document.getElementById('status');\nfunction load(){if(done)return;status.textContent='Loading more…';setTimeout(function(){for(var i=0;i<8;i++){count++;var d=document.createElement('div');d.className='card';d.innerHTML='<div class=\"num\">'+count+'</div><div><h3>Item '+count+'</h3><p>Loaded in batches of 8 — no pagination buttons needed.</p></div>';list.appendChild(d);}status.textContent=count>=80?'✓ All 80 items loaded':'Scroll for more…';if(count>=80)done=true;},450);}\nvar obs=new IntersectionObserver(function(es){if(es[0].isIntersecting)load();},{threshold:.1});\nobs.observe(document.getElementById('sentinel'));load();"
   }
  ],
  "howto": "Swap load() for your API call and keep a loading guard so requests never overlap.",
  "featured": true
 },
 {
  "id": "toast-system",
  "title": "Toast Notification System",
  "category": "UI Components",
  "desc": "Stacked success/error/warning/info toasts with auto-dismiss — a reusable notify() helper.",
  "icon": "🔔",
  "difficulty": "Beginner",
  "tags": [
   "toast",
   "notifications",
   "feedback"
  ],
  "stacks": [
   "html"
  ],
  "preview": "<!DOCTYPE html>\n<html lang=\"en\"><head><meta charset=\"UTF-8\"><meta name=\"viewport\" content=\"width=device-width, initial-scale=1.0\">\n<title>Toast System</title><style>\n*{box-sizing:border-box}body{margin:0;min-height:100vh;display:grid;place-items:center;background:#f0f9ff;font-family:Inter,system-ui,sans-serif;color:#0c4a6e;padding:22px;text-align:center}.row{display:flex;gap:10px;flex-wrap:wrap;justify-content:center;margin-top:22px}button{border:0;border-radius:999px;padding:14px 22px;font-weight:900;cursor:pointer;color:white}.s{background:#16a34a}.e{background:#dc2626}.w{background:#d97706}.i{background:#2563eb}.toasts{position:fixed;right:18px;bottom:18px;display:grid;gap:10px;z-index:10}.toast{min-width:260px;max-width:340px;text-align:left;color:white;border-radius:16px;padding:15px 17px;font-weight:800;box-shadow:0 16px 40px rgba(0,0,0,.2);animation:in .25s ease}.toast small{display:block;font-weight:500;opacity:.85;margin-top:3px}.toast.success{background:#15803d}.toast.error{background:#b91c1c}.toast.warn{background:#b45309}.toast.info{background:#1d4ed8}@keyframes in{from{transform:translateX(30px);opacity:0}}\n</style></head><body><main><h1>🔔 Toast Notifications</h1><p>Stacked, auto-dismissing toasts with types and messages.</p><div class=\"row\"><button class=\"s\" data-type=\"success\">Success</button><button class=\"e\" data-type=\"error\">Error</button><button class=\"w\" data-type=\"warn\">Warning</button><button class=\"i\" data-type=\"info\">Info</button></div><div class=\"toasts\" id=\"toasts\"></div></main><script>\nvar examples={success:['Saved successfully','Your changes are live.'],error:['Something went wrong','Please try again in a moment.'],warn:['Storage almost full','You have used 92% of your quota.'],info:['New version available','Refresh to get the latest features.']};\nfunction toast(type){var t=document.createElement('div');t.className='toast '+type;t.innerHTML=examples[type][0]+'<small>'+examples[type][1]+'</small>';toasts.appendChild(t);setTimeout(function(){t.style.opacity='0';t.style.transition='.3s';setTimeout(function(){t.remove()},320)},3200);}\ndocument.querySelectorAll('button[data-type]').forEach(function(b){b.onclick=function(){toast(b.dataset.type)}});\ntoast('success');\n</script></body></html>",
  "previewHeight": 520,
  "files": [
   {
    "name": "index.html",
    "lang": "html",
    "code": "<body><main><h1>🔔 Toast Notifications</h1><p>Stacked, auto-dismissing toasts with types and messages.</p><div class=\"row\"><button class=\"s\" data-type=\"success\">Success</button><button class=\"e\" data-type=\"error\">Error</button><button class=\"w\" data-type=\"warn\">Warning</button><button class=\"i\" data-type=\"info\">Info</button></div><div class=\"toasts\" id=\"toasts\"></div></main>"
   },
   {
    "name": "style.css",
    "lang": "css",
    "code": "*{box-sizing:border-box}body{margin:0;min-height:100vh;display:grid;place-items:center;background:#f0f9ff;font-family:Inter,system-ui,sans-serif;color:#0c4a6e;padding:22px;text-align:center}.row{display:flex;gap:10px;flex-wrap:wrap;justify-content:center;margin-top:22px}button{border:0;border-radius:999px;padding:14px 22px;font-weight:900;cursor:pointer;color:white}.s{background:#16a34a}.e{background:#dc2626}.w{background:#d97706}.i{background:#2563eb}.toasts{position:fixed;right:18px;bottom:18px;display:grid;gap:10px;z-index:10}.toast{min-width:260px;max-width:340px;text-align:left;color:white;border-radius:16px;padding:15px 17px;font-weight:800;box-shadow:0 16px 40px rgba(0,0,0,.2);animation:in .25s ease}.toast small{display:block;font-weight:500;opacity:.85;margin-top:3px}.toast.success{background:#15803d}.toast.error{background:#b91c1c}.toast.warn{background:#b45309}.toast.info{background:#1d4ed8}@keyframes in{from{transform:translateX(30px);opacity:0}}"
   },
   {
    "name": "script.js",
    "lang": "js",
    "code": "var examples={success:['Saved successfully','Your changes are live.'],error:['Something went wrong','Please try again in a moment.'],warn:['Storage almost full','You have used 92% of your quota.'],info:['New version available','Refresh to get the latest features.']};\nfunction toast(type){var t=document.createElement('div');t.className='toast '+type;t.innerHTML=examples[type][0]+'<small>'+examples[type][1]+'</small>';toasts.appendChild(t);setTimeout(function(){t.style.opacity='0';t.style.transition='.3s';setTimeout(function(){t.remove()},320)},3200);}\ndocument.querySelectorAll('button[data-type]').forEach(function(b){b.onclick=function(){toast(b.dataset.type)}});\ntoast('success');"
   }
  ],
  "howto": "Wrap toast(type,title,message) as your global notify() and call it after every API response.",
  "featured": true
 },
 {
  "id": "theme-toggle",
  "title": "Dark / Light Mode Toggle",
  "category": "UI Components",
  "desc": "Persisted theme switch with CSS variables — the pattern behind every modern site toggle.",
  "icon": "🌗",
  "difficulty": "Beginner",
  "tags": [
   "dark-mode",
   "theme",
   "toggle",
   "localstorage"
  ],
  "stacks": [
   "html"
  ],
  "preview": "<!DOCTYPE html>\n<html lang=\"en\"><head><meta charset=\"UTF-8\"><meta name=\"viewport\" content=\"width=device-width, initial-scale=1.0\">\n<title>Theme Toggle</title><style>\n*{box-sizing:border-box}body{margin:0;font-family:Inter,system-ui,sans-serif;transition:background .3s,color .3s;background:#f8fafc;color:#0f172a;padding:34px}body.dark{background:#0f172a;color:#e2e8f0}.card{max-width:620px;margin:auto;background:var(--card,#fff);border:1px solid var(--line,#e2e8f0);border-radius:24px;padding:28px;box-shadow:0 20px 50px rgba(15,23,42,.1)}body.dark .card{background:#1e293b;border-color:#334155}button{border:0;border-radius:999px;padding:13px 22px;font-weight:900;cursor:pointer;background:#2563eb;color:white}.hint{color:#64748b}body.dark .hint{color:#94a3b8}\n:root{--card:#fff;--line:#e2e8f0}\n</style></head><body><main class=\"card\"><h1>🌗 Theme Toggle</h1><p class=\"hint\">Click the button — your choice persists in localStorage and applies on reload.</p><button id=\"toggle\">Switch to dark 🌙</button><p id=\"state\"></p></main><script>\nfunction apply(theme){document.body.classList.toggle('dark',theme==='dark');toggle.textContent=theme==='dark'?'Switch to light ☀️':'Switch to dark 🌙';state.textContent='Current theme: '+theme;}\nvar saved=localStorage.getItem('demoTheme')||'light';apply(saved);\ntoggle.onclick=function(){var next=document.body.classList.contains('dark')?'light':'dark';localStorage.setItem('demoTheme',next);apply(next);};\n</script></body></html>",
  "previewHeight": 460,
  "files": [
   {
    "name": "index.html",
    "lang": "html",
    "code": "<body><main class=\"card\"><h1>🌗 Theme Toggle</h1><p class=\"hint\">Click the button — your choice persists in localStorage and applies on reload.</p><button id=\"toggle\">Switch to dark 🌙</button><p id=\"state\"></p></main>"
   },
   {
    "name": "style.css",
    "lang": "css",
    "code": "*{box-sizing:border-box}body{margin:0;font-family:Inter,system-ui,sans-serif;transition:background .3s,color .3s;background:#f8fafc;color:#0f172a;padding:34px}body.dark{background:#0f172a;color:#e2e8f0}.card{max-width:620px;margin:auto;background:var(--card,#fff);border:1px solid var(--line,#e2e8f0);border-radius:24px;padding:28px;box-shadow:0 20px 50px rgba(15,23,42,.1)}body.dark .card{background:#1e293b;border-color:#334155}button{border:0;border-radius:999px;padding:13px 22px;font-weight:900;cursor:pointer;background:#2563eb;color:white}.hint{color:#64748b}body.dark .hint{color:#94a3b8}\n:root{--card:#fff;--line:#e2e8f0}"
   },
   {
    "name": "script.js",
    "lang": "js",
    "code": "function apply(theme){document.body.classList.toggle('dark',theme==='dark');toggle.textContent=theme==='dark'?'Switch to light ☀️':'Switch to dark 🌙';state.textContent='Current theme: '+theme;}\nvar saved=localStorage.getItem('demoTheme')||'light';apply(saved);\ntoggle.onclick=function(){var next=document.body.classList.contains('dark')?'light':'dark';localStorage.setItem('demoTheme',next);apply(next);};"
   }
  ],
  "howto": "Move theme vars to your global stylesheet and apply the class on <html> to avoid a flash on load.",
  "featured": false
 },
 {
  "id": "api-tester",
  "title": "REST API Tester",
  "category": "Developer Tools",
  "desc": "Send GET/POST requests and inspect status, timing and JSON right in the page.",
  "icon": "🌐",
  "difficulty": "Intermediate",
  "tags": [
   "api",
   "fetch",
   "rest",
   "tester"
  ],
  "stacks": [
   "html"
  ],
  "preview": "<!DOCTYPE html>\n<html lang=\"en\"><head><meta charset=\"UTF-8\"><meta name=\"viewport\" content=\"width=device-width, initial-scale=1.0\">\n<title>API Tester</title><style>\n*{box-sizing:border-box}body{margin:0;font-family:Inter,system-ui,sans-serif;background:#fdf4ff;color:#581c87;padding:26px}main{max-width:860px;margin:auto}.card{background:white;border:1px solid #f5d0fe;border-radius:22px;padding:24px;box-shadow:0 18px 50px rgba(162,28,175,.12)}h1{margin-top:0}.row{display:flex;gap:9px;flex-wrap:wrap}select,input{flex:1;min-width:180px;padding:13px;border:1.5px solid #f5d0fe;border-radius:12px;font-size:1rem}button{border:0;background:#a21caf;color:white;border-radius:999px;padding:13px 22px;font-weight:900;cursor:pointer}pre{background:#1e1b2e;color:#e9d5ff;padding:18px;border-radius:16px;overflow:auto;max-height:380px}.meta{font-family:Consolas,monospace;color:#86198f}\n</style></head><body><main><div class=\"card\"><h1>🌐 API Tester</h1><p>Try a live request against JSONPlaceholder (free fake REST API).</p><div class=\"row\"><select id=\"method\"><option>GET</option><option>POST</option></select><input id=\"url\" value=\"https://jsonplaceholder.typicode.com/posts/1\"><button id=\"send\">Send</button></div><p class=\"meta\" id=\"meta\"></p><pre id=\"out\">Press Send…</pre></div></main><script>\ndocument.getElementById('send').onclick=async function(){meta.textContent='Sending…';out.textContent='';var start=Date.now();try{var opts={method:method.value};if(method.value==='POST'){opts.headers={'Content-Type':'application/json'};opts.body=JSON.stringify({title:'Hello from CodeKhazana',body:'demo',userId:1});}var r=await fetch(url.value,opts);var data=await r.json();meta.textContent=r.status+' · '+(Date.now()-start)+'ms';out.textContent=JSON.stringify(data,null,2);}catch(e){meta.textContent='Error';out.textContent=String(e);}};\n</script></body></html>",
  "previewHeight": 600,
  "files": [
   {
    "name": "index.html",
    "lang": "html",
    "code": "<body><main><div class=\"card\"><h1>🌐 API Tester</h1><p>Try a live request against JSONPlaceholder (free fake REST API).</p><div class=\"row\"><select id=\"method\"><option>GET</option><option>POST</option></select><input id=\"url\" value=\"https://jsonplaceholder.typicode.com/posts/1\"><button id=\"send\">Send</button></div><p class=\"meta\" id=\"meta\"></p><pre id=\"out\">Press Send…</pre></div></main>"
   },
   {
    "name": "style.css",
    "lang": "css",
    "code": "*{box-sizing:border-box}body{margin:0;font-family:Inter,system-ui,sans-serif;background:#fdf4ff;color:#581c87;padding:26px}main{max-width:860px;margin:auto}.card{background:white;border:1px solid #f5d0fe;border-radius:22px;padding:24px;box-shadow:0 18px 50px rgba(162,28,175,.12)}h1{margin-top:0}.row{display:flex;gap:9px;flex-wrap:wrap}select,input{flex:1;min-width:180px;padding:13px;border:1.5px solid #f5d0fe;border-radius:12px;font-size:1rem}button{border:0;background:#a21caf;color:white;border-radius:999px;padding:13px 22px;font-weight:900;cursor:pointer}pre{background:#1e1b2e;color:#e9d5ff;padding:18px;border-radius:16px;overflow:auto;max-height:380px}.meta{font-family:Consolas,monospace;color:#86198f}"
   },
   {
    "name": "script.js",
    "lang": "js",
    "code": "document.getElementById('send').onclick=async function(){meta.textContent='Sending…';out.textContent='';var start=Date.now();try{var opts={method:method.value};if(method.value==='POST'){opts.headers={'Content-Type':'application/json'};opts.body=JSON.stringify({title:'Hello from CodeKhazana',body:'demo',userId:1});}var r=await fetch(url.value,opts);var data=await r.json();meta.textContent=r.status+' · '+(Date.now()-start)+'ms';out.textContent=JSON.stringify(data,null,2);}catch(e){meta.textContent='Error';out.textContent=String(e);}};"
   }
  ],
  "howto": "Uses JSONPlaceholder (free). Point the URL at your own API to debug it from the browser console-free.",
  "featured": true
 },
 {
  "id": "file-upload-api",
  "title": "File Upload API (Multer)",
  "category": "Backend Starters",
  "desc": "Single-file upload endpoint with type/size limits, safe filenames and static serving.",
  "icon": "⬆️",
  "difficulty": "Intermediate",
  "tags": [
   "upload",
   "multer",
   "express",
   "files"
  ],
  "stacks": [
   "node"
  ],
  "preview": null,
  "previewHeight": 0,
  "files": [
   {
    "name": "server.js",
    "lang": "js",
    "code": "// File upload API with Multer + Express\n// npm i express multer cors\nconst express = require('express');\nconst multer = require('multer');\nconst path = require('path');\nconst fs = require('fs');\n\nconst app = express();\nconst uploadDir = path.join(__dirname, 'uploads');\nfs.mkdirSync(uploadDir, { recursive: true });\n\nconst storage = multer.diskStorage({\n  destination: (req, file, cb) => cb(null, uploadDir),\n  filename: (req, file, cb) => cb(null, Date.now() + '-' + file.originalname.replace(/[^a-zA-Z0-9.\\-_]/g, '_')),\n});\n\nconst upload = multer({\n  storage,\n  limits: { fileSize: 5 * 1024 * 1024 }, // 5 MB\n  fileFilter: (req, file, cb) => {\n    const ok = ['image/png', 'image/jpeg', 'image/webp', 'application/pdf'].includes(file.mimetype);\n    cb(ok ? null : new Error('Only PNG/JPG/WebP/PDF allowed'), ok);\n  },\n});\n\napp.post('/api/upload', upload.single('file'), (req, res) => {\n  if (!req.file) return res.status(400).json({ message: 'No file received' });\n  res.status(201).json({ url: '/uploads/' + req.file.filename, size: req.file.size });\n});\n\napp.use('/uploads', express.static(uploadDir));\napp.use((err, req, res, next) => res.status(400).json({ message: err.message }));\napp.listen(process.env.PORT || 5000, () => console.log('upload API running'));"
   },
   {
    "name": "package.json (deps)",
    "lang": "json",
    "code": "{\n  \"dependencies\": {\n    \"express\": \"^4.19.2\",\n    \"multer\": \"^1.4.5-lts.1\",\n    \"cors\": \"^2.8.5\"\n  }\n}"
   },
   {
    "name": "test-with-curl.txt",
    "lang": "bash",
    "code": "curl -F \"file=@photo.jpg\" http://localhost:5000/api/upload\n# form field name must be: file"
   }
  ],
  "howto": "npm i express multer cors → node server.js → POST multipart/form-data with field name \"file\". For production, store in S3/Cloudinary instead of disk.",
  "featured": false
 },
 {
  "id": "email-api",
  "title": "Contact Email API (Nodemailer)",
  "category": "Backend Starters",
  "desc": "Turn any contact form into real emails with SMTP + reply-to handling.",
  "icon": "✉️",
  "difficulty": "Intermediate",
  "tags": [
   "email",
   "nodemailer",
   "smtp",
   "express"
  ],
  "stacks": [
   "node"
  ],
  "preview": null,
  "previewHeight": 0,
  "files": [
   {
    "name": "server.js",
    "lang": "js",
    "code": "// Send email API with Nodemailer (Gmail/SMTP)\n// npm i express nodemailer cors dotenv\nconst express = require('express');\nconst nodemailer = require('nodemailer');\nrequire('dotenv').config();\n\nconst app = express();\napp.use(express.json());\n\nconst transporter = nodemailer.createTransport({\n  host: process.env.SMTP_HOST || 'smtp.gmail.com',\n  port: Number(process.env.SMTP_PORT || 587),\n  secure: false,\n  auth: { user: process.env.SMTP_USER, pass: process.env.SMTP_PASS }, // Gmail: use an App Password\n});\n\napp.post('/api/contact', async (req, res) => {\n  const { name, email, message } = req.body;\n  if (!name || !email || !message)\n    return res.status(400).json({ message: 'name, email and message are required' });\n  try {\n    await transporter.sendMail({\n      from: process.env.SMTP_USER,\n      to: process.env.SMTP_USER, // where messages land (your inbox)\n      replyTo: email,\n      subject: 'New message from ' + name,\n      text: message + '\\n\\nFrom: ' + email,\n    });\n    res.json({ message: 'Message sent' });\n  } catch (e) {\n    console.error(e);\n    res.status(500).json({ message: 'Could not send email' });\n  }\n});\n\napp.listen(process.env.PORT || 5000, () => console.log('mail API running'));"
   },
   {
    "name": ".env.example",
    "lang": "bash",
    "code": "PORT=5000\nSMTP_HOST=smtp.gmail.com\nSMTP_PORT=587\nSMTP_USER=you@gmail.com\nSMTP_PASS=your-16-char-app-password\n"
   },
   {
    "name": "package.json (deps)",
    "lang": "json",
    "code": "{\n  \"dependencies\": {\n    \"express\": \"^4.19.2\",\n    \"nodemailer\": \"^6.9.14\",\n    \"dotenv\": \"^16.4.5\"\n  }\n}"
   }
  ],
  "howto": "Gmail needs an App Password (Google account → Security → App passwords). POST JSON {name,email,message} to /api/contact.",
  "featured": false
 },
 {
  "id": "tailwind-navbar",
  "title": "Tailwind Navbar",
  "category": "Navigation",
  "desc": "Sticky glass navbar with mobile toggle — utility classes only, no custom CSS file.",
  "icon": "🌊",
  "difficulty": "Beginner",
  "tags": [
   "tailwind",
   "navbar",
   "navigation",
   "responsive"
  ],
  "stacks": [
   "tailwind"
  ],
  "preview": null,
  "previewHeight": 0,
  "files": [
   {
    "name": "navbar.html",
    "lang": "html",
    "code": "<!-- Requires Tailwind (CDN play or build) -->\n<nav class=\"sticky top-0 z-50 flex items-center gap-6 bg-white/80 backdrop-blur border-b border-slate-200 px-5 py-4\">\n  <a href=\"#\" class=\"text-lg font-black text-slate-900\">◆ Nova<span class=\"text-sky-600\">Dev</span></a>\n  <div class=\"ml-auto hidden md:flex items-center gap-6 text-slate-600 font-semibold\">\n    <a href=\"#\" class=\"hover:text-sky-600\">Home</a>\n    <a href=\"#\" class=\"hover:text-sky-600\">Features</a>\n    <a href=\"#\" class=\"hover:text-sky-600\">Pricing</a>\n    <a href=\"#\" class=\"rounded-full bg-slate-900 text-white px-5 py-2.5 hover:bg-sky-600\">Get started</a>\n  </div>\n  <button id=\"menuBtn\" class=\"ml-auto md:hidden text-2xl\" aria-label=\"Toggle menu\">☰</button>\n</nav>\n<div id=\"mobileMenu\" class=\"hidden md:hidden border-b border-slate-200 bg-white px-5 py-4 space-y-3 font-semibold text-slate-700\">\n  <a href=\"#\" class=\"block\">Home</a><a href=\"#\" class=\"block\">Features</a><a href=\"#\" class=\"block\">Pricing</a>\n</div>\n<script>\n  document.getElementById('menuBtn').addEventListener('click', () => {\n    document.getElementById('mobileMenu').classList.toggle('hidden');\n  });\n</script>"
   }
  ],
  "howto": "Include Tailwind (CDN script in <head> for demos, or your build). The toggle script is the only JS needed.",
  "featured": false
 },
 {
  "id": "react-product-card",
  "title": "React Product Card",
  "category": "Commerce UI",
  "desc": "Reusable product card component with typed props and an add-to-cart callback.",
  "icon": "⚛️",
  "difficulty": "Beginner",
  "tags": [
   "react",
   "card",
   "ecommerce",
   "component"
  ],
  "stacks": [
   "react"
  ],
  "preview": null,
  "previewHeight": 0,
  "files": [
   {
    "name": "ProductCard.jsx",
    "lang": "jsx",
    "code": "// ProductCard.jsx — reusable React card with add-to-cart callback\nexport default function ProductCard({ emoji, name, price, onAdd }) {\n  return (\n    <article style={{ background:'#fff', border:'1px solid #e2e8f0', borderRadius:20, padding:18, fontFamily:'Inter, system-ui, sans-serif' }}>\n      <div style={{ fontSize:44, textAlign:'center', background:'#f8fafc', borderRadius:14, padding:'22px 0' }}>{emoji}</div>\n      <h3 style={{ margin:'14px 0 4px', color:'#0f172a' }}>{name}</h3>\n      <p style={{ color:'#64748b', margin:'0 0 14px' }}>Free shipping · 1-year warranty</p>\n      <div style={{ display:'flex', justifyContent:'space-between', alignItems:'center' }}>\n        <strong style={{ color:'#0f172a' }}>₹{price.toLocaleString('en-IN')}</strong>\n        <button onClick={() => onAdd && onAdd(name)} style={{ border:0, background:'#f97316', color:'#fff', borderRadius:999, padding:'10px 16px', fontWeight:800, cursor:'pointer' }}>\n          Add +\n        </button>\n      </div>\n    </article>\n  );\n}\n\n// Usage in a page:\n// const [cart, setCart] = useState(0);\n// <ProductCard emoji=\"🎧\" name=\"Headphones\" price={2999} onAdd={(n)=>{ setCart(cart+1); console.log('added', n); }} />"
   }
  ],
  "howto": "Drop into any React app. Restyle with your CSS/Tailwind by swapping the style objects for classNames.",
  "featured": false
 },
 {
  "id": "portfolio-hero",
  "title": "Portfolio Hero Section",
  "category": "Landing Sections",
  "desc": "Avatar, role, bio, skill pills and CTA — the top fold of a developer portfolio.",
  "icon": "🧑‍💻",
  "difficulty": "Beginner",
  "tags": [
   "portfolio",
   "hero",
   "profile"
  ],
  "stacks": [
   "html"
  ],
  "preview": "<!DOCTYPE html>\n<html lang=\"en\"><head><meta charset=\"UTF-8\"><meta name=\"viewport\" content=\"width=device-width, initial-scale=1.0\">\n<title>Portfolio Hero</title><style>\n*{box-sizing:border-box}body{margin:0;font-family:Inter,system-ui,sans-serif;background:#0b1020;color:#e5e7eb}.hero{padding:70px 24px;text-align:center;background:radial-gradient(600px 320px at 50% 0%,#1d4ed8,transparent 65%)}.avatar{width:110px;height:110px;margin:auto;border-radius:50%;display:grid;place-items:center;font-size:3rem;background:linear-gradient(135deg,#2563eb,#9333ea);border:4px solid #93c5fd}h1{color:white;font-size:clamp(2rem,6vw,3.4rem);margin:20px 0 6px}.role{color:#93c5fd;font-weight:800;letter-spacing:.14em}.bio{color:#a5b4c8;max-width:560px;margin:16px auto 26px;line-height:1.65}.skills{display:flex;gap:9px;justify-content:center;flex-wrap:wrap}.skills span{background:#1e293b;border:1px solid #334155;border-radius:999px;padding:8px 14px;font-size:.85rem;font-weight:700}.cta{margin-top:28px;display:inline-block;background:#2563eb;color:white;text-decoration:none;font-weight:900;border-radius:999px;padding:15px 28px}\n</style></head><body><section class=\"hero\"><div class=\"avatar\">🧑‍💻</div><h1>Hi, I'm Atharva 👋</h1><div class=\"role\">FULL-STACK DEVELOPER</div><p class=\"bio\">I build fast, friendly web apps with JavaScript, React and Node — from college tools to production dashboards.</p><div class=\"skills\"><span>JavaScript</span><span>React</span><span>Node.js</span><span>MongoDB</span><span>Python</span></div><br><a class=\"cta\" href=\"#\">See my work ↓</a></section><script></script></body></html>",
  "previewHeight": 560,
  "files": [
   {
    "name": "index.html",
    "lang": "html",
    "code": "<body><section class=\"hero\"><div class=\"avatar\">🧑‍💻</div><h1>Hi, I'm Atharva 👋</h1><div class=\"role\">FULL-STACK DEVELOPER</div><p class=\"bio\">I build fast, friendly web apps with JavaScript, React and Node — from college tools to production dashboards.</p><div class=\"skills\"><span>JavaScript</span><span>React</span><span>Node.js</span><span>MongoDB</span><span>Python</span></div><br><a class=\"cta\" href=\"#\">See my work ↓</a></section>"
   },
   {
    "name": "style.css",
    "lang": "css",
    "code": "*{box-sizing:border-box}body{margin:0;font-family:Inter,system-ui,sans-serif;background:#0b1020;color:#e5e7eb}.hero{padding:70px 24px;text-align:center;background:radial-gradient(600px 320px at 50% 0%,#1d4ed8,transparent 65%)}.avatar{width:110px;height:110px;margin:auto;border-radius:50%;display:grid;place-items:center;font-size:3rem;background:linear-gradient(135deg,#2563eb,#9333ea);border:4px solid #93c5fd}h1{color:white;font-size:clamp(2rem,6vw,3.4rem);margin:20px 0 6px}.role{color:#93c5fd;font-weight:800;letter-spacing:.14em}.bio{color:#a5b4c8;max-width:560px;margin:16px auto 26px;line-height:1.65}.skills{display:flex;gap:9px;justify-content:center;flex-wrap:wrap}.skills span{background:#1e293b;border:1px solid #334155;border-radius:999px;padding:8px 14px;font-size:.85rem;font-weight:700}.cta{margin-top:28px;display:inline-block;background:#2563eb;color:white;text-decoration:none;font-weight:900;border-radius:999px;padding:15px 28px}"
   }
  ],
  "howto": "Swap emoji avatar for your photo, update skills/bio, link the CTA to #projects.",
  "featured": false
 },
 {
  "id": "testimonials",
  "title": "Testimonials Carousel",
  "category": "UI Components",
  "desc": "Auto-rotating testimonial cards with manual controls and dot navigation.",
  "icon": "💬",
  "difficulty": "Intermediate",
  "tags": [
   "testimonials",
   "carousel",
   "slider",
   "autoplay"
  ],
  "stacks": [
   "html"
  ],
  "preview": "<!DOCTYPE html>\n<html lang=\"en\"><head><meta charset=\"UTF-8\"><meta name=\"viewport\" content=\"width=device-width, initial-scale=1.0\">\n<title>Testimonials</title><style>\n*{box-sizing:border-box}body{margin:0;font-family:Inter,system-ui,sans-serif;background:linear-gradient(135deg,#fffbeb,#fdf2f8);color:#451a03;padding:40px 20px;text-align:center}.wrap{max-width:680px;margin:auto}.card{background:white;border:1px solid #fde68a;border-radius:26px;padding:34px 28px;box-shadow:0 22px 55px rgba(245,158,11,.15)}.stars{color:#f59e0b;font-size:1.3rem;letter-spacing:3px}blockquote{font-size:1.25rem;line-height:1.6;margin:16px 0}.person{display:flex;gap:12px;align-items:center;justify-content:center}.face{width:52px;height:52px;border-radius:50%;background:linear-gradient(135deg,#f59e0b,#ec4899);display:grid;place-items:center;font-size:1.4rem}.person div{text-align:left}.person b{display:block}.person span{color:#78716c;font-size:.88rem}.dots{display:flex;gap:8px;justify-content:center;margin-top:20px}.dots button{width:11px;height:11px;border-radius:50%;border:0;background:#fcd34d;cursor:pointer;padding:0}.dots button.active{background:#d97706;transform:scale(1.25)}.nav{margin-top:18px;display:flex;gap:10px;justify-content:center}.nav button{border:1px solid #fde68a;background:white;border-radius:999px;padding:11px 18px;font-weight:900;cursor:pointer}\n</style></head><body><main class=\"wrap\"><h1>💬 Loved by learners</h1><div class=\"card\"><div class=\"stars\">★★★★★</div><blockquote id=\"quote\"></blockquote><div class=\"person\"><div class=\"face\" id=\"face\"></div><div><b id=\"name\"></b><span id=\"role\"></span></div></div><div class=\"dots\" id=\"dots\"></div><div class=\"nav\"><button id=\"prev\">← Prev</button><button id=\"next\">Next →</button></div></div></main><script>\nvar data=[['“This site saved my project deadline. Every snippet just worked.”','PS','Priya Sharma','BCA Student · Pune'],['“The JWT starter is exactly what I needed for my final-year project.”','RV','Rahul Verma','Full-Stack Learner'],['“Clean code, honest notes, zero fluff. Bookmarked forever.”','AK','Ananya Kapoor','Frontend Developer']];\nvar i=0,timer;\nfunction show(n){i=(n+data.length)%data.length;quote.textContent=data[i][0];face.textContent=data[i][1];name.textContent=data[i][2];role.textContent=data[i][3];document.querySelectorAll('.dots button').forEach(function(d,j){d.classList.toggle('active',j===i)});}\ndata.forEach(function(_,j){var b=document.createElement('button');b.onclick=function(){show(j);restart()};dots.appendChild(b);});\nfunction restart(){clearInterval(timer);timer=setInterval(function(){show(i+1)},4000);}\ndocument.getElementById('next').onclick=function(){show(i+1);restart();};\ndocument.getElementById('prev').onclick=function(){show(i-1);restart();};\nshow(0);restart();\n</script></body></html>",
  "previewHeight": 600,
  "files": [
   {
    "name": "index.html",
    "lang": "html",
    "code": "<body><main class=\"wrap\"><h1>💬 Loved by learners</h1><div class=\"card\"><div class=\"stars\">★★★★★</div><blockquote id=\"quote\"></blockquote><div class=\"person\"><div class=\"face\" id=\"face\"></div><div><b id=\"name\"></b><span id=\"role\"></span></div></div><div class=\"dots\" id=\"dots\"></div><div class=\"nav\"><button id=\"prev\">← Prev</button><button id=\"next\">Next →</button></div></div></main>"
   },
   {
    "name": "style.css",
    "lang": "css",
    "code": "*{box-sizing:border-box}body{margin:0;font-family:Inter,system-ui,sans-serif;background:linear-gradient(135deg,#fffbeb,#fdf2f8);color:#451a03;padding:40px 20px;text-align:center}.wrap{max-width:680px;margin:auto}.card{background:white;border:1px solid #fde68a;border-radius:26px;padding:34px 28px;box-shadow:0 22px 55px rgba(245,158,11,.15)}.stars{color:#f59e0b;font-size:1.3rem;letter-spacing:3px}blockquote{font-size:1.25rem;line-height:1.6;margin:16px 0}.person{display:flex;gap:12px;align-items:center;justify-content:center}.face{width:52px;height:52px;border-radius:50%;background:linear-gradient(135deg,#f59e0b,#ec4899);display:grid;place-items:center;font-size:1.4rem}.person div{text-align:left}.person b{display:block}.person span{color:#78716c;font-size:.88rem}.dots{display:flex;gap:8px;justify-content:center;margin-top:20px}.dots button{width:11px;height:11px;border-radius:50%;border:0;background:#fcd34d;cursor:pointer;padding:0}.dots button.active{background:#d97706;transform:scale(1.25)}.nav{margin-top:18px;display:flex;gap:10px;justify-content:center}.nav button{border:1px solid #fde68a;background:white;border-radius:999px;padding:11px 18px;font-weight:900;cursor:pointer}"
   },
   {
    "name": "script.js",
    "lang": "js",
    "code": "var data=[['“This site saved my project deadline. Every snippet just worked.”','PS','Priya Sharma','BCA Student · Pune'],['“The JWT starter is exactly what I needed for my final-year project.”','RV','Rahul Verma','Full-Stack Learner'],['“Clean code, honest notes, zero fluff. Bookmarked forever.”','AK','Ananya Kapoor','Frontend Developer']];\nvar i=0,timer;\nfunction show(n){i=(n+data.length)%data.length;quote.textContent=data[i][0];face.textContent=data[i][1];name.textContent=data[i][2];role.textContent=data[i][3];document.querySelectorAll('.dots button').forEach(function(d,j){d.classList.toggle('active',j===i)});}\ndata.forEach(function(_,j){var b=document.createElement('button');b.onclick=function(){show(j);restart()};dots.appendChild(b);});\nfunction restart(){clearInterval(timer);timer=setInterval(function(){show(i+1)},4000);}\ndocument.getElementById('next').onclick=function(){show(i+1);restart();};\ndocument.getElementById('prev').onclick=function(){show(i-1);restart();};\nshow(0);restart();"
   }
  ],
  "howto": "Edit the data array with real quotes. Autoplay pauses in spirit via restart() on manual navigation.",
  "featured": true
 },
 {
  "id": "donut-chart",
  "title": "Interactive Donut Chart",
  "category": "Dashboards & Layouts",
  "desc": "SVG donut chart driven by sliders — percentages and legend update live.",
  "icon": "🍩",
  "difficulty": "Intermediate",
  "tags": [
   "chart",
   "svg",
   "donut",
   "data-viz"
  ],
  "stacks": [
   "html"
  ],
  "preview": "<!DOCTYPE html>\n<html lang=\"en\"><head><meta charset=\"UTF-8\"><meta name=\"viewport\" content=\"width=device-width, initial-scale=1.0\">\n<title>Donut Chart</title><style>\n*{box-sizing:border-box}body{margin:0;font-family:Inter,system-ui,sans-serif;background:#f8fafc;color:#0f172a;padding:28px}main{max-width:760px;margin:auto;text-align:center}h1{margin-top:0}.card{background:white;border:1px solid #e2e8f0;border-radius:24px;padding:26px;display:grid;grid-template-columns:240px 1fr;gap:26px;align-items:center}@media(max-width:640px){.card{grid-template-columns:1fr}}svg{width:220px;height:220px}.legend{text-align:left;display:grid;gap:11px}.legend div{display:flex;gap:10px;align-items:center;font-weight:700}.dotc{width:14px;height:14px;border-radius:4px}input{width:100%}label{font-weight:800;display:block;margin:14px 0 6px;text-align:left}\n</style></head><body><main><h1>🍩 Expense Donut</h1><div class=\"card\"><svg id=\"pie\" viewBox=\"0 0 42 42\"></svg><div><div class=\"legend\" id=\"legend\"></div><label>Food ₹<span id=\"v0\"></span></label><input type=\"range\" id=\"r0\" min=\"0\" max=\"100\" value=\"40\"><label>Travel ₹<span id=\"v1\"></span></label><input type=\"range\" id=\"r1\" min=\"0\" max=\"100\" value=\"25\"><label>Shopping ₹<span id=\"v2\"></span></label><input type=\"range\" id=\"r2\" min=\"0\" max=\"100\" value=\"35\"></div></div></main><script>\nvar colors=['#ef4444','#3b82f6','#22c55e'],labels=['Food','Travel','Shopping'],vals=[40,25,35];\nfunction render(){var total=vals.reduce(function(a,b){return a+b},0)||1,off=25,svg='';\nvals.forEach(function(v,i){svg+='<circle cx=\"21\" cy=\"21\" r=\"15.9\" fill=\"none\" stroke=\"'+colors[i]+'\" stroke-width=\"7\" stroke-dasharray=\"'+(v/total*100)+' '+((1-v/total)*100)+'\" stroke-dashoffset=\"'+off+'\"/>';off-=v/total*100;});\npie.innerHTML=svg;\nlegend.innerHTML=vals.map(function(v,i){return '<div><span class=\"dotc\" style=\"background:'+colors[i]+'\"></span>'+labels[i]+' — '+Math.round(v/total*100)+'%</div>'}).join('');\nvals.forEach(function(v,i){document.getElementById('v'+i).textContent=v;});}\n[0,1,2].forEach(function(i){document.getElementById('r'+i).addEventListener('input',function(e){vals[i]=Number(e.target.value);render();});});\nrender();\n</script></body></html>",
  "previewHeight": 520,
  "files": [
   {
    "name": "index.html",
    "lang": "html",
    "code": "<body><main><h1>🍩 Expense Donut</h1><div class=\"card\"><svg id=\"pie\" viewBox=\"0 0 42 42\"></svg><div><div class=\"legend\" id=\"legend\"></div><label>Food ₹<span id=\"v0\"></span></label><input type=\"range\" id=\"r0\" min=\"0\" max=\"100\" value=\"40\"><label>Travel ₹<span id=\"v1\"></span></label><input type=\"range\" id=\"r1\" min=\"0\" max=\"100\" value=\"25\"><label>Shopping ₹<span id=\"v2\"></span></label><input type=\"range\" id=\"r2\" min=\"0\" max=\"100\" value=\"35\"></div></div></main>"
   },
   {
    "name": "style.css",
    "lang": "css",
    "code": "*{box-sizing:border-box}body{margin:0;font-family:Inter,system-ui,sans-serif;background:#f8fafc;color:#0f172a;padding:28px}main{max-width:760px;margin:auto;text-align:center}h1{margin-top:0}.card{background:white;border:1px solid #e2e8f0;border-radius:24px;padding:26px;display:grid;grid-template-columns:240px 1fr;gap:26px;align-items:center}@media(max-width:640px){.card{grid-template-columns:1fr}}svg{width:220px;height:220px}.legend{text-align:left;display:grid;gap:11px}.legend div{display:flex;gap:10px;align-items:center;font-weight:700}.dotc{width:14px;height:14px;border-radius:4px}input{width:100%}label{font-weight:800;display:block;margin:14px 0 6px;text-align:left}"
   },
   {
    "name": "script.js",
    "lang": "js",
    "code": "var colors=['#ef4444','#3b82f6','#22c55e'],labels=['Food','Travel','Shopping'],vals=[40,25,35];\nfunction render(){var total=vals.reduce(function(a,b){return a+b},0)||1,off=25,svg='';\nvals.forEach(function(v,i){svg+='<circle cx=\"21\" cy=\"21\" r=\"15.9\" fill=\"none\" stroke=\"'+colors[i]+'\" stroke-width=\"7\" stroke-dasharray=\"'+(v/total*100)+' '+((1-v/total)*100)+'\" stroke-dashoffset=\"'+off+'\"/>';off-=v/total*100;});\npie.innerHTML=svg;\nlegend.innerHTML=vals.map(function(v,i){return '<div><span class=\"dotc\" style=\"background:'+colors[i]+'\"></span>'+labels[i]+' — '+Math.round(v/total*100)+'%</div>'}).join('');\nvals.forEach(function(v,i){document.getElementById('v'+i).textContent=v;});}\n[0,1,2].forEach(function(i){document.getElementById('r'+i).addEventListener('input',function(e){vals[i]=Number(e.target.value);render();});});\nrender();"
   }
  ],
  "howto": "Dash-offset technique with stroke-dasharray. Feed real expense data into vals[] to reuse.",
  "featured": false
 },
 {
  "id": "forgot-password",
  "title": "Forgot Password Flow",
  "category": "Login & Auth",
  "desc": "Email step with sending state, success message and a 30s resend cooldown.",
  "icon": "🔑",
  "difficulty": "Beginner",
  "tags": [
   "forgot-password",
   "auth",
   "email",
   "form"
  ],
  "stacks": [
   "html"
  ],
  "preview": "<!DOCTYPE html>\n<html lang=\"en\"><head><meta charset=\"UTF-8\"><meta name=\"viewport\" content=\"width=device-width, initial-scale=1.0\">\n<title>Forgot Password</title><style>\n*{box-sizing:border-box}body{margin:0;min-height:100vh;display:grid;place-items:center;background:linear-gradient(135deg,#ecfeff,#ffedd5);font-family:Inter,system-ui,sans-serif;color:#164e63;padding:20px}.card{width:min(430px,100%);background:white;border-radius:26px;border:1px solid #a5f3fc;padding:34px;box-shadow:0 22px 60px rgba(8,145,178,.15)}h1{margin:0 0 8px}p{color:#64748b;line-height:1.6}input{width:100%;padding:15px;border:1.5px solid #a5f3fc;border-radius:14px;font-size:1rem;margin-top:16px}button{width:100%;margin-top:16px;border:0;border-radius:999px;padding:15px;background:#0891b2;color:white;font-weight:900;cursor:pointer}.msg{min-height:22px;font-weight:800;margin-top:12px;text-align:center}.ok{color:#059669}.bad{color:#dc2626}button:disabled{opacity:.55}\n</style></head><body><form class=\"card\" id=\"f\"><h1>🔑 Forgot password?</h1><p>Enter your account email and we’ll send a secure reset link (demo simulates the send).</p><input id=\"email\" type=\"email\" placeholder=\"you@example.com\"><button id=\"send\">Send reset link</button><p class=\"msg\" id=\"msg\"></p><p style=\"text-align:center;font-size:.88rem\">Remembered it? <a href=\"#\" style=\"color:#0891b2;font-weight:800\">Back to login</a></p></form><script>\nvar left=0,timer=null;\ndocument.getElementById('f').addEventListener('submit',function(e){e.preventDefault();var v=email.value.trim();if(!/^[^\\s@]+@[^\\s@]+\\.[^\\s@]+$/.test(v)){msg.className='msg bad';msg.textContent='Enter a valid email address.';return;}send.disabled=true;send.textContent='Sending…';msg.className='msg';msg.textContent='';\nsetTimeout(function(){msg.className='msg ok';msg.textContent='✓ Reset link sent to '+v+' (demo).';left=30;send.textContent='Resend in 30s';timer=setInterval(function(){left--;send.textContent=left>0?('Resend in '+left+'s'):'Send reset link';if(left<=0){clearInterval(timer);send.disabled=false;}},1000);},900);});\n</script></body></html>",
  "previewHeight": 540,
  "files": [
   {
    "name": "index.html",
    "lang": "html",
    "code": "<body><form class=\"card\" id=\"f\"><h1>🔑 Forgot password?</h1><p>Enter your account email and we’ll send a secure reset link (demo simulates the send).</p><input id=\"email\" type=\"email\" placeholder=\"you@example.com\"><button id=\"send\">Send reset link</button><p class=\"msg\" id=\"msg\"></p><p style=\"text-align:center;font-size:.88rem\">Remembered it? <a href=\"#\" style=\"color:#0891b2;font-weight:800\">Back to login</a></p></form>"
   },
   {
    "name": "style.css",
    "lang": "css",
    "code": "*{box-sizing:border-box}body{margin:0;min-height:100vh;display:grid;place-items:center;background:linear-gradient(135deg,#ecfeff,#ffedd5);font-family:Inter,system-ui,sans-serif;color:#164e63;padding:20px}.card{width:min(430px,100%);background:white;border-radius:26px;border:1px solid #a5f3fc;padding:34px;box-shadow:0 22px 60px rgba(8,145,178,.15)}h1{margin:0 0 8px}p{color:#64748b;line-height:1.6}input{width:100%;padding:15px;border:1.5px solid #a5f3fc;border-radius:14px;font-size:1rem;margin-top:16px}button{width:100%;margin-top:16px;border:0;border-radius:999px;padding:15px;background:#0891b2;color:white;font-weight:900;cursor:pointer}.msg{min-height:22px;font-weight:800;margin-top:12px;text-align:center}.ok{color:#059669}.bad{color:#dc2626}button:disabled{opacity:.55}"
   },
   {
    "name": "script.js",
    "lang": "js",
    "code": "var left=0,timer=null;\ndocument.getElementById('f').addEventListener('submit',function(e){e.preventDefault();var v=email.value.trim();if(!/^[^\\s@]+@[^\\s@]+\\.[^\\s@]+$/.test(v)){msg.className='msg bad';msg.textContent='Enter a valid email address.';return;}send.disabled=true;send.textContent='Sending…';msg.className='msg';msg.textContent='';\nsetTimeout(function(){msg.className='msg ok';msg.textContent='✓ Reset link sent to '+v+' (demo).';left=30;send.textContent='Resend in 30s';timer=setInterval(function(){left--;send.textContent=left>0?('Resend in '+left+'s'):'Send reset link';if(left<=0){clearInterval(timer);send.disabled=false;}},1000);},900);});"
   }
  ],
  "howto": "Wire send to POST /api/auth/forgot-password that creates a signed, expiring reset token.",
  "featured": true
 },
 {
  "id": "collapsible-sidebar",
  "title": "Collapsible Sidebar Layout",
  "category": "Dashboards & Layouts",
  "desc": "Icon-rail collapse toggle with labels that hide gracefully — classic SaaS shell pattern.",
  "icon": "🗂️",
  "difficulty": "Beginner",
  "tags": [
   "sidebar",
   "layout",
   "dashboard",
   "toggle"
  ],
  "stacks": [
   "html"
  ],
  "preview": "<!DOCTYPE html>\n<html lang=\"en\"><head><meta charset=\"UTF-8\"><meta name=\"viewport\" content=\"width=device-width, initial-scale=1.0\">\n<title>Collapsible Sidebar</title><style>\n*{box-sizing:border-box}body{margin:0;font-family:Inter,system-ui,sans-serif;background:#f1f5f9;color:#0f172a;display:flex;min-height:100vh}.side{width:240px;background:#0f172a;color:#cbd5e1;padding:22px 14px;transition:width .25s;overflow:hidden}.side.closed{width:68px}.brand{font-weight:900;color:white;font-size:1.15rem;padding:4px 10px 20px;white-space:nowrap}.side.closed .brand span,.side.closed .lbl{display:none}.nav a{display:flex;gap:12px;align-items:center;color:#cbd5e1;text-decoration:none;padding:12px;border-radius:11px;font-weight:700;white-space:nowrap}.nav a:hover,.nav a.active{background:#1e293b;color:white}main{flex:1;padding:28px}button.toggle{border:0;background:#2563eb;color:white;border-radius:999px;padding:12px 18px;font-weight:900;cursor:pointer}.card{background:white;border:1px solid #e2e8f0;border-radius:18px;padding:22px;margin-top:18px;line-height:1.65}\n</style></head><body><aside class=\"side\" id=\"side\"><div class=\"brand\">◆ <span>Studio</span></div><nav class=\"nav\"><a class=\"active\" href=\"#\">🏠 <span class=\"lbl\">Home</span></a><a href=\"#\">📁 <span class=\"lbl\">Projects</span></a><a href=\"#\">👥 <span class=\"lbl\">Team</span></a><a href=\"#\">⚙️ <span class=\"lbl\">Settings</span></a></nav></aside><main><button class=\"toggle\" id=\"toggle\">☰ Toggle sidebar</button><div class=\"card\"><h2>Collapsible sidebar demo</h2><p>Click toggle — labels hide and the sidebar shrinks to an icon rail, a pattern every SaaS dashboard uses.</p></div></main><script>\ndocument.getElementById('toggle').onclick=function(){side.classList.toggle('closed')};\n</script></body></html>",
  "previewHeight": 540,
  "files": [
   {
    "name": "index.html",
    "lang": "html",
    "code": "<body><aside class=\"side\" id=\"side\"><div class=\"brand\">◆ <span>Studio</span></div><nav class=\"nav\"><a class=\"active\" href=\"#\">🏠 <span class=\"lbl\">Home</span></a><a href=\"#\">📁 <span class=\"lbl\">Projects</span></a><a href=\"#\">👥 <span class=\"lbl\">Team</span></a><a href=\"#\">⚙️ <span class=\"lbl\">Settings</span></a></nav></aside><main><button class=\"toggle\" id=\"toggle\">☰ Toggle sidebar</button><div class=\"card\"><h2>Collapsible sidebar demo</h2><p>Click toggle — labels hide and the sidebar shrinks to an icon rail, a pattern every SaaS dashboard uses.</p></div></main>"
   },
   {
    "name": "style.css",
    "lang": "css",
    "code": "*{box-sizing:border-box}body{margin:0;font-family:Inter,system-ui,sans-serif;background:#f1f5f9;color:#0f172a;display:flex;min-height:100vh}.side{width:240px;background:#0f172a;color:#cbd5e1;padding:22px 14px;transition:width .25s;overflow:hidden}.side.closed{width:68px}.brand{font-weight:900;color:white;font-size:1.15rem;padding:4px 10px 20px;white-space:nowrap}.side.closed .brand span,.side.closed .lbl{display:none}.nav a{display:flex;gap:12px;align-items:center;color:#cbd5e1;text-decoration:none;padding:12px;border-radius:11px;font-weight:700;white-space:nowrap}.nav a:hover,.nav a.active{background:#1e293b;color:white}main{flex:1;padding:28px}button.toggle{border:0;background:#2563eb;color:white;border-radius:999px;padding:12px 18px;font-weight:900;cursor:pointer}.card{background:white;border:1px solid #e2e8f0;border-radius:18px;padding:22px;margin-top:18px;line-height:1.65}"
   },
   {
    "name": "script.js",
    "lang": "js",
    "code": "document.getElementById('toggle').onclick=function(){side.classList.toggle('closed')};"
   }
  ],
  "howto": "Persist the closed state in localStorage and highlight the active route from your router.",
  "featured": false
 },
 {
  "id": "tabs-component",
  "title": "Tabs Component",
  "category": "UI Components",
  "desc": "Accessible-feeling tab switcher with active pills and instant panel swaps.",
  "icon": "🗂️",
  "difficulty": "Beginner",
  "tags": [
   "tabs",
   "navigation",
   "ui"
  ],
  "stacks": [
   "html"
  ],
  "preview": "<!DOCTYPE html>\n<html lang=\"en\"><head><meta charset=\"UTF-8\"><meta name=\"viewport\" content=\"width=device-width, initial-scale=1.0\">\n<title>Tabs</title><style>\n*{box-sizing:border-box}body{margin:0;font-family:Inter,system-ui,sans-serif;background:#faf5ff;color:#3b0764;padding:32px}.wrap{max-width:760px;margin:auto}h1{text-align:center}.tabs{display:flex;gap:8px;justify-content:center;flex-wrap:wrap}.tab{border:1px solid #ddd6fe;background:white;border-radius:999px;padding:12px 20px;font-weight:900;cursor:pointer}.tab.active{background:#7c3aed;color:white;border-color:#7c3aed}.pane{display:none;background:white;border:1px solid #ede9fe;border-radius:22px;padding:26px;margin-top:18px;line-height:1.7}.pane.active{display:block}.pane h2{margin-top:0}\n</style></head><body><main class=\"wrap\"><h1>🗂️ Tabs</h1><div class=\"tabs\" role=\"tablist\"><button class=\"tab active\" data-pane=\"p1\">Overview</button><button class=\"tab\" data-pane=\"p2\">Specs</button><button class=\"tab\" data-pane=\"p3\">Reviews</button></div><section class=\"pane active\" id=\"p1\"><h2>Overview</h2><p>Tabs keep long pages scannable. This demo swaps panels instantly with one reusable click handler.</p></section><section class=\"pane\" id=\"p2\"><h2>Specs</h2><p>Vanilla JS, zero dependencies, keyboard-focusable buttons. Add arrow-key navigation for production a11y.</p></section><section class=\"pane\" id=\"p3\"><h2>Reviews</h2><p>★★★★★ — “Clean, fast, and exactly the component I needed.”</p></section></main><script>\ndocument.querySelectorAll('.tab').forEach(function(b){b.onclick=function(){document.querySelectorAll('.tab').forEach(function(x){x.classList.toggle('active',x===b)});document.querySelectorAll('.pane').forEach(function(p){p.classList.toggle('active',p.id===b.dataset.pane)});};});\n</script></body></html>",
  "previewHeight": 520,
  "files": [
   {
    "name": "index.html",
    "lang": "html",
    "code": "<body><main class=\"wrap\"><h1>🗂️ Tabs</h1><div class=\"tabs\" role=\"tablist\"><button class=\"tab active\" data-pane=\"p1\">Overview</button><button class=\"tab\" data-pane=\"p2\">Specs</button><button class=\"tab\" data-pane=\"p3\">Reviews</button></div><section class=\"pane active\" id=\"p1\"><h2>Overview</h2><p>Tabs keep long pages scannable. This demo swaps panels instantly with one reusable click handler.</p></section><section class=\"pane\" id=\"p2\"><h2>Specs</h2><p>Vanilla JS, zero dependencies, keyboard-focusable buttons. Add arrow-key navigation for production a11y.</p></section><section class=\"pane\" id=\"p3\"><h2>Reviews</h2><p>★★★★★ — “Clean, fast, and exactly the component I needed.”</p></section></main>"
   },
   {
    "name": "style.css",
    "lang": "css",
    "code": "*{box-sizing:border-box}body{margin:0;font-family:Inter,system-ui,sans-serif;background:#faf5ff;color:#3b0764;padding:32px}.wrap{max-width:760px;margin:auto}h1{text-align:center}.tabs{display:flex;gap:8px;justify-content:center;flex-wrap:wrap}.tab{border:1px solid #ddd6fe;background:white;border-radius:999px;padding:12px 20px;font-weight:900;cursor:pointer}.tab.active{background:#7c3aed;color:white;border-color:#7c3aed}.pane{display:none;background:white;border:1px solid #ede9fe;border-radius:22px;padding:26px;margin-top:18px;line-height:1.7}.pane.active{display:block}.pane h2{margin-top:0}"
   },
   {
    "name": "script.js",
    "lang": "js",
    "code": "document.querySelectorAll('.tab').forEach(function(b){b.onclick=function(){document.querySelectorAll('.tab').forEach(function(x){x.classList.toggle('active',x===b)});document.querySelectorAll('.pane').forEach(function(p){p.classList.toggle('active',p.id===b.dataset.pane)});};});"
   }
  ],
  "howto": "Add role=tablist/tab/tabpanel and arrow-key support for a fully ARIA-compliant version.",
  "featured": false
 },
 {
  "id": "gallery-lightbox",
  "title": "Gallery + Lightbox",
  "category": "UI Components",
  "desc": "Clickable gallery with keyboard-navigable lightbox. Swap emoji tiles for your photos.",
  "icon": "🖼️",
  "difficulty": "Intermediate",
  "tags": [
   "gallery",
   "lightbox",
   "images",
   "keyboard"
  ],
  "stacks": [
   "html"
  ],
  "preview": "<!DOCTYPE html>\n<html lang=\"en\"><head><meta charset=\"UTF-8\"><meta name=\"viewport\" content=\"width=device-width, initial-scale=1.0\">\n<title>Gallery Lightbox</title><style>\n*{box-sizing:border-box}body{margin:0;font-family:Inter,system-ui,sans-serif;background:#111827;color:#f9fafb;padding:28px}main{max-width:900px;margin:auto}h1{margin-top:0}.grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(180px,1fr));gap:13px}.thumb{height:150px;border-radius:18px;display:grid;place-items:center;font-size:3.4rem;cursor:pointer;border:0;transition:.2s}.thumb:hover{transform:scale(1.04)}.lb{position:fixed;inset:0;background:rgba(3,7,18,.92);display:none;place-items:center;z-index:5}.lb.show{display:grid}.box{text-align:center}.big{font-size:9rem;line-height:1}.box p{color:#d1d5db}.box button{margin:6px;border:0;border-radius:999px;padding:12px 20px;font-weight:900;cursor:pointer}.close{background:#ef4444;color:white}.navb{background:#374151;color:white}\n</style></head><body><main><h1>🖼️ Gallery + Lightbox</h1><p>Click any tile to open the lightbox. Arrow buttons and Escape work too.</p><div class=\"grid\" id=\"grid\"></div><div class=\"lb\" id=\"lb\"><div class=\"box\"><div class=\"big\" id=\"big\"></div><p id=\"cap\"></p><button class=\"navb\" id=\"prev\">← Prev</button><button class=\"close\" id=\"close\">✕ Close</button><button class=\"navb\" id=\"next\">Next →</button></div></div></main><script>\nvar items=[['🌄','Mountain sunrise','#f59e0b'],['🌊','Ocean waves','#0284c7'],['🌸','Spring blossom','#ec4899'],['🚀','Rocket launch','#7c3aed'],['🦊','Forest fox','#ea580c'],['🎈','Hot air balloons','#dc2626']];\nvar idx=0,grid=document.getElementById('grid');\nitems.forEach(function(it,i){var b=document.createElement('button');b.className='thumb';b.style.background=it[2];b.textContent=it[0];b.setAttribute('aria-label','Open '+it[1]);b.onclick=function(){open(i)};grid.appendChild(b);});\nfunction open(i){idx=(i+items.length)%items.length;big.textContent=items[idx][0];cap.textContent=items[idx][1]+' · '+(idx+1)+' / '+items.length;lb.classList.add('show');}\ndocument.getElementById('close').onclick=function(){lb.classList.remove('show')};\ndocument.getElementById('next').onclick=function(){open(idx+1)};\ndocument.getElementById('prev').onclick=function(){open(idx-1)};\nlb.addEventListener('click',function(e){if(e.target===lb)lb.classList.remove('show')});\ndocument.addEventListener('keydown',function(e){if(!lb.classList.contains('show'))return;if(e.key==='Escape')lb.classList.remove('show');if(e.key==='ArrowRight')open(idx+1);if(e.key==='ArrowLeft')open(idx-1);});\n</script></body></html>",
  "previewHeight": 600,
  "files": [
   {
    "name": "index.html",
    "lang": "html",
    "code": "<body><main><h1>🖼️ Gallery + Lightbox</h1><p>Click any tile to open the lightbox. Arrow buttons and Escape work too.</p><div class=\"grid\" id=\"grid\"></div><div class=\"lb\" id=\"lb\"><div class=\"box\"><div class=\"big\" id=\"big\"></div><p id=\"cap\"></p><button class=\"navb\" id=\"prev\">← Prev</button><button class=\"close\" id=\"close\">✕ Close</button><button class=\"navb\" id=\"next\">Next →</button></div></div></main>"
   },
   {
    "name": "style.css",
    "lang": "css",
    "code": "*{box-sizing:border-box}body{margin:0;font-family:Inter,system-ui,sans-serif;background:#111827;color:#f9fafb;padding:28px}main{max-width:900px;margin:auto}h1{margin-top:0}.grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(180px,1fr));gap:13px}.thumb{height:150px;border-radius:18px;display:grid;place-items:center;font-size:3.4rem;cursor:pointer;border:0;transition:.2s}.thumb:hover{transform:scale(1.04)}.lb{position:fixed;inset:0;background:rgba(3,7,18,.92);display:none;place-items:center;z-index:5}.lb.show{display:grid}.box{text-align:center}.big{font-size:9rem;line-height:1}.box p{color:#d1d5db}.box button{margin:6px;border:0;border-radius:999px;padding:12px 20px;font-weight:900;cursor:pointer}.close{background:#ef4444;color:white}.navb{background:#374151;color:white}"
   },
   {
    "name": "script.js",
    "lang": "js",
    "code": "var items=[['🌄','Mountain sunrise','#f59e0b'],['🌊','Ocean waves','#0284c7'],['🌸','Spring blossom','#ec4899'],['🚀','Rocket launch','#7c3aed'],['🦊','Forest fox','#ea580c'],['🎈','Hot air balloons','#dc2626']];\nvar idx=0,grid=document.getElementById('grid');\nitems.forEach(function(it,i){var b=document.createElement('button');b.className='thumb';b.style.background=it[2];b.textContent=it[0];b.setAttribute('aria-label','Open '+it[1]);b.onclick=function(){open(i)};grid.appendChild(b);});\nfunction open(i){idx=(i+items.length)%items.length;big.textContent=items[idx][0];cap.textContent=items[idx][1]+' · '+(idx+1)+' / '+items.length;lb.classList.add('show');}\ndocument.getElementById('close').onclick=function(){lb.classList.remove('show')};\ndocument.getElementById('next').onclick=function(){open(idx+1)};\ndocument.getElementById('prev').onclick=function(){open(idx-1)};\nlb.addEventListener('click',function(e){if(e.target===lb)lb.classList.remove('show')});\ndocument.addEventListener('keydown',function(e){if(!lb.classList.contains('show'))return;if(e.key==='Escape')lb.classList.remove('show');if(e.key==='ArrowRight')open(idx+1);if(e.key==='ArrowLeft')open(idx-1);});"
   }
  ],
  "howto": "Replace emoji tiles with <img> tags and keep the same open/prev/next logic.",
  "featured": true
 },
 {
  "id": "voice-tools",
  "title": "Voice Tools (Speech)",
  "category": "Developer Tools",
  "desc": "Browser text-to-speech and speech-to-text with zero keys — Web Speech API in 30 lines.",
  "icon": "🎙️",
  "difficulty": "Intermediate",
  "tags": [
   "speech",
   "voice",
   "webaudio",
   "accessibility"
  ],
  "stacks": [
   "html"
  ],
  "preview": "<!DOCTYPE html>\n<html lang=\"en\"><head><meta charset=\"UTF-8\"><meta name=\"viewport\" content=\"width=device-width, initial-scale=1.0\">\n<title>Voice Tools</title><style>\n*{box-sizing:border-box}body{margin:0;font-family:Inter,system-ui,sans-serif;background:#ecfdf5;color:#064e3b;padding:28px}main{max-width:820px;margin:auto}.card{background:white;border:1px solid #a7f3d0;border-radius:24px;padding:26px;margin-bottom:18px;box-shadow:0 18px 50px rgba(6,95,70,.1)}h1{margin-top:0}textarea{width:100%;min-height:110px;border:1.5px solid #a7f3d0;border-radius:14px;padding:14px;font-size:1rem}button{border:0;border-radius:999px;padding:13px 21px;font-weight:900;cursor:pointer;background:#059669;color:white;margin-top:12px}button.alt{background:#064e3b}.status{font-weight:800;color:#047857}\n</style></head><body><main><h1>🎙️ Voice Tools</h1><section class=\"card\"><h2>Text to Speech</h2><textarea id=\"ttsText\">Hello from CodeKhazana. This voice is generated by your browser.</textarea><br><button id=\"speak\">▶ Speak</button> <button class=\"alt\" id=\"stopSpeak\">Stop</button></section><section class=\"card\"><h2>Speech to Text</h2><p>Click, allow microphone, and talk. Works in Chrome/Edge.</p><button id=\"listen\">🎤 Start listening</button><p class=\"status\" id=\"status\"></p><p id=\"heard\"></p></section></main><script>\ndocument.getElementById('speak').onclick=function(){try{speechSynthesis.cancel();var u=new SpeechSynthesisUtterance(ttsText.value);u.rate=1;speechSynthesis.speak(u);}catch(e){status.textContent='Speech not supported here.';}};\ndocument.getElementById('stopSpeak').onclick=function(){try{speechSynthesis.cancel()}catch(e){}};\nvar SR=window.SpeechRecognition||window.webkitSpeechRecognition;\ndocument.getElementById('listen').onclick=function(){if(!SR){status.textContent='Speech recognition needs Chrome/Edge.';return;}var r=new SR();r.lang='en-IN';r.interimResults=true;r.onresult=function(e){var t='';for(var i=0;i<e.results.length;i++)t+=e.results[i][0].transcript+' ';heard.textContent=t;};r.onerror=function(e){status.textContent='Mic error: '+e.error;};r.onstart=function(){status.textContent='Listening… speak now.';};r.onend=function(){status.textContent='Stopped.';};r.start();};\n</script></body></html>",
  "previewHeight": 640,
  "files": [
   {
    "name": "index.html",
    "lang": "html",
    "code": "<body><main><h1>🎙️ Voice Tools</h1><section class=\"card\"><h2>Text to Speech</h2><textarea id=\"ttsText\">Hello from CodeKhazana. This voice is generated by your browser.</textarea><br><button id=\"speak\">▶ Speak</button> <button class=\"alt\" id=\"stopSpeak\">Stop</button></section><section class=\"card\"><h2>Speech to Text</h2><p>Click, allow microphone, and talk. Works in Chrome/Edge.</p><button id=\"listen\">🎤 Start listening</button><p class=\"status\" id=\"status\"></p><p id=\"heard\"></p></section></main>"
   },
   {
    "name": "style.css",
    "lang": "css",
    "code": "*{box-sizing:border-box}body{margin:0;font-family:Inter,system-ui,sans-serif;background:#ecfdf5;color:#064e3b;padding:28px}main{max-width:820px;margin:auto}.card{background:white;border:1px solid #a7f3d0;border-radius:24px;padding:26px;margin-bottom:18px;box-shadow:0 18px 50px rgba(6,95,70,.1)}h1{margin-top:0}textarea{width:100%;min-height:110px;border:1.5px solid #a7f3d0;border-radius:14px;padding:14px;font-size:1rem}button{border:0;border-radius:999px;padding:13px 21px;font-weight:900;cursor:pointer;background:#059669;color:white;margin-top:12px}button.alt{background:#064e3b}.status{font-weight:800;color:#047857}"
   },
   {
    "name": "script.js",
    "lang": "js",
    "code": "document.getElementById('speak').onclick=function(){try{speechSynthesis.cancel();var u=new SpeechSynthesisUtterance(ttsText.value);u.rate=1;speechSynthesis.speak(u);}catch(e){status.textContent='Speech not supported here.';}};\ndocument.getElementById('stopSpeak').onclick=function(){try{speechSynthesis.cancel()}catch(e){}};\nvar SR=window.SpeechRecognition||window.webkitSpeechRecognition;\ndocument.getElementById('listen').onclick=function(){if(!SR){status.textContent='Speech recognition needs Chrome/Edge.';return;}var r=new SR();r.lang='en-IN';r.interimResults=true;r.onresult=function(e){var t='';for(var i=0;i<e.results.length;i++)t+=e.results[i][0].transcript+' ';heard.textContent=t;};r.onerror=function(e){status.textContent='Mic error: '+e.error;};r.onstart=function(){status.textContent='Listening… speak now.';};r.onend=function(){status.textContent='Stopped.';};r.start();};"
   }
  ],
  "howto": "Chrome/Edge support recognition best. Guard with feature checks exactly like this demo does.",
  "featured": true
 },
 {
  "id": "habit-tracker",
  "title": "Habit Streak Tracker",
  "category": "Productivity Tools",
  "desc": "Weekly habit grid with toggle days, streaks and localStorage persistence.",
  "icon": "🌱",
  "difficulty": "Beginner",
  "tags": [
   "habits",
   "streak",
   "localstorage",
   "tracker"
  ],
  "stacks": [
   "html"
  ],
  "preview": "<!DOCTYPE html>\n<html lang=\"en\"><head><meta charset=\"UTF-8\"><meta name=\"viewport\" content=\"width=device-width, initial-scale=1.0\">\n<title>Habit Tracker</title><style>\n*{box-sizing:border-box}body{margin:0;font-family:Inter,system-ui,sans-serif;background:#fffbeb;color:#451a03;padding:28px}main{max-width:860px;margin:auto}h1{margin-top:0}.week{display:grid;grid-template-columns:repeat(auto-fit,minmax(230px,1fr));gap:14px}.habit{background:white;border:1px solid #fde68a;border-radius:20px;padding:20px}.habit h3{margin:0 0 6px}.days{display:flex;gap:6px;margin:14px 0}.days button{flex:1;height:42px;border-radius:11px;border:1px solid #fde68a;background:#fffbeb;font-weight:900;cursor:pointer}.days button.on{background:#f59e0b;color:#451a03;border-color:#f59e0b}.streak{font-weight:900;color:#b45309}.add{display:flex;gap:9px;margin-bottom:18px}.add input{flex:1;padding:13px;border:1.5px solid #fde68a;border-radius:13px}.add button{border:0;background:#451a03;color:#fde68a;border-radius:13px;padding:0 20px;font-weight:900;cursor:pointer}\n</style></head><body><main><h1>🌱 Habit Streak Board</h1><form class=\"add\" id=\"form\"><input id=\"name\" placeholder=\"New habit — e.g. Read 10 pages\"><button>Add habit</button></form><div class=\"week\" id=\"week\"></div></main><script>\nvar days=['M','T','W','T','F','S','S'];\nvar habits=JSON.parse(localStorage.getItem('habitDemo')||'null')||[{name:'Read 10 pages',done:[1,1,0,1,0,0,0]},{name:'Exercise 20 min',done:[1,0,1,1,1,0,0]}];\nfunction save(){localStorage.setItem('habitDemo',JSON.stringify(habits))}\nfunction render(){week.innerHTML='';habits.forEach(function(h){var d=document.createElement('div');d.className='habit';var streak=0;for(var i=6;i>=0;i--){if(h.done[i])streak++;else break;}d.innerHTML='<h3></h3><div class=\"days\"></div><div class=\"streak\">🔥 '+streak+' day streak</div>';d.querySelector('h3').textContent=h.name;var row=d.querySelector('.days');days.forEach(function(letter,i){var b=document.createElement('button');b.textContent=letter;b.className=h.done[i]?'on':'';b.onclick=function(){h.done[i]=h.done[i]?0:1;save();render();};row.appendChild(b);});week.appendChild(d);});}\ndocument.getElementById('form').onsubmit=function(e){e.preventDefault();var v=name.value.trim();if(!v)return;habits.push({name:v,done:[0,0,0,0,0,0,0]});name.value='';save();render();};\nrender();\n</script></body></html>",
  "previewHeight": 600,
  "files": [
   {
    "name": "index.html",
    "lang": "html",
    "code": "<body><main><h1>🌱 Habit Streak Board</h1><form class=\"add\" id=\"form\"><input id=\"name\" placeholder=\"New habit — e.g. Read 10 pages\"><button>Add habit</button></form><div class=\"week\" id=\"week\"></div></main>"
   },
   {
    "name": "style.css",
    "lang": "css",
    "code": "*{box-sizing:border-box}body{margin:0;font-family:Inter,system-ui,sans-serif;background:#fffbeb;color:#451a03;padding:28px}main{max-width:860px;margin:auto}h1{margin-top:0}.week{display:grid;grid-template-columns:repeat(auto-fit,minmax(230px,1fr));gap:14px}.habit{background:white;border:1px solid #fde68a;border-radius:20px;padding:20px}.habit h3{margin:0 0 6px}.days{display:flex;gap:6px;margin:14px 0}.days button{flex:1;height:42px;border-radius:11px;border:1px solid #fde68a;background:#fffbeb;font-weight:900;cursor:pointer}.days button.on{background:#f59e0b;color:#451a03;border-color:#f59e0b}.streak{font-weight:900;color:#b45309}.add{display:flex;gap:9px;margin-bottom:18px}.add input{flex:1;padding:13px;border:1.5px solid #fde68a;border-radius:13px}.add button{border:0;background:#451a03;color:#fde68a;border-radius:13px;padding:0 20px;font-weight:900;cursor:pointer}"
   },
   {
    "name": "script.js",
    "lang": "js",
    "code": "var days=['M','T','W','T','F','S','S'];\nvar habits=JSON.parse(localStorage.getItem('habitDemo')||'null')||[{name:'Read 10 pages',done:[1,1,0,1,0,0,0]},{name:'Exercise 20 min',done:[1,0,1,1,1,0,0]}];\nfunction save(){localStorage.setItem('habitDemo',JSON.stringify(habits))}\nfunction render(){week.innerHTML='';habits.forEach(function(h){var d=document.createElement('div');d.className='habit';var streak=0;for(var i=6;i>=0;i--){if(h.done[i])streak++;else break;}d.innerHTML='<h3></h3><div class=\"days\"></div><div class=\"streak\">🔥 '+streak+' day streak</div>';d.querySelector('h3').textContent=h.name;var row=d.querySelector('.days');days.forEach(function(letter,i){var b=document.createElement('button');b.textContent=letter;b.className=h.done[i]?'on':'';b.onclick=function(){h.done[i]=h.done[i]?0:1;save();render();};row.appendChild(b);});week.appendChild(d);});}\ndocument.getElementById('form').onsubmit=function(e){e.preventDefault();var v=name.value.trim();if(!v)return;habits.push({name:v,done:[0,0,0,0,0,0,0]});name.value='';save();render();};\nrender();"
   }
  ],
  "howto": "Streak counts back from Sunday in this demo — use real dates in production for correct streaks.",
  "featured": true
 },
 {
  "id": "expense-tracker",
  "title": "Expense Tracker",
  "category": "Full Mini Apps",
  "desc": "Add/delete expenses with categories, running total and persistence — grow it into a budget app.",
  "icon": "💸",
  "difficulty": "Beginner",
  "tags": [
   "expenses",
   "finance",
   "crud",
   "localstorage"
  ],
  "stacks": [
   "html"
  ],
  "preview": "<!DOCTYPE html>\n<html lang=\"en\"><head><meta charset=\"UTF-8\"><meta name=\"viewport\" content=\"width=device-width, initial-scale=1.0\">\n<title>Expense Tracker</title><style>\n*{box-sizing:border-box}body{margin:0;font-family:Inter,system-ui,sans-serif;background:#f0fdf4;color:#14532d;padding:28px}main{max-width:820px;margin:auto}h1{margin-top:0}.card{background:white;border:1px solid #bbf7d0;border-radius:22px;padding:24px;box-shadow:0 18px 50px rgba(22,163,74,.1)}.form{display:grid;grid-template-columns:1.4fr .8fr auto;gap:9px}@media(max-width:640px){.form{grid-template-columns:1fr}}input,select{padding:13px;border:1.5px solid #bbf7d0;border-radius:12px;font-size:1rem}button{border:0;border-radius:12px;background:#16a34a;color:white;font-weight:900;padding:13px 20px;cursor:pointer}.total{font-size:1.4rem;font-weight:900;margin:18px 0}.item{display:flex;justify-content:space-between;gap:10px;border-bottom:1px solid #dcfce7;padding:12px 2px}.item button{background:#fee2e2;color:#991b1b;padding:7px 11px}\n</style></head><body><main><div class=\"card\"><h1>💸 Expense Tracker</h1><form class=\"form\" id=\"form\"><input id=\"title\" placeholder=\"What did you buy?\" required><input id=\"amount\" type=\"number\" min=\"1\" placeholder=\"₹ Amount\" required><select id=\"cat\"><option>Food</option><option>Travel</option><option>Shopping</option><option>Bills</option><option>Other</option></select><button>Add expense</button></form><p class=\"total\">Total spent: <span id=\"total\">₹0</span></p><div id=\"list\"></div></div></main><script>\nvar items=JSON.parse(localStorage.getItem('expenseDemo')||'[]');\nfunction save(){localStorage.setItem('expenseDemo',JSON.stringify(items))}\nfunction render(){var total=items.reduce(function(s,i){return s+i.amount},0);document.getElementById('total').textContent='₹'+total.toLocaleString('en-IN');list.innerHTML=items.length?'':'<p style=\"color:#64748b\">No expenses yet — add your first one above.</p>';\nitems.forEach(function(it){var d=document.createElement('div');d.className='item';d.innerHTML='<span><b></b> · '+it.cat+'</span><span>₹'+it.amount.toLocaleString('en-IN')+' <button>✕</button></span>';d.querySelector('b').textContent=it.title;d.querySelector('button').onclick=function(){items=items.filter(function(x){return x!==it});save();render();};list.appendChild(d);});}\ndocument.getElementById('form').onsubmit=function(e){e.preventDefault();items.unshift({title:title.value.trim(),amount:Number(amount.value),cat:cat.value});title.value='';amount.value='';save();render();};\nrender();\n</script></body></html>",
  "previewHeight": 600,
  "files": [
   {
    "name": "index.html",
    "lang": "html",
    "code": "<body><main><div class=\"card\"><h1>💸 Expense Tracker</h1><form class=\"form\" id=\"form\"><input id=\"title\" placeholder=\"What did you buy?\" required><input id=\"amount\" type=\"number\" min=\"1\" placeholder=\"₹ Amount\" required><select id=\"cat\"><option>Food</option><option>Travel</option><option>Shopping</option><option>Bills</option><option>Other</option></select><button>Add expense</button></form><p class=\"total\">Total spent: <span id=\"total\">₹0</span></p><div id=\"list\"></div></div></main>"
   },
   {
    "name": "style.css",
    "lang": "css",
    "code": "*{box-sizing:border-box}body{margin:0;font-family:Inter,system-ui,sans-serif;background:#f0fdf4;color:#14532d;padding:28px}main{max-width:820px;margin:auto}h1{margin-top:0}.card{background:white;border:1px solid #bbf7d0;border-radius:22px;padding:24px;box-shadow:0 18px 50px rgba(22,163,74,.1)}.form{display:grid;grid-template-columns:1.4fr .8fr auto;gap:9px}@media(max-width:640px){.form{grid-template-columns:1fr}}input,select{padding:13px;border:1.5px solid #bbf7d0;border-radius:12px;font-size:1rem}button{border:0;border-radius:12px;background:#16a34a;color:white;font-weight:900;padding:13px 20px;cursor:pointer}.total{font-size:1.4rem;font-weight:900;margin:18px 0}.item{display:flex;justify-content:space-between;gap:10px;border-bottom:1px solid #dcfce7;padding:12px 2px}.item button{background:#fee2e2;color:#991b1b;padding:7px 11px}"
   },
   {
    "name": "script.js",
    "lang": "js",
    "code": "var items=JSON.parse(localStorage.getItem('expenseDemo')||'[]');\nfunction save(){localStorage.setItem('expenseDemo',JSON.stringify(items))}\nfunction render(){var total=items.reduce(function(s,i){return s+i.amount},0);document.getElementById('total').textContent='₹'+total.toLocaleString('en-IN');list.innerHTML=items.length?'':'<p style=\"color:#64748b\">No expenses yet — add your first one above.</p>';\nitems.forEach(function(it){var d=document.createElement('div');d.className='item';d.innerHTML='<span><b></b> · '+it.cat+'</span><span>₹'+it.amount.toLocaleString('en-IN')+' <button>✕</button></span>';d.querySelector('b').textContent=it.title;d.querySelector('button').onclick=function(){items=items.filter(function(x){return x!==it});save();render();};list.appendChild(d);});}\ndocument.getElementById('form').onsubmit=function(e){e.preventDefault();items.unshift({title:title.value.trim(),amount:Number(amount.value),cat:cat.value});title.value='';amount.value='';save();render();};\nrender();"
   }
  ],
  "howto": "Add monthly budgets per category as the natural next feature — totals already compute per render.",
  "featured": true
 },
 {
  "id": "weather-widget",
  "title": "Weather Widget (No API Key)",
  "category": "Developer Tools",
  "desc": "City search + live temperature/humidity/wind via the free Open-Meteo API.",
  "icon": "🌦️",
  "difficulty": "Intermediate",
  "tags": [
   "weather",
   "api",
   "fetch",
   "widget"
  ],
  "stacks": [
   "html"
  ],
  "preview": "<!DOCTYPE html>\n<html lang=\"en\"><head><meta charset=\"UTF-8\"><meta name=\"viewport\" content=\"width=device-width, initial-scale=1.0\">\n<title>Weather Widget</title><style>\n*{box-sizing:border-box}body{margin:0;font-family:Inter,system-ui,sans-serif;background:linear-gradient(135deg,#dbeafe,#ecfeff);color:#0c4a6e;padding:28px}main{max-width:760px;margin:auto}.card{background:white;border:1px solid #bfdbfe;border-radius:24px;padding:26px;box-shadow:0 18px 50px rgba(2,132,199,.14)}h1{margin-top:0}.row{display:flex;gap:9px;flex-wrap:wrap}input{flex:1;min-width:180px;padding:13px;border:1.5px solid #bfdbfe;border-radius:12px}button{border:0;border-radius:12px;background:#0284c7;color:white;font-weight:900;padding:13px 20px;cursor:pointer}.wx{display:flex;gap:18px;align-items:center;margin-top:22px;flex-wrap:wrap}.temp{font-size:3.4rem;font-weight:900}.icon{font-size:3.4rem}.meta{color:#0369a1;line-height:1.6}\n</style></head><body><main><div class=\"card\"><h1>🌦️ Weather Widget</h1><p>Search any city. Free Open-Meteo API — no key, no signup.</p><div class=\"row\"><input id=\"city\" value=\"Mumbai\" placeholder=\"City name\"><button id=\"go\">Get weather</button></div><div class=\"wx\" id=\"out\"><p>Loading…</p></div></div></main><script>\nvar icons={0:'☀️',1:'🌤️',2:'⛅',3:'☁️',45:'🌫️',48:'🌫️',51:'🌦️',53:'🌦️',55:'🌦️',61:'🌧️',63:'🌧️',65:'🌧️',71:'🌨️',73:'🌨️',75:'🌨️',80:'🌦️',81:'🌧️',82:'🌧️',95:'⛈️',96:'⛈️',99:'⛈️'};\nasync function load(name){out.innerHTML='Loading…';try{var g=await (await fetch('https://geocoding-api.open-meteo.com/v1/search?name='+encodeURIComponent(name)+'&count=1&language=en&format=json')).json();if(!g.results)throw new Error('City not found');var p=g.results[0];var w=await (await fetch('https://api.open-meteo.com/v1/forecast?latitude='+p.latitude+'&longitude='+p.longitude+'&current=temperature_2m,relative_humidity_2m,weather_code,wind_speed_10m')).json();var c=w.current;out.innerHTML='<div class=\"icon\">'+(icons[c.weather_code]||'🌡️')+'</div><div class=\"temp\">'+Math.round(c.temperature_2m)+'°C</div><div class=\"meta\"><b>'+p.name+'</b> · '+p.country+'<br>Humidity '+c.relative_humidity_2m+'% · Wind '+Math.round(c.wind_speed_10m)+' km/h</div>';}catch(e){out.innerHTML='<p>Could not load weather: '+e.message+'</p>';}}\ndocument.getElementById('go').onclick=function(){load(city.value.trim()||'Mumbai')};load('Mumbai');\n</script></body></html>",
  "previewHeight": 540,
  "files": [
   {
    "name": "index.html",
    "lang": "html",
    "code": "<body><main><div class=\"card\"><h1>🌦️ Weather Widget</h1><p>Search any city. Free Open-Meteo API — no key, no signup.</p><div class=\"row\"><input id=\"city\" value=\"Mumbai\" placeholder=\"City name\"><button id=\"go\">Get weather</button></div><div class=\"wx\" id=\"out\"><p>Loading…</p></div></div></main>"
   },
   {
    "name": "style.css",
    "lang": "css",
    "code": "*{box-sizing:border-box}body{margin:0;font-family:Inter,system-ui,sans-serif;background:linear-gradient(135deg,#dbeafe,#ecfeff);color:#0c4a6e;padding:28px}main{max-width:760px;margin:auto}.card{background:white;border:1px solid #bfdbfe;border-radius:24px;padding:26px;box-shadow:0 18px 50px rgba(2,132,199,.14)}h1{margin-top:0}.row{display:flex;gap:9px;flex-wrap:wrap}input{flex:1;min-width:180px;padding:13px;border:1.5px solid #bfdbfe;border-radius:12px}button{border:0;border-radius:12px;background:#0284c7;color:white;font-weight:900;padding:13px 20px;cursor:pointer}.wx{display:flex;gap:18px;align-items:center;margin-top:22px;flex-wrap:wrap}.temp{font-size:3.4rem;font-weight:900}.icon{font-size:3.4rem}.meta{color:#0369a1;line-height:1.6}"
   },
   {
    "name": "script.js",
    "lang": "js",
    "code": "var icons={0:'☀️',1:'🌤️',2:'⛅',3:'☁️',45:'🌫️',48:'🌫️',51:'🌦️',53:'🌦️',55:'🌦️',61:'🌧️',63:'🌧️',65:'🌧️',71:'🌨️',73:'🌨️',75:'🌨️',80:'🌦️',81:'🌧️',82:'🌧️',95:'⛈️',96:'⛈️',99:'⛈️'};\nasync function load(name){out.innerHTML='Loading…';try{var g=await (await fetch('https://geocoding-api.open-meteo.com/v1/search?name='+encodeURIComponent(name)+'&count=1&language=en&format=json')).json();if(!g.results)throw new Error('City not found');var p=g.results[0];var w=await (await fetch('https://api.open-meteo.com/v1/forecast?latitude='+p.latitude+'&longitude='+p.longitude+'&current=temperature_2m,relative_humidity_2m,weather_code,wind_speed_10m')).json();var c=w.current;out.innerHTML='<div class=\"icon\">'+(icons[c.weather_code]||'🌡️')+'</div><div class=\"temp\">'+Math.round(c.temperature_2m)+'°C</div><div class=\"meta\"><b>'+p.name+'</b> · '+p.country+'<br>Humidity '+c.relative_humidity_2m+'% · Wind '+Math.round(c.wind_speed_10m)+' km/h</div>';}catch(e){out.innerHTML='<p>Could not load weather: '+e.message+'</p>';}}\ndocument.getElementById('go').onclick=function(){load(city.value.trim()||'Mumbai')};load('Mumbai');"
   }
  ],
  "howto": "Geocoding + forecast are both key-free Open-Meteo endpoints. Add a 7-day forecast strip next.",
  "featured": true
 },
 {
  "id": "quiz-app",
  "title": "Quiz App Engine",
  "category": "Games & Fun",
  "desc": "Question engine with progress bar, instant right/wrong feedback and final score.",
  "icon": "🧠",
  "difficulty": "Beginner",
  "tags": [
   "quiz",
   "game",
   "education"
  ],
  "stacks": [
   "html"
  ],
  "preview": "<!DOCTYPE html>\n<html lang=\"en\"><head><meta charset=\"UTF-8\"><meta name=\"viewport\" content=\"width=device-width, initial-scale=1.0\">\n<title>Quiz</title><style>\n*{box-sizing:border-box}body{margin:0;font-family:Inter,system-ui,sans-serif;background:linear-gradient(135deg,#fdf4ff,#eff6ff);color:#3b0764;padding:28px}main{max-width:680px;margin:auto}.card{background:white;border:1px solid #f5d0fe;border-radius:24px;padding:28px;box-shadow:0 20px 55px rgba(162,28,175,.13)}h1{margin-top:0}.opts{display:grid;gap:10px;margin-top:18px}.opt{border:1.5px solid #e9d5ff;background:#faf5ff;border-radius:14px;padding:15px;text-align:left;font-weight:800;cursor:pointer}.opt:hover{border-color:#a21caf}.opt.right{background:#dcfce7;border-color:#22c55e}.opt.wrong{background:#fee2e2;border-color:#ef4444}.bar{height:10px;background:#f5d0fe;border-radius:99px;overflow:hidden}.bar i{display:block;height:100%;background:#a21caf;transition:.3s}button.next{border:0;background:#a21caf;color:white;border-radius:999px;padding:13px 22px;font-weight:900;cursor:pointer;margin-top:18px}\n</style></head><body><main><div class=\"card\"><h1>🧠 Quick Quiz</h1><div class=\"bar\"><i id=\"prog\" style=\"width:0%\"></i></div><p id=\"qtext\"></p><div class=\"opts\" id=\"opts\"></div><button class=\"next\" id=\"next\" hidden>Next →</button><p id=\"score\"></p></div></main><script>\nvar qs=[['Which company created JavaScript?',['Microsoft','Netscape','Sun','Oracle'],1],['CSS stands for…',['Computer Styled Sections','Cascading Style Sheets','Creative Style System','Colorful Style Sheets'],1],['Which is a NoSQL database?',['MySQL','PostgreSQL','MongoDB','SQLite'],2],['HTTP status for Not Found?', ['200','301','404','500'],2],['Which symbol starts a JS comment?', ['//','/*','<!--','#'],0]];\nvar i=0,score=0;\nfunction show(){if(i>=qs.length){qtext.innerHTML='🎉 Finished! Score: <b>'+score+' / '+qs.length+'</b>';opts.innerHTML='';next.hidden=true;prog.style.width='100%';return;}\nprog.style.width=(i/qs.length*100)+'%';scoreEl.textContent='Score: '+score;qtext.innerHTML='<b>Q'+(i+1)+'.</b> '+qs[i][0];opts.innerHTML='';\nqs[i][1].forEach(function(opt,j){var b=document.createElement('button');b.className='opt';b.textContent=opt;b.onclick=function(){var correct=j===qs[i][2];if(correct)score++;opts.querySelectorAll('.opt').forEach(function(x,k){x.disabled=true;if(k===qs[i][2])x.classList.add('right');});if(!correct)b.classList.add('wrong');scoreEl.textContent='Score: '+score;next.hidden=false;};opts.appendChild(b);});next.hidden=true;}\nvar scoreEl=document.getElementById('score');\ndocument.getElementById('next').onclick=function(){i++;show();};\nshow();\n</script></body></html>",
  "previewHeight": 620,
  "files": [
   {
    "name": "index.html",
    "lang": "html",
    "code": "<body><main><div class=\"card\"><h1>🧠 Quick Quiz</h1><div class=\"bar\"><i id=\"prog\" style=\"width:0%\"></i></div><p id=\"qtext\"></p><div class=\"opts\" id=\"opts\"></div><button class=\"next\" id=\"next\" hidden>Next →</button><p id=\"score\"></p></div></main>"
   },
   {
    "name": "style.css",
    "lang": "css",
    "code": "*{box-sizing:border-box}body{margin:0;font-family:Inter,system-ui,sans-serif;background:linear-gradient(135deg,#fdf4ff,#eff6ff);color:#3b0764;padding:28px}main{max-width:680px;margin:auto}.card{background:white;border:1px solid #f5d0fe;border-radius:24px;padding:28px;box-shadow:0 20px 55px rgba(162,28,175,.13)}h1{margin-top:0}.opts{display:grid;gap:10px;margin-top:18px}.opt{border:1.5px solid #e9d5ff;background:#faf5ff;border-radius:14px;padding:15px;text-align:left;font-weight:800;cursor:pointer}.opt:hover{border-color:#a21caf}.opt.right{background:#dcfce7;border-color:#22c55e}.opt.wrong{background:#fee2e2;border-color:#ef4444}.bar{height:10px;background:#f5d0fe;border-radius:99px;overflow:hidden}.bar i{display:block;height:100%;background:#a21caf;transition:.3s}button.next{border:0;background:#a21caf;color:white;border-radius:999px;padding:13px 22px;font-weight:900;cursor:pointer;margin-top:18px}"
   },
   {
    "name": "script.js",
    "lang": "js",
    "code": "var qs=[['Which company created JavaScript?',['Microsoft','Netscape','Sun','Oracle'],1],['CSS stands for…',['Computer Styled Sections','Cascading Style Sheets','Creative Style System','Colorful Style Sheets'],1],['Which is a NoSQL database?',['MySQL','PostgreSQL','MongoDB','SQLite'],2],['HTTP status for Not Found?', ['200','301','404','500'],2],['Which symbol starts a JS comment?', ['//','/*','<!--','#'],0]];\nvar i=0,score=0;\nfunction show(){if(i>=qs.length){qtext.innerHTML='🎉 Finished! Score: <b>'+score+' / '+qs.length+'</b>';opts.innerHTML='';next.hidden=true;prog.style.width='100%';return;}\nprog.style.width=(i/qs.length*100)+'%';scoreEl.textContent='Score: '+score;qtext.innerHTML='<b>Q'+(i+1)+'.</b> '+qs[i][0];opts.innerHTML='';\nqs[i][1].forEach(function(opt,j){var b=document.createElement('button');b.className='opt';b.textContent=opt;b.onclick=function(){var correct=j===qs[i][2];if(correct)score++;opts.querySelectorAll('.opt').forEach(function(x,k){x.disabled=true;if(k===qs[i][2])x.classList.add('right');});if(!correct)b.classList.add('wrong');scoreEl.textContent='Score: '+score;next.hidden=false;};opts.appendChild(b);});next.hidden=true;}\nvar scoreEl=document.getElementById('score');\ndocument.getElementById('next').onclick=function(){i++;show();};\nshow();"
   }
  ],
  "howto": "Questions are one array at the top — swap in DSA/C topics instantly. Add a timer for game mode.",
  "featured": true
 },
 {
  "id": "drawing-canvas",
  "title": "Drawing Canvas App",
  "category": "Games & Fun",
  "desc": "Free-draw board with color/size controls and PNG export — pointer events included.",
  "icon": "🎨",
  "difficulty": "Intermediate",
  "tags": [
   "canvas",
   "drawing",
   "pointer-events",
   "png"
  ],
  "stacks": [
   "html"
  ],
  "preview": "<!DOCTYPE html>\n<html lang=\"en\"><head><meta charset=\"UTF-8\"><meta name=\"viewport\" content=\"width=device-width, initial-scale=1.0\">\n<title>Draw Board</title><style>\n*{box-sizing:border-box}body{margin:0;font-family:Inter,system-ui,sans-serif;background:#f8fafc;color:#0f172a;padding:24px;text-align:center}h1{margin-top:0}.tools{display:flex;gap:10px;justify-content:center;align-items:center;flex-wrap:wrap;margin-bottom:14px}input[type=color]{width:52px;height:42px;border:0;background:none}input[type=range]{accent-color:#2563eb}button{border:0;border-radius:999px;padding:11px 18px;font-weight:900;cursor:pointer;background:#2563eb;color:white}button.alt{background:#e2e8f0;color:#0f172a}canvas{background:white;border:1px solid #cbd5e1;border-radius:18px;max-width:94vw;touch-action:none;box-shadow:0 18px 45px rgba(15,23,42,.1)}\n</style></head><body><main><h1>🎨 Draw Board</h1><div class=\"tools\"><label>Color <input type=\"color\" id=\"color\" value=\"#2563eb\"></label><label>Size <input type=\"range\" id=\"size\" min=\"2\" max=\"30\" value=\"6\"></label><button id=\"btnSave\">Save PNG</button><button class=\"alt\" id=\"clearBtn\">Clear</button></div><canvas id=\"board\" width=\"860\" height=\"440\"></canvas></main><script>\nvar ctx2=board.getContext('2d'),drawing=false,last=null;\nctx2.lineCap='round';ctx2.lineJoin='round';\nfunction pos(e){var r=board.getBoundingClientRect();return {x:(e.clientX-r.left)*board.width/r.width,y:(e.clientY-r.top)*board.height/r.height};}\nboard.addEventListener('pointerdown',function(e){drawing=true;last=pos(e);board.setPointerCapture(e.pointerId);});\nboard.addEventListener('pointermove',function(e){if(!drawing)return;var p=pos(e);ctx2.strokeStyle=color.value;ctx2.lineWidth=Number(size.value);ctx2.beginPath();ctx2.moveTo(last.x,last.y);ctx2.lineTo(p.x,p.y);ctx2.stroke();last=p;});\n['pointerup','pointerleave'].forEach(function(ev){board.addEventListener(ev,function(){drawing=false;});});\ndocument.getElementById('clearBtn').onclick=function(){ctx2.clearRect(0,0,board.width,board.height);};\ndocument.getElementById('btnSave').onclick=function(){var a=document.createElement('a');a.download='drawing.png';a.href=board.toDataURL('image/png');a.click();};\n</script></body></html>",
  "previewHeight": 640,
  "files": [
   {
    "name": "index.html",
    "lang": "html",
    "code": "<body><main><h1>🎨 Draw Board</h1><div class=\"tools\"><label>Color <input type=\"color\" id=\"color\" value=\"#2563eb\"></label><label>Size <input type=\"range\" id=\"size\" min=\"2\" max=\"30\" value=\"6\"></label><button id=\"btnSave\">Save PNG</button><button class=\"alt\" id=\"clearBtn\">Clear</button></div><canvas id=\"board\" width=\"860\" height=\"440\"></canvas></main>"
   },
   {
    "name": "style.css",
    "lang": "css",
    "code": "*{box-sizing:border-box}body{margin:0;font-family:Inter,system-ui,sans-serif;background:#f8fafc;color:#0f172a;padding:24px;text-align:center}h1{margin-top:0}.tools{display:flex;gap:10px;justify-content:center;align-items:center;flex-wrap:wrap;margin-bottom:14px}input[type=color]{width:52px;height:42px;border:0;background:none}input[type=range]{accent-color:#2563eb}button{border:0;border-radius:999px;padding:11px 18px;font-weight:900;cursor:pointer;background:#2563eb;color:white}button.alt{background:#e2e8f0;color:#0f172a}canvas{background:white;border:1px solid #cbd5e1;border-radius:18px;max-width:94vw;touch-action:none;box-shadow:0 18px 45px rgba(15,23,42,.1)}"
   },
   {
    "name": "script.js",
    "lang": "js",
    "code": "var ctx2=board.getContext('2d'),drawing=false,last=null;\nctx2.lineCap='round';ctx2.lineJoin='round';\nfunction pos(e){var r=board.getBoundingClientRect();return {x:(e.clientX-r.left)*board.width/r.width,y:(e.clientY-r.top)*board.height/r.height};}\nboard.addEventListener('pointerdown',function(e){drawing=true;last=pos(e);board.setPointerCapture(e.pointerId);});\nboard.addEventListener('pointermove',function(e){if(!drawing)return;var p=pos(e);ctx2.strokeStyle=color.value;ctx2.lineWidth=Number(size.value);ctx2.beginPath();ctx2.moveTo(last.x,last.y);ctx2.lineTo(p.x,p.y);ctx2.stroke();last=p;});\n['pointerup','pointerleave'].forEach(function(ev){board.addEventListener(ev,function(){drawing=false;});});\ndocument.getElementById('clearBtn').onclick=function(){ctx2.clearRect(0,0,board.width,board.height);};\ndocument.getElementById('btnSave').onclick=function(){var a=document.createElement('a');a.download='drawing.png';a.href=board.toDataURL('image/png');a.click();};"
   }
  ],
  "howto": "Works with mouse + touch. Add undo (store strokes) and background choice for a mini paint app.",
  "featured": false
 },
 {
  "id": "portfolio-projects",
  "title": "Portfolio Projects Grid",
  "category": "Landing Sections",
  "desc": "Filterable project showcase — the portfolio section recruiters actually scan.",
  "icon": "💼",
  "difficulty": "Beginner",
  "tags": [
   "portfolio",
   "projects",
   "filter",
   "gallery"
  ],
  "stacks": [
   "html"
  ],
  "preview": "<!DOCTYPE html>\n<html lang=\"en\"><head><meta charset=\"UTF-8\"><meta name=\"viewport\" content=\"width=device-width, initial-scale=1.0\">\n<title>Projects Portfolio</title><style>\n*{box-sizing:border-box}body{margin:0;font-family:Inter,system-ui,sans-serif;background:#f8fafc;color:#0f172a;padding:28px}main{max-width:1020px;margin:auto}h1{margin-top:0}.filters{display:flex;gap:8px;flex-wrap:wrap;margin:18px 0}.filters button{border:1px solid #cbd5e1;background:white;border-radius:999px;padding:10px 16px;font-weight:800;cursor:pointer}.filters button.active{background:#0f172a;color:white}.grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(240px,1fr));gap:16px}.card{background:white;border:1px solid #e2e8f0;border-radius:20px;overflow:hidden}.art{height:130px;display:grid;place-items:center;font-size:3rem}.body{padding:18px}.body h3{margin:0 0 6px}.body p{color:#64748b;margin:0 0 12px;line-height:1.55}.tags{display:flex;gap:6px;flex-wrap:wrap}.tags span{background:#f1f5f9;border-radius:999px;padding:5px 10px;font-size:.75rem;font-weight:800}\n</style></head><body><main><h1>💼 Selected Work</h1><p>Filter by stack — the same pattern powers real portfolio sites.</p><div class=\"filters\" id=\"filters\"></div><div class=\"grid\" id=\"grid\"></div></main><script>\nvar projects=[['Expense Tracker','💸','Track spending with charts and budgets.','React','#dbeafe'],['Chat App','💬','Realtime rooms with Socket.io.','Node','#dcfce7'],['Quiz Rush','⚡','Timed quiz with streaks & lifelines.','JavaScript','#fae8ff'],['MERN Store','🛍️','Full e-commerce with cart & auth.','React','#ffedd5'],['Snake Quest','🐍','Levels, bonuses and a leaderboard.','JavaScript','#dcfce7'],['Portfolio API','🗂️','REST API with JWT & MongoDB.','Node','#dbeafe']];\nvar active='all',filtersEl=document.getElementById('filters'),grid=document.getElementById('grid');\n['all','React','Node','JavaScript'].forEach(function(f){var b=document.createElement('button');b.textContent=f;b.className=f===active?'active':'';b.onclick=function(){active=f;filtersEl.querySelectorAll('button').forEach(function(x){x.classList.toggle('active',x.textContent===f)});render();};filtersEl.appendChild(b);});\nfunction render(){grid.innerHTML='';projects.filter(function(p){return active==='all'||p[3]===active}).forEach(function(p){var d=document.createElement('article');d.className='card';d.innerHTML='<div class=\"art\" style=\"background:'+p[4]+'\">'+p[1]+'</div><div class=\"body\"><h3>'+p[0]+'</h3><p>'+(p[2].startsWith? '':'')+p[2]+'</p><div class=\"tags\"><span>'+p[3]+'</span></div></div>';grid.appendChild(d);});}\nrender();\n</script></body></html>",
  "previewHeight": 640,
  "files": [
   {
    "name": "index.html",
    "lang": "html",
    "code": "<body><main><h1>💼 Selected Work</h1><p>Filter by stack — the same pattern powers real portfolio sites.</p><div class=\"filters\" id=\"filters\"></div><div class=\"grid\" id=\"grid\"></div></main>"
   },
   {
    "name": "style.css",
    "lang": "css",
    "code": "*{box-sizing:border-box}body{margin:0;font-family:Inter,system-ui,sans-serif;background:#f8fafc;color:#0f172a;padding:28px}main{max-width:1020px;margin:auto}h1{margin-top:0}.filters{display:flex;gap:8px;flex-wrap:wrap;margin:18px 0}.filters button{border:1px solid #cbd5e1;background:white;border-radius:999px;padding:10px 16px;font-weight:800;cursor:pointer}.filters button.active{background:#0f172a;color:white}.grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(240px,1fr));gap:16px}.card{background:white;border:1px solid #e2e8f0;border-radius:20px;overflow:hidden}.art{height:130px;display:grid;place-items:center;font-size:3rem}.body{padding:18px}.body h3{margin:0 0 6px}.body p{color:#64748b;margin:0 0 12px;line-height:1.55}.tags{display:flex;gap:6px;flex-wrap:wrap}.tags span{background:#f1f5f9;border-radius:999px;padding:5px 10px;font-size:.75rem;font-weight:800}"
   },
   {
    "name": "script.js",
    "lang": "js",
    "code": "var projects=[['Expense Tracker','💸','Track spending with charts and budgets.','React','#dbeafe'],['Chat App','💬','Realtime rooms with Socket.io.','Node','#dcfce7'],['Quiz Rush','⚡','Timed quiz with streaks & lifelines.','JavaScript','#fae8ff'],['MERN Store','🛍️','Full e-commerce with cart & auth.','React','#ffedd5'],['Snake Quest','🐍','Levels, bonuses and a leaderboard.','JavaScript','#dcfce7'],['Portfolio API','🗂️','REST API with JWT & MongoDB.','Node','#dbeafe']];\nvar active='all',filtersEl=document.getElementById('filters'),grid=document.getElementById('grid');\n['all','React','Node','JavaScript'].forEach(function(f){var b=document.createElement('button');b.textContent=f;b.className=f===active?'active':'';b.onclick=function(){active=f;filtersEl.querySelectorAll('button').forEach(function(x){x.classList.toggle('active',x.textContent===f)});render();};filtersEl.appendChild(b);});\nfunction render(){grid.innerHTML='';projects.filter(function(p){return active==='all'||p[3]===active}).forEach(function(p){var d=document.createElement('article');d.className='card';d.innerHTML='<div class=\"art\" style=\"background:'+p[4]+'\">'+p[1]+'</div><div class=\"body\"><h3>'+p[0]+'</h3><p>'+(p[2].startsWith? '':'')+p[2]+'</p><div class=\"tags\"><span>'+p[3]+'</span></div></div>';grid.appendChild(d);});}\nrender();"
   }
  ],
  "howto": "Replace the array with your real projects (title, emoji/cover, one-line pitch, stack).",
  "featured": false
 },
 {
  "id": "animated-gradient-text",
  "title": "Animated Gradient Text",
  "category": "Animations & Effects",
  "desc": "Rainbow-shifting gradient headline you can drop into any hero — pure CSS, zero JS.",
  "icon": "🌈",
  "difficulty": "Beginner",
  "tags": [
   "animation",
   "gradient",
   "text",
   "css"
  ],
  "stacks": [
   "html"
  ],
  "preview": "<!DOCTYPE html><html lang=\"en\"><head><meta charset=\"UTF-8\"><meta name=\"viewport\" content=\"width=device-width, initial-scale=1.0\"><style>body{margin:0;min-height:100vh;display:grid;place-items:center;text-align:center;background:#0f0c1d;font-family:Inter,system-ui;padding:30px}.rainbow{font-size:clamp(2rem,6vw,4rem);line-height:1.1;background:linear-gradient(90deg,#f59e0b,#ec4899,#8b5cf6,#06b6d4,#22c55e,#f59e0b);background-size:300% 100%;-webkit-background-clip:text;background-clip:text;color:transparent;animation:flow 6s linear infinite}@keyframes flow{to{background-position:300% 0}}p{color:#a5b4c8}</style></head><body><h1 class=\"rainbow\">Make headlines impossible to ignore ✨</h1><p>Hover/tap — the gradient keeps flowing forever.</p></body></html>",
  "previewHeight": 560,
  "files": [
   {
    "name": "index.html",
    "lang": "html",
    "code": "<body><h1 class=\"rainbow\">Make headlines impossible to ignore ✨</h1><p>Hover/tap — the gradient keeps flowing forever.</p>"
   },
   {
    "name": "style.css",
    "lang": "css",
    "code": "body{margin:0;min-height:100vh;display:grid;place-items:center;text-align:center;background:#0f0c1d;font-family:Inter,system-ui;padding:30px}.rainbow{font-size:clamp(2rem,6vw,4rem);line-height:1.1;background:linear-gradient(90deg,#f59e0b,#ec4899,#8b5cf6,#06b6d4,#22c55e,#f59e0b);background-size:300% 100%;-webkit-background-clip:text;background-clip:text;color:transparent;animation:flow 6s linear infinite}@keyframes flow{to{background-position:300% 0}}p{color:#a5b4c8}"
   }
  ],
  "howto": "Edit the gradient stops and animation-duration (6s) to taste. Works on any text element.",
  "featured": true
 },
 {
  "id": "floating-bubbles",
  "title": "Floating Bubbles Background",
  "category": "Animations & Effects",
  "desc": "Gentle rising bubbles over a deep gradient — instant ambience for heroes and landing pages.",
  "icon": "🫧",
  "difficulty": "Beginner",
  "tags": [
   "animation",
   "background",
   "bubbles",
   "css"
  ],
  "stacks": [
   "html"
  ],
  "preview": "<!DOCTYPE html><html lang=\"en\"><head><meta charset=\"UTF-8\"><meta name=\"viewport\" content=\"width=device-width, initial-scale=1.0\"><style>body{margin:0;overflow:hidden;background:linear-gradient(160deg,#082f49,#164e63);font-family:Inter,system-ui;color:white}.bubbles i{position:absolute;bottom:-60px;border-radius:50%;background:radial-gradient(circle at 30% 30%,rgba(255,255,255,.7),rgba(125,211,252,.12));animation:rise linear infinite}.bubbles i:nth-child(1){left:8%;width:46px;height:46px;animation-duration:11s}.bubbles i:nth-child(2){left:22%;width:26px;height:26px;animation-duration:8s;animation-delay:-3s}.bubbles i:nth-child(3){left:38%;width:64px;height:64px;animation-duration:14s;animation-delay:-6s}.bubbles i:nth-child(4){left:55%;width:34px;height:34px;animation-duration:9s;animation-delay:-2s}.bubbles i:nth-child(5){left:68%;width:52px;height:52px;animation-duration:12s;animation-delay:-8s}.bubbles i:nth-child(6){left:80%;width:28px;height:28px;animation-duration:7s;animation-delay:-4s}.bubbles i:nth-child(7){left:90%;width:40px;height:40px;animation-duration:10s;animation-delay:-1s}.bubbles i:nth-child(8){left:47%;width:20px;height:20px;animation-duration:6.5s;animation-delay:-5s}@keyframes rise{to{transform:translateY(-115vh)}}main{position:relative;z-index:1;min-height:100vh;display:grid;place-items:center;align-content:center;text-align:center;padding:20px}h1{font-size:clamp(2.2rem,7vw,4rem);margin:0}p{color:#bae6fd}</style></head><body><div class=\"bubbles\"><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i></div><main><h1>Float away 🫧</h1><p>Eight bubbles, pure CSS keyframes, zero images.</p></main></body></html>",
  "previewHeight": 560,
  "files": [
   {
    "name": "index.html",
    "lang": "html",
    "code": "<body><div class=\"bubbles\"><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i></div><main><h1>Float away 🫧</h1><p>Eight bubbles, pure CSS keyframes, zero images.</p></main>"
   },
   {
    "name": "style.css",
    "lang": "css",
    "code": "body{margin:0;overflow:hidden;background:linear-gradient(160deg,#082f49,#164e63);font-family:Inter,system-ui;color:white}.bubbles i{position:absolute;bottom:-60px;border-radius:50%;background:radial-gradient(circle at 30% 30%,rgba(255,255,255,.7),rgba(125,211,252,.12));animation:rise linear infinite}.bubbles i:nth-child(1){left:8%;width:46px;height:46px;animation-duration:11s}.bubbles i:nth-child(2){left:22%;width:26px;height:26px;animation-duration:8s;animation-delay:-3s}.bubbles i:nth-child(3){left:38%;width:64px;height:64px;animation-duration:14s;animation-delay:-6s}.bubbles i:nth-child(4){left:55%;width:34px;height:34px;animation-duration:9s;animation-delay:-2s}.bubbles i:nth-child(5){left:68%;width:52px;height:52px;animation-duration:12s;animation-delay:-8s}.bubbles i:nth-child(6){left:80%;width:28px;height:28px;animation-duration:7s;animation-delay:-4s}.bubbles i:nth-child(7){left:90%;width:40px;height:40px;animation-duration:10s;animation-delay:-1s}.bubbles i:nth-child(8){left:47%;width:20px;height:20px;animation-duration:6.5s;animation-delay:-5s}@keyframes rise{to{transform:translateY(-115vh)}}main{position:relative;z-index:1;min-height:100vh;display:grid;place-items:center;align-content:center;text-align:center;padding:20px}h1{font-size:clamp(2.2rem,7vw,4rem);margin:0}p{color:#bae6fd}"
   }
  ],
  "howto": "Tune nth-child sizes/durations. Negative delays randomize start heights so bubbles never sync up.",
  "featured": true
 },
 {
  "id": "parallax-layers",
  "title": "Mouse Parallax Layers",
  "category": "Animations & Effects",
  "desc": "Move your mouse — layered shapes drift at different depths. Touch-safe tilt on mobile.",
  "icon": "🪐",
  "difficulty": "Intermediate",
  "tags": [
   "parallax",
   "mouse",
   "animation",
   "interactive"
  ],
  "stacks": [
   "html"
  ],
  "preview": "<!DOCTYPE html><html lang=\"en\"><head><meta charset=\"UTF-8\"><meta name=\"viewport\" content=\"width=device-width, initial-scale=1.0\"><style>body{margin:0;min-height:100vh;display:grid;place-items:center;background:radial-gradient(700px 420px at 50% 0%,#312e81,transparent 65%),#0b0812;font-family:Inter,system-ui;color:white;overflow:hidden}.scene{position:relative;width:min(760px,92vw);height:430px;display:grid;place-items:center}.layer{position:absolute;transition:transform .25s ease-out;will-change:transform}.l1{font-size:5rem;top:6%;left:8%}.l2{font-size:2.2rem;top:16%;right:14%}.l3{font-size:2.6rem;bottom:14%;left:12%}.l4{font-size:3rem;bottom:10%;right:8%}.card{position:relative;background:rgba(255,255,255,.08);border:1px solid rgba(255,255,255,.18);backdrop-filter:blur(10px);border-radius:26px;padding:34px;text-align:center;max-width:420px}.card h1{margin:0 0 8px}.card p{color:#c4b5fd;line-height:1.6}</style></head><body><div class=\"scene\" id=\"scene\"><div class=\"layer l1\" data-depth=\"14\">🪐</div><div class=\"layer l2\" data-depth=\"30\">⭐</div><div class=\"layer l3\" data-depth=\"8\">✨</div><div class=\"layer l4\" data-depth=\"22\">💎</div><div class=\"card\"><h1>Move your mouse</h1><p>Each layer has a data-depth. The closer the layer, the farther it travels.</p></div></div><script>var layers=document.querySelectorAll('.layer');\ndocument.addEventListener('pointermove',function(e){var cx=(e.clientX/innerWidth-.5)*2, cy=(e.clientY/innerHeight-.5)*2;layers.forEach(function(el){var d=Number(el.dataset.depth);el.style.transform='translate('+(-cx*d)+'px,'+(-cy*d)+'px)';});});</script></body></html>",
  "previewHeight": 560,
  "files": [
   {
    "name": "index.html",
    "lang": "html",
    "code": "<body><div class=\"scene\" id=\"scene\"><div class=\"layer l1\" data-depth=\"14\">🪐</div><div class=\"layer l2\" data-depth=\"30\">⭐</div><div class=\"layer l3\" data-depth=\"8\">✨</div><div class=\"layer l4\" data-depth=\"22\">💎</div><div class=\"card\"><h1>Move your mouse</h1><p>Each layer has a data-depth. The closer the layer, the farther it travels.</p></div></div>"
   },
   {
    "name": "style.css",
    "lang": "css",
    "code": "body{margin:0;min-height:100vh;display:grid;place-items:center;background:radial-gradient(700px 420px at 50% 0%,#312e81,transparent 65%),#0b0812;font-family:Inter,system-ui;color:white;overflow:hidden}.scene{position:relative;width:min(760px,92vw);height:430px;display:grid;place-items:center}.layer{position:absolute;transition:transform .25s ease-out;will-change:transform}.l1{font-size:5rem;top:6%;left:8%}.l2{font-size:2.2rem;top:16%;right:14%}.l3{font-size:2.6rem;bottom:14%;left:12%}.l4{font-size:3rem;bottom:10%;right:8%}.card{position:relative;background:rgba(255,255,255,.08);border:1px solid rgba(255,255,255,.18);backdrop-filter:blur(10px);border-radius:26px;padding:34px;text-align:center;max-width:420px}.card h1{margin:0 0 8px}.card p{color:#c4b5fd;line-height:1.6}"
   },
   {
    "name": "script.js",
    "lang": "js",
    "code": "var layers=document.querySelectorAll('.layer');\ndocument.addEventListener('pointermove',function(e){var cx=(e.clientX/innerWidth-.5)*2, cy=(e.clientY/innerHeight-.5)*2;layers.forEach(function(el){var d=Number(el.dataset.depth);el.style.transform='translate('+(-cx*d)+'px,'+(-cy*d)+'px)';});});"
   }
  ],
  "howto": "Change data-depth values (higher = moves more). On touch devices it simply stays still — graceful by default.",
  "featured": true
 },
 {
  "id": "magnetic-button",
  "title": "Magnetic Button",
  "category": "Animations & Effects",
  "desc": "The button gently pulls toward your cursor and springs back — premium micro-interaction.",
  "icon": "🧲",
  "difficulty": "Intermediate",
  "tags": [
   "button",
   "hover",
   "magnetic",
   "animation"
  ],
  "stacks": [
   "html"
  ],
  "preview": "<!DOCTYPE html><html lang=\"en\"><head><meta charset=\"UTF-8\"><meta name=\"viewport\" content=\"width=device-width, initial-scale=1.0\"><style>body{margin:0;min-height:100vh;display:grid;place-items:center;background:linear-gradient(135deg,#fdf4ff,#eff6ff);font-family:Inter,system-ui;color:#3b0764;text-align:center;padding:22px}.zone{padding:70px 90px;display:grid;place-items:center}#mag{border:0;border-radius:999px;padding:18px 34px;font-size:1.05rem;font-weight:900;background:linear-gradient(120deg,#a855f7,#ec4899);color:white;cursor:pointer;transition:transform .18s ease-out;box-shadow:0 18px 40px rgba(168,85,247,.35)}</style></head><body><main><h1>Hover near me 🧲</h1><p>The button follows your cursor within its zone.</p><div class=\"zone\" id=\"zone\"><button id=\"mag\">🎯 Hover me</button></div></main><script>var zone=document.getElementById('zone'),btn=document.getElementById('mag');\nzone.addEventListener('pointermove',function(e){var r=btn.getBoundingClientRect(),cx=r.left+r.width/2,cy=r.top+r.height/2;var dx=e.clientX-cx,dy=e.clientY-cy;btn.style.transform='translate('+(dx*.32)+'px,'+(dy*.32)+'px) scale(1.05)';});\nzone.addEventListener('pointerleave',function(){btn.style.transform='translate(0,0) scale(1)';});\nbtn.addEventListener('click',function(){btn.textContent='🎉 Caught me!';setTimeout(function(){btn.textContent='🎯 Hover me'},1400);});</script></body></html>",
  "previewHeight": 560,
  "files": [
   {
    "name": "index.html",
    "lang": "html",
    "code": "<body><main><h1>Hover near me 🧲</h1><p>The button follows your cursor within its zone.</p><div class=\"zone\" id=\"zone\"><button id=\"mag\">🎯 Hover me</button></div></main>"
   },
   {
    "name": "style.css",
    "lang": "css",
    "code": "body{margin:0;min-height:100vh;display:grid;place-items:center;background:linear-gradient(135deg,#fdf4ff,#eff6ff);font-family:Inter,system-ui;color:#3b0764;text-align:center;padding:22px}.zone{padding:70px 90px;display:grid;place-items:center}#mag{border:0;border-radius:999px;padding:18px 34px;font-size:1.05rem;font-weight:900;background:linear-gradient(120deg,#a855f7,#ec4899);color:white;cursor:pointer;transition:transform .18s ease-out;box-shadow:0 18px 40px rgba(168,85,247,.35)}"
   },
   {
    "name": "script.js",
    "lang": "js",
    "code": "var zone=document.getElementById('zone'),btn=document.getElementById('mag');\nzone.addEventListener('pointermove',function(e){var r=btn.getBoundingClientRect(),cx=r.left+r.width/2,cy=r.top+r.height/2;var dx=e.clientX-cx,dy=e.clientY-cy;btn.style.transform='translate('+(dx*.32)+'px,'+(dy*.32)+'px) scale(1.05)';});\nzone.addEventListener('pointerleave',function(){btn.style.transform='translate(0,0) scale(1)';});\nbtn.addEventListener('click',function(){btn.textContent='🎉 Caught me!';setTimeout(function(){btn.textContent='🎯 Hover me'},1400);});"
   }
  ],
  "howto": "The .32 factor controls pull strength. Pair with a spring transition for extra juice.",
  "featured": true
 },
 {
  "id": "typing-effect",
  "title": "Typing Text Effect",
  "category": "Animations & Effects",
  "desc": "Typewriter headline that types, pauses and deletes phrases forever — portfolio classic.",
  "icon": "⌨️",
  "difficulty": "Beginner",
  "tags": [
   "typing",
   "typewriter",
   "hero",
   "animation"
  ],
  "stacks": [
   "html"
  ],
  "preview": "<!DOCTYPE html><html lang=\"en\"><head><meta charset=\"UTF-8\"><meta name=\"viewport\" content=\"width=device-width, initial-scale=1.0\"><style>body{margin:0;min-height:100vh;display:grid;place-items:center;background:#0f172a;color:#e2e8f0;font-family:Inter,system-ui;text-align:center;padding:22px}h1{font-size:clamp(2.2rem,7vw,4rem);margin:0;color:white}h2{font-size:clamp(1.3rem,4vw,2rem);color:#94a3b8}#typed{color:#38bdf8}.cursor{color:#38bdf8;animation:blink 1s steps(1) infinite}@keyframes blink{50%{opacity:0}}</style></head><body><main><h1>Hi, I'm Atharva 👋</h1><h2>I build <span id=\"typed\"></span><span class=\"cursor\">|</span></h2><p>JavaScript types and deletes phrases automatically.</p></main><script>var words=['web apps 🚀','clean UIs ✨','APIs & backends 🛠️','mini games 🎮'],wi=0,ci=0,del=false,el=document.getElementById('typed');\n(function tick(){var word=words[wi];el.textContent=word.slice(0,ci);\n if(!del){ci++;if(ci>word.length){del=true;return setTimeout(tick,1600);}}\n else{ci--;if(ci===0){del=false;wi=(wi+1)%words.length;}}\n setTimeout(tick,del?45:95);})();</script></body></html>",
  "previewHeight": 560,
  "files": [
   {
    "name": "index.html",
    "lang": "html",
    "code": "<body><main><h1>Hi, I'm Atharva 👋</h1><h2>I build <span id=\"typed\"></span><span class=\"cursor\">|</span></h2><p>JavaScript types and deletes phrases automatically.</p></main>"
   },
   {
    "name": "style.css",
    "lang": "css",
    "code": "body{margin:0;min-height:100vh;display:grid;place-items:center;background:#0f172a;color:#e2e8f0;font-family:Inter,system-ui;text-align:center;padding:22px}h1{font-size:clamp(2.2rem,7vw,4rem);margin:0;color:white}h2{font-size:clamp(1.3rem,4vw,2rem);color:#94a3b8}#typed{color:#38bdf8}.cursor{color:#38bdf8;animation:blink 1s steps(1) infinite}@keyframes blink{50%{opacity:0}}"
   },
   {
    "name": "script.js",
    "lang": "js",
    "code": "var words=['web apps 🚀','clean UIs ✨','APIs & backends 🛠️','mini games 🎮'],wi=0,ci=0,del=false,el=document.getElementById('typed');\n(function tick(){var word=words[wi];el.textContent=word.slice(0,ci);\n if(!del){ci++;if(ci>word.length){del=true;return setTimeout(tick,1600);}}\n else{ci--;if(ci===0){del=false;wi=(wi+1)%words.length;}}\n setTimeout(tick,del?45:95);})();"
   }
  ],
  "howto": "Edit the words array. Speeds: 95ms typing, 45ms deleting, 1600ms pause.",
  "featured": true
 },
 {
  "id": "confetti-button",
  "title": "Confetti Celebration Button",
  "category": "Animations & Effects",
  "desc": "Click for a burst of confetti — tiny canvas engine, zero libraries.",
  "icon": "🎉",
  "difficulty": "Beginner",
  "tags": [
   "confetti",
   "celebration",
   "button",
   "canvas"
  ],
  "stacks": [
   "html"
  ],
  "preview": "<!DOCTYPE html><html lang=\"en\"><head><meta charset=\"UTF-8\"><meta name=\"viewport\" content=\"width=device-width, initial-scale=1.0\"><style>body{margin:0;min-height:100vh;display:grid;place-items:center;background:linear-gradient(135deg,#fff7ed,#fdf4ff);font-family:Inter,system-ui;color:#431407;text-align:center;padding:22px}main{position:relative;z-index:2}button{border:0;border-radius:999px;padding:17px 30px;font-size:1.05rem;font-weight:900;background:linear-gradient(120deg,#f59e0b,#ec4899);color:white;cursor:pointer;box-shadow:0 16px 38px rgba(236,72,153,.35)}#fx{position:fixed;inset:0;pointer-events:none}</style></head><body><main><h1>Celebrate! 🎉</h1><p>Every click launches 80 paper pieces from the button.</p><button id=\"party\">🎉 Celebrate</button></main><canvas id=\"fx\"></canvas><script>var c=document.getElementById('fx'),x=c.getContext('2d');function fit(){c.width=innerWidth;c.height=innerHeight}fit();addEventListener('resize',fit);\nvar parts=[],cols=['#f59e0b','#ec4899','#8b5cf6','#06b6d4','#22c55e'];\ndocument.getElementById('party').onclick=function(e){for(var i=0;i<90;i++){parts.push({x:e.clientX,y:e.clientY,vx:(Math.random()-.5)*12,vy:-Math.random()*11-4,g:.28,w:5+Math.random()*7,h:6+Math.random()*8,r:Math.random()*7,vr:(Math.random()-.5)*.3,c:cols[i%cols.length]});} };\n(function loop(){x.clearRect(0,0,c.width,c.height);parts=parts.filter(function(p){return p.y<c.height+30});parts.forEach(function(p){p.x+=p.vx;p.y+=p.vy;p.vy+=p.g;p.r+=p.vr;x.save();x.translate(p.x,p.y);x.rotate(p.r);x.fillStyle=p.c;x.fillRect(-p.w/2,-p.h/2,p.w,p.h);x.restore();});requestAnimationFrame(loop);})();</script></body></html>",
  "previewHeight": 560,
  "files": [
   {
    "name": "index.html",
    "lang": "html",
    "code": "<body><main><h1>Celebrate! 🎉</h1><p>Every click launches 80 paper pieces from the button.</p><button id=\"party\">🎉 Celebrate</button></main><canvas id=\"fx\"></canvas>"
   },
   {
    "name": "style.css",
    "lang": "css",
    "code": "body{margin:0;min-height:100vh;display:grid;place-items:center;background:linear-gradient(135deg,#fff7ed,#fdf4ff);font-family:Inter,system-ui;color:#431407;text-align:center;padding:22px}main{position:relative;z-index:2}button{border:0;border-radius:999px;padding:17px 30px;font-size:1.05rem;font-weight:900;background:linear-gradient(120deg,#f59e0b,#ec4899);color:white;cursor:pointer;box-shadow:0 16px 38px rgba(236,72,153,.35)}#fx{position:fixed;inset:0;pointer-events:none}"
   },
   {
    "name": "script.js",
    "lang": "js",
    "code": "var c=document.getElementById('fx'),x=c.getContext('2d');function fit(){c.width=innerWidth;c.height=innerHeight}fit();addEventListener('resize',fit);\nvar parts=[],cols=['#f59e0b','#ec4899','#8b5cf6','#06b6d4','#22c55e'];\ndocument.getElementById('party').onclick=function(e){for(var i=0;i<90;i++){parts.push({x:e.clientX,y:e.clientY,vx:(Math.random()-.5)*12,vy:-Math.random()*11-4,g:.28,w:5+Math.random()*7,h:6+Math.random()*8,r:Math.random()*7,vr:(Math.random()-.5)*.3,c:cols[i%cols.length]});} };\n(function loop(){x.clearRect(0,0,c.width,c.height);parts=parts.filter(function(p){return p.y<c.height+30});parts.forEach(function(p){p.x+=p.vx;p.y+=p.vy;p.vy+=p.g;p.r+=p.vr;x.save();x.translate(p.x,p.y);x.rotate(p.r);x.fillStyle=p.c;x.fillRect(-p.w/2,-p.h/2,p.w,p.h);x.restore();});requestAnimationFrame(loop);})();"
   }
  ],
  "howto": "Increase the 90 count for bigger bursts. Canvas is pointer-events:none so clicks pass through.",
  "featured": true
 },
 {
  "id": "tilt-card",
  "title": "3D Tilt Card",
  "category": "Animations & Effects",
  "desc": "Cards that tilt toward your cursor with a moving shine — instant premium feel.",
  "icon": "🃏",
  "difficulty": "Intermediate",
  "tags": [
   "tilt",
   "3d",
   "card",
   "hover"
  ],
  "stacks": [
   "html"
  ],
  "preview": "<!DOCTYPE html><html lang=\"en\"><head><meta charset=\"UTF-8\"><meta name=\"viewport\" content=\"width=device-width, initial-scale=1.0\"><style>body{margin:0;min-height:100vh;display:grid;place-items:center;background:radial-gradient(600px 400px at 50% 0%,#312e81,transparent 65%),#0b0812;font-family:Inter,system-ui;color:white;padding:22px;perspective:900px}.tilt{width:min(340px,90vw);background:linear-gradient(160deg,#1e1b3a,#14102a);border:1px solid #3b2a63;border-radius:26px;padding:38px 30px;text-align:center;transform-style:preserve-3d;transition:transform .15s ease-out;position:relative;overflow:hidden}.shine{position:absolute;inset:0;background:radial-gradient(420px circle at var(--mx,50%) var(--my,50%),rgba(255,255,255,.18),transparent 45%);pointer-events:none}.icon{font-size:3.4rem;transform:translateZ(45px)}.tilt h2{transform:translateZ(35px)}.tilt p{color:#b6aed6;line-height:1.6;transform:translateZ(25px)}.pill{display:inline-block;margin-top:14px;background:#312e81;border-radius:999px;padding:8px 15px;font-weight:800;transform:translateZ(30px)}</style></head><body><main><div class=\"tilt\" id=\"tilt\"><div class=\"shine\"></div><div class=\"icon\">🚀</div><h2>Tilt me</h2><p>Move your mouse across the card. The shine follows your cursor.</p><span class=\"pill\">Atharva · Developer</span></div></main><script>var card=document.getElementById('tilt');\ncard.addEventListener('pointermove',function(e){var r=card.getBoundingClientRect(),px=(e.clientX-r.left)/r.width,py=(e.clientY-r.top)/r.height;card.style.transform='rotateY('+((px-.5)*16)+'deg) rotateX('+((.5-py)*16)+'deg)';card.style.setProperty('--mx',(px*100)+'%');card.style.setProperty('--my',(py*100)+'%');});\ncard.addEventListener('pointerleave',function(){card.style.transform='rotateY(0) rotateX(0)';});</script></body></html>",
  "previewHeight": 560,
  "files": [
   {
    "name": "index.html",
    "lang": "html",
    "code": "<body><main><div class=\"tilt\" id=\"tilt\"><div class=\"shine\"></div><div class=\"icon\">🚀</div><h2>Tilt me</h2><p>Move your mouse across the card. The shine follows your cursor.</p><span class=\"pill\">Atharva · Developer</span></div></main>"
   },
   {
    "name": "style.css",
    "lang": "css",
    "code": "body{margin:0;min-height:100vh;display:grid;place-items:center;background:radial-gradient(600px 400px at 50% 0%,#312e81,transparent 65%),#0b0812;font-family:Inter,system-ui;color:white;padding:22px;perspective:900px}.tilt{width:min(340px,90vw);background:linear-gradient(160deg,#1e1b3a,#14102a);border:1px solid #3b2a63;border-radius:26px;padding:38px 30px;text-align:center;transform-style:preserve-3d;transition:transform .15s ease-out;position:relative;overflow:hidden}.shine{position:absolute;inset:0;background:radial-gradient(420px circle at var(--mx,50%) var(--my,50%),rgba(255,255,255,.18),transparent 45%);pointer-events:none}.icon{font-size:3.4rem;transform:translateZ(45px)}.tilt h2{transform:translateZ(35px)}.tilt p{color:#b6aed6;line-height:1.6;transform:translateZ(25px)}.pill{display:inline-block;margin-top:14px;background:#312e81;border-radius:999px;padding:8px 15px;font-weight:800;transform:translateZ(30px)}"
   },
   {
    "name": "script.js",
    "lang": "js",
    "code": "var card=document.getElementById('tilt');\ncard.addEventListener('pointermove',function(e){var r=card.getBoundingClientRect(),px=(e.clientX-r.left)/r.width,py=(e.clientY-r.top)/r.height;card.style.transform='rotateY('+((px-.5)*16)+'deg) rotateX('+((.5-py)*16)+'deg)';card.style.setProperty('--mx',(px*100)+'%');card.style.setProperty('--my',(py*100)+'%');});\ncard.addEventListener('pointerleave',function(){card.style.transform='rotateY(0) rotateX(0)';});"
   }
  ],
  "howto": "Tilt max is ±8deg from the 16 factor. translateZ on children creates the layered depth.",
  "featured": true
 },
 {
  "id": "marquee-strip",
  "title": "Infinite Marquee Strip",
  "category": "Animations & Effects",
  "desc": "Seamless scrolling text ribbon — duplicate content once and translate -50%.",
  "icon": "🎞️",
  "difficulty": "Beginner",
  "tags": [
   "marquee",
   "scrolling",
   "ribbon",
   "css"
  ],
  "stacks": [
   "html"
  ],
  "preview": "<!DOCTYPE html><html lang=\"en\"><head><meta charset=\"UTF-8\"><meta name=\"viewport\" content=\"width=device-width, initial-scale=1.0\"><style>body{margin:0;background:#0f172a;color:#e2e8f0;font-family:Inter,system-ui;overflow-x:hidden}.track{background:linear-gradient(90deg,#f59e0b,#ec4899);color:white;overflow:hidden;padding:14px 0;transform:rotate(-1.2deg) scale(1.02);margin-top:38px}.seq{display:flex;gap:0;width:max-content;animation:scroll 18s linear infinite}.seq:hover{animation-play-state:paused}.seq span{font-weight:900;letter-spacing:.12em;padding:0 18px;white-space:nowrap}@keyframes scroll{to{transform:translateX(-50%)}}main{text-align:center;padding:70px 20px}h1{color:white}</style></head><body><div class=\"track\"><div class=\"seq\" id=\"seq\"></div></div><main><h1>Keep scrolling →</h1><p>Two identical sequences, one keyframe loop = perfectly endless.</p></main><script>var words=['HTML','CSS','JAVASCRIPT','REACT','NODE.JS','MONGODB','PYTHON','GSAP'];var one=words.map(function(w){return '<span>'+w+' ✦</span>'}).join('');document.getElementById('seq').innerHTML=one+one;</script></body></html>",
  "previewHeight": 480,
  "files": [
   {
    "name": "index.html",
    "lang": "html",
    "code": "<body><div class=\"track\"><div class=\"seq\" id=\"seq\"></div></div><main><h1>Keep scrolling →</h1><p>Two identical sequences, one keyframe loop = perfectly endless.</p></main>"
   },
   {
    "name": "style.css",
    "lang": "css",
    "code": "body{margin:0;background:#0f172a;color:#e2e8f0;font-family:Inter,system-ui;overflow-x:hidden}.track{background:linear-gradient(90deg,#f59e0b,#ec4899);color:white;overflow:hidden;padding:14px 0;transform:rotate(-1.2deg) scale(1.02);margin-top:38px}.seq{display:flex;gap:0;width:max-content;animation:scroll 18s linear infinite}.seq:hover{animation-play-state:paused}.seq span{font-weight:900;letter-spacing:.12em;padding:0 18px;white-space:nowrap}@keyframes scroll{to{transform:translateX(-50%)}}main{text-align:center;padding:70px 20px}h1{color:white}"
   },
   {
    "name": "script.js",
    "lang": "js",
    "code": "var words=['HTML','CSS','JAVASCRIPT','REACT','NODE.JS','MONGODB','PYTHON','GSAP'];var one=words.map(function(w){return '<span>'+w+' ✦</span>'}).join('');document.getElementById('seq').innerHTML=one+one;"
   }
  ],
  "howto": "The -50% trick requires the track to contain exactly two copies. Hover pauses it.",
  "featured": false
 },
 {
  "id": "scroll-reveal",
  "title": "Scroll Reveal on View",
  "category": "Animations & Effects",
  "desc": "Elements fade/slide in when they scroll into view — IntersectionObserver, no library.",
  "icon": "👀",
  "difficulty": "Beginner",
  "tags": [
   "scroll",
   "reveal",
   "intersection-observer",
   "animation"
  ],
  "stacks": [
   "html"
  ],
  "preview": "<!DOCTYPE html><html lang=\"en\"><head><meta charset=\"UTF-8\"><meta name=\"viewport\" content=\"width=device-width, initial-scale=1.0\"><style>body{margin:0;font-family:Inter,system-ui;background:#f8fafc;color:#0f172a;padding:34px 20px}main{max-width:760px;margin:auto}h1{text-align:center}.card{background:white;border:1px solid #e2e8f0;border-radius:20px;padding:26px;margin:16px 0;opacity:0;transform:translateY(36px);transition:opacity .6s ease,transform .6s cubic-bezier(.2,.8,.2,1)}.card.visible{opacity:1;transform:none}.card h2{margin:0 0 6px}.card p{color:#64748b;line-height:1.65}</style></head><body><main><h1>Scroll down ↓</h1><p>Each card reveals itself at 15% visibility, once.</p><div id=\"list\"></div></main><script>var list=document.getElementById('list');\n['⚡ Fast to load','🎯 Zero dependencies','📱 Works on touch','♿ Respects visitors','🚀 Feel of GSAP, size of a tweet'].forEach(function(t){var d=document.createElement('div');d.className='card';d.innerHTML='<h2>'+t+'</h2><p>This card revealed itself the moment 15% entered the viewport. Swap the emoji and copy for your own sections.</p>';list.appendChild(d);});\nvar io=new IntersectionObserver(function(entries){entries.forEach(function(en){if(en.isIntersecting){en.target.classList.add('visible');io.unobserve(en.target);}});},{threshold:.15});\ndocument.querySelectorAll('.card').forEach(function(c){io.observe(c)});</script></body></html>",
  "previewHeight": 640,
  "files": [
   {
    "name": "index.html",
    "lang": "html",
    "code": "<body><main><h1>Scroll down ↓</h1><p>Each card reveals itself at 15% visibility, once.</p><div id=\"list\"></div></main>"
   },
   {
    "name": "style.css",
    "lang": "css",
    "code": "body{margin:0;font-family:Inter,system-ui;background:#f8fafc;color:#0f172a;padding:34px 20px}main{max-width:760px;margin:auto}h1{text-align:center}.card{background:white;border:1px solid #e2e8f0;border-radius:20px;padding:26px;margin:16px 0;opacity:0;transform:translateY(36px);transition:opacity .6s ease,transform .6s cubic-bezier(.2,.8,.2,1)}.card.visible{opacity:1;transform:none}.card h2{margin:0 0 6px}.card p{color:#64748b;line-height:1.65}"
   },
   {
    "name": "script.js",
    "lang": "js",
    "code": "var list=document.getElementById('list');\n['⚡ Fast to load','🎯 Zero dependencies','📱 Works on touch','♿ Respects visitors','🚀 Feel of GSAP, size of a tweet'].forEach(function(t){var d=document.createElement('div');d.className='card';d.innerHTML='<h2>'+t+'</h2><p>This card revealed itself the moment 15% entered the viewport. Swap the emoji and copy for your own sections.</p>';list.appendChild(d);});\nvar io=new IntersectionObserver(function(entries){entries.forEach(function(en){if(en.isIntersecting){en.target.classList.add('visible');io.unobserve(en.target);}});},{threshold:.15});\ndocument.querySelectorAll('.card').forEach(function(c){io.observe(c)});"
   }
  ],
  "howto": "threshold .15 means 15% visible triggers. unobserve() makes each animation play once.",
  "featured": true
 },
 {
  "id": "gooey-blob",
  "title": "Morphing Blob Shape",
  "category": "Animations & Effects",
  "desc": "A blob that continuously morphs its border-radius with a gradient — pure CSS magic.",
  "icon": "🫠",
  "difficulty": "Beginner",
  "tags": [
   "blob",
   "morph",
   "css-animation",
   "shape"
  ],
  "stacks": [
   "html"
  ],
  "preview": "<!DOCTYPE html><html lang=\"en\"><head><meta charset=\"UTF-8\"><meta name=\"viewport\" content=\"width=device-width, initial-scale=1.0\"><style>body{margin:0;min-height:100vh;display:grid;place-items:center;background:linear-gradient(135deg,#fdf4ff,#eff6ff);font-family:Inter,system-ui;color:#3b0764;text-align:center;padding:22px}.blob{width:210px;height:210px;margin:0 auto 26px;display:grid;place-items:center;font-size:4.5rem;background:linear-gradient(135deg,#f59e0b,#ec4899,#8b5cf6);border-radius:58% 42% 55% 45%/55% 48% 52% 45%;animation:morph 9s ease-in-out infinite}@keyframes morph{0%,100%{border-radius:58% 42% 55% 45%/55% 48% 52% 45%}33%{border-radius:45% 55% 48% 52%/60% 40% 60% 40%}66%{border-radius:52% 48% 62% 38%/45% 62% 38% 55%}}h1{margin:0 0 8px}p{color:#6d28d9}</style></head><body><main><div class=\"blob\">✨</div><h1>Morphing blob</h1><p>One element, one keyframe, endless organic motion.</p></main></body></html>",
  "previewHeight": 520,
  "files": [
   {
    "name": "index.html",
    "lang": "html",
    "code": "<body><main><div class=\"blob\">✨</div><h1>Morphing blob</h1><p>One element, one keyframe, endless organic motion.</p></main>"
   },
   {
    "name": "style.css",
    "lang": "css",
    "code": "body{margin:0;min-height:100vh;display:grid;place-items:center;background:linear-gradient(135deg,#fdf4ff,#eff6ff);font-family:Inter,system-ui;color:#3b0764;text-align:center;padding:22px}.blob{width:210px;height:210px;margin:0 auto 26px;display:grid;place-items:center;font-size:4.5rem;background:linear-gradient(135deg,#f59e0b,#ec4899,#8b5cf6);border-radius:58% 42% 55% 45%/55% 48% 52% 45%;animation:morph 9s ease-in-out infinite}@keyframes morph{0%,100%{border-radius:58% 42% 55% 45%/55% 48% 52% 45%}33%{border-radius:45% 55% 48% 52%/60% 40% 60% 40%}66%{border-radius:52% 48% 62% 38%/45% 62% 38% 55%}}h1{margin:0 0 8px}p{color:#6d28d9}"
   }
  ],
  "howto": "Put an icon/image inside; tune duration for calm (12s) or playful (5s) energy.",
  "featured": false
 },
 {
  "id": "skeleton-loading",
  "title": "Skeleton Loading Screens",
  "category": "Animations & Effects",
  "desc": "Shimmering placeholder cards while data loads — perceived performance, zero spinners.",
  "icon": "🦴",
  "difficulty": "Beginner",
  "tags": [
   "skeleton",
   "loading",
   "shimmer",
   "ux"
  ],
  "stacks": [
   "html"
  ],
  "preview": "<!DOCTYPE html><html lang=\"en\"><head><meta charset=\"UTF-8\"><meta name=\"viewport\" content=\"width=device-width, initial-scale=1.0\"><style>body{margin:0;font-family:Inter,system-ui;background:#f8fafc;color:#0f172a;padding:30px;text-align:center}.grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(230px,1fr));gap:16px;max-width:900px;margin:22px auto}.sk{background:white;border:1px solid #e2e8f0;border-radius:20px;padding:20px}.shimmer{background:linear-gradient(100deg,#e2e8f0 40%,#f8fafc 50%,#e2e8f0 60%);background-size:200% 100%;animation:sh 1.4s infinite;border-radius:12px}@keyframes sh{to{background-position:-200% 0}}.img{height:130px}.line{height:16px;margin-top:12px}.line.short{width:60%}.card{background:white;border:1px solid #e2e8f0;border-radius:20px;padding:20px;text-align:center}.card .emoji{font-size:3rem}button{border:0;border-radius:999px;padding:13px 22px;font-weight:900;background:#2563eb;color:white;cursor:pointer}</style></head><body><main><h1>Loading states that feel instant</h1><div class=\"grid\" id=\"grid\"></div><button id=\"reload\">↻ Simulate reload</button><p id=\"note\">Skeleton pulses for 1.8s, then real cards swap in.</p></main><script>var grid=document.getElementById('grid');\nfunction skeletons(){grid.innerHTML='';for(var i=0;i<3;i++){var d=document.createElement('div');d.className='sk';d.innerHTML='<div class=\"shimmer img\"></div><div class=\"shimmer line\"></div><div class=\"shimmer line short\"></div>';grid.appendChild(d);}}\nfunction real(){grid.innerHTML='';[['🚀','Rocket Launch','#dbeafe'],['🌈','Rainbow Day','#fce7f3'],['🎧','Music Vibes','#dcfce7']].forEach(function(p){var d=document.createElement('div');d.className='card';d.innerHTML='<div class=\"emoji\" style=\"background:'+p[2]+';border-radius:14px;padding:26px\">'+p[0]+'</div><h3>'+p[1]+'</h3><p>Real content loaded.</p>';grid.appendChild(d);});}\nfunction cycle(){skeletons();setTimeout(real,1800);}\ndocument.getElementById('reload').onclick=cycle;cycle();</script></body></html>",
  "previewHeight": 560,
  "files": [
   {
    "name": "index.html",
    "lang": "html",
    "code": "<body><main><h1>Loading states that feel instant</h1><div class=\"grid\" id=\"grid\"></div><button id=\"reload\">↻ Simulate reload</button><p id=\"note\">Skeleton pulses for 1.8s, then real cards swap in.</p></main>"
   },
   {
    "name": "style.css",
    "lang": "css",
    "code": "body{margin:0;font-family:Inter,system-ui;background:#f8fafc;color:#0f172a;padding:30px;text-align:center}.grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(230px,1fr));gap:16px;max-width:900px;margin:22px auto}.sk{background:white;border:1px solid #e2e8f0;border-radius:20px;padding:20px}.shimmer{background:linear-gradient(100deg,#e2e8f0 40%,#f8fafc 50%,#e2e8f0 60%);background-size:200% 100%;animation:sh 1.4s infinite;border-radius:12px}@keyframes sh{to{background-position:-200% 0}}.img{height:130px}.line{height:16px;margin-top:12px}.line.short{width:60%}.card{background:white;border:1px solid #e2e8f0;border-radius:20px;padding:20px;text-align:center}.card .emoji{font-size:3rem}button{border:0;border-radius:999px;padding:13px 22px;font-weight:900;background:#2563eb;color:white;cursor:pointer}"
   },
   {
    "name": "script.js",
    "lang": "js",
    "code": "var grid=document.getElementById('grid');\nfunction skeletons(){grid.innerHTML='';for(var i=0;i<3;i++){var d=document.createElement('div');d.className='sk';d.innerHTML='<div class=\"shimmer img\"></div><div class=\"shimmer line\"></div><div class=\"shimmer line short\"></div>';grid.appendChild(d);}}\nfunction real(){grid.innerHTML='';[['🚀','Rocket Launch','#dbeafe'],['🌈','Rainbow Day','#fce7f3'],['🎧','Music Vibes','#dcfce7']].forEach(function(p){var d=document.createElement('div');d.className='card';d.innerHTML='<div class=\"emoji\" style=\"background:'+p[2]+';border-radius:14px;padding:26px\">'+p[0]+'</div><h3>'+p[1]+'</h3><p>Real content loaded.</p>';grid.appendChild(d);});}\nfunction cycle(){skeletons();setTimeout(real,1800);}\ndocument.getElementById('reload').onclick=cycle;cycle();"
   }
  ],
  "howto": "Match skeleton heights to real content to avoid layout shift.",
  "featured": true
 },
 {
  "id": "cursor-glow",
  "title": "Cursor Glow Follower",
  "category": "Animations & Effects",
  "desc": "A soft radial glow trails your cursor — instant atmosphere for dark heroes.",
  "icon": "🔦",
  "difficulty": "Intermediate",
  "tags": [
   "cursor",
   "glow",
   "mouse",
   "hero"
  ],
  "stacks": [
   "html"
  ],
  "preview": "<!DOCTYPE html><html lang=\"en\"><head><meta charset=\"UTF-8\"><meta name=\"viewport\" content=\"width=device-width, initial-scale=1.0\"><style>body{margin:0;min-height:100vh;background:#0b0812;color:white;font-family:Inter,system-ui;display:grid;place-items:center;text-align:center;overflow:hidden}.glow{position:fixed;width:420px;height:420px;border-radius:50%;pointer-events:none;background:radial-gradient(circle,rgba(168,85,247,.35),rgba(245,158,11,.14) 45%,transparent 70%);transform:translate(-50%,-50%);left:50%;top:50%}main{position:relative;z-index:1}h1{font-size:clamp(2rem,6vw,3.6rem);margin:0}p{color:#a79fc0}</style></head><body><main><h1>Move your mouse ✨</h1><p>The glow eases behind the pointer with lerp smoothing.</p></main><div class=\"glow\" id=\"glow\"></div><script>var gx=innerWidth/2,gy=innerHeight/2,tx=gx,ty=gy;\ndocument.addEventListener('pointermove',function(e){tx=e.clientX;ty=e.clientY;});\n(function loop(){gx+=(tx-gx)*.12;gy+=(ty-gy)*.12;glow.style.left=gx+'px';glow.style.top=gy+'px';requestAnimationFrame(loop);})();</script></body></html>",
  "previewHeight": 520,
  "files": [
   {
    "name": "index.html",
    "lang": "html",
    "code": "<body><main><h1>Move your mouse ✨</h1><p>The glow eases behind the pointer with lerp smoothing.</p></main><div class=\"glow\" id=\"glow\"></div>"
   },
   {
    "name": "style.css",
    "lang": "css",
    "code": "body{margin:0;min-height:100vh;background:#0b0812;color:white;font-family:Inter,system-ui;display:grid;place-items:center;text-align:center;overflow:hidden}.glow{position:fixed;width:420px;height:420px;border-radius:50%;pointer-events:none;background:radial-gradient(circle,rgba(168,85,247,.35),rgba(245,158,11,.14) 45%,transparent 70%);transform:translate(-50%,-50%);left:50%;top:50%}main{position:relative;z-index:1}h1{font-size:clamp(2rem,6vw,3.6rem);margin:0}p{color:#a79fc0}"
   },
   {
    "name": "script.js",
    "lang": "js",
    "code": "var gx=innerWidth/2,gy=innerHeight/2,tx=gx,ty=gy;\ndocument.addEventListener('pointermove',function(e){tx=e.clientX;ty=e.clientY;});\n(function loop(){gx+=(tx-gx)*.12;gy+=(ty-gy)*.12;glow.style.left=gx+'px';glow.style.top=gy+'px';requestAnimationFrame(loop);})();"
   }
  ],
  "howto": "The .12 lerp factor controls trail smoothness. Hide on touch: @media (hover:none){.glow{display:none}}.",
  "featured": false
 },
 {
  "id": "text-stroke-hover",
  "title": "Outlined Text Hover",
  "category": "Animations & Effects",
  "desc": "Giant outlined words that fill with color on hover — bold portfolio typography.",
  "icon": "🔤",
  "difficulty": "Beginner",
  "tags": [
   "typography",
   "outline",
   "hover",
   "css"
  ],
  "stacks": [
   "html"
  ],
  "preview": "<!DOCTYPE html><html lang=\"en\"><head><meta charset=\"UTF-8\"><meta name=\"viewport\" content=\"width=device-width, initial-scale=1.0\"><style>body{margin:0;min-height:100vh;display:grid;place-items:center;background:#fff7ed;font-family:Inter,system-ui;text-align:center;padding:22px}.outline{font-size:clamp(3.4rem,13vw,7.5rem);line-height:1;margin:0;color:transparent;-webkit-text-stroke:2.5px #431407;letter-spacing:.02em}.outline.grad{-webkit-text-stroke:2.5px #db2777;transition:.3s;cursor:default}.outline.grad:hover{color:#db2777;-webkit-text-stroke:2.5px transparent}p{color:#78716c;font-weight:700}</style></head><body><main><h1 class=\"outline\">CODE</h1><h1 class=\"outline grad\">KHAZANA</h1><p>Hover / tap the second word.</p></main></body></html>",
  "previewHeight": 520,
  "files": [
   {
    "name": "index.html",
    "lang": "html",
    "code": "<body><main><h1 class=\"outline\">CODE</h1><h1 class=\"outline grad\">KHAZANA</h1><p>Hover / tap the second word.</p></main>"
   },
   {
    "name": "style.css",
    "lang": "css",
    "code": "body{margin:0;min-height:100vh;display:grid;place-items:center;background:#fff7ed;font-family:Inter,system-ui;text-align:center;padding:22px}.outline{font-size:clamp(3.4rem,13vw,7.5rem);line-height:1;margin:0;color:transparent;-webkit-text-stroke:2.5px #431407;letter-spacing:.02em}.outline.grad{-webkit-text-stroke:2.5px #db2777;transition:.3s;cursor:default}.outline.grad:hover{color:#db2777;-webkit-text-stroke:2.5px transparent}p{color:#78716c;font-weight:700}"
   }
  ],
  "howto": "text-stroke needs -webkit prefix (works in all modern browsers). Fill color appears on hover.",
  "featured": false
 },
 {
  "id": "wave-divider",
  "title": "Animated Wave Divider",
  "category": "Animations & Effects",
  "desc": "Layered SVG waves drifting over a section break — the friendliest section transition.",
  "icon": "🌊",
  "difficulty": "Beginner",
  "tags": [
   "wave",
   "svg",
   "divider",
   "section"
  ],
  "stacks": [
   "html"
  ],
  "preview": "<!DOCTYPE html><html lang=\"en\"><head><meta charset=\"UTF-8\"><meta name=\"viewport\" content=\"width=device-width, initial-scale=1.0\"><style>body{margin:0;font-family:Inter,system-ui}.top{background:#2563eb;color:white;padding:90px 24px 60px;text-align:center}.top h1{font-size:clamp(2.2rem,6vw,3.6rem);margin:0}.waves{position:relative;height:120px;background:#2563eb;overflow:hidden}.waves svg{position:absolute;bottom:0;left:0;width:200%;height:100%}.w1{fill:rgba(255,255,255,.35);animation:slide 9s linear infinite}.w2{fill:#fff;animation:slide 14s linear infinite reverse}@keyframes slide{to{transform:translateX(-50%)}}.bottom{background:#fff;color:#0f172a;padding:70px 24px 90px;text-align:center}.bottom h2{margin-top:0}</style></head><body><section class=\"top\"><h1>Section one</h1><p>And the wave below flows into the next color.</p></section><div class=\"waves\"><svg viewBox=\"0 0 1200 120\" preserveAspectRatio=\"none\"><path class=\"w1\" d=\"M0,60 C300,110 600,10 900,60 C1050,85 1150,70 1200,60 L1200,120 L0,120 Z\"/></svg><svg viewBox=\"0 0 1200 120\" preserveAspectRatio=\"none\"><path class=\"w2\" d=\"M0,70 C350,20 650,115 950,65 C1080,45 1160,60 1200,70 L1200,120 L0,120 Z\"/></svg></div><section class=\"bottom\"><h2>Section two</h2><p>Two translucent SVG layers, sliding opposite directions.</p></section></body></html>",
  "previewHeight": 620,
  "files": [
   {
    "name": "index.html",
    "lang": "html",
    "code": "<body><section class=\"top\"><h1>Section one</h1><p>And the wave below flows into the next color.</p></section><div class=\"waves\"><svg viewBox=\"0 0 1200 120\" preserveAspectRatio=\"none\"><path class=\"w1\" d=\"M0,60 C300,110 600,10 900,60 C1050,85 1150,70 1200,60 L1200,120 L0,120 Z\"/></svg><svg viewBox=\"0 0 1200 120\" preserveAspectRatio=\"none\"><path class=\"w2\" d=\"M0,70 C350,20 650,115 950,65 C1080,45 1160,60 1200,70 L1200,120 L0,120 Z\"/></svg></div><section class=\"bottom\"><h2>Section two</h2><p>Two translucent SVG layers, sliding opposite directions.</p></section>"
   },
   {
    "name": "style.css",
    "lang": "css",
    "code": "body{margin:0;font-family:Inter,system-ui}.top{background:#2563eb;color:white;padding:90px 24px 60px;text-align:center}.top h1{font-size:clamp(2.2rem,6vw,3.6rem);margin:0}.waves{position:relative;height:120px;background:#2563eb;overflow:hidden}.waves svg{position:absolute;bottom:0;left:0;width:200%;height:100%}.w1{fill:rgba(255,255,255,.35);animation:slide 9s linear infinite}.w2{fill:#fff;animation:slide 14s linear infinite reverse}@keyframes slide{to{transform:translateX(-50%)}}.bottom{background:#fff;color:#0f172a;padding:70px 24px 90px;text-align:center}.bottom h2{margin-top:0}"
   }
  ],
  "howto": "Each SVG layer is 200% wide; translating -50% loops seamlessly. Swap fills to match your section colors.",
  "featured": false
 },
 {
  "id": "progress-steps",
  "title": "Animated Progress Steps",
  "category": "Animations & Effects",
  "desc": "Checkout-style stepper that fills and checks off steps as you advance.",
  "icon": "👣",
  "difficulty": "Intermediate",
  "tags": [
   "steps",
   "progress",
   "checkout",
   "ui"
  ],
  "stacks": [
   "html"
  ],
  "preview": "<!DOCTYPE html><html lang=\"en\"><head><meta charset=\"UTF-8\"><meta name=\"viewport\" content=\"width=device-width, initial-scale=1.0\"><style>body{margin:0;min-height:100vh;display:grid;place-items:center;background:#f8fafc;font-family:Inter,system-ui;color:#0f172a;padding:22px;text-align:center}.steps{display:flex;align-items:flex-start;justify-content:center;margin:36px 0 18px}.step{display:flex;flex-direction:column;align-items:center;gap:8px;width:86px}.dot{width:44px;height:44px;border-radius:50%;display:grid;place-items:center;background:white;border:2px solid #cbd5e1;font-weight:900;transition:.3s;z-index:1}.step.active .dot{background:#2563eb;color:white;border-color:#2563eb}.step.done .dot{background:#22c55e;color:white;border-color:#22c55e}.bar{flex:1;height:4px;background:#e2e8f0;margin-top:22px;border-radius:99px;overflow:hidden}.bar i{display:block;height:100%;width:0;background:#22c55e;transition:width .4s}.row{display:flex;gap:10px;justify-content:center}button{border:0;border-radius:999px;padding:13px 22px;font-weight:900;cursor:pointer;background:#2563eb;color:white}button.alt{background:#e2e8f0;color:#0f172a}</style></head><body><main><h1>Place your order</h1><div class=\"steps\" id=\"steps\"></div><p id=\"msg\">Step 1 of 4</p><div class=\"row\"><button id=\"prev\">← Back</button><button id=\"next\">Continue →</button></div></main><script>var labels=['Cart','Address','Payment','Done'],current=1,steps=document.getElementById('steps');\nlabels.forEach(function(label,i){var d=document.createElement('div');d.className='step';d.innerHTML='<div class=\"dot\">'+(i+1)+'</div><small>'+label+'</small>';steps.appendChild(d);if(i<labels.length-1){var b=document.createElement('div');b.className='bar';b.innerHTML='<i></i>';steps.appendChild(b);}});\nfunction paint(){steps.querySelectorAll('.step').forEach(function(s,i){s.classList.toggle('done',i<current);s.classList.toggle('active',i===current-1);s.querySelector('.dot').textContent=i<current-1?'✓':String(i+1);});steps.querySelectorAll('.bar i').forEach(function(fill,i){fill.style.width=i<current-1?'100%':'0%';});msg.textContent='Step '+current+' of '+labels.length+(current===labels.length?' — all done 🎉':'');}\ndocument.getElementById('next').onclick=function(){current=Math.min(labels.length,current+1);paint();};\ndocument.getElementById('prev').onclick=function(){current=Math.max(1,current-1);paint();};\npaint();</script></body></html>",
  "previewHeight": 520,
  "files": [
   {
    "name": "index.html",
    "lang": "html",
    "code": "<body><main><h1>Place your order</h1><div class=\"steps\" id=\"steps\"></div><p id=\"msg\">Step 1 of 4</p><div class=\"row\"><button id=\"prev\">← Back</button><button id=\"next\">Continue →</button></div></main>"
   },
   {
    "name": "style.css",
    "lang": "css",
    "code": "body{margin:0;min-height:100vh;display:grid;place-items:center;background:#f8fafc;font-family:Inter,system-ui;color:#0f172a;padding:22px;text-align:center}.steps{display:flex;align-items:flex-start;justify-content:center;margin:36px 0 18px}.step{display:flex;flex-direction:column;align-items:center;gap:8px;width:86px}.dot{width:44px;height:44px;border-radius:50%;display:grid;place-items:center;background:white;border:2px solid #cbd5e1;font-weight:900;transition:.3s;z-index:1}.step.active .dot{background:#2563eb;color:white;border-color:#2563eb}.step.done .dot{background:#22c55e;color:white;border-color:#22c55e}.bar{flex:1;height:4px;background:#e2e8f0;margin-top:22px;border-radius:99px;overflow:hidden}.bar i{display:block;height:100%;width:0;background:#22c55e;transition:width .4s}.row{display:flex;gap:10px;justify-content:center}button{border:0;border-radius:999px;padding:13px 22px;font-weight:900;cursor:pointer;background:#2563eb;color:white}button.alt{background:#e2e8f0;color:#0f172a}"
   },
   {
    "name": "script.js",
    "lang": "js",
    "code": "var labels=['Cart','Address','Payment','Done'],current=1,steps=document.getElementById('steps');\nlabels.forEach(function(label,i){var d=document.createElement('div');d.className='step';d.innerHTML='<div class=\"dot\">'+(i+1)+'</div><small>'+label+'</small>';steps.appendChild(d);if(i<labels.length-1){var b=document.createElement('div');b.className='bar';b.innerHTML='<i></i>';steps.appendChild(b);}});\nfunction paint(){steps.querySelectorAll('.step').forEach(function(s,i){s.classList.toggle('done',i<current);s.classList.toggle('active',i===current-1);s.querySelector('.dot').textContent=i<current-1?'✓':String(i+1);});steps.querySelectorAll('.bar i').forEach(function(fill,i){fill.style.width=i<current-1?'100%':'0%';});msg.textContent='Step '+current+' of '+labels.length+(current===labels.length?' — all done 🎉':'');}\ndocument.getElementById('next').onclick=function(){current=Math.min(labels.length,current+1);paint();};\ndocument.getElementById('prev').onclick=function(){current=Math.max(1,current-1);paint();};\npaint();"
   }
  ],
  "howto": "Drive current from your form validation; bars fill between completed steps.",
  "featured": false
 },
 {
  "id": "register-form",
  "title": "Register Form (Full)",
  "category": "Login & Auth",
  "desc": "Complete signup: name, email, password strength, confirm match and terms checkbox.",
  "icon": "📝",
  "difficulty": "Beginner",
  "tags": [
   "register",
   "signup",
   "form",
   "validation"
  ],
  "stacks": [
   "html"
  ],
  "preview": "<!DOCTYPE html><html lang=\"en\"><head><meta charset=\"UTF-8\"><meta name=\"viewport\" content=\"width=device-width, initial-scale=1.0\"><style>body{margin:0;min-height:100vh;display:grid;place-items:center;background:linear-gradient(135deg,#ecfccb,#fef9c3);font-family:Inter,system-ui;padding:22px;color:#365314}.card{width:min(440px,100%);background:white;border:1px solid #d9f99d;border-radius:26px;padding:32px;box-shadow:0 22px 60px rgba(101,163,13,.15)}h1{margin:0 0 4px}.sub{color:#78716c;margin:0 0 16px}label{display:block;font-weight:800;font-size:.8rem;letter-spacing:.05em;margin:15px 0 6px}input{width:100%;padding:13px;border:1.5px solid #d9f99d;border-radius:12px;font-size:1rem}input:focus{outline:3px solid #ecfccb;border-color:#65a30d}.check{display:flex;gap:9px;align-items:flex-start;font-weight:600;letter-spacing:0}.check input{width:auto;margin-top:2px}button{width:100%;margin-top:20px;border:0;border-radius:999px;padding:15px;background:linear-gradient(90deg,#65a30d,#059669);color:white;font-weight:900;cursor:pointer}.err{display:none;background:#fef2f2;color:#b91c1c;border:1px solid #fecaca;border-radius:11px;padding:11px 13px;margin-bottom:12px}.foot{text-align:center;color:#78716c;margin-top:18px}.foot a{color:#65a30d;font-weight:800}</style></head><body><form class=\"card\" id=\"f\" novalidate><h1>Create account</h1><p class=\"sub\">Free forever. No spam, ever.</p><div class=\"err\" id=\"err\"></div><label>Full name</label><input id=\"name\" placeholder=\"Atharva Suryawanshi\"><label>Email</label><input id=\"email\" type=\"email\" placeholder=\"you@example.com\"><label>Password</label><input id=\"pw\" type=\"password\" placeholder=\"At least 8 characters\"><label>Confirm password</label><input id=\"pw2\" type=\"password\" placeholder=\"Repeat password\"><label class=\"check\"><input type=\"checkbox\" id=\"terms\"> I agree to the Terms & Privacy Policy</label><button>Create my account</button><p class=\"foot\">Already have an account? <a href=\"#\">Sign in</a></p></form><script>document.getElementById('f').addEventListener('submit',function(e){e.preventDefault();var err=document.getElementById('err');function fail(m){err.textContent=m;err.style.display='block';}\nif(name.value.trim().length<2)return fail('Please enter your full name.');\nif(!/^[^\\s@]+@[^\\s@]+\\.[^\\s@]+$/.test(email.value.trim()))return fail('Enter a valid email address.');\nif(pw.value.length<8)return fail('Password must be at least 8 characters.');\nif(pw.value!==pw2.value)return fail('Passwords do not match.');\nif(!terms.checked)return fail('Please accept the Terms to continue.');\nerr.style.display='none';document.querySelector('button').textContent='Account created ✓ (demo)';});</script></body></html>",
  "previewHeight": 680,
  "files": [
   {
    "name": "index.html",
    "lang": "html",
    "code": "<body><form class=\"card\" id=\"f\" novalidate><h1>Create account</h1><p class=\"sub\">Free forever. No spam, ever.</p><div class=\"err\" id=\"err\"></div><label>Full name</label><input id=\"name\" placeholder=\"Atharva Suryawanshi\"><label>Email</label><input id=\"email\" type=\"email\" placeholder=\"you@example.com\"><label>Password</label><input id=\"pw\" type=\"password\" placeholder=\"At least 8 characters\"><label>Confirm password</label><input id=\"pw2\" type=\"password\" placeholder=\"Repeat password\"><label class=\"check\"><input type=\"checkbox\" id=\"terms\"> I agree to the Terms & Privacy Policy</label><button>Create my account</button><p class=\"foot\">Already have an account? <a href=\"#\">Sign in</a></p></form>"
   },
   {
    "name": "style.css",
    "lang": "css",
    "code": "body{margin:0;min-height:100vh;display:grid;place-items:center;background:linear-gradient(135deg,#ecfccb,#fef9c3);font-family:Inter,system-ui;padding:22px;color:#365314}.card{width:min(440px,100%);background:white;border:1px solid #d9f99d;border-radius:26px;padding:32px;box-shadow:0 22px 60px rgba(101,163,13,.15)}h1{margin:0 0 4px}.sub{color:#78716c;margin:0 0 16px}label{display:block;font-weight:800;font-size:.8rem;letter-spacing:.05em;margin:15px 0 6px}input{width:100%;padding:13px;border:1.5px solid #d9f99d;border-radius:12px;font-size:1rem}input:focus{outline:3px solid #ecfccb;border-color:#65a30d}.check{display:flex;gap:9px;align-items:flex-start;font-weight:600;letter-spacing:0}.check input{width:auto;margin-top:2px}button{width:100%;margin-top:20px;border:0;border-radius:999px;padding:15px;background:linear-gradient(90deg,#65a30d,#059669);color:white;font-weight:900;cursor:pointer}.err{display:none;background:#fef2f2;color:#b91c1c;border:1px solid #fecaca;border-radius:11px;padding:11px 13px;margin-bottom:12px}.foot{text-align:center;color:#78716c;margin-top:18px}.foot a{color:#65a30d;font-weight:800}"
   },
   {
    "name": "script.js",
    "lang": "js",
    "code": "document.getElementById('f').addEventListener('submit',function(e){e.preventDefault();var err=document.getElementById('err');function fail(m){err.textContent=m;err.style.display='block';}\nif(name.value.trim().length<2)return fail('Please enter your full name.');\nif(!/^[^\\s@]+@[^\\s@]+\\.[^\\s@]+$/.test(email.value.trim()))return fail('Enter a valid email address.');\nif(pw.value.length<8)return fail('Password must be at least 8 characters.');\nif(pw.value!==pw2.value)return fail('Passwords do not match.');\nif(!terms.checked)return fail('Please accept the Terms to continue.');\nerr.style.display='none';document.querySelector('button').textContent='Account created ✓ (demo)';});"
   }
  ],
  "howto": "All five checks run client-side — mirror them server-side too; never trust the browser alone.",
  "featured": true
 },
 {
  "id": "profile-settings-form",
  "title": "Profile Settings Form",
  "category": "Forms & Inputs",
  "desc": "Avatar upload preview, name/bio fields and notification toggles in one settings page.",
  "icon": "👤",
  "difficulty": "Intermediate",
  "tags": [
   "profile",
   "settings",
   "avatar",
   "form"
  ],
  "stacks": [
   "html"
  ],
  "preview": "<!DOCTYPE html><html lang=\"en\"><head><meta charset=\"UTF-8\"><meta name=\"viewport\" content=\"width=device-width, initial-scale=1.0\"><style>body{margin:0;font-family:Inter,system-ui;background:#f8fafc;color:#0f172a;padding:28px}main{max-width:720px;margin:auto;background:white;border:1px solid #e2e8f0;border-radius:24px;padding:30px;box-shadow:0 18px 50px rgba(15,23,42,.08)}.head{display:flex;gap:18px;align-items:center;flex-wrap:wrap}.avatar{width:86px;height:86px;border-radius:50%;background:linear-gradient(135deg,#93c5fd,#c4b5fd);display:grid;place-items:center;font-size:2.5rem;overflow:hidden}.avatar img{width:100%;height:100%;object-fit:cover}.upload{background:#eff6ff;color:#2563eb;border:1px solid #bfdbfe;border-radius:999px;padding:10px 16px;font-weight:800;cursor:pointer}h1{margin:0}p{color:#64748b;margin:4px 0 0}label{display:block;font-weight:800;font-size:.82rem;letter-spacing:.04em;margin:18px 0 7px}input:not([type=checkbox]),textarea{width:100%;padding:13px;border:1.5px solid #e2e8f0;border-radius:12px;font-size:1rem;font-family:inherit}textarea{resize:vertical}.switchrow{display:flex;justify-content:space-between;align-items:center;background:#f8fafc;border:1px solid #e2e8f0;border-radius:13px;padding:13px 15px}button{margin-top:20px;border:0;border-radius:999px;padding:14px 26px;background:#2563eb;color:white;font-weight:900;cursor:pointer}#msg{color:#059669;font-weight:800}</style></head><body><main><div class=\"head\"><div class=\"avatar\" id=\"avatar\">🧑‍💻</div><div><h1>Profile settings</h1><p>How you appear to the world.</p></div><label class=\"upload\">Change photo<input type=\"file\" id=\"file\" accept=\"image/*\" hidden></label></div><form id=\"f\"><label>Display name</label><input id=\"name\" value=\"Atharva Suryawanshi\"><label>Headline</label><input id=\"headline\" value=\"Full-stack developer\"><label>Bio</label><textarea id=\"bio\" rows=\"3\">Building useful web apps with JavaScript and Python.</textarea><label class=\"switchrow\"><span>Email notifications</span><input type=\"checkbox\" id=\"toggle1\" checked></label><label class=\"switchrow\"><span>Weekly digest</span><input type=\"checkbox\" id=\"toggle2\"></label><button>Save changes</button><p id=\"msg\"></p></form></main><script>file.addEventListener('change',function(){var f=file.files[0];if(!f)return;avatar.innerHTML='';var img=document.createElement('img');img.src=URL.createObjectURL(f);avatar.appendChild(img);});\ndocument.getElementById('f').addEventListener('submit',function(e){e.preventDefault();msg.textContent='✓ Saved (demo) — name: '+name.value;});</script></body></html>",
  "previewHeight": 640,
  "files": [
   {
    "name": "index.html",
    "lang": "html",
    "code": "<body><main><div class=\"head\"><div class=\"avatar\" id=\"avatar\">🧑‍💻</div><div><h1>Profile settings</h1><p>How you appear to the world.</p></div><label class=\"upload\">Change photo<input type=\"file\" id=\"file\" accept=\"image/*\" hidden></label></div><form id=\"f\"><label>Display name</label><input id=\"name\" value=\"Atharva Suryawanshi\"><label>Headline</label><input id=\"headline\" value=\"Full-stack developer\"><label>Bio</label><textarea id=\"bio\" rows=\"3\">Building useful web apps with JavaScript and Python.</textarea><label class=\"switchrow\"><span>Email notifications</span><input type=\"checkbox\" id=\"toggle1\" checked></label><label class=\"switchrow\"><span>Weekly digest</span><input type=\"checkbox\" id=\"toggle2\"></label><button>Save changes</button><p id=\"msg\"></p></form></main>"
   },
   {
    "name": "style.css",
    "lang": "css",
    "code": "body{margin:0;font-family:Inter,system-ui;background:#f8fafc;color:#0f172a;padding:28px}main{max-width:720px;margin:auto;background:white;border:1px solid #e2e8f0;border-radius:24px;padding:30px;box-shadow:0 18px 50px rgba(15,23,42,.08)}.head{display:flex;gap:18px;align-items:center;flex-wrap:wrap}.avatar{width:86px;height:86px;border-radius:50%;background:linear-gradient(135deg,#93c5fd,#c4b5fd);display:grid;place-items:center;font-size:2.5rem;overflow:hidden}.avatar img{width:100%;height:100%;object-fit:cover}.upload{background:#eff6ff;color:#2563eb;border:1px solid #bfdbfe;border-radius:999px;padding:10px 16px;font-weight:800;cursor:pointer}h1{margin:0}p{color:#64748b;margin:4px 0 0}label{display:block;font-weight:800;font-size:.82rem;letter-spacing:.04em;margin:18px 0 7px}input:not([type=checkbox]),textarea{width:100%;padding:13px;border:1.5px solid #e2e8f0;border-radius:12px;font-size:1rem;font-family:inherit}textarea{resize:vertical}.switchrow{display:flex;justify-content:space-between;align-items:center;background:#f8fafc;border:1px solid #e2e8f0;border-radius:13px;padding:13px 15px}button{margin-top:20px;border:0;border-radius:999px;padding:14px 26px;background:#2563eb;color:white;font-weight:900;cursor:pointer}#msg{color:#059669;font-weight:800}"
   },
   {
    "name": "script.js",
    "lang": "js",
    "code": "file.addEventListener('change',function(){var f=file.files[0];if(!f)return;avatar.innerHTML='';var img=document.createElement('img');img.src=URL.createObjectURL(f);avatar.appendChild(img);});\ndocument.getElementById('f').addEventListener('submit',function(e){e.preventDefault();msg.textContent='✓ Saved (demo) — name: '+name.value;});"
   }
  ],
  "howto": "Avatar preview uses object URLs — upload the real file to your API on save.",
  "featured": false
 },
 {
  "id": "search-bar-advanced",
  "title": "Advanced Search Bar",
  "category": "Forms & Inputs",
  "desc": "Search input with recent searches, popular tags and keyboard hints.",
  "icon": "🔎",
  "difficulty": "Intermediate",
  "tags": [
   "search",
   "input",
   "ui",
   "tags"
  ],
  "stacks": [
   "html"
  ],
  "preview": "<!DOCTYPE html><html lang=\"en\"><head><meta charset=\"UTF-8\"><meta name=\"viewport\" content=\"width=device-width, initial-scale=1.0\"><style>body{margin:0;font-family:Inter,system-ui;background:linear-gradient(135deg,#e0f2fe,#fae8ff);color:#075985;padding:40px 20px}main{max-width:720px;margin:auto;text-align:center}h1{margin-bottom:22px}.box{display:flex;align-items:center;gap:10px;background:white;border:1.5px solid #bae6fd;border-radius:999px;padding:8px 8px 8px 20px;box-shadow:0 18px 45px rgba(2,132,199,.14)}.box input{flex:1;border:0;outline:0;font-size:1.05rem;min-width:0}.box kbd{background:#f0f9ff;border:1px solid #bae6fd;border-radius:7px;padding:4px 8px;color:#0284c7}.row{margin-top:16px;color:#0369a1;font-weight:700}.row button{border:1px solid #bae6fd;background:white;border-radius:999px;padding:7px 13px;margin:3px;font-weight:800;cursor:pointer;color:#0369a1}ul{list-style:none;padding:0;text-align:left}li{background:white;border:1px solid #e0f2fe;border-radius:13px;padding:13px 16px;margin:9px 0;font-weight:700}</style></head><body><main><h1>Search anything</h1><div class=\"box\"><span>⌕</span><input id=\"q\" placeholder=\"e.g. login, dashboard, weather…\"><kbd>↵</kbd></div><div class=\"row\"><span>Popular:</span><span id=\"tags\"></span></div><p id=\"out\">Start typing — matches appear as you go.</p><ul id=\"results\"></ul></main><script>var data=['Glass Login','OTP Verification Flow','JWT Auth API','Weather Widget','Pomodoro Timer','Snake Game','Dashboard Layout','Pricing Table','GitHub Profile README Generator'],q=document.getElementById('q'),results=document.getElementById('results'),out=document.getElementById('out');\n['login','weather','game','timer'].forEach(function(t){var b=document.createElement('button');b.textContent=t;b.onclick=function(){q.value=t;run();};tags.appendChild(b);});\nfunction run(){var v=q.value.trim().toLowerCase(),hits=data.filter(function(x){return x.toLowerCase().indexOf(v)>=0});results.innerHTML=hits.map(function(h){return '<li>'+h+'</li>'}).join('');out.textContent=v?('Found '+hits.length+' match(es) for “'+q.value+'”'):'Start typing — matches appear as you go.';}\nq.addEventListener('input',run);</script></body></html>",
  "previewHeight": 560,
  "files": [
   {
    "name": "index.html",
    "lang": "html",
    "code": "<body><main><h1>Search anything</h1><div class=\"box\"><span>⌕</span><input id=\"q\" placeholder=\"e.g. login, dashboard, weather…\"><kbd>↵</kbd></div><div class=\"row\"><span>Popular:</span><span id=\"tags\"></span></div><p id=\"out\">Start typing — matches appear as you go.</p><ul id=\"results\"></ul></main>"
   },
   {
    "name": "style.css",
    "lang": "css",
    "code": "body{margin:0;font-family:Inter,system-ui;background:linear-gradient(135deg,#e0f2fe,#fae8ff);color:#075985;padding:40px 20px}main{max-width:720px;margin:auto;text-align:center}h1{margin-bottom:22px}.box{display:flex;align-items:center;gap:10px;background:white;border:1.5px solid #bae6fd;border-radius:999px;padding:8px 8px 8px 20px;box-shadow:0 18px 45px rgba(2,132,199,.14)}.box input{flex:1;border:0;outline:0;font-size:1.05rem;min-width:0}.box kbd{background:#f0f9ff;border:1px solid #bae6fd;border-radius:7px;padding:4px 8px;color:#0284c7}.row{margin-top:16px;color:#0369a1;font-weight:700}.row button{border:1px solid #bae6fd;background:white;border-radius:999px;padding:7px 13px;margin:3px;font-weight:800;cursor:pointer;color:#0369a1}ul{list-style:none;padding:0;text-align:left}li{background:white;border:1px solid #e0f2fe;border-radius:13px;padding:13px 16px;margin:9px 0;font-weight:700}"
   },
   {
    "name": "script.js",
    "lang": "js",
    "code": "var data=['Glass Login','OTP Verification Flow','JWT Auth API','Weather Widget','Pomodoro Timer','Snake Game','Dashboard Layout','Pricing Table','GitHub Profile README Generator'],q=document.getElementById('q'),results=document.getElementById('results'),out=document.getElementById('out');\n['login','weather','game','timer'].forEach(function(t){var b=document.createElement('button');b.textContent=t;b.onclick=function(){q.value=t;run();};tags.appendChild(b);});\nfunction run(){var v=q.value.trim().toLowerCase(),hits=data.filter(function(x){return x.toLowerCase().indexOf(v)>=0});results.innerHTML=hits.map(function(h){return '<li>'+h+'</li>'}).join('');out.textContent=v?('Found '+hits.length+' match(es) for “'+q.value+'”'):'Start typing — matches appear as you go.';}\nq.addEventListener('input',run);"
   }
  ],
  "howto": "Recent searches: push queries to localStorage on Enter and render them above the tags.",
  "featured": false
 },
 {
  "id": "pricing-toggle",
  "title": "Pricing with Monthly/Yearly Toggle",
  "category": "Commerce UI",
  "desc": "Animated price switch — yearly shows discounted amounts with a save badge.",
  "icon": "💸",
  "difficulty": "Beginner",
  "tags": [
   "pricing",
   "toggle",
   "saas",
   "animation"
  ],
  "stacks": [
   "html"
  ],
  "preview": "<!DOCTYPE html><html lang=\"en\"><head><meta charset=\"UTF-8\"><meta name=\"viewport\" content=\"width=device-width, initial-scale=1.0\"><style>body{margin:0;font-family:Inter,system-ui;background:#f8fafc;color:#0f172a;text-align:center;padding:44px 20px}h1{margin:0 0 22px}.toggle{display:flex;gap:12px;align-items:center;justify-content:center;font-weight:900}.toggle em{color:#059669;font-style:normal;background:#dcfce7;border-radius:999px;padding:3px 9px;font-size:.78rem}#switch{width:62px;height:32px;border-radius:999px;border:0;background:#cbd5e1;position:relative;cursor:pointer}#switch i{position:absolute;top:4px;left:4px;width:24px;height:24px;border-radius:50%;background:white;transition:.25s;box-shadow:0 3px 9px rgba(0,0,0,.25)}#switch.on{background:#2563eb}#switch.on i{left:34px}.grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(220px,1fr));gap:16px;max-width:900px;margin:30px auto}.card{background:white;border:1px solid #e2e8f0;border-radius:22px;padding:28px}.card.hot{border:2px solid #2563eb;transform:scale(1.03)}.price{font-size:2.3rem;font-weight:900}.card button{width:100%;margin-top:18px;border:1.5px solid #2563eb;background:white;color:#2563eb;border-radius:999px;padding:12px;font-weight:900;cursor:pointer}.card.hot button{background:#2563eb;color:white}</style></head><body><main><h1>Simple pricing</h1><div class=\"toggle\"><span>Monthly</span><button id=\"switch\" role=\"switch\" aria-checked=\"false\" aria-label=\"Toggle yearly billing\"><i></i></button><span>Yearly <em>−20%</em></span></div><div class=\"grid\" id=\"grid\"></div></main><script>var plans=[['Starter',0,0],['Pro',499,399],['Team',1499,1199]],yearly=false,grid=document.getElementById('grid');\nfunction render(){grid.innerHTML='';plans.forEach(function(p,i){var price=yearly?p[2]:p[1];var d=document.createElement('div');d.className='card'+(i===1?' hot':'');d.innerHTML='<h3>'+p[0]+'</h3><div class=\"price\">₹'+price+'<small style=\"font-size:.9rem;color:#64748b\">/mo'+(yearly&&price?' billed yearly':'')+'</small></div><p>'+(i===0?'For trying things out':i===1?'For most developers':'For teams that ship')+'</p><button>Choose '+p[0]+'</button>';grid.appendChild(d);});}\ndocument.getElementById('switch').onclick=function(){yearly=!yearly;this.classList.toggle('on',yearly);this.setAttribute('aria-checked',yearly);render();};\nrender();</script></body></html>",
  "previewHeight": 560,
  "files": [
   {
    "name": "index.html",
    "lang": "html",
    "code": "<body><main><h1>Simple pricing</h1><div class=\"toggle\"><span>Monthly</span><button id=\"switch\" role=\"switch\" aria-checked=\"false\" aria-label=\"Toggle yearly billing\"><i></i></button><span>Yearly <em>−20%</em></span></div><div class=\"grid\" id=\"grid\"></div></main>"
   },
   {
    "name": "style.css",
    "lang": "css",
    "code": "body{margin:0;font-family:Inter,system-ui;background:#f8fafc;color:#0f172a;text-align:center;padding:44px 20px}h1{margin:0 0 22px}.toggle{display:flex;gap:12px;align-items:center;justify-content:center;font-weight:900}.toggle em{color:#059669;font-style:normal;background:#dcfce7;border-radius:999px;padding:3px 9px;font-size:.78rem}#switch{width:62px;height:32px;border-radius:999px;border:0;background:#cbd5e1;position:relative;cursor:pointer}#switch i{position:absolute;top:4px;left:4px;width:24px;height:24px;border-radius:50%;background:white;transition:.25s;box-shadow:0 3px 9px rgba(0,0,0,.25)}#switch.on{background:#2563eb}#switch.on i{left:34px}.grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(220px,1fr));gap:16px;max-width:900px;margin:30px auto}.card{background:white;border:1px solid #e2e8f0;border-radius:22px;padding:28px}.card.hot{border:2px solid #2563eb;transform:scale(1.03)}.price{font-size:2.3rem;font-weight:900}.card button{width:100%;margin-top:18px;border:1.5px solid #2563eb;background:white;color:#2563eb;border-radius:999px;padding:12px;font-weight:900;cursor:pointer}.card.hot button{background:#2563eb;color:white}"
   },
   {
    "name": "script.js",
    "lang": "js",
    "code": "var plans=[['Starter',0,0],['Pro',499,399],['Team',1499,1199]],yearly=false,grid=document.getElementById('grid');\nfunction render(){grid.innerHTML='';plans.forEach(function(p,i){var price=yearly?p[2]:p[1];var d=document.createElement('div');d.className='card'+(i===1?' hot':'');d.innerHTML='<h3>'+p[0]+'</h3><div class=\"price\">₹'+price+'<small style=\"font-size:.9rem;color:#64748b\">/mo'+(yearly&&price?' billed yearly':'')+'</small></div><p>'+(i===0?'For trying things out':i===1?'For most developers':'For teams that ship')+'</p><button>Choose '+p[0]+'</button>';grid.appendChild(d);});}\ndocument.getElementById('switch').onclick=function(){yearly=!yearly;this.classList.toggle('on',yearly);this.setAttribute('aria-checked',yearly);render();};\nrender();"
   }
  ],
  "howto": "Prices live in the plans array. Add a strike-through monthly price for the discount effect.",
  "featured": true
 },
 {
  "id": "badge-collection",
  "title": "Badge & Chip Collection",
  "category": "UI Components",
  "desc": "Status pills, count badges, avatar groups and tag chips — copy-paste micro-UI.",
  "icon": "🏷️",
  "difficulty": "Beginner",
  "tags": [
   "badges",
   "chips",
   "pills",
   "ui"
  ],
  "stacks": [
   "html"
  ],
  "preview": "<!DOCTYPE html><html lang=\"en\"><head><meta charset=\"UTF-8\"><meta name=\"viewport\" content=\"width=device-width, initial-scale=1.0\"><style>body{margin:0;font-family:Inter,system-ui;background:#f8fafc;color:#0f172a;padding:36px 22px}main{max-width:760px;margin:auto}section{background:white;border:1px solid #e2e8f0;border-radius:18px;padding:22px;margin:16px 0}.badge{display:inline-flex;gap:6px;align-items:center;border-radius:999px;padding:6px 12px;font-size:.8rem;font-weight:900;margin:3px}.green{background:#dcfce7;color:#166534}.amber{background:#fef3c7;color:#92400e}.red{background:#fee2e2;color:#991b1b}.blue{background:#dbeafe;color:#1e40af}.iconbtn{position:relative;border:1px solid #e2e8f0;background:white;border-radius:13px;padding:11px 14px;font-size:1.1rem;cursor:pointer}.iconbtn i{position:absolute;top:-7px;right:-7px;background:#ef4444;color:white;border-radius:999px;font-size:.68rem;font-style:normal;font-weight:900;padding:2px 7px}.stack{display:inline-flex}.stack span{width:38px;height:38px;border-radius:50%;display:grid;place-items:center;background:#6366f1;color:white;font-weight:900;font-size:.78rem;border:2px solid white;margin-left:-9px}.stack span:first-child{margin-left:0}.stack span:nth-child(2){background:#ec4899}.stack span:nth-child(3){background:#f59e0b}.stack span:nth-child(4){background:#e2e8f0;color:#334155}.chip{display:inline-flex;gap:7px;align-items:center;background:#eef2ff;color:#4338ca;border-radius:999px;padding:7px 12px;font-weight:800;margin:3px}</style></head><body><main><h1>Badges & chips</h1><section><h2>Status</h2><span class=\"badge green\">● Active</span> <span class=\"badge amber\">● Pending</span> <span class=\"badge red\">● Failed</span> <span class=\"badge blue\">● Info</span></section><section><h2>Counts</h2><button class=\"iconbtn\">🔔<i>3</i></button> <button class=\"iconbtn\">✉️<i>12</i></button></section><section><h2>Avatars</h2><div class=\"stack\"><span>AK</span><span>PS</span><span>RV</span><span>+9</span></div> <span class=\"chip\">react <b>✕</b></span> <span class=\"chip\">node.js <b>✕</b></span></section></main></body></html>",
  "previewHeight": 560,
  "files": [
   {
    "name": "index.html",
    "lang": "html",
    "code": "<body><main><h1>Badges & chips</h1><section><h2>Status</h2><span class=\"badge green\">● Active</span> <span class=\"badge amber\">● Pending</span> <span class=\"badge red\">● Failed</span> <span class=\"badge blue\">● Info</span></section><section><h2>Counts</h2><button class=\"iconbtn\">🔔<i>3</i></button> <button class=\"iconbtn\">✉️<i>12</i></button></section><section><h2>Avatars</h2><div class=\"stack\"><span>AK</span><span>PS</span><span>RV</span><span>+9</span></div> <span class=\"chip\">react <b>✕</b></span> <span class=\"chip\">node.js <b>✕</b></span></section></main>"
   },
   {
    "name": "style.css",
    "lang": "css",
    "code": "body{margin:0;font-family:Inter,system-ui;background:#f8fafc;color:#0f172a;padding:36px 22px}main{max-width:760px;margin:auto}section{background:white;border:1px solid #e2e8f0;border-radius:18px;padding:22px;margin:16px 0}.badge{display:inline-flex;gap:6px;align-items:center;border-radius:999px;padding:6px 12px;font-size:.8rem;font-weight:900;margin:3px}.green{background:#dcfce7;color:#166534}.amber{background:#fef3c7;color:#92400e}.red{background:#fee2e2;color:#991b1b}.blue{background:#dbeafe;color:#1e40af}.iconbtn{position:relative;border:1px solid #e2e8f0;background:white;border-radius:13px;padding:11px 14px;font-size:1.1rem;cursor:pointer}.iconbtn i{position:absolute;top:-7px;right:-7px;background:#ef4444;color:white;border-radius:999px;font-size:.68rem;font-style:normal;font-weight:900;padding:2px 7px}.stack{display:inline-flex}.stack span{width:38px;height:38px;border-radius:50%;display:grid;place-items:center;background:#6366f1;color:white;font-weight:900;font-size:.78rem;border:2px solid white;margin-left:-9px}.stack span:first-child{margin-left:0}.stack span:nth-child(2){background:#ec4899}.stack span:nth-child(3){background:#f59e0b}.stack span:nth-child(4){background:#e2e8f0;color:#334155}.chip{display:inline-flex;gap:7px;align-items:center;background:#eef2ff;color:#4338ca;border-radius:999px;padding:7px 12px;font-weight:800;margin:3px}"
   }
  ],
  "howto": "CSS-only. The count bubble positions with top/right offsets — reuse for cart/notification icons.",
  "featured": false
 },
 {
  "id": "avatar-group",
  "title": "Avatar Group + Tooltips",
  "category": "UI Components",
  "desc": "Overlapping avatars with hover tooltips and an overflow counter.",
  "icon": "👥",
  "difficulty": "Beginner",
  "tags": [
   "avatars",
   "tooltip",
   "group",
   "css"
  ],
  "stacks": [
   "html"
  ],
  "preview": "<!DOCTYPE html><html lang=\"en\"><head><meta charset=\"UTF-8\"><meta name=\"viewport\" content=\"width=device-width, initial-scale=1.0\"><style>body{margin:0;min-height:100vh;display:grid;place-items:center;background:linear-gradient(135deg,#eff6ff,#fdf4ff);font-family:Inter,system-ui;color:#1e3a8a;text-align:center;padding:22px}.group{display:flex;justify-content:center;margin:24px}.ava{position:relative;width:58px;height:58px;margin-left:-14px;border-radius:50%;border:3px solid white;display:grid;place-items:center;font-size:1.5rem;cursor:pointer;transition:.2s;background:#dbeafe}.ava:first-child{margin-left:0}.ava:hover{transform:translateY(-8px) scale(1.08);z-index:2}.ava::after{content:attr(data-name);position:absolute;bottom:112%;left:50%;transform:translateX(-50%) translateY(4px);background:#111827;color:white;font-size:.75rem;font-weight:800;padding:6px 10px;border-radius:8px;white-space:nowrap;opacity:0;pointer-events:none;transition:.2s}.ava:hover::after{opacity:1;transform:translateX(-50%) translateY(0)}.more{background:#312e81!important;color:white;font-weight:900;font-size:1rem}</style></head><body><main><h1>Team online 🟢</h1><div class=\"group\" id=\"group\"></div><p>Hover an avatar.</p></main><script>var people=[['🧑‍💻','Atharva · dev'],['👩‍🎨','Priya · design'],['🧑‍🚀','Rahul · devops'],['👩‍🔬','Sneha · data'],['🧑‍🏫','Kiran · mentor']];\npeople.forEach(function(p){var d=document.createElement('div');d.className='ava';d.textContent=p[0];d.setAttribute('data-name',p[1]);group.appendChild(d);});\nvar more=document.createElement('div');more.className='ava more';more.textContent='+7';more.setAttribute('data-name','7 more online');group.appendChild(more);</script></body></html>",
  "previewHeight": 480,
  "files": [
   {
    "name": "index.html",
    "lang": "html",
    "code": "<body><main><h1>Team online 🟢</h1><div class=\"group\" id=\"group\"></div><p>Hover an avatar.</p></main>"
   },
   {
    "name": "style.css",
    "lang": "css",
    "code": "body{margin:0;min-height:100vh;display:grid;place-items:center;background:linear-gradient(135deg,#eff6ff,#fdf4ff);font-family:Inter,system-ui;color:#1e3a8a;text-align:center;padding:22px}.group{display:flex;justify-content:center;margin:24px}.ava{position:relative;width:58px;height:58px;margin-left:-14px;border-radius:50%;border:3px solid white;display:grid;place-items:center;font-size:1.5rem;cursor:pointer;transition:.2s;background:#dbeafe}.ava:first-child{margin-left:0}.ava:hover{transform:translateY(-8px) scale(1.08);z-index:2}.ava::after{content:attr(data-name);position:absolute;bottom:112%;left:50%;transform:translateX(-50%) translateY(4px);background:#111827;color:white;font-size:.75rem;font-weight:800;padding:6px 10px;border-radius:8px;white-space:nowrap;opacity:0;pointer-events:none;transition:.2s}.ava:hover::after{opacity:1;transform:translateX(-50%) translateY(0)}.more{background:#312e81!important;color:white;font-weight:900;font-size:1rem}"
   },
   {
    "name": "script.js",
    "lang": "js",
    "code": "var people=[['🧑‍💻','Atharva · dev'],['👩‍🎨','Priya · design'],['🧑‍🚀','Rahul · devops'],['👩‍🔬','Sneha · data'],['🧑‍🏫','Kiran · mentor']];\npeople.forEach(function(p){var d=document.createElement('div');d.className='ava';d.textContent=p[0];d.setAttribute('data-name',p[1]);group.appendChild(d);});\nvar more=document.createElement('div');more.className='ava more';more.textContent='+7';more.setAttribute('data-name','7 more online');group.appendChild(more);"
   }
  ],
  "howto": "Tooltip via ::after + data-name. Swap emoji avatars for <img> in production.",
  "featured": false
 },
 {
  "id": "accordion-v2",
  "title": "Animated Accordion (Smooth)",
  "category": "UI Components",
  "desc": "Buttery height animations with rotating chevrons and single-open behavior.",
  "icon": "🎚️",
  "difficulty": "Beginner",
  "tags": [
   "accordion",
   "animation",
   "faq",
   "ui"
  ],
  "stacks": [
   "html"
  ],
  "preview": "<!DOCTYPE html><html lang=\"en\"><head><meta charset=\"UTF-8\"><meta name=\"viewport\" content=\"width=device-width, initial-scale=1.0\"><style>body{margin:0;font-family:Inter,system-ui;background:#fff7ed;color:#431407;padding:36px 20px}main{max-width:720px;margin:auto}h1{text-align:center}.item{background:white;border:1px solid #fed7aa;border-radius:18px;margin:11px 0;overflow:hidden}.q{width:100%;display:flex;justify-content:space-between;align-items:center;background:none;border:0;padding:19px 21px;font-size:1rem;font-weight:900;cursor:pointer;color:#431407;text-align:left}.chev{transition:transform .3s;color:#ea580c;font-size:1.2rem}.item.open .chev{transform:rotate(180deg)}.a{max-height:0;overflow:hidden;transition:max-height .35s ease}.a p{margin:0;padding:0 21px 19px;color:#78716c;line-height:1.65}</style></head><body><main><h1>Accordion, but smooth ✨</h1><div id=\"list\"></div></main><script>var faqs=[['How fast is delivery?','Same-day dispatch for orders before 2pm, delivery in 2–4 days across India.'],['Can I return an item?','Yes — 7-day no-questions returns with free pickup.'],['Is there a warranty?','Every product carries at least a 1-year warranty, extendable at checkout.']];\nvar list=document.getElementById('list');\nfaqs.forEach(function(f,i){var item=document.createElement('div');item.className='item'+(i===0?' open':'');var b=document.createElement('button');b.className='q';b.innerHTML='<span></span><span class=\"chev\">⌄</span>';b.firstChild.textContent=f[0];var a=document.createElement('div');a.className='a';a.innerHTML='<p>'+f[1]+'</p>';b.onclick=function(){var was=item.classList.contains('open');list.querySelectorAll('.item').forEach(function(x){x.classList.remove('open');x.querySelector('.a').style.maxHeight='0px'});if(!was){item.classList.add('open');a.style.maxHeight=a.scrollHeight+'px';}};item.append(b,a);list.appendChild(item);});\nrequestAnimationFrame(function(){var a=list.querySelector('.item.open .a');if(a)a.style.maxHeight=a.scrollHeight+'px';});</script></body></html>",
  "previewHeight": 560,
  "files": [
   {
    "name": "index.html",
    "lang": "html",
    "code": "<body><main><h1>Accordion, but smooth ✨</h1><div id=\"list\"></div></main>"
   },
   {
    "name": "style.css",
    "lang": "css",
    "code": "body{margin:0;font-family:Inter,system-ui;background:#fff7ed;color:#431407;padding:36px 20px}main{max-width:720px;margin:auto}h1{text-align:center}.item{background:white;border:1px solid #fed7aa;border-radius:18px;margin:11px 0;overflow:hidden}.q{width:100%;display:flex;justify-content:space-between;align-items:center;background:none;border:0;padding:19px 21px;font-size:1rem;font-weight:900;cursor:pointer;color:#431407;text-align:left}.chev{transition:transform .3s;color:#ea580c;font-size:1.2rem}.item.open .chev{transform:rotate(180deg)}.a{max-height:0;overflow:hidden;transition:max-height .35s ease}.a p{margin:0;padding:0 21px 19px;color:#78716c;line-height:1.65}"
   },
   {
    "name": "script.js",
    "lang": "js",
    "code": "var faqs=[['How fast is delivery?','Same-day dispatch for orders before 2pm, delivery in 2–4 days across India.'],['Can I return an item?','Yes — 7-day no-questions returns with free pickup.'],['Is there a warranty?','Every product carries at least a 1-year warranty, extendable at checkout.']];\nvar list=document.getElementById('list');\nfaqs.forEach(function(f,i){var item=document.createElement('div');item.className='item'+(i===0?' open':'');var b=document.createElement('button');b.className='q';b.innerHTML='<span></span><span class=\"chev\">⌄</span>';b.firstChild.textContent=f[0];var a=document.createElement('div');a.className='a';a.innerHTML='<p>'+f[1]+'</p>';b.onclick=function(){var was=item.classList.contains('open');list.querySelectorAll('.item').forEach(function(x){x.classList.remove('open');x.querySelector('.a').style.maxHeight='0px'});if(!was){item.classList.add('open');a.style.maxHeight=a.scrollHeight+'px';}};item.append(b,a);list.appendChild(item);});\nrequestAnimationFrame(function(){var a=list.querySelector('.item.open .a');if(a)a.style.maxHeight=a.scrollHeight+'px';});"
   }
  ],
  "howto": "Works with any content height because max-height is set from scrollHeight, not a guessed pixel value.",
  "featured": false
 },
 {
  "id": "dropdown-menu",
  "title": "Dropdown Menu",
  "category": "UI Components",
  "desc": "Clickable dropdown with outside-click close, Escape support and checkmarks.",
  "icon": "⬇️",
  "difficulty": "Beginner",
  "tags": [
   "dropdown",
   "menu",
   "popover",
   "ui"
  ],
  "stacks": [
   "html"
  ],
  "preview": "<!DOCTYPE html><html lang=\"en\"><head><meta charset=\"UTF-8\"><meta name=\"viewport\" content=\"width=device-width, initial-scale=1.0\"><style>body{margin:0;font-family:Inter,system-ui;background:#f5f3ff;color:#4c1d95;padding:44px 20px;text-align:center}.wrap{position:relative;display:inline-block}#btn{border:1px solid #ddd6fe;background:white;border-radius:999px;padding:13px 22px;font-weight:900;cursor:pointer;box-shadow:0 12px 30px rgba(124,58,237,.14)}.menu{position:absolute;top:calc(100% + 10px);left:50%;transform:translateX(-50%) translateY(-6px);width:240px;background:white;border:1px solid #ede9fe;border-radius:18px;box-shadow:0 24px 60px rgba(76,29,149,.18);padding:7px;opacity:0;pointer-events:none;transition:.18s;text-align:left}.menu.show{opacity:1;pointer-events:auto;transform:translateX(-50%) translateY(0)}.menu button{width:100%;display:flex;justify-content:space-between;border:0;background:none;padding:12px 13px;border-radius:11px;font-weight:800;cursor:pointer;color:#3b0764}.menu button:hover{background:#f5f3ff}.menu hr{border:0;border-top:1px solid #ede9fe;margin:6px 4px}.menu .danger{color:#be123c}#out{color:#7c3aed;font-weight:700}</style></head><body><main><h1>Click the button ↓</h1><div class=\"wrap\"><button id=\"btn\">⚙️ Options ▾</button><div class=\"menu\" id=\"menu\"><button>✏️ Edit<span>⌘E</span></button><button>👥 Share<span>⌘S</span></button><button id=\"favBtn\">⭐ Favorite</button><hr><button class=\"danger\">🗑 Delete</button></div></div><p id=\"out\">Menu closes on outside click or Escape.</p></main><script>var menu=document.getElementById('menu');\nbtn.onclick=function(e){e.stopPropagation();menu.classList.toggle('show');};\ndocument.addEventListener('click',function(e){if(!menu.contains(e.target))menu.classList.remove('show');});\ndocument.addEventListener('keydown',function(e){if(e.key==='Escape')menu.classList.remove('show');});\nmenu.querySelectorAll('button').forEach(function(b){b.onclick=function(){out.textContent='You clicked: '+b.textContent.trim();menu.classList.remove('show');};});</script></body></html>",
  "previewHeight": 520,
  "files": [
   {
    "name": "index.html",
    "lang": "html",
    "code": "<body><main><h1>Click the button ↓</h1><div class=\"wrap\"><button id=\"btn\">⚙️ Options ▾</button><div class=\"menu\" id=\"menu\"><button>✏️ Edit<span>⌘E</span></button><button>👥 Share<span>⌘S</span></button><button id=\"favBtn\">⭐ Favorite</button><hr><button class=\"danger\">🗑 Delete</button></div></div><p id=\"out\">Menu closes on outside click or Escape.</p></main>"
   },
   {
    "name": "style.css",
    "lang": "css",
    "code": "body{margin:0;font-family:Inter,system-ui;background:#f5f3ff;color:#4c1d95;padding:44px 20px;text-align:center}.wrap{position:relative;display:inline-block}#btn{border:1px solid #ddd6fe;background:white;border-radius:999px;padding:13px 22px;font-weight:900;cursor:pointer;box-shadow:0 12px 30px rgba(124,58,237,.14)}.menu{position:absolute;top:calc(100% + 10px);left:50%;transform:translateX(-50%) translateY(-6px);width:240px;background:white;border:1px solid #ede9fe;border-radius:18px;box-shadow:0 24px 60px rgba(76,29,149,.18);padding:7px;opacity:0;pointer-events:none;transition:.18s;text-align:left}.menu.show{opacity:1;pointer-events:auto;transform:translateX(-50%) translateY(0)}.menu button{width:100%;display:flex;justify-content:space-between;border:0;background:none;padding:12px 13px;border-radius:11px;font-weight:800;cursor:pointer;color:#3b0764}.menu button:hover{background:#f5f3ff}.menu hr{border:0;border-top:1px solid #ede9fe;margin:6px 4px}.menu .danger{color:#be123c}#out{color:#7c3aed;font-weight:700}"
   },
   {
    "name": "script.js",
    "lang": "js",
    "code": "var menu=document.getElementById('menu');\nbtn.onclick=function(e){e.stopPropagation();menu.classList.toggle('show');};\ndocument.addEventListener('click',function(e){if(!menu.contains(e.target))menu.classList.remove('show');});\ndocument.addEventListener('keydown',function(e){if(e.key==='Escape')menu.classList.remove('show');});\nmenu.querySelectorAll('button').forEach(function(b){b.onclick=function(){out.textContent='You clicked: '+b.textContent.trim();menu.classList.remove('show');};});"
   }
  ],
  "howto": "stopPropagation on the trigger prevents the document closer from instantly re-hiding it.",
  "featured": false
 },
 {
  "id": "image-carousel",
  "title": "Image Carousel (Auto)",
  "category": "UI Components",
  "desc": "Auto-playing slideshow with dots, arrows and swipe-friendly transitions.",
  "icon": "🎠",
  "difficulty": "Intermediate",
  "tags": [
   "carousel",
   "slider",
   "images",
   "ui"
  ],
  "stacks": [
   "html"
  ],
  "preview": "<!DOCTYPE html><html lang=\"en\"><head><meta charset=\"UTF-8\"><meta name=\"viewport\" content=\"width=device-width, initial-scale=1.0\"><style>body{margin:0;font-family:Inter,system-ui;background:#0b1020;color:#e5e7eb;padding:34px 18px;text-align:center}.t{color:white}.car{position:relative;max-width:720px;margin:22px auto;border-radius:24px;overflow:hidden;box-shadow:0 26px 70px rgba(0,0,0,.45)}.track{display:flex;transition:transform .5s cubic-bezier(.2,.8,.2,1)}.slide{min-width:100%;height:330px;display:grid;place-items:center;font-size:5.2rem;position:relative}.slide span{position:absolute;bottom:16px;left:0;right:0;font-size:1rem;font-weight:900;text-shadow:0 2px 12px rgba(0,0,0,.5)}.arrow{position:absolute;top:50%;transform:translateY(-50%);width:46px;height:46px;border-radius:50%;border:0;background:rgba(255,255,255,.9);font-size:1.5rem;font-weight:900;cursor:pointer;z-index:2}.left{left:14px}.right{right:14px}.dots{display:flex;gap:8px;justify-content:center;margin-top:14px}.dots button{width:11px;height:11px;border-radius:50%;border:0;background:#475569;cursor:pointer;padding:0}.dots button.active{background:white;transform:scale(1.35)}#cap{color:#94a3b8;font-weight:700}</style></head><body><main><h1 class=\"t\">Destinations</h1><div class=\"car\"><div class=\"track\" id=\"track\"></div><button class=\"arrow left\" id=\"prevBtn\">‹</button><button class=\"arrow right\" id=\"nextBtn\">›</button><div class=\"dots\" id=\"dots\"></div></div><p id=\"cap\"></p></main><script>var slides=[['🌄','Mountain Sunrise','#7c2d12'],['🌊','Ocean Breeze','#0369a1'],['🌸','Spring Blossom','#be185d'],['🏜️','Desert Dunes','#a16207']];\nvar idx=0,track=document.getElementById('track'),dots=document.getElementById('dots');\nslides.forEach(function(s,i){var d=document.createElement('div');d.className='slide';d.style.background='linear-gradient(140deg,'+s[2]+',#0b1020)';d.innerHTML=s[0]+'<span>'+s[1]+'</span>';track.appendChild(d);var b=document.createElement('button');b.onclick=function(){go(i)};dots.appendChild(b);});\nfunction go(n){idx=(n+slides.length)%slides.length;track.style.transform='translateX(-'+(idx*100)+'%)';cap.textContent=slides[idx][1]+' · '+(idx+1)+' / '+slides.length;dots.querySelectorAll('button').forEach(function(d,j){d.classList.toggle('active',j===idx)});}\ndocument.getElementById('nextBtn').onclick=function(){go(idx+1);restart();};\ndocument.getElementById('prevBtn').onclick=function(){go(idx-1);restart();};\nvar timer=setInterval(function(){go(idx+1)},3500);\nfunction restart(){clearInterval(timer);timer=setInterval(function(){go(idx+1)},3500);}\ngo(0);</script></body></html>",
  "previewHeight": 600,
  "files": [
   {
    "name": "index.html",
    "lang": "html",
    "code": "<body><main><h1 class=\"t\">Destinations</h1><div class=\"car\"><div class=\"track\" id=\"track\"></div><button class=\"arrow left\" id=\"prevBtn\">‹</button><button class=\"arrow right\" id=\"nextBtn\">›</button><div class=\"dots\" id=\"dots\"></div></div><p id=\"cap\"></p></main>"
   },
   {
    "name": "style.css",
    "lang": "css",
    "code": "body{margin:0;font-family:Inter,system-ui;background:#0b1020;color:#e5e7eb;padding:34px 18px;text-align:center}.t{color:white}.car{position:relative;max-width:720px;margin:22px auto;border-radius:24px;overflow:hidden;box-shadow:0 26px 70px rgba(0,0,0,.45)}.track{display:flex;transition:transform .5s cubic-bezier(.2,.8,.2,1)}.slide{min-width:100%;height:330px;display:grid;place-items:center;font-size:5.2rem;position:relative}.slide span{position:absolute;bottom:16px;left:0;right:0;font-size:1rem;font-weight:900;text-shadow:0 2px 12px rgba(0,0,0,.5)}.arrow{position:absolute;top:50%;transform:translateY(-50%);width:46px;height:46px;border-radius:50%;border:0;background:rgba(255,255,255,.9);font-size:1.5rem;font-weight:900;cursor:pointer;z-index:2}.left{left:14px}.right{right:14px}.dots{display:flex;gap:8px;justify-content:center;margin-top:14px}.dots button{width:11px;height:11px;border-radius:50%;border:0;background:#475569;cursor:pointer;padding:0}.dots button.active{background:white;transform:scale(1.35)}#cap{color:#94a3b8;font-weight:700}"
   },
   {
    "name": "script.js",
    "lang": "js",
    "code": "var slides=[['🌄','Mountain Sunrise','#7c2d12'],['🌊','Ocean Breeze','#0369a1'],['🌸','Spring Blossom','#be185d'],['🏜️','Desert Dunes','#a16207']];\nvar idx=0,track=document.getElementById('track'),dots=document.getElementById('dots');\nslides.forEach(function(s,i){var d=document.createElement('div');d.className='slide';d.style.background='linear-gradient(140deg,'+s[2]+',#0b1020)';d.innerHTML=s[0]+'<span>'+s[1]+'</span>';track.appendChild(d);var b=document.createElement('button');b.onclick=function(){go(i)};dots.appendChild(b);});\nfunction go(n){idx=(n+slides.length)%slides.length;track.style.transform='translateX(-'+(idx*100)+'%)';cap.textContent=slides[idx][1]+' · '+(idx+1)+' / '+slides.length;dots.querySelectorAll('button').forEach(function(d,j){d.classList.toggle('active',j===idx)});}\ndocument.getElementById('nextBtn').onclick=function(){go(idx+1);restart();};\ndocument.getElementById('prevBtn').onclick=function(){go(idx-1);restart();};\nvar timer=setInterval(function(){go(idx+1)},3500);\nfunction restart(){clearInterval(timer);timer=setInterval(function(){go(idx+1)},3500);}\ngo(0);"
   }
  ],
  "howto": "Any manual nav restarts the autoplay timer so slides never jump mid-read.",
  "featured": true
 },
 {
  "id": "data-table",
  "title": "Sortable Data Table",
  "category": "UI Components",
  "desc": "Click headers to sort, filter by status, search rows — a complete admin table pattern.",
  "icon": "📋",
  "difficulty": "Intermediate",
  "tags": [
   "table",
   "sorting",
   "filter",
   "admin"
  ],
  "stacks": [
   "html"
  ],
  "preview": "<!DOCTYPE html><html lang=\"en\"><head><meta charset=\"UTF-8\"><meta name=\"viewport\" content=\"width=device-width, initial-scale=1.0\"><style>body{margin:0;font-family:Inter,system-ui;background:#f8fafc;color:#0f172a;padding:30px}main{max-width:880px;margin:auto}.bar{display:flex;gap:9px;flex-wrap:wrap;margin:18px 0}input,select{padding:12px 14px;border:1.5px solid #cbd5e1;border-radius:12px;font-size:.95rem}input{flex:1;min-width:200px}table{width:100%;border-collapse:collapse;background:white;border:1px solid #e2e8f0;border-radius:16px;overflow:hidden}th,td{text-align:left;padding:14px 16px;border-bottom:1px solid #f1f5f9}th{background:#f8fafc;cursor:pointer;user-select:none}.pill{border-radius:999px;padding:4px 11px;font-size:.78rem;font-weight:900}.Delivered{background:#dcfce7;color:#166534}.Shipped{background:#dbeafe;color:#1e40af}.Processing{background:#fef3c7;color:#92400e}#count{color:#64748b;font-weight:700}</style></head><body><main><h1>Orders</h1><div class=\"bar\"><input id=\"q\" placeholder=\"Search orders…\"><select id=\"status\"><option value=\"all\">All statuses</option><option>Delivered</option><option>Shipped</option><option>Processing</option></select></div><table><thead><tr><th data-k=\"id\">Order ↕</th><th data-k=\"customer\">Customer ↕</th><th data-k=\"amount\">Amount ↕</th><th>Status</th></tr></thead><tbody id=\"body\"></tbody></table><p id=\"count\"></p></main><script>var rows=[['#1042','Priya Sharma',2499,'Delivered'],['#1043','Rahul Verma',899,'Shipped'],['#1044','Sneha Patel',4150,'Processing'],['#1045','Arjun Mehta',1299,'Delivered'],['#1046','Kavya Nair',2599,'Shipped'],['#1047','Dev Patel',799,'Processing']];\nvar sortKey='id',dir=1;\nfunction render(){var qtxt=document.getElementById('q').value.toLowerCase(),st=document.getElementById('status').value;\nvar list=rows.filter(function(r){return (st==='all'||r[3]===st)&&(r.join(' ').toLowerCase().indexOf(qtxt)>=0);});\nvar keyIdx={id:0,customer:1,amount:2}[sortKey];\nlist.sort(function(a,b){var x=a[keyIdx],y=b[keyIdx];return (x>y?1:x<y?-1:0)*dir;});\ndocument.getElementById('body').innerHTML=list.map(function(r){return '<tr><td>'+r[0]+'</td><td>'+r[1]+'</td><td>₹'+r[2].toLocaleString('en-IN')+'</td><td><span class=\"pill '+r[3]+'\">'+r[3]+'</span></td></tr>'}).join('')||'<tr><td colspan=\"4\">No matching orders.</td></tr>';\ncount.textContent=list.length+' order(s) shown';}\ndocument.querySelectorAll('th[data-k]').forEach(function(th){th.onclick=function(){if(sortKey===th.dataset.k)dir*=-1;else{sortKey=th.dataset.k;dir=1;}render();};});\ndocument.getElementById('q').addEventListener('input',render);document.getElementById('status').addEventListener('change',render);render();</script></body></html>",
  "previewHeight": 560,
  "files": [
   {
    "name": "index.html",
    "lang": "html",
    "code": "<body><main><h1>Orders</h1><div class=\"bar\"><input id=\"q\" placeholder=\"Search orders…\"><select id=\"status\"><option value=\"all\">All statuses</option><option>Delivered</option><option>Shipped</option><option>Processing</option></select></div><table><thead><tr><th data-k=\"id\">Order ↕</th><th data-k=\"customer\">Customer ↕</th><th data-k=\"amount\">Amount ↕</th><th>Status</th></tr></thead><tbody id=\"body\"></tbody></table><p id=\"count\"></p></main>"
   },
   {
    "name": "style.css",
    "lang": "css",
    "code": "body{margin:0;font-family:Inter,system-ui;background:#f8fafc;color:#0f172a;padding:30px}main{max-width:880px;margin:auto}.bar{display:flex;gap:9px;flex-wrap:wrap;margin:18px 0}input,select{padding:12px 14px;border:1.5px solid #cbd5e1;border-radius:12px;font-size:.95rem}input{flex:1;min-width:200px}table{width:100%;border-collapse:collapse;background:white;border:1px solid #e2e8f0;border-radius:16px;overflow:hidden}th,td{text-align:left;padding:14px 16px;border-bottom:1px solid #f1f5f9}th{background:#f8fafc;cursor:pointer;user-select:none}.pill{border-radius:999px;padding:4px 11px;font-size:.78rem;font-weight:900}.Delivered{background:#dcfce7;color:#166534}.Shipped{background:#dbeafe;color:#1e40af}.Processing{background:#fef3c7;color:#92400e}#count{color:#64748b;font-weight:700}"
   },
   {
    "name": "script.js",
    "lang": "js",
    "code": "var rows=[['#1042','Priya Sharma',2499,'Delivered'],['#1043','Rahul Verma',899,'Shipped'],['#1044','Sneha Patel',4150,'Processing'],['#1045','Arjun Mehta',1299,'Delivered'],['#1046','Kavya Nair',2599,'Shipped'],['#1047','Dev Patel',799,'Processing']];\nvar sortKey='id',dir=1;\nfunction render(){var qtxt=document.getElementById('q').value.toLowerCase(),st=document.getElementById('status').value;\nvar list=rows.filter(function(r){return (st==='all'||r[3]===st)&&(r.join(' ').toLowerCase().indexOf(qtxt)>=0);});\nvar keyIdx={id:0,customer:1,amount:2}[sortKey];\nlist.sort(function(a,b){var x=a[keyIdx],y=b[keyIdx];return (x>y?1:x<y?-1:0)*dir;});\ndocument.getElementById('body').innerHTML=list.map(function(r){return '<tr><td>'+r[0]+'</td><td>'+r[1]+'</td><td>₹'+r[2].toLocaleString('en-IN')+'</td><td><span class=\"pill '+r[3]+'\">'+r[3]+'</span></td></tr>'}).join('')||'<tr><td colspan=\"4\">No matching orders.</td></tr>';\ncount.textContent=list.length+' order(s) shown';}\ndocument.querySelectorAll('th[data-k]').forEach(function(th){th.onclick=function(){if(sortKey===th.dataset.k)dir*=-1;else{sortKey=th.dataset.k;dir=1;}render();};});\ndocument.getElementById('q').addEventListener('input',render);document.getElementById('status').addEventListener('change',render);render();"
   }
  ],
  "howto": "Sorting keys map header data-k values to column indexes — add employees/products the same way.",
  "featured": true
 },
 {
  "id": "features-grid",
  "title": "Features Grid Section",
  "category": "Landing Sections",
  "desc": "Six-card feature grid with gradient icons — the workhorse of every SaaS landing page.",
  "icon": "✨",
  "difficulty": "Beginner",
  "tags": [
   "features",
   "grid",
   "landing",
   "saas"
  ],
  "stacks": [
   "html"
  ],
  "preview": "<!DOCTYPE html><html lang=\"en\"><head><meta charset=\"UTF-8\"><meta name=\"viewport\" content=\"width=device-width, initial-scale=1.0\"><style>body{margin:0;font-family:Inter,system-ui;background:#f8fafc;color:#0f172a;padding:56px 20px;text-align:center}.kick{color:#2563eb;font-weight:900;letter-spacing:.18em;font-size:.78rem}h1{font-size:clamp(2rem,5vw,3.2rem);margin:8px 0 34px}.grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(240px,1fr));gap:16px;max-width:1020px;margin:auto;text-align:left}.card{background:white;border:1px solid #e2e8f0;border-radius:20px;padding:26px;transition:.2s}.card:hover{transform:translateY(-5px);box-shadow:0 20px 44px rgba(15,23,42,.1)}.icon{width:54px;height:54px;border-radius:16px;display:grid;place-items:center;font-size:1.6rem;margin-bottom:14px}.card h3{margin:0 0 7px}.card p{color:#64748b;line-height:1.6;margin:0}</style></head><body><main><p class=\"kick\">WHY US</p><h1>Everything you need.<br>Nothing you don't.</h1><div class=\"grid\" id=\"grid\"></div></main><script>var feats=[['⚡','Blazing fast','Optimized bundles and lazy loading keep pages under a second.','#dbeafe'],['🔒','Secure by default','HTTPS, hashed passwords and sane defaults out of the box.','#dcfce7'],['📱','Mobile first','Layouts that feel native on phones, tablets and desktops.','#fae8ff'],['🎨','Beautiful themes','Swap colors with CSS variables — no rebuild needed.','#ffedd5'],['🧩','Modular','Copy only the pieces you need, skip the rest.','#e0f2fe'],['🤝','Great docs','Every snippet explains itself. No guesswork.','#fef3c7']];\nfeats.forEach(function(f){var d=document.createElement('div');d.className='card';d.innerHTML='<div class=\"icon\" style=\"background:'+f[3]+'\">'+f[0]+'</div><h3>'+f[1]+'</h3><p>'+f[2]+'</p>';grid.appendChild(d);});</script></body></html>",
  "previewHeight": 560,
  "files": [
   {
    "name": "index.html",
    "lang": "html",
    "code": "<body><main><p class=\"kick\">WHY US</p><h1>Everything you need.<br>Nothing you don't.</h1><div class=\"grid\" id=\"grid\"></div></main>"
   },
   {
    "name": "style.css",
    "lang": "css",
    "code": "body{margin:0;font-family:Inter,system-ui;background:#f8fafc;color:#0f172a;padding:56px 20px;text-align:center}.kick{color:#2563eb;font-weight:900;letter-spacing:.18em;font-size:.78rem}h1{font-size:clamp(2rem,5vw,3.2rem);margin:8px 0 34px}.grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(240px,1fr));gap:16px;max-width:1020px;margin:auto;text-align:left}.card{background:white;border:1px solid #e2e8f0;border-radius:20px;padding:26px;transition:.2s}.card:hover{transform:translateY(-5px);box-shadow:0 20px 44px rgba(15,23,42,.1)}.icon{width:54px;height:54px;border-radius:16px;display:grid;place-items:center;font-size:1.6rem;margin-bottom:14px}.card h3{margin:0 0 7px}.card p{color:#64748b;line-height:1.6;margin:0}"
   },
   {
    "name": "script.js",
    "lang": "js",
    "code": "var feats=[['⚡','Blazing fast','Optimized bundles and lazy loading keep pages under a second.','#dbeafe'],['🔒','Secure by default','HTTPS, hashed passwords and sane defaults out of the box.','#dcfce7'],['📱','Mobile first','Layouts that feel native on phones, tablets and desktops.','#fae8ff'],['🎨','Beautiful themes','Swap colors with CSS variables — no rebuild needed.','#ffedd5'],['🧩','Modular','Copy only the pieces you need, skip the rest.','#e0f2fe'],['🤝','Great docs','Every snippet explains itself. No guesswork.','#fef3c7']];\nfeats.forEach(function(f){var d=document.createElement('div');d.className='card';d.innerHTML='<div class=\"icon\" style=\"background:'+f[3]+'\">'+f[0]+'</div><h3>'+f[1]+'</h3><p>'+f[2]+'</p>';grid.appendChild(d);});"
   }
  ],
  "howto": "Six cards, one array. Change icons/colors/data without touching layout code.",
  "featured": true
 },
 {
  "id": "cta-banner",
  "title": "CTA Banner Section",
  "category": "Landing Sections",
  "desc": "Bold call-to-action banner with gradient, buttons and trust line.",
  "icon": "📢",
  "difficulty": "Beginner",
  "tags": [
   "cta",
   "banner",
   "landing"
  ],
  "stacks": [
   "html"
  ],
  "preview": "<!DOCTYPE html><html lang=\"en\"><head><meta charset=\"UTF-8\"><meta name=\"viewport\" content=\"width=device-width, initial-scale=1.0\"><style>body{margin:0;font-family:Inter,system-ui;padding:34px}.cta{max-width:980px;margin:auto;text-align:center;color:white;border-radius:30px;padding:64px 28px;background:radial-gradient(600px 300px at 20% 0%,rgba(255,255,255,.25),transparent 60%),linear-gradient(120deg,#7c3aed,#db2777 55%,#f59e0b);box-shadow:0 28px 70px rgba(219,39,119,.3)}.cta h1{font-size:clamp(2rem,5vw,3.4rem);margin:0 0 12px}.cta p{color:#fce7f3;max-width:560px;margin:0 auto 28px;line-height:1.65}.row{display:flex;gap:12px;justify-content:center;flex-wrap:wrap}.row a{text-decoration:none;font-weight:900;border-radius:999px;padding:15px 28px}.primary{background:white;color:#be185d}.ghost{border:1.5px solid rgba(255,255,255,.7);color:white}.cta small{display:block;margin-top:22px;color:#fbcfe8}</style></head><body><section class=\"cta\"><h1>Ready to ship something great?</h1><p>Join 12,000+ developers building faster with ready-made, tested code.</p><div class=\"row\"><a class=\"primary\" href=\"#\">Start free →</a><a class=\"ghost\" href=\"#\">Book a demo</a></div><small>Free plan forever · No credit card · Cancel anytime</small></section></body></html>",
  "previewHeight": 520,
  "files": [
   {
    "name": "index.html",
    "lang": "html",
    "code": "<body><section class=\"cta\"><h1>Ready to ship something great?</h1><p>Join 12,000+ developers building faster with ready-made, tested code.</p><div class=\"row\"><a class=\"primary\" href=\"#\">Start free →</a><a class=\"ghost\" href=\"#\">Book a demo</a></div><small>Free plan forever · No credit card · Cancel anytime</small></section>"
   },
   {
    "name": "style.css",
    "lang": "css",
    "code": "body{margin:0;font-family:Inter,system-ui;padding:34px}.cta{max-width:980px;margin:auto;text-align:center;color:white;border-radius:30px;padding:64px 28px;background:radial-gradient(600px 300px at 20% 0%,rgba(255,255,255,.25),transparent 60%),linear-gradient(120deg,#7c3aed,#db2777 55%,#f59e0b);box-shadow:0 28px 70px rgba(219,39,119,.3)}.cta h1{font-size:clamp(2rem,5vw,3.4rem);margin:0 0 12px}.cta p{color:#fce7f3;max-width:560px;margin:0 auto 28px;line-height:1.65}.row{display:flex;gap:12px;justify-content:center;flex-wrap:wrap}.row a{text-decoration:none;font-weight:900;border-radius:999px;padding:15px 28px}.primary{background:white;color:#be185d}.ghost{border:1.5px solid rgba(255,255,255,.7);color:white}.cta small{display:block;margin-top:22px;color:#fbcfe8}"
   }
  ],
  "howto": "One section, two buttons, trust line. Drop it above any footer.",
  "featured": false
 },
 {
  "id": "team-section",
  "title": "Team Section",
  "category": "Landing Sections",
  "desc": "Team member cards with role, socials placeholder and hover lift.",
  "icon": "👥",
  "difficulty": "Beginner",
  "tags": [
   "team",
   "about",
   "cards",
   "people"
  ],
  "stacks": [
   "html"
  ],
  "preview": "<!DOCTYPE html><html lang=\"en\"><head><meta charset=\"UTF-8\"><meta name=\"viewport\" content=\"width=device-width, initial-scale=1.0\"><style>body{margin:0;font-family:Inter,system-ui;background:#f8fafc;color:#0f172a;padding:48px 20px;text-align:center}h1{margin:0 0 30px}.grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(210px,1fr));gap:16px;max-width:960px;margin:auto}.card{background:white;border:1px solid #e2e8f0;border-radius:22px;padding:28px 20px;transition:.2s}.card:hover{transform:translateY(-6px);box-shadow:0 20px 44px rgba(15,23,42,.12)}.face{width:84px;height:84px;margin:0 auto 14px;border-radius:50%;display:grid;place-items:center;font-size:2.4rem}.card h3{margin:0}.card .role{color:#2563eb;font-weight:800;font-size:.85rem}.card p{color:#64748b;line-height:1.55}.social{display:flex;gap:8px;justify-content:center}.social a{width:36px;height:36px;border-radius:50%;background:#f1f5f9;display:grid;place-items:center;text-decoration:none}</style></head><body><main><h1>Meet the makers</h1><div class=\"grid\" id=\"grid\"></div></main><script>var team=[['🧑‍💻','Atharva Suryawanshi','Founder · Full-stack','#dbeafe','Building CodeKhazana and tools developers love.'],['👩‍🎨','Priya Sharma','Design Lead','#fae8ff','Turns rough ideas into polished interfaces.'],['🧑‍🚀','Rahul Verma','Backend Engineer','#dcfce7','APIs, auth and everything that scales.'],['👩‍🔬','Sneha Patel','ML Explorer','#fef3c7','Models, data and experiments.']];\nteam.forEach(function(m){var d=document.createElement('div');d.className='card';d.innerHTML='<div class=\"face\" style=\"background:'+m[3]+'\">'+m[0]+'</div><h3>'+m[1]+'</h3><div class=\"role\">'+m[2]+'</div><p>'+m[4]+'</p><div class=\"social\"><a href=\"#\" aria-label=\"GitHub\">🐙</a><a href=\"#\" aria-label=\"LinkedIn\">in</a><a href=\"#\" aria-label=\"Twitter\">𝕏</a></div>';grid.appendChild(d);});</script></body></html>",
  "previewHeight": 560,
  "files": [
   {
    "name": "index.html",
    "lang": "html",
    "code": "<body><main><h1>Meet the makers</h1><div class=\"grid\" id=\"grid\"></div></main>"
   },
   {
    "name": "style.css",
    "lang": "css",
    "code": "body{margin:0;font-family:Inter,system-ui;background:#f8fafc;color:#0f172a;padding:48px 20px;text-align:center}h1{margin:0 0 30px}.grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(210px,1fr));gap:16px;max-width:960px;margin:auto}.card{background:white;border:1px solid #e2e8f0;border-radius:22px;padding:28px 20px;transition:.2s}.card:hover{transform:translateY(-6px);box-shadow:0 20px 44px rgba(15,23,42,.12)}.face{width:84px;height:84px;margin:0 auto 14px;border-radius:50%;display:grid;place-items:center;font-size:2.4rem}.card h3{margin:0}.card .role{color:#2563eb;font-weight:800;font-size:.85rem}.card p{color:#64748b;line-height:1.55}.social{display:flex;gap:8px;justify-content:center}.social a{width:36px;height:36px;border-radius:50%;background:#f1f5f9;display:grid;place-items:center;text-decoration:none}"
   },
   {
    "name": "script.js",
    "lang": "js",
    "code": "var team=[['🧑‍💻','Atharva Suryawanshi','Founder · Full-stack','#dbeafe','Building CodeKhazana and tools developers love.'],['👩‍🎨','Priya Sharma','Design Lead','#fae8ff','Turns rough ideas into polished interfaces.'],['🧑‍🚀','Rahul Verma','Backend Engineer','#dcfce7','APIs, auth and everything that scales.'],['👩‍🔬','Sneha Patel','ML Explorer','#fef3c7','Models, data and experiments.']];\nteam.forEach(function(m){var d=document.createElement('div');d.className='card';d.innerHTML='<div class=\"face\" style=\"background:'+m[3]+'\">'+m[0]+'</div><h3>'+m[1]+'</h3><div class=\"role\">'+m[2]+'</div><p>'+m[4]+'</p><div class=\"social\"><a href=\"#\" aria-label=\"GitHub\">🐙</a><a href=\"#\" aria-label=\"LinkedIn\">in</a><a href=\"#\" aria-label=\"Twitter\">𝕏</a></div>';grid.appendChild(d);});"
   }
  ],
  "howto": "Replace emoji faces with photos; keep role + one-line bio structure.",
  "featured": false
 },
 {
  "id": "stats-band",
  "title": "Stats Band Section",
  "category": "Landing Sections",
  "desc": "Animated stat counters in a gradient band — proof, quantified.",
  "icon": "📊",
  "difficulty": "Beginner",
  "tags": [
   "stats",
   "counters",
   "proof",
   "band"
  ],
  "stacks": [
   "html"
  ],
  "preview": "<!DOCTYPE html><html lang=\"en\"><head><meta charset=\"UTF-8\"><meta name=\"viewport\" content=\"width=device-width, initial-scale=1.0\"><style>body{margin:0;font-family:Inter,system-ui}.band{background:linear-gradient(120deg,#1e3a8a,#6d28d9);padding:56px 22px;text-align:center}.grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(170px,1fr));gap:26px;max-width:960px;margin:auto}.grid b{display:block;font-size:2.5rem;color:white;font-family:Consolas,monospace}.grid span{color:#c4b5fd;font-weight:800;letter-spacing:.1em;font-size:.78rem;text-transform:uppercase}</style></head><body><section class=\"band\"><div class=\"grid\"><div><b data-n=\"12500\" data-suffix=\"+\">0</b><span>Happy users</span></div><div><b data-n=\"480\" data-suffix=\"+\">0</b><span>Projects shipped</span></div><div><b data-n=\"99\" data-suffix=\"%\">0</b><span>Satisfaction</span></div><div><b data-n=\"24\" data-suffix=\"/7\">0</b><span>Support</span></div></div></section><script>var io=new IntersectionObserver(function(es){es.forEach(function(en){if(!en.isIntersecting)return;var el=en.target,target=Number(el.dataset.n),suffix=el.dataset.suffix||'',start=null;function step(ts){if(!start)start=ts;var p=Math.min(1,(ts-start)/1500);el.textContent=Math.floor(target*(1-Math.pow(1-p,3))).toLocaleString('en-IN')+suffix;if(p<1)requestAnimationFrame(step);}requestAnimationFrame(step);io.unobserve(el);});},{threshold:.4});\ndocument.querySelectorAll('[data-n]').forEach(function(el){io.observe(el)});</script></body></html>",
  "previewHeight": 420,
  "files": [
   {
    "name": "index.html",
    "lang": "html",
    "code": "<body><section class=\"band\"><div class=\"grid\"><div><b data-n=\"12500\" data-suffix=\"+\">0</b><span>Happy users</span></div><div><b data-n=\"480\" data-suffix=\"+\">0</b><span>Projects shipped</span></div><div><b data-n=\"99\" data-suffix=\"%\">0</b><span>Satisfaction</span></div><div><b data-n=\"24\" data-suffix=\"/7\">0</b><span>Support</span></div></div></section>"
   },
   {
    "name": "style.css",
    "lang": "css",
    "code": "body{margin:0;font-family:Inter,system-ui}.band{background:linear-gradient(120deg,#1e3a8a,#6d28d9);padding:56px 22px;text-align:center}.grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(170px,1fr));gap:26px;max-width:960px;margin:auto}.grid b{display:block;font-size:2.5rem;color:white;font-family:Consolas,monospace}.grid span{color:#c4b5fd;font-weight:800;letter-spacing:.1em;font-size:.78rem;text-transform:uppercase}"
   },
   {
    "name": "script.js",
    "lang": "js",
    "code": "var io=new IntersectionObserver(function(es){es.forEach(function(en){if(!en.isIntersecting)return;var el=en.target,target=Number(el.dataset.n),suffix=el.dataset.suffix||'',start=null;function step(ts){if(!start)start=ts;var p=Math.min(1,(ts-start)/1500);el.textContent=Math.floor(target*(1-Math.pow(1-p,3))).toLocaleString('en-IN')+suffix;if(p<1)requestAnimationFrame(step);}requestAnimationFrame(step);io.unobserve(el);});},{threshold:.4});\ndocument.querySelectorAll('[data-n]').forEach(function(el){io.observe(el)});"
   }
  ],
  "howto": "Counters animate once when visible. Works in heroes, footers and about pages alike.",
  "featured": false
 },
 {
  "id": "sidebar-nav",
  "title": "Dashboard Sidebar Navigation",
  "category": "Navigation",
  "desc": "Collapsible icon sidebar with active states and a bottom user block.",
  "icon": "🧭",
  "difficulty": "Intermediate",
  "tags": [
   "sidebar",
   "navigation",
   "dashboard"
  ],
  "stacks": [
   "html"
  ],
  "preview": "<!DOCTYPE html><html lang=\"en\"><head><meta charset=\"UTF-8\"><meta name=\"viewport\" content=\"width=device-width, initial-scale=1.0\"><style>body{margin:0;display:flex;font-family:Inter,system-ui;background:#f8fafc;color:#0f172a}.side{width:248px;min-height:100vh;background:#0f172a;color:#cbd5e1;padding:22px 14px;display:flex;flex-direction:column;transition:width .25s}.side.closed{width:72px}.side.closed .brand span,.side.closed .who{display:none}.brand{color:white;font-weight:900;font-size:1.15rem;padding:4px 10px 22px}.nav a{display:flex;gap:12px;align-items:center;color:#cbd5e1;text-decoration:none;padding:12px;border-radius:11px;font-weight:700;white-space:nowrap}.nav a:hover,.nav a.active{background:#1e293b;color:white}.user{margin-top:auto;display:flex;gap:11px;align-items:center;background:#1e293b;border-radius:14px;padding:11px}.ava{width:40px;height:40px;border-radius:50%;background:#2563eb;color:white;display:grid;place-items:center;font-weight:900}.who b{display:block;color:white}.who small{color:#94a3b8}main{flex:1;padding:28px}#toggle{border:0;background:#2563eb;color:white;border-radius:999px;padding:12px 18px;font-weight:900;cursor:pointer}</style></head><body><aside class=\"side\" id=\"side\"><div class=\"brand\">◆ <span>Nova</span></div><nav><a class=\"active\" href=\"#\">🏠 <span>Home</span></a><a href=\"#\">📁 <span>Projects</span></a><a href=\"#\">👥 <span>Team</span></a><a href=\"#\">📊 <span>Reports</span></a><a href=\"#\">⚙️ <span>Settings</span></a></nav><div class=\"user\"><div class=\"ava\">A</div><div class=\"who\"><b>Atharva</b><small>Admin</small></div></div></aside><main><button id=\"toggle\">☰ Toggle</button><h1>Dashboard</h1><p>Click toggle — labels collapse into an icon rail.</p></main><script>document.getElementById('toggle').onclick=function(){side.classList.toggle('closed')};\ndocument.querySelectorAll('.nav a').forEach(function(a){a.onclick=function(){document.querySelectorAll('.nav a').forEach(function(x){x.classList.remove('active')});a.classList.add('active');};});</script></body></html>",
  "previewHeight": 560,
  "files": [
   {
    "name": "index.html",
    "lang": "html",
    "code": "<body><aside class=\"side\" id=\"side\"><div class=\"brand\">◆ <span>Nova</span></div><nav><a class=\"active\" href=\"#\">🏠 <span>Home</span></a><a href=\"#\">📁 <span>Projects</span></a><a href=\"#\">👥 <span>Team</span></a><a href=\"#\">📊 <span>Reports</span></a><a href=\"#\">⚙️ <span>Settings</span></a></nav><div class=\"user\"><div class=\"ava\">A</div><div class=\"who\"><b>Atharva</b><small>Admin</small></div></div></aside><main><button id=\"toggle\">☰ Toggle</button><h1>Dashboard</h1><p>Click toggle — labels collapse into an icon rail.</p></main>"
   },
   {
    "name": "style.css",
    "lang": "css",
    "code": "body{margin:0;display:flex;font-family:Inter,system-ui;background:#f8fafc;color:#0f172a}.side{width:248px;min-height:100vh;background:#0f172a;color:#cbd5e1;padding:22px 14px;display:flex;flex-direction:column;transition:width .25s}.side.closed{width:72px}.side.closed .brand span,.side.closed .who{display:none}.brand{color:white;font-weight:900;font-size:1.15rem;padding:4px 10px 22px}.nav a{display:flex;gap:12px;align-items:center;color:#cbd5e1;text-decoration:none;padding:12px;border-radius:11px;font-weight:700;white-space:nowrap}.nav a:hover,.nav a.active{background:#1e293b;color:white}.user{margin-top:auto;display:flex;gap:11px;align-items:center;background:#1e293b;border-radius:14px;padding:11px}.ava{width:40px;height:40px;border-radius:50%;background:#2563eb;color:white;display:grid;place-items:center;font-weight:900}.who b{display:block;color:white}.who small{color:#94a3b8}main{flex:1;padding:28px}#toggle{border:0;background:#2563eb;color:white;border-radius:999px;padding:12px 18px;font-weight:900;cursor:pointer}"
   },
   {
    "name": "script.js",
    "lang": "js",
    "code": "document.getElementById('toggle').onclick=function(){side.classList.toggle('closed')};\ndocument.querySelectorAll('.nav a').forEach(function(a){a.onclick=function(){document.querySelectorAll('.nav a').forEach(function(x){x.classList.remove('active')});a.classList.add('active');};});"
   }
  ],
  "howto": "Active class moves on click — hook it to your router for real pages.",
  "featured": false
 },
 {
  "id": "mega-menu",
  "title": "Mega Menu Dropdown",
  "category": "Navigation",
  "desc": "Full-width dropdown panel with grouped links — for rich site navigation.",
  "icon": "🗂️",
  "difficulty": "Intermediate",
  "tags": [
   "mega-menu",
   "dropdown",
   "navigation"
  ],
  "stacks": [
   "html"
  ],
  "preview": "<!DOCTYPE html><html lang=\"en\"><head><meta charset=\"UTF-8\"><meta name=\"viewport\" content=\"width=device-width, initial-scale=1.0\"><style>body{margin:0;font-family:Inter,system-ui;background:#f8fafc;color:#0f172a}nav{display:flex;gap:26px;align-items:center;background:white;border-bottom:1px solid #e2e8f0;padding:16px 26px;position:relative}.logo{font-weight:900}.item>button{border:0;background:none;font-weight:800;cursor:pointer;font-size:1rem}.item{position:static}.mega{position:absolute;left:4%;right:4%;top:100%;background:white;border:1px solid #e2e8f0;border-radius:20px;box-shadow:0 28px 70px rgba(15,23,42,.16);padding:26px;display:grid;grid-template-columns:1fr 1fr 1.2fr;gap:22px;opacity:0;visibility:hidden;transform:translateY(8px);transition:.2s}.item:hover .mega,.item:focus-within .mega{opacity:1;visibility:visible;transform:none}.mega h4{margin:0 0 10px;color:#64748b}.mega a{display:block;padding:7px 0;font-weight:700}.mega a:hover{color:#2563eb}.promo{background:linear-gradient(135deg,#dbeafe,#fae8ff);border-radius:16px;padding:18px}main{text-align:center;padding:70px 20px}</style></head><body><nav><span class=\"logo\">◆ Studio</span><div class=\"item\"><button>Products ▾</button><div class=\"mega\"><div><h4>Build</h4><a href=\"#\">Web Apps</a><a href=\"#\">Mobile Apps</a><a href=\"#\">APIs</a></div><div><h4>Design</h4><a href=\"#\">UI Kits</a><a href=\"#\">Icons</a><a href=\"#\">Templates</a></div><div class=\"promo\"><b>New 🎉</b><p>Try the design-system starter — free.</p><a href=\"#\">Explore →</a></div></div></div><a href=\"#\">Pricing</a><a href=\"#\">Blog</a></nav><main><h1>Hover Products</h1><p>The panel opens on hover (and focus) with grouped columns.</p></main></body></html>",
  "previewHeight": 560,
  "files": [
   {
    "name": "index.html",
    "lang": "html",
    "code": "<body><nav><span class=\"logo\">◆ Studio</span><div class=\"item\"><button>Products ▾</button><div class=\"mega\"><div><h4>Build</h4><a href=\"#\">Web Apps</a><a href=\"#\">Mobile Apps</a><a href=\"#\">APIs</a></div><div><h4>Design</h4><a href=\"#\">UI Kits</a><a href=\"#\">Icons</a><a href=\"#\">Templates</a></div><div class=\"promo\"><b>New 🎉</b><p>Try the design-system starter — free.</p><a href=\"#\">Explore →</a></div></div></div><a href=\"#\">Pricing</a><a href=\"#\">Blog</a></nav><main><h1>Hover Products</h1><p>The panel opens on hover (and focus) with grouped columns.</p></main>"
   },
   {
    "name": "style.css",
    "lang": "css",
    "code": "body{margin:0;font-family:Inter,system-ui;background:#f8fafc;color:#0f172a}nav{display:flex;gap:26px;align-items:center;background:white;border-bottom:1px solid #e2e8f0;padding:16px 26px;position:relative}.logo{font-weight:900}.item>button{border:0;background:none;font-weight:800;cursor:pointer;font-size:1rem}.item{position:static}.mega{position:absolute;left:4%;right:4%;top:100%;background:white;border:1px solid #e2e8f0;border-radius:20px;box-shadow:0 28px 70px rgba(15,23,42,.16);padding:26px;display:grid;grid-template-columns:1fr 1fr 1.2fr;gap:22px;opacity:0;visibility:hidden;transform:translateY(8px);transition:.2s}.item:hover .mega,.item:focus-within .mega{opacity:1;visibility:visible;transform:none}.mega h4{margin:0 0 10px;color:#64748b}.mega a{display:block;padding:7px 0;font-weight:700}.mega a:hover{color:#2563eb}.promo{background:linear-gradient(135deg,#dbeafe,#fae8ff);border-radius:16px;padding:18px}main{text-align:center;padding:70px 20px}"
   }
  ],
  "howto": "Pure CSS hover/focus reveal. Add a small JS delay on mouseleave for fancy sites.",
  "featured": false
 },
 {
  "id": "multi-step-form",
  "title": "Multi-Step Form Wizard",
  "category": "Forms & Inputs",
  "desc": "3-step signup wizard with validation per step and a progress indicator.",
  "icon": "🧙",
  "difficulty": "Intermediate",
  "tags": [
   "form",
   "wizard",
   "multi-step",
   "validation"
  ],
  "stacks": [
   "html"
  ],
  "preview": "<!DOCTYPE html><html lang=\"en\"><head><meta charset=\"UTF-8\"><meta name=\"viewport\" content=\"width=device-width, initial-scale=1.0\"><style>body{margin:0;font-family:Inter,system-ui;background:#f5f3ff;color:#3b0764;padding:30px 18px}.bar{height:9px;background:#ede9fe;border-radius:99px;overflow:hidden;max-width:640px;margin:0 auto 22px}.bar i{display:block;height:100%;width:33%;background:linear-gradient(90deg,#8b5cf6,#ec4899);transition:.3s}main{max-width:640px;margin:auto;background:white;border:1px solid #ede9fe;border-radius:26px;padding:32px;box-shadow:0 22px 60px rgba(124,58,237,.13)}.step{display:none}.step.active{display:block}label{display:block;font-weight:800;font-size:.82rem;margin:16px 0 7px}input,select{width:100%;padding:13px;border:1.5px solid #ddd6fe;border-radius:12px;font-size:1rem;font-family:inherit}.check{display:flex;gap:9px;align-items:center;font-weight:600}.check input{width:auto}.row{display:flex;gap:10px;margin-top:24px}.row button{flex:1;border:0;border-radius:999px;padding:14px;font-weight:900;cursor:pointer;background:#7c3aed;color:white}.row .ghost{background:#f5f3ff;color:#6d28d9;border:1px solid #ddd6fe}.err{color:#be123c;min-height:20px;font-weight:700}.review{background:#faf5ff;border:1px solid #ede9fe;border-radius:16px;padding:18px;line-height:1.8}</style></head><body><main><div class=\"bar\"><i id=\"fill\"></i></div><form id=\"f\" novalidate><section class=\"step active\" data-step=\"1\"><h1>Account</h1><label>Name<input id=\"name\" placeholder=\"Your name\"></label><label>Email<input id=\"email\" type=\"email\" placeholder=\"you@example.com\"></label></section><section class=\"step\" data-step=\"2\"><h1>Preferences</h1><label>Experience level<select id=\"level\"><option>Beginner</option><option>Intermediate</option><option>Advanced</option></select></label><label class=\"check\"><input type=\"checkbox\" id=\"news\"> Send me the weekly digest</label></section><section class=\"step\" data-step=\"3\"><h1>Review</h1><div id=\"review\" class=\"review\"></div></section><p class=\"err\" id=\"err\"></p><div class=\"row\"><button type=\"button\" id=\"prev\" class=\"ghost\">← Back</button><button type=\"button\" id=\"next\">Continue →</button></div></form></main><script>var step=1;\nfunction show(){document.querySelectorAll('.step').forEach(function(s){s.classList.toggle('active',Number(s.dataset.step)===step)});fill.style.width=(step/3*100)+'%';prev.style.visibility=step===1?'hidden':'visible';next.textContent=step===3?'Create account ✓':'Continue →';}\nfunction validStep(){err.textContent='';if(step===1){if(name.value.trim().length<2){err.textContent='Please enter your name.';return false;}if(!/^[^\\s@]+@[^\\s@]+\\.[^\\s@]+$/.test(email.value.trim())){err.textContent='Enter a valid email.';return false;}}return true;}\ndocument.getElementById('next').onclick=function(){if(step===3){this.textContent='Done ✓';err.textContent='';return;}if(!validStep())return;step++;if(step===3){review.innerHTML='👤 <b>'+name.value+'</b><br>✉️ '+email.value+'<br>🎯 Level: '+level.value+'<br>📰 Digest: '+(news.checked?'yes':'no');}show();};\ndocument.getElementById('prev').onclick=function(){step=Math.max(1,step-1);show();};\nshow();</script></body></html>",
  "previewHeight": 640,
  "files": [
   {
    "name": "index.html",
    "lang": "html",
    "code": "<body><main><div class=\"bar\"><i id=\"fill\"></i></div><form id=\"f\" novalidate><section class=\"step active\" data-step=\"1\"><h1>Account</h1><label>Name<input id=\"name\" placeholder=\"Your name\"></label><label>Email<input id=\"email\" type=\"email\" placeholder=\"you@example.com\"></label></section><section class=\"step\" data-step=\"2\"><h1>Preferences</h1><label>Experience level<select id=\"level\"><option>Beginner</option><option>Intermediate</option><option>Advanced</option></select></label><label class=\"check\"><input type=\"checkbox\" id=\"news\"> Send me the weekly digest</label></section><section class=\"step\" data-step=\"3\"><h1>Review</h1><div id=\"review\" class=\"review\"></div></section><p class=\"err\" id=\"err\"></p><div class=\"row\"><button type=\"button\" id=\"prev\" class=\"ghost\">← Back</button><button type=\"button\" id=\"next\">Continue →</button></div></form></main>"
   },
   {
    "name": "style.css",
    "lang": "css",
    "code": "body{margin:0;font-family:Inter,system-ui;background:#f5f3ff;color:#3b0764;padding:30px 18px}.bar{height:9px;background:#ede9fe;border-radius:99px;overflow:hidden;max-width:640px;margin:0 auto 22px}.bar i{display:block;height:100%;width:33%;background:linear-gradient(90deg,#8b5cf6,#ec4899);transition:.3s}main{max-width:640px;margin:auto;background:white;border:1px solid #ede9fe;border-radius:26px;padding:32px;box-shadow:0 22px 60px rgba(124,58,237,.13)}.step{display:none}.step.active{display:block}label{display:block;font-weight:800;font-size:.82rem;margin:16px 0 7px}input,select{width:100%;padding:13px;border:1.5px solid #ddd6fe;border-radius:12px;font-size:1rem;font-family:inherit}.check{display:flex;gap:9px;align-items:center;font-weight:600}.check input{width:auto}.row{display:flex;gap:10px;margin-top:24px}.row button{flex:1;border:0;border-radius:999px;padding:14px;font-weight:900;cursor:pointer;background:#7c3aed;color:white}.row .ghost{background:#f5f3ff;color:#6d28d9;border:1px solid #ddd6fe}.err{color:#be123c;min-height:20px;font-weight:700}.review{background:#faf5ff;border:1px solid #ede9fe;border-radius:16px;padding:18px;line-height:1.8}"
   },
   {
    "name": "script.js",
    "lang": "js",
    "code": "var step=1;\nfunction show(){document.querySelectorAll('.step').forEach(function(s){s.classList.toggle('active',Number(s.dataset.step)===step)});fill.style.width=(step/3*100)+'%';prev.style.visibility=step===1?'hidden':'visible';next.textContent=step===3?'Create account ✓':'Continue →';}\nfunction validStep(){err.textContent='';if(step===1){if(name.value.trim().length<2){err.textContent='Please enter your name.';return false;}if(!/^[^\\s@]+@[^\\s@]+\\.[^\\s@]+$/.test(email.value.trim())){err.textContent='Enter a valid email.';return false;}}return true;}\ndocument.getElementById('next').onclick=function(){if(step===3){this.textContent='Done ✓';err.textContent='';return;}if(!validStep())return;step++;if(step===3){review.innerHTML='👤 <b>'+name.value+'</b><br>✉️ '+email.value+'<br>🎯 Level: '+level.value+'<br>📰 Digest: '+(news.checked?'yes':'no');}show();};\ndocument.getElementById('prev').onclick=function(){step=Math.max(1,step-1);show();};\nshow();"
   }
  ],
  "howto": "Validation runs per-step; final step renders a review from collected values.",
  "featured": true
 },
 {
  "id": "otp-inputs",
  "title": "OTP/PIN Inputs (Auto-Advance)",
  "category": "Forms & Inputs",
  "desc": "Six-box PIN entry with auto-advance, backspace retreat and paste autofill.",
  "icon": "🔢",
  "difficulty": "Beginner",
  "tags": [
   "otp",
   "pin",
   "input",
   "auth"
  ],
  "stacks": [
   "html"
  ],
  "preview": "<!DOCTYPE html><html lang=\"en\"><head><meta charset=\"UTF-8\"><meta name=\"viewport\" content=\"width=device-width, initial-scale=1.0\"><style>body{margin:0;min-height:100vh;display:grid;place-items:center;background:linear-gradient(135deg,#ecfeff,#fdf4ff);font-family:Inter,system-ui;padding:20px;text-align:center}.card{background:white;border:1px solid #e0e7ff;border-radius:26px;padding:34px;width:min(480px,100%);box-shadow:0 22px 60px rgba(37,99,235,.13)}.lock{font-size:2.6rem}.otp{display:flex;gap:9px;justify-content:center;margin:22px 0}.otp input{width:52px;height:62px;text-align:center;font-size:1.5rem;font-weight:900;border:2px solid #bfdbfe;border-radius:15px}.otp input:focus{outline:none;border-color:#2563eb;box-shadow:0 0 0 4px #dbeafe}#msg{min-height:22px;font-weight:800}button{border:0;background:#2563eb;color:white;border-radius:999px;padding:14px 30px;font-weight:900;cursor:pointer}</style></head><body><main><div class=\"card\"><div class=\"lock\">🔐</div><h1>Enter verification code</h1><p>Demo code is <b>246810</b>. Paste works too — try Ctrl+V.</p><div class=\"otp\" id=\"otp\"></div><p id=\"msg\"></p><button id=\"verify\">Verify</button></div></main><script>var wrap=document.getElementById('otp'),boxes=[];\nfor(var i=0;i<6;i++){var inp=document.createElement('input');inp.maxLength=1;inp.inputMode='numeric';inp.setAttribute('aria-label','Digit '+(i+1));\ninp.addEventListener('input',function(){this.value=this.value.replace(/[^0-9]/g,'');var idx=boxes.indexOf(this);if(this.value&&idx<5)boxes[idx+1].focus();});\ninp.addEventListener('keydown',function(e){var idx=boxes.indexOf(this);if(e.key==='Backspace'&&!this.value&&idx>0)boxes[idx-1].focus();});\ninp.addEventListener('paste',function(e){e.preventDefault();var t=(e.clipboardData||window.clipboardData).getData('text').replace(/[^0-9]/g,'').slice(0,6);boxes.forEach(function(b,j){b.value=t[j]||'';});if(t.length===6)boxes[5].focus();});\nwrap.appendChild(inp);boxes.push(inp);}\ndocument.getElementById('verify').onclick=function(){var code=boxes.map(function(b){return b.value}).join('');msg.style.color=code==='246810'?'#059669':'#dc2626';msg.textContent=code==='246810'?'✓ Correct code!':'✕ Wrong code — try 246810.';};\nboxes[0].focus();</script></body></html>",
  "previewHeight": 560,
  "files": [
   {
    "name": "index.html",
    "lang": "html",
    "code": "<body><main><div class=\"card\"><div class=\"lock\">🔐</div><h1>Enter verification code</h1><p>Demo code is <b>246810</b>. Paste works too — try Ctrl+V.</p><div class=\"otp\" id=\"otp\"></div><p id=\"msg\"></p><button id=\"verify\">Verify</button></div></main>"
   },
   {
    "name": "style.css",
    "lang": "css",
    "code": "body{margin:0;min-height:100vh;display:grid;place-items:center;background:linear-gradient(135deg,#ecfeff,#fdf4ff);font-family:Inter,system-ui;padding:20px;text-align:center}.card{background:white;border:1px solid #e0e7ff;border-radius:26px;padding:34px;width:min(480px,100%);box-shadow:0 22px 60px rgba(37,99,235,.13)}.lock{font-size:2.6rem}.otp{display:flex;gap:9px;justify-content:center;margin:22px 0}.otp input{width:52px;height:62px;text-align:center;font-size:1.5rem;font-weight:900;border:2px solid #bfdbfe;border-radius:15px}.otp input:focus{outline:none;border-color:#2563eb;box-shadow:0 0 0 4px #dbeafe}#msg{min-height:22px;font-weight:800}button{border:0;background:#2563eb;color:white;border-radius:999px;padding:14px 30px;font-weight:900;cursor:pointer}"
   },
   {
    "name": "script.js",
    "lang": "js",
    "code": "var wrap=document.getElementById('otp'),boxes=[];\nfor(var i=0;i<6;i++){var inp=document.createElement('input');inp.maxLength=1;inp.inputMode='numeric';inp.setAttribute('aria-label','Digit '+(i+1));\ninp.addEventListener('input',function(){this.value=this.value.replace(/[^0-9]/g,'');var idx=boxes.indexOf(this);if(this.value&&idx<5)boxes[idx+1].focus();});\ninp.addEventListener('keydown',function(e){var idx=boxes.indexOf(this);if(e.key==='Backspace'&&!this.value&&idx>0)boxes[idx-1].focus();});\ninp.addEventListener('paste',function(e){e.preventDefault();var t=(e.clipboardData||window.clipboardData).getData('text').replace(/[^0-9]/g,'').slice(0,6);boxes.forEach(function(b,j){b.value=t[j]||'';});if(t.length===6)boxes[5].focus();});\nwrap.appendChild(inp);boxes.push(inp);}\ndocument.getElementById('verify').onclick=function(){var code=boxes.map(function(b){return b.value}).join('');msg.style.color=code==='246810'?'#059669':'#dc2626';msg.textContent=code==='246810'?'✓ Correct code!':'✕ Wrong code — try 246810.';};\nboxes[0].focus();"
   }
  ],
  "howto": "Paste fills all boxes at once. Demo code here is 246810.",
  "featured": false
 },
 {
  "id": "range-slider-group",
  "title": "Custom Range Sliders",
  "category": "Forms & Inputs",
  "desc": "Styled range inputs with live value bubbles — brightness, price, volume patterns.",
  "icon": "🎚️",
  "difficulty": "Beginner",
  "tags": [
   "slider",
   "range",
   "input",
   "ui"
  ],
  "stacks": [
   "html"
  ],
  "preview": "<!DOCTYPE html><html lang=\"en\"><head><meta charset=\"UTF-8\"><meta name=\"viewport\" content=\"width=device-width, initial-scale=1.0\"><style>body{margin:0;font-family:Inter,system-ui;background:#f8fafc;color:#0f172a;padding:34px 20px}main{max-width:640px;margin:auto}.row{display:flex;justify-content:space-between;font-weight:900;margin-top:22px}output{background:#0f172a;color:white;border-radius:999px;padding:5px 12px;font-family:Consolas,monospace}input[type=range]{width:100%;accent-color:#f59e0b;height:34px}.preview{margin-top:26px;background:linear-gradient(135deg,#f59e0b,#ec4899);color:white;border-radius:20px;padding:36px;font-weight:900;font-size:1.3rem;transition:filter .2s}</style></head><body><main><h1>Slider playground</h1><div class=\"row\"><label>Brightness</label><output id=\"o1\">60%</output></div><input type=\"range\" id=\"r1\" min=\"0\" max=\"100\" value=\"60\"><div class=\"row\"><label>Max price (₹)</label><output id=\"o2\">₹5,000</output></div><input type=\"range\" id=\"r2\" min=\"500\" max=\"10000\" step=\"100\" value=\"5000\"><div class=\"row\"><label>Zoom</label><output id=\"o3\">1.0×</output></div><input type=\"range\" id=\"r3\" min=\"50\" max=\"200\" value=\"100\"><div class=\"preview\" id=\"pv\">Preview</div></main><script>function paint(){o1.textContent=r1.value+'%';o2.textContent='₹'+Number(r2.value).toLocaleString('en-IN');o3.textContent=(r3.value/100).toFixed(1)+'×';pv.style.filter='brightness('+(0.5+r1.value/200)+')';pv.style.transform='scale('+(0.85+r3.value/1000)+')';}\n['r1','r2','r3'].forEach(function(id){document.getElementById(id).addEventListener('input',paint)});paint();</script></body></html>",
  "previewHeight": 540,
  "files": [
   {
    "name": "index.html",
    "lang": "html",
    "code": "<body><main><h1>Slider playground</h1><div class=\"row\"><label>Brightness</label><output id=\"o1\">60%</output></div><input type=\"range\" id=\"r1\" min=\"0\" max=\"100\" value=\"60\"><div class=\"row\"><label>Max price (₹)</label><output id=\"o2\">₹5,000</output></div><input type=\"range\" id=\"r2\" min=\"500\" max=\"10000\" step=\"100\" value=\"5000\"><div class=\"row\"><label>Zoom</label><output id=\"o3\">1.0×</output></div><input type=\"range\" id=\"r3\" min=\"50\" max=\"200\" value=\"100\"><div class=\"preview\" id=\"pv\">Preview</div></main>"
   },
   {
    "name": "style.css",
    "lang": "css",
    "code": "body{margin:0;font-family:Inter,system-ui;background:#f8fafc;color:#0f172a;padding:34px 20px}main{max-width:640px;margin:auto}.row{display:flex;justify-content:space-between;font-weight:900;margin-top:22px}output{background:#0f172a;color:white;border-radius:999px;padding:5px 12px;font-family:Consolas,monospace}input[type=range]{width:100%;accent-color:#f59e0b;height:34px}.preview{margin-top:26px;background:linear-gradient(135deg,#f59e0b,#ec4899);color:white;border-radius:20px;padding:36px;font-weight:900;font-size:1.3rem;transition:filter .2s}"
   },
   {
    "name": "script.js",
    "lang": "js",
    "code": "function paint(){o1.textContent=r1.value+'%';o2.textContent='₹'+Number(r2.value).toLocaleString('en-IN');o3.textContent=(r3.value/100).toFixed(1)+'×';pv.style.filter='brightness('+(0.5+r1.value/200)+')';pv.style.transform='scale('+(0.85+r3.value/1000)+')';}\n['r1','r2','r3'].forEach(function(id){document.getElementById(id).addEventListener('input',paint)});paint();"
   }
  ],
  "howto": "accent-color handles modern browsers in one line — add custom thumbs only if you need brand-exact shapes.",
  "featured": false
 },
 {
  "id": "weight-converter",
  "title": "Unit Converter (kg/lb, °C/°F…)",
  "category": "Finance & Math Tools",
  "desc": "One converter, many unit pairs — type freely, both directions update live.",
  "icon": "🔁",
  "difficulty": "Beginner",
  "tags": [
   "converter",
   "units",
   "calculator"
  ],
  "stacks": [
   "html"
  ],
  "preview": "<!DOCTYPE html><html lang=\"en\"><head><meta charset=\"UTF-8\"><meta name=\"viewport\" content=\"width=device-width, initial-scale=1.0\"><style>body{margin:0;font-family:Inter,system-ui;background:linear-gradient(135deg,#eff6ff,#ecfeff);color:#082f49;padding:32px 20px}main{max-width:560px;margin:auto}.card{background:white;border:1px solid #bae6fd;border-radius:24px;padding:28px;box-shadow:0 20px 55px rgba(2,132,199,.13)}label{display:block;font-weight:800;font-size:.8rem;letter-spacing:.05em;margin:14px 0 7px}select,input{width:100%;padding:14px;border:1.5px solid #bae6fd;border-radius:13px;font-size:1.05rem}.result{margin-top:20px;background:#f0f9ff;border-radius:16px;padding:20px;font-size:1.2rem;text-align:center}.result b{font-size:1.7rem;color:#0369a1}#hint{color:#64748b;text-align:center}</style></head><body><main><h1>🔁 Unit Converter</h1><div class=\"card\"><label>Convert</label><select id=\"kind\"><option value=\"kg\">Kilograms → Pounds</option><option value=\"temp\">Celsius → Fahrenheit</option><option value=\"km\">Km → Miles</option><option value=\"m\">Meters → Feet</option></select><label>Value</label><input id=\"val\" type=\"number\" value=\"70\"><div class=\"result\">= <b id=\"out\">—</b></div><p id=\"hint\"></p></div></main><script>function calc(){var v=Number(val.value)||0,outTxt='',hint='';\nif(kind.value==='kg'){outTxt=(v*2.20462).toFixed(2)+' lb';hint='1 kg = 2.20462 lb';}\nelse if(kind.value==='temp'){outTxt=(v*9/5+32).toFixed(1)+' °F';hint='°F = °C × 9/5 + 32';}\nelse if(kind.value==='km'){outTxt=(v*0.621371).toFixed(2)+' miles';hint='1 km = 0.621371 miles';}\nelse{outTxt=(v*3.28084).toFixed(2)+' ft';hint='1 m = 3.28084 ft';}\ndocument.getElementById('out').textContent=outTxt;document.getElementById('hint').textContent=hint;}\n['val','kind'].forEach(function(id){document.getElementById(id).addEventListener('input',calc)});calc();</script></body></html>",
  "previewHeight": 520,
  "files": [
   {
    "name": "index.html",
    "lang": "html",
    "code": "<body><main><h1>🔁 Unit Converter</h1><div class=\"card\"><label>Convert</label><select id=\"kind\"><option value=\"kg\">Kilograms → Pounds</option><option value=\"temp\">Celsius → Fahrenheit</option><option value=\"km\">Km → Miles</option><option value=\"m\">Meters → Feet</option></select><label>Value</label><input id=\"val\" type=\"number\" value=\"70\"><div class=\"result\">= <b id=\"out\">—</b></div><p id=\"hint\"></p></div></main>"
   },
   {
    "name": "style.css",
    "lang": "css",
    "code": "body{margin:0;font-family:Inter,system-ui;background:linear-gradient(135deg,#eff6ff,#ecfeff);color:#082f49;padding:32px 20px}main{max-width:560px;margin:auto}.card{background:white;border:1px solid #bae6fd;border-radius:24px;padding:28px;box-shadow:0 20px 55px rgba(2,132,199,.13)}label{display:block;font-weight:800;font-size:.8rem;letter-spacing:.05em;margin:14px 0 7px}select,input{width:100%;padding:14px;border:1.5px solid #bae6fd;border-radius:13px;font-size:1.05rem}.result{margin-top:20px;background:#f0f9ff;border-radius:16px;padding:20px;font-size:1.2rem;text-align:center}.result b{font-size:1.7rem;color:#0369a1}#hint{color:#64748b;text-align:center}"
   },
   {
    "name": "script.js",
    "lang": "js",
    "code": "function calc(){var v=Number(val.value)||0,outTxt='',hint='';\nif(kind.value==='kg'){outTxt=(v*2.20462).toFixed(2)+' lb';hint='1 kg = 2.20462 lb';}\nelse if(kind.value==='temp'){outTxt=(v*9/5+32).toFixed(1)+' °F';hint='°F = °C × 9/5 + 32';}\nelse if(kind.value==='km'){outTxt=(v*0.621371).toFixed(2)+' miles';hint='1 km = 0.621371 miles';}\nelse{outTxt=(v*3.28084).toFixed(2)+' ft';hint='1 m = 3.28084 ft';}\ndocument.getElementById('out').textContent=outTxt;document.getElementById('hint').textContent=hint;}\n['val','kind'].forEach(function(id){document.getElementById(id).addEventListener('input',calc)});calc();"
   }
  ],
  "howto": "Add pairs by extending the calc() branches — conversion factors stay explicit and testable.",
  "featured": false
 },
 {
  "id": "tip-calculator",
  "title": "Tip & Bill Splitter",
  "category": "Finance & Math Tools",
  "desc": "Split any bill with tip percentage and per-person shares.",
  "icon": "🧾",
  "difficulty": "Beginner",
  "tags": [
   "tip",
   "bill",
   "split",
   "calculator"
  ],
  "stacks": [
   "html"
  ],
  "preview": "<!DOCTYPE html><html lang=\"en\"><head><meta charset=\"UTF-8\"><meta name=\"viewport\" content=\"width=device-width, initial-scale=1.0\"><style>body{margin:0;font-family:Inter,system-ui;background:#fff7ed;color:#431407;padding:30px 20px}main{max-width:560px;margin:auto}.card{background:white;border:1px solid #fed7aa;border-radius:24px;padding:28px;box-shadow:0 20px 55px rgba(234,88,12,.13)}label{display:block;font-weight:800;font-size:.82rem;margin:16px 0 8px}input{width:100%;padding:14px;border:1.5px solid #fed7aa;border-radius:13px;font-size:1.05rem}.tips{display:flex;gap:8px;flex-wrap:wrap}.tips button{flex:1;border:1.5px solid #fed7aa;background:#fff7ed;border-radius:12px;padding:12px;font-weight:900;cursor:pointer}.tips button.active{background:#ea580c;color:white;border-color:#ea580c}.people{display:flex;gap:14px;align-items:center;font-size:1.3rem}.people button{width:44px;height:44px;border-radius:50%;border:0;background:#431407;color:#fed7aa;font-size:1.3rem;font-weight:900;cursor:pointer}.out{margin-top:22px;background:#fff7ed;border:1px solid #fed7aa;border-radius:16px;padding:18px;line-height:2}.out .big{font-size:1.25rem}.out b{color:#9a3412}</style></head><body><main><h1>🧾 Split the bill</h1><div class=\"card\"><label>Bill amount (₹)</label><input id=\"bill\" type=\"number\" value=\"1200\"><label>Tip</label><div class=\"tips\" id=\"tips\"></div><label>People</label><div class=\"people\"><button id=\"minus\">−</button><b id=\"count\">2</b><button id=\"plus\">+</button></div><div class=\"out\"><div>Tip total <b id=\"tipOut\">—</b></div><div>Grand total <b id=\"grand\">—</b></div><div class=\"big\">Each pays <b id=\"each\">—</b></div></div></div></main><script>var tipPct=10,people=2;\n[0,5,10,15,20].forEach(function(p){var b=document.createElement('button');b.textContent=p+'%';if(p===10)b.className='active';b.onclick=function(){tipPct=p;document.querySelectorAll('.tips button').forEach(function(x){x.classList.toggle('active',x===b)});calc();};tips.appendChild(b);});\nfunction calc(){var amt=Number(bill.value)||0,tip=amt*tipPct/100,total=amt+tip;tipOut.textContent='₹'+tip.toFixed(2);grand.textContent='₹'+total.toFixed(2);each.textContent='₹'+(total/people).toFixed(2);count.textContent=people;}\nbill.addEventListener('input',calc);\ndocument.getElementById('plus').onclick=function(){people=Math.min(20,people+1);calc();};\ndocument.getElementById('minus').onclick=function(){people=Math.max(1,people-1);calc();};\ncalc();</script></body></html>",
  "previewHeight": 600,
  "files": [
   {
    "name": "index.html",
    "lang": "html",
    "code": "<body><main><h1>🧾 Split the bill</h1><div class=\"card\"><label>Bill amount (₹)</label><input id=\"bill\" type=\"number\" value=\"1200\"><label>Tip</label><div class=\"tips\" id=\"tips\"></div><label>People</label><div class=\"people\"><button id=\"minus\">−</button><b id=\"count\">2</b><button id=\"plus\">+</button></div><div class=\"out\"><div>Tip total <b id=\"tipOut\">—</b></div><div>Grand total <b id=\"grand\">—</b></div><div class=\"big\">Each pays <b id=\"each\">—</b></div></div></div></main>"
   },
   {
    "name": "style.css",
    "lang": "css",
    "code": "body{margin:0;font-family:Inter,system-ui;background:#fff7ed;color:#431407;padding:30px 20px}main{max-width:560px;margin:auto}.card{background:white;border:1px solid #fed7aa;border-radius:24px;padding:28px;box-shadow:0 20px 55px rgba(234,88,12,.13)}label{display:block;font-weight:800;font-size:.82rem;margin:16px 0 8px}input{width:100%;padding:14px;border:1.5px solid #fed7aa;border-radius:13px;font-size:1.05rem}.tips{display:flex;gap:8px;flex-wrap:wrap}.tips button{flex:1;border:1.5px solid #fed7aa;background:#fff7ed;border-radius:12px;padding:12px;font-weight:900;cursor:pointer}.tips button.active{background:#ea580c;color:white;border-color:#ea580c}.people{display:flex;gap:14px;align-items:center;font-size:1.3rem}.people button{width:44px;height:44px;border-radius:50%;border:0;background:#431407;color:#fed7aa;font-size:1.3rem;font-weight:900;cursor:pointer}.out{margin-top:22px;background:#fff7ed;border:1px solid #fed7aa;border-radius:16px;padding:18px;line-height:2}.out .big{font-size:1.25rem}.out b{color:#9a3412}"
   },
   {
    "name": "script.js",
    "lang": "js",
    "code": "var tipPct=10,people=2;\n[0,5,10,15,20].forEach(function(p){var b=document.createElement('button');b.textContent=p+'%';if(p===10)b.className='active';b.onclick=function(){tipPct=p;document.querySelectorAll('.tips button').forEach(function(x){x.classList.toggle('active',x===b)});calc();};tips.appendChild(b);});\nfunction calc(){var amt=Number(bill.value)||0,tip=amt*tipPct/100,total=amt+tip;tipOut.textContent='₹'+tip.toFixed(2);grand.textContent='₹'+total.toFixed(2);each.textContent='₹'+(total/people).toFixed(2);count.textContent=people;}\nbill.addEventListener('input',calc);\ndocument.getElementById('plus').onclick=function(){people=Math.min(20,people+1);calc();};\ndocument.getElementById('minus').onclick=function(){people=Math.max(1,people-1);calc();};\ncalc();"
   }
  ],
  "howto": "Round each share up for cash splitting: Math.ceil(total/people).",
  "featured": false
 },
 {
  "id": "age-calculator",
  "title": "Age Calculator",
  "category": "Finance & Math Tools",
  "desc": "Exact age in years/months/days from a birth date, plus days lived.",
  "icon": "🎂",
  "difficulty": "Beginner",
  "tags": [
   "age",
   "calculator",
   "date"
  ],
  "stacks": [
   "html"
  ],
  "preview": "<!DOCTYPE html><html lang=\"en\"><head><meta charset=\"UTF-8\"><meta name=\"viewport\" content=\"width=device-width, initial-scale=1.0\"><style>body{margin:0;font-family:Inter,system-ui;background:linear-gradient(135deg,#fdf4ff,#eff6ff);color:#3b0764;padding:30px 20px}main{max-width:560px;margin:auto}.card{background:white;border:1px solid #e9d5ff;border-radius:24px;padding:30px;text-align:center;box-shadow:0 20px 55px rgba(124,58,237,.13)}input{width:100%;padding:15px;border:1.5px solid #ddd6fe;border-radius:13px;font-size:1.05rem;margin:12px 0 20px}.out{background:#faf5ff;border:1px solid #ede9fe;border-radius:18px;padding:22px;line-height:1.9}.out b{font-size:1.5rem;color:#6d28d9}</style></head><body><main><div class=\"card\"><h1>🎂 Age Calculator</h1><label>Date of birth</label><input type=\"date\" id=\"dob\" value=\"2004-08-15\"><div class=\"out\" id=\"out\"></div></div></main><script>function calc(){var d=new Date(dob.value);if(!dob.value||isNaN(d)){out.innerHTML='Pick a valid birth date.';return;}\nvar now=new Date(),y=now.getFullYear()-d.getFullYear(),m=now.getMonth()-d.getMonth(),day=now.getDate()-d.getDate();\nif(day<0){m--;day+=new Date(now.getFullYear(),now.getMonth(),0).getDate();}\nif(m<0){y--;m+=12;}\nvar days=Math.floor((now-d)/86400000);\nout.innerHTML='You are <b>'+y+' years</b>, '+m+' months, '+day+' days old<br><small>'+days.toLocaleString('en-IN')+' days lived · Next birthday in '+daysUntilBirthday(d,now)+' day(s)</small>';}\nfunction daysUntilBirthday(birth,now){var next=new Date(now.getFullYear(),birth.getMonth(),birth.getDate());if(next<new Date(now.getFullYear(),now.getMonth(),now.getDate()))next.setFullYear(next.getFullYear()+1);return Math.ceil((next-now)/86400000);}\ndob.addEventListener('change',calc);calc();</script></body></html>",
  "previewHeight": 520,
  "files": [
   {
    "name": "index.html",
    "lang": "html",
    "code": "<body><main><div class=\"card\"><h1>🎂 Age Calculator</h1><label>Date of birth</label><input type=\"date\" id=\"dob\" value=\"2004-08-15\"><div class=\"out\" id=\"out\"></div></div></main>"
   },
   {
    "name": "style.css",
    "lang": "css",
    "code": "body{margin:0;font-family:Inter,system-ui;background:linear-gradient(135deg,#fdf4ff,#eff6ff);color:#3b0764;padding:30px 20px}main{max-width:560px;margin:auto}.card{background:white;border:1px solid #e9d5ff;border-radius:24px;padding:30px;text-align:center;box-shadow:0 20px 55px rgba(124,58,237,.13)}input{width:100%;padding:15px;border:1.5px solid #ddd6fe;border-radius:13px;font-size:1.05rem;margin:12px 0 20px}.out{background:#faf5ff;border:1px solid #ede9fe;border-radius:18px;padding:22px;line-height:1.9}.out b{font-size:1.5rem;color:#6d28d9}"
   },
   {
    "name": "script.js",
    "lang": "js",
    "code": "function calc(){var d=new Date(dob.value);if(!dob.value||isNaN(d)){out.innerHTML='Pick a valid birth date.';return;}\nvar now=new Date(),y=now.getFullYear()-d.getFullYear(),m=now.getMonth()-d.getMonth(),day=now.getDate()-d.getDate();\nif(day<0){m--;day+=new Date(now.getFullYear(),now.getMonth(),0).getDate();}\nif(m<0){y--;m+=12;}\nvar days=Math.floor((now-d)/86400000);\nout.innerHTML='You are <b>'+y+' years</b>, '+m+' months, '+day+' days old<br><small>'+days.toLocaleString('en-IN')+' days lived · Next birthday in '+daysUntilBirthday(d,now)+' day(s)</small>';}\nfunction daysUntilBirthday(birth,now){var next=new Date(now.getFullYear(),birth.getMonth(),birth.getDate());if(next<new Date(now.getFullYear(),now.getMonth(),now.getDate()))next.setFullYear(next.getFullYear()+1);return Math.ceil((next-now)/86400000);}\ndob.addEventListener('change',calc);calc();"
   }
  ],
  "howto": "Borrow-from-previous-month logic is the classic correct age algorithm — reuse it anywhere.",
  "featured": false
 },
 {
  "id": "word-counter-pro",
  "title": "Word Counter Pro",
  "category": "Developer Tools",
  "desc": "Words, characters, sentences, reading time, top words and speaking time — live.",
  "icon": "✍️",
  "difficulty": "Beginner",
  "tags": [
   "words",
   "text",
   "counter",
   "utility"
  ],
  "stacks": [
   "html"
  ],
  "preview": "<!DOCTYPE html><html lang=\"en\"><head><meta charset=\"UTF-8\"><meta name=\"viewport\" content=\"width=device-width, initial-scale=1.0\"><style>body{margin:0;font-family:Inter,system-ui;background:#f8fafc;color:#0f172a;padding:28px}main{max-width:820px;margin:auto}textarea{width:100%;min-height:180px;border:1.5px solid #cbd5e1;border-radius:16px;padding:16px;font-size:1rem;font-family:inherit}.stats{display:grid;grid-template-columns:repeat(auto-fit,minmax(130px,1fr));gap:11px;margin:18px 0}.stat{background:white;border:1px solid #e2e8f0;border-radius:16px;padding:16px;text-align:center}.stat b{display:block;font-size:1.5rem}.stat span{color:#64748b;font-size:.78rem;font-weight:800;letter-spacing:.06em}.row{display:flex;gap:9px;flex-wrap:wrap}button{border:0;border-radius:999px;padding:12px 18px;font-weight:900;background:#0f172a;color:white;cursor:pointer}button.danger{background:#fee2e2;color:#991b1b}#top{color:#475569;font-weight:700}</style></head><body><main><h1>✍️ Word Counter Pro</h1><textarea id=\"text\" placeholder=\"Paste or type your text…\"></textarea><div class=\"stats\" id=\"stats\"></div><div class=\"row\"><button id=\"sampleBtn\" type=\"button\">Load sample</button><button id=\"copyBtn\" type=\"button\">Copy text</button><button id=\"clearBtn\" type=\"button\" class=\"danger\">Clear</button></div><p id=\"top\"></p></main><script>var topEl=document.getElementById('top');\nfunction update(){var t=text.value,words=t.trim()?t.trim().split(/\\s+/).filter(Boolean):[];\nvar sentences=t.trim()?t.split(/[.!?]+/).map(function(s){return s.trim()}).filter(Boolean).length:0;\nvar chars=t.length,charsNS=t.replace(/\\s/g,'').length,reading=Math.max(1,Math.round(words.length/200*60));\nvar freq={};words.forEach(function(w){var k=w.toLowerCase().replace(/[^a-z0-9']/g,'');if(k)freq[k]=(freq[k]||0)+1;});\nvar top=Object.keys(freq).sort(function(a,b){return freq[b]-freq[a]}).slice(0,5).map(function(k){return k+' ('+freq[k]+')'}).join(', ');\nstats.innerHTML=[['Words',words.length],['Characters',chars],['No spaces',charsNS],['Sentences',sentences],['Reading',reading+'s']].map(function(x){return '<div class=\"stat\"><b>'+x[1]+'</b><span>'+x[0].toUpperCase()+'</span></div>'}).join('');\ntopEl.textContent=top?('Most used: '+top):'';}\ntext.addEventListener('input',update);\ndocument.getElementById('sampleBtn').onclick=function(){text.value='Spaced repetition is a learning technique where you review material at increasing intervals. Each successful recall stretches the next review further apart, so a few minutes a day beats weekend marathons for long-term memory.';update();};\ndocument.getElementById('copyBtn').onclick=function(){navigator.clipboard&&navigator.clipboard.writeText(text.value);};\ndocument.getElementById('clearBtn').onclick=function(){text.value='';update();};\nupdate();</script></body></html>",
  "previewHeight": 600,
  "files": [
   {
    "name": "index.html",
    "lang": "html",
    "code": "<body><main><h1>✍️ Word Counter Pro</h1><textarea id=\"text\" placeholder=\"Paste or type your text…\"></textarea><div class=\"stats\" id=\"stats\"></div><div class=\"row\"><button id=\"sampleBtn\" type=\"button\">Load sample</button><button id=\"copyBtn\" type=\"button\">Copy text</button><button id=\"clearBtn\" type=\"button\" class=\"danger\">Clear</button></div><p id=\"top\"></p></main>"
   },
   {
    "name": "style.css",
    "lang": "css",
    "code": "body{margin:0;font-family:Inter,system-ui;background:#f8fafc;color:#0f172a;padding:28px}main{max-width:820px;margin:auto}textarea{width:100%;min-height:180px;border:1.5px solid #cbd5e1;border-radius:16px;padding:16px;font-size:1rem;font-family:inherit}.stats{display:grid;grid-template-columns:repeat(auto-fit,minmax(130px,1fr));gap:11px;margin:18px 0}.stat{background:white;border:1px solid #e2e8f0;border-radius:16px;padding:16px;text-align:center}.stat b{display:block;font-size:1.5rem}.stat span{color:#64748b;font-size:.78rem;font-weight:800;letter-spacing:.06em}.row{display:flex;gap:9px;flex-wrap:wrap}button{border:0;border-radius:999px;padding:12px 18px;font-weight:900;background:#0f172a;color:white;cursor:pointer}button.danger{background:#fee2e2;color:#991b1b}#top{color:#475569;font-weight:700}"
   },
   {
    "name": "script.js",
    "lang": "js",
    "code": "var topEl=document.getElementById('top');\nfunction update(){var t=text.value,words=t.trim()?t.trim().split(/\\s+/).filter(Boolean):[];\nvar sentences=t.trim()?t.split(/[.!?]+/).map(function(s){return s.trim()}).filter(Boolean).length:0;\nvar chars=t.length,charsNS=t.replace(/\\s/g,'').length,reading=Math.max(1,Math.round(words.length/200*60));\nvar freq={};words.forEach(function(w){var k=w.toLowerCase().replace(/[^a-z0-9']/g,'');if(k)freq[k]=(freq[k]||0)+1;});\nvar top=Object.keys(freq).sort(function(a,b){return freq[b]-freq[a]}).slice(0,5).map(function(k){return k+' ('+freq[k]+')'}).join(', ');\nstats.innerHTML=[['Words',words.length],['Characters',chars],['No spaces',charsNS],['Sentences',sentences],['Reading',reading+'s']].map(function(x){return '<div class=\"stat\"><b>'+x[1]+'</b><span>'+x[0].toUpperCase()+'</span></div>'}).join('');\ntopEl.textContent=top?('Most used: '+top):'';}\ntext.addEventListener('input',update);\ndocument.getElementById('sampleBtn').onclick=function(){text.value='Spaced repetition is a learning technique where you review material at increasing intervals. Each successful recall stretches the next review further apart, so a few minutes a day beats weekend marathons for long-term memory.';update();};\ndocument.getElementById('copyBtn').onclick=function(){navigator.clipboard&&navigator.clipboard.writeText(text.value);};\ndocument.getElementById('clearBtn').onclick=function(){text.value='';update();};\nupdate();"
   }
  ],
  "howto": "Reading time assumes 200 wpm. Top-words uses a frequency map — extend with stop-word filtering.",
  "featured": false
 },
 {
  "id": "markdown-cheatsheet",
  "title": "HTML Cheat Sheet Page",
  "category": "Developer Tools",
  "desc": "A searchable reference card grid for the HTML tags beginners actually need.",
  "icon": "🧾",
  "difficulty": "Beginner",
  "tags": [
   "html",
   "cheatsheet",
   "reference",
   "tags"
  ],
  "stacks": [
   "html"
  ],
  "preview": "<!DOCTYPE html><html lang=\"en\"><head><meta charset=\"UTF-8\"><meta name=\"viewport\" content=\"width=device-width, initial-scale=1.0\"><style>body{margin:0;font-family:Inter,system-ui;background:#0f172a;color:#e2e8f0;padding:26px}main{max-width:960px;margin:auto}input{width:100%;padding:15px;border-radius:14px;border:1px solid #334155;background:#1e293b;color:white;font-size:1rem;margin-bottom:18px}.grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(230px,1fr));gap:12px}.card{background:#1e293b;border:1px solid #334155;border-radius:16px;padding:16px}.card code{color:#7dd3fc;font-weight:800}.card p{color:#94a3b8;margin:7px 0 0;line-height:1.5;font-size:.92rem}</style></head><body><main><input id=\"q\" placeholder=\"Search tags — try div, form, table…\"><div class=\"grid\" id=\"grid\"></div></main><script>var items=[['<div>','Block container for layout grouping.'],['<span>','Inline container for small text pieces.'],['<a href>','Link to pages, anchors or downloads.'],['<img>','Embeds images (always add alt text).'],['<input>','Text fields, checkboxes, dates and more.'],['<button>','Clickable button; type=submit inside forms.'],['<form>','Groups inputs for submission.'],['<table>','Rows/columns of data with tr, th, td.'],['<ul> / <li>','Unordered (bulleted) lists.'],['<ol> / <li>','Ordered (numbered) lists.'],['<header> / <footer>','Page/section intro and closing areas.'],['<nav>','Navigation links block.'],['<section>','Thematic grouping of content.'],['<h1>–<h6>','Headings, largest to smallest.'],['<label>','Caption for form controls (click focuses input).'],['<select>','Dropdown list of options.'],['<textarea>','Multi-line text input.'],['<video> / <audio>','Media players with native controls.']];\nfunction render(){var v=q.value.trim().toLowerCase();grid.innerHTML='';items.filter(function(it){return (it[0]+' '+it[1]).toLowerCase().indexOf(v)>=0}).forEach(function(it){var d=document.createElement('div');d.className='card';d.innerHTML='<code></code><p></p>';d.querySelector('code').textContent=it[0];d.querySelector('p').textContent=it[1];grid.appendChild(d);});}\nq.addEventListener('input',render);render();</script></body></html>",
  "previewHeight": 600,
  "files": [
   {
    "name": "index.html",
    "lang": "html",
    "code": "<body><main><input id=\"q\" placeholder=\"Search tags — try div, form, table…\"><div class=\"grid\" id=\"grid\"></div></main>"
   },
   {
    "name": "style.css",
    "lang": "css",
    "code": "body{margin:0;font-family:Inter,system-ui;background:#0f172a;color:#e2e8f0;padding:26px}main{max-width:960px;margin:auto}input{width:100%;padding:15px;border-radius:14px;border:1px solid #334155;background:#1e293b;color:white;font-size:1rem;margin-bottom:18px}.grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(230px,1fr));gap:12px}.card{background:#1e293b;border:1px solid #334155;border-radius:16px;padding:16px}.card code{color:#7dd3fc;font-weight:800}.card p{color:#94a3b8;margin:7px 0 0;line-height:1.5;font-size:.92rem}"
   },
   {
    "name": "script.js",
    "lang": "js",
    "code": "var items=[['<div>','Block container for layout grouping.'],['<span>','Inline container for small text pieces.'],['<a href>','Link to pages, anchors or downloads.'],['<img>','Embeds images (always add alt text).'],['<input>','Text fields, checkboxes, dates and more.'],['<button>','Clickable button; type=submit inside forms.'],['<form>','Groups inputs for submission.'],['<table>','Rows/columns of data with tr, th, td.'],['<ul> / <li>','Unordered (bulleted) lists.'],['<ol> / <li>','Ordered (numbered) lists.'],['<header> / <footer>','Page/section intro and closing areas.'],['<nav>','Navigation links block.'],['<section>','Thematic grouping of content.'],['<h1>–<h6>','Headings, largest to smallest.'],['<label>','Caption for form controls (click focuses input).'],['<select>','Dropdown list of options.'],['<textarea>','Multi-line text input.'],['<video> / <audio>','Media players with native controls.']];\nfunction render(){var v=q.value.trim().toLowerCase();grid.innerHTML='';items.filter(function(it){return (it[0]+' '+it[1]).toLowerCase().indexOf(v)>=0}).forEach(function(it){var d=document.createElement('div');d.className='card';d.innerHTML='<code></code><p></p>';d.querySelector('code').textContent=it[0];d.querySelector('p').textContent=it[1];grid.appendChild(d);});}\nq.addEventListener('input',render);render();"
   }
  ],
  "howto": "Data-array driven like the others — swap in CSS/JS terms to build sibling cheat sheets.",
  "featured": false
 },
 {
  "id": "rock-paper-scissors",
  "title": "Rock Paper Scissors",
  "category": "Games & Fun",
  "desc": "Animated hand-choice game against the computer with score tracking.",
  "icon": "✊",
  "difficulty": "Beginner",
  "tags": [
   "game",
   "rps",
   "interactive"
  ],
  "stacks": [
   "html"
  ],
  "preview": "<!DOCTYPE html><html lang=\"en\"><head><meta charset=\"UTF-8\"><meta name=\"viewport\" content=\"width=device-width, initial-scale=1.0\"><style>body{margin:0;font-family:Inter,system-ui;background:linear-gradient(135deg,#667eea,#764ba2);color:white;padding:40px 20px;text-align:center;min-height:100vh}.arena{display:flex;gap:26px;justify-content:center;align-items:center;margin:26px}.hand{font-size:5rem;transition:.2s}.hand.shake{animation:shake .45s ease}@keyframes shake{0%,100%{transform:rotate(0)}25%{transform:rotate(-14deg)}75%{transform:rotate(14deg)}}.vs{font-size:1.6rem;font-weight:900;opacity:.8}.choices{display:flex;gap:10px;justify-content:center;flex-wrap:wrap}.choices button{border:0;background:white;color:#4c1d95;border-radius:999px;padding:14px 22px;font-weight:900;cursor:pointer;font-size:1rem}.choices button:hover{transform:translateY(-3px)}.score{font-weight:800}#msg{font-size:1.2rem;font-weight:900;min-height:28px}</style></head><body><main><h1>✊ Rock · Paper · Scissors ✂️</h1><div class=\"arena\"><div class=\"side\"><div class=\"hand\" id=\"you\">✊</div><p>You</p></div><div class=\"vs\">VS</div><div class=\"side\"><div class=\"hand\" id=\"cpu\">✊</div><p>Computer</p></div></div><p id=\"msg\">Pick a move below!</p><div class=\"choices\"><button data-m=\"rock\">✊ Rock</button><button data-m=\"paper\">✋ Paper</button><button data-m=\"scissors\">✂️ Scissors</button></div><p class=\"score\">You <b id=\"ws\">0</b> · CPU <b id=\"cs\">0</b> · Draws <b id=\"ds\">0</b></p></main><script>var moves={rock:'✊',paper:'✋',scissors:'✂️'},wins={rock:'scissors',paper:'rock',scissors:'paper'},names={rock:'Rock',paper:'Paper',scissors:'Scissors'},w=0,l=0,d=0;\nfunction play(player){var keys=Object.keys(moves),cpu=keys[Math.floor(Math.random()*3)];\n document.getElementById('you').className='hand shake';document.getElementById('cpu').className='hand shake';\n setTimeout(function(){document.getElementById('you').textContent=moves[player];document.getElementById('cpu').textContent=moves[cpu];\n  var result=player===cpu?'draw':(wins[player]===cpu?'win':'lose');\n  if(result==='win'){w++;msg.textContent='🎉 You win! '+names[player]+' beats '+names[cpu]+'.';}\n  else if(result==='lose'){l++;msg.textContent='😞 CPU wins. '+names[cpu]+' beats '+names[player]+'.';}\n  else{d++;msg.textContent='🤝 Draw — both chose '+names[player]+'.';}\n  ws.textContent=w;cs.textContent=l;ds.textContent=d;\n  document.getElementById('you').classList.remove('shake');document.getElementById('cpu').classList.remove('shake');\n },480);}\ndocument.querySelectorAll('.choices button').forEach(function(b){b.onclick=function(){play(b.dataset.m)}});</script></body></html>",
  "previewHeight": 580,
  "files": [
   {
    "name": "index.html",
    "lang": "html",
    "code": "<body><main><h1>✊ Rock · Paper · Scissors ✂️</h1><div class=\"arena\"><div class=\"side\"><div class=\"hand\" id=\"you\">✊</div><p>You</p></div><div class=\"vs\">VS</div><div class=\"side\"><div class=\"hand\" id=\"cpu\">✊</div><p>Computer</p></div></div><p id=\"msg\">Pick a move below!</p><div class=\"choices\"><button data-m=\"rock\">✊ Rock</button><button data-m=\"paper\">✋ Paper</button><button data-m=\"scissors\">✂️ Scissors</button></div><p class=\"score\">You <b id=\"ws\">0</b> · CPU <b id=\"cs\">0</b> · Draws <b id=\"ds\">0</b></p></main>"
   },
   {
    "name": "style.css",
    "lang": "css",
    "code": "body{margin:0;font-family:Inter,system-ui;background:linear-gradient(135deg,#667eea,#764ba2);color:white;padding:40px 20px;text-align:center;min-height:100vh}.arena{display:flex;gap:26px;justify-content:center;align-items:center;margin:26px}.hand{font-size:5rem;transition:.2s}.hand.shake{animation:shake .45s ease}@keyframes shake{0%,100%{transform:rotate(0)}25%{transform:rotate(-14deg)}75%{transform:rotate(14deg)}}.vs{font-size:1.6rem;font-weight:900;opacity:.8}.choices{display:flex;gap:10px;justify-content:center;flex-wrap:wrap}.choices button{border:0;background:white;color:#4c1d95;border-radius:999px;padding:14px 22px;font-weight:900;cursor:pointer;font-size:1rem}.choices button:hover{transform:translateY(-3px)}.score{font-weight:800}#msg{font-size:1.2rem;font-weight:900;min-height:28px}"
   },
   {
    "name": "script.js",
    "lang": "js",
    "code": "var moves={rock:'✊',paper:'✋',scissors:'✂️'},wins={rock:'scissors',paper:'rock',scissors:'paper'},names={rock:'Rock',paper:'Paper',scissors:'Scissors'},w=0,l=0,d=0;\nfunction play(player){var keys=Object.keys(moves),cpu=keys[Math.floor(Math.random()*3)];\n document.getElementById('you').className='hand shake';document.getElementById('cpu').className='hand shake';\n setTimeout(function(){document.getElementById('you').textContent=moves[player];document.getElementById('cpu').textContent=moves[cpu];\n  var result=player===cpu?'draw':(wins[player]===cpu?'win':'lose');\n  if(result==='win'){w++;msg.textContent='🎉 You win! '+names[player]+' beats '+names[cpu]+'.';}\n  else if(result==='lose'){l++;msg.textContent='😞 CPU wins. '+names[cpu]+' beats '+names[player]+'.';}\n  else{d++;msg.textContent='🤝 Draw — both chose '+names[player]+'.';}\n  ws.textContent=w;cs.textContent=l;ds.textContent=d;\n  document.getElementById('you').classList.remove('shake');document.getElementById('cpu').classList.remove('shake');\n },480);}\ndocument.querySelectorAll('.choices button').forEach(function(b){b.onclick=function(){play(b.dataset.m)}});"
   }
  ],
  "howto": "Win table is one lookup object — extend to Rock-Paper-Scissors-Lizard-Spock with two more entries.",
  "featured": false
 },
 {
  "id": "guess-number",
  "title": "Guess the Number Game",
  "category": "Games & Fun",
  "desc": "Higher/lower guessing with attempts, hints and a win state.",
  "icon": "🎯",
  "difficulty": "Beginner",
  "tags": [
   "game",
   "guessing",
   "numbers"
  ],
  "stacks": [
   "html"
  ],
  "preview": "<!DOCTYPE html><html lang=\"en\"><head><meta charset=\"UTF-8\"><meta name=\"viewport\" content=\"width=device-width, initial-scale=1.0\"><style>body{margin:0;font-family:Inter,system-ui;background:linear-gradient(135deg,#0ea5e9,#22c55e);color:white;padding:44px 20px;text-align:center;min-height:100vh}.row{display:flex;gap:9px;justify-content:center;max-width:440px;margin:22px auto}input{flex:1;padding:14px;border:0;border-radius:999px;font-size:1.1rem;text-align:center;min-width:0}button{border:0;border-radius:999px;padding:14px 24px;font-weight:900;cursor:pointer;background:#14532d;color:white}.bar{height:12px;background:rgba(255,255,255,.35);border-radius:99px;max-width:440px;margin:16px auto;overflow:hidden}.bar i{display:block;height:100%;background:#fde047;transition:.3s}#msg{font-size:1.3rem;font-weight:900;min-height:32px}#hint{font-weight:700;opacity:.9}button.alt{background:white;color:#14532d}</style></head><body><main><h1>🎯 Guess the Number</h1><p>I picked a number between 1 and 100. You have 7 tries.</p><div class=\"row\"><input id=\"guess\" type=\"number\" min=\"1\" max=\"100\" placeholder=\"1–100\"><button id=\"go\">Guess</button></div><p id=\"msg\"></p><div class=\"bar\"><i id=\"fill\"></i></div><p id=\"hint\"></p><button id=\"again\" class=\"alt\" hidden>Play again</button></main><script>var secret,tries,over=false;\nfunction resetGame(){secret=1+Math.floor(Math.random()*100);tries=7;over=false;document.getElementById('guess').value='';msg.textContent='Make your first guess!';hint.textContent='7 tries left';fill.style.width='0%';again.hidden=true;}\ndocument.getElementById('go').onclick=function(){if(over)return;var v=Number(guess.value);if(!v||v<1||v>100){msg.textContent='Enter a number between 1 and 100.';return;}tries--;fill.style.width=((7-tries)/7*100)+'%';\nif(v===secret){over=true;msg.textContent='🎉 Correct! It was '+secret+'.';hint.textContent='You won with '+tries+' try(ies) to spare.';again.hidden=false;}\nelse if(tries<=0){over=true;msg.textContent='😞 Out of tries — it was '+secret+'.';again.hidden=false;}\nelse{msg.textContent=v<secret?'📈 Too low — aim higher!':'📉 Too high — aim lower!';hint.textContent=tries+' tries left';}};\ndocument.getElementById('again').onclick=resetGame;resetGame();</script></body></html>",
  "previewHeight": 560,
  "files": [
   {
    "name": "index.html",
    "lang": "html",
    "code": "<body><main><h1>🎯 Guess the Number</h1><p>I picked a number between 1 and 100. You have 7 tries.</p><div class=\"row\"><input id=\"guess\" type=\"number\" min=\"1\" max=\"100\" placeholder=\"1–100\"><button id=\"go\">Guess</button></div><p id=\"msg\"></p><div class=\"bar\"><i id=\"fill\"></i></div><p id=\"hint\"></p><button id=\"again\" class=\"alt\" hidden>Play again</button></main>"
   },
   {
    "name": "style.css",
    "lang": "css",
    "code": "body{margin:0;font-family:Inter,system-ui;background:linear-gradient(135deg,#0ea5e9,#22c55e);color:white;padding:44px 20px;text-align:center;min-height:100vh}.row{display:flex;gap:9px;justify-content:center;max-width:440px;margin:22px auto}input{flex:1;padding:14px;border:0;border-radius:999px;font-size:1.1rem;text-align:center;min-width:0}button{border:0;border-radius:999px;padding:14px 24px;font-weight:900;cursor:pointer;background:#14532d;color:white}.bar{height:12px;background:rgba(255,255,255,.35);border-radius:99px;max-width:440px;margin:16px auto;overflow:hidden}.bar i{display:block;height:100%;background:#fde047;transition:.3s}#msg{font-size:1.3rem;font-weight:900;min-height:32px}#hint{font-weight:700;opacity:.9}button.alt{background:white;color:#14532d}"
   },
   {
    "name": "script.js",
    "lang": "js",
    "code": "var secret,tries,over=false;\nfunction resetGame(){secret=1+Math.floor(Math.random()*100);tries=7;over=false;document.getElementById('guess').value='';msg.textContent='Make your first guess!';hint.textContent='7 tries left';fill.style.width='0%';again.hidden=true;}\ndocument.getElementById('go').onclick=function(){if(over)return;var v=Number(guess.value);if(!v||v<1||v>100){msg.textContent='Enter a number between 1 and 100.';return;}tries--;fill.style.width=((7-tries)/7*100)+'%';\nif(v===secret){over=true;msg.textContent='🎉 Correct! It was '+secret+'.';hint.textContent='You won with '+tries+' try(ies) to spare.';again.hidden=false;}\nelse if(tries<=0){over=true;msg.textContent='😞 Out of tries — it was '+secret+'.';again.hidden=false;}\nelse{msg.textContent=v<secret?'📈 Too low — aim higher!':'📉 Too high — aim lower!';hint.textContent=tries+' tries left';}};\ndocument.getElementById('again').onclick=resetGame;resetGame();"
   }
  ],
  "howto": "Difficulty = range + tries. Add easy/medium/hard buttons that reset with different ranges.",
  "featured": false
 },
 {
  "id": "calculator-app",
  "title": "Calculator App",
  "category": "Finance & Math Tools",
  "desc": "A clean working calculator with keyboard support — the classic first JS project, done right.",
  "icon": "🧮",
  "difficulty": "Beginner",
  "tags": [
   "calculator",
   "math",
   "keyboard"
  ],
  "stacks": [
   "html"
  ],
  "preview": "<!DOCTYPE html><html lang=\"en\"><head><meta charset=\"UTF-8\"><meta name=\"viewport\" content=\"width=device-width, initial-scale=1.0\"><style>body{margin:0;min-height:100vh;display:grid;place-items:center;background:linear-gradient(135deg,#1e293b,#0f172a);font-family:Inter,system-ui;padding:22px}.calc{background:#111827;border:1px solid #334155;border-radius:26px;padding:22px;width:min(360px,100%);box-shadow:0 28px 70px rgba(0,0,0,.5)}.display{background:#020617;color:#4ade80;text-align:right;font-family:Consolas,monospace;font-size:2rem;padding:20px 16px;border-radius:16px;min-height:74px;overflow:hidden}.keys{display:grid;grid-template-columns:repeat(4,1fr);gap:10px;margin-top:16px}.keys button{height:58px;border-radius:16px;border:0;font-size:1.15rem;font-weight:900;background:#1f2937;color:white;cursor:pointer}.keys button.op{background:#374151;color:#fbbf24}.keys button.eq{background:#f59e0b;color:#111827}.keys button:active{transform:scale(.96)}</style></head><body><main><div class=\"calc\"><div class=\"display\" id=\"display\">0</div><div class=\"keys\" id=\"keys\"></div></div></main><script>var expr='';\nvar keys=['C','⌫','(',')','7','8','9','÷','4','5','6','×','1','2','3','−','0','.','=','+'];\nkeys.forEach(function(k){var b=document.createElement('button');b.textContent=k;if('÷×−+='.indexOf(k)>=0)b.className=k==='='?'eq':'op';b.onclick=function(){press(k)};document.getElementById('keys').appendChild(b);});\nfunction press(k){if(k==='C'){expr='';}\n else if(k==='⌫'){expr=expr.slice(0,-1);}\n else if(k==='='){try{var js=expr.replace(/÷/g,'/').replace(/×/g,'*').replace(/−/g,'-');var v=Function('return ('+js+')')();expr=String(Math.round(v*1e10)/1e10);}catch(e){expr='Error';}}\n else expr+=k;\n display.textContent=expr||'0';}\ndocument.addEventListener('keydown',function(e){if(/^[0-9.+\\-*\\/()]$/.test(e.key))press(e.key==='*'?'×':e.key==='/'?'÷':e.key==='-'?'−':e.key);else if(e.key==='Enter'||e.key==='=')press('=');else if(e.key==='Backspace')press('⌫');else if(e.key.toLowerCase()==='c')press('C');});</script></body></html>",
  "previewHeight": 620,
  "files": [
   {
    "name": "index.html",
    "lang": "html",
    "code": "<body><main><div class=\"calc\"><div class=\"display\" id=\"display\">0</div><div class=\"keys\" id=\"keys\"></div></div></main>"
   },
   {
    "name": "style.css",
    "lang": "css",
    "code": "body{margin:0;min-height:100vh;display:grid;place-items:center;background:linear-gradient(135deg,#1e293b,#0f172a);font-family:Inter,system-ui;padding:22px}.calc{background:#111827;border:1px solid #334155;border-radius:26px;padding:22px;width:min(360px,100%);box-shadow:0 28px 70px rgba(0,0,0,.5)}.display{background:#020617;color:#4ade80;text-align:right;font-family:Consolas,monospace;font-size:2rem;padding:20px 16px;border-radius:16px;min-height:74px;overflow:hidden}.keys{display:grid;grid-template-columns:repeat(4,1fr);gap:10px;margin-top:16px}.keys button{height:58px;border-radius:16px;border:0;font-size:1.15rem;font-weight:900;background:#1f2937;color:white;cursor:pointer}.keys button.op{background:#374151;color:#fbbf24}.keys button.eq{background:#f59e0b;color:#111827}.keys button:active{transform:scale(.96)}"
   },
   {
    "name": "script.js",
    "lang": "js",
    "code": "var expr='';\nvar keys=['C','⌫','(',')','7','8','9','÷','4','5','6','×','1','2','3','−','0','.','=','+'];\nkeys.forEach(function(k){var b=document.createElement('button');b.textContent=k;if('÷×−+='.indexOf(k)>=0)b.className=k==='='?'eq':'op';b.onclick=function(){press(k)};document.getElementById('keys').appendChild(b);});\nfunction press(k){if(k==='C'){expr='';}\n else if(k==='⌫'){expr=expr.slice(0,-1);}\n else if(k==='='){try{var js=expr.replace(/÷/g,'/').replace(/×/g,'*').replace(/−/g,'-');var v=Function('return ('+js+')')();expr=String(Math.round(v*1e10)/1e10);}catch(e){expr='Error';}}\n else expr+=k;\n display.textContent=expr||'0';}\ndocument.addEventListener('keydown',function(e){if(/^[0-9.+\\-*\\/()]$/.test(e.key))press(e.key==='*'?'×':e.key==='/'?'÷':e.key==='-'?'−':e.key);else if(e.key==='Enter'||e.key==='=')press('=');else if(e.key==='Backspace')press('⌫');else if(e.key.toLowerCase()==='c')press('C');});"
   }
  ],
  "howto": "Buttons avoid eval (Function on sanitized button input). For free-form input, use the Scientific Calculator parser snippet.",
  "featured": false
 },
 {
  "id": "clock-widgets",
  "title": "Analog + Digital Clock",
  "category": "Developer Tools",
  "desc": "Live analog clock with smooth sweep hand beside a digital readout and date.",
  "icon": "🕐",
  "difficulty": "Beginner",
  "tags": [
   "clock",
   "time",
   "analog",
   "date"
  ],
  "stacks": [
   "html"
  ],
  "preview": "<!DOCTYPE html><html lang=\"en\"><head><meta charset=\"UTF-8\"><meta name=\"viewport\" content=\"width=device-width, initial-scale=1.0\"><style>body{margin:0;min-height:100vh;display:grid;place-items:center;background:radial-gradient(600px 400px at 50% 0%,#312e81,transparent 65%),#0b0812;font-family:Inter,system-ui;color:white;padding:24px}main{display:flex;gap:44px;align-items:center;flex-wrap:wrap;justify-content:center}.analog{width:260px;height:260px;border-radius:50%;background:radial-gradient(circle,#1e1b3a,#14102a);border:6px solid #3b2a63;position:relative;box-shadow:0 26px 70px rgba(0,0,0,.5)}.analog:before{content:\"12\";position:absolute;top:12px;left:50%;transform:translateX(-50%);font-weight:900;color:#c4b5fd}.analog:after{content:\"6\";position:absolute;bottom:12px;left:50%;transform:translateX(-50%);font-weight:900;color:#c4b5fd}.hand{position:absolute;left:50%;bottom:50%;transform-origin:50% 100%;border-radius:99px}.hour{width:7px;height:62px;margin-left:-3.5px;background:#f5f5f4}.min{width:5px;height:92px;margin-left:-2.5px;background:#a5b4fc}.sec{width:3px;height:104px;margin-left:-1.5px;background:#fb7185}.pin{position:absolute;left:50%;top:50%;width:16px;height:16px;margin:-8px;border-radius:50%;background:#f59e0b;border:3px solid #0b0812}.digital{text-align:center}#time{font-size:3.2rem;font-weight:900;font-family:Consolas,monospace}#date{color:#a79fc0;font-weight:700;margin-top:6px}</style></head><body><main><div class=\"analog\" id=\"face\"><i class=\"hand hour\" id=\"hh\"></i><i class=\"hand min\" id=\"mm\"></i><i class=\"hand sec\" id=\"ss\"></i><i class=\"pin\"></i></div><div class=\"digital\"><div id=\"time\"></div><div id=\"date\"></div></div></main><script>function tick(){var n=new Date(),s=n.getSeconds()+n.getMilliseconds()/1000,m=n.getMinutes()+s/60,h=(n.getHours()%12)+m/60;\nss.style.transform='rotate('+(s*6)+'deg)';mm.style.transform='rotate('+(m*6)+'deg)';hh.style.transform='rotate('+(h*30)+'deg)';\ntime.textContent=n.toLocaleTimeString('en-IN');date.textContent=n.toLocaleDateString('en-IN',{weekday:'long',day:'numeric',month:'long',year:'numeric'});}\nsetInterval(tick,31);tick();</script></body></html>",
  "previewHeight": 560,
  "files": [
   {
    "name": "index.html",
    "lang": "html",
    "code": "<body><main><div class=\"analog\" id=\"face\"><i class=\"hand hour\" id=\"hh\"></i><i class=\"hand min\" id=\"mm\"></i><i class=\"hand sec\" id=\"ss\"></i><i class=\"pin\"></i></div><div class=\"digital\"><div id=\"time\"></div><div id=\"date\"></div></div></main>"
   },
   {
    "name": "style.css",
    "lang": "css",
    "code": "body{margin:0;min-height:100vh;display:grid;place-items:center;background:radial-gradient(600px 400px at 50% 0%,#312e81,transparent 65%),#0b0812;font-family:Inter,system-ui;color:white;padding:24px}main{display:flex;gap:44px;align-items:center;flex-wrap:wrap;justify-content:center}.analog{width:260px;height:260px;border-radius:50%;background:radial-gradient(circle,#1e1b3a,#14102a);border:6px solid #3b2a63;position:relative;box-shadow:0 26px 70px rgba(0,0,0,.5)}.analog:before{content:\"12\";position:absolute;top:12px;left:50%;transform:translateX(-50%);font-weight:900;color:#c4b5fd}.analog:after{content:\"6\";position:absolute;bottom:12px;left:50%;transform:translateX(-50%);font-weight:900;color:#c4b5fd}.hand{position:absolute;left:50%;bottom:50%;transform-origin:50% 100%;border-radius:99px}.hour{width:7px;height:62px;margin-left:-3.5px;background:#f5f5f4}.min{width:5px;height:92px;margin-left:-2.5px;background:#a5b4fc}.sec{width:3px;height:104px;margin-left:-1.5px;background:#fb7185}.pin{position:absolute;left:50%;top:50%;width:16px;height:16px;margin:-8px;border-radius:50%;background:#f59e0b;border:3px solid #0b0812}.digital{text-align:center}#time{font-size:3.2rem;font-weight:900;font-family:Consolas,monospace}#date{color:#a79fc0;font-weight:700;margin-top:6px}"
   },
   {
    "name": "script.js",
    "lang": "js",
    "code": "function tick(){var n=new Date(),s=n.getSeconds()+n.getMilliseconds()/1000,m=n.getMinutes()+s/60,h=(n.getHours()%12)+m/60;\nss.style.transform='rotate('+(s*6)+'deg)';mm.style.transform='rotate('+(m*6)+'deg)';hh.style.transform='rotate('+(h*30)+'deg)';\ntime.textContent=n.toLocaleTimeString('en-IN');date.textContent=n.toLocaleDateString('en-IN',{weekday:'long',day:'numeric',month:'long',year:'numeric'});}\nsetInterval(tick,31);tick();"
   }
  ],
  "howto": "Hands rotate from bottom-center origin — the smooth second hand uses milliseconds.",
  "featured": false
 },
 {
  "id": "markdown-editor",
  "title": "Markdown Editor (Live)",
  "category": "Developer Tools",
  "desc": "Split-view editor: write Markdown left, see rendered HTML right, copy the HTML.",
  "icon": "📝",
  "difficulty": "Intermediate",
  "tags": [
   "markdown",
   "editor",
   "html",
   "preview"
  ],
  "stacks": [
   "html"
  ],
  "preview": "<!DOCTYPE html><html lang=\"en\"><head><meta charset=\"UTF-8\"><meta name=\"viewport\" content=\"width=device-width, initial-scale=1.0\"><style>body{margin:0;font-family:Inter,system-ui;background:#f8fafc;color:#0f172a;padding:24px}header{max-width:1020px;margin:auto;display:flex;justify-content:space-between;align-items:center}header button{border:0;background:#2563eb;color:white;border-radius:999px;padding:12px 20px;font-weight:900;cursor:pointer}main{max-width:1020px;margin:18px auto;display:grid;grid-template-columns:1fr 1fr;gap:16px}@media(max-width:760px){main{grid-template-columns:1fr}}textarea{min-height:460px;border:1px solid #cbd5e1;border-radius:18px;padding:18px;font-family:Consolas,monospace;background:white}.preview{background:white;border:1px solid #e2e8f0;border-radius:18px;padding:22px;line-height:1.65;min-height:460px}.preview h1,.preview h2{margin-top:0}.preview code{background:#f1f5f9;padding:2px 6px;border-radius:6px}.preview pre{background:#0f172a;color:#e2e8f0;padding:15px;border-radius:13px;overflow:auto}.preview blockquote{border-left:4px solid #2563eb;margin-left:0;padding-left:14px;color:#475569}</style></head><body><header><h1>📝 Markdown Editor</h1><button id=\"copy\">Copy HTML</button></header><main><textarea id=\"src\"></textarea><div class=\"preview\" id=\"out\"></div></main><script>src.value='# My Notes\\n\\nWrite **Markdown** on the left.\\n\\n- Lists work\\n- `code` too\\n\\n> Quotes look nice\\n\\n```\\nconsole.log(\"hello\");\\n```';\nfunction esc(s){return s.replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;');}\nfunction inline(s){return s.replace(/\\*\\*([^*]+)\\*\\*/g,'<strong>$1</strong>').replace(/\\*([^*]+)\\*/g,'<em>$1</em>').replace(/`([^`]+)`/g,'<code>$1</code>').replace(/\\[([^\\]]+)\\]\\(([^)]+)\\)/g,'<a href=\"$2\">$1</a>');}\nfunction render(){var lines=src.value.split('\\n'),html='',inCode=false,codeBuf=[],inList=false,inNum=false;\nfunction closeLists(){if(inList){html+='</ul>';inList=false;}if(inNum){html+='</ol>';inNum=false;}}\nlines.forEach(function(raw){var line=esc(raw);\n if(line.trim().indexOf('```')===0){if(inCode){html+='<pre>'+codeBuf.join('\\n')+'</pre>';codeBuf=[];inCode=false;}else{closeLists();inCode=true;}return;}\n if(inCode){codeBuf.push(line);return;}\n if(/^### /.test(line)){closeLists();html+='<h3>'+inline(line.slice(4))+'</h3>';}\n else if(/^## /.test(line)){closeLists();html+='<h2>'+inline(line.slice(3))+'</h2>';}\n else if(/^# /.test(line)){closeLists();html+='<h1>'+inline(line.slice(2))+'</h1>';}\n else if(/^> /.test(line)){closeLists();html+='<blockquote>'+inline(line.slice(2))+'</blockquote>';}\n else if(/^- /.test(line)){if(!inList){closeLists();html+='<ul>';inList=true;}html+='<li>'+inline(line.slice(2))+'</li>';}\n else if(/^\\d+\\. /.test(line)){if(!inNum){closeLists();html+='<ol>';inNum=true;}html+='<li>'+inline(line.replace(/^\\d+\\. /,''))+'</li>';}\n else if(line.trim()===''){closeLists();}\n else{closeLists();html+='<p>'+inline(line)+'</p>';}\n});\ncloseLists();out.innerHTML=html;}\nsrc.addEventListener('input',render);render();\ndocument.getElementById('copy').onclick=function(){navigator.clipboard&&navigator.clipboard.writeText(out.innerHTML);};</script></body></html>",
  "previewHeight": 620,
  "files": [
   {
    "name": "index.html",
    "lang": "html",
    "code": "<body><header><h1>📝 Markdown Editor</h1><button id=\"copy\">Copy HTML</button></header><main><textarea id=\"src\"></textarea><div class=\"preview\" id=\"out\"></div></main>"
   },
   {
    "name": "style.css",
    "lang": "css",
    "code": "body{margin:0;font-family:Inter,system-ui;background:#f8fafc;color:#0f172a;padding:24px}header{max-width:1020px;margin:auto;display:flex;justify-content:space-between;align-items:center}header button{border:0;background:#2563eb;color:white;border-radius:999px;padding:12px 20px;font-weight:900;cursor:pointer}main{max-width:1020px;margin:18px auto;display:grid;grid-template-columns:1fr 1fr;gap:16px}@media(max-width:760px){main{grid-template-columns:1fr}}textarea{min-height:460px;border:1px solid #cbd5e1;border-radius:18px;padding:18px;font-family:Consolas,monospace;background:white}.preview{background:white;border:1px solid #e2e8f0;border-radius:18px;padding:22px;line-height:1.65;min-height:460px}.preview h1,.preview h2{margin-top:0}.preview code{background:#f1f5f9;padding:2px 6px;border-radius:6px}.preview pre{background:#0f172a;color:#e2e8f0;padding:15px;border-radius:13px;overflow:auto}.preview blockquote{border-left:4px solid #2563eb;margin-left:0;padding-left:14px;color:#475569}"
   },
   {
    "name": "script.js",
    "lang": "js",
    "code": "src.value='# My Notes\\n\\nWrite **Markdown** on the left.\\n\\n- Lists work\\n- `code` too\\n\\n> Quotes look nice\\n\\n```\\nconsole.log(\"hello\");\\n```';\nfunction esc(s){return s.replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;');}\nfunction inline(s){return s.replace(/\\*\\*([^*]+)\\*\\*/g,'<strong>$1</strong>').replace(/\\*([^*]+)\\*/g,'<em>$1</em>').replace(/`([^`]+)`/g,'<code>$1</code>').replace(/\\[([^\\]]+)\\]\\(([^)]+)\\)/g,'<a href=\"$2\">$1</a>');}\nfunction render(){var lines=src.value.split('\\n'),html='',inCode=false,codeBuf=[],inList=false,inNum=false;\nfunction closeLists(){if(inList){html+='</ul>';inList=false;}if(inNum){html+='</ol>';inNum=false;}}\nlines.forEach(function(raw){var line=esc(raw);\n if(line.trim().indexOf('```')===0){if(inCode){html+='<pre>'+codeBuf.join('\\n')+'</pre>';codeBuf=[];inCode=false;}else{closeLists();inCode=true;}return;}\n if(inCode){codeBuf.push(line);return;}\n if(/^### /.test(line)){closeLists();html+='<h3>'+inline(line.slice(4))+'</h3>';}\n else if(/^## /.test(line)){closeLists();html+='<h2>'+inline(line.slice(3))+'</h2>';}\n else if(/^# /.test(line)){closeLists();html+='<h1>'+inline(line.slice(2))+'</h1>';}\n else if(/^> /.test(line)){closeLists();html+='<blockquote>'+inline(line.slice(2))+'</blockquote>';}\n else if(/^- /.test(line)){if(!inList){closeLists();html+='<ul>';inList=true;}html+='<li>'+inline(line.slice(2))+'</li>';}\n else if(/^\\d+\\. /.test(line)){if(!inNum){closeLists();html+='<ol>';inNum=true;}html+='<li>'+inline(line.replace(/^\\d+\\. /,''))+'</li>';}\n else if(line.trim()===''){closeLists();}\n else{closeLists();html+='<p>'+inline(line)+'</p>';}\n});\ncloseLists();out.innerHTML=html;}\nsrc.addEventListener('input',render);render();\ndocument.getElementById('copy').onclick=function(){navigator.clipboard&&navigator.clipboard.writeText(out.innerHTML);};"
   }
  ],
  "howto": "Escapes HTML first, then applies emphasis — safe demo renderer. Use marked + DOMPurify for production.",
  "featured": false
 },
 {
  "id": "kanban-board",
  "title": "Kanban Board (Drag & Drop)",
  "category": "Full Mini Apps",
  "desc": "Three-column board with native drag-and-drop and localStorage persistence.",
  "icon": "📌",
  "difficulty": "Intermediate",
  "tags": [
   "kanban",
   "drag-drop",
   "todo",
   "board"
  ],
  "stacks": [
   "html"
  ],
  "preview": "<!DOCTYPE html><html lang=\"en\"><head><meta charset=\"UTF-8\"><meta name=\"viewport\" content=\"width=device-width, initial-scale=1.0\"><style>body{margin:0;font-family:Inter,system-ui;background:#f1f5f9;color:#0f172a;padding:26px}main{max-width:1060px;margin:auto}h1{margin-top:0}#form{display:flex;gap:9px;flex-wrap:wrap;margin-bottom:18px}#form input{flex:1;min-width:200px;padding:13px;border:1.5px solid #cbd5e1;border-radius:12px}#form select{padding:13px;border:1.5px solid #cbd5e1;border-radius:12px;background:white}#form button{border:0;border-radius:12px;background:#0f172a;color:white;font-weight:900;padding:0 22px;cursor:pointer}.board{display:grid;grid-template-columns:repeat(3,1fr);gap:14px}@media(max-width:760px){.board{grid-template-columns:1fr}}.col{background:#e2e8f0;border-radius:18px;padding:14px;min-height:320px}.col h3{margin:2px 0 12px}.task{background:white;border:1px solid #cbd5e1;border-radius:14px;padding:14px;margin-bottom:10px;cursor:grab;box-shadow:0 8px 20px rgba(15,23,42,.06)}.task:active{cursor:grabbing}.col.over{outline:3px dashed #2563eb;outline-offset:-6px}</style></head><body><main><h1>📌 Project Board</h1><form id=\"form\"><input id=\"title\" placeholder=\"New task title…\"><select id=\"colSel\"><option value=\"todo\">To do</option><option value=\"doing\">Doing</option><option value=\"done\">Done</option></select><button>Add task</button></form><div class=\"board\" id=\"board\"></div></main><script>var cols=[['todo','📋 To do'],['doing','🏃 Doing'],['done','✅ Done']];\nvar tasks=JSON.parse(localStorage.getItem('kanbanDemo')||'null')||[{t:'Design homepage hero',c:'todo'},{t:'Wire login API',c:'doing'},{t:'Write README',c:'done'}];\nfunction save(){localStorage.setItem('kanbanDemo',JSON.stringify(tasks))}\nfunction render(){board.innerHTML='';cols.forEach(function(c){var col=document.createElement('div');col.className='col';col.dataset.col=c[0];col.innerHTML='<h3>'+c[1]+'</h3>';\n col.addEventListener('dragover',function(e){e.preventDefault();col.classList.add('over')});\n col.addEventListener('dragleave',function(){col.classList.remove('over')});\n col.addEventListener('drop',function(e){e.preventDefault();col.classList.remove('over');var idx=Number(e.dataTransfer.getData('text/plain'));tasks[idx].c=c[0];save();render();});\n tasks.forEach(function(task,i){if(task.c!==c[0])return;var d=document.createElement('div');d.className='task';d.draggable=true;d.textContent=task.t;d.addEventListener('dragstart',function(e){e.dataTransfer.setData('text/plain',i)});col.appendChild(d);});\n board.appendChild(col);});}\ndocument.getElementById('form').onsubmit=function(e){e.preventDefault();var v=title.value.trim();if(!v)return;tasks.push({t:v,c:colSel.value});title.value='';save();render();};\nrender();</script></body></html>",
  "previewHeight": 640,
  "files": [
   {
    "name": "index.html",
    "lang": "html",
    "code": "<body><main><h1>📌 Project Board</h1><form id=\"form\"><input id=\"title\" placeholder=\"New task title…\"><select id=\"colSel\"><option value=\"todo\">To do</option><option value=\"doing\">Doing</option><option value=\"done\">Done</option></select><button>Add task</button></form><div class=\"board\" id=\"board\"></div></main>"
   },
   {
    "name": "style.css",
    "lang": "css",
    "code": "body{margin:0;font-family:Inter,system-ui;background:#f1f5f9;color:#0f172a;padding:26px}main{max-width:1060px;margin:auto}h1{margin-top:0}#form{display:flex;gap:9px;flex-wrap:wrap;margin-bottom:18px}#form input{flex:1;min-width:200px;padding:13px;border:1.5px solid #cbd5e1;border-radius:12px}#form select{padding:13px;border:1.5px solid #cbd5e1;border-radius:12px;background:white}#form button{border:0;border-radius:12px;background:#0f172a;color:white;font-weight:900;padding:0 22px;cursor:pointer}.board{display:grid;grid-template-columns:repeat(3,1fr);gap:14px}@media(max-width:760px){.board{grid-template-columns:1fr}}.col{background:#e2e8f0;border-radius:18px;padding:14px;min-height:320px}.col h3{margin:2px 0 12px}.task{background:white;border:1px solid #cbd5e1;border-radius:14px;padding:14px;margin-bottom:10px;cursor:grab;box-shadow:0 8px 20px rgba(15,23,42,.06)}.task:active{cursor:grabbing}.col.over{outline:3px dashed #2563eb;outline-offset:-6px}"
   },
   {
    "name": "script.js",
    "lang": "js",
    "code": "var cols=[['todo','📋 To do'],['doing','🏃 Doing'],['done','✅ Done']];\nvar tasks=JSON.parse(localStorage.getItem('kanbanDemo')||'null')||[{t:'Design homepage hero',c:'todo'},{t:'Wire login API',c:'doing'},{t:'Write README',c:'done'}];\nfunction save(){localStorage.setItem('kanbanDemo',JSON.stringify(tasks))}\nfunction render(){board.innerHTML='';cols.forEach(function(c){var col=document.createElement('div');col.className='col';col.dataset.col=c[0];col.innerHTML='<h3>'+c[1]+'</h3>';\n col.addEventListener('dragover',function(e){e.preventDefault();col.classList.add('over')});\n col.addEventListener('dragleave',function(){col.classList.remove('over')});\n col.addEventListener('drop',function(e){e.preventDefault();col.classList.remove('over');var idx=Number(e.dataTransfer.getData('text/plain'));tasks[idx].c=c[0];save();render();});\n tasks.forEach(function(task,i){if(task.c!==c[0])return;var d=document.createElement('div');d.className='task';d.draggable=true;d.textContent=task.t;d.addEventListener('dragstart',function(e){e.dataTransfer.setData('text/plain',i)});col.appendChild(d);});\n board.appendChild(col);});}\ndocument.getElementById('form').onsubmit=function(e){e.preventDefault();var v=title.value.trim();if(!v)return;tasks.push({t:v,c:colSel.value});title.value='';save();render();};\nrender();"
   }
  ],
  "howto": "HTML5 drag-and-drop with dataTransfer index. For touch, add tap-to-move buttons per card.",
  "featured": true
 },
 {
  "id": "music-player-ui",
  "title": "Music Player UI",
  "category": "UI Components",
  "desc": "Beautiful player shell: play/pause, progress bar, next/prev, volume and spinning disc.",
  "icon": "🎵",
  "difficulty": "Intermediate",
  "tags": [
   "music",
   "player",
   "audio",
   "ui"
  ],
  "stacks": [
   "html"
  ],
  "preview": "<!DOCTYPE html><html lang=\"en\"><head><meta charset=\"UTF-8\"><meta name=\"viewport\" content=\"width=device-width, initial-scale=1.0\"><style>body{margin:0;min-height:100vh;display:grid;place-items:center;background:linear-gradient(150deg,#111827,#0f172a);font-family:Inter,system-ui;color:white;padding:22px;text-align:center}.disc{width:190px;height:190px;margin:0 auto 22px;border-radius:50%;display:grid;place-items:center;font-size:4.6rem;background:radial-gradient(circle,#1f2937 58%,#374151 59%,#111827 72%);border:5px solid #374151;box-shadow:0 26px 60px rgba(0,0,0,.5)}.disc.spinning{animation:spin 6s linear infinite}@keyframes spin{to{transform:rotate(360deg)}}h1{margin:0}p{color:#94a3b8}.bar{height:8px;background:#374151;border-radius:99px;max-width:380px;margin:24px auto 8px;overflow:hidden;cursor:pointer}.bar i{display:block;height:100%;width:20%;background:linear-gradient(90deg,#f59e0b,#ec4899)}.times{display:flex;justify-content:space-between;max-width:380px;margin:0 auto;color:#94a3b8;font-size:.85rem}.controls{display:flex;gap:16px;justify-content:center;align-items:center;margin:20px}.controls button{border:0;background:none;color:white;font-size:1.5rem;cursor:pointer}.controls .play{width:64px;height:64px;border-radius:50%;background:linear-gradient(135deg,#f59e0b,#ec4899);font-size:1.4rem;box-shadow:0 14px 34px rgba(236,72,153,.4)}input[type=range]{width:min(260px,80%);accent-color:#ec4899}</style></head><body><main><div class=\"disc\" id=\"disc\">🎧</div><h1 id=\"title\">Midnight Drive</h1><p id=\"artist\">VibeLab Ensemble</p><div class=\"bar\" id=\"bar\"><i id=\"fill\"></i></div><div class=\"times\"><span id=\"cur\">0:42</span><span>3:24</span></div><div class=\"controls\"><button id=\"prev\">⏮</button><button id=\"playBtn\" class=\"play\">▶</button><button id=\"nextBtn\">⏭</button></div><input type=\"range\" id=\"vol\" min=\"0\" max=\"100\" value=\"70\" aria-label=\"Volume\"></main><script>var tracks=[['Midnight Drive','VibeLab Ensemble','🎧'],['Golden Hour','Sunset Loops','🌅'],['Lo-Fi Rain','Study Beats','🌧️']];\nvar ti=0,playing=false,pos=42;\nfunction show(){title.textContent=tracks[ti][0];artist.textContent=tracks[ti][1];disc.textContent=tracks[ti][2];}\nfunction fmt(s){return Math.floor(s/60)+':'+String(s%60).padStart(2,'0')}\nsetInterval(function(){if(!playing)return;pos++;if(pos>=204)pos=0;fill.style.width=(pos/204*100)+'%';cur.textContent=fmt(pos);},1000);\nplayBtn.onclick=function(){playing=!playing;playBtn.textContent=playing?'❚❚':'▶';disc.classList.toggle('spinning',playing);};\ndocument.getElementById('nextBtn').onclick=function(){ti=(ti+1)%tracks.length;show();pos=0;};\ndocument.getElementById('prevBtn').onclick=function(){ti=(ti-1+tracks.length)%tracks.length;show();pos=0;};\nbar.onclick=function(e){var r=bar.getBoundingClientRect();pos=Math.round((e.clientX-r.left)/r.width*204);fill.style.width=(pos/204*100)+'%';cur.textContent=fmt(pos);};\nshow();</script></body></html>",
  "previewHeight": 620,
  "files": [
   {
    "name": "index.html",
    "lang": "html",
    "code": "<body><main><div class=\"disc\" id=\"disc\">🎧</div><h1 id=\"title\">Midnight Drive</h1><p id=\"artist\">VibeLab Ensemble</p><div class=\"bar\" id=\"bar\"><i id=\"fill\"></i></div><div class=\"times\"><span id=\"cur\">0:42</span><span>3:24</span></div><div class=\"controls\"><button id=\"prev\">⏮</button><button id=\"playBtn\" class=\"play\">▶</button><button id=\"nextBtn\">⏭</button></div><input type=\"range\" id=\"vol\" min=\"0\" max=\"100\" value=\"70\" aria-label=\"Volume\"></main>"
   },
   {
    "name": "style.css",
    "lang": "css",
    "code": "body{margin:0;min-height:100vh;display:grid;place-items:center;background:linear-gradient(150deg,#111827,#0f172a);font-family:Inter,system-ui;color:white;padding:22px;text-align:center}.disc{width:190px;height:190px;margin:0 auto 22px;border-radius:50%;display:grid;place-items:center;font-size:4.6rem;background:radial-gradient(circle,#1f2937 58%,#374151 59%,#111827 72%);border:5px solid #374151;box-shadow:0 26px 60px rgba(0,0,0,.5)}.disc.spinning{animation:spin 6s linear infinite}@keyframes spin{to{transform:rotate(360deg)}}h1{margin:0}p{color:#94a3b8}.bar{height:8px;background:#374151;border-radius:99px;max-width:380px;margin:24px auto 8px;overflow:hidden;cursor:pointer}.bar i{display:block;height:100%;width:20%;background:linear-gradient(90deg,#f59e0b,#ec4899)}.times{display:flex;justify-content:space-between;max-width:380px;margin:0 auto;color:#94a3b8;font-size:.85rem}.controls{display:flex;gap:16px;justify-content:center;align-items:center;margin:20px}.controls button{border:0;background:none;color:white;font-size:1.5rem;cursor:pointer}.controls .play{width:64px;height:64px;border-radius:50%;background:linear-gradient(135deg,#f59e0b,#ec4899);font-size:1.4rem;box-shadow:0 14px 34px rgba(236,72,153,.4)}input[type=range]{width:min(260px,80%);accent-color:#ec4899}"
   },
   {
    "name": "script.js",
    "lang": "js",
    "code": "var tracks=[['Midnight Drive','VibeLab Ensemble','🎧'],['Golden Hour','Sunset Loops','🌅'],['Lo-Fi Rain','Study Beats','🌧️']];\nvar ti=0,playing=false,pos=42;\nfunction show(){title.textContent=tracks[ti][0];artist.textContent=tracks[ti][1];disc.textContent=tracks[ti][2];}\nfunction fmt(s){return Math.floor(s/60)+':'+String(s%60).padStart(2,'0')}\nsetInterval(function(){if(!playing)return;pos++;if(pos>=204)pos=0;fill.style.width=(pos/204*100)+'%';cur.textContent=fmt(pos);},1000);\nplayBtn.onclick=function(){playing=!playing;playBtn.textContent=playing?'❚❚':'▶';disc.classList.toggle('spinning',playing);};\ndocument.getElementById('nextBtn').onclick=function(){ti=(ti+1)%tracks.length;show();pos=0;};\ndocument.getElementById('prevBtn').onclick=function(){ti=(ti-1+tracks.length)%tracks.length;show();pos=0;};\nbar.onclick=function(e){var r=bar.getBoundingClientRect();pos=Math.round((e.clientX-r.left)/r.width*204);fill.style.width=(pos/204*100)+'%';cur.textContent=fmt(pos);};\nshow();"
   }
  ],
  "howto": "UI-only player shell — connect play() to your audio files or reuse the VibeLab synth engine for real sound.",
  "featured": false
 },
 {
  "id": "login-social",
  "title": "Social Login Buttons",
  "category": "Login & Auth",
  "desc": "Google/GitHub/Apple divider buttons with brand SVGs — the auth pattern users expect.",
  "icon": "🔗",
  "difficulty": "Beginner",
  "tags": [
   "social-login",
   "oauth",
   "buttons"
  ],
  "stacks": [
   "html"
  ],
  "preview": "<!DOCTYPE html><html lang=\"en\"><head><meta charset=\"UTF-8\"><meta name=\"viewport\" content=\"width=device-width, initial-scale=1.0\"><style>body{margin:0;min-height:100vh;display:grid;place-items:center;background:#f8fafc;font-family:Inter,system-ui;padding:22px;color:#0f172a}.card{width:min(420px,100%);background:white;border:1px solid #e2e8f0;border-radius:24px;padding:32px;box-shadow:0 22px 60px rgba(15,23,42,.1)}h1{margin:0 0 6px}.sub{color:#64748b;margin:0 0 20px}.social{width:100%;display:flex;align-items:center;justify-content:center;gap:11px;border:1.5px solid #e2e8f0;background:white;border-radius:13px;padding:13px;font-weight:800;cursor:pointer;margin-bottom:10px;font-size:.98rem}.social:hover{border-color:#94a3b8}.social svg{width:20px;height:20px}.google{color:#334155}.github{background:#111827;color:white;border-color:#111827}.apple{background:#000;color:white;border-color:#000}.or{display:flex;align-items:center;gap:12px;color:#94a3b8;font-size:.82rem;margin:16px 0}.or:before,.or:after{content:\"\";flex:1;border-top:1px solid #e2e8f0}input{width:100%;padding:14px;border:1.5px solid #e2e8f0;border-radius:12px;font-size:1rem}button.main{width:100%;margin-top:12px;border:0;border-radius:999px;padding:14px;background:#2563eb;color:white;font-weight:900;cursor:pointer}#msg{text-align:center;font-weight:800;min-height:22px;color:#059669}</style></head><body><form class=\"card\" id=\"f\"><h1>Welcome 👋</h1><p class=\"sub\">Continue with your favourite account.</p><button type=\"button\" class=\"social google\" data-p=\"Google\"><svg viewBox=\"0 0 24 24\"><path fill=\"#4285F4\" d=\"M23.5 12.3c0-.9-.1-1.5-.3-2.2H12v4.3h6.5c-.1 1.1-.8 2.7-2.4 3.8l3.7 2.9c2.3-2.1 3.7-5.1 3.7-8.8z\"/><path fill=\"#34A853\" d=\"M12 24c3.2 0 5.9-1.1 7.9-2.9l-3.7-2.9c-1 .7-2.4 1.2-4.2 1.2-3.2 0-5.9-2.1-6.8-5l-3.9 3C3.3 21.3 7.3 24 12 24z\"/><path fill=\"#FBBC05\" d=\"M5.2 14.4c-.2-.7-.4-1.5-.4-2.4s.1-1.7.4-2.4l-3.9-3C.5 8.2 0 10 0 12s.5 3.8 1.3 5.4l3.9-3z\"/><path fill=\"#EA4335\" d=\"M12 4.7c1.8 0 3 .8 3.7 1.4L19.4 2.5C17.9 1.1 15.2 0 12 0 7.3 0 3.3 2.7 1.3 6.6l3.9 3c.9-2.8 3.6-4.9 6.8-4.9z\"/></svg>Continue with Google</button><button type=\"button\" class=\"social github\" data-p=\"GitHub\"><svg viewBox=\"0 0 24 24\" fill=\"currentColor\"><path d=\"M12 .5C5.7.5.5 5.7.5 12c0 5.1 3.3 9.4 7.9 10.9.6.1.8-.2.8-.6v-2c-3.2.7-3.9-1.5-3.9-1.5-.5-1.3-1.3-1.7-1.3-1.7-1-.7.1-.7.1-.7 1.2.1 1.8 1.2 1.8 1.2 1 1.8 2.7 1.3 3.4 1 .1-.8.4-1.3.7-1.6-2.6-.3-5.3-1.3-5.3-5.7 0-1.3.5-2.3 1.2-3.1-.1-.3-.5-1.5.1-3.1 0 0 1-.3 3.2 1.2a11 11 0 0 1 5.8 0C17.3 4.7 18.3 5 18.3 5c.6 1.6.2 2.8.1 3.1.7.8 1.2 1.8 1.2 3.1 0 4.4-2.7 5.4-5.3 5.7.4.4.8 1.1.8 2.2v3.2c0 .4.2.7.8.6A11.5 11.5 0 0 0 23.5 12C23.5 5.7 18.3.5 12 .5z\"/></svg>Continue with GitHub</button><button type=\"button\" class=\"social apple\" data-p=\"Apple\"><svg viewBox=\"0 0 24 24\" fill=\"currentColor\"><path d=\"M17.05 12.54c-.03-2.89 2.36-4.27 2.47-4.34-1.35-1.97-3.44-2.24-4.18-2.27-1.78-.18-3.47 1.05-4.37 1.05-.9 0-2.29-1.02-3.77-1-1.94.03-3.72 1.13-4.72 2.86-2.01 3.49-.51 8.66 1.45 11.5.96 1.39 2.1 2.95 3.6 2.89 1.45-.06 2-.93 3.74-.93s2.24.93 3.76.9c1.56-.02 2.55-1.41 3.5-2.8 1.1-1.61 1.56-3.17 1.58-3.25-.03-.01-3.04-1.17-3.06-4.61ZM14.15 4.06c.8-.97 1.34-2.31 1.19-3.65-1.15.05-2.55.77-3.38 1.73-.74.86-1.39 2.23-1.22 3.55 1.29.1 2.6-.65 3.41-1.63z\"/></svg>Continue with Apple</button><div class=\"or\"><span>or with email</span></div><input id=\"email\" type=\"email\" placeholder=\"you@example.com\"><button class=\"main\" type=\"submit\">Continue with email →</button><p id=\"msg\"></p></form><script>document.querySelectorAll('.social').forEach(function(b){b.onclick=function(){msg.textContent='Redirecting to '+b.dataset.p+'… (demo)';msg.style.color='#2563eb';};});\ndocument.getElementById('f').addEventListener('submit',function(e){e.preventDefault();if(!/^[^\\s@]+@[^\\s@]+\\.[^\\s@]+$/.test(email.value.trim())){msg.style.color='#dc2626';msg.textContent='Enter a valid email.';return;}msg.style.color='#059669';msg.textContent='✓ Magic link sent to '+email.value.trim()+' (demo)';});</script></body></html>",
  "previewHeight": 640,
  "files": [
   {
    "name": "index.html",
    "lang": "html",
    "code": "<body><form class=\"card\" id=\"f\"><h1>Welcome 👋</h1><p class=\"sub\">Continue with your favourite account.</p><button type=\"button\" class=\"social google\" data-p=\"Google\"><svg viewBox=\"0 0 24 24\"><path fill=\"#4285F4\" d=\"M23.5 12.3c0-.9-.1-1.5-.3-2.2H12v4.3h6.5c-.1 1.1-.8 2.7-2.4 3.8l3.7 2.9c2.3-2.1 3.7-5.1 3.7-8.8z\"/><path fill=\"#34A853\" d=\"M12 24c3.2 0 5.9-1.1 7.9-2.9l-3.7-2.9c-1 .7-2.4 1.2-4.2 1.2-3.2 0-5.9-2.1-6.8-5l-3.9 3C3.3 21.3 7.3 24 12 24z\"/><path fill=\"#FBBC05\" d=\"M5.2 14.4c-.2-.7-.4-1.5-.4-2.4s.1-1.7.4-2.4l-3.9-3C.5 8.2 0 10 0 12s.5 3.8 1.3 5.4l3.9-3z\"/><path fill=\"#EA4335\" d=\"M12 4.7c1.8 0 3 .8 3.7 1.4L19.4 2.5C17.9 1.1 15.2 0 12 0 7.3 0 3.3 2.7 1.3 6.6l3.9 3c.9-2.8 3.6-4.9 6.8-4.9z\"/></svg>Continue with Google</button><button type=\"button\" class=\"social github\" data-p=\"GitHub\"><svg viewBox=\"0 0 24 24\" fill=\"currentColor\"><path d=\"M12 .5C5.7.5.5 5.7.5 12c0 5.1 3.3 9.4 7.9 10.9.6.1.8-.2.8-.6v-2c-3.2.7-3.9-1.5-3.9-1.5-.5-1.3-1.3-1.7-1.3-1.7-1-.7.1-.7.1-.7 1.2.1 1.8 1.2 1.8 1.2 1 1.8 2.7 1.3 3.4 1 .1-.8.4-1.3.7-1.6-2.6-.3-5.3-1.3-5.3-5.7 0-1.3.5-2.3 1.2-3.1-.1-.3-.5-1.5.1-3.1 0 0 1-.3 3.2 1.2a11 11 0 0 1 5.8 0C17.3 4.7 18.3 5 18.3 5c.6 1.6.2 2.8.1 3.1.7.8 1.2 1.8 1.2 3.1 0 4.4-2.7 5.4-5.3 5.7.4.4.8 1.1.8 2.2v3.2c0 .4.2.7.8.6A11.5 11.5 0 0 0 23.5 12C23.5 5.7 18.3.5 12 .5z\"/></svg>Continue with GitHub</button><button type=\"button\" class=\"social apple\" data-p=\"Apple\"><svg viewBox=\"0 0 24 24\" fill=\"currentColor\"><path d=\"M17.05 12.54c-.03-2.89 2.36-4.27 2.47-4.34-1.35-1.97-3.44-2.24-4.18-2.27-1.78-.18-3.47 1.05-4.37 1.05-.9 0-2.29-1.02-3.77-1-1.94.03-3.72 1.13-4.72 2.86-2.01 3.49-.51 8.66 1.45 11.5.96 1.39 2.1 2.95 3.6 2.89 1.45-.06 2-.93 3.74-.93s2.24.93 3.76.9c1.56-.02 2.55-1.41 3.5-2.8 1.1-1.61 1.56-3.17 1.58-3.25-.03-.01-3.04-1.17-3.06-4.61ZM14.15 4.06c.8-.97 1.34-2.31 1.19-3.65-1.15.05-2.55.77-3.38 1.73-.74.86-1.39 2.23-1.22 3.55 1.29.1 2.6-.65 3.41-1.63z\"/></svg>Continue with Apple</button><div class=\"or\"><span>or with email</span></div><input id=\"email\" type=\"email\" placeholder=\"you@example.com\"><button class=\"main\" type=\"submit\">Continue with email →</button><p id=\"msg\"></p></form>"
   },
   {
    "name": "style.css",
    "lang": "css",
    "code": "body{margin:0;min-height:100vh;display:grid;place-items:center;background:#f8fafc;font-family:Inter,system-ui;padding:22px;color:#0f172a}.card{width:min(420px,100%);background:white;border:1px solid #e2e8f0;border-radius:24px;padding:32px;box-shadow:0 22px 60px rgba(15,23,42,.1)}h1{margin:0 0 6px}.sub{color:#64748b;margin:0 0 20px}.social{width:100%;display:flex;align-items:center;justify-content:center;gap:11px;border:1.5px solid #e2e8f0;background:white;border-radius:13px;padding:13px;font-weight:800;cursor:pointer;margin-bottom:10px;font-size:.98rem}.social:hover{border-color:#94a3b8}.social svg{width:20px;height:20px}.google{color:#334155}.github{background:#111827;color:white;border-color:#111827}.apple{background:#000;color:white;border-color:#000}.or{display:flex;align-items:center;gap:12px;color:#94a3b8;font-size:.82rem;margin:16px 0}.or:before,.or:after{content:\"\";flex:1;border-top:1px solid #e2e8f0}input{width:100%;padding:14px;border:1.5px solid #e2e8f0;border-radius:12px;font-size:1rem}button.main{width:100%;margin-top:12px;border:0;border-radius:999px;padding:14px;background:#2563eb;color:white;font-weight:900;cursor:pointer}#msg{text-align:center;font-weight:800;min-height:22px;color:#059669}"
   },
   {
    "name": "script.js",
    "lang": "js",
    "code": "document.querySelectorAll('.social').forEach(function(b){b.onclick=function(){msg.textContent='Redirecting to '+b.dataset.p+'… (demo)';msg.style.color='#2563eb';};});\ndocument.getElementById('f').addEventListener('submit',function(e){e.preventDefault();if(!/^[^\\s@]+@[^\\s@]+\\.[^\\s@]+$/.test(email.value.trim())){msg.style.color='#dc2626';msg.textContent='Enter a valid email.';return;}msg.style.color='#059669';msg.textContent='✓ Magic link sent to '+email.value.trim()+' (demo)';});"
   }
  ],
  "howto": "Brand SVG paths are official simple-icons style marks for identification. Wire buttons to your OAuth endpoints.",
  "featured": true
 },
 {
  "id": "landing-pricing-hero",
  "title": "SaaS Landing Hero + Pricing",
  "category": "Landing Sections",
  "desc": "Full top-of-page combo: nav, hero copy, logos row and pricing anchor in one file.",
  "icon": "🚀",
  "difficulty": "Intermediate",
  "tags": [
   "landing",
   "saas",
   "hero",
   "pricing"
  ],
  "stacks": [
   "html"
  ],
  "preview": "<!DOCTYPE html><html lang=\"en\"><head><meta charset=\"UTF-8\"><meta name=\"viewport\" content=\"width=device-width, initial-scale=1.0\"><style>body{margin:0;font-family:Inter,system-ui;background:#fbf9ff;color:#1e1b3a}nav{display:flex;gap:26px;align-items:center;padding:18px 28px;background:white;border-bottom:1px solid #ede9fe}nav b{font-size:1.15rem}nav span a{margin:0 10px;color:#64748b;font-weight:700;text-decoration:none}nav button{margin-left:auto;border:0;background:#7c3aed;color:white;border-radius:999px;padding:11px 19px;font-weight:900;cursor:pointer}.hero{text-align:center;padding:74px 22px 40px;background:radial-gradient(620px 340px at 50% 0%,#ddd6fe,transparent 65%)}.pill{background:white;border:1px solid #ddd6fe;border-radius:999px;padding:7px 14px;font-weight:800;font-size:.82rem;color:#6d28d9}.hero h1{font-size:clamp(2.2rem,6vw,4rem);margin:20px auto 14px;max-width:760px}.hero p{color:#64748b;max-width:560px;margin:0 auto 26px;line-height:1.65}.row{display:flex;gap:11px;justify-content:center;flex-wrap:wrap}.cta{background:#7c3aed;color:white;text-decoration:none;font-weight:900;border-radius:999px;padding:15px 28px}.ghost{border:1.5px solid #ddd6fe;color:#4c1d95;text-decoration:none;font-weight:900;border-radius:999px;padding:15px 28px;background:white}.logos{display:flex;gap:30px;justify-content:center;flex-wrap:wrap;margin-top:38px;color:#94a3b8;font-weight:900;letter-spacing:.08em;text-transform:uppercase}.pricing{padding:56px 22px 80px;text-align:center}.pricing h2{font-size:2rem}.grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(220px,1fr));gap:16px;max-width:920px;margin:26px auto 0}.card{background:white;border:1px solid #ede9fe;border-radius:22px;padding:28px}.card.hot{border:2px solid #7c3aed;transform:scale(1.03)}.card b{font-size:1.8rem;display:block;margin:8px 0}.card button{width:100%;margin-top:14px;border:1.5px solid #7c3aed;background:white;color:#7c3aed;border-radius:999px;padding:12px;font-weight:900;cursor:pointer}.card.hot button{background:#7c3aed;color:white}</style></head><body><nav><b>◆ Flowbase</b><span><a href=\"#pricing\">Pricing</a><a href=\"#\">Docs</a><a href=\"#\">Blog</a></span><button>Start free</button></nav><section class=\"hero\"><span class=\"pill\">✨ v2 is here</span><h1>Ship products at lightning speed</h1><p>The starter kit for modern SaaS — auth, billing and dashboards included.</p><div class=\"row\"><a class=\"cta\" href=\"#pricing\">Start free →</a><a class=\"ghost\" href=\"#\">Live demo</a></div><div class=\"logos\"><span>acme</span><span>globex</span><span>initech</span><span>umbrella</span></div></section><section class=\"pricing\" id=\"pricing\"><h2>Pricing</h2><div class=\"grid\"><div class=\"card\"><h3>Starter</h3><b>₹0</b><p>For side projects</p><button>Start free</button></div><div class=\"card hot\"><h3>Pro</h3><b>₹799/mo</b><p>For growing teams</p><button>Go Pro</button></div><div class=\"card\"><h3>Enterprise</h3><b>Custom</b><p>SLA & SSO</p><button>Talk to sales</button></div></div></section></body></html>",
  "previewHeight": 720,
  "files": [
   {
    "name": "index.html",
    "lang": "html",
    "code": "<body><nav><b>◆ Flowbase</b><span><a href=\"#pricing\">Pricing</a><a href=\"#\">Docs</a><a href=\"#\">Blog</a></span><button>Start free</button></nav><section class=\"hero\"><span class=\"pill\">✨ v2 is here</span><h1>Ship products at lightning speed</h1><p>The starter kit for modern SaaS — auth, billing and dashboards included.</p><div class=\"row\"><a class=\"cta\" href=\"#pricing\">Start free →</a><a class=\"ghost\" href=\"#\">Live demo</a></div><div class=\"logos\"><span>acme</span><span>globex</span><span>initech</span><span>umbrella</span></div></section><section class=\"pricing\" id=\"pricing\"><h2>Pricing</h2><div class=\"grid\"><div class=\"card\"><h3>Starter</h3><b>₹0</b><p>For side projects</p><button>Start free</button></div><div class=\"card hot\"><h3>Pro</h3><b>₹799/mo</b><p>For growing teams</p><button>Go Pro</button></div><div class=\"card\"><h3>Enterprise</h3><b>Custom</b><p>SLA & SSO</p><button>Talk to sales</button></div></div></section>"
   },
   {
    "name": "style.css",
    "lang": "css",
    "code": "body{margin:0;font-family:Inter,system-ui;background:#fbf9ff;color:#1e1b3a}nav{display:flex;gap:26px;align-items:center;padding:18px 28px;background:white;border-bottom:1px solid #ede9fe}nav b{font-size:1.15rem}nav span a{margin:0 10px;color:#64748b;font-weight:700;text-decoration:none}nav button{margin-left:auto;border:0;background:#7c3aed;color:white;border-radius:999px;padding:11px 19px;font-weight:900;cursor:pointer}.hero{text-align:center;padding:74px 22px 40px;background:radial-gradient(620px 340px at 50% 0%,#ddd6fe,transparent 65%)}.pill{background:white;border:1px solid #ddd6fe;border-radius:999px;padding:7px 14px;font-weight:800;font-size:.82rem;color:#6d28d9}.hero h1{font-size:clamp(2.2rem,6vw,4rem);margin:20px auto 14px;max-width:760px}.hero p{color:#64748b;max-width:560px;margin:0 auto 26px;line-height:1.65}.row{display:flex;gap:11px;justify-content:center;flex-wrap:wrap}.cta{background:#7c3aed;color:white;text-decoration:none;font-weight:900;border-radius:999px;padding:15px 28px}.ghost{border:1.5px solid #ddd6fe;color:#4c1d95;text-decoration:none;font-weight:900;border-radius:999px;padding:15px 28px;background:white}.logos{display:flex;gap:30px;justify-content:center;flex-wrap:wrap;margin-top:38px;color:#94a3b8;font-weight:900;letter-spacing:.08em;text-transform:uppercase}.pricing{padding:56px 22px 80px;text-align:center}.pricing h2{font-size:2rem}.grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(220px,1fr));gap:16px;max-width:920px;margin:26px auto 0}.card{background:white;border:1px solid #ede9fe;border-radius:22px;padding:28px}.card.hot{border:2px solid #7c3aed;transform:scale(1.03)}.card b{font-size:1.8rem;display:block;margin:8px 0}.card button{width:100%;margin-top:14px;border:1.5px solid #7c3aed;background:white;color:#7c3aed;border-radius:999px;padding:12px;font-weight:900;cursor:pointer}.card.hot button{background:#7c3aed;color:white}"
   }
  ],
  "howto": "Complete above-the-fold SaaS pattern in one file — nav, hero, social proof, pricing anchor.",
  "featured": true
 },
 {
  "id": "blog-cards",
  "title": "Blog Cards Grid",
  "category": "Landing Sections",
  "desc": "Article cards with category pills, read time and hover lift.",
  "icon": "📰",
  "difficulty": "Beginner",
  "tags": [
   "blog",
   "cards",
   "content"
  ],
  "stacks": [
   "html"
  ],
  "preview": "<!DOCTYPE html><html lang=\"en\"><head><meta charset=\"UTF-8\"><meta name=\"viewport\" content=\"width=device-width, initial-scale=1.0\"><style>body{margin:0;font-family:Inter,system-ui;background:#fffbeb;color:#451a03;padding:40px 20px}main{max-width:1020px;margin:auto}h1{text-align:center;margin-bottom:28px}.grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(280px,1fr));gap:18px}.card{background:white;border:1px solid #fde68a;border-radius:22px;overflow:hidden;transition:.2s}.card:hover{transform:translateY(-5px);box-shadow:0 20px 44px rgba(245,158,11,.16)}.art{height:150px;display:grid;place-items:center;font-size:3.2rem}.body{padding:20px}.tag{display:inline-block;background:#fef3c7;color:#92400e;border-radius:999px;padding:5px 11px;font-size:.74rem;font-weight:900}.body h3{margin:12px 0 7px}.body p{color:#78716c;line-height:1.6;margin:0 0 14px}.meta{display:flex;justify-content:space-between;color:#a8a29e;font-size:.82rem;font-weight:800}</style></head><body><main><h1>From the blog</h1><div class=\"grid\" id=\"grid\"></div></main><script>var posts=[['🚀','JavaScript','10 tips to write cleaner JS functions','Small habits that compound into readable, bug-free code.','5 min read','#ffedd5'],['🎨','CSS','Gradients without the headache','Stop eyes, gradients and blend modes explained with visuals.','4 min read','#fae8ff'],['🗄️','Backend','JWT auth from scratch','Passwords, tokens and protected routes — step by step.','8 min read','#dbeafe'],['⚡','Career','Your first portfolio that gets interviews','What recruiters actually scan in the first 6 seconds.','6 min read','#dcfce7']];\nposts.forEach(function(p){var d=document.createElement('article');d.className='card';d.innerHTML='<div class=\"art\" style=\"background:'+p[5]+'\">'+p[0]+'</div><div class=\"body\"><span class=\"tag\">'+p[1]+'</span><h3>'+p[2]+'</h3><p>'+p[3]+'</p><div class=\"meta\"><span>Atharva</span><span>'+p[4]+'</span></div></div>';grid.appendChild(d);});</script></body></html>",
  "previewHeight": 600,
  "files": [
   {
    "name": "index.html",
    "lang": "html",
    "code": "<body><main><h1>From the blog</h1><div class=\"grid\" id=\"grid\"></div></main>"
   },
   {
    "name": "style.css",
    "lang": "css",
    "code": "body{margin:0;font-family:Inter,system-ui;background:#fffbeb;color:#451a03;padding:40px 20px}main{max-width:1020px;margin:auto}h1{text-align:center;margin-bottom:28px}.grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(280px,1fr));gap:18px}.card{background:white;border:1px solid #fde68a;border-radius:22px;overflow:hidden;transition:.2s}.card:hover{transform:translateY(-5px);box-shadow:0 20px 44px rgba(245,158,11,.16)}.art{height:150px;display:grid;place-items:center;font-size:3.2rem}.body{padding:20px}.tag{display:inline-block;background:#fef3c7;color:#92400e;border-radius:999px;padding:5px 11px;font-size:.74rem;font-weight:900}.body h3{margin:12px 0 7px}.body p{color:#78716c;line-height:1.6;margin:0 0 14px}.meta{display:flex;justify-content:space-between;color:#a8a29e;font-size:.82rem;font-weight:800}"
   },
   {
    "name": "script.js",
    "lang": "js",
    "code": "var posts=[['🚀','JavaScript','10 tips to write cleaner JS functions','Small habits that compound into readable, bug-free code.','5 min read','#ffedd5'],['🎨','CSS','Gradients without the headache','Stop eyes, gradients and blend modes explained with visuals.','4 min read','#fae8ff'],['🗄️','Backend','JWT auth from scratch','Passwords, tokens and protected routes — step by step.','8 min read','#dbeafe'],['⚡','Career','Your first portfolio that gets interviews','What recruiters actually scan in the first 6 seconds.','6 min read','#dcfce7']];\nposts.forEach(function(p){var d=document.createElement('article');d.className='card';d.innerHTML='<div class=\"art\" style=\"background:'+p[5]+'\">'+p[0]+'</div><div class=\"body\"><span class=\"tag\">'+p[1]+'</span><h3>'+p[2]+'</h3><p>'+p[3]+'</p><div class=\"meta\"><span>Atharva</span><span>'+p[4]+'</span></div></div>';grid.appendChild(d);});"
   }
  ],
  "howto": "Swap emoji art for cover images; keep tag + title + excerpt + meta rhythm.",
  "featured": false
 },
 {
  "id": "timeline-section",
  "title": "Vertical Timeline",
  "category": "Landing Sections",
  "desc": "Work-history timeline with alternating cards and connecting line.",
  "icon": "🗓️",
  "difficulty": "Beginner",
  "tags": [
   "timeline",
   "about",
   "history",
   "portfolio"
  ],
  "stacks": [
   "html"
  ],
  "preview": "<!DOCTYPE html><html lang=\"en\"><head><meta charset=\"UTF-8\"><meta name=\"viewport\" content=\"width=device-width, initial-scale=1.0\"><style>body{margin:0;font-family:Inter,system-ui;background:#f8fafc;color:#0f172a;padding:44px 20px}main{max-width:820px;margin:auto}h1{text-align:center;margin-bottom:36px}.tl{position:relative}.tl:before{content:\"\";position:absolute;left:50%;top:0;bottom:0;width:3px;background:linear-gradient(#38bdf8,#a855f7);transform:translateX(-50%)}.item{position:relative;width:46%;background:white;border:1px solid #e2e8f0;border-radius:18px;padding:20px;margin-bottom:22px}.item:nth-child(odd){margin-right:auto}.item:nth-child(even){margin-left:auto}.item:before{content:\"\";position:absolute;top:22px;width:16px;height:16px;border-radius:50%;background:#f59e0b;border:3px solid white;box-shadow:0 0 0 2px #f59e0b}.item:nth-child(odd):before{right:-9px}.item:nth-child(even):before{left:-9px}.item .when{color:#0284c7;font-weight:900;font-size:.8rem;letter-spacing:.08em}.item h3{margin:6px 0}.item p{color:#64748b;line-height:1.6;margin:0}@media(max-width:640px){.tl:before{left:12px}.item{width:calc(100% - 40px);margin-left:40px!important}.item:before{left:-33px!important;right:auto!important}}</style></head><body><main><h1>My journey</h1><div class=\"tl\" id=\"tl\"></div></main><script>var events=[['2026','🚀 Launched CodeKhazana','Built a free snippet vault used by student developers.'],['2025','🎓 BCA + first internship-style projects','Shipped full-stack apps with React, Node and MongoDB.'],['2024','💻 Fell in love with the web','First HTML page → first JavaScript game in a weekend.'],['2023','🌱 Started coding','C programming in college labs — loops forever, literally.']];\nevents.forEach(function(e){var d=document.createElement('div');d.className='item';d.innerHTML='<div class=\"when\">'+e[0]+'</div><h3>'+e[1]+'</h3><p>'+e[2]+'</p>';tl.appendChild(d);});</script></body></html>",
  "previewHeight": 640,
  "files": [
   {
    "name": "index.html",
    "lang": "html",
    "code": "<body><main><h1>My journey</h1><div class=\"tl\" id=\"tl\"></div></main>"
   },
   {
    "name": "style.css",
    "lang": "css",
    "code": "body{margin:0;font-family:Inter,system-ui;background:#f8fafc;color:#0f172a;padding:44px 20px}main{max-width:820px;margin:auto}h1{text-align:center;margin-bottom:36px}.tl{position:relative}.tl:before{content:\"\";position:absolute;left:50%;top:0;bottom:0;width:3px;background:linear-gradient(#38bdf8,#a855f7);transform:translateX(-50%)}.item{position:relative;width:46%;background:white;border:1px solid #e2e8f0;border-radius:18px;padding:20px;margin-bottom:22px}.item:nth-child(odd){margin-right:auto}.item:nth-child(even){margin-left:auto}.item:before{content:\"\";position:absolute;top:22px;width:16px;height:16px;border-radius:50%;background:#f59e0b;border:3px solid white;box-shadow:0 0 0 2px #f59e0b}.item:nth-child(odd):before{right:-9px}.item:nth-child(even):before{left:-9px}.item .when{color:#0284c7;font-weight:900;font-size:.8rem;letter-spacing:.08em}.item h3{margin:6px 0}.item p{color:#64748b;line-height:1.6;margin:0}@media(max-width:640px){.tl:before{left:12px}.item{width:calc(100% - 40px);margin-left:40px!important}.item:before{left:-33px!important;right:auto!important}}"
   },
   {
    "name": "script.js",
    "lang": "js",
    "code": "var events=[['2026','🚀 Launched CodeKhazana','Built a free snippet vault used by student developers.'],['2025','🎓 BCA + first internship-style projects','Shipped full-stack apps with React, Node and MongoDB.'],['2024','💻 Fell in love with the web','First HTML page → first JavaScript game in a weekend.'],['2023','🌱 Started coding','C programming in college labs — loops forever, literally.']];\nevents.forEach(function(e){var d=document.createElement('div');d.className='item';d.innerHTML='<div class=\"when\">'+e[0]+'</div><h3>'+e[1]+'</h3><p>'+e[2]+'</p>';tl.appendChild(d);});"
   }
  ],
  "howto": "Alternating via nth-child; mobile collapses to a left rail. Feed real milestones from data.",
  "featured": false
 },
 {
  "id": "countdown-timer",
  "title": "Countdown Timer",
  "category": "Productivity Tools",
  "desc": "Event countdown with days/hours/minutes/seconds and a celebration state.",
  "icon": "⏳",
  "difficulty": "Beginner",
  "tags": [
   "countdown",
   "timer",
   "event",
   "date"
  ],
  "stacks": [
   "html"
  ],
  "preview": "<!DOCTYPE html><html lang=\"en\"><head><meta charset=\"UTF-8\"><meta name=\"viewport\" content=\"width=device-width, initial-scale=1.0\"><style>body{margin:0;min-height:100vh;display:grid;place-items:center;background:linear-gradient(135deg,#111827,#1e1b4b);font-family:Inter,system-ui;color:white;text-align:center;padding:24px}h1{font-size:clamp(2rem,6vw,3.4rem)}.grid{display:flex;gap:14px;justify-content:center;flex-wrap:wrap;margin:30px 0}.grid div{background:rgba(255,255,255,.08);border:1px solid rgba(255,255,255,.16);border-radius:20px;padding:22px 26px;min-width:104px;backdrop-filter:blur(8px)}.grid b{display:block;font-size:2.6rem;font-family:Consolas,monospace;color:#fbbf24}#msg{color:#c4b5fd;font-weight:700}</style></head><body><main><h1>🚀 Product launch in…</h1><div class=\"grid\"><div><b id=\"d\">0</b><span>DAYS</span></div><div><b id=\"h\">0</b><span>HOURS</span></div><div><b id=\"m\">0</b><span>MINUTES</span></div><div><b id=\"s\">0</b><span>SECONDS</span></div></div><p id=\"msg\">Counting down to Dec 25, 2026 — edit the target in script.js.</p></main><script>var target=new Date('2026-12-25T09:00:00');\nfunction pad(n){return String(n).padStart(2,'0')}\nfunction tick(){var diff=target-Date.now();if(diff<=0){d.textContent=h.textContent=m.textContent=s.textContent='0';msg.textContent='🎉 It is launch time!';return;}\nd.textContent=Math.floor(diff/86400000);h.textContent=pad(Math.floor(diff/3600000)%24);m.textContent=pad(Math.floor(diff/60000)%60);s.textContent=pad(Math.floor(diff/1000)%60);}\nsetInterval(tick,1000);tick();</script></body></html>",
  "previewHeight": 520,
  "files": [
   {
    "name": "index.html",
    "lang": "html",
    "code": "<body><main><h1>🚀 Product launch in…</h1><div class=\"grid\"><div><b id=\"d\">0</b><span>DAYS</span></div><div><b id=\"h\">0</b><span>HOURS</span></div><div><b id=\"m\">0</b><span>MINUTES</span></div><div><b id=\"s\">0</b><span>SECONDS</span></div></div><p id=\"msg\">Counting down to Dec 25, 2026 — edit the target in script.js.</p></main>"
   },
   {
    "name": "style.css",
    "lang": "css",
    "code": "body{margin:0;min-height:100vh;display:grid;place-items:center;background:linear-gradient(135deg,#111827,#1e1b4b);font-family:Inter,system-ui;color:white;text-align:center;padding:24px}h1{font-size:clamp(2rem,6vw,3.4rem)}.grid{display:flex;gap:14px;justify-content:center;flex-wrap:wrap;margin:30px 0}.grid div{background:rgba(255,255,255,.08);border:1px solid rgba(255,255,255,.16);border-radius:20px;padding:22px 26px;min-width:104px;backdrop-filter:blur(8px)}.grid b{display:block;font-size:2.6rem;font-family:Consolas,monospace;color:#fbbf24}#msg{color:#c4b5fd;font-weight:700}"
   },
   {
    "name": "script.js",
    "lang": "js",
    "code": "var target=new Date('2026-12-25T09:00:00');\nfunction pad(n){return String(n).padStart(2,'0')}\nfunction tick(){var diff=target-Date.now();if(diff<=0){d.textContent=h.textContent=m.textContent=s.textContent='0';msg.textContent='🎉 It is launch time!';return;}\nd.textContent=Math.floor(diff/86400000);h.textContent=pad(Math.floor(diff/3600000)%24);m.textContent=pad(Math.floor(diff/60000)%60);s.textContent=pad(Math.floor(diff/1000)%60);}\nsetInterval(tick,1000);tick();"
   }
  ],
  "howto": "Set target to your event date (ISO string). Pauses visually at zero with a celebration message.",
  "featured": false
 },
 {
  "id": "kanban-lite",
  "title": "Mini Kanban (3 Columns)",
  "category": "Productivity Tools",
  "desc": "Lightweight drag board — structured sibling of the full Kanban app above.",
  "icon": "📌",
  "difficulty": "Beginner",
  "tags": [
   "kanban",
   "drag",
   "board",
   "tasks"
  ],
  "stacks": [
   "html"
  ],
  "preview": "<!DOCTYPE html><html lang=\"en\"><head><meta charset=\"UTF-8\"><meta name=\"viewport\" content=\"width=device-width, initial-scale=1.0\"><style>body{margin:0;font-family:Inter,system-ui;background:#f1f5f9;color:#0f172a;padding:26px}main{max-width:980px;margin:auto}#f{display:flex;gap:9px;margin-bottom:18px}#f input{flex:1;min-width:200px;padding:13px;border:1.5px solid #cbd5e1;border-radius:12px}#f button{border:0;border-radius:12px;background:#0f172a;color:white;font-weight:900;padding:0 22px;cursor:pointer}.board{display:grid;grid-template-columns:repeat(3,1fr);gap:13px}@media(max-width:720px){.board{grid-template-columns:1fr}}.col{background:#e2e8f0;border-radius:18px;padding:14px;min-height:280px}.col h3{margin:2px 0 12px}.task{background:white;border:1px solid #cbd5e1;border-radius:13px;padding:13px;margin-bottom:9px;cursor:grab;font-weight:700}.col.over{outline:3px dashed #2563eb;outline-offset:-6px}</style></head><body><main><h1>📌 Sprint Board</h1><form id=\"f\"><input id=\"title\" placeholder=\"Task title…\"><button>Add</button></form><div class=\"board\" id=\"board\"></div></main><script>var cols=[['todo','To do'],['doing','Doing'],['done','Done']];\nvar tasks=JSON.parse(localStorage.getItem('kanbanLite')||'null')||[{t:'Mockups',c:'todo'},{t:'Build API',c:'doing'},{t:'Setup repo',c:'done'}];\nfunction save(){localStorage.setItem('kanbanLite',JSON.stringify(tasks))}\nfunction render(){board.innerHTML='';cols.forEach(function(c){var col=document.createElement('div');col.className='col';col.innerHTML='<h3>'+c[1]+'</h3>';\ncol.ondragover=function(e){e.preventDefault();col.classList.add('over')};\ncol.ondragleave=function(){col.classList.remove('over')};\ncol.ondrop=function(e){e.preventDefault();col.classList.remove('over');tasks[Number(e.dataTransfer.getData('text/plain'))].c=c[0];save();render();};\ntasks.forEach(function(t,i){if(t.c!==c[0])return;var d=document.createElement('div');d.className='task';d.draggable=true;d.textContent=t.t;d.ondragstart=function(e){e.dataTransfer.setData('text/plain',i)};col.appendChild(d);});\nboard.appendChild(col);});}\ndocument.getElementById('f').onsubmit=function(e){e.preventDefault();var v=title.value.trim();if(!v)return;tasks.push({t:v,c:'todo'});title.value='';save();render();};\nrender();</script></body></html>",
  "previewHeight": 580,
  "files": [
   {
    "name": "index.html",
    "lang": "html",
    "code": "<body><main><h1>📌 Sprint Board</h1><form id=\"f\"><input id=\"title\" placeholder=\"Task title…\"><button>Add</button></form><div class=\"board\" id=\"board\"></div></main>"
   },
   {
    "name": "style.css",
    "lang": "css",
    "code": "body{margin:0;font-family:Inter,system-ui;background:#f1f5f9;color:#0f172a;padding:26px}main{max-width:980px;margin:auto}#f{display:flex;gap:9px;margin-bottom:18px}#f input{flex:1;min-width:200px;padding:13px;border:1.5px solid #cbd5e1;border-radius:12px}#f button{border:0;border-radius:12px;background:#0f172a;color:white;font-weight:900;padding:0 22px;cursor:pointer}.board{display:grid;grid-template-columns:repeat(3,1fr);gap:13px}@media(max-width:720px){.board{grid-template-columns:1fr}}.col{background:#e2e8f0;border-radius:18px;padding:14px;min-height:280px}.col h3{margin:2px 0 12px}.task{background:white;border:1px solid #cbd5e1;border-radius:13px;padding:13px;margin-bottom:9px;cursor:grab;font-weight:700}.col.over{outline:3px dashed #2563eb;outline-offset:-6px}"
   },
   {
    "name": "script.js",
    "lang": "js",
    "code": "var cols=[['todo','To do'],['doing','Doing'],['done','Done']];\nvar tasks=JSON.parse(localStorage.getItem('kanbanLite')||'null')||[{t:'Mockups',c:'todo'},{t:'Build API',c:'doing'},{t:'Setup repo',c:'done'}];\nfunction save(){localStorage.setItem('kanbanLite',JSON.stringify(tasks))}\nfunction render(){board.innerHTML='';cols.forEach(function(c){var col=document.createElement('div');col.className='col';col.innerHTML='<h3>'+c[1]+'</h3>';\ncol.ondragover=function(e){e.preventDefault();col.classList.add('over')};\ncol.ondragleave=function(){col.classList.remove('over')};\ncol.ondrop=function(e){e.preventDefault();col.classList.remove('over');tasks[Number(e.dataTransfer.getData('text/plain'))].c=c[0];save();render();};\ntasks.forEach(function(t,i){if(t.c!==c[0])return;var d=document.createElement('div');d.className='task';d.draggable=true;d.textContent=t.t;d.ondragstart=function(e){e.dataTransfer.setData('text/plain',i)};col.appendChild(d);});\nboard.appendChild(col);});}\ndocument.getElementById('f').onsubmit=function(e){e.preventDefault();var v=title.value.trim();if(!v)return;tasks.push({t:v,c:'todo'});title.value='';save();render();};\nrender();"
   }
  ],
  "howto": "Compact sibling of the full Kanban app — same HTML5 drag pattern, fewer frills.",
  "featured": false
 },
 {
  "id": "expense-chart",
  "title": "Expense Doughnut + Breakdown",
  "category": "Finance & Math Tools",
  "desc": "SVG doughnut from expense data with legend percentages and totals.",
  "icon": "🍩",
  "difficulty": "Intermediate",
  "tags": [
   "chart",
   "expenses",
   "svg",
   "finance"
  ],
  "stacks": [
   "html"
  ],
  "preview": "<!DOCTYPE html><html lang=\"en\"><head><meta charset=\"UTF-8\"><meta name=\"viewport\" content=\"width=device-width, initial-scale=1.0\"><style>body{margin:0;font-family:Inter,system-ui;background:#f8fafc;color:#0f172a;padding:30px}main{max-width:780px;margin:auto;text-align:center}.card{background:white;border:1px solid #e2e8f0;border-radius:24px;padding:28px;display:grid;grid-template-columns:240px 1fr;gap:28px;align-items:center}@media(max-width:640px){.card{grid-template-columns:1fr}}svg{width:230px;height:230px}#legend{display:grid;gap:11px;text-align:left}.legend-row{display:flex;justify-content:space-between;font-weight:800}.dotc{width:14px;height:14px;border-radius:4px;display:inline-block;margin-right:9px}</style></head><body><main><h1>Where did it go? 🍩</h1><div class=\"card\"><svg id=\"pie\" viewBox=\"0 0 42 42\"></svg><div><div id=\"legend\"></div><p id=\"total\"></p></div></div></main><script>var data=[['Food',4200,'#ef4444'],['Travel',2600,'#3b82f6'],['Shopping',3400,'#22c55e'],['Bills',1800,'#f59e0b']];\nvar total=data.reduce(function(s,d){return s+d[1]},0),off=25,svg='';\ndata.forEach(function(d){var frac=d[1]/total;svg+='<circle cx=\"21\" cy=\"21\" r=\"15.9\" fill=\"none\" stroke=\"'+d[2]+'\" stroke-width=\"7\" stroke-dasharray=\"'+(frac*100)+' '+((1-frac)*100)+'\" stroke-dashoffset=\"'+off+'\"/>';off-=frac*100;});\npie.innerHTML=svg;\nlegend.innerHTML=data.map(function(d){return '<div class=\"legend-row\"><span><span class=\"dotc\" style=\"background:'+d[2]+'\"></span>'+d[0]+'</span><span>₹'+d[1].toLocaleString('en-IN')+' · '+Math.round(d[1]/total*100)+'%</span></div>'}).join('');\ndocument.getElementById('total').textContent='Total: ₹'+total.toLocaleString('en-IN');</script></body></html>",
  "previewHeight": 540,
  "files": [
   {
    "name": "index.html",
    "lang": "html",
    "code": "<body><main><h1>Where did it go? 🍩</h1><div class=\"card\"><svg id=\"pie\" viewBox=\"0 0 42 42\"></svg><div><div id=\"legend\"></div><p id=\"total\"></p></div></div></main>"
   },
   {
    "name": "style.css",
    "lang": "css",
    "code": "body{margin:0;font-family:Inter,system-ui;background:#f8fafc;color:#0f172a;padding:30px}main{max-width:780px;margin:auto;text-align:center}.card{background:white;border:1px solid #e2e8f0;border-radius:24px;padding:28px;display:grid;grid-template-columns:240px 1fr;gap:28px;align-items:center}@media(max-width:640px){.card{grid-template-columns:1fr}}svg{width:230px;height:230px}#legend{display:grid;gap:11px;text-align:left}.legend-row{display:flex;justify-content:space-between;font-weight:800}.dotc{width:14px;height:14px;border-radius:4px;display:inline-block;margin-right:9px}"
   },
   {
    "name": "script.js",
    "lang": "js",
    "code": "var data=[['Food',4200,'#ef4444'],['Travel',2600,'#3b82f6'],['Shopping',3400,'#22c55e'],['Bills',1800,'#f59e0b']];\nvar total=data.reduce(function(s,d){return s+d[1]},0),off=25,svg='';\ndata.forEach(function(d){var frac=d[1]/total;svg+='<circle cx=\"21\" cy=\"21\" r=\"15.9\" fill=\"none\" stroke=\"'+d[2]+'\" stroke-width=\"7\" stroke-dasharray=\"'+(frac*100)+' '+((1-frac)*100)+'\" stroke-dashoffset=\"'+off+'\"/>';off-=frac*100;});\npie.innerHTML=svg;\nlegend.innerHTML=data.map(function(d){return '<div class=\"legend-row\"><span><span class=\"dotc\" style=\"background:'+d[2]+'\"></span>'+d[0]+'</span><span>₹'+d[1].toLocaleString('en-IN')+' · '+Math.round(d[1]/total*100)+'%</span></div>'}).join('');\ndocument.getElementById('total').textContent='Total: ₹'+total.toLocaleString('en-IN');"
   }
  ],
  "howto": "stroke-dasharray trick on circles — the cleanest no-library doughnut there is.",
  "featured": false
 },
 {
  "id": "login-otp-split",
  "title": "Split Login with OTP Option",
  "category": "Login & Auth",
  "desc": "Split brand panel + tabs for Password vs OTP login in one card.",
  "icon": "🔐",
  "difficulty": "Intermediate",
  "tags": [
   "login",
   "otp",
   "split",
   "tabs"
  ],
  "stacks": [
   "html"
  ],
  "preview": "<!DOCTYPE html><html lang=\"en\"><head><meta charset=\"UTF-8\"><meta name=\"viewport\" content=\"width=device-width, initial-scale=1.0\"><style>body{margin:0;min-height:100vh;display:grid;place-items:center;background:#eef2ff;font-family:Inter,system-ui;padding:20px}main{display:grid;grid-template-columns:1fr 1fr;width:min(900px,100%);background:white;border-radius:28px;overflow:hidden;box-shadow:0 28px 70px rgba(37,99,235,.16)}@media(max-width:760px){main{grid-template-columns:1fr}.brand{display:none}}.brand{background:linear-gradient(160deg,#2563eb,#7c3aed);color:white;padding:44px}.brand .logo{font-size:2.4rem}.brand h1{font-size:2.3rem;line-height:1.15}.brand p{color:#dbeafe;line-height:1.65}.points{display:grid;gap:10px;margin-top:26px;font-weight:800}.form{padding:36px}.tabs{display:flex;background:#eff6ff;border-radius:999px;padding:5px;margin-bottom:22px}.tabs button{flex:1;border:0;background:transparent;border-radius:999px;padding:11px;font-weight:900;cursor:pointer;color:#2563eb}.tabs button.active{background:#2563eb;color:white}label{display:block;font-weight:800;font-size:.8rem;margin:15px 0 6px}input{width:100%;padding:13px;border:1.5px solid #bfdbfe;border-radius:12px;font-size:1rem}.otp{display:flex;gap:8px;margin-top:12px}.otp input{flex:1;text-align:center;font-weight:900;padding:13px 0}.err{color:#be123c;min-height:20px;font-weight:700}button.main{width:100%;border:0;border-radius:999px;padding:15px;background:#2563eb;color:white;font-weight:900;cursor:pointer;margin-top:8px}.foot{text-align:center;color:#64748b;margin-top:16px}.foot a{color:#2563eb;font-weight:800}</style></head><body><main><div class=\"brand\"><div class=\"logo\">◆</div><h1>Welcome to<br>Nova</h1><p>Build faster with tools developers love.</p><div class=\"points\"><span>✓ Free forever</span><span>✓ No credit card</span><span>✓ 2-minute setup</span></div></div><form class=\"form\" id=\"f\"><div class=\"tabs\"><button type=\"button\" class=\"active\" data-tab=\"pw\">Password</button><button type=\"button\" data-tab=\"otp\">OTP</button></div><div id=\"pwPane\"><label>Email</label><input id=\"email\" type=\"email\" placeholder=\"you@example.com\"><label>Password</label><input id=\"password\" type=\"password\" placeholder=\"••••••••\"></div><div id=\"otpPane\" hidden><label>Mobile number</label><input id=\"mobile\" placeholder=\"+91 98765 43210\"><div class=\"otp\" id=\"otpInputs\"></div></div><p class=\"err\" id=\"err\"></p><button class=\"main\" id=\"mainBtn\">Sign in →</button><p class=\"foot\">New here? <a href=\"#\">Create account</a></p></form></main><script>var mode='pw';\ndocument.querySelectorAll('.tabs button').forEach(function(b){b.onclick=function(){mode=b.dataset.tab;document.querySelectorAll('.tabs button').forEach(function(x){x.classList.toggle('active',x===b)});pwPane.hidden=mode!=='pw';otpPane.hidden=mode!=='otp';mainBtn.textContent=mode==='pw'?'Sign in →':'Send OTP →';err.textContent='';};});\nvar otp=document.getElementById('otpInputs'),boxes=[];\nfor(var i=0;i<4;i++){var inp=document.createElement('input');inp.maxLength=1;inp.inputMode='numeric';inp.oninput=function(){this.value=this.value.replace(/[^0-9]/g,'');var idx=boxes.indexOf(this);if(this.value&&idx<3)boxes[idx+1].focus();};otp.appendChild(inp);boxes.push(inp);}\ndocument.getElementById('f').addEventListener('submit',function(e){e.preventDefault();err.textContent='';\n if(mode==='pw'){if(!/^[^\\s@]+@[^\\s@]+\\.[^\\s@]+$/.test(email.value.trim())){err.textContent='Enter a valid email.';return;}if(password.value.length<8){err.textContent='Password needs 8+ characters.';return;}mainBtn.textContent='✓ Signed in (demo)';}\n else{if(mobile.value.trim().length<10){err.textContent='Enter a valid mobile number.';return;}var code=boxes.map(function(b){return b.value}).join('');mainBtn.textContent='✓ OTP sent (demo code 1234)';}});</script></body></html>",
  "previewHeight": 600,
  "files": [
   {
    "name": "index.html",
    "lang": "html",
    "code": "<body><main><div class=\"brand\"><div class=\"logo\">◆</div><h1>Welcome to<br>Nova</h1><p>Build faster with tools developers love.</p><div class=\"points\"><span>✓ Free forever</span><span>✓ No credit card</span><span>✓ 2-minute setup</span></div></div><form class=\"form\" id=\"f\"><div class=\"tabs\"><button type=\"button\" class=\"active\" data-tab=\"pw\">Password</button><button type=\"button\" data-tab=\"otp\">OTP</button></div><div id=\"pwPane\"><label>Email</label><input id=\"email\" type=\"email\" placeholder=\"you@example.com\"><label>Password</label><input id=\"password\" type=\"password\" placeholder=\"••••••••\"></div><div id=\"otpPane\" hidden><label>Mobile number</label><input id=\"mobile\" placeholder=\"+91 98765 43210\"><div class=\"otp\" id=\"otpInputs\"></div></div><p class=\"err\" id=\"err\"></p><button class=\"main\" id=\"mainBtn\">Sign in →</button><p class=\"foot\">New here? <a href=\"#\">Create account</a></p></form></main>"
   },
   {
    "name": "style.css",
    "lang": "css",
    "code": "body{margin:0;min-height:100vh;display:grid;place-items:center;background:#eef2ff;font-family:Inter,system-ui;padding:20px}main{display:grid;grid-template-columns:1fr 1fr;width:min(900px,100%);background:white;border-radius:28px;overflow:hidden;box-shadow:0 28px 70px rgba(37,99,235,.16)}@media(max-width:760px){main{grid-template-columns:1fr}.brand{display:none}}.brand{background:linear-gradient(160deg,#2563eb,#7c3aed);color:white;padding:44px}.brand .logo{font-size:2.4rem}.brand h1{font-size:2.3rem;line-height:1.15}.brand p{color:#dbeafe;line-height:1.65}.points{display:grid;gap:10px;margin-top:26px;font-weight:800}.form{padding:36px}.tabs{display:flex;background:#eff6ff;border-radius:999px;padding:5px;margin-bottom:22px}.tabs button{flex:1;border:0;background:transparent;border-radius:999px;padding:11px;font-weight:900;cursor:pointer;color:#2563eb}.tabs button.active{background:#2563eb;color:white}label{display:block;font-weight:800;font-size:.8rem;margin:15px 0 6px}input{width:100%;padding:13px;border:1.5px solid #bfdbfe;border-radius:12px;font-size:1rem}.otp{display:flex;gap:8px;margin-top:12px}.otp input{flex:1;text-align:center;font-weight:900;padding:13px 0}.err{color:#be123c;min-height:20px;font-weight:700}button.main{width:100%;border:0;border-radius:999px;padding:15px;background:#2563eb;color:white;font-weight:900;cursor:pointer;margin-top:8px}.foot{text-align:center;color:#64748b;margin-top:16px}.foot a{color:#2563eb;font-weight:800}"
   },
   {
    "name": "script.js",
    "lang": "js",
    "code": "var mode='pw';\ndocument.querySelectorAll('.tabs button').forEach(function(b){b.onclick=function(){mode=b.dataset.tab;document.querySelectorAll('.tabs button').forEach(function(x){x.classList.toggle('active',x===b)});pwPane.hidden=mode!=='pw';otpPane.hidden=mode!=='otp';mainBtn.textContent=mode==='pw'?'Sign in →':'Send OTP →';err.textContent='';};});\nvar otp=document.getElementById('otpInputs'),boxes=[];\nfor(var i=0;i<4;i++){var inp=document.createElement('input');inp.maxLength=1;inp.inputMode='numeric';inp.oninput=function(){this.value=this.value.replace(/[^0-9]/g,'');var idx=boxes.indexOf(this);if(this.value&&idx<3)boxes[idx+1].focus();};otp.appendChild(inp);boxes.push(inp);}\ndocument.getElementById('f').addEventListener('submit',function(e){e.preventDefault();err.textContent='';\n if(mode==='pw'){if(!/^[^\\s@]+@[^\\s@]+\\.[^\\s@]+$/.test(email.value.trim())){err.textContent='Enter a valid email.';return;}if(password.value.length<8){err.textContent='Password needs 8+ characters.';return;}mainBtn.textContent='✓ Signed in (demo)';}\n else{if(mobile.value.trim().length<10){err.textContent='Enter a valid mobile number.';return;}var code=boxes.map(function(b){return b.value}).join('');mainBtn.textContent='✓ OTP sent (demo code 1234)';}});"
   }
  ],
  "howto": "Two auth methods, one card. Demo OTP is 1234 — replace with your SMS provider call.",
  "featured": true
 },
 {
  "id": "pricing-dark",
  "title": "Dark Pricing (Gold)",
  "category": "Commerce UI",
  "desc": "Premium dark pricing tiers with gold highlights — matches the original Khazana vibe.",
  "icon": "👑",
  "difficulty": "Beginner",
  "tags": [
   "pricing",
   "dark",
   "gold",
   "premium"
  ],
  "stacks": [
   "html"
  ],
  "preview": "<!DOCTYPE html><html lang=\"en\"><head><meta charset=\"UTF-8\"><meta name=\"viewport\" content=\"width=device-width, initial-scale=1.0\"><style>body{margin:0;font-family:Inter,system-ui;background:radial-gradient(640px 380px at 50% 0%,#3b2a10,transparent 65%),#14100a;color:#f5ead9;padding:52px 20px;text-align:center}.kick{color:#f59e0b;font-weight:900;letter-spacing:.2em;font-size:.78rem}h1{color:white;margin:8px 0 32px}.grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(235px,1fr));gap:16px;max-width:940px;margin:auto}.card{background:#1e1a14;border:1px solid #3f3423;border-radius:22px;padding:28px;text-align:left}.card.hot{border:2px solid #f59e0b;transform:scale(1.03);background:#241a0d}.name{color:#fbbf24;font-weight:900;letter-spacing:.08em}.price{font-size:2.2rem;font-weight:900;color:white;margin:10px 0}.card ul{list-style:none;padding:0;color:#d6d3d1;line-height:2}.card ul li:before{content:\"✓ \";color:#f59e0b;font-weight:900}.card button{width:100%;margin-top:16px;border:1.5px solid #f59e0b;background:transparent;color:#fbd38d;border-radius:999px;padding:13px;font-weight:900;cursor:pointer}.card.hot button{background:#f59e0b;color:#1c1206}</style></head><body><main><p class=\"kick\">PRICING</p><h1>Invest in your speed</h1><div class=\"grid\" id=\"grid\"></div></main><script>var plans=[['STARTER',0,['3 projects','Community support']],['PRO',499,['Unlimited projects','Priority support','Custom domain']],['TEAM',1499,['Everything in Pro','10 seats','SSO']]];\nplans.forEach(function(p,i){var d=document.createElement('div');d.className='card'+(i===1?' hot':'');d.innerHTML='<div class=\"name\">'+p[0]+(i===1?' ★':'')+'</div><div class=\"price\">₹'+p[1]+'<small style=\"font-size:.9rem;color:#a8a29e\">/mo</small></div><ul>'+p[2].map(function(x){return '<li>'+x+'</li>'}).join('')+'</ul><button>Choose '+p[0].charAt(0)+p[0].slice(1).toLowerCase()+'</button>';grid.appendChild(d);});</script></body></html>",
  "previewHeight": 560,
  "files": [
   {
    "name": "index.html",
    "lang": "html",
    "code": "<body><main><p class=\"kick\">PRICING</p><h1>Invest in your speed</h1><div class=\"grid\" id=\"grid\"></div></main>"
   },
   {
    "name": "style.css",
    "lang": "css",
    "code": "body{margin:0;font-family:Inter,system-ui;background:radial-gradient(640px 380px at 50% 0%,#3b2a10,transparent 65%),#14100a;color:#f5ead9;padding:52px 20px;text-align:center}.kick{color:#f59e0b;font-weight:900;letter-spacing:.2em;font-size:.78rem}h1{color:white;margin:8px 0 32px}.grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(235px,1fr));gap:16px;max-width:940px;margin:auto}.card{background:#1e1a14;border:1px solid #3f3423;border-radius:22px;padding:28px;text-align:left}.card.hot{border:2px solid #f59e0b;transform:scale(1.03);background:#241a0d}.name{color:#fbbf24;font-weight:900;letter-spacing:.08em}.price{font-size:2.2rem;font-weight:900;color:white;margin:10px 0}.card ul{list-style:none;padding:0;color:#d6d3d1;line-height:2}.card ul li:before{content:\"✓ \";color:#f59e0b;font-weight:900}.card button{width:100%;margin-top:16px;border:1.5px solid #f59e0b;background:transparent;color:#fbd38d;border-radius:999px;padding:13px;font-weight:900;cursor:pointer}.card.hot button{background:#f59e0b;color:#1c1206}"
   },
   {
    "name": "script.js",
    "lang": "js",
    "code": "var plans=[['STARTER',0,['3 projects','Community support']],['PRO',499,['Unlimited projects','Priority support','Custom domain']],['TEAM',1499,['Everything in Pro','10 seats','SSO']]];\nplans.forEach(function(p,i){var d=document.createElement('div');d.className='card'+(i===1?' hot':'');d.innerHTML='<div class=\"name\">'+p[0]+(i===1?' ★':'')+'</div><div class=\"price\">₹'+p[1]+'<small style=\"font-size:.9rem;color:#a8a29e\">/mo</small></div><ul>'+p[2].map(function(x){return '<li>'+x+'</li>'}).join('')+'</ul><button>Choose '+p[0].charAt(0)+p[0].slice(1).toLowerCase()+'</button>';grid.appendChild(d);});"
   }
  ],
  "howto": "Dark sibling of the light pricing snippet — same structure, premium palette.",
  "featured": false
 },
 {
  "id": "ecommerce-product-page",
  "title": "Product Detail Page",
  "category": "Commerce UI",
  "desc": "Image panel, size/color selectors, quantity and price summary — a mini product page.",
  "icon": "👟",
  "difficulty": "Intermediate",
  "tags": [
   "ecommerce",
   "product",
   "detail",
   "shop"
  ],
  "stacks": [
   "html"
  ],
  "preview": "<!DOCTYPE html><html lang=\"en\"><head><meta charset=\"UTF-8\"><meta name=\"viewport\" content=\"width=device-width, initial-scale=1.0\"><style>body{margin:0;font-family:Inter,system-ui;background:#f8fafc;color:#0f172a;padding:30px}main{max-width:920px;margin:auto;display:grid;grid-template-columns:1fr 1fr;gap:26px}@media(max-width:760px){main{grid-template-columns:1fr}}.media{height:420px;border-radius:26px;display:grid;place-items:center;font-size:8rem;background:linear-gradient(140deg,#dbeafe,#fae8ff);transition:.2s}.tag{background:#111827;color:#fde68a;border-radius:999px;padding:6px 12px;font-size:.72rem;font-weight:900;letter-spacing:.1em}h1{margin:14px 0 6px}.stars{color:#f59e0b;font-weight:800}.stars span{color:#64748b;font-weight:600}.desc{color:#475569;line-height:1.65}label{display:block;font-weight:800;font-size:.82rem;margin:18px 0 8px}.swatches,.sizes{display:flex;gap:9px;flex-wrap:wrap}.swatches button{width:38px;height:38px;border-radius:50%;border:3px solid transparent;cursor:pointer}.swatches button.active{border-color:#0f172a}.sizes button{border:1.5px solid #cbd5e1;background:white;border-radius:11px;padding:11px 16px;font-weight:900;cursor:pointer}.sizes button.active{background:#0f172a;color:white}.row{display:flex;justify-content:space-between;align-items:center;margin:22px 0}.price{font-size:1.8rem;font-weight:900}.qty{display:flex;gap:12px;align-items:center}.qty button{width:40px;height:40px;border-radius:50%;border:0;background:#e2e8f0;font-size:1.2rem;font-weight:900;cursor:pointer}.buy{width:100%;border:0;border-radius:999px;padding:17px;background:#0f172a;color:white;font-weight:900;font-size:1.05rem;cursor:pointer}#msg{color:#059669;font-weight:800;text-align:center;min-height:22px}</style></head><body><main><div class=\"media\" id=\"media\">👟</div><section><span class=\"tag\">BESTSELLER</span><h1>Velocity Runner X2</h1><p class=\"stars\">★★★★★ <span>4.8 (2,340 reviews)</span></p><p class=\"desc\">Feather-light knit upper, responsive foam midsole, all-day comfort.</p><label>Color</label><div class=\"swatches\" id=\"colors\"></div><label>Size (UK)</label><div class=\"sizes\" id=\"sizes\"></div><div class=\"row\"><span class=\"price\" id=\"price\">₹4,999</span><div class=\"qty\"><button id=\"minus\">−</button><b id=\"qty\">1</b><button id=\"plus\">+</button></div></div><button class=\"buy\" id=\"buy\">Add to cart · <span id=\"total\">₹4,999</span></button><p id=\"msg\"></p></section></main><script>var priceNow=4999,qtyN=1;\n[['#2563eb','Blue'],['#dc2626','Red'],['#111827','Black'],['#f59e0b','Gold']].forEach(function(c,i){var b=document.createElement('button');b.style.background=c[0];b.title=c[1];if(i===0)b.className='active';b.onclick=function(){document.querySelectorAll('.swatches button').forEach(function(x){x.classList.remove('active')});b.classList.add('active');media.style.background='linear-gradient(140deg,'+c[0]+'55,#fae8ff)';};colors.appendChild(b);});\n[7,8,9,10,11].forEach(function(s,i){var b=document.createElement('button');b.textContent=s;if(s===9)b.className='active';b.onclick=function(){document.querySelectorAll('.sizes button').forEach(function(x){x.classList.remove('active')});b.classList.add('active');};sizes.appendChild(b);});\nfunction paint(){qty.textContent=qtyN;total.textContent='₹'+(priceNow*qtyN).toLocaleString('en-IN');}\ndocument.getElementById('plus').onclick=function(){qtyN=Math.min(9,qtyN+1);paint();};\ndocument.getElementById('minus').onclick=function(){qtyN=Math.max(1,qtyN-1);paint();};\nbuy.onclick=function(){msg.textContent='✓ Added '+qtyN+' shoe(s) to cart';};\npaint();</script></body></html>",
  "previewHeight": 640,
  "files": [
   {
    "name": "index.html",
    "lang": "html",
    "code": "<body><main><div class=\"media\" id=\"media\">👟</div><section><span class=\"tag\">BESTSELLER</span><h1>Velocity Runner X2</h1><p class=\"stars\">★★★★★ <span>4.8 (2,340 reviews)</span></p><p class=\"desc\">Feather-light knit upper, responsive foam midsole, all-day comfort.</p><label>Color</label><div class=\"swatches\" id=\"colors\"></div><label>Size (UK)</label><div class=\"sizes\" id=\"sizes\"></div><div class=\"row\"><span class=\"price\" id=\"price\">₹4,999</span><div class=\"qty\"><button id=\"minus\">−</button><b id=\"qty\">1</b><button id=\"plus\">+</button></div></div><button class=\"buy\" id=\"buy\">Add to cart · <span id=\"total\">₹4,999</span></button><p id=\"msg\"></p></section></main>"
   },
   {
    "name": "style.css",
    "lang": "css",
    "code": "body{margin:0;font-family:Inter,system-ui;background:#f8fafc;color:#0f172a;padding:30px}main{max-width:920px;margin:auto;display:grid;grid-template-columns:1fr 1fr;gap:26px}@media(max-width:760px){main{grid-template-columns:1fr}}.media{height:420px;border-radius:26px;display:grid;place-items:center;font-size:8rem;background:linear-gradient(140deg,#dbeafe,#fae8ff);transition:.2s}.tag{background:#111827;color:#fde68a;border-radius:999px;padding:6px 12px;font-size:.72rem;font-weight:900;letter-spacing:.1em}h1{margin:14px 0 6px}.stars{color:#f59e0b;font-weight:800}.stars span{color:#64748b;font-weight:600}.desc{color:#475569;line-height:1.65}label{display:block;font-weight:800;font-size:.82rem;margin:18px 0 8px}.swatches,.sizes{display:flex;gap:9px;flex-wrap:wrap}.swatches button{width:38px;height:38px;border-radius:50%;border:3px solid transparent;cursor:pointer}.swatches button.active{border-color:#0f172a}.sizes button{border:1.5px solid #cbd5e1;background:white;border-radius:11px;padding:11px 16px;font-weight:900;cursor:pointer}.sizes button.active{background:#0f172a;color:white}.row{display:flex;justify-content:space-between;align-items:center;margin:22px 0}.price{font-size:1.8rem;font-weight:900}.qty{display:flex;gap:12px;align-items:center}.qty button{width:40px;height:40px;border-radius:50%;border:0;background:#e2e8f0;font-size:1.2rem;font-weight:900;cursor:pointer}.buy{width:100%;border:0;border-radius:999px;padding:17px;background:#0f172a;color:white;font-weight:900;font-size:1.05rem;cursor:pointer}#msg{color:#059669;font-weight:800;text-align:center;min-height:22px}"
   },
   {
    "name": "script.js",
    "lang": "js",
    "code": "var priceNow=4999,qtyN=1;\n[['#2563eb','Blue'],['#dc2626','Red'],['#111827','Black'],['#f59e0b','Gold']].forEach(function(c,i){var b=document.createElement('button');b.style.background=c[0];b.title=c[1];if(i===0)b.className='active';b.onclick=function(){document.querySelectorAll('.swatches button').forEach(function(x){x.classList.remove('active')});b.classList.add('active');media.style.background='linear-gradient(140deg,'+c[0]+'55,#fae8ff)';};colors.appendChild(b);});\n[7,8,9,10,11].forEach(function(s,i){var b=document.createElement('button');b.textContent=s;if(s===9)b.className='active';b.onclick=function(){document.querySelectorAll('.sizes button').forEach(function(x){x.classList.remove('active')});b.classList.add('active');};sizes.appendChild(b);});\nfunction paint(){qty.textContent=qtyN;total.textContent='₹'+(priceNow*qtyN).toLocaleString('en-IN');}\ndocument.getElementById('plus').onclick=function(){qtyN=Math.min(9,qtyN+1);paint();};\ndocument.getElementById('minus').onclick=function(){qtyN=Math.max(1,qtyN-1);paint();};\nbuy.onclick=function(){msg.textContent='✓ Added '+qtyN+' shoe(s) to cart';};\npaint();"
   }
  ],
  "howto": "Variant state (color/size/qty) drives the total — wire Add-to-cart to your cart API/context.",
  "featured": true
 },
 {
  "id": "file-upload-progress",
  "title": "Upload with Progress Bar",
  "category": "Forms & Inputs",
  "desc": "Simulated chunked upload with per-file progress, pause-free simplicity and status pills.",
  "icon": "📤",
  "difficulty": "Intermediate",
  "tags": [
   "upload",
   "progress",
   "files",
   "ui"
  ],
  "stacks": [
   "html"
  ],
  "preview": "<!DOCTYPE html><html lang=\"en\"><head><meta charset=\"UTF-8\"><meta name=\"viewport\" content=\"width=device-width, initial-scale=1.0\"><style>body{margin:0;font-family:Inter,system-ui;background:#f0fdf4;color:#14532d;padding:32px}main{max-width:760px;margin:auto;text-align:center}.zone{display:block;border:3px dashed #86efac;background:white;border-radius:22px;padding:44px;cursor:pointer;font-weight:900}.zone:hover{background:#f0fdf4}.item{background:white;border:1px solid #bbf7d0;border-radius:16px;padding:15px;margin-top:12px;text-align:left}.item .top{display:flex;justify-content:space-between;font-weight:800}.bar{height:9px;background:#dcfce7;border-radius:99px;overflow:hidden;margin-top:9px}.bar i{display:block;height:100%;width:0;background:#16a34a;transition:width .12s}.item small{color:#64748b}</style></head><body><main><h1>Upload files</h1><label class=\"zone\" id=\"zone\">⬆ Drop files or click<input type=\"file\" id=\"file\" multiple hidden></label><div id=\"list\"></div></main><script>function addFiles(list){Array.from(list).forEach(function(f){var d=document.createElement('div');d.className='item';d.innerHTML='<div class=\"top\"><span></span><span class=\"pct\">0%</span></div><div class=\"bar\"><i></i></div><small></small>';d.querySelector('.top span').textContent=f.name;d.querySelector('small').textContent=Math.max(1,Math.round(f.size/1024))+' KB';listEl.appendChild(d);\nvar fillEl=d.querySelector('.bar i'),pct=d.querySelector('.pct'),p=0;\nvar timer=setInterval(function(){p=Math.min(100,p+Math.random()*16);fillEl.style.width=p+'%';pct.textContent=Math.round(p)+'%';if(p>=100){clearInterval(timer);pct.textContent='Done ✓';}},160);});}\nvar listEl=document.getElementById('list');\nzone.addEventListener('dragover',function(e){e.preventDefault();zone.style.borderColor='#16a34a';});\nzone.addEventListener('dragleave',function(){zone.style.borderColor='';});\nzone.addEventListener('drop',function(e){e.preventDefault();zone.style.borderColor='';addFiles(e.dataTransfer.files);});\nfile.addEventListener('change',function(){addFiles(file.files);});</script></body></html>",
  "previewHeight": 560,
  "files": [
   {
    "name": "index.html",
    "lang": "html",
    "code": "<body><main><h1>Upload files</h1><label class=\"zone\" id=\"zone\">⬆ Drop files or click<input type=\"file\" id=\"file\" multiple hidden></label><div id=\"list\"></div></main>"
   },
   {
    "name": "style.css",
    "lang": "css",
    "code": "body{margin:0;font-family:Inter,system-ui;background:#f0fdf4;color:#14532d;padding:32px}main{max-width:760px;margin:auto;text-align:center}.zone{display:block;border:3px dashed #86efac;background:white;border-radius:22px;padding:44px;cursor:pointer;font-weight:900}.zone:hover{background:#f0fdf4}.item{background:white;border:1px solid #bbf7d0;border-radius:16px;padding:15px;margin-top:12px;text-align:left}.item .top{display:flex;justify-content:space-between;font-weight:800}.bar{height:9px;background:#dcfce7;border-radius:99px;overflow:hidden;margin-top:9px}.bar i{display:block;height:100%;width:0;background:#16a34a;transition:width .12s}.item small{color:#64748b}"
   },
   {
    "name": "script.js",
    "lang": "js",
    "code": "function addFiles(list){Array.from(list).forEach(function(f){var d=document.createElement('div');d.className='item';d.innerHTML='<div class=\"top\"><span></span><span class=\"pct\">0%</span></div><div class=\"bar\"><i></i></div><small></small>';d.querySelector('.top span').textContent=f.name;d.querySelector('small').textContent=Math.max(1,Math.round(f.size/1024))+' KB';listEl.appendChild(d);\nvar fillEl=d.querySelector('.bar i'),pct=d.querySelector('.pct'),p=0;\nvar timer=setInterval(function(){p=Math.min(100,p+Math.random()*16);fillEl.style.width=p+'%';pct.textContent=Math.round(p)+'%';if(p>=100){clearInterval(timer);pct.textContent='Done ✓';}},160);});}\nvar listEl=document.getElementById('list');\nzone.addEventListener('dragover',function(e){e.preventDefault();zone.style.borderColor='#16a34a';});\nzone.addEventListener('dragleave',function(){zone.style.borderColor='';});\nzone.addEventListener('drop',function(e){e.preventDefault();zone.style.borderColor='';addFiles(e.dataTransfer.files);});\nfile.addEventListener('change',function(){addFiles(file.files);});"
   }
  ],
  "howto": "Demo simulates progress — swap the timer for XMLHttpRequest upload.onprogress in production.",
  "featured": false
 },
 {
  "id": "todo-advanced",
  "title": "Todo with Priority & Due Dates",
  "category": "Full Mini Apps",
  "desc": "Priority badges, due-date chips, filters and completion stats on a persistent todo list.",
  "icon": "✅",
  "difficulty": "Intermediate",
  "tags": [
   "todo",
   "priority",
   "productivity",
   "localstorage"
  ],
  "stacks": [
   "html"
  ],
  "preview": "<!DOCTYPE html><html lang=\"en\"><head><meta charset=\"UTF-8\"><meta name=\"viewport\" content=\"width=device-width, initial-scale=1.0\"><style>body{margin:0;font-family:Inter,system-ui;background:#f8fafc;color:#0f172a;padding:28px}main{max-width:800px;margin:auto}#form{display:flex;gap:9px;flex-wrap:wrap}#form input,#form select{padding:13px;border:1.5px solid #cbd5e1;border-radius:12px;font-size:1rem;background:white}#form input[type=text]{flex:1;min-width:180px}#form button{border:0;border-radius:12px;background:#0f172a;color:white;font-weight:900;padding:0 22px;cursor:pointer}.filters{display:flex;gap:8px;margin:18px 0;flex-wrap:wrap}.filters button{border:1px solid #cbd5e1;background:white;border-radius:999px;padding:9px 15px;font-weight:800;cursor:pointer}.filters button.active{background:#0f172a;color:white}ul{list-style:none;padding:0;display:grid;gap:10px}.task{display:flex;gap:11px;align-items:center;background:white;border:1px solid #e2e8f0;border-radius:15px;padding:14px 16px}.task .grow{flex:1}.task.done .grow{text-decoration:line-through;color:#94a3b8}.badge{border-radius:999px;padding:4px 10px;font-size:.72rem;font-weight:900}.High{background:#fee2e2;color:#991b1b}.Medium{background:#fef3c7;color:#92400e}.Low{background:#dcfce7;color:#166534}.due{color:#64748b;font-size:.83rem;font-weight:700}.task button{border:0;background:#fee2e2;color:#991b1b;border-radius:10px;padding:8px 11px;font-weight:900;cursor:pointer}#stats{font-weight:800;color:#475569}</style></head><body><main><h1>🎯 Priority Tasks</h1><form id=\"form\"><input id=\"title\" placeholder=\"Task title…\"><select id=\"priority\"><option>High</option><option selected>Medium</option><option>Low</option></select><input type=\"date\" id=\"due\"><button>Add</button></form><div class=\"filters\" id=\"filters\"></div><ul id=\"list\"></ul><p id=\"stats\"></p></main><script>var tasks=JSON.parse(localStorage.getItem('todoAdv')||'null')||[{t:'Finish project README',p:'High',due:'Today',done:false},{t:'Revise DSA patterns',p:'Medium',due:'Tomorrow',done:false},{t:'Water plants',p:'Low',due:'',done:true}];\nvar filter='all';\nfunction save(){localStorage.setItem('todoAdv',JSON.stringify(tasks))}\nfunction render(){list.innerHTML='';var shown=tasks.filter(function(t){return filter==='all'||(filter==='done'?t.done:!t.done)});\nshown.forEach(function(t){var li=document.createElement('li');li.className='task'+(t.done?' done':'');var cb=document.createElement('input');cb.type='checkbox';cb.checked=t.done;cb.onchange=function(){t.done=cb.checked;save();render();};\nvar grow=document.createElement('span');grow.className='grow';grow.textContent=t.t;\nvar badge=document.createElement('span');badge.className='badge '+t.p;badge.textContent=t.p;\nvar due=document.createElement('span');due.className='due';due.textContent=t.due||'';\nvar del=document.createElement('button');del.textContent='✕';del.onclick=function(){tasks=tasks.filter(function(x){return x!==t});save();render();};\nli.append(cb,grow,badge,due,del);list.appendChild(li);});\nvar doneCount=tasks.filter(function(t){return t.done}).length;\nstats.textContent=tasks.length?('Done '+doneCount+' / '+tasks.length+' · '+Math.round(doneCount/tasks.length*100)+'% complete'):'No tasks yet.';}\n['all','active','done'].forEach(function(f){var b=document.createElement('button');b.textContent=f;b.className=f===filter?'active':'';b.onclick=function(){filter=f;document.querySelectorAll('.filters button').forEach(function(x){x.classList.toggle('active',x===b)});render();};filters.appendChild(b);});\ndocument.getElementById('form').onsubmit=function(e){e.preventDefault();var v=title.value.trim();if(!v)return;var dueTxt=due.value?new Date(due.value+'T00:00').toLocaleDateString('en-IN',{day:'numeric',month:'short'}):'';tasks.unshift({t:v,p:priority.value,due:dueTxt,done:false});title.value='';due.value='';save();render();};\nrender();</script></body></html>",
  "previewHeight": 600,
  "files": [
   {
    "name": "index.html",
    "lang": "html",
    "code": "<body><main><h1>🎯 Priority Tasks</h1><form id=\"form\"><input id=\"title\" placeholder=\"Task title…\"><select id=\"priority\"><option>High</option><option selected>Medium</option><option>Low</option></select><input type=\"date\" id=\"due\"><button>Add</button></form><div class=\"filters\" id=\"filters\"></div><ul id=\"list\"></ul><p id=\"stats\"></p></main>"
   },
   {
    "name": "style.css",
    "lang": "css",
    "code": "body{margin:0;font-family:Inter,system-ui;background:#f8fafc;color:#0f172a;padding:28px}main{max-width:800px;margin:auto}#form{display:flex;gap:9px;flex-wrap:wrap}#form input,#form select{padding:13px;border:1.5px solid #cbd5e1;border-radius:12px;font-size:1rem;background:white}#form input[type=text]{flex:1;min-width:180px}#form button{border:0;border-radius:12px;background:#0f172a;color:white;font-weight:900;padding:0 22px;cursor:pointer}.filters{display:flex;gap:8px;margin:18px 0;flex-wrap:wrap}.filters button{border:1px solid #cbd5e1;background:white;border-radius:999px;padding:9px 15px;font-weight:800;cursor:pointer}.filters button.active{background:#0f172a;color:white}ul{list-style:none;padding:0;display:grid;gap:10px}.task{display:flex;gap:11px;align-items:center;background:white;border:1px solid #e2e8f0;border-radius:15px;padding:14px 16px}.task .grow{flex:1}.task.done .grow{text-decoration:line-through;color:#94a3b8}.badge{border-radius:999px;padding:4px 10px;font-size:.72rem;font-weight:900}.High{background:#fee2e2;color:#991b1b}.Medium{background:#fef3c7;color:#92400e}.Low{background:#dcfce7;color:#166534}.due{color:#64748b;font-size:.83rem;font-weight:700}.task button{border:0;background:#fee2e2;color:#991b1b;border-radius:10px;padding:8px 11px;font-weight:900;cursor:pointer}#stats{font-weight:800;color:#475569}"
   },
   {
    "name": "script.js",
    "lang": "js",
    "code": "var tasks=JSON.parse(localStorage.getItem('todoAdv')||'null')||[{t:'Finish project README',p:'High',due:'Today',done:false},{t:'Revise DSA patterns',p:'Medium',due:'Tomorrow',done:false},{t:'Water plants',p:'Low',due:'',done:true}];\nvar filter='all';\nfunction save(){localStorage.setItem('todoAdv',JSON.stringify(tasks))}\nfunction render(){list.innerHTML='';var shown=tasks.filter(function(t){return filter==='all'||(filter==='done'?t.done:!t.done)});\nshown.forEach(function(t){var li=document.createElement('li');li.className='task'+(t.done?' done':'');var cb=document.createElement('input');cb.type='checkbox';cb.checked=t.done;cb.onchange=function(){t.done=cb.checked;save();render();};\nvar grow=document.createElement('span');grow.className='grow';grow.textContent=t.t;\nvar badge=document.createElement('span');badge.className='badge '+t.p;badge.textContent=t.p;\nvar due=document.createElement('span');due.className='due';due.textContent=t.due||'';\nvar del=document.createElement('button');del.textContent='✕';del.onclick=function(){tasks=tasks.filter(function(x){return x!==t});save();render();};\nli.append(cb,grow,badge,due,del);list.appendChild(li);});\nvar doneCount=tasks.filter(function(t){return t.done}).length;\nstats.textContent=tasks.length?('Done '+doneCount+' / '+tasks.length+' · '+Math.round(doneCount/tasks.length*100)+'% complete'):'No tasks yet.';}\n['all','active','done'].forEach(function(f){var b=document.createElement('button');b.textContent=f;b.className=f===filter?'active':'';b.onclick=function(){filter=f;document.querySelectorAll('.filters button').forEach(function(x){x.classList.toggle('active',x===b)});render();};filters.appendChild(b);});\ndocument.getElementById('form').onsubmit=function(e){e.preventDefault();var v=title.value.trim();if(!v)return;var dueTxt=due.value?new Date(due.value+'T00:00').toLocaleDateString('en-IN',{day:'numeric',month:'short'}):'';tasks.unshift({t:v,p:priority.value,due:dueTxt,done:false});title.value='';due.value='';save();render();};\nrender();"
   }
  ],
  "howto": "Priority sorts visually via badges — add sort-by-priority for a real planner feel.",
  "featured": false
 },
 {
  "id": "expense-budget",
  "title": "Budget Tracker with Limits",
  "category": "Finance & Math Tools",
  "desc": "Category budgets with progress bars that warn as you approach the limit.",
  "icon": "💰",
  "difficulty": "Intermediate",
  "tags": [
   "budget",
   "expenses",
   "finance",
   "progress"
  ],
  "stacks": [
   "html"
  ],
  "preview": "<!DOCTYPE html><html lang=\"en\"><head><meta charset=\"UTF-8\"><meta name=\"viewport\" content=\"width=device-width, initial-scale=1.0\"><style>body{margin:0;font-family:Inter,system-ui;background:#fffbeb;color:#451a03;padding:28px}main{max-width:820px;margin:auto}h1{margin-top:0}#form{display:flex;gap:9px;flex-wrap:wrap}#form input,#form select{padding:13px;border:1.5px solid #fde68a;border-radius:12px;font-size:1rem;background:white}#form input:first-child{flex:1;min-width:180px}#form button{border:0;border-radius:12px;background:#451a03;color:#fde68a;font-weight:900;padding:0 22px;cursor:pointer}.brow{background:white;border:1px solid #fde68a;border-radius:16px;padding:15px;margin-top:12px}.brow .top{display:flex;justify-content:space-between;font-weight:900}.bar{height:11px;background:#fef3c7;border-radius:99px;overflow:hidden;margin-top:9px}.bar i{display:block;height:100%;transition:.3s}ul{list-style:none;padding:0}.item{display:flex;justify-content:space-between;background:white;border:1px solid #fde68a;border-radius:13px;padding:12px 15px;margin-top:9px}.item button{border:0;background:#fee2e2;color:#991b1b;border-radius:9px;padding:6px 10px;font-weight:900;cursor:pointer}#total{font-size:1.15rem;font-weight:900}</style></head><body><main><h1>💰 Monthly Budget</h1><form id=\"form\"><input id=\"title\" placeholder=\"Expense name…\"><input id=\"amount\" type=\"number\" min=\"1\" placeholder=\"₹ Amount\"><select id=\"cat\"><option>Food</option><option>Travel</option><option>Shopping</option><option>Bills</option></select><button>Add</button></form><div id=\"bars\"></div><p id=\"total\"></p><ul id=\"list\"></ul></main><script>var limits={Food:6000,Travel:3000,Shopping:4000,Bills:5000},colors={Food:'#ef4444',Travel:'#3b82f6',Shopping:'#ec4899',Bills:'#f59e0b'};\nvar items=JSON.parse(localStorage.getItem('budgetDemo')||'null')||[{t:'Groceries',a:1450,c:'Food'},{t:'Metro card',a:600,c:'Travel'},{t:'Headphones',a:2999,c:'Shopping'}];\nfunction save(){localStorage.setItem('budgetDemo',JSON.stringify(items))}\nfunction render(){var spent={};Object.keys(limits).forEach(function(k){spent[k]=0});items.forEach(function(i){spent[i.c]=(spent[i.c]||0)+i.a;});\nbars.innerHTML=Object.keys(limits).map(function(k){var pct=Math.min(100,Math.round(spent[k]/limits[k]*100));var col=pct>=100?'#dc2626':pct>=80?'#f59e0b':colors[k];return '<div class=\"brow\"><div class=\"top\"><span>'+k+'</span><span>₹'+spent[k].toLocaleString('en-IN')+' / ₹'+limits[k].toLocaleString('en-IN')+' · '+pct+'%</span></div><div class=\"bar\"><i style=\"width:'+pct+'%;background:'+col+'\"></i></div></div>'}).join('');\nvar tot=items.reduce(function(s,i){return s+i.a},0);var limTotal=Object.values(limits).reduce(function(a,b){return a+b},0);\ntotal.textContent='Total spent ₹'+tot.toLocaleString('en-IN')+' of ₹'+limTotal.toLocaleString('en-IN')+' budget';\nlist.innerHTML='';items.forEach(function(it){var d=document.createElement('li');d.className='item';d.innerHTML='<span><b></b> · '+it.c+'</span><span>₹'+it.a.toLocaleString('en-IN')+' <button>✕</button></span>';d.querySelector('b').textContent=it.t;d.querySelector('button').onclick=function(){items=items.filter(function(x){return x!==it});save();render();};list.appendChild(d);});}\ndocument.getElementById('form').onsubmit=function(e){e.preventDefault();var v=title.value.trim(),amt=Number(amount.value);if(!v||!amt)return;items.unshift({t:v,a:amt,c:cat.value});title.value='';amount.value='';save();render();};\nrender();</script></body></html>",
  "previewHeight": 640,
  "files": [
   {
    "name": "index.html",
    "lang": "html",
    "code": "<body><main><h1>💰 Monthly Budget</h1><form id=\"form\"><input id=\"title\" placeholder=\"Expense name…\"><input id=\"amount\" type=\"number\" min=\"1\" placeholder=\"₹ Amount\"><select id=\"cat\"><option>Food</option><option>Travel</option><option>Shopping</option><option>Bills</option></select><button>Add</button></form><div id=\"bars\"></div><p id=\"total\"></p><ul id=\"list\"></ul></main>"
   },
   {
    "name": "style.css",
    "lang": "css",
    "code": "body{margin:0;font-family:Inter,system-ui;background:#fffbeb;color:#451a03;padding:28px}main{max-width:820px;margin:auto}h1{margin-top:0}#form{display:flex;gap:9px;flex-wrap:wrap}#form input,#form select{padding:13px;border:1.5px solid #fde68a;border-radius:12px;font-size:1rem;background:white}#form input:first-child{flex:1;min-width:180px}#form button{border:0;border-radius:12px;background:#451a03;color:#fde68a;font-weight:900;padding:0 22px;cursor:pointer}.brow{background:white;border:1px solid #fde68a;border-radius:16px;padding:15px;margin-top:12px}.brow .top{display:flex;justify-content:space-between;font-weight:900}.bar{height:11px;background:#fef3c7;border-radius:99px;overflow:hidden;margin-top:9px}.bar i{display:block;height:100%;transition:.3s}ul{list-style:none;padding:0}.item{display:flex;justify-content:space-between;background:white;border:1px solid #fde68a;border-radius:13px;padding:12px 15px;margin-top:9px}.item button{border:0;background:#fee2e2;color:#991b1b;border-radius:9px;padding:6px 10px;font-weight:900;cursor:pointer}#total{font-size:1.15rem;font-weight:900}"
   },
   {
    "name": "script.js",
    "lang": "js",
    "code": "var limits={Food:6000,Travel:3000,Shopping:4000,Bills:5000},colors={Food:'#ef4444',Travel:'#3b82f6',Shopping:'#ec4899',Bills:'#f59e0b'};\nvar items=JSON.parse(localStorage.getItem('budgetDemo')||'null')||[{t:'Groceries',a:1450,c:'Food'},{t:'Metro card',a:600,c:'Travel'},{t:'Headphones',a:2999,c:'Shopping'}];\nfunction save(){localStorage.setItem('budgetDemo',JSON.stringify(items))}\nfunction render(){var spent={};Object.keys(limits).forEach(function(k){spent[k]=0});items.forEach(function(i){spent[i.c]=(spent[i.c]||0)+i.a;});\nbars.innerHTML=Object.keys(limits).map(function(k){var pct=Math.min(100,Math.round(spent[k]/limits[k]*100));var col=pct>=100?'#dc2626':pct>=80?'#f59e0b':colors[k];return '<div class=\"brow\"><div class=\"top\"><span>'+k+'</span><span>₹'+spent[k].toLocaleString('en-IN')+' / ₹'+limits[k].toLocaleString('en-IN')+' · '+pct+'%</span></div><div class=\"bar\"><i style=\"width:'+pct+'%;background:'+col+'\"></i></div></div>'}).join('');\nvar tot=items.reduce(function(s,i){return s+i.a},0);var limTotal=Object.values(limits).reduce(function(a,b){return a+b},0);\ntotal.textContent='Total spent ₹'+tot.toLocaleString('en-IN')+' of ₹'+limTotal.toLocaleString('en-IN')+' budget';\nlist.innerHTML='';items.forEach(function(it){var d=document.createElement('li');d.className='item';d.innerHTML='<span><b></b> · '+it.c+'</span><span>₹'+it.a.toLocaleString('en-IN')+' <button>✕</button></span>';d.querySelector('b').textContent=it.t;d.querySelector('button').onclick=function(){items=items.filter(function(x){return x!==it});save();render();};list.appendChild(d);});}\ndocument.getElementById('form').onsubmit=function(e){e.preventDefault();var v=title.value.trim(),amt=Number(amount.value);if(!v||!amt)return;items.unshift({t:v,a:amt,c:cat.value});title.value='';amount.value='';save();render();};\nrender();"
   }
  ],
  "howto": "Limits object drives bars + warnings (amber ≥80%, red ≥100%). Persist items in localStorage.",
  "featured": false
 },
 {
  "id": "stopwatch-pro",
  "title": "Stopwatch Pro with Splits",
  "category": "Productivity Tools",
  "desc": "Lap table with fastest/slowest highlighting — built for runners and lab timing.",
  "icon": "🏁",
  "difficulty": "Intermediate",
  "tags": [
   "stopwatch",
   "laps",
   "timer",
   "sports"
  ],
  "stacks": [
   "html"
  ],
  "preview": "<!DOCTYPE html><html lang=\"en\"><head><meta charset=\"UTF-8\"><meta name=\"viewport\" content=\"width=device-width, initial-scale=1.0\"><style>body{margin:0;min-height:100vh;display:grid;place-items:center;background:#0c1220;font-family:Inter,system-ui;color:#e2e8f0;padding:22px;text-align:center}.card{width:min(560px,100%);background:#141c2e;border:1px solid #26314d;border-radius:26px;padding:30px}.time{font-size:3.6rem;font-family:Consolas,monospace;font-weight:900;color:#38bdf8;margin:14px}.row{display:flex;gap:9px;justify-content:center}button{border:0;border-radius:999px;padding:13px 22px;font-weight:900;cursor:pointer}.go{background:#38bdf8;color:#082f49}.ghost{background:#26314d;color:white}table{width:100%;border-collapse:collapse;margin-top:22px;text-align:left}th,td{padding:11px 10px;border-bottom:1px solid #26314d}tr.fastest td{color:#4ade80;font-weight:900}tr.slowest td{color:#f87171;font-weight:900}#best{color:#94a3b8;font-weight:700}</style></head><body><main><div class=\"card\"><h1>🏁 Lap Timer</h1><div class=\"time\" id=\"time\">00:00.00</div><div class=\"row\"><button id=\"toggle\" class=\"go\">Start</button><button id=\"lapBtn\" class=\"ghost\">Lap</button><button id=\"resetBtn\" class=\"ghost\">Reset</button></div><table><thead><tr><th>Lap</th><th>Split</th><th>Total</th></tr></thead><tbody id=\"laps\"></tbody></table><p id=\"best\"></p></div></main><script>var startAt=null,elapsed=0,timer=null,lapsData=[],last=0;\nfunction fmt(ms){var m=Math.floor(ms/60000),s=Math.floor(ms/1000)%60,c=Math.floor(ms/10)%100;return (m<10?'0':'')+m+':'+(s<10?'0':'')+s+'.'+(c<10?'0':'')+c;}\nfunction now(){return elapsed+(startAt?Date.now()-startAt:0)}\nfunction paint(){time.textContent=fmt(now())}\ntoggle.onclick=function(){if(timer){clearInterval(timer);timer=null;elapsed=now();startAt=null;toggle.textContent='Start';}else{startAt=Date.now();timer=setInterval(paint,31);toggle.textContent='Pause';}};\nlapBtn.onclick=function(){if(!startAt&&!elapsed)return;var t=now(),split=t-last;last=t;lapsData.push(split);renderLaps();};\nfunction renderLaps(){var min=Math.min.apply(null,lapsData),max=Math.max.apply(null,lapsData);laps.innerHTML=lapsData.map(function(sp,i){var run=lapsData.slice(0,i+1).reduce(function(a,b){return a+b},0);var cls=lapsData.length>1?(sp===min?'fastest':sp===max?'slowest':''):'';return '<tr class=\"'+cls+'\"><td>Lap '+(i+1)+'</td><td>'+fmt(sp)+'</td><td>'+fmt(run)+'</td></tr>'}).join('');best.textContent=lapsData.length>1?('Fastest: '+fmt(min)+' · Slowest: '+fmt(max)):(lapsData.length?'One lap recorded — keep going!':'');}\ndocument.getElementById('resetBtn').onclick=function(){clearInterval(timer);timer=null;elapsed=0;startAt=null;last=0;lapsData=[];laps.innerHTML='';best.textContent='';toggle.textContent='Start';paint();};\npaint();</script></body></html>",
  "previewHeight": 600,
  "files": [
   {
    "name": "index.html",
    "lang": "html",
    "code": "<body><main><div class=\"card\"><h1>🏁 Lap Timer</h1><div class=\"time\" id=\"time\">00:00.00</div><div class=\"row\"><button id=\"toggle\" class=\"go\">Start</button><button id=\"lapBtn\" class=\"ghost\">Lap</button><button id=\"resetBtn\" class=\"ghost\">Reset</button></div><table><thead><tr><th>Lap</th><th>Split</th><th>Total</th></tr></thead><tbody id=\"laps\"></tbody></table><p id=\"best\"></p></div></main>"
   },
   {
    "name": "style.css",
    "lang": "css",
    "code": "body{margin:0;min-height:100vh;display:grid;place-items:center;background:#0c1220;font-family:Inter,system-ui;color:#e2e8f0;padding:22px;text-align:center}.card{width:min(560px,100%);background:#141c2e;border:1px solid #26314d;border-radius:26px;padding:30px}.time{font-size:3.6rem;font-family:Consolas,monospace;font-weight:900;color:#38bdf8;margin:14px}.row{display:flex;gap:9px;justify-content:center}button{border:0;border-radius:999px;padding:13px 22px;font-weight:900;cursor:pointer}.go{background:#38bdf8;color:#082f49}.ghost{background:#26314d;color:white}table{width:100%;border-collapse:collapse;margin-top:22px;text-align:left}th,td{padding:11px 10px;border-bottom:1px solid #26314d}tr.fastest td{color:#4ade80;font-weight:900}tr.slowest td{color:#f87171;font-weight:900}#best{color:#94a3b8;font-weight:700}"
   },
   {
    "name": "script.js",
    "lang": "js",
    "code": "var startAt=null,elapsed=0,timer=null,lapsData=[],last=0;\nfunction fmt(ms){var m=Math.floor(ms/60000),s=Math.floor(ms/1000)%60,c=Math.floor(ms/10)%100;return (m<10?'0':'')+m+':'+(s<10?'0':'')+s+'.'+(c<10?'0':'')+c;}\nfunction now(){return elapsed+(startAt?Date.now()-startAt:0)}\nfunction paint(){time.textContent=fmt(now())}\ntoggle.onclick=function(){if(timer){clearInterval(timer);timer=null;elapsed=now();startAt=null;toggle.textContent='Start';}else{startAt=Date.now();timer=setInterval(paint,31);toggle.textContent='Pause';}};\nlapBtn.onclick=function(){if(!startAt&&!elapsed)return;var t=now(),split=t-last;last=t;lapsData.push(split);renderLaps();};\nfunction renderLaps(){var min=Math.min.apply(null,lapsData),max=Math.max.apply(null,lapsData);laps.innerHTML=lapsData.map(function(sp,i){var run=lapsData.slice(0,i+1).reduce(function(a,b){return a+b},0);var cls=lapsData.length>1?(sp===min?'fastest':sp===max?'slowest':''):'';return '<tr class=\"'+cls+'\"><td>Lap '+(i+1)+'</td><td>'+fmt(sp)+'</td><td>'+fmt(run)+'</td></tr>'}).join('');best.textContent=lapsData.length>1?('Fastest: '+fmt(min)+' · Slowest: '+fmt(max)):(lapsData.length?'One lap recorded — keep going!':'');}\ndocument.getElementById('resetBtn').onclick=function(){clearInterval(timer);timer=null;elapsed=0;startAt=null;last=0;lapsData=[];laps.innerHTML='';best.textContent='';toggle.textContent='Start';paint();};\npaint();"
   }
  ],
  "howto": "Fastest/slowest auto-highlight once 2+ laps exist. Timestamps keep splits honest under tab throttling.",
  "featured": false
 },
 {
  "id": "calculator-scientific",
  "title": "Scientific Calculator",
  "category": "Finance & Math Tools",
  "desc": "Trig, roots, powers and constants with a safe tokenizer (no eval).",
  "icon": "🔬",
  "difficulty": "Advanced",
  "tags": [
   "calculator",
   "scientific",
   "math",
   "parser"
  ],
  "stacks": [
   "html"
  ],
  "preview": "<!DOCTYPE html><html lang=\"en\"><head><meta charset=\"UTF-8\"><meta name=\"viewport\" content=\"width=device-width, initial-scale=1.0\"><style>body{margin:0;min-height:100vh;display:grid;place-items:center;background:linear-gradient(135deg,#fdf4ff,#eff6ff);font-family:Inter,system-ui;padding:22px}.calc{background:white;border:1px solid #e9d5ff;border-radius:26px;padding:22px;width:min(430px,100%);box-shadow:0 24px 65px rgba(124,58,237,.16)}.display{background:#17102b;color:#c4b5fd;text-align:right;font-family:Consolas,monospace;font-size:1.7rem;padding:22px 16px;border-radius:16px;min-height:78px;overflow:hidden}.keys{display:grid;grid-template-columns:repeat(5,1fr);gap:9px;margin-top:15px}.keys button{height:54px;border-radius:14px;border:1px solid #ede9fe;background:#faf5ff;font-weight:900;cursor:pointer;font-size:.95rem}.keys button.op{background:#ede9fe;color:#6d28d9}.keys button.eq{background:linear-gradient(120deg,#8b5cf6,#ec4899);color:white}.keys button:active{transform:scale(.95)}</style></head><body><main><div class=\"calc\"><div class=\"display\" id=\"display\">0</div><div class=\"keys\" id=\"keys\"></div></div></main><script>var expr='';\nfunction tokenize(s){var tokens=[],i=0;while(i<s.length){var c=s[i];if(c===' '){i++;continue;}\n if(/[0-9.]/.test(c)){var num='';while(i<s.length&&/[0-9.]/.test(s[i]))num+=s[i++];tokens.push({t:'num',v:parseFloat(num)});continue;}\n if(/[a-zA-Z]/.test(c)){var name='';while(i<s.length&&/[a-zA-Z]/.test(s[i]))name+=s[i++];tokens.push({t:'fn',v:name});continue;}\n tokens.push({t:'op',v:c});i++;}\n return tokens;}\nfunction evaluate(s){var tokens=tokenize(s),pos=0;\n function peek(){return tokens[pos];} function next(){return tokens[pos++];}\n function parseExpr(){var v=parseTerm();while(peek()&&peek().t==='op'&&(peek().v==='+'||peek().v==='-')){var op=next().v;var r=parseTerm();v=op==='+'?v+r:v-r;}return v;}\n function parseTerm(){var v=parseUnary();while(peek()&&peek().t==='op'&&(peek().v==='*'||peek().v==='/')){var op=next().v;var r=parseUnary();if(op==='*')v*=r;else{if(r===0)throw new Error('div0');v/=r;}}return v;}\n function parseUnary(){if(peek()&&peek().t==='op'&&peek().v==='-'){next();return -parseUnary();}if(peek()&&peek().t==='op'&&peek().v==='+'){next();return parseUnary();}return parsePower();}\n function parsePower(){var v=parseAtom();if(peek()&&peek().t==='op'&&peek().v==='^'){next();v=Math.pow(v,parseUnary());}return v;}\n function parseAtom(){var tk=next();if(!tk)throw new Error('empty');\n  if(tk.t==='num')return tk.v;\n  if(tk.t==='fn'){if(tk.v==='pi')return Math.PI;var open=next();if(!open||open.v!=='(')throw new Error('(');var arg=parseExpr();var close=next();if(!close||close.v!==')')throw new Error(')');var fns={sin:Math.sin,cos:Math.cos,tan:Math.tan,log:Math.log10,ln:Math.log,sqrt:Math.sqrt};if(fns[tk.v])return fns[tk.v](arg);throw new Error(tk.v);}\n  if(tk.t==='op'&&tk.v==='('){var v2=parseExpr();var cl=next();if(!cl||cl.v!==')')throw new Error(')');return v2;}\n  throw new Error('syntax');}\n var result=parseExpr();if(pos!==tokens.length)throw new Error('syntax');return result;}\nvar keys=['C','(',')','⌫','÷','sin','cos','tan','7','8','9','×','log','sqrt','4','5','6','−','π','1','2','3','+','^','0','.','=','e'];\nkeys.forEach(function(k){var b=document.createElement('button');b.textContent=k;if('÷×−+=^()'.indexOf(k)>=0||['sin','cos','tan','log','sqrt'].indexOf(k)>=0)b.className=k==='='?'eq':'op';b.onclick=function(){press(k)};document.getElementById('keys').appendChild(b);});\nfunction press(k){if(k==='C')expr='';else if(k==='⌫')expr=expr.slice(0,-1);else if(k==='='){try{expr=String(Math.round(evaluate(expr)*1e10)/1e10);}catch(e){expr='Error';}}else expr+=k==='π'?'pi':k==='×'?'*':k==='÷'?'/':k==='−'?'-':k; display.textContent=expr||'0';}\ndocument.addEventListener('keydown',function(e){if(/^[0-9.+\\-*/()^]$/.test(e.key))press(e.key);else if(e.key==='Enter'||e.key==='=')press('=');else if(e.key==='Backspace')press('⌫');});</script></body></html>",
  "previewHeight": 640,
  "files": [
   {
    "name": "index.html",
    "lang": "html",
    "code": "<body><main><div class=\"calc\"><div class=\"display\" id=\"display\">0</div><div class=\"keys\" id=\"keys\"></div></div></main>"
   },
   {
    "name": "style.css",
    "lang": "css",
    "code": "body{margin:0;min-height:100vh;display:grid;place-items:center;background:linear-gradient(135deg,#fdf4ff,#eff6ff);font-family:Inter,system-ui;padding:22px}.calc{background:white;border:1px solid #e9d5ff;border-radius:26px;padding:22px;width:min(430px,100%);box-shadow:0 24px 65px rgba(124,58,237,.16)}.display{background:#17102b;color:#c4b5fd;text-align:right;font-family:Consolas,monospace;font-size:1.7rem;padding:22px 16px;border-radius:16px;min-height:78px;overflow:hidden}.keys{display:grid;grid-template-columns:repeat(5,1fr);gap:9px;margin-top:15px}.keys button{height:54px;border-radius:14px;border:1px solid #ede9fe;background:#faf5ff;font-weight:900;cursor:pointer;font-size:.95rem}.keys button.op{background:#ede9fe;color:#6d28d9}.keys button.eq{background:linear-gradient(120deg,#8b5cf6,#ec4899);color:white}.keys button:active{transform:scale(.95)}"
   },
   {
    "name": "script.js",
    "lang": "js",
    "code": "var expr='';\nfunction tokenize(s){var tokens=[],i=0;while(i<s.length){var c=s[i];if(c===' '){i++;continue;}\n if(/[0-9.]/.test(c)){var num='';while(i<s.length&&/[0-9.]/.test(s[i]))num+=s[i++];tokens.push({t:'num',v:parseFloat(num)});continue;}\n if(/[a-zA-Z]/.test(c)){var name='';while(i<s.length&&/[a-zA-Z]/.test(s[i]))name+=s[i++];tokens.push({t:'fn',v:name});continue;}\n tokens.push({t:'op',v:c});i++;}\n return tokens;}\nfunction evaluate(s){var tokens=tokenize(s),pos=0;\n function peek(){return tokens[pos];} function next(){return tokens[pos++];}\n function parseExpr(){var v=parseTerm();while(peek()&&peek().t==='op'&&(peek().v==='+'||peek().v==='-')){var op=next().v;var r=parseTerm();v=op==='+'?v+r:v-r;}return v;}\n function parseTerm(){var v=parseUnary();while(peek()&&peek().t==='op'&&(peek().v==='*'||peek().v==='/')){var op=next().v;var r=parseUnary();if(op==='*')v*=r;else{if(r===0)throw new Error('div0');v/=r;}}return v;}\n function parseUnary(){if(peek()&&peek().t==='op'&&peek().v==='-'){next();return -parseUnary();}if(peek()&&peek().t==='op'&&peek().v==='+'){next();return parseUnary();}return parsePower();}\n function parsePower(){var v=parseAtom();if(peek()&&peek().t==='op'&&peek().v==='^'){next();v=Math.pow(v,parseUnary());}return v;}\n function parseAtom(){var tk=next();if(!tk)throw new Error('empty');\n  if(tk.t==='num')return tk.v;\n  if(tk.t==='fn'){if(tk.v==='pi')return Math.PI;var open=next();if(!open||open.v!=='(')throw new Error('(');var arg=parseExpr();var close=next();if(!close||close.v!==')')throw new Error(')');var fns={sin:Math.sin,cos:Math.cos,tan:Math.tan,log:Math.log10,ln:Math.log,sqrt:Math.sqrt};if(fns[tk.v])return fns[tk.v](arg);throw new Error(tk.v);}\n  if(tk.t==='op'&&tk.v==='('){var v2=parseExpr();var cl=next();if(!cl||cl.v!==')')throw new Error(')');return v2;}\n  throw new Error('syntax');}\n var result=parseExpr();if(pos!==tokens.length)throw new Error('syntax');return result;}\nvar keys=['C','(',')','⌫','÷','sin','cos','tan','7','8','9','×','log','sqrt','4','5','6','−','π','1','2','3','+','^','0','.','=','e'];\nkeys.forEach(function(k){var b=document.createElement('button');b.textContent=k;if('÷×−+=^()'.indexOf(k)>=0||['sin','cos','tan','log','sqrt'].indexOf(k)>=0)b.className=k==='='?'eq':'op';b.onclick=function(){press(k)};document.getElementById('keys').appendChild(b);});\nfunction press(k){if(k==='C')expr='';else if(k==='⌫')expr=expr.slice(0,-1);else if(k==='='){try{expr=String(Math.round(evaluate(expr)*1e10)/1e10);}catch(e){expr='Error';}}else expr+=k==='π'?'pi':k==='×'?'*':k==='÷'?'/':k==='−'?'-':k; display.textContent=expr||'0';}\ndocument.addEventListener('keydown',function(e){if(/^[0-9.+\\-*/()^]$/.test(e.key))press(e.key);else if(e.key==='Enter'||e.key==='=')press('=');else if(e.key==='Backspace')press('⌫');});"
   }
  ],
  "howto": "Tokenizer + recursive descent: safe (no eval), trig/log/sqrt/power/pi supported. Extend the fns table for more.",
  "featured": false
 },
 {
  "id": "auth-cookies",
  "title": "Cookie Auth API (Sessions)",
  "category": "Backend Starters",
  "desc": "HttpOnly cookie sessions with register/login/logout — no localStorage tokens.",
  "icon": "🍪",
  "difficulty": "Advanced",
  "tags": [
   "cookies",
   "auth",
   "session",
   "express"
  ],
  "stacks": [
   "node"
  ],
  "preview": null,
  "previewHeight": 0,
  "files": [
   {
    "name": "server.js",
    "lang": "js",
    "code": "// Cookie-session auth: register -> login sets HttpOnly cookie -> logout\n// npm i express bcrypt cookie-parser cors dotenv\nconst express = require('express');\nconst bcrypt = require('bcrypt');\nconst cookieParser = require('cookie-parser');\nrequire('dotenv').config();\n\nconst app = express();\napp.use(express.json());\napp.use(cookieParser());\nconst users = []; // replace with MongoDB in production\n\napp.post('/api/register', async (req, res) => {\n  const { name, email, password } = req.body;\n  if (!name || !email || !password || password.length < 8)\n    return res.status(400).json({ message: 'details + 8-char password required' });\n  if (users.some((u) => u.email === email)) return res.status(409).json({ message: 'Email exists' });\n  users.push({ id: users.length + 1, name, email, password: await bcrypt.hash(password, 10) });\n  res.status(201).json({ message: 'Registered' });\n});\n\napp.post('/api/login', async (req, res) => {\n  const { email, password } = req.body;\n  const user = users.find((u) => u.email === email);\n  if (!user || !(await bcrypt.compare(password || '', user.password)))\n    return res.status(401).json({ message: 'Invalid credentials' });\n  res.cookie('sessionUserId', String(user.id), {\n    httpOnly: true, sameSite: 'lax', maxAge: 7 * 24 * 3600 * 1000,\n    secure: process.env.NODE_ENV === 'production',\n  });\n  res.json({ message: 'Logged in', user: { id: user.id, name: user.name, email: user.email } });\n});\n\nfunction requireLogin(req, res, next) {\n  const id = Number(req.cookies.sessionUserId);\n  const user = users.find((u) => u.id === id);\n  if (!user) return res.status(401).json({ message: 'Login required' });\n  req.user = user; next();\n}\n\napp.get('/api/me', requireLogin, (req, res) => res.json({ user: { id: req.user.id, name: req.user.name, email: req.user.email } }));\napp.post('/api/logout', (req, res) => { res.clearCookie('sessionUserId'); res.json({ message: 'Logged out' }); });\napp.listen(process.env.PORT || 5000, () => console.log('cookie auth running'));"
   },
   {
    "name": "package.json (deps)",
    "lang": "json",
    "code": "{\n  \"dependencies\": {\n    \"express\": \"^4.19.2\",\n    \"bcrypt\": \"^5.1.1\",\n    \"cookie-parser\": \"^1.4.6\",\n    \"dotenv\": \"^16.4.5\"\n  }\n}"
   }
  ],
  "howto": "HttpOnly cookies cannot be read by JS — safer than localStorage tokens. Set secure:true only behind HTTPS.",
  "featured": false
 },
 {
  "id": "rate-limit",
  "title": "Rate Limit Middleware",
  "category": "Backend Starters",
  "desc": "Tiny in-memory rate limiter: block brute-force logins and API abuse.",
  "icon": "🚦",
  "difficulty": "Intermediate",
  "tags": [
   "rate-limit",
   "security",
   "middleware",
   "express"
  ],
  "stacks": [
   "node"
  ],
  "preview": null,
  "previewHeight": 0,
  "files": [
   {
    "name": "rateLimit.js",
    "lang": "js",
    "code": "// Usage: app.use('/api', rateLimit({ windowMs: 15*60*1000, max: 100 }))\n// Put the strict limiter only on auth routes.\nfunction rateLimit({ windowMs = 60000, max = 60, message = 'Too many requests' } = {}) {\n  const hits = new Map(); // ip -> {count, resetAt}\n  return function (req, res, next) {\n    const ip = req.ip || 'unknown';\n    const now = Date.now();\n    let rec = hits.get(ip);\n    if (!rec || rec.resetAt <= now) {\n      rec = { count: 0, resetAt: now + windowMs };\n      hits.set(ip, rec);\n    }\n    rec.count++;\n    res.setHeader('X-RateLimit-Limit', String(max));\n    res.setHeader('X-RateLimit-Remaining', String(Math.max(0, max - rec.count)));\n    if (rec.count > max) {\n      res.setHeader('Retry-After', String(Math.ceil((rec.resetAt - now) / 1000)));\n      return res.status(429).json({ message });\n    }\n    next();\n  };\n}\nmodule.exports = rateLimit;\n\n// Example wiring:\n// const rateLimit = require('./rateLimit');\n// app.use('/api/auth', rateLimit({ windowMs: 15 * 60 * 1000, max: 10 })); // strict on login\n// app.use('/api', rateLimit({ windowMs: 60000, max: 100 }));              // general"
   }
  ],
  "howto": "In-memory Map resets on restart — for multi-instance deploys use Redis (rate-limiter-flexible).",
  "featured": false
 },
 {
  "id": "pagination-api",
  "title": "Paginated List API",
  "category": "Backend Starters",
  "desc": "?page=&limit= with total/pages metadata — the list endpoint every app needs.",
  "icon": "📄",
  "difficulty": "Beginner",
  "tags": [
   "pagination",
   "api",
   "express",
   "list"
  ],
  "stacks": [
   "node"
  ],
  "preview": null,
  "previewHeight": 0,
  "files": [
   {
    "name": "paginated.js",
    "lang": "js",
    "code": "// GET /api/products?page=2&limit=10&q=shoe\n// Response: { data, page, limit, total, totalPages }\nfunction paginate(items, query) {\n  const page = Math.max(1, parseInt(query.page, 10) || 1);\n  const limit = Math.min(100, Math.max(1, parseInt(query.limit, 10) || 10));\n  const q = String(query.q || '').toLowerCase();\n  const filtered = q\n    ? items.filter((i) => JSON.stringify(i).toLowerCase().includes(q))\n    : items;\n  const total = filtered.length;\n  const totalPages = Math.max(1, Math.ceil(total / limit));\n  const safePage = Math.min(page, totalPages);\n  const start = (safePage - 1) * limit;\n  return { data: filtered.slice(start, start + limit), page: safePage, limit, total, totalPages };\n}\n\n// Example wiring with Express:\nconst express = require('express');\nconst app = express();\nconst products = Array.from({ length: 57 }, (_, i) => ({ id: i + 1, name: 'Product ' + (i + 1) }));\napp.get('/api/products', (req, res) => res.json(paginate(products, req.query)));\napp.listen(5000, () => console.log('paginated API on :5000'));"
   }
  ],
  "howto": "Clamp page/limit to sane bounds (done above) so clients cannot request limit=1000000.",
  "featured": false
 },
 {
  "id": "validation-zod",
  "title": "Request Validation with Zod",
  "category": "Backend Starters",
  "desc": "Schema-validate every request body before it reaches your handlers.",
  "icon": "✅",
  "difficulty": "Intermediate",
  "tags": [
   "validation",
   "zod",
   "express",
   "api"
  ],
  "stacks": [
   "node"
  ],
  "preview": null,
  "previewHeight": 0,
  "files": [
   {
    "name": "validate.js",
    "lang": "js",
    "code": "// npm i zod\nconst { z } = require('zod');\n\nconst registerSchema = z.object({\n  name: z.string().trim().min(2, 'Name is too short'),\n  email: z.string().email('Invalid email'),\n  password: z.string().min(8, 'Password needs 8+ characters'),\n  age: z.number().int().positive().optional(),\n});\n\nfunction validate(schema) {\n  return function (req, res, next) {\n    const result = schema.safeParse(req.body);\n    if (!result.success) {\n      return res.status(400).json({\n        message: 'Validation failed',\n        errors: result.error.issues.map((i) => ({ field: i.path.join('.'), message: i.message })),\n      });\n    }\n    req.body = result.data; // cleaned + typed values only\n    next();\n  };\n}\n\n// Example wiring:\n// app.post('/api/register', validate(registerSchema), (req, res) => { /* req.body is trusted */ });"
   },
   {
    "name": "package.json (deps)",
    "lang": "json",
    "code": "{\n  \"dependencies\": {\n    \"zod\": \"^3.23.8\"\n  }\n}"
   }
  ],
  "howto": "safeParse never throws — you control the error shape. Unknown fields are stripped by default in Zod objects.",
  "featured": false
 },
 {
  "id": "password-reset",
  "title": "Forgot Password API (Tokens)",
  "category": "Backend Starters",
  "desc": "Secure reset flow: hashed single-use tokens, expiry, and enumeration-safe responses.",
  "icon": "🔑",
  "difficulty": "Advanced",
  "tags": [
   "password-reset",
   "auth",
   "security",
   "tokens"
  ],
  "stacks": [
   "node"
  ],
  "preview": null,
  "previewHeight": 0,
  "files": [
   {
    "name": "reset.js",
    "lang": "js",
    "code": "// Forgot/reset password — token is hashed at rest, single-use, expiring.\n// Integrates with any user store exposing findByEmail/saveReset(user, hashed, expires).\nconst crypto = require('crypto');\n\nfunction sha256(value) { return crypto.createHash('sha256').update(value).digest('hex'); }\n\nasync function requestReset(email, { findByEmail, saveReset, sendMail }) {\n  const user = await findByEmail(String(email || '').toLowerCase());\n  // Always respond the same way — do not reveal whether the email exists.\n  if (user) {\n    const rawToken = crypto.randomBytes(32).toString('hex');\n    const hashed = sha256(rawToken);\n    const expires = new Date(Date.now() + 30 * 60 * 1000); // 30 minutes\n    await saveReset(user.id, hashed, expires);\n    const link = `https://your-app.example/reset?token=${rawToken}`;\n    await sendMail({ to: user.email, subject: 'Reset your password', text: 'Reset link (30 min): ' + link });\n  }\n  return { message: 'If an account exists for that email, a reset link is on its way.' };\n}\n\nasync function consumeReset(rawToken, newPassword, { findByToken, setPassword, clearReset }) {\n  const user = await findByToken(sha256(rawToken || ''));\n  if (!user || !user.resetExpires || user.resetExpires < new Date()) {\n    throw new Error('This reset link is invalid or expired.');\n  }\n  const bcrypt = require('bcrypt');\n  await setPassword(user.id, await bcrypt.hash(newPassword, 10));\n  await clearReset(user.id); // single-use\n  return { message: 'Password updated. You can now log in.' };\n}\n\nmodule.exports = { requestReset, consumeReset, sha256 };"
   }
  ],
  "howto": "Only the SHA-256 hash is stored — a DB leak cannot be used to reset accounts. Always return the same message.",
  "featured": false
 },
 {
  "id": "react-counter",
  "title": "React Counter + Todo",
  "category": "Commerce UI",
  "desc": "Stateful React counter and todo in one file — the hooks pattern beginners must master.",
  "icon": "⚛️",
  "difficulty": "Beginner",
  "tags": [
   "react",
   "hooks",
   "state",
   "todo"
  ],
  "stacks": [
   "react"
  ],
  "preview": null,
  "previewHeight": 0,
  "files": [
   {
    "name": "CounterTodo.jsx",
    "lang": "jsx",
    "code": "import { useState } from 'react';\n\nexport function Counter() {\n  const [count, setCount] = useState(0);\n  return (\n    <div style={{ textAlign: 'center', fontFamily: 'Inter, system-ui, sans-serif' }}>\n      <h2>Count: {count}</h2>\n      <button onClick={() => setCount(count - 1)}>-</button>{' '}\n      <button onClick={() => setCount(0)}>Reset</button>{' '}\n      <button onClick={() => setCount(count + 1)}>+</button>\n    </div>\n  );\n}\n\nexport function TodoList() {\n  const [items, setItems] = useState([]);\n  const [draft, setDraft] = useState('');\n  function add(e) {\n    e.preventDefault();\n    const text = draft.trim();\n    if (!text) return;\n    setItems([...items, { id: Date.now(), text, done: false }]);\n    setDraft('');\n  }\n  function toggle(id) {\n    setItems(items.map((i) => (i.id === id ? { ...i, done: !i.done } : i)));\n  }\n  function remove(id) {\n    setItems(items.filter((i) => i.id !== id));\n  }\n  return (\n    <div style={{ maxWidth: 480, margin: '0 auto', fontFamily: 'Inter, system-ui, sans-serif' }}>\n      <form onSubmit={add} style={{ display: 'flex', gap: 8 }}>\n        <input value={draft} onChange={(e) => setDraft(e.target.value)} placeholder=\"New task…\" style={{ flex: 1, padding: 12, borderRadius: 10, border: '1px solid #cbd5e1' }} />\n        <button type=\"submit\">Add</button>\n      </form>\n      <ul style={{ listStyle: 'none', padding: 0 }}>\n        {items.map((i) => (\n          <li key={i.id} style={{ display: 'flex', gap: 10, alignItems: 'center', padding: '10px 0', borderBottom: '1px solid #e2e8f0' }}>\n            <input type=\"checkbox\" checked={i.done} onChange={() => toggle(i.id)} />\n            <span style={{ flex: 1, textDecoration: i.done ? 'line-through' : 'none' }}>{i.text}</span>\n            <button onClick={() => remove(i.id)}>✕</button>\n          </li>\n        ))}\n      </ul>\n    </div>\n  );\n}"
   }
  ],
  "howto": "useState + controlled inputs + map/filter — the complete beginner React toolkit in one file.",
  "featured": false
 },
 {
  "id": "react-fetch",
  "title": "React Data Fetching (useEffect)",
  "category": "Developer Tools",
  "desc": "Fetch with loading/error states, AbortController cleanup and a refetch button.",
  "icon": "📡",
  "difficulty": "Intermediate",
  "tags": [
   "react",
   "fetch",
   "useeffect",
   "api"
  ],
  "stacks": [
   "react"
  ],
  "preview": null,
  "previewHeight": 0,
  "files": [
   {
    "name": "UserList.jsx",
    "lang": "jsx",
    "code": "import { useEffect, useState } from 'react';\n\nexport default function UserList() {\n  const [users, setUsers] = useState([]);\n  const [loading, setLoading] = useState(true);\n  const [error, setError] = useState('');\n  const [reloadKey, setReloadKey] = useState(0);\n\n  useEffect(() => {\n    const controller = new AbortController();\n    setLoading(true);\n    setError('');\n\n    fetch('https://jsonplaceholder.typicode.com/users', { signal: controller.signal })\n      .then((r) => {\n        if (!r.ok) throw new Error('HTTP ' + r.status);\n        return r.json();\n      })\n      .then((data) => setUsers(Array.isArray(data) ? data : []))\n      .catch((e) => { if (e.name !== 'AbortError') setError(e.message); })\n      .finally(() => setLoading(false));\n\n    return () => controller.abort(); // cleanup on unmount / refetch\n  }, [reloadKey]);\n\n  if (loading) return <p>Loading users…</p>;\n  if (error) return <p role=\"alert\">Failed: {error} <button onClick={() => setReloadKey(reloadKey + 1)}>Retry</button></p>;\n\n  return (\n    <div>\n      <button onClick={() => setReloadKey(reloadKey + 1)}>↻ Refetch</button>\n      <ul>\n        {users.map((u) => (\n          <li key={u.id}><b>{u.name}</b> — {u.email}</li>\n        ))}\n      </ul>\n    </div>\n  );\n}"
   }
  ],
  "howto": "AbortController prevents setState-on-unmounted warnings. Point the URL at your API.",
  "featured": false
 },
 {
  "id": "tailwind-dashboard",
  "title": "Tailwind Dashboard",
  "category": "Dashboards & Layouts",
  "desc": "Utility-class dashboard: sidebar, stats and table — sibling of the vanilla version.",
  "icon": "🌊",
  "difficulty": "Intermediate",
  "tags": [
   "tailwind",
   "dashboard",
   "admin"
  ],
  "stacks": [
   "tailwind"
  ],
  "preview": null,
  "previewHeight": 0,
  "files": [
   {
    "name": "dashboard.html",
    "lang": "html",
    "code": "<script src=\"https://cdn.tailwindcss.com\"></script>\n<div class=\"min-h-screen bg-slate-50 flex text-slate-800\">\n  <aside class=\"w-60 bg-slate-900 text-slate-300 p-5 hidden md:flex flex-col gap-1\">\n    <div class=\"text-white font-black text-lg px-2 py-3\">◆ Nova<span class=\"text-sky-400\">Dash</span></div>\n    <a href=\"#\" class=\"rounded-lg bg-slate-800 text-white px-3 py-2.5 font-semibold\">🏠 Overview</a>\n    <a href=\"#\" class=\"rounded-lg px-3 py-2.5 font-semibold hover:bg-slate-800\">🛍️ Orders</a>\n    <a href=\"#\" class=\"rounded-lg px-3 py-2.5 font-semibold hover:bg-slate-800\">👥 Customers</a>\n    <a href=\"#\" class=\"rounded-lg px-3 py-2.5 font-semibold hover:bg-slate-800\">⚙️ Settings</a>\n    <div class=\"mt-auto text-xs text-slate-500 px-2\">demo data</div>\n  </aside>\n  <main class=\"flex-1 p-6\">\n    <h1 class=\"text-2xl font-extrabold text-slate-900\">Good morning 👋</h1>\n    <p class=\"text-slate-500 mb-6\">Here's what's happening today.</p>\n    <div class=\"grid grid-cols-2 lg:grid-cols-4 gap-4 mb-6\">\n      <div class=\"rounded-2xl border bg-white p-5\"><div class=\"text-xs font-bold tracking-widest text-slate-400\">REVENUE</div><div class=\"text-2xl font-black mt-1\">₹84,200</div></div>\n      <div class=\"rounded-2xl border bg-white p-5\"><div class=\"text-xs font-bold tracking-widest text-slate-400\">ORDERS</div><div class=\"text-2xl font-black mt-1\">342</div></div>\n      <div class=\"rounded-2xl border bg-white p-5\"><div class=\"text-xs font-bold tracking-widest text-slate-400\">VISITORS</div><div class=\"text-2xl font-black mt-1\">12,408</div></div>\n      <div class=\"rounded-2xl border bg-white p-5\"><div class=\"text-xs font-bold tracking-widest text-slate-400\">CONVERSION</div><div class=\"text-2xl font-black mt-1\">2.8%</div></div>\n    </div>\n    <div class=\"rounded-2xl border bg-white p-5 overflow-x-auto\">\n      <table class=\"w-full text-left text-sm\">\n        <thead><tr class=\"text-slate-400 text-xs tracking-widest\"><th class=\"py-2\">ORDER</th><th>CUSTOMER</th><th>AMOUNT</th><th>STATUS</th></tr></thead>\n        <tbody>\n          <tr class=\"border-t\"><td class=\"py-3\">#1042</td><td>Priya Sharma</td><td>₹2,499</td><td><span class=\"rounded-full bg-emerald-100 text-emerald-700 px-3 py-1 text-xs font-bold\">Delivered</span></td></tr>\n          <tr class=\"border-t\"><td class=\"py-3\">#1043</td><td>Rahul Verma</td><td>₹899</td><td><span class=\"rounded-full bg-sky-100 text-sky-700 px-3 py-1 text-xs font-bold\">Shipped</span></td></tr>\n        </tbody>\n      </table>\n    </div>\n  </main>\n</div>"
   }
  ],
  "howto": "Same layout as the vanilla dashboard — compare both to learn when utilities help.",
  "featured": false
 },
 {
  "id": "tailwind-hero",
  "title": "Tailwind Hero Section",
  "category": "Landing Sections",
  "desc": "Gradient hero with badge, dual CTA and stat row — utilities only.",
  "icon": "🌊",
  "difficulty": "Beginner",
  "tags": [
   "tailwind",
   "hero",
   "landing"
  ],
  "stacks": [
   "tailwind"
  ],
  "preview": null,
  "previewHeight": 0,
  "files": [
   {
    "name": "hero.html",
    "lang": "html",
    "code": "<script src=\"https://cdn.tailwindcss.com\"></script>\n<section class=\"min-h-screen bg-gradient-to-b from-indigo-950 via-slate-950 to-slate-950 text-white flex flex-col items-center justify-center text-center px-6 py-20\">\n  <span class=\"rounded-full border border-indigo-400/40 bg-indigo-400/10 px-4 py-1.5 text-sm font-bold text-indigo-200\">🚀 New: v2.0 is live</span>\n  <h1 class=\"mt-6 max-w-3xl text-5xl md:text-7xl font-black leading-tight\">Build products people <span class=\"bg-gradient-to-r from-amber-400 via-pink-500 to-violet-400 bg-clip-text text-transparent\">actually love</span></h1>\n  <p class=\"mt-5 max-w-xl text-slate-400 leading-relaxed\">The all-in-one platform that helps small teams plan, ship and grow — without the enterprise bloat.</p>\n  <div class=\"mt-8 flex flex-wrap justify-center gap-3\">\n    <a href=\"#\" class=\"rounded-full bg-gradient-to-r from-amber-500 to-pink-500 px-8 py-3.5 font-black text-white shadow-lg shadow-pink-500/30\">Start free →</a>\n    <a href=\"#\" class=\"rounded-full border border-slate-600 px-8 py-3.5 font-black text-slate-200\">Watch demo ▶</a>\n  </div>\n  <div class=\"mt-12 flex gap-10 text-center\">\n    <div><div class=\"text-2xl font-black\">12k+</div><div class=\"text-xs tracking-widest text-slate-500\">USERS</div></div>\n    <div><div class=\"text-2xl font-black\">99%</div><div class=\"text-xs tracking-widest text-slate-500\">UPTIME</div></div>\n    <div><div class=\"text-2xl font-black\">4.9★</div><div class=\"text-xs tracking-widest text-slate-500\">RATING</div></div>\n  </div>\n</section>"
   }
  ],
  "howto": "bg-clip-text gradient headline is the Tailwind hero signature move.",
  "featured": false
 },
 {
  "id": "python-calculator",
  "title": "Python Calculator (CLI)",
  "category": "Python & C Basics",
  "desc": "Menu-driven calculator with functions, input validation and a loop — exam-ready structure.",
  "icon": "🐍",
  "difficulty": "Beginner",
  "tags": [
   "python",
   "cli",
   "calculator",
   "functions"
  ],
  "stacks": [
   "python"
  ],
  "preview": null,
  "previewHeight": 0,
  "files": [
   {
    "name": "calculator.py",
    "lang": "python",
    "code": "# Simple menu-driven calculator (Python 3, no libraries)\ndef add(a, b): return a + b\ndef subtract(a, b): return a - b\ndef multiply(a, b): return a * b\ndef divide(a, b):\n    if b == 0:\n        raise ValueError('Cannot divide by zero')\n    return a / b\n\ndef read_number(prompt):\n    while True:\n        try:\n            return float(input(prompt))\n        except ValueError:\n            print('  Please enter a valid number.')\n\ndef main():\n    operations = {'1': ('Add', add), '2': ('Subtract', subtract),\n                  '3': ('Multiply', multiply), '4': ('Divide', divide)}\n    while True:\n        print('\\n--- Calculator ---')\n        for key, (label, _) in operations.items():\n            print(f'{key}. {label}')\n        print('5. Exit')\n        choice = input('Choose (1-5): ').strip()\n        if choice == '5':\n            print('Bye!')\n            break\n        if choice not in operations:\n            print('Invalid choice.')\n            continue\n        label, fn = operations[choice]\n        a = read_number('Enter first number: ')\n        b = read_number('Enter second number: ')\n        try:\n            print(f'Result: {a} {label.lower()} {b} = {fn(a, b)}')\n        except ValueError as e:\n            print('Error:', e)\n\nif __name__ == '__main__':\n    main()"
   }
  ],
  "howto": "Run: python calculator.py. The operations dict makes extending trivial — add power() in one line.",
  "featured": false
 },
 {
  "id": "c-array-programs",
  "title": "C Array Programs (Beginner Set)",
  "category": "Python & C Basics",
  "desc": "Search, reverse, sum and second-largest in arrays — the lab-exam classics in one file each.",
  "icon": "🧑‍💻",
  "difficulty": "Beginner",
  "tags": [
   "c",
   "arrays",
   "lab",
   "beginner"
  ],
  "stacks": [
   "c"
  ],
  "preview": null,
  "previewHeight": 0,
  "files": [
   {
    "name": "array_search.c",
    "lang": "c",
    "code": "#include <stdio.h>\n\n/* Linear search: find the position of a value (1-based), -1 if absent. */\nint linear_search(const int *a, int n, int key) {\n    for (int i = 0; i < n; i++)\n        if (a[i] == key) return i + 1;\n    return -1;\n}\n\nint main(void) {\n    int a[100], n, key;\n    printf(\"Enter n: \");\n    if (scanf(\"%d\", &n) != 1 || n <= 0 || n > 100) return 1;\n    printf(\"Enter %d integers: \", n);\n    for (int i = 0; i < n; i++) scanf(\"%d\", &a[i]);\n    printf(\"Enter key: \");\n    scanf(\"%d\", &key);\n\n    int pos = linear_search(a, n, key);\n    if (pos == -1) printf(\"Not found\\n\");\n    else printf(\"Found at position %d\\n\", pos);\n    return 0;\n}"
   },
   {
    "name": "reverse_array.c",
    "lang": "c",
    "code": "#include <stdio.h>\n\n/* Reverse an array in place with two pointers. */\nint main(void) {\n    int a[100], n;\n    printf(\"Enter n: \");\n    if (scanf(\"%d\", &n) != 1 || n <= 0 || n > 100) return 1;\n    printf(\"Enter %d integers: \", n);\n    for (int i = 0; i < n; i++) scanf(\"%d\", &a[i]);\n\n    for (int i = 0, j = n - 1; i < j; i++, j--) {\n        int t = a[i]; a[i] = a[j]; a[j] = t;\n    }\n    printf(\"Reversed: \");\n    for (int i = 0; i < n; i++) printf(\"%d \", a[i]);\n    printf(\"\\n\");\n    return 0;\n}"
   },
   {
    "name": "second_largest.c",
    "lang": "c",
    "code": "#include <stdio.h>\n\n/* Second largest in one pass (handles duplicates by value). */\nint main(void) {\n    int a[100], n;\n    printf(\"Enter n (at least 2): \");\n    if (scanf(\"%d\", &n) != 1 || n < 2 || n > 100) return 1;\n    printf(\"Enter %d integers: \", n);\n    for (int i = 0; i < n; i++) scanf(\"%d\", &a[i]);\n\n    int largest = a[0], second = a[0];\n    for (int i = 1; i < n; i++) {\n        if (a[i] > largest) { second = largest; largest = a[i]; }\n        else if (a[i] > second && a[i] != largest) second = a[i];\n    }\n    printf(\"Largest = %d, Second largest = %d\\n\", largest, second);\n    return 0;\n}"
   }
  ],
  "howto": "Compile each file separately: gcc array_search.c -o search && ./search. All validate scanf return values.",
  "featured": false
 },
 {
  "id": "python-file-tools",
  "title": "Python File Tools (Word Count)",
  "category": "Python & C Basics",
  "desc": "Count words/lines/chars and find the most frequent word in any text file.",
  "icon": "🐍",
  "difficulty": "Beginner",
  "tags": [
   "python",
   "files",
   "text",
   "cli"
  ],
  "stacks": [
   "python"
  ],
  "preview": null,
  "previewHeight": 0,
  "files": [
   {
    "name": "wordcount.py",
    "lang": "python",
    "code": "#!/usr/bin/env python3\n\"\"\"wordcount.py — like Unix wc, plus most-frequent words.\n\nUsage: python wordcount.py notes.txt\n\"\"\"\nimport sys\nfrom collections import Counter\n\ndef analyze(path):\n    with open(path, encoding='utf-8', errors='ignore') as f:\n        text = f.read()\n    words = text.split()\n    freq = Counter(w.strip('.,!?;:\"()').lower() for w in words if w.strip('.,!?;:\"()'))\n    top = freq.most_common(5)\n    print(f'File: {path}')\n    print(f'Lines: {text.count(chr(10)) + (1 if text else 0)}')\n    print(f'Words: {len(words)}')\n    print(f'Characters: {len(text)}')\n    print('Top words:', ', '.join(f'{w} ({c})' for w, c in top) or '(none)')\n\nif __name__ == '__main__':\n    if len(sys.argv) != 2:\n        print(__doc__)\n        sys.exit(1)\n    analyze(sys.argv[1])"
   }
  ],
  "howto": "Run: python wordcount.py yourfile.txt. Uses only the standard library — exam-friendly.",
  "featured": false
 },
 {
  "id": "c-string-programs",
  "title": "C String Programs",
  "category": "Python & C Basics",
  "desc": "Length, reverse, palindrome check using pointers — lab classics.",
  "icon": "🧵",
  "difficulty": "Beginner",
  "tags": [
   "c",
   "strings",
   "pointers",
   "lab"
  ],
  "stacks": [
   "c"
  ],
  "preview": null,
  "previewHeight": 0,
  "files": [
   {
    "name": "string_tools.c",
    "lang": "c",
    "code": "#include <stdio.h>\n#include <string.h>\n\n/* 1) Length without strlen (pointer walk) */\nstatic int my_len(const char *s) {\n    const char *p = s;\n    while (*p) p++;\n    return (int)(p - s);\n}\n\n/* 2) Reverse in place with two pointers */\nstatic void reverse_str(char *s) {\n    int n = my_len(s);\n    for (int i = 0, j = n - 1; i < j; i++, j--) {\n        char t = s[i]; s[i] = s[j]; s[j] = t;\n    }\n}\n\n/* 3) Palindrome check ignoring case */\nstatic int is_palindrome(const char *s) {\n    int n = my_len(s);\n    for (int i = 0; i < n / 2; i++) {\n        char a = s[i], b = s[n - 1 - i];\n        if (a >= 'A' && a <= 'Z') a += 32;\n        if (b >= 'A' && b <= 'Z') b += 32;\n        if (a != b) return 0;\n    }\n    return 1;\n}\n\nint main(void) {\n    char s[256];\n    printf(\"Enter a word: \");\n    if (scanf(\"%255s\", s) != 1) return 1;\n    printf(\"Length: %d\\n\", my_len(s));\n    printf(\"Palindrome: %s\\n\", is_palindrome(s) ? \"YES\" : \"NO\");\n    reverse_str(s);\n    printf(\"Reversed: %s\\n\", s);\n    return 0;\n}"
   }
  ],
  "howto": "Compile: gcc string_tools.c -o strings && ./strings. Try: racecar → length 7, palindrome YES.",
  "featured": false
 },
 {
  "id": "blog-api",
  "title": "Blog REST API",
  "category": "Backend Starters",
  "desc": "Posts CRUD with search, pagination and input validation — a mini CMS backend.",
  "icon": "📝",
  "difficulty": "Intermediate",
  "tags": [
   "blog",
   "rest-api",
   "express",
   "crud"
  ],
  "stacks": [
   "node"
  ],
  "preview": null,
  "previewHeight": 0,
  "files": [
   {
    "name": "server.js",
    "lang": "js",
    "code": "// Blog API: posts CRUD + search + pagination (in-memory store demo)\n// Swap the array for MongoDB/Postgres in production.\nconst express = require('express');\nconst app = express();\napp.use(express.json());\n\nlet posts = [\n  { id: 1, title: 'Hello CodeKhazana', body: 'First post', tags: ['intro'] },\n  { id: 2, title: 'JS tips I wish I knew', body: 'Debounce everything', tags: ['javascript'] },\n];\nlet nextId = 3;\n\nfunction validatePost(body) {\n  if (!body || typeof body.title !== 'string' || body.title.trim().length < 3)\n    return 'title needs at least 3 characters';\n  if (typeof body.body !== 'string' || body.body.trim().length < 10)\n    return 'body needs at least 10 characters';\n  return null;\n}\n\napp.get('/api/posts', (req, res) => {\n  const q = String(req.query.q || '').toLowerCase();\n  const page = Math.max(1, parseInt(req.query.page, 10) || 1);\n  const limit = Math.min(50, Math.max(1, parseInt(req.query.limit, 10) || 10));\n  const filtered = q\n    ? posts.filter((p) => (p.title + ' ' + p.body).toLowerCase().includes(q))\n    : posts;\n  const total = filtered.length;\n  const totalPages = Math.max(1, Math.ceil(total / limit));\n  const safePage = Math.min(page, totalPages);\n  res.json({ data: filtered.slice((safePage - 1) * limit, safePage * limit), page: safePage, limit, total, totalPages });\n});\n\napp.get('/api/posts/:id', (req, res) => {\n  const post = posts.find((p) => p.id === Number(req.params.id));\n  if (!post) return res.status(404).json({ message: 'Post not found' });\n  res.json(post);\n});\n\napp.post('/api/posts', (req, res) => {\n  const error = validatePost(req.body);\n  if (error) return res.status(400).json({ message: error });\n  const post = { id: nextId++, title: req.body.title.trim(), body: req.body.body.trim(), tags: Array.isArray(req.body.tags) ? req.body.tags : [] };\n  posts.unshift(post);\n  res.status(201).json(post);\n});\n\napp.put('/api/posts/:id', (req, res) => {\n  const post = posts.find((p) => p.id === Number(req.params.id));\n  if (!post) return res.status(404).json({ message: 'Post not found' });\n  const error = validatePost(req.body);\n  if (error) return res.status(400).json({ message: error });\n  post.title = req.body.title.trim();\n  post.body = req.body.body.trim();\n  if (Array.isArray(req.body.tags)) post.tags = req.body.tags;\n  res.json(post);\n});\n\napp.delete('/api/posts/:id', (req, res) => {\n  const before = posts.length;\n  posts = posts.filter((p) => p.id !== Number(req.params.id));\n  if (posts.length === before) return res.status(404).json({ message: 'Post not found' });\n  res.json({ message: 'Deleted' });\n});\n\napp.listen(process.env.PORT || 5000, () => console.log('blog API on :' + (process.env.PORT || 5000)));"
   }
  ],
  "howto": "Try: curl \"localhost:5000/api/posts?q=hello&page=1&limit=5\". Validation returns plain messages — swap for Zod anytime.",
  "featured": false
 },
 {
  "id": "chat-socket",
  "title": "Realtime Chat (Socket.io)",
  "category": "Backend Starters",
  "desc": "Room-based chat server with join events, broadcasts and typing indicators.",
  "icon": "💬",
  "difficulty": "Advanced",
  "tags": [
   "socketio",
   "realtime",
   "chat",
   "websocket"
  ],
  "stacks": [
   "node"
  ],
  "preview": null,
  "previewHeight": 0,
  "files": [
   {
    "name": "server.js",
    "lang": "js",
    "code": "// Realtime chat: rooms, join/leave broadcasts, typing indicators.\n// npm i express socket.io cors\nconst http = require('http');\nconst express = require('express');\nconst cors = require('cors');\nconst { Server } = require('socket.io');\n\nconst app = express();\napp.use(cors());\nconst server = http.createServer(app);\nconst io = new Server(server, { cors: { origin: '*' } });\n\nconst rooms = new Map(); // room -> Set of {id, name}\n\nfunction roomList(room) {\n  return Array.from(rooms.get(room) || []).map((u) => u.name);\n}\n\nio.on('connection', (socket) => {\n  let room = null;\n  let name = null;\n\n  socket.on('join', ({ room: r, name: n }, ack) => {\n    room = String(r || 'general').slice(0, 40);\n    name = String(n || 'Guest').slice(0, 30);\n    if (!rooms.has(room)) rooms.set(room, new Set());\n    rooms.get(room).add({ id: socket.id, name });\n    socket.join(room);\n    socket.to(room).emit('system', name + ' joined #' + room);\n    io.to(room).emit('users', roomList(room));\n    if (typeof ack === 'function') ack({ ok: true, room, users: roomList(room) });\n  });\n\n  socket.on('message', (text) => {\n    if (!room || !name) return;\n    const clean = String(text || '').slice(0, 500);\n    if (!clean) return;\n    io.to(room).emit('message', { from: name, text: clean, at: Date.now() });\n  });\n\n  socket.on('typing', () => {\n    if (room && name) socket.to(room).emit('typing', name);\n  });\n\n  socket.on('disconnect', () => {\n    if (room && rooms.has(room)) {\n      rooms.get(room).forEach((u) => { if (u.id === socket.id) rooms.get(room).delete(u); });\n      io.to(room).emit('users', roomList(room));\n      socket.to(room).emit('system', (name || 'Someone') + ' left #' + room);\n    }\n  });\n});\n\nserver.listen(process.env.PORT || 5000, () => console.log('chat server on :' + (process.env.PORT || 5000)));"
   },
   {
    "name": "package.json (deps)",
    "lang": "json",
    "code": "{\n  \"dependencies\": {\n    \"express\": \"^4.19.2\",\n    \"socket.io\": \"^4.7.5\",\n    \"cors\": \"^2.8.5\"\n  }\n}"
   }
  ],
  "howto": "Client: socket.emit(\"join\", {room, name}); socket.on(\"message\", render). Add auth + persistence (Mongo) for production.",
  "featured": false
 },
 {
  "id": "rest-best-practices",
  "title": "REST API Best Practices",
  "category": "Backend Starters",
  "desc": "Cheat-sheet server: consistent errors, status codes, versioning and request ids.",
  "icon": "📐",
  "difficulty": "Intermediate",
  "tags": [
   "rest",
   "api-design",
   "best-practices",
   "express"
  ],
  "stacks": [
   "node"
  ],
  "preview": null,
  "previewHeight": 0,
  "files": [
   {
    "name": "api-patterns.js",
    "lang": "js",
    "code": "// REST conventions baked into a tiny Express app.\n// - Versioned routes: /api/v1/...\n// - req.id on every request (X-Request-Id header out)\n// - Consistent error shape: { message, code }\n// - Correct statuses: 201 create, 400 validation, 401 auth, 403 forbidden, 404 missing, 409 conflict\nconst express = require('express');\nconst crypto = require('crypto');\nconst app = express();\napp.use(express.json());\n\napp.use((req, res, next) => {\n  req.id = crypto.randomUUID();\n  res.setHeader('X-Request-Id', req.id);\n  const done = res.json.bind(res);\n  res.json = (body) => (console.log(req.id, req.method, req.originalUrl, res.statusCode), done(body));\n  next();\n});\n\nfunction ApiError(status, code, message) {\n  this.status = status; this.code = code; this.message = message;\n}\n\nconst items = [];\napp.post('/api/v1/items', (req, res, next) => {\n  try {\n    const name = String(req.body.name || '').trim();\n    if (!name) throw new ApiError(400, 'VALIDATION', 'name is required');\n    if (items.some((i) => i.name.toLowerCase() === name.toLowerCase()))\n      throw new ApiError(409, 'CONFLICT', 'An item with that name exists');\n    const item = { id: items.length + 1, name };\n    items.push(item);\n    res.status(201).json({ data: item, requestId: req.id });\n  } catch (e) { next(e); }\n});\n\napp.get('/api/v1/items/:id', (req, res, next) => {\n  const item = items.find((i) => i.id === Number(req.params.id));\n  if (!item) return next(new ApiError(404, 'NOT_FOUND', 'Item not found'));\n  res.json({ data: item, requestId: req.id });\n});\n\napp.use((err, req, res, next) => {\n  const status = err.status || 500;\n  res.status(status).json({\n    message: status === 500 ? 'Internal server error' : err.message,\n    code: err.code || 'INTERNAL',\n    requestId: req.id,\n  });\n});\n\napp.listen(process.env.PORT || 5000, () => console.log('REST patterns on :' + (process.env.PORT || 5000)));"
   }
  ],
  "howto": "Copy the error helper + request-id middleware into any API. Clients get one predictable error shape forever.",
  "featured": false
 },
 {
  "id": "login-neon",
  "title": "Neon Cyber Login",
  "category": "Login & Auth",
  "desc": "Black cyberpunk card, pink/violet glow borders and neon focus rings.",
  "icon": "🌃",
  "difficulty": "Beginner",
  "tags": [
   "login",
   "neon",
   "dark",
   "cyberpunk"
  ],
  "stacks": [
   "html"
  ],
  "preview": "<!DOCTYPE html><html lang=\"en\"><head><meta charset=\"UTF-8\"><meta name=\"viewport\" content=\"width=device-width, initial-scale=1.0\"><style>*{box-sizing:border-box}body{margin:0;min-height:100vh;display:grid;place-items:center;background:radial-gradient(600px 400px at 20% 0%,#701a75,transparent 60%),radial-gradient(500px 350px at 90% 100%,#164e63,transparent 60%),#050510;font-family:Inter,system-ui,sans-serif;padding:20px;color:#f8fafc}.card{width:min(420px,100%);background:#0d0a1a;border-radius:22px;padding:32px 28px;box-shadow:0 24px 60px rgba(0,0,0,.35)}h1{margin:0 0 6px;font-size:1.55rem}p.sub{margin:0 0 18px;opacity:.75;line-height:1.55}label{display:block;font-weight:800;font-size:.78rem;letter-spacing:.06em;margin:15px 0 6px}input{width:100%;padding:13px 14px;border-radius:12px;border:1.5px solid #7c3aed;background:#0b0812;color:#e9d5ff;font-size:1rem;box-shadow:inset 0 0 18px rgba(124,58,237,.15)}input:focus{outline:none;border-color:#ec4899;box-shadow:0 0 0 4px rgba(236,72,153,.18)}.row{display:flex;justify-content:space-between;align-items:center;margin-top:13px;font-size:.88rem}.row a{color:#d946ef;font-weight:800;text-decoration:none}.rem{display:flex!important;gap:8px;align-items:center;font-weight:600!important;letter-spacing:0!important;margin:0!important}button.main{width:100%;margin-top:18px;border:0;border-radius:999px;padding:14px;font-weight:900;cursor:pointer;background:#d946ef;color:#fff}button.main:hover{filter:brightness(1.12)}.err{display:none;background:#7f1d1d;color:#fecaca;border-radius:11px;padding:10px 12px;margin-bottom:12px}.foot{text-align:center;margin-top:18px;font-size:.9rem;opacity:.8}.foot a{color:#d946ef;font-weight:800;text-decoration:none}</style></head><body><form class=\"card\" id=\"f\" novalidate><h1>Welcome back neon</h1><p class=\"sub\">Sign in to the future.</p><div class=\"err\" id=\"err\"></div><label>EMAIL</label><input id=\"email\" type=\"email\" placeholder=\"you@example.com\" autocomplete=\"email\"><label>PASSWORD</label><input id=\"password\" type=\"password\" placeholder=\"••••••••\" autocomplete=\"current-password\"><div class=\"row\"><label class=\"rem\"><input type=\"checkbox\" id=\"remember\"> Remember me</label><a href=\"#\">Forgot?</a></div><button class=\"main\" type=\"submit\" id=\"mainBtn\">Sign in →</button><div class=\"foot\">New here? <a href=\"#\">Create account</a></div></form><script>document.getElementById('f').addEventListener('submit',function(e){e.preventDefault();var err=document.getElementById('err');var em=document.getElementById('email').value.trim(),pw=document.getElementById('password').value;if(!/^[^\\s@]+@[^\\s@]+\\.[^\\s@]+$/.test(em)){err.textContent='Please enter a valid email.';err.style.display='block';return;}if(pw.length<8){err.textContent='Password must be at least 8 characters.';err.style.display='block';return;}err.style.display='none';document.getElementById('mainBtn').textContent='Signed in ✓';});</script></body></html>",
  "previewHeight": 600,
  "files": [
   {
    "name": "index.html",
    "lang": "html",
    "code": "<body><form class=\"card\" id=\"f\" novalidate><h1>Welcome back neon</h1><p class=\"sub\">Sign in to the future.</p><div class=\"err\" id=\"err\"></div><label>EMAIL</label><input id=\"email\" type=\"email\" placeholder=\"you@example.com\" autocomplete=\"email\"><label>PASSWORD</label><input id=\"password\" type=\"password\" placeholder=\"••••••••\" autocomplete=\"current-password\"><div class=\"row\"><label class=\"rem\"><input type=\"checkbox\" id=\"remember\"> Remember me</label><a href=\"#\">Forgot?</a></div><button class=\"main\" type=\"submit\" id=\"mainBtn\">Sign in →</button><div class=\"foot\">New here? <a href=\"#\">Create account</a></div></form>"
   },
   {
    "name": "style.css",
    "lang": "css",
    "code": "*{box-sizing:border-box}body{margin:0;min-height:100vh;display:grid;place-items:center;background:radial-gradient(600px 400px at 20% 0%,#701a75,transparent 60%),radial-gradient(500px 350px at 90% 100%,#164e63,transparent 60%),#050510;font-family:Inter,system-ui,sans-serif;padding:20px;color:#f8fafc}.card{width:min(420px,100%);background:#0d0a1a;border-radius:22px;padding:32px 28px;box-shadow:0 24px 60px rgba(0,0,0,.35)}h1{margin:0 0 6px;font-size:1.55rem}p.sub{margin:0 0 18px;opacity:.75;line-height:1.55}label{display:block;font-weight:800;font-size:.78rem;letter-spacing:.06em;margin:15px 0 6px}input{width:100%;padding:13px 14px;border-radius:12px;border:1.5px solid #7c3aed;background:#0b0812;color:#e9d5ff;font-size:1rem;box-shadow:inset 0 0 18px rgba(124,58,237,.15)}input:focus{outline:none;border-color:#ec4899;box-shadow:0 0 0 4px rgba(236,72,153,.18)}.row{display:flex;justify-content:space-between;align-items:center;margin-top:13px;font-size:.88rem}.row a{color:#d946ef;font-weight:800;text-decoration:none}.rem{display:flex!important;gap:8px;align-items:center;font-weight:600!important;letter-spacing:0!important;margin:0!important}button.main{width:100%;margin-top:18px;border:0;border-radius:999px;padding:14px;font-weight:900;cursor:pointer;background:#d946ef;color:#fff}button.main:hover{filter:brightness(1.12)}.err{display:none;background:#7f1d1d;color:#fecaca;border-radius:11px;padding:10px 12px;margin-bottom:12px}.foot{text-align:center;margin-top:18px;font-size:.9rem;opacity:.8}.foot a{color:#d946ef;font-weight:800;text-decoration:none}"
   },
   {
    "name": "script.js",
    "lang": "js",
    "code": "document.getElementById('f').addEventListener('submit',function(e){e.preventDefault();var err=document.getElementById('err');var em=document.getElementById('email').value.trim(),pw=document.getElementById('password').value;if(!/^[^\\s@]+@[^\\s@]+\\.[^\\s@]+$/.test(em)){err.textContent='Please enter a valid email.';err.style.display='block';return;}if(pw.length<8){err.textContent='Password must be at least 8 characters.';err.style.display='block';return;}err.style.display='none';document.getElementById('mainBtn').textContent='Signed in ✓';});"
   }
  ],
  "howto": "Pure CSS glow — swap the two accent colors in body/card styles for your brand.",
  "featured": true
 },
 {
  "id": "login-gradient-mesh",
  "title": "Gradient Mesh Login",
  "category": "Login & Auth",
  "desc": "Dreamy multi-color mesh background with a frosted white card.",
  "icon": "🌈",
  "difficulty": "Beginner",
  "tags": [
   "login",
   "gradient",
   "mesh",
   "modern"
  ],
  "stacks": [
   "html"
  ],
  "preview": "<!DOCTYPE html><html lang=\"en\"><head><meta charset=\"UTF-8\"><meta name=\"viewport\" content=\"width=device-width, initial-scale=1.0\"><style>*{box-sizing:border-box}body{margin:0;min-height:100vh;display:grid;place-items:center;background:radial-gradient(500px 320px at 15% 15%,#f9a8d4,transparent 60%),radial-gradient(520px 360px at 85% 10%,#93c5fd,transparent 60%),radial-gradient(460px 420px at 50% 100%,#fde68a,transparent 60%),#fdf4ff;font-family:Inter,system-ui,sans-serif;padding:20px;color:#f8fafc}.card{width:min(420px,100%);background:rgba(255,255,255,.9);border-radius:22px;padding:32px 28px;box-shadow:0 24px 60px rgba(0,0,0,.35)}h1{margin:0 0 6px;font-size:1.55rem}p.sub{margin:0 0 18px;opacity:.75;line-height:1.55}label{display:block;font-weight:800;font-size:.78rem;letter-spacing:.06em;margin:15px 0 6px}input{width:100%;padding:13px 14px;border-radius:12px;border:1.5px solid #cbd5e1;background:#fff;color:#0f172a;font-size:1rem}input:focus{outline:3px solid #dbeafe;border-color:#2563eb}.row{display:flex;justify-content:space-between;align-items:center;margin-top:13px;font-size:.88rem}.row a{color:#db2777;font-weight:800;text-decoration:none}.rem{display:flex!important;gap:8px;align-items:center;font-weight:600!important;letter-spacing:0!important;margin:0!important}button.main{width:100%;margin-top:18px;border:0;border-radius:999px;padding:14px;font-weight:900;cursor:pointer;background:#db2777;color:#fff}button.main:hover{filter:brightness(1.12)}.err{display:none;background:#7f1d1d;color:#fecaca;border-radius:11px;padding:10px 12px;margin-bottom:12px}.foot{text-align:center;margin-top:18px;font-size:.9rem;opacity:.8}.foot a{color:#db2777;font-weight:800;text-decoration:none}h1{color:#831843}.sub{color:#9d174d}.foot{color:#9d174d}.rem{color:#831843}label{color:#831843}.row a{color:#db2777}</style></head><body><form class=\"card\" id=\"f\" novalidate><h1>Hello again</h1><p class=\"sub\">Your workspace missed you.</p><div class=\"err\" id=\"err\"></div><label>EMAIL</label><input id=\"email\" type=\"email\" placeholder=\"you@example.com\" autocomplete=\"email\"><label>PASSWORD</label><input id=\"password\" type=\"password\" placeholder=\"••••••••\" autocomplete=\"current-password\"><div class=\"row\"><label class=\"rem\"><input type=\"checkbox\" id=\"remember\"> Remember me</label><a href=\"#\">Forgot?</a></div><button class=\"main\" type=\"submit\" id=\"mainBtn\">Sign in →</button><div class=\"foot\">New here? <a href=\"#\">Create account</a></div></form><script>document.getElementById('f').addEventListener('submit',function(e){e.preventDefault();var err=document.getElementById('err');var em=document.getElementById('email').value.trim(),pw=document.getElementById('password').value;if(!/^[^\\s@]+@[^\\s@]+\\.[^\\s@]+$/.test(em)){err.textContent='Please enter a valid email.';err.style.display='block';return;}if(pw.length<8){err.textContent='Password must be at least 8 characters.';err.style.display='block';return;}err.style.display='none';document.getElementById('mainBtn').textContent='Signed in ✓';});</script></body></html>",
  "previewHeight": 600,
  "files": [
   {
    "name": "index.html",
    "lang": "html",
    "code": "<body><form class=\"card\" id=\"f\" novalidate><h1>Hello again</h1><p class=\"sub\">Your workspace missed you.</p><div class=\"err\" id=\"err\"></div><label>EMAIL</label><input id=\"email\" type=\"email\" placeholder=\"you@example.com\" autocomplete=\"email\"><label>PASSWORD</label><input id=\"password\" type=\"password\" placeholder=\"••••••••\" autocomplete=\"current-password\"><div class=\"row\"><label class=\"rem\"><input type=\"checkbox\" id=\"remember\"> Remember me</label><a href=\"#\">Forgot?</a></div><button class=\"main\" type=\"submit\" id=\"mainBtn\">Sign in →</button><div class=\"foot\">New here? <a href=\"#\">Create account</a></div></form>"
   },
   {
    "name": "style.css",
    "lang": "css",
    "code": "*{box-sizing:border-box}body{margin:0;min-height:100vh;display:grid;place-items:center;background:radial-gradient(500px 320px at 15% 15%,#f9a8d4,transparent 60%),radial-gradient(520px 360px at 85% 10%,#93c5fd,transparent 60%),radial-gradient(460px 420px at 50% 100%,#fde68a,transparent 60%),#fdf4ff;font-family:Inter,system-ui,sans-serif;padding:20px;color:#f8fafc}.card{width:min(420px,100%);background:rgba(255,255,255,.9);border-radius:22px;padding:32px 28px;box-shadow:0 24px 60px rgba(0,0,0,.35)}h1{margin:0 0 6px;font-size:1.55rem}p.sub{margin:0 0 18px;opacity:.75;line-height:1.55}label{display:block;font-weight:800;font-size:.78rem;letter-spacing:.06em;margin:15px 0 6px}input{width:100%;padding:13px 14px;border-radius:12px;border:1.5px solid #cbd5e1;background:#fff;color:#0f172a;font-size:1rem}input:focus{outline:3px solid #dbeafe;border-color:#2563eb}.row{display:flex;justify-content:space-between;align-items:center;margin-top:13px;font-size:.88rem}.row a{color:#db2777;font-weight:800;text-decoration:none}.rem{display:flex!important;gap:8px;align-items:center;font-weight:600!important;letter-spacing:0!important;margin:0!important}button.main{width:100%;margin-top:18px;border:0;border-radius:999px;padding:14px;font-weight:900;cursor:pointer;background:#db2777;color:#fff}button.main:hover{filter:brightness(1.12)}.err{display:none;background:#7f1d1d;color:#fecaca;border-radius:11px;padding:10px 12px;margin-bottom:12px}.foot{text-align:center;margin-top:18px;font-size:.9rem;opacity:.8}.foot a{color:#db2777;font-weight:800;text-decoration:none}h1{color:#831843}.sub{color:#9d174d}.foot{color:#9d174d}.rem{color:#831843}label{color:#831843}.row a{color:#db2777}"
   },
   {
    "name": "script.js",
    "lang": "js",
    "code": "document.getElementById('f').addEventListener('submit',function(e){e.preventDefault();var err=document.getElementById('err');var em=document.getElementById('email').value.trim(),pw=document.getElementById('password').value;if(!/^[^\\s@]+@[^\\s@]+\\.[^\\s@]+$/.test(em)){err.textContent='Please enter a valid email.';err.style.display='block';return;}if(pw.length<8){err.textContent='Password must be at least 8 characters.';err.style.display='block';return;}err.style.display='none';document.getElementById('mainBtn').textContent='Signed in ✓';});"
   }
  ],
  "howto": "Mesh = three radial-gradients. Change the three color stops to re-theme instantly.",
  "featured": true
 },
 {
  "id": "login-split-panel",
  "title": "Split Brand Panel Login",
  "category": "Login & Auth",
  "desc": "Full-height gradient brand panel beside the form — collapses cleanly on mobile.",
  "icon": "🪟",
  "difficulty": "Beginner",
  "tags": [
   "login",
   "split",
   "brand",
   "responsive"
  ],
  "stacks": [
   "html"
  ],
  "preview": "<!DOCTYPE html><html lang=\"en\"><head><meta charset=\"UTF-8\"><meta name=\"viewport\" content=\"width=device-width, initial-scale=1.0\"><style>*{box-sizing:border-box}body{margin:0;min-height:100vh;display:grid;place-items:center;background:#eef2ff;font-family:Inter,system-ui;padding:20px;color:#0f172a}main{display:grid;grid-template-columns:1fr 1fr;width:min(920px,100%);background:white;border-radius:26px;overflow:hidden;box-shadow:0 28px 70px rgba(37,99,235,.18)}@media(max-width:760px){main{grid-template-columns:1fr}.brand{display:none}}.brand{background:linear-gradient(150deg,#f59e0b,#ec4899 55%,#8b5cf6);color:white;padding:44px;display:flex;flex-direction:column;justify-content:center}.brand .art{font-size:4.5rem;margin-bottom:18px}.brand h1{font-size:2.2rem;line-height:1.15;margin:0 0 12px}.brand p{line-height:1.65;color:#ffe4e6}.form{padding:40px 36px}label{display:block;font-weight:800;font-size:.78rem;letter-spacing:.06em;margin:15px 0 6px}input{width:100%;padding:13px;border:1.5px solid #cbd5e1;border-radius:12px;font-size:1rem}input:focus{outline:3px solid #dbeafe;border-color:#2563eb}button.main{width:100%;margin-top:20px;border:0;border-radius:999px;padding:15px;background:#2563eb;color:white;font-weight:900;cursor:pointer}.err{display:none;background:#fef2f2;color:#b91c1c;border:1px solid #fecaca;border-radius:11px;padding:10px 12px;margin-bottom:12px}.foot{text-align:center;color:#64748b;margin-top:18px}.foot a{color:#2563eb;font-weight:800;text-decoration:none}</style></head><body><main><section class=\"brand\"><div class=\"art\">🎨</div><h1>Design.<br>Develop.<br>Deploy.</h1><p>One account for your whole creative workflow — projects, reviews and publishing in one place.</p></section><form class=\"form\" id=\"f\" novalidate><h1 style=\"margin:0 0 6px\">Welcome back</h1><p style=\"color:#64748b;margin:0 0 18px\">Sign in to continue.</p><div class=\"err\" id=\"err\"></div><label>EMAIL</label><input id=\"email\" type=\"email\" placeholder=\"you@example.com\"><label>PASSWORD</label><input id=\"password\" type=\"password\" placeholder=\"••••••••\"><button class=\"main\" type=\"submit\" id=\"mainBtn\">Sign in →</button><p class=\"foot\">New here? <a href=\"#\">Create account</a></p></form></main><script>document.getElementById('f').addEventListener('submit',function(e){e.preventDefault();var err=document.getElementById('err');if(!/^[^\\s@]+@[^\\s@]+\\.[^\\s@]+$/.test(email.value.trim())){err.textContent='Please enter a valid email.';err.style.display='block';return;}if(password.value.length<8){err.textContent='Password needs 8+ characters.';err.style.display='block';return;}err.style.display='none';mainBtn.textContent='Signed in ✓';});</script></body></html>",
  "previewHeight": 620,
  "files": [
   {
    "name": "index.html",
    "lang": "html",
    "code": "<body><main><section class=\"brand\"><div class=\"art\">🎨</div><h1>Design.<br>Develop.<br>Deploy.</h1><p>One account for your whole creative workflow — projects, reviews and publishing in one place.</p></section><form class=\"form\" id=\"f\" novalidate><h1 style=\"margin:0 0 6px\">Welcome back</h1><p style=\"color:#64748b;margin:0 0 18px\">Sign in to continue.</p><div class=\"err\" id=\"err\"></div><label>EMAIL</label><input id=\"email\" type=\"email\" placeholder=\"you@example.com\"><label>PASSWORD</label><input id=\"password\" type=\"password\" placeholder=\"••••••••\"><button class=\"main\" type=\"submit\" id=\"mainBtn\">Sign in →</button><p class=\"foot\">New here? <a href=\"#\">Create account</a></p></form></main>"
   },
   {
    "name": "style.css",
    "lang": "css",
    "code": "*{box-sizing:border-box}body{margin:0;min-height:100vh;display:grid;place-items:center;background:#eef2ff;font-family:Inter,system-ui;padding:20px;color:#0f172a}main{display:grid;grid-template-columns:1fr 1fr;width:min(920px,100%);background:white;border-radius:26px;overflow:hidden;box-shadow:0 28px 70px rgba(37,99,235,.18)}@media(max-width:760px){main{grid-template-columns:1fr}.brand{display:none}}.brand{background:linear-gradient(150deg,#f59e0b,#ec4899 55%,#8b5cf6);color:white;padding:44px;display:flex;flex-direction:column;justify-content:center}.brand .art{font-size:4.5rem;margin-bottom:18px}.brand h1{font-size:2.2rem;line-height:1.15;margin:0 0 12px}.brand p{line-height:1.65;color:#ffe4e6}.form{padding:40px 36px}label{display:block;font-weight:800;font-size:.78rem;letter-spacing:.06em;margin:15px 0 6px}input{width:100%;padding:13px;border:1.5px solid #cbd5e1;border-radius:12px;font-size:1rem}input:focus{outline:3px solid #dbeafe;border-color:#2563eb}button.main{width:100%;margin-top:20px;border:0;border-radius:999px;padding:15px;background:#2563eb;color:white;font-weight:900;cursor:pointer}.err{display:none;background:#fef2f2;color:#b91c1c;border:1px solid #fecaca;border-radius:11px;padding:10px 12px;margin-bottom:12px}.foot{text-align:center;color:#64748b;margin-top:18px}.foot a{color:#2563eb;font-weight:800;text-decoration:none}"
   },
   {
    "name": "script.js",
    "lang": "js",
    "code": "document.getElementById('f').addEventListener('submit',function(e){e.preventDefault();var err=document.getElementById('err');if(!/^[^\\s@]+@[^\\s@]+\\.[^\\s@]+$/.test(email.value.trim())){err.textContent='Please enter a valid email.';err.style.display='block';return;}if(password.value.length<8){err.textContent='Password needs 8+ characters.';err.style.display='block';return;}err.style.display='none';mainBtn.textContent='Signed in ✓';});"
   }
  ],
  "howto": "Replace the emoji art block with your product screenshot or illustration.",
  "featured": true
 },
 {
  "id": "login-3d-tilt",
  "title": "3D Tilt Login Card",
  "category": "Login & Auth",
  "desc": "Card tilts in 3D toward the cursor with layered depth and shine.",
  "icon": "🃏",
  "difficulty": "Intermediate",
  "tags": [
   "login",
   "3d",
   "tilt",
   "animation"
  ],
  "stacks": [
   "html"
  ],
  "preview": "<!DOCTYPE html><html lang=\"en\"><head><meta charset=\"UTF-8\"><meta name=\"viewport\" content=\"width=device-width, initial-scale=1.0\"><style>*{box-sizing:border-box}body{margin:0;min-height:100vh;display:grid;place-items:center;background:radial-gradient(650px 420px at 50% 0%,#312e81,transparent 65%),#0b0812;font-family:Inter,system-ui,sans-serif;padding:20px;color:#f8fafc}.card{width:min(420px,100%);background:linear-gradient(160deg,#1e1b3a,#14102a);border-radius:22px;padding:32px 28px;box-shadow:0 24px 60px rgba(0,0,0,.35)}h1{margin:0 0 6px;font-size:1.55rem}p.sub{margin:0 0 18px;opacity:.75;line-height:1.55}label{display:block;font-weight:800;font-size:.78rem;letter-spacing:.06em;margin:15px 0 6px}input{width:100%;padding:13px 14px;border-radius:12px;border:1.5px solid #475569;background:#0f172a;color:#fff;font-size:1rem}input:focus{outline:3px solid rgba(255,255,255,.18);border-color:#f59e0b}.row{display:flex;justify-content:space-between;align-items:center;margin-top:13px;font-size:.88rem}.row a{color:#8b5cf6;font-weight:800;text-decoration:none}.rem{display:flex!important;gap:8px;align-items:center;font-weight:600!important;letter-spacing:0!important;margin:0!important}button.main{width:100%;margin-top:18px;border:0;border-radius:999px;padding:14px;font-weight:900;cursor:pointer;background:#8b5cf6;color:#fff}button.main:hover{filter:brightness(1.12)}.err{display:none;background:#7f1d1d;color:#fecaca;border-radius:11px;padding:10px 12px;margin-bottom:12px}.foot{text-align:center;margin-top:18px;font-size:.9rem;opacity:.8}.foot a{color:#8b5cf6;font-weight:800;text-decoration:none}.card{transform-style:preserve-3d;transition:transform .18s ease-out;position:relative;overflow:hidden}.card:before{content:\"\";position:absolute;inset:0;background:radial-gradient(420px circle at var(--mx,50%) var(--my,50%),rgba(255,255,255,.14),transparent 45%);pointer-events:none}.card h1,.card .sub,.card label,.card input{transform:translateZ(28px)}</style></head><body><form class=\"card\" id=\"f\" novalidate><h1>Tilt to login</h1><p class=\"sub\">Move your mouse — the card follows.</p><div class=\"err\" id=\"err\"></div><label>EMAIL</label><input id=\"email\" type=\"email\" placeholder=\"you@example.com\" autocomplete=\"email\"><label>PASSWORD</label><input id=\"password\" type=\"password\" placeholder=\"••••••••\" autocomplete=\"current-password\"><div class=\"row\"><label class=\"rem\"><input type=\"checkbox\" id=\"remember\"> Remember me</label><a href=\"#\">Forgot?</a></div><button class=\"main\" type=\"submit\" id=\"mainBtn\">Sign in →</button><div class=\"foot\">New here? <a href=\"#\">Create account</a></div></form><script>document.getElementById('f').addEventListener('submit',function(e){e.preventDefault();var err=document.getElementById('err');var em=document.getElementById('email').value.trim(),pw=document.getElementById('password').value;if(!/^[^\\s@]+@[^\\s@]+\\.[^\\s@]+$/.test(em)){err.textContent='Please enter a valid email.';err.style.display='block';return;}if(pw.length<8){err.textContent='Password must be at least 8 characters.';err.style.display='block';return;}err.style.display='none';document.getElementById('mainBtn').textContent='Signed in ✓';});var card=document.querySelector('.card');\ncard.addEventListener('pointermove',function(e){var r=card.getBoundingClientRect(),px=(e.clientX-r.left)/r.width,py=(e.clientY-r.top)/r.height;card.style.transform='perspective(900px) rotateY('+((px-.5)*14)+'deg) rotateX('+((.5-py)*14)+'deg)';card.style.setProperty('--mx',(px*100)+'%');card.style.setProperty('--my',(py*100)+'%');});\ncard.addEventListener('pointerleave',function(){card.style.transform='perspective(900px) rotateY(0) rotateX(0)';});</script></body></html>",
  "previewHeight": 640,
  "files": [
   {
    "name": "index.html",
    "lang": "html",
    "code": "<body><form class=\"card\" id=\"f\" novalidate><h1>Tilt to login</h1><p class=\"sub\">Move your mouse — the card follows.</p><div class=\"err\" id=\"err\"></div><label>EMAIL</label><input id=\"email\" type=\"email\" placeholder=\"you@example.com\" autocomplete=\"email\"><label>PASSWORD</label><input id=\"password\" type=\"password\" placeholder=\"••••••••\" autocomplete=\"current-password\"><div class=\"row\"><label class=\"rem\"><input type=\"checkbox\" id=\"remember\"> Remember me</label><a href=\"#\">Forgot?</a></div><button class=\"main\" type=\"submit\" id=\"mainBtn\">Sign in →</button><div class=\"foot\">New here? <a href=\"#\">Create account</a></div></form>"
   },
   {
    "name": "style.css",
    "lang": "css",
    "code": "*{box-sizing:border-box}body{margin:0;min-height:100vh;display:grid;place-items:center;background:radial-gradient(650px 420px at 50% 0%,#312e81,transparent 65%),#0b0812;font-family:Inter,system-ui,sans-serif;padding:20px;color:#f8fafc}.card{width:min(420px,100%);background:linear-gradient(160deg,#1e1b3a,#14102a);border-radius:22px;padding:32px 28px;box-shadow:0 24px 60px rgba(0,0,0,.35)}h1{margin:0 0 6px;font-size:1.55rem}p.sub{margin:0 0 18px;opacity:.75;line-height:1.55}label{display:block;font-weight:800;font-size:.78rem;letter-spacing:.06em;margin:15px 0 6px}input{width:100%;padding:13px 14px;border-radius:12px;border:1.5px solid #475569;background:#0f172a;color:#fff;font-size:1rem}input:focus{outline:3px solid rgba(255,255,255,.18);border-color:#f59e0b}.row{display:flex;justify-content:space-between;align-items:center;margin-top:13px;font-size:.88rem}.row a{color:#8b5cf6;font-weight:800;text-decoration:none}.rem{display:flex!important;gap:8px;align-items:center;font-weight:600!important;letter-spacing:0!important;margin:0!important}button.main{width:100%;margin-top:18px;border:0;border-radius:999px;padding:14px;font-weight:900;cursor:pointer;background:#8b5cf6;color:#fff}button.main:hover{filter:brightness(1.12)}.err{display:none;background:#7f1d1d;color:#fecaca;border-radius:11px;padding:10px 12px;margin-bottom:12px}.foot{text-align:center;margin-top:18px;font-size:.9rem;opacity:.8}.foot a{color:#8b5cf6;font-weight:800;text-decoration:none}.card{transform-style:preserve-3d;transition:transform .18s ease-out;position:relative;overflow:hidden}.card:before{content:\"\";position:absolute;inset:0;background:radial-gradient(420px circle at var(--mx,50%) var(--my,50%),rgba(255,255,255,.14),transparent 45%);pointer-events:none}.card h1,.card .sub,.card label,.card input{transform:translateZ(28px)}"
   },
   {
    "name": "script.js",
    "lang": "js",
    "code": "document.getElementById('f').addEventListener('submit',function(e){e.preventDefault();var err=document.getElementById('err');var em=document.getElementById('email').value.trim(),pw=document.getElementById('password').value;if(!/^[^\\s@]+@[^\\s@]+\\.[^\\s@]+$/.test(em)){err.textContent='Please enter a valid email.';err.style.display='block';return;}if(pw.length<8){err.textContent='Password must be at least 8 characters.';err.style.display='block';return;}err.style.display='none';document.getElementById('mainBtn').textContent='Signed in ✓';});var card=document.querySelector('.card');\ncard.addEventListener('pointermove',function(e){var r=card.getBoundingClientRect(),px=(e.clientX-r.left)/r.width,py=(e.clientY-r.top)/r.height;card.style.transform='perspective(900px) rotateY('+((px-.5)*14)+'deg) rotateX('+((.5-py)*14)+'deg)';card.style.setProperty('--mx',(px*100)+'%');card.style.setProperty('--my',(py*100)+'%');});\ncard.addEventListener('pointerleave',function(){card.style.transform='perspective(900px) rotateY(0) rotateX(0)';});"
   }
  ],
  "howto": "Tilt ±7deg with translateZ layers. Disable tilt on touch via (hover:none) media query.",
  "featured": true
 },
 {
  "id": "login-topbar",
  "title": "Top-Bar Minimal Login",
  "category": "Login & Auth",
  "desc": "Floating card with a top brand bar — great for SaaS dashboards and admin tools.",
  "icon": "▭",
  "difficulty": "Beginner",
  "tags": [
   "login",
   "minimal",
   "saas",
   "clean"
  ],
  "stacks": [
   "html"
  ],
  "preview": "<!DOCTYPE html><html lang=\"en\"><head><meta charset=\"UTF-8\"><meta name=\"viewport\" content=\"width=device-width, initial-scale=1.0\"><style>*{box-sizing:border-box}body{margin:0;min-height:100vh;display:grid;place-items:center;background:linear-gradient(180deg,#e0f2fe,#f8fafc);font-family:Inter,system-ui,sans-serif;padding:20px;color:#f8fafc}.card{width:min(420px,100%);background:#ffffff;border-radius:22px;padding:32px 28px;box-shadow:0 24px 60px rgba(0,0,0,.35)}h1{margin:0 0 6px;font-size:1.55rem}p.sub{margin:0 0 18px;opacity:.75;line-height:1.55}label{display:block;font-weight:800;font-size:.78rem;letter-spacing:.06em;margin:15px 0 6px}input{width:100%;padding:13px 14px;border-radius:12px;border:1.5px solid #cbd5e1;background:#fff;color:#0f172a;font-size:1rem}input:focus{outline:3px solid #dbeafe;border-color:#2563eb}.row{display:flex;justify-content:space-between;align-items:center;margin-top:13px;font-size:.88rem}.row a{color:#0284c7;font-weight:800;text-decoration:none}.rem{display:flex!important;gap:8px;align-items:center;font-weight:600!important;letter-spacing:0!important;margin:0!important}button.main{width:100%;margin-top:18px;border:0;border-radius:999px;padding:14px;font-weight:900;cursor:pointer;background:#0284c7;color:#fff}button.main:hover{filter:brightness(1.12)}.err{display:none;background:#7f1d1d;color:#fecaca;border-radius:11px;padding:10px 12px;margin-bottom:12px}.foot{text-align:center;margin-top:18px;font-size:.9rem;opacity:.8}.foot a{color:#0284c7;font-weight:800;text-decoration:none}h1{color:#0f172a}.sub{color:#64748b}label{color:#334155}.rem{color:#334155}.foot{color:#64748b}.card{border-top:6px solid #0284c7;color:#0f172a}</style></head><body><form class=\"card\" id=\"f\" novalidate><h1>Account sign in</h1><p class=\"sub\">Use your work email to continue.</p><div class=\"err\" id=\"err\"></div><label>EMAIL</label><input id=\"email\" type=\"email\" placeholder=\"you@example.com\" autocomplete=\"email\"><label>PASSWORD</label><input id=\"password\" type=\"password\" placeholder=\"••••••••\" autocomplete=\"current-password\"><div class=\"row\"><label class=\"rem\"><input type=\"checkbox\" id=\"remember\"> Remember me</label><a href=\"#\">Forgot?</a></div><button class=\"main\" type=\"submit\" id=\"mainBtn\">Sign in →</button><div class=\"foot\">New here? <a href=\"#\">Create account</a></div></form><script>document.getElementById('f').addEventListener('submit',function(e){e.preventDefault();var err=document.getElementById('err');var em=document.getElementById('email').value.trim(),pw=document.getElementById('password').value;if(!/^[^\\s@]+@[^\\s@]+\\.[^\\s@]+$/.test(em)){err.textContent='Please enter a valid email.';err.style.display='block';return;}if(pw.length<8){err.textContent='Password must be at least 8 characters.';err.style.display='block';return;}err.style.display='none';document.getElementById('mainBtn').textContent='Signed in ✓';});</script></body></html>",
  "previewHeight": 600,
  "files": [
   {
    "name": "index.html",
    "lang": "html",
    "code": "<body><form class=\"card\" id=\"f\" novalidate><h1>Account sign in</h1><p class=\"sub\">Use your work email to continue.</p><div class=\"err\" id=\"err\"></div><label>EMAIL</label><input id=\"email\" type=\"email\" placeholder=\"you@example.com\" autocomplete=\"email\"><label>PASSWORD</label><input id=\"password\" type=\"password\" placeholder=\"••••••••\" autocomplete=\"current-password\"><div class=\"row\"><label class=\"rem\"><input type=\"checkbox\" id=\"remember\"> Remember me</label><a href=\"#\">Forgot?</a></div><button class=\"main\" type=\"submit\" id=\"mainBtn\">Sign in →</button><div class=\"foot\">New here? <a href=\"#\">Create account</a></div></form>"
   },
   {
    "name": "style.css",
    "lang": "css",
    "code": "*{box-sizing:border-box}body{margin:0;min-height:100vh;display:grid;place-items:center;background:linear-gradient(180deg,#e0f2fe,#f8fafc);font-family:Inter,system-ui,sans-serif;padding:20px;color:#f8fafc}.card{width:min(420px,100%);background:#ffffff;border-radius:22px;padding:32px 28px;box-shadow:0 24px 60px rgba(0,0,0,.35)}h1{margin:0 0 6px;font-size:1.55rem}p.sub{margin:0 0 18px;opacity:.75;line-height:1.55}label{display:block;font-weight:800;font-size:.78rem;letter-spacing:.06em;margin:15px 0 6px}input{width:100%;padding:13px 14px;border-radius:12px;border:1.5px solid #cbd5e1;background:#fff;color:#0f172a;font-size:1rem}input:focus{outline:3px solid #dbeafe;border-color:#2563eb}.row{display:flex;justify-content:space-between;align-items:center;margin-top:13px;font-size:.88rem}.row a{color:#0284c7;font-weight:800;text-decoration:none}.rem{display:flex!important;gap:8px;align-items:center;font-weight:600!important;letter-spacing:0!important;margin:0!important}button.main{width:100%;margin-top:18px;border:0;border-radius:999px;padding:14px;font-weight:900;cursor:pointer;background:#0284c7;color:#fff}button.main:hover{filter:brightness(1.12)}.err{display:none;background:#7f1d1d;color:#fecaca;border-radius:11px;padding:10px 12px;margin-bottom:12px}.foot{text-align:center;margin-top:18px;font-size:.9rem;opacity:.8}.foot a{color:#0284c7;font-weight:800;text-decoration:none}h1{color:#0f172a}.sub{color:#64748b}label{color:#334155}.rem{color:#334155}.foot{color:#64748b}.card{border-top:6px solid #0284c7;color:#0f172a}"
   },
   {
    "name": "script.js",
    "lang": "js",
    "code": "document.getElementById('f').addEventListener('submit',function(e){e.preventDefault();var err=document.getElementById('err');var em=document.getElementById('email').value.trim(),pw=document.getElementById('password').value;if(!/^[^\\s@]+@[^\\s@]+\\.[^\\s@]+$/.test(em)){err.textContent='Please enter a valid email.';err.style.display='block';return;}if(pw.length<8){err.textContent='Password must be at least 8 characters.';err.style.display='block';return;}err.style.display='none';document.getElementById('mainBtn').textContent='Signed in ✓';});"
   }
  ],
  "howto": "The colored top border is the whole trick — change it to match your brand.",
  "featured": false
 },
 {
  "id": "login-mobile-otp",
  "title": "Mobile OTP Login",
  "category": "Login & Auth",
  "desc": "Phone-number first login with OTP boxes — the pattern Indian apps use daily.",
  "icon": "📱",
  "difficulty": "Beginner",
  "tags": [
   "login",
   "mobile",
   "otp",
   "phone"
  ],
  "stacks": [
   "html"
  ],
  "preview": "<!DOCTYPE html><html lang=\"en\"><head><meta charset=\"UTF-8\"><meta name=\"viewport\" content=\"width=device-width, initial-scale=1.0\"><style>*{box-sizing:border-box}body{margin:0;min-height:100vh;display:grid;place-items:center;background:linear-gradient(150deg,#ecfeff,#f0fdf4);font-family:Inter,system-ui;padding:20px;color:#164e63;text-align:center}.card{width:min(440px,100%);background:white;border:1px solid #a5f3fc;border-radius:26px;padding:34px;box-shadow:0 24px 60px rgba(8,145,178,.16)}.phone{font-size:3rem}h1{margin:10px 0 6px}.sub{color:#64748b;line-height:1.6;margin:0 0 18px}label{display:block;text-align:left;font-weight:800;font-size:.78rem;letter-spacing:.06em;margin:14px 0 6px}input{width:100%;padding:13px;border:1.5px solid #a5f3fc;border-radius:12px;font-size:1rem;text-align:center}.otp{display:flex;gap:9px;justify-content:center;margin:16px 0}.otp input{width:56px;height:62px;font-size:1.4rem;font-weight:900;text-align:center;padding:0}.err{display:none;border-radius:11px;padding:10px 12px;margin-bottom:12px;font-weight:800}button.main{width:100%;border:0;border-radius:999px;padding:15px;background:#0891b2;color:white;font-weight:900;cursor:pointer}button.ghost{width:100%;margin-top:10px;border:1.5px solid #a5f3fc;background:white;color:#155e75;border-radius:999px;padding:14px;font-weight:900;cursor:pointer}.foot{color:#94a3b8;font-size:.85rem;margin-top:16px}</style></head><body><form class=\"card\" id=\"f\" novalidate><div class=\"phone\">📱</div><h1>Login with OTP</h1><p class=\"sub\">No password needed. We’ll text a 4-digit code (demo: 1234).</p><div class=\"err\" id=\"err\"></div><label>MOBILE NUMBER</label><input id=\"phone\" placeholder=\"+91 98765 43210\"><div class=\"otp\" id=\"otpRow\"></div><button type=\"button\" class=\"main\" id=\"sendBtn\">Send OTP</button><button type=\"button\" class=\"ghost\" id=\"verifyBtn\">Verify & sign in</button><p class=\"foot\">By continuing you agree to our Terms.</p></form><script>\nvar boxes=[];\nfor(var i=0;i<4;i++){var inp=document.createElement('input');inp.maxLength=1;inp.inputMode='numeric';inp.setAttribute('aria-label','Digit '+(i+1));\n inp.oninput=function(){this.value=this.value.replace(/[^0-9]/g,'');var idx=boxes.indexOf(this);if(this.value&&idx<3)boxes[idx+1].focus();};\n inp.onkeydown=function(e){var idx=boxes.indexOf(this);if(e.key==='Backspace'&&!this.value&&idx>0)boxes[idx-1].focus();};\n otpRow.appendChild(inp);boxes.push(inp);}\ndocument.getElementById('sendBtn').onclick=function(){if(!/^\\+?[0-9 ]{10,15}$/.test(phone.value.trim())){err.textContent='Enter a valid mobile number.';err.style.display='block';return;}err.style.display='none';sendBtn.textContent='OTP sent ✓ (demo code 1234)';boxes[0].focus();};\ndocument.getElementById('verifyBtn').onclick=function(){var code=boxes.map(function(b){return b.value}).join('');err.style.display='block';err.style.background=code==='1234'?'#dcfce7':'#fee2e2';err.style.color=code==='1234'?'#166534':'#991b1b';err.textContent=code==='1234'?'✓ Verified — welcome!':'✕ Wrong code. Demo code is 1234.';};\n</script></body></html>",
  "previewHeight": 640,
  "files": [
   {
    "name": "index.html",
    "lang": "html",
    "code": "<body><form class=\"card\" id=\"f\" novalidate><div class=\"phone\">📱</div><h1>Login with OTP</h1><p class=\"sub\">No password needed. We’ll text a 4-digit code (demo: 1234).</p><div class=\"err\" id=\"err\"></div><label>MOBILE NUMBER</label><input id=\"phone\" placeholder=\"+91 98765 43210\"><div class=\"otp\" id=\"otpRow\"></div><button type=\"button\" class=\"main\" id=\"sendBtn\">Send OTP</button><button type=\"button\" class=\"ghost\" id=\"verifyBtn\">Verify & sign in</button><p class=\"foot\">By continuing you agree to our Terms.</p></form>"
   },
   {
    "name": "style.css",
    "lang": "css",
    "code": "*{box-sizing:border-box}body{margin:0;min-height:100vh;display:grid;place-items:center;background:linear-gradient(150deg,#ecfeff,#f0fdf4);font-family:Inter,system-ui;padding:20px;color:#164e63;text-align:center}.card{width:min(440px,100%);background:white;border:1px solid #a5f3fc;border-radius:26px;padding:34px;box-shadow:0 24px 60px rgba(8,145,178,.16)}.phone{font-size:3rem}h1{margin:10px 0 6px}.sub{color:#64748b;line-height:1.6;margin:0 0 18px}label{display:block;text-align:left;font-weight:800;font-size:.78rem;letter-spacing:.06em;margin:14px 0 6px}input{width:100%;padding:13px;border:1.5px solid #a5f3fc;border-radius:12px;font-size:1rem;text-align:center}.otp{display:flex;gap:9px;justify-content:center;margin:16px 0}.otp input{width:56px;height:62px;font-size:1.4rem;font-weight:900;text-align:center;padding:0}.err{display:none;border-radius:11px;padding:10px 12px;margin-bottom:12px;font-weight:800}button.main{width:100%;border:0;border-radius:999px;padding:15px;background:#0891b2;color:white;font-weight:900;cursor:pointer}button.ghost{width:100%;margin-top:10px;border:1.5px solid #a5f3fc;background:white;color:#155e75;border-radius:999px;padding:14px;font-weight:900;cursor:pointer}.foot{color:#94a3b8;font-size:.85rem;margin-top:16px}"
   },
   {
    "name": "script.js",
    "lang": "js",
    "code": "var boxes=[];\nfor(var i=0;i<4;i++){var inp=document.createElement('input');inp.maxLength=1;inp.inputMode='numeric';inp.setAttribute('aria-label','Digit '+(i+1));\n inp.oninput=function(){this.value=this.value.replace(/[^0-9]/g,'');var idx=boxes.indexOf(this);if(this.value&&idx<3)boxes[idx+1].focus();};\n inp.onkeydown=function(e){var idx=boxes.indexOf(this);if(e.key==='Backspace'&&!this.value&&idx>0)boxes[idx-1].focus();};\n otpRow.appendChild(inp);boxes.push(inp);}\ndocument.getElementById('sendBtn').onclick=function(){if(!/^\\+?[0-9 ]{10,15}$/.test(phone.value.trim())){err.textContent='Enter a valid mobile number.';err.style.display='block';return;}err.style.display='none';sendBtn.textContent='OTP sent ✓ (demo code 1234)';boxes[0].focus();};\ndocument.getElementById('verifyBtn').onclick=function(){var code=boxes.map(function(b){return b.value}).join('');err.style.display='block';err.style.background=code==='1234'?'#dcfce7':'#fee2e2';err.style.color=code==='1234'?'#166534':'#991b1b';err.textContent=code==='1234'?'✓ Verified — welcome!':'✕ Wrong code. Demo code is 1234.';};"
   }
  ],
  "howto": "Demo code is 1234. Replace send/verify with your SMS provider (Twilio/MSG91) calls.",
  "featured": true
 },
 {
  "id": "login-gradient-border",
  "title": "Animated Gradient Border Login",
  "category": "Login & Auth",
  "desc": "Conic-gradient border that rotates around the card — pure CSS motion.",
  "icon": "🌈",
  "difficulty": "Intermediate",
  "tags": [
   "login",
   "gradient",
   "border",
   "animation"
  ],
  "stacks": [
   "html"
  ],
  "preview": "<!DOCTYPE html><html lang=\"en\"><head><meta charset=\"UTF-8\"><meta name=\"viewport\" content=\"width=device-width, initial-scale=1.0\"><style>*{box-sizing:border-box}body{margin:0;min-height:100vh;display:grid;place-items:center;background:radial-gradient(600px 380px at 50% 0%,#3b0764,transparent 65%),#0a0614;font-family:Inter,system-ui,sans-serif;padding:20px;color:#f8fafc}.card{width:min(420px,100%);background:#120b22;border-radius:22px;padding:32px 28px;box-shadow:0 24px 60px rgba(0,0,0,.35)}h1{margin:0 0 6px;font-size:1.55rem}p.sub{margin:0 0 18px;opacity:.75;line-height:1.55}label{display:block;font-weight:800;font-size:.78rem;letter-spacing:.06em;margin:15px 0 6px}input{width:100%;padding:13px 14px;border-radius:12px;border:1.5px solid #7c3aed;background:#0b0812;color:#e9d5ff;font-size:1rem;box-shadow:inset 0 0 18px rgba(124,58,237,.15)}input:focus{outline:none;border-color:#ec4899;box-shadow:0 0 0 4px rgba(236,72,153,.18)}.row{display:flex;justify-content:space-between;align-items:center;margin-top:13px;font-size:.88rem}.row a{color:#a855f7;font-weight:800;text-decoration:none}.rem{display:flex!important;gap:8px;align-items:center;font-weight:600!important;letter-spacing:0!important;margin:0!important}button.main{width:100%;margin-top:18px;border:0;border-radius:999px;padding:14px;font-weight:900;cursor:pointer;background:#a855f7;color:#fff}button.main:hover{filter:brightness(1.12)}.err{display:none;background:#7f1d1d;color:#fecaca;border-radius:11px;padding:10px 12px;margin-bottom:12px}.foot{text-align:center;margin-top:18px;font-size:.9rem;opacity:.8}.foot a{color:#a855f7;font-weight:800;text-decoration:none}.card{position:relative;border:2px solid transparent;background:linear-gradient(#120b22,#120b22) padding-box,conic-gradient(from var(--a),#f59e0b,#ec4899,#8b5cf6,#06b6d4,#f59e0b) border-box;animation:spin-border 5s linear infinite}@property --a{syntax:\"<angle>\";initial-value:0deg;inherits:false}@keyframes spin-border{to{--a:360deg}}</style></head><body><form class=\"card\" id=\"f\" novalidate><h1>Glow sign in</h1><p class=\"sub\">A living border around your card.</p><div class=\"err\" id=\"err\"></div><label>EMAIL</label><input id=\"email\" type=\"email\" placeholder=\"you@example.com\" autocomplete=\"email\"><label>PASSWORD</label><input id=\"password\" type=\"password\" placeholder=\"••••••••\" autocomplete=\"current-password\"><div class=\"row\"><label class=\"rem\"><input type=\"checkbox\" id=\"remember\"> Remember me</label><a href=\"#\">Forgot?</a></div><button class=\"main\" type=\"submit\" id=\"mainBtn\">Sign in →</button><div class=\"foot\">New here? <a href=\"#\">Create account</a></div></form><script>document.getElementById('f').addEventListener('submit',function(e){e.preventDefault();var err=document.getElementById('err');var em=document.getElementById('email').value.trim(),pw=document.getElementById('password').value;if(!/^[^\\s@]+@[^\\s@]+\\.[^\\s@]+$/.test(em)){err.textContent='Please enter a valid email.';err.style.display='block';return;}if(pw.length<8){err.textContent='Password must be at least 8 characters.';err.style.display='block';return;}err.style.display='none';document.getElementById('mainBtn').textContent='Signed in ✓';});</script></body></html>",
  "previewHeight": 620,
  "files": [
   {
    "name": "index.html",
    "lang": "html",
    "code": "<body><form class=\"card\" id=\"f\" novalidate><h1>Glow sign in</h1><p class=\"sub\">A living border around your card.</p><div class=\"err\" id=\"err\"></div><label>EMAIL</label><input id=\"email\" type=\"email\" placeholder=\"you@example.com\" autocomplete=\"email\"><label>PASSWORD</label><input id=\"password\" type=\"password\" placeholder=\"••••••••\" autocomplete=\"current-password\"><div class=\"row\"><label class=\"rem\"><input type=\"checkbox\" id=\"remember\"> Remember me</label><a href=\"#\">Forgot?</a></div><button class=\"main\" type=\"submit\" id=\"mainBtn\">Sign in →</button><div class=\"foot\">New here? <a href=\"#\">Create account</a></div></form>"
   },
   {
    "name": "style.css",
    "lang": "css",
    "code": "*{box-sizing:border-box}body{margin:0;min-height:100vh;display:grid;place-items:center;background:radial-gradient(600px 380px at 50% 0%,#3b0764,transparent 65%),#0a0614;font-family:Inter,system-ui,sans-serif;padding:20px;color:#f8fafc}.card{width:min(420px,100%);background:#120b22;border-radius:22px;padding:32px 28px;box-shadow:0 24px 60px rgba(0,0,0,.35)}h1{margin:0 0 6px;font-size:1.55rem}p.sub{margin:0 0 18px;opacity:.75;line-height:1.55}label{display:block;font-weight:800;font-size:.78rem;letter-spacing:.06em;margin:15px 0 6px}input{width:100%;padding:13px 14px;border-radius:12px;border:1.5px solid #7c3aed;background:#0b0812;color:#e9d5ff;font-size:1rem;box-shadow:inset 0 0 18px rgba(124,58,237,.15)}input:focus{outline:none;border-color:#ec4899;box-shadow:0 0 0 4px rgba(236,72,153,.18)}.row{display:flex;justify-content:space-between;align-items:center;margin-top:13px;font-size:.88rem}.row a{color:#a855f7;font-weight:800;text-decoration:none}.rem{display:flex!important;gap:8px;align-items:center;font-weight:600!important;letter-spacing:0!important;margin:0!important}button.main{width:100%;margin-top:18px;border:0;border-radius:999px;padding:14px;font-weight:900;cursor:pointer;background:#a855f7;color:#fff}button.main:hover{filter:brightness(1.12)}.err{display:none;background:#7f1d1d;color:#fecaca;border-radius:11px;padding:10px 12px;margin-bottom:12px}.foot{text-align:center;margin-top:18px;font-size:.9rem;opacity:.8}.foot a{color:#a855f7;font-weight:800;text-decoration:none}.card{position:relative;border:2px solid transparent;background:linear-gradient(#120b22,#120b22) padding-box,conic-gradient(from var(--a),#f59e0b,#ec4899,#8b5cf6,#06b6d4,#f59e0b) border-box;animation:spin-border 5s linear infinite}@property --a{syntax:\"<angle>\";initial-value:0deg;inherits:false}@keyframes spin-border{to{--a:360deg}}"
   },
   {
    "name": "script.js",
    "lang": "js",
    "code": "document.getElementById('f').addEventListener('submit',function(e){e.preventDefault();var err=document.getElementById('err');var em=document.getElementById('email').value.trim(),pw=document.getElementById('password').value;if(!/^[^\\s@]+@[^\\s@]+\\.[^\\s@]+$/.test(em)){err.textContent='Please enter a valid email.';err.style.display='block';return;}if(pw.length<8){err.textContent='Password must be at least 8 characters.';err.style.display='block';return;}err.style.display='none';document.getElementById('mainBtn').textContent='Signed in ✓';});"
   }
  ],
  "howto": "Uses CSS @property for the rotating angle. Older browsers keep a static gradient border.",
  "featured": true
 },
 {
  "id": "login-neumorphic",
  "title": "Neumorphic Soft Login",
  "category": "Login & Auth",
  "desc": "Soft extruded light UI — pressed-in inputs and raised buttons, no hard shadows.",
  "icon": "☁️",
  "difficulty": "Beginner",
  "tags": [
   "login",
   "neumorphism",
   "soft",
   "light"
  ],
  "stacks": [
   "html"
  ],
  "preview": "<!DOCTYPE html><html lang=\"en\"><head><meta charset=\"UTF-8\"><meta name=\"viewport\" content=\"width=device-width, initial-scale=1.0\"><style>*{box-sizing:border-box}body{margin:0;min-height:100vh;display:grid;place-items:center;background:linear-gradient(145deg,#e6e9f5,#dfe4f3);font-family:Inter,system-ui,sans-serif;padding:20px;color:#f8fafc}.card{width:min(420px,100%);background:#e6e9f5;border-radius:22px;padding:32px 28px;box-shadow:0 24px 60px rgba(0,0,0,.35)}h1{margin:0 0 6px;font-size:1.55rem}p.sub{margin:0 0 18px;opacity:.75;line-height:1.55}label{display:block;font-weight:800;font-size:.78rem;letter-spacing:.06em;margin:15px 0 6px}input{width:100%;padding:14px 16px;border:0;border-radius:16px;background:#e6e9f5;color:#334155;font-size:1rem;box-shadow:inset 5px 5px 10px #c8cede,inset -5px -5px 10px #ffffff}input:focus{outline:2px solid #a5b4fc}.row{display:flex;justify-content:space-between;align-items:center;margin-top:13px;font-size:.88rem}.row a{color:#6366f1;font-weight:800;text-decoration:none}.rem{display:flex!important;gap:8px;align-items:center;font-weight:600!important;letter-spacing:0!important;margin:0!important}button.main{width:100%;margin-top:18px;border:0;border-radius:999px;padding:14px;font-weight:900;cursor:pointer;background:#6366f1;color:#fff}button.main:hover{filter:brightness(1.12)}.err{display:none;background:#7f1d1d;color:#fecaca;border-radius:11px;padding:10px 12px;margin-bottom:12px}.foot{text-align:center;margin-top:18px;font-size:.9rem;opacity:.8}.foot a{color:#6366f1;font-weight:800;text-decoration:none}.card{box-shadow:10px 10px 24px #c3cadf,-10px -10px 24px #ffffff;color:#334155}h1{color:#1e293b}.sub{color:#64748b}label{color:#475569}.rem{color:#475569}.foot{color:#64748b}button.main{box-shadow:6px 6px 14px #c3cadf,-6px -6px 14px #ffffff}</style></head><body><form class=\"card\" id=\"f\" novalidate><h1>Soft sign in</h1><p class=\"sub\">Gentle, tactile, calm.</p><div class=\"err\" id=\"err\"></div><label>EMAIL</label><input id=\"email\" type=\"email\" placeholder=\"you@example.com\" autocomplete=\"email\"><label>PASSWORD</label><input id=\"password\" type=\"password\" placeholder=\"••••••••\" autocomplete=\"current-password\"><div class=\"row\"><label class=\"rem\"><input type=\"checkbox\" id=\"remember\"> Remember me</label><a href=\"#\">Forgot?</a></div><button class=\"main\" type=\"submit\" id=\"mainBtn\">Sign in →</button><div class=\"foot\">New here? <a href=\"#\">Create account</a></div></form><script>document.getElementById('f').addEventListener('submit',function(e){e.preventDefault();var err=document.getElementById('err');var em=document.getElementById('email').value.trim(),pw=document.getElementById('password').value;if(!/^[^\\s@]+@[^\\s@]+\\.[^\\s@]+$/.test(em)){err.textContent='Please enter a valid email.';err.style.display='block';return;}if(pw.length<8){err.textContent='Password must be at least 8 characters.';err.style.display='block';return;}err.style.display='none';document.getElementById('mainBtn').textContent='Signed in ✓';});</script></body></html>",
  "previewHeight": 640,
  "files": [
   {
    "name": "index.html",
    "lang": "html",
    "code": "<body><form class=\"card\" id=\"f\" novalidate><h1>Soft sign in</h1><p class=\"sub\">Gentle, tactile, calm.</p><div class=\"err\" id=\"err\"></div><label>EMAIL</label><input id=\"email\" type=\"email\" placeholder=\"you@example.com\" autocomplete=\"email\"><label>PASSWORD</label><input id=\"password\" type=\"password\" placeholder=\"••••••••\" autocomplete=\"current-password\"><div class=\"row\"><label class=\"rem\"><input type=\"checkbox\" id=\"remember\"> Remember me</label><a href=\"#\">Forgot?</a></div><button class=\"main\" type=\"submit\" id=\"mainBtn\">Sign in →</button><div class=\"foot\">New here? <a href=\"#\">Create account</a></div></form>"
   },
   {
    "name": "style.css",
    "lang": "css",
    "code": "*{box-sizing:border-box}body{margin:0;min-height:100vh;display:grid;place-items:center;background:linear-gradient(145deg,#e6e9f5,#dfe4f3);font-family:Inter,system-ui,sans-serif;padding:20px;color:#f8fafc}.card{width:min(420px,100%);background:#e6e9f5;border-radius:22px;padding:32px 28px;box-shadow:0 24px 60px rgba(0,0,0,.35)}h1{margin:0 0 6px;font-size:1.55rem}p.sub{margin:0 0 18px;opacity:.75;line-height:1.55}label{display:block;font-weight:800;font-size:.78rem;letter-spacing:.06em;margin:15px 0 6px}input{width:100%;padding:14px 16px;border:0;border-radius:16px;background:#e6e9f5;color:#334155;font-size:1rem;box-shadow:inset 5px 5px 10px #c8cede,inset -5px -5px 10px #ffffff}input:focus{outline:2px solid #a5b4fc}.row{display:flex;justify-content:space-between;align-items:center;margin-top:13px;font-size:.88rem}.row a{color:#6366f1;font-weight:800;text-decoration:none}.rem{display:flex!important;gap:8px;align-items:center;font-weight:600!important;letter-spacing:0!important;margin:0!important}button.main{width:100%;margin-top:18px;border:0;border-radius:999px;padding:14px;font-weight:900;cursor:pointer;background:#6366f1;color:#fff}button.main:hover{filter:brightness(1.12)}.err{display:none;background:#7f1d1d;color:#fecaca;border-radius:11px;padding:10px 12px;margin-bottom:12px}.foot{text-align:center;margin-top:18px;font-size:.9rem;opacity:.8}.foot a{color:#6366f1;font-weight:800;text-decoration:none}.card{box-shadow:10px 10px 24px #c3cadf,-10px -10px 24px #ffffff;color:#334155}h1{color:#1e293b}.sub{color:#64748b}label{color:#475569}.rem{color:#475569}.foot{color:#64748b}button.main{box-shadow:6px 6px 14px #c3cadf,-6px -6px 14px #ffffff}"
   },
   {
    "name": "script.js",
    "lang": "js",
    "code": "document.getElementById('f').addEventListener('submit',function(e){e.preventDefault();var err=document.getElementById('err');var em=document.getElementById('email').value.trim(),pw=document.getElementById('password').value;if(!/^[^\\s@]+@[^\\s@]+\\.[^\\s@]+$/.test(em)){err.textContent='Please enter a valid email.';err.style.display='block';return;}if(pw.length<8){err.textContent='Password must be at least 8 characters.';err.style.display='block';return;}err.style.display='none';document.getElementById('mainBtn').textContent='Signed in ✓';});"
   }
  ],
  "howto": "Neumorphism needs a solid background matching the card fill — keep both the same hex.",
  "featured": false
 },
 {
  "id": "login-terminal",
  "title": "Terminal / Hacker Login",
  "category": "Login & Auth",
  "desc": "Monospace terminal aesthetic with green-on-black prompt styling.",
  "icon": "💻",
  "difficulty": "Beginner",
  "tags": [
   "login",
   "terminal",
   "retro",
   "mono"
  ],
  "stacks": [
   "html"
  ],
  "preview": "<!DOCTYPE html><html lang=\"en\"><head><meta charset=\"UTF-8\"><meta name=\"viewport\" content=\"width=device-width, initial-scale=1.0\"><style>*{box-sizing:border-box}body{margin:0;min-height:100vh;display:grid;place-items:center;background:linear-gradient(180deg,#052e16,#02120a);font-family:Inter,system-ui,sans-serif;padding:20px;color:#f8fafc}.card{width:min(420px,100%);background:#04150c;border-radius:22px;padding:32px 28px;box-shadow:0 24px 60px rgba(0,0,0,.35)}h1{margin:0 0 6px;font-size:1.55rem}p.sub{margin:0 0 18px;opacity:.75;line-height:1.55}label{display:block;font-weight:800;font-size:.78rem;letter-spacing:.06em;margin:15px 0 6px}input{width:100%;padding:13px 14px;border:1px solid #166534;border-radius:6px;background:#02120a;color:#4ade80;font-family:Consolas,monospace;font-size:1rem}input:focus{outline:none;border-color:#4ade80;box-shadow:0 0 0 3px rgba(34,197,94,.18)}.row{display:flex;justify-content:space-between;align-items:center;margin-top:13px;font-size:.88rem}.row a{color:#22c55e;font-weight:800;text-decoration:none}.rem{display:flex!important;gap:8px;align-items:center;font-weight:600!important;letter-spacing:0!important;margin:0!important}button.main{width:100%;margin-top:18px;border:0;border-radius:999px;padding:14px;font-weight:900;cursor:pointer;background:#22c55e;color:#fff}button.main:hover{filter:brightness(1.12)}.err{display:none;background:#7f1d1d;color:#fecaca;border-radius:11px;padding:10px 12px;margin-bottom:12px}.foot{text-align:center;margin-top:18px;font-size:.9rem;opacity:.8}.foot a{color:#22c55e;font-weight:800;text-decoration:none}.card{border-radius:8px;border:1px solid #166534;box-shadow:0 0 0 1px #14532d,0 24px 60px rgba(0,0,0,.6);font-family:Consolas,monospace}h1{color:#4ade80;font-size:1.25rem}.sub,.foot{color:#86efac}label{color:#86efac}.rem{color:#86efac}button.main{background:#16a34a;border-radius:6px;font-family:Consolas,monospace}</style></head><body><form class=\"card\" id=\"f\" novalidate><h1>root@codekhazana:~$ ./login</h1><p class=\"sub\">Authenticate to continue_</p><div class=\"err\" id=\"err\"></div><label>EMAIL</label><input id=\"email\" type=\"email\" placeholder=\"you@example.com\" autocomplete=\"email\"><label>PASSWORD</label><input id=\"password\" type=\"password\" placeholder=\"••••••••\" autocomplete=\"current-password\"><div class=\"row\"><label class=\"rem\"><input type=\"checkbox\" id=\"remember\"> Remember me</label><a href=\"#\">Forgot?</a></div><button class=\"main\" type=\"submit\" id=\"mainBtn\">Sign in →</button><div class=\"foot\">New? <a href=\"#\">./register --now</a></div></form><script>document.getElementById('f').addEventListener('submit',function(e){e.preventDefault();var err=document.getElementById('err');var em=document.getElementById('email').value.trim(),pw=document.getElementById('password').value;if(!/^[^\\s@]+@[^\\s@]+\\.[^\\s@]+$/.test(em)){err.textContent='Please enter a valid email.';err.style.display='block';return;}if(pw.length<8){err.textContent='Password must be at least 8 characters.';err.style.display='block';return;}err.style.display='none';document.getElementById('mainBtn').textContent='Signed in ✓';});</script></body></html>",
  "previewHeight": 600,
  "files": [
   {
    "name": "index.html",
    "lang": "html",
    "code": "<body><form class=\"card\" id=\"f\" novalidate><h1>root@codekhazana:~$ ./login</h1><p class=\"sub\">Authenticate to continue_</p><div class=\"err\" id=\"err\"></div><label>EMAIL</label><input id=\"email\" type=\"email\" placeholder=\"you@example.com\" autocomplete=\"email\"><label>PASSWORD</label><input id=\"password\" type=\"password\" placeholder=\"••••••••\" autocomplete=\"current-password\"><div class=\"row\"><label class=\"rem\"><input type=\"checkbox\" id=\"remember\"> Remember me</label><a href=\"#\">Forgot?</a></div><button class=\"main\" type=\"submit\" id=\"mainBtn\">Sign in →</button><div class=\"foot\">New? <a href=\"#\">./register --now</a></div></form>"
   },
   {
    "name": "style.css",
    "lang": "css",
    "code": "*{box-sizing:border-box}body{margin:0;min-height:100vh;display:grid;place-items:center;background:linear-gradient(180deg,#052e16,#02120a);font-family:Inter,system-ui,sans-serif;padding:20px;color:#f8fafc}.card{width:min(420px,100%);background:#04150c;border-radius:22px;padding:32px 28px;box-shadow:0 24px 60px rgba(0,0,0,.35)}h1{margin:0 0 6px;font-size:1.55rem}p.sub{margin:0 0 18px;opacity:.75;line-height:1.55}label{display:block;font-weight:800;font-size:.78rem;letter-spacing:.06em;margin:15px 0 6px}input{width:100%;padding:13px 14px;border:1px solid #166534;border-radius:6px;background:#02120a;color:#4ade80;font-family:Consolas,monospace;font-size:1rem}input:focus{outline:none;border-color:#4ade80;box-shadow:0 0 0 3px rgba(34,197,94,.18)}.row{display:flex;justify-content:space-between;align-items:center;margin-top:13px;font-size:.88rem}.row a{color:#22c55e;font-weight:800;text-decoration:none}.rem{display:flex!important;gap:8px;align-items:center;font-weight:600!important;letter-spacing:0!important;margin:0!important}button.main{width:100%;margin-top:18px;border:0;border-radius:999px;padding:14px;font-weight:900;cursor:pointer;background:#22c55e;color:#fff}button.main:hover{filter:brightness(1.12)}.err{display:none;background:#7f1d1d;color:#fecaca;border-radius:11px;padding:10px 12px;margin-bottom:12px}.foot{text-align:center;margin-top:18px;font-size:.9rem;opacity:.8}.foot a{color:#22c55e;font-weight:800;text-decoration:none}.card{border-radius:8px;border:1px solid #166534;box-shadow:0 0 0 1px #14532d,0 24px 60px rgba(0,0,0,.6);font-family:Consolas,monospace}h1{color:#4ade80;font-size:1.25rem}.sub,.foot{color:#86efac}label{color:#86efac}.rem{color:#86efac}button.main{background:#16a34a;border-radius:6px;font-family:Consolas,monospace}"
   },
   {
    "name": "script.js",
    "lang": "js",
    "code": "document.getElementById('f').addEventListener('submit',function(e){e.preventDefault();var err=document.getElementById('err');var em=document.getElementById('email').value.trim(),pw=document.getElementById('password').value;if(!/^[^\\s@]+@[^\\s@]+\\.[^\\s@]+$/.test(em)){err.textContent='Please enter a valid email.';err.style.display='block';return;}if(pw.length<8){err.textContent='Password must be at least 8 characters.';err.style.display='block';return;}err.style.display='none';document.getElementById('mainBtn').textContent='Signed in ✓';});"
   }
  ],
  "howto": "Monospace everywhere + single green accent. Great for dev-tools branding.",
  "featured": false
 },
 {
  "id": "login-flip-card",
  "title": "Flip Login/Register Card",
  "category": "Login & Auth",
  "desc": "One card that flips between login and register with a 3D turn.",
  "icon": "🔄",
  "difficulty": "Intermediate",
  "tags": [
   "login",
   "register",
   "flip",
   "3d"
  ],
  "stacks": [
   "html"
  ],
  "preview": "<!DOCTYPE html><html lang=\"en\"><head><meta charset=\"UTF-8\"><meta name=\"viewport\" content=\"width=device-width, initial-scale=1.0\"><style>*{box-sizing:border-box}body{margin:0;min-height:100vh;display:grid;place-items:center;background:radial-gradient(620px 400px at 50% 0%,#312e81,transparent 65%),#0b0812;font-family:Inter,system-ui;padding:22px;color:#f3efff}.scene{perspective:1200px;width:min(430px,100%)}.flip{position:relative;transform-style:preserve-3d;transition:transform .65s cubic-bezier(.2,.8,.2,1)}.flip.flipped{transform:rotateY(180deg)}.face{backface-visibility:hidden;-webkit-backface-visibility:hidden;background:#151022;border:1px solid #2c2145;border-radius:24px;padding:32px 28px;box-shadow:0 26px 70px rgba(0,0,0,.5)}.face.back{position:absolute;inset:0;transform:rotateY(180deg)}.face h1{margin:0 0 6px;font-size:1.5rem}.sub{color:#a79fc0;margin:0 0 16px}label{display:block;font-weight:800;font-size:.76rem;letter-spacing:.06em;margin:14px 0 6px;color:#c4b5fd}input{width:100%;padding:13px;border:1.5px solid #2c2145;border-radius:12px;background:#0a0714;color:#fff;font-size:1rem}input:focus{outline:3px solid rgba(245,185,66,.25);border-color:#f5b942}button.main{width:100%;margin-top:18px;border:0;border-radius:999px;padding:14px;background:linear-gradient(120deg,#f5b942,#ff8a3d);color:#1a1206;font-weight:900;cursor:pointer}.err{display:none;background:#7f1d1d;color:#fecaca;border-radius:11px;padding:10px 12px;margin-bottom:12px}.foot{text-align:center;color:#a79fc0;margin-top:16px}.foot a{color:#f5b942;font-weight:800;text-decoration:none}</style></head><body><div class=\"scene\"><div class=\"flip\" id=\"flip\"><form class=\"face front\" id=\"loginF\" novalidate><h1>Welcome back</h1><p class=\"sub\">Sign in to continue.</p><div class=\"err\" id=\"errL\"></div><label>EMAIL</label><input id=\"email\" type=\"email\" placeholder=\"you@example.com\"><label>PASSWORD</label><input id=\"password\" type=\"password\" placeholder=\"••••••••\"><button class=\"main\">Sign in →</button><p class=\"foot\">No account? <a href=\"#\" id=\"toReg\">Create one</a></p></form><form class=\"face back\" id=\"regF\" novalidate><h1>Create account</h1><p class=\"sub\">Free forever.</p><div class=\"err\" id=\"errR\"></div><label>NAME</label><input id=\"rname\" placeholder=\"Your name\"><label>EMAIL</label><input id=\"remail\" type=\"email\" placeholder=\"you@example.com\"><label>PASSWORD</label><input id=\"rpassword\" type=\"password\" placeholder=\"8+ characters\"><button class=\"main\">Create account</button><p class=\"foot\">Have an account? <a href=\"#\" id=\"toLog\">Sign in</a></p></form></div></div><script>function bind(form,errId,fields,okMsg){\n document.getElementById(form).addEventListener('submit',function(e){e.preventDefault();var err=document.getElementById(errId);\n  for(var i=0;i<fields.length;i++){var f=fields[i];var v=document.getElementById(f[0]).value.trim();\n   if(f[1]==='email'&&!/^[^\\s@]+@[^\\s@]+\\.[^\\s@]+$/.test(v)){err.textContent='Enter a valid email.';err.style.display='block';return;}\n   if(f[1]==='pw'&&v.length<8){err.textContent='Password needs 8+ characters.';err.style.display='block';return;}\n   if(f[1]==='text'&&v.length<2){err.textContent='Please enter your name.';err.style.display='block';return;}}\n  err.style.display='none';this.querySelector('button.main').textContent=okMsg;});\n}\nbind('loginF','errL',[['email','email'],['password','pw']],'Signed in ✓');\nbind('regF','errR',[['rname','text'],['remail','email'],['rpassword','pw']],'Account created ✓');\ndocument.getElementById('toReg').onclick=function(e){e.preventDefault();flip.classList.add('flipped')};\ndocument.getElementById('toLog').onclick=function(e){e.preventDefault();flip.classList.remove('flipped')};</script></body></html>",
  "previewHeight": 660,
  "files": [
   {
    "name": "index.html",
    "lang": "html",
    "code": "<body><div class=\"scene\"><div class=\"flip\" id=\"flip\"><form class=\"face front\" id=\"loginF\" novalidate><h1>Welcome back</h1><p class=\"sub\">Sign in to continue.</p><div class=\"err\" id=\"errL\"></div><label>EMAIL</label><input id=\"email\" type=\"email\" placeholder=\"you@example.com\"><label>PASSWORD</label><input id=\"password\" type=\"password\" placeholder=\"••••••••\"><button class=\"main\">Sign in →</button><p class=\"foot\">No account? <a href=\"#\" id=\"toReg\">Create one</a></p></form><form class=\"face back\" id=\"regF\" novalidate><h1>Create account</h1><p class=\"sub\">Free forever.</p><div class=\"err\" id=\"errR\"></div><label>NAME</label><input id=\"rname\" placeholder=\"Your name\"><label>EMAIL</label><input id=\"remail\" type=\"email\" placeholder=\"you@example.com\"><label>PASSWORD</label><input id=\"rpassword\" type=\"password\" placeholder=\"8+ characters\"><button class=\"main\">Create account</button><p class=\"foot\">Have an account? <a href=\"#\" id=\"toLog\">Sign in</a></p></form></div></div>"
   },
   {
    "name": "style.css",
    "lang": "css",
    "code": "*{box-sizing:border-box}body{margin:0;min-height:100vh;display:grid;place-items:center;background:radial-gradient(620px 400px at 50% 0%,#312e81,transparent 65%),#0b0812;font-family:Inter,system-ui;padding:22px;color:#f3efff}.scene{perspective:1200px;width:min(430px,100%)}.flip{position:relative;transform-style:preserve-3d;transition:transform .65s cubic-bezier(.2,.8,.2,1)}.flip.flipped{transform:rotateY(180deg)}.face{backface-visibility:hidden;-webkit-backface-visibility:hidden;background:#151022;border:1px solid #2c2145;border-radius:24px;padding:32px 28px;box-shadow:0 26px 70px rgba(0,0,0,.5)}.face.back{position:absolute;inset:0;transform:rotateY(180deg)}.face h1{margin:0 0 6px;font-size:1.5rem}.sub{color:#a79fc0;margin:0 0 16px}label{display:block;font-weight:800;font-size:.76rem;letter-spacing:.06em;margin:14px 0 6px;color:#c4b5fd}input{width:100%;padding:13px;border:1.5px solid #2c2145;border-radius:12px;background:#0a0714;color:#fff;font-size:1rem}input:focus{outline:3px solid rgba(245,185,66,.25);border-color:#f5b942}button.main{width:100%;margin-top:18px;border:0;border-radius:999px;padding:14px;background:linear-gradient(120deg,#f5b942,#ff8a3d);color:#1a1206;font-weight:900;cursor:pointer}.err{display:none;background:#7f1d1d;color:#fecaca;border-radius:11px;padding:10px 12px;margin-bottom:12px}.foot{text-align:center;color:#a79fc0;margin-top:16px}.foot a{color:#f5b942;font-weight:800;text-decoration:none}"
   },
   {
    "name": "script.js",
    "lang": "js",
    "code": "function bind(form,errId,fields,okMsg){\n document.getElementById(form).addEventListener('submit',function(e){e.preventDefault();var err=document.getElementById(errId);\n  for(var i=0;i<fields.length;i++){var f=fields[i];var v=document.getElementById(f[0]).value.trim();\n   if(f[1]==='email'&&!/^[^\\s@]+@[^\\s@]+\\.[^\\s@]+$/.test(v)){err.textContent='Enter a valid email.';err.style.display='block';return;}\n   if(f[1]==='pw'&&v.length<8){err.textContent='Password needs 8+ characters.';err.style.display='block';return;}\n   if(f[1]==='text'&&v.length<2){err.textContent='Please enter your name.';err.style.display='block';return;}}\n  err.style.display='none';this.querySelector('button.main').textContent=okMsg;});\n}\nbind('loginF','errL',[['email','email'],['password','pw']],'Signed in ✓');\nbind('regF','errR',[['rname','text'],['remail','email'],['rpassword','pw']],'Account created ✓');\ndocument.getElementById('toReg').onclick=function(e){e.preventDefault();flip.classList.add('flipped')};\ndocument.getElementById('toLog').onclick=function(e){e.preventDefault();flip.classList.remove('flipped')};"
   }
  ],
  "howto": "Click “Create one” to flip. Back face is absolutely positioned — give .scene a fixed height via content.",
  "featured": true
 },
 {
  "id": "loader-spinner-ring",
  "title": "Ring Spinner",
  "category": "Loading Animations",
  "desc": "The classic border spinner — border-top colored, rotate keyframes. The most copied loader on earth.",
  "icon": "🌀",
  "difficulty": "Beginner",
  "tags": [
   "spinner",
   "loading",
   "ring",
   "css"
  ],
  "stacks": [
   "html"
  ],
  "preview": "<!DOCTYPE html><html lang=\"en\"><head><meta charset=\"UTF-8\"><meta name=\"viewport\" content=\"width=device-width, initial-scale=1.0\"><style>body{margin:0;min-height:100vh;display:grid;place-items:center;background:radial-gradient(620px 400px at 50% 0%,#312e81,transparent 65%),#0b0812;font-family:Inter,system-ui;color:white;text-align:center;padding:24px}h1{margin:0 0 8px;font-size:clamp(1.7rem,5vw,2.6rem)}p{color:#a79fc0;margin:0}.stage{margin-top:34px;display:grid;place-items:center;min-height:170px}.ring{width:64px;height:64px;border-radius:50%;border:6px solid #2c2145;border-top-color:#f5b942;animation:sp .8s linear infinite}@keyframes sp{to{transform:rotate(360deg)}}</style></head><body><main><h1>Ring Spinner</h1><p>Border-top spins. Works at any size.</p><div class=\"stage\"><div class=\"ring\"></div></div></main></body></html>",
  "previewHeight": 420,
  "files": [
   {
    "name": "index.html",
    "lang": "html",
    "code": "<body><main><h1>Ring Spinner</h1><p>Border-top spins. Works at any size.</p><div class=\"stage\"><div class=\"ring\"></div></div></main>"
   },
   {
    "name": "style.css",
    "lang": "css",
    "code": "body{margin:0;min-height:100vh;display:grid;place-items:center;background:radial-gradient(620px 400px at 50% 0%,#312e81,transparent 65%),#0b0812;font-family:Inter,system-ui;color:white;text-align:center;padding:24px}h1{margin:0 0 8px;font-size:clamp(1.7rem,5vw,2.6rem)}p{color:#a79fc0;margin:0}.stage{margin-top:34px;display:grid;place-items:center;min-height:170px}.ring{width:64px;height:64px;border-radius:50%;border:6px solid #2c2145;border-top-color:#f5b942;animation:sp .8s linear infinite}@keyframes sp{to{transform:rotate(360deg)}}"
   }
  ],
  "howto": "Pure CSS. Change border-top-color for your brand; size via width/height.",
  "featured": false
 },
 {
  "id": "loader-dots",
  "title": "Bouncing Dots",
  "category": "Loading Animations",
  "desc": "Three dots bouncing in sequence with staggered delays.",
  "icon": "•••",
  "difficulty": "Beginner",
  "tags": [
   "dots",
   "loading",
   "bounce"
  ],
  "stacks": [
   "html"
  ],
  "preview": "<!DOCTYPE html><html lang=\"en\"><head><meta charset=\"UTF-8\"><meta name=\"viewport\" content=\"width=device-width, initial-scale=1.0\"><style>body{margin:0;min-height:100vh;display:grid;place-items:center;background:radial-gradient(620px 400px at 50% 0%,#312e81,transparent 65%),#0b0812;font-family:Inter,system-ui;color:white;text-align:center;padding:24px}h1{margin:0 0 8px;font-size:clamp(1.7rem,5vw,2.6rem)}p{color:#a79fc0;margin:0}.stage{margin-top:34px;display:grid;place-items:center;min-height:170px}.dots{display:flex;gap:10px}.dots span{width:16px;height:16px;border-radius:50%;background:#ec4899;animation:b 1s infinite}.dots span:nth-child(2){background:#f59e0b;animation-delay:.15s}.dots span:nth-child(3){background:#8b5cf6;animation-delay:.3s}@keyframes b{0%,100%{transform:translateY(0);opacity:.55}50%{transform:translateY(-14px);opacity:1}}</style></head><body><main><h1>Bouncing Dots</h1><p>Staggered delays create the wave.</p><div class=\"stage\"><div class=\"dots\"><span></span><span></span><span></span></div></div></main></body></html>",
  "previewHeight": 420,
  "files": [
   {
    "name": "index.html",
    "lang": "html",
    "code": "<body><main><h1>Bouncing Dots</h1><p>Staggered delays create the wave.</p><div class=\"stage\"><div class=\"dots\"><span></span><span></span><span></span></div></div></main>"
   },
   {
    "name": "style.css",
    "lang": "css",
    "code": "body{margin:0;min-height:100vh;display:grid;place-items:center;background:radial-gradient(620px 400px at 50% 0%,#312e81,transparent 65%),#0b0812;font-family:Inter,system-ui;color:white;text-align:center;padding:24px}h1{margin:0 0 8px;font-size:clamp(1.7rem,5vw,2.6rem)}p{color:#a79fc0;margin:0}.stage{margin-top:34px;display:grid;place-items:center;min-height:170px}.dots{display:flex;gap:10px}.dots span{width:16px;height:16px;border-radius:50%;background:#ec4899;animation:b 1s infinite}.dots span:nth-child(2){background:#f59e0b;animation-delay:.15s}.dots span:nth-child(3){background:#8b5cf6;animation-delay:.3s}@keyframes b{0%,100%{transform:translateY(0);opacity:.55}50%{transform:translateY(-14px);opacity:1}}"
   }
  ],
  "howto": "Delay steps of .15s. Add more spans for longer waves.",
  "featured": false
 },
 {
  "id": "loader-bar",
  "title": "Loading Progress Bar",
  "category": "Loading Animations",
  "desc": "Indeterminate sliding bar + determinate demo with percentage.",
  "icon": "▬",
  "difficulty": "Beginner",
  "tags": [
   "progress",
   "bar",
   "loading"
  ],
  "stacks": [
   "html"
  ],
  "preview": "<!DOCTYPE html><html lang=\"en\"><head><meta charset=\"UTF-8\"><meta name=\"viewport\" content=\"width=device-width, initial-scale=1.0\"><style>body{margin:0;min-height:100vh;display:grid;place-items:center;background:radial-gradient(620px 400px at 50% 0%,#312e81,transparent 65%),#0b0812;font-family:Inter,system-ui;color:white;text-align:center;padding:24px}h1{margin:0 0 8px;font-size:clamp(1.7rem,5vw,2.6rem)}p{color:#a79fc0;margin:0}.stage{margin-top:34px;display:grid;place-items:center;min-height:170px}.bar{width:min(360px,80vw);height:12px;background:#2c2145;border-radius:99px;overflow:hidden;margin:12px auto;position:relative}.bar i{display:block;height:100%;border-radius:99px}.ind i{width:40%;background:linear-gradient(90deg,#f59e0b,#ec4899);animation:slide 1.2s ease-in-out infinite}@keyframes slide{0%{transform:translateX(-110%)}100%{transform:translateX(260%)}}.det i{width:0;background:linear-gradient(90deg,#22c55e,#06b6d4)}p{font-family:Consolas,monospace;color:#a79fc0}</style></head><body><main><h1>Progress Bars</h1><p>Indeterminate slide on top, determinate fills below on loop.</p><div class=\"stage\"><div class=\"bar ind\"><i></i></div><div class=\"bar det\"><i id=\"detFill\"></i></div><p id=\"pct\">0%</p></div></main><script>var p=0;setInterval(function(){p=(p+7)%101;detFill.style.width=p+'%';document.getElementById('pct').textContent=p+'%';},90);</script></body></html>",
  "previewHeight": 460,
  "files": [
   {
    "name": "index.html",
    "lang": "html",
    "code": "<body><main><h1>Progress Bars</h1><p>Indeterminate slide on top, determinate fills below on loop.</p><div class=\"stage\"><div class=\"bar ind\"><i></i></div><div class=\"bar det\"><i id=\"detFill\"></i></div><p id=\"pct\">0%</p></div></main>"
   },
   {
    "name": "style.css",
    "lang": "css",
    "code": "body{margin:0;min-height:100vh;display:grid;place-items:center;background:radial-gradient(620px 400px at 50% 0%,#312e81,transparent 65%),#0b0812;font-family:Inter,system-ui;color:white;text-align:center;padding:24px}h1{margin:0 0 8px;font-size:clamp(1.7rem,5vw,2.6rem)}p{color:#a79fc0;margin:0}.stage{margin-top:34px;display:grid;place-items:center;min-height:170px}.bar{width:min(360px,80vw);height:12px;background:#2c2145;border-radius:99px;overflow:hidden;margin:12px auto;position:relative}.bar i{display:block;height:100%;border-radius:99px}.ind i{width:40%;background:linear-gradient(90deg,#f59e0b,#ec4899);animation:slide 1.2s ease-in-out infinite}@keyframes slide{0%{transform:translateX(-110%)}100%{transform:translateX(260%)}}.det i{width:0;background:linear-gradient(90deg,#22c55e,#06b6d4)}p{font-family:Consolas,monospace;color:#a79fc0}"
   },
   {
    "name": "script.js",
    "lang": "js",
    "code": "var p=0;setInterval(function(){p=(p+7)%101;detFill.style.width=p+'%';document.getElementById('pct').textContent=p+'%';},90);"
   }
  ],
  "howto": "Indeterminate = animated translateX. Determinate animates width from JS progress.",
  "featured": false
 },
 {
  "id": "loader-cube",
  "title": "3D Cube Flip",
  "category": "Loading Animations",
  "desc": "A cube flipping end-over-end — perspective + rotateX keyframes.",
  "icon": "🧊",
  "difficulty": "Intermediate",
  "tags": [
   "cube",
   "3d",
   "flip",
   "loading"
  ],
  "stacks": [
   "html"
  ],
  "preview": "<!DOCTYPE html><html lang=\"en\"><head><meta charset=\"UTF-8\"><meta name=\"viewport\" content=\"width=device-width, initial-scale=1.0\"><style>body{margin:0;min-height:100vh;display:grid;place-items:center;background:radial-gradient(620px 400px at 50% 0%,#312e81,transparent 65%),#0b0812;font-family:Inter,system-ui;color:white;text-align:center;padding:24px}h1{margin:0 0 8px;font-size:clamp(1.7rem,5vw,2.6rem)}p{color:#a79fc0;margin:0}.stage{margin-top:34px;display:grid;place-items:center;min-height:170px}.cube{width:64px;height:64px;background:linear-gradient(135deg,#f59e0b,#ec4899);border-radius:12px;animation:flip 1.6s cubic-bezier(.6,.05,.3,.95) infinite}@keyframes flip{0%{transform:perspective(220px) rotateX(0) rotateY(0)}50%{transform:perspective(220px) rotateX(-180deg) rotateY(0)}100%{transform:perspective(220px) rotateX(-180deg) rotateY(-180deg)}}</style></head><body><main><h1>Cube Flip</h1><p>One div, perspective, rotateX forever.</p><div class=\"stage\"><div class=\"cube\"></div></div></main></body></html>",
  "previewHeight": 420,
  "files": [
   {
    "name": "index.html",
    "lang": "html",
    "code": "<body><main><h1>Cube Flip</h1><p>One div, perspective, rotateX forever.</p><div class=\"stage\"><div class=\"cube\"></div></div></main>"
   },
   {
    "name": "style.css",
    "lang": "css",
    "code": "body{margin:0;min-height:100vh;display:grid;place-items:center;background:radial-gradient(620px 400px at 50% 0%,#312e81,transparent 65%),#0b0812;font-family:Inter,system-ui;color:white;text-align:center;padding:24px}h1{margin:0 0 8px;font-size:clamp(1.7rem,5vw,2.6rem)}p{color:#a79fc0;margin:0}.stage{margin-top:34px;display:grid;place-items:center;min-height:170px}.cube{width:64px;height:64px;background:linear-gradient(135deg,#f59e0b,#ec4899);border-radius:12px;animation:flip 1.6s cubic-bezier(.6,.05,.3,.95) infinite}@keyframes flip{0%{transform:perspective(220px) rotateX(0) rotateY(0)}50%{transform:perspective(220px) rotateX(-180deg) rotateY(0)}100%{transform:perspective(220px) rotateX(-180deg) rotateY(-180deg)}}"
   }
  ],
  "howto": "Perspective inside the keyframe gives the real 3D tumbling feel.",
  "featured": false
 },
 {
  "id": "loader-heartbeat",
  "title": "Heartbeat Pulse",
  "category": "Loading Animations",
  "desc": "Scaling pulse rings — great for “connecting…” or live-status indicators.",
  "icon": "💓",
  "difficulty": "Beginner",
  "tags": [
   "pulse",
   "heartbeat",
   "live",
   "loading"
  ],
  "stacks": [
   "html"
  ],
  "preview": "<!DOCTYPE html><html lang=\"en\"><head><meta charset=\"UTF-8\"><meta name=\"viewport\" content=\"width=device-width, initial-scale=1.0\"><style>body{margin:0;min-height:100vh;display:grid;place-items:center;background:radial-gradient(620px 400px at 50% 0%,#312e81,transparent 65%),#0b0812;font-family:Inter,system-ui;color:white;text-align:center;padding:24px}h1{margin:0 0 8px;font-size:clamp(1.7rem,5vw,2.6rem)}p{color:#a79fc0;margin:0}.stage{margin-top:34px;display:grid;place-items:center;min-height:170px}.pulse{position:relative;width:30px;height:30px}.pulse span{position:absolute;inset:0;border-radius:50%;background:#ec4899}.pulse i{position:absolute;inset:0;border-radius:50%;border:2px solid #ec4899;animation:ring 1.8s ease-out infinite}.pulse i:nth-child(2){animation-delay:.6s}@keyframes ring{to{transform:scale(3.2);opacity:0}}</style></head><body><main><h1>Heartbeat</h1><p>A dot with expanding rings.</p><div class=\"stage\"><div class=\"pulse\"><i></i><i></i><span></span></div></div></main></body></html>",
  "previewHeight": 420,
  "files": [
   {
    "name": "index.html",
    "lang": "html",
    "code": "<body><main><h1>Heartbeat</h1><p>A dot with expanding rings.</p><div class=\"stage\"><div class=\"pulse\"><i></i><i></i><span></span></div></div></main>"
   },
   {
    "name": "style.css",
    "lang": "css",
    "code": "body{margin:0;min-height:100vh;display:grid;place-items:center;background:radial-gradient(620px 400px at 50% 0%,#312e81,transparent 65%),#0b0812;font-family:Inter,system-ui;color:white;text-align:center;padding:24px}h1{margin:0 0 8px;font-size:clamp(1.7rem,5vw,2.6rem)}p{color:#a79fc0;margin:0}.stage{margin-top:34px;display:grid;place-items:center;min-height:170px}.pulse{position:relative;width:30px;height:30px}.pulse span{position:absolute;inset:0;border-radius:50%;background:#ec4899}.pulse i{position:absolute;inset:0;border-radius:50%;border:2px solid #ec4899;animation:ring 1.8s ease-out infinite}.pulse i:nth-child(2){animation-delay:.6s}@keyframes ring{to{transform:scale(3.2);opacity:0}}"
   }
  ],
  "howto": "Rings scale + fade. Use for live badges, recording dots and sync indicators.",
  "featured": false
 },
 {
  "id": "loader-typing",
  "title": "Typing Indicator",
  "category": "Loading Animations",
  "desc": "Chat-style “someone is typing…” dots that fade in sequence.",
  "icon": "💬",
  "difficulty": "Beginner",
  "tags": [
   "typing",
   "chat",
   "dots",
   "loading"
  ],
  "stacks": [
   "html"
  ],
  "preview": "<!DOCTYPE html><html lang=\"en\"><head><meta charset=\"UTF-8\"><meta name=\"viewport\" content=\"width=device-width, initial-scale=1.0\"><style>body{margin:0;min-height:100vh;display:grid;place-items:center;background:radial-gradient(620px 400px at 50% 0%,#312e81,transparent 65%),#0b0812;font-family:Inter,system-ui;color:white;text-align:center;padding:24px}h1{margin:0 0 8px;font-size:clamp(1.7rem,5vw,2.6rem)}p{color:#a79fc0;margin:0}.stage{margin-top:34px;display:grid;place-items:center;min-height:170px}.bubble{display:inline-flex;gap:7px;background:#1e1b3a;border:1px solid #3b2a63;border-radius:22px 22px 22px 6px;padding:16px 20px}.bubble span{width:10px;height:10px;border-radius:50%;background:#a79fc0;animation:ty 1.2s infinite}.bubble span:nth-child(2){animation-delay:.2s}.bubble span:nth-child(3){animation-delay:.4s}@keyframes ty{0%,60%,100%{transform:translateY(0);opacity:.45}30%{transform:translateY(-6px);opacity:1}}</style></head><body><main><h1>Typing…</h1><p>The chat bubble classic.</p><div class=\"stage\"><div class=\"bubble\"><span></span><span></span><span></span></div></div></main></body></html>",
  "previewHeight": 420,
  "files": [
   {
    "name": "index.html",
    "lang": "html",
    "code": "<body><main><h1>Typing…</h1><p>The chat bubble classic.</p><div class=\"stage\"><div class=\"bubble\"><span></span><span></span><span></span></div></div></main>"
   },
   {
    "name": "style.css",
    "lang": "css",
    "code": "body{margin:0;min-height:100vh;display:grid;place-items:center;background:radial-gradient(620px 400px at 50% 0%,#312e81,transparent 65%),#0b0812;font-family:Inter,system-ui;color:white;text-align:center;padding:24px}h1{margin:0 0 8px;font-size:clamp(1.7rem,5vw,2.6rem)}p{color:#a79fc0;margin:0}.stage{margin-top:34px;display:grid;place-items:center;min-height:170px}.bubble{display:inline-flex;gap:7px;background:#1e1b3a;border:1px solid #3b2a63;border-radius:22px 22px 22px 6px;padding:16px 20px}.bubble span{width:10px;height:10px;border-radius:50%;background:#a79fc0;animation:ty 1.2s infinite}.bubble span:nth-child(2){animation-delay:.2s}.bubble span:nth-child(3){animation-delay:.4s}@keyframes ty{0%,60%,100%{transform:translateY(0);opacity:.45}30%{transform:translateY(-6px);opacity:1}}"
   }
  ],
  "howto": "Pair with your chat data-layer; show/hide by toggling display.",
  "featured": false
 },
 {
  "id": "loader-liquid",
  "title": "Liquid Fill Loader",
  "category": "Loading Animations",
  "desc": "Water rising inside a glass with a wavy surface — progress you can feel.",
  "icon": "🌊",
  "difficulty": "Intermediate",
  "tags": [
   "liquid",
   "fill",
   "wave",
   "loading"
  ],
  "stacks": [
   "html"
  ],
  "preview": "<!DOCTYPE html><html lang=\"en\"><head><meta charset=\"UTF-8\"><meta name=\"viewport\" content=\"width=device-width, initial-scale=1.0\"><style>body{margin:0;min-height:100vh;display:grid;place-items:center;background:radial-gradient(620px 400px at 50% 0%,#312e81,transparent 65%),#0b0812;font-family:Inter,system-ui;color:white;text-align:center;padding:24px}h1{margin:0 0 8px;font-size:clamp(1.7rem,5vw,2.6rem)}p{color:#a79fc0;margin:0}.stage{margin-top:34px;display:grid;place-items:center;min-height:170px}.glass{width:150px;height:190px;border:3px solid #7dd3fc;border-top:0;border-radius:0 0 22px 22px;position:relative;overflow:hidden;background:rgba(255,255,255,.04)}.wave{position:absolute;bottom:0;left:0;right:0;height:0%;background:linear-gradient(180deg,#38bdf8,#2563eb);transition:height .15s}.glass b{position:absolute;inset:0;display:grid;place-items:center;font-size:1.4rem;color:white;text-shadow:0 2px 10px rgba(0,0,0,.4)}</style></head><body><main><h1>Liquid Fill</h1><p>Wave layer + rising level.</p><div class=\"stage\"><div class=\"glass\"><div class=\"wave\"></div><b id=\"pct\">0%</b></div></div></main><script>var p=0;setInterval(function(){p=(p+3)%102;if(p>100)p=0;document.querySelector('.wave').style.height=p+'%';document.getElementById('pct').textContent=p+'%';},80);</script></body></html>",
  "previewHeight": 480,
  "files": [
   {
    "name": "index.html",
    "lang": "html",
    "code": "<body><main><h1>Liquid Fill</h1><p>Wave layer + rising level.</p><div class=\"stage\"><div class=\"glass\"><div class=\"wave\"></div><b id=\"pct\">0%</b></div></div></main>"
   },
   {
    "name": "style.css",
    "lang": "css",
    "code": "body{margin:0;min-height:100vh;display:grid;place-items:center;background:radial-gradient(620px 400px at 50% 0%,#312e81,transparent 65%),#0b0812;font-family:Inter,system-ui;color:white;text-align:center;padding:24px}h1{margin:0 0 8px;font-size:clamp(1.7rem,5vw,2.6rem)}p{color:#a79fc0;margin:0}.stage{margin-top:34px;display:grid;place-items:center;min-height:170px}.glass{width:150px;height:190px;border:3px solid #7dd3fc;border-top:0;border-radius:0 0 22px 22px;position:relative;overflow:hidden;background:rgba(255,255,255,.04)}.wave{position:absolute;bottom:0;left:0;right:0;height:0%;background:linear-gradient(180deg,#38bdf8,#2563eb);transition:height .15s}.glass b{position:absolute;inset:0;display:grid;place-items:center;font-size:1.4rem;color:white;text-shadow:0 2px 10px rgba(0,0,0,.4)}"
   },
   {
    "name": "script.js",
    "lang": "js",
    "code": "var p=0;setInterval(function(){p=(p+3)%102;if(p>100)p=0;document.querySelector('.wave').style.height=p+'%';document.getElementById('pct').textContent=p+'%';},80);"
   }
  ],
  "howto": "Level height animates; add a rotating ::before ellipse for a true wavy surface.",
  "featured": false
 },
 {
  "id": "loader-radar",
  "title": "Radar Scanning Loader",
  "category": "Loading Animations",
  "desc": "Sweeping radar cone over concentric rings — search/location vibes.",
  "icon": "📡",
  "difficulty": "Intermediate",
  "tags": [
   "radar",
   "scan",
   "loading",
   "location"
  ],
  "stacks": [
   "html"
  ],
  "preview": "<!DOCTYPE html><html lang=\"en\"><head><meta charset=\"UTF-8\"><meta name=\"viewport\" content=\"width=device-width, initial-scale=1.0\"><style>body{margin:0;min-height:100vh;display:grid;place-items:center;background:radial-gradient(620px 400px at 50% 0%,#312e81,transparent 65%),#0b0812;font-family:Inter,system-ui;color:white;text-align:center;padding:24px}h1{margin:0 0 8px;font-size:clamp(1.7rem,5vw,2.6rem)}p{color:#a79fc0;margin:0}.stage{margin-top:34px;display:grid;place-items:center;min-height:170px}.radar{width:180px;height:180px;border-radius:50%;border:2px solid #22c55e;position:relative;background:radial-gradient(circle,rgba(34,197,94,.12),transparent 70%)}.radar i{position:absolute;border:1px solid rgba(34,197,94,.5);border-radius:50%;inset:22%}.radar i:nth-child(2){inset:38%}.radar i:nth-child(3){inset:47%}.radar em{position:absolute;inset:0;border-radius:50%;background:conic-gradient(from 0deg,rgba(34,197,94,.55),transparent 70deg);animation:scan 2.4s linear infinite}@keyframes scan{to{transform:rotate(360deg)}}</style></head><body><main><h1>Radar Scan</h1><p>A rotating conic sweep.</p><div class=\"stage\"><div class=\"radar\"><i></i><i></i><i></i><em></em></div></div></main></body></html>",
  "previewHeight": 480,
  "files": [
   {
    "name": "index.html",
    "lang": "html",
    "code": "<body><main><h1>Radar Scan</h1><p>A rotating conic sweep.</p><div class=\"stage\"><div class=\"radar\"><i></i><i></i><i></i><em></em></div></div></main>"
   },
   {
    "name": "style.css",
    "lang": "css",
    "code": "body{margin:0;min-height:100vh;display:grid;place-items:center;background:radial-gradient(620px 400px at 50% 0%,#312e81,transparent 65%),#0b0812;font-family:Inter,system-ui;color:white;text-align:center;padding:24px}h1{margin:0 0 8px;font-size:clamp(1.7rem,5vw,2.6rem)}p{color:#a79fc0;margin:0}.stage{margin-top:34px;display:grid;place-items:center;min-height:170px}.radar{width:180px;height:180px;border-radius:50%;border:2px solid #22c55e;position:relative;background:radial-gradient(circle,rgba(34,197,94,.12),transparent 70%)}.radar i{position:absolute;border:1px solid rgba(34,197,94,.5);border-radius:50%;inset:22%}.radar i:nth-child(2){inset:38%}.radar i:nth-child(3){inset:47%}.radar em{position:absolute;inset:0;border-radius:50%;background:conic-gradient(from 0deg,rgba(34,197,94,.55),transparent 70deg);animation:scan 2.4s linear infinite}@keyframes scan{to{transform:rotate(360deg)}}"
   }
  ],
  "howto": "conic-gradient wedge rotating — perfect for “searching devices” screens.",
  "featured": false
 },
 {
  "id": "loader-orbit",
  "title": "Orbiting Particles",
  "category": "Loading Animations",
  "desc": "Dots orbiting a core — atom-style loader with pure CSS.",
  "icon": "⚛️",
  "difficulty": "Intermediate",
  "tags": [
   "orbit",
   "particles",
   "atom",
   "loading"
  ],
  "stacks": [
   "html"
  ],
  "preview": "<!DOCTYPE html><html lang=\"en\"><head><meta charset=\"UTF-8\"><meta name=\"viewport\" content=\"width=device-width, initial-scale=1.0\"><style>body{margin:0;min-height:100vh;display:grid;place-items:center;background:radial-gradient(620px 400px at 50% 0%,#312e81,transparent 65%),#0b0812;font-family:Inter,system-ui;color:white;text-align:center;padding:24px}h1{margin:0 0 8px;font-size:clamp(1.7rem,5vw,2.6rem)}p{color:#a79fc0;margin:0}.stage{margin-top:34px;display:grid;place-items:center;min-height:170px}.orbit{position:relative;width:150px;height:150px}.orbit b{position:absolute;left:50%;top:50%;width:22px;height:22px;margin:-11px;border-radius:50%;background:#f59e0b;box-shadow:0 0 24px #f59e0b}.orbit i{position:absolute;inset:0;border-radius:50%;border:2px solid transparent;border-top-color:#38bdf8;animation:sp 2.2s linear infinite}.orbit i:nth-child(2){inset:18px;border-top-color:#ec4899;animation-duration:1.6s;animation-direction:reverse}.orbit i:nth-child(3){inset:36px;border-top-color:#a78bfa;animation-duration:3s}@keyframes sp{to{transform:rotate(360deg)}}</style></head><body><main><h1>Orbit</h1><p>Three tilted rings spinning at different speeds.</p><div class=\"stage\"><div class=\"orbit\"><i></i><i></i><i></i><b></b></div></div></main></body></html>",
  "previewHeight": 460,
  "files": [
   {
    "name": "index.html",
    "lang": "html",
    "code": "<body><main><h1>Orbit</h1><p>Three tilted rings spinning at different speeds.</p><div class=\"stage\"><div class=\"orbit\"><i></i><i></i><i></i><b></b></div></div></main>"
   },
   {
    "name": "style.css",
    "lang": "css",
    "code": "body{margin:0;min-height:100vh;display:grid;place-items:center;background:radial-gradient(620px 400px at 50% 0%,#312e81,transparent 65%),#0b0812;font-family:Inter,system-ui;color:white;text-align:center;padding:24px}h1{margin:0 0 8px;font-size:clamp(1.7rem,5vw,2.6rem)}p{color:#a79fc0;margin:0}.stage{margin-top:34px;display:grid;place-items:center;min-height:170px}.orbit{position:relative;width:150px;height:150px}.orbit b{position:absolute;left:50%;top:50%;width:22px;height:22px;margin:-11px;border-radius:50%;background:#f59e0b;box-shadow:0 0 24px #f59e0b}.orbit i{position:absolute;inset:0;border-radius:50%;border:2px solid transparent;border-top-color:#38bdf8;animation:sp 2.2s linear infinite}.orbit i:nth-child(2){inset:18px;border-top-color:#ec4899;animation-duration:1.6s;animation-direction:reverse}.orbit i:nth-child(3){inset:36px;border-top-color:#a78bfa;animation-duration:3s}@keyframes sp{to{transform:rotate(360deg)}}"
   }
  ],
  "howto": "Inset offsets create nested orbits. Tilt the container for a 3D atom look.",
  "featured": false
 },
 {
  "id": "loader-shimmer-button",
  "title": "Shimmer Button Loading",
  "category": "Loading Animations",
  "desc": "Button with moving shine while “processing”, then success state.",
  "icon": "✨",
  "difficulty": "Beginner",
  "tags": [
   "button",
   "shimmer",
   "loading",
   "submit"
  ],
  "stacks": [
   "html"
  ],
  "preview": "<!DOCTYPE html><html lang=\"en\"><head><meta charset=\"UTF-8\"><meta name=\"viewport\" content=\"width=device-width, initial-scale=1.0\"><style>body{margin:0;min-height:100vh;display:grid;place-items:center;background:radial-gradient(620px 400px at 50% 0%,#312e81,transparent 65%),#0b0812;font-family:Inter,system-ui;color:white;text-align:center;padding:24px}h1{margin:0 0 8px;font-size:clamp(1.7rem,5vw,2.6rem)}p{color:#a79fc0;margin:0}.stage{margin-top:34px;display:grid;place-items:center;min-height:170px}.proc{position:relative;overflow:hidden;border:0;border-radius:999px;padding:17px 34px;font-size:1.05rem;font-weight:900;background:linear-gradient(120deg,#2563eb,#7c3aed);color:white;cursor:pointer}.proc:after{content:\"\";position:absolute;inset:0;background:linear-gradient(115deg,transparent 30%,rgba(255,255,255,.45) 48%,transparent 62%);transform:translateX(-130%);animation:shine 1.15s infinite}@keyframes shine{to{transform:translateX(130%)}}</style></head><body><main><h1>Processing Button</h1><p>Click — shine sweeps, text changes, then success.</p><div class=\"stage\"><button id=\"btn\" class=\"proc\"><span>Upload photo</span></button></div></main><script>btn.onclick=function(){var t=btn.querySelector('span');btn.disabled=true;t.textContent='Uploading…';setTimeout(function(){t.textContent='Uploaded ✓';setTimeout(function(){t.textContent='Upload photo';btn.disabled=false;},1400);},1600);};</script></body></html>",
  "previewHeight": 440,
  "files": [
   {
    "name": "index.html",
    "lang": "html",
    "code": "<body><main><h1>Processing Button</h1><p>Click — shine sweeps, text changes, then success.</p><div class=\"stage\"><button id=\"btn\" class=\"proc\"><span>Upload photo</span></button></div></main>"
   },
   {
    "name": "style.css",
    "lang": "css",
    "code": "body{margin:0;min-height:100vh;display:grid;place-items:center;background:radial-gradient(620px 400px at 50% 0%,#312e81,transparent 65%),#0b0812;font-family:Inter,system-ui;color:white;text-align:center;padding:24px}h1{margin:0 0 8px;font-size:clamp(1.7rem,5vw,2.6rem)}p{color:#a79fc0;margin:0}.stage{margin-top:34px;display:grid;place-items:center;min-height:170px}.proc{position:relative;overflow:hidden;border:0;border-radius:999px;padding:17px 34px;font-size:1.05rem;font-weight:900;background:linear-gradient(120deg,#2563eb,#7c3aed);color:white;cursor:pointer}.proc:after{content:\"\";position:absolute;inset:0;background:linear-gradient(115deg,transparent 30%,rgba(255,255,255,.45) 48%,transparent 62%);transform:translateX(-130%);animation:shine 1.15s infinite}@keyframes shine{to{transform:translateX(130%)}}"
   },
   {
    "name": "script.js",
    "lang": "js",
    "code": "btn.onclick=function(){var t=btn.querySelector('span');btn.disabled=true;t.textContent='Uploading…';setTimeout(function(){t.textContent='Uploaded ✓';setTimeout(function(){t.textContent='Upload photo';btn.disabled=false;},1400);},1600);};"
   }
  ],
  "howto": "Shimmer runs forever in demo; toggle a .loading class in production to start/stop it.",
  "featured": false
 },
 {
  "id": "loader-barber",
  "title": "Barber Pole Loader",
  "category": "Loading Animations",
  "desc": "Classic diagonal stripes racing sideways — construction/processing vibes.",
  "icon": "💈",
  "difficulty": "Beginner",
  "tags": [
   "barber",
   "stripes",
   "progress",
   "css"
  ],
  "stacks": [
   "html"
  ],
  "preview": "<!DOCTYPE html><html lang=\"en\"><head><meta charset=\"UTF-8\"><meta name=\"viewport\" content=\"width=device-width, initial-scale=1.0\"><style>body{margin:0;min-height:100vh;display:grid;place-items:center;background:radial-gradient(620px 400px at 50% 0%,#312e81,transparent 65%),#0b0812;font-family:Inter,system-ui;color:white;text-align:center;padding:24px}h1{margin:0 0 8px;font-size:clamp(1.7rem,5vw,2.6rem)}p{color:#a79fc0;margin:0}.stage{margin-top:34px;display:grid;place-items:center;min-height:170px}.pole{width:min(340px,80vw);height:26px;border-radius:99px;overflow:hidden;border:1px solid #3b2a63}.pole i{display:block;height:100%;background:repeating-linear-gradient(45deg,#f59e0b 0 18px,#17102b 18px 36px);animation:barber 1s linear infinite}@keyframes barber{to{background-position:51px 0}}</style></head><body><main><h1>Barber Pole</h1><p>Repeating-linear-gradient stripes in motion.</p><div class=\"stage\"><div class=\"pole\"><i></i></div></div></main></body></html>",
  "previewHeight": 420,
  "files": [
   {
    "name": "index.html",
    "lang": "html",
    "code": "<body><main><h1>Barber Pole</h1><p>Repeating-linear-gradient stripes in motion.</p><div class=\"stage\"><div class=\"pole\"><i></i></div></div></main>"
   },
   {
    "name": "style.css",
    "lang": "css",
    "code": "body{margin:0;min-height:100vh;display:grid;place-items:center;background:radial-gradient(620px 400px at 50% 0%,#312e81,transparent 65%),#0b0812;font-family:Inter,system-ui;color:white;text-align:center;padding:24px}h1{margin:0 0 8px;font-size:clamp(1.7rem,5vw,2.6rem)}p{color:#a79fc0;margin:0}.stage{margin-top:34px;display:grid;place-items:center;min-height:170px}.pole{width:min(340px,80vw);height:26px;border-radius:99px;overflow:hidden;border:1px solid #3b2a63}.pole i{display:block;height:100%;background:repeating-linear-gradient(45deg,#f59e0b 0 18px,#17102b 18px 36px);animation:barber 1s linear infinite}@keyframes barber{to{background-position:51px 0}}"
   }
  ],
  "howto": "Background-position must move by exactly one stripe period (51px ≈ 36×√2) for a seamless loop.",
  "featured": false
 },
 {
  "id": "loader-dual-ring",
  "title": "Dual Ring Spinner",
  "category": "Loading Animations",
  "desc": "Two rings counter-rotating — more refined than a single spinner.",
  "icon": "🔄",
  "difficulty": "Beginner",
  "tags": [
   "spinner",
   "dual",
   "ring",
   "loading"
  ],
  "stacks": [
   "html"
  ],
  "preview": "<!DOCTYPE html><html lang=\"en\"><head><meta charset=\"UTF-8\"><meta name=\"viewport\" content=\"width=device-width, initial-scale=1.0\"><style>body{margin:0;min-height:100vh;display:grid;place-items:center;background:radial-gradient(620px 400px at 50% 0%,#312e81,transparent 65%),#0b0812;font-family:Inter,system-ui;color:white;text-align:center;padding:24px}h1{margin:0 0 8px;font-size:clamp(1.7rem,5vw,2.6rem)}p{color:#a79fc0;margin:0}.stage{margin-top:34px;display:grid;place-items:center;min-height:170px}.dual{position:relative;width:84px;height:84px}.dual i{position:absolute;inset:0;border-radius:50%;border:5px solid transparent;border-top-color:#8b5cf6;border-right-color:#ec4899;animation:sp 1.1s linear infinite}.dual i:nth-child(2){inset:16px;border-top-color:#06b6d4;border-right-color:#f59e0b;animation-direction:reverse;animation-duration:.8s}@keyframes sp{to{transform:rotate(360deg)}}</style></head><body><main><h1>Dual Ring</h1><p>Outer clockwise, inner counter-clockwise.</p><div class=\"stage\"><div class=\"dual\"><i></i><i></i></div></div></main></body></html>",
  "previewHeight": 420,
  "files": [
   {
    "name": "index.html",
    "lang": "html",
    "code": "<body><main><h1>Dual Ring</h1><p>Outer clockwise, inner counter-clockwise.</p><div class=\"stage\"><div class=\"dual\"><i></i><i></i></div></div></main>"
   },
   {
    "name": "style.css",
    "lang": "css",
    "code": "body{margin:0;min-height:100vh;display:grid;place-items:center;background:radial-gradient(620px 400px at 50% 0%,#312e81,transparent 65%),#0b0812;font-family:Inter,system-ui;color:white;text-align:center;padding:24px}h1{margin:0 0 8px;font-size:clamp(1.7rem,5vw,2.6rem)}p{color:#a79fc0;margin:0}.stage{margin-top:34px;display:grid;place-items:center;min-height:170px}.dual{position:relative;width:84px;height:84px}.dual i{position:absolute;inset:0;border-radius:50%;border:5px solid transparent;border-top-color:#8b5cf6;border-right-color:#ec4899;animation:sp 1.1s linear infinite}.dual i:nth-child(2){inset:16px;border-top-color:#06b6d4;border-right-color:#f59e0b;animation-direction:reverse;animation-duration:.8s}@keyframes sp{to{transform:rotate(360deg)}}"
   }
  ],
  "howto": "Reverse direction on the inner ring for the counter-rotation effect.",
  "featured": false
 },
 {
  "id": "loader-square-chase",
  "title": "Box Chase Loader",
  "category": "Loading Animations",
  "desc": "Four squares chasing around a square path — playful preloader.",
  "icon": "■",
  "difficulty": "Intermediate",
  "tags": [
   "chase",
   "squares",
   "loader",
   "animation"
  ],
  "stacks": [
   "html"
  ],
  "preview": "<!DOCTYPE html><html lang=\"en\"><head><meta charset=\"UTF-8\"><meta name=\"viewport\" content=\"width=device-width, initial-scale=1.0\"><style>body{margin:0;min-height:100vh;display:grid;place-items:center;background:radial-gradient(620px 400px at 50% 0%,#312e81,transparent 65%),#0b0812;font-family:Inter,system-ui;color:white;text-align:center;padding:24px}h1{margin:0 0 8px;font-size:clamp(1.7rem,5vw,2.6rem)}p{color:#a79fc0;margin:0}.stage{margin-top:34px;display:grid;place-items:center;min-height:170px}.chase{position:relative;width:110px;height:110px}.chase i{position:absolute;width:24px;height:24px;border-radius:7px;background:#f59e0b;animation:chase 2s cubic-bezier(.5,.05,.5,.95) infinite}.chase i:nth-child(2){background:#ec4899;animation-delay:-.5s}.chase i:nth-child(3){background:#8b5cf6;animation-delay:-1s}.chase i:nth-child(4){background:#06b6d4;animation-delay:-1.5s}@keyframes chase{0%{top:0;left:0}25%{top:0;left:86px}50%{top:86px;left:86px}75%{top:86px;left:0}100%{top:0;left:0}}</style></head><body><main><h1>Box Chase</h1><p>Four squares orbit a square path with delays.</p><div class=\"stage\"><div class=\"chase\"><i></i><i></i><i></i><i></i></div></div></main></body></html>",
  "previewHeight": 460,
  "files": [
   {
    "name": "index.html",
    "lang": "html",
    "code": "<body><main><h1>Box Chase</h1><p>Four squares orbit a square path with delays.</p><div class=\"stage\"><div class=\"chase\"><i></i><i></i><i></i><i></i></div></div></main>"
   },
   {
    "name": "style.css",
    "lang": "css",
    "code": "body{margin:0;min-height:100vh;display:grid;place-items:center;background:radial-gradient(620px 400px at 50% 0%,#312e81,transparent 65%),#0b0812;font-family:Inter,system-ui;color:white;text-align:center;padding:24px}h1{margin:0 0 8px;font-size:clamp(1.7rem,5vw,2.6rem)}p{color:#a79fc0;margin:0}.stage{margin-top:34px;display:grid;place-items:center;min-height:170px}.chase{position:relative;width:110px;height:110px}.chase i{position:absolute;width:24px;height:24px;border-radius:7px;background:#f59e0b;animation:chase 2s cubic-bezier(.5,.05,.5,.95) infinite}.chase i:nth-child(2){background:#ec4899;animation-delay:-.5s}.chase i:nth-child(3){background:#8b5cf6;animation-delay:-1s}.chase i:nth-child(4){background:#06b6d4;animation-delay:-1.5s}@keyframes chase{0%{top:0;left:0}25%{top:0;left:86px}50%{top:86px;left:86px}75%{top:86px;left:0}100%{top:0;left:0}}"
   }
  ],
  "howto": "Negative delays offset each square a quarter-step behind — instant chase illusion.",
  "featured": false
 },
 {
  "id": "loader-morph",
  "title": "Morphing Loader Shapes",
  "category": "Loading Animations",
  "desc": "Circle morphs to square to diamond while spinning and changing color.",
  "icon": "🔷",
  "difficulty": "Beginner",
  "tags": [
   "morph",
   "shape",
   "loader",
   "css"
  ],
  "stacks": [
   "html"
  ],
  "preview": "<!DOCTYPE html><html lang=\"en\"><head><meta charset=\"UTF-8\"><meta name=\"viewport\" content=\"width=device-width, initial-scale=1.0\"><style>body{margin:0;min-height:100vh;display:grid;place-items:center;background:radial-gradient(620px 400px at 50% 0%,#312e81,transparent 65%),#0b0812;font-family:Inter,system-ui;color:white;text-align:center;padding:24px}h1{margin:0 0 8px;font-size:clamp(1.7rem,5vw,2.6rem)}p{color:#a79fc0;margin:0}.stage{margin-top:34px;display:grid;place-items:center;min-height:170px}.morph{width:78px;height:78px;background:#ec4899;animation:morph 2.2s ease-in-out infinite}@keyframes morph{0%{border-radius:50%;transform:rotate(0);background:#ec4899}50%{border-radius:18%;transform:rotate(180deg) scale(1.12);background:#8b5cf6}100%{border-radius:50%;transform:rotate(360deg);background:#ec4899}}</style></head><body><main><h1>Morph Loader</h1><p>Border-radius + rotation + color, all keyframed.</p><div class=\"stage\"><div class=\"morph\"></div></div></main></body></html>",
  "previewHeight": 420,
  "files": [
   {
    "name": "index.html",
    "lang": "html",
    "code": "<body><main><h1>Morph Loader</h1><p>Border-radius + rotation + color, all keyframed.</p><div class=\"stage\"><div class=\"morph\"></div></div></main>"
   },
   {
    "name": "style.css",
    "lang": "css",
    "code": "body{margin:0;min-height:100vh;display:grid;place-items:center;background:radial-gradient(620px 400px at 50% 0%,#312e81,transparent 65%),#0b0812;font-family:Inter,system-ui;color:white;text-align:center;padding:24px}h1{margin:0 0 8px;font-size:clamp(1.7rem,5vw,2.6rem)}p{color:#a79fc0;margin:0}.stage{margin-top:34px;display:grid;place-items:center;min-height:170px}.morph{width:78px;height:78px;background:#ec4899;animation:morph 2.2s ease-in-out infinite}@keyframes morph{0%{border-radius:50%;transform:rotate(0);background:#ec4899}50%{border-radius:18%;transform:rotate(180deg) scale(1.12);background:#8b5cf6}100%{border-radius:50%;transform:rotate(360deg);background:#ec4899}}"
   }
  ],
  "howto": "50% radius = circle, ~18% = rounded square. Add a mid-step for diamonds.",
  "featured": false
 },
 {
  "id": "glassmorphism-card",
  "title": "Glassmorphism Card",
  "category": "UI Components",
  "desc": "Frosted glass card over aurora blobs with inner glow and hover lift.",
  "icon": "🪟",
  "difficulty": "Beginner",
  "tags": [
   "glassmorphism",
   "card",
   "blur",
   "ui"
  ],
  "stacks": [
   "html"
  ],
  "preview": "<!DOCTYPE html><html lang=\"en\"><head><meta charset=\"UTF-8\"><meta name=\"viewport\" content=\"width=device-width, initial-scale=1.0\"><style>body{margin:0;min-height:100vh;display:grid;place-items:center;background:#17102b;font-family:Inter,system-ui;color:white;padding:22px}.bg i{position:absolute;border-radius:50%;filter:blur(8px)}.bg i:nth-child(1){width:340px;height:340px;background:#7c3aed;top:-90px;left:8%}.bg i:nth-child(2){width:300px;height:300px;background:#ec4899;bottom:-80px;right:10%}.bg i:nth-child(3){width:220px;height:220px;background:#f59e0b;top:44%;left:44%}.glass{position:relative;background:rgba(255,255,255,.09);border:1px solid rgba(255,255,255,.2);backdrop-filter:blur(18px);-webkit-backdrop-filter:blur(18px);border-radius:26px;padding:34px;width:min(420px,92vw);box-shadow:0 28px 70px rgba(0,0,0,.4);transition:.25s}.glass:hover{transform:translateY(-6px)}.glass .tag{background:#f59e0b;color:#1c1206;border-radius:999px;padding:5px 12px;font-size:.72rem;font-weight:900}.glass h1{margin:16px 0 8px}.glass p{color:#ddd6fe;line-height:1.65}.row{display:flex;justify-content:space-between;align-items:center;margin-top:20px}.row b{font-size:1.5rem}.row button{border:0;background:white;color:#4c1d95;border-radius:999px;padding:12px 20px;font-weight:900;cursor:pointer}</style></head><body><div class=\"bg\"><i></i><i></i><i></i></div><main><div class=\"glass\"><span class=\"tag\">PRO</span><h1>Glass Card</h1><p>Frosted surfaces, soft borders and a blur that sells the depth.</p><div class=\"row\"><b>₹499/mo</b><button>Upgrade</button></div></div></main></body></html>",
  "previewHeight": 540,
  "files": [
   {
    "name": "index.html",
    "lang": "html",
    "code": "<body><div class=\"bg\"><i></i><i></i><i></i></div><main><div class=\"glass\"><span class=\"tag\">PRO</span><h1>Glass Card</h1><p>Frosted surfaces, soft borders and a blur that sells the depth.</p><div class=\"row\"><b>₹499/mo</b><button>Upgrade</button></div></div></main>"
   },
   {
    "name": "style.css",
    "lang": "css",
    "code": "body{margin:0;min-height:100vh;display:grid;place-items:center;background:#17102b;font-family:Inter,system-ui;color:white;padding:22px}.bg i{position:absolute;border-radius:50%;filter:blur(8px)}.bg i:nth-child(1){width:340px;height:340px;background:#7c3aed;top:-90px;left:8%}.bg i:nth-child(2){width:300px;height:300px;background:#ec4899;bottom:-80px;right:10%}.bg i:nth-child(3){width:220px;height:220px;background:#f59e0b;top:44%;left:44%}.glass{position:relative;background:rgba(255,255,255,.09);border:1px solid rgba(255,255,255,.2);backdrop-filter:blur(18px);-webkit-backdrop-filter:blur(18px);border-radius:26px;padding:34px;width:min(420px,92vw);box-shadow:0 28px 70px rgba(0,0,0,.4);transition:.25s}.glass:hover{transform:translateY(-6px)}.glass .tag{background:#f59e0b;color:#1c1206;border-radius:999px;padding:5px 12px;font-size:.72rem;font-weight:900}.glass h1{margin:16px 0 8px}.glass p{color:#ddd6fe;line-height:1.65}.row{display:flex;justify-content:space-between;align-items:center;margin-top:20px}.row b{font-size:1.5rem}.row button{border:0;background:white;color:#4c1d95;border-radius:999px;padding:12px 20px;font-weight:900;cursor:pointer}"
   }
  ],
  "howto": "backdrop-filter needs a semi-transparent background to show through. Keep borders at ~20% white.",
  "featured": false
 },
 {
  "id": "profile-card-3d",
  "title": "3D Profile Card",
  "category": "UI Components",
  "desc": "Holographic profile card: tilt, shine sweep and layered avatar depth.",
  "icon": "🪪",
  "difficulty": "Intermediate",
  "tags": [
   "profile",
   "card",
   "3d",
   "holographic"
  ],
  "stacks": [
   "html"
  ],
  "preview": "<!DOCTYPE html><html lang=\"en\"><head><meta charset=\"UTF-8\"><meta name=\"viewport\" content=\"width=device-width, initial-scale=1.0\"><style>body{margin:0;min-height:100vh;display:grid;place-items:center;background:radial-gradient(620px 400px at 50% 0%,#312e81,transparent 65%),#0b0812;font-family:Inter,system-ui;color:white;padding:24px;perspective:1000px}.card3d{width:min(350px,92vw);background:linear-gradient(165deg,#1e1b3a,#14102a);border:1px solid #3b2a63;border-radius:28px;padding:36px 28px;text-align:center;transform-style:preserve-3d;transition:transform .15s ease-out;position:relative;overflow:hidden}.shine{position:absolute;inset:0;background:linear-gradient(115deg,transparent 30%,rgba(255,255,255,.14) 48%,transparent 62%);transform:translateX(-130%);transition:transform .7s}.card3d:hover .shine{transform:translateX(130%)}.avatar{width:96px;height:96px;margin:0 auto 16px;border-radius:50%;display:grid;place-items:center;font-size:2.8rem;background:linear-gradient(135deg,#2563eb,#9333ea);border:4px solid #93c5fd;transform:translateZ(40px)}.card3d h2{margin:0;transform:translateZ(32px)}.role{color:#93c5fd;font-weight:800;margin:6px 0 18px;transform:translateZ(28px)}.stats{display:flex;justify-content:space-around;color:#a79fc0;font-size:.85rem;margin-bottom:20px;transform:translateZ(24px)}.stats b{display:block;color:white;font-size:1.25rem}.card3d button{border:0;border-radius:999px;padding:13px 30px;background:linear-gradient(120deg,#f59e0b,#ec4899);color:white;font-weight:900;cursor:pointer;transform:translateZ(36px)}</style></head><body><main><div class=\"card3d\" id=\"card3d\"><div class=\"shine\"></div><div class=\"avatar\">🧑‍💻</div><h2>Atharva Suryawanshi</h2><p class=\"role\">Full-Stack Developer</p><div class=\"stats\"><span><b>32</b>Repos</span><span><b>1.2k</b>Followers</span><span><b>480+</b>Commits</span></div><button>Follow</button></div></main><script>var card=document.getElementById('card3d');\ncard.addEventListener('pointermove',function(e){var r=card.getBoundingClientRect(),px=(e.clientX-r.left)/r.width,py=(e.clientY-r.top)/r.height;card.style.transform='rotateY('+((px-.5)*14)+'deg) rotateX('+((.5-py)*14)+'deg)';});\ncard.addEventListener('pointerleave',function(){card.style.transform='rotateY(0) rotateX(0)';});</script></body></html>",
  "previewHeight": 600,
  "files": [
   {
    "name": "index.html",
    "lang": "html",
    "code": "<body><main><div class=\"card3d\" id=\"card3d\"><div class=\"shine\"></div><div class=\"avatar\">🧑‍💻</div><h2>Atharva Suryawanshi</h2><p class=\"role\">Full-Stack Developer</p><div class=\"stats\"><span><b>32</b>Repos</span><span><b>1.2k</b>Followers</span><span><b>480+</b>Commits</span></div><button>Follow</button></div></main>"
   },
   {
    "name": "style.css",
    "lang": "css",
    "code": "body{margin:0;min-height:100vh;display:grid;place-items:center;background:radial-gradient(620px 400px at 50% 0%,#312e81,transparent 65%),#0b0812;font-family:Inter,system-ui;color:white;padding:24px;perspective:1000px}.card3d{width:min(350px,92vw);background:linear-gradient(165deg,#1e1b3a,#14102a);border:1px solid #3b2a63;border-radius:28px;padding:36px 28px;text-align:center;transform-style:preserve-3d;transition:transform .15s ease-out;position:relative;overflow:hidden}.shine{position:absolute;inset:0;background:linear-gradient(115deg,transparent 30%,rgba(255,255,255,.14) 48%,transparent 62%);transform:translateX(-130%);transition:transform .7s}.card3d:hover .shine{transform:translateX(130%)}.avatar{width:96px;height:96px;margin:0 auto 16px;border-radius:50%;display:grid;place-items:center;font-size:2.8rem;background:linear-gradient(135deg,#2563eb,#9333ea);border:4px solid #93c5fd;transform:translateZ(40px)}.card3d h2{margin:0;transform:translateZ(32px)}.role{color:#93c5fd;font-weight:800;margin:6px 0 18px;transform:translateZ(28px)}.stats{display:flex;justify-content:space-around;color:#a79fc0;font-size:.85rem;margin-bottom:20px;transform:translateZ(24px)}.stats b{display:block;color:white;font-size:1.25rem}.card3d button{border:0;border-radius:999px;padding:13px 30px;background:linear-gradient(120deg,#f59e0b,#ec4899);color:white;font-weight:900;cursor:pointer;transform:translateZ(36px)}"
   },
   {
    "name": "script.js",
    "lang": "js",
    "code": "var card=document.getElementById('card3d');\ncard.addEventListener('pointermove',function(e){var r=card.getBoundingClientRect(),px=(e.clientX-r.left)/r.width,py=(e.clientY-r.top)/r.height;card.style.transform='rotateY('+((px-.5)*14)+'deg) rotateX('+((.5-py)*14)+'deg)';});\ncard.addEventListener('pointerleave',function(){card.style.transform='rotateY(0) rotateX(0)';});"
   }
  ],
  "howto": "translateZ layers children at different depths; shine sweep on hover sells the premium feel.",
  "featured": false
 },
 {
  "id": "spotlight-card",
  "title": "Spotlight Hover Card",
  "category": "UI Components",
  "desc": "Radial spotlight follows the cursor inside the card — Linear/Vercel style.",
  "icon": "🔦",
  "difficulty": "Intermediate",
  "tags": [
   "spotlight",
   "hover",
   "card",
   "mouse"
  ],
  "stacks": [
   "html"
  ],
  "preview": "<!DOCTYPE html><html lang=\"en\"><head><meta charset=\"UTF-8\"><meta name=\"viewport\" content=\"width=device-width, initial-scale=1.0\"><style>body{margin:0;min-height:100vh;display:grid;place-items:center;background:#0b0812;font-family:Inter,system-ui;color:white;padding:24px}.grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(240px,1fr));gap:16px;width:min(860px,100%)}.spot{position:relative;background:#151022;border:1px solid #2c2145;border-radius:22px;padding:28px;overflow:hidden}.spot:before{content:\"\";position:absolute;inset:0;background:radial-gradient(340px circle at var(--mx,50%) var(--my,50%),rgba(245,158,11,.16),transparent 45%);opacity:0;transition:opacity .25s}.spot:hover:before{opacity:1}.spot .icon{font-size:2.2rem}.spot h3{margin:12px 0 6px}.spot p{color:#a79fc0;line-height:1.6;margin:0}</style></head><body><main><div class=\"grid\" id=\"grid\"></div></main><script>var items=[['⚡','Fast by default','Optimized rendering keeps interactions at 60fps.'],['🎨','CSS variables','One token change re-themes every card.'],['♿','Accessible','Keyboard-focusable and screen-reader friendly.'],['📱','Responsive','Grid adapts from phone to widescreen.']];\nitems.forEach(function(it){var d=document.createElement('div');d.className='spot';d.innerHTML='<div class=\"icon\">'+it[0]+'</div><h3>'+it[1]+'</h3><p>'+it[2]+'</p>';d.addEventListener('pointermove',function(e){var r=d.getBoundingClientRect();d.style.setProperty('--mx',((e.clientX-r.left)/r.width*100)+'%');d.style.setProperty('--my',((e.clientY-r.top)/r.height*100)+'%');});grid.appendChild(d);});</script></body></html>",
  "previewHeight": 540,
  "files": [
   {
    "name": "index.html",
    "lang": "html",
    "code": "<body><main><div class=\"grid\" id=\"grid\"></div></main>"
   },
   {
    "name": "style.css",
    "lang": "css",
    "code": "body{margin:0;min-height:100vh;display:grid;place-items:center;background:#0b0812;font-family:Inter,system-ui;color:white;padding:24px}.grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(240px,1fr));gap:16px;width:min(860px,100%)}.spot{position:relative;background:#151022;border:1px solid #2c2145;border-radius:22px;padding:28px;overflow:hidden}.spot:before{content:\"\";position:absolute;inset:0;background:radial-gradient(340px circle at var(--mx,50%) var(--my,50%),rgba(245,158,11,.16),transparent 45%);opacity:0;transition:opacity .25s}.spot:hover:before{opacity:1}.spot .icon{font-size:2.2rem}.spot h3{margin:12px 0 6px}.spot p{color:#a79fc0;line-height:1.6;margin:0}"
   },
   {
    "name": "script.js",
    "lang": "js",
    "code": "var items=[['⚡','Fast by default','Optimized rendering keeps interactions at 60fps.'],['🎨','CSS variables','One token change re-themes every card.'],['♿','Accessible','Keyboard-focusable and screen-reader friendly.'],['📱','Responsive','Grid adapts from phone to widescreen.']];\nitems.forEach(function(it){var d=document.createElement('div');d.className='spot';d.innerHTML='<div class=\"icon\">'+it[0]+'</div><h3>'+it[1]+'</h3><p>'+it[2]+'</p>';d.addEventListener('pointermove',function(e){var r=d.getBoundingClientRect();d.style.setProperty('--mx',((e.clientX-r.left)/r.width*100)+'%');d.style.setProperty('--my',((e.clientY-r.top)/r.height*100)+'%');});grid.appendChild(d);});"
   }
  ],
  "howto": "CSS vars --mx/--my updated per pointermove — zero extra DOM, pure gradient positioning.",
  "featured": false
 },
 {
  "id": "bento-grid",
  "title": "Bento Grid Layout",
  "category": "Landing Sections",
  "desc": "Mixed-size bento tiles — the layout every modern product page copies.",
  "icon": "🍱",
  "difficulty": "Beginner",
  "tags": [
   "bento",
   "grid",
   "layout",
   "landing"
  ],
  "stacks": [
   "html"
  ],
  "preview": "<!DOCTYPE html><html lang=\"en\"><head><meta charset=\"UTF-8\"><meta name=\"viewport\" content=\"width=device-width, initial-scale=1.0\"><style>body{margin:0;font-family:Inter,system-ui;background:#f8fafc;color:#0f172a;padding:40px 20px}main{max-width:920px;margin:auto}h1{text-align:center;margin:0 0 28px}.bento{display:grid;grid-template-columns:repeat(4,1fr);gap:14px}@media(max-width:700px){.bento{grid-template-columns:1fr 1fr}}.tile{background:white;border:1px solid #e2e8f0;border-radius:22px;padding:24px;transition:.2s}.tile:hover{transform:translateY(-4px);box-shadow:0 18px 40px rgba(15,23,42,.1)}.tile.big{grid-column:span 2;background:linear-gradient(140deg,#2563eb,#7c3aed);color:white}.tile.big p{color:#dbeafe}.tile.wide{grid-column:span 2}.tile span{font-size:1.8rem}.tile h3{margin:12px 0 5px}.tile p{color:#64748b;margin:0;line-height:1.55}.tile.big p{color:#ddd6fe}</style></head><body><main><h1>Why teams switch</h1><div class=\"bento\"><div class=\"tile big\"><span>⚡</span><h3>10× faster deploys</h3><p>Edge-first builds with instant rollbacks.</p></div><div class=\"tile\"><span>🔒</span><h3>Secure</h3><p>SSO & audit logs.</p></div><div class=\"tile\"><span>📊</span><h3>Analytics</h3><p>Real-time dashboards.</p></div><div class=\"tile wide\"><span>🌍</span><h3>Global by default</h3><p>Deployed to 34 regions.</p></div><div class=\"tile\"><span>🤝</span><h3>Support</h3><p>Humans, fast.</p></div></div></main></body></html>",
  "previewHeight": 600,
  "files": [
   {
    "name": "index.html",
    "lang": "html",
    "code": "<body><main><h1>Why teams switch</h1><div class=\"bento\"><div class=\"tile big\"><span>⚡</span><h3>10× faster deploys</h3><p>Edge-first builds with instant rollbacks.</p></div><div class=\"tile\"><span>🔒</span><h3>Secure</h3><p>SSO & audit logs.</p></div><div class=\"tile\"><span>📊</span><h3>Analytics</h3><p>Real-time dashboards.</p></div><div class=\"tile wide\"><span>🌍</span><h3>Global by default</h3><p>Deployed to 34 regions.</p></div><div class=\"tile\"><span>🤝</span><h3>Support</h3><p>Humans, fast.</p></div></div></main>"
   },
   {
    "name": "style.css",
    "lang": "css",
    "code": "body{margin:0;font-family:Inter,system-ui;background:#f8fafc;color:#0f172a;padding:40px 20px}main{max-width:920px;margin:auto}h1{text-align:center;margin:0 0 28px}.bento{display:grid;grid-template-columns:repeat(4,1fr);gap:14px}@media(max-width:700px){.bento{grid-template-columns:1fr 1fr}}.tile{background:white;border:1px solid #e2e8f0;border-radius:22px;padding:24px;transition:.2s}.tile:hover{transform:translateY(-4px);box-shadow:0 18px 40px rgba(15,23,42,.1)}.tile.big{grid-column:span 2;background:linear-gradient(140deg,#2563eb,#7c3aed);color:white}.tile.big p{color:#dbeafe}.tile.wide{grid-column:span 2}.tile span{font-size:1.8rem}.tile h3{margin:12px 0 5px}.tile p{color:#64748b;margin:0;line-height:1.55}.tile.big p{color:#ddd6fe}"
   }
  ],
  "howto": "grid-column: span N creates the bento rhythm. One tile carries a gradient for hierarchy.",
  "featured": false
 },
 {
  "id": "faq-timeline",
  "title": "FAQ + Timeline Combo",
  "category": "Landing Sections",
  "desc": "Support page pattern: FAQ accordion above, milestone timeline below.",
  "icon": "🧭",
  "difficulty": "Beginner",
  "tags": [
   "faq",
   "timeline",
   "support"
  ],
  "stacks": [
   "html"
  ],
  "preview": "<!DOCTYPE html><html lang=\"en\"><head><meta charset=\"UTF-8\"><meta name=\"viewport\" content=\"width=device-width, initial-scale=1.0\"><style>body{margin:0;font-family:Inter,system-ui;background:#fff7ed;color:#431407;padding:36px 20px}main{max-width:780px;margin:auto}h1{text-align:center}h2{margin:34px 0 14px}.item{background:white;border:1px solid #fed7aa;border-radius:16px;margin:10px 0;overflow:hidden}.q{width:100%;display:flex;justify-content:space-between;background:none;border:0;padding:17px 19px;font-weight:900;cursor:pointer;color:#431407;text-align:left}.a{max-height:0;overflow:hidden;transition:max-height .3s}.a p{margin:0;padding:0 19px 17px;color:#78716c;line-height:1.6}.tl{position:relative;padding-left:26px}.tl:before{content:\"\";position:absolute;left:8px;top:4px;bottom:4px;width:3px;background:linear-gradient(#f59e0b,#ec4899)}.ev{position:relative;background:white;border:1px solid #fed7aa;border-radius:16px;padding:17px 19px;margin:0 0 14px}.ev:before{content:\"\";position:absolute;left:-25px;top:20px;width:13px;height:13px;border-radius:50%;background:#f59e0b;border:3px solid #fff7ed}.ev .when{color:#b45309;font-weight:900;font-size:.8rem}.ev h3{margin:5px 0}.ev p{color:#78716c;margin:0;line-height:1.6}</style></head><body><main><h1>Support center</h1><h2>Common questions</h2><div id=\"faqs\"></div><h2>Our story</h2><div class=\"tl\" id=\"tl\"></div></main><script>var faqs=[[\"How do I get support?\",\"Use the chat button or email support@example.com — median first reply is under 2 hours.\"]];\nvar c=document.getElementById(\"faqs\");\nc.innerHTML=\"<div class=\\\"item open\\\"><button class=\\\"q\\\"><span>How do I get support?</span><span>⌄</span></button><div class=\\\"a\\\" style=\\\"max-height:200px\\\"><p>Use the chat button or email support@example.com — median first reply is under 2 hours.</p></div></div><div class=\\\"item\\\"><button class=\\\"q\\\"><span>Can I migrate my data?</span><span>⌄</span></button><div class=\\\"a\\\"><p>Yes, free assisted migration on Pro plans within 48 hours.</p></div></div>\";\ndocument.querySelectorAll(\".item\").forEach(function(item){var b=item.querySelector(\".q\");b.onclick=function(){var was=item.classList.contains(\"open\");document.querySelectorAll(\".item\").forEach(function(x){x.classList.remove(\"open\");x.querySelector(\".a\").style.maxHeight=\"0px\";});if(!was){item.classList.add(\"open\");var a=item.querySelector(\".a\");a.style.maxHeight=a.scrollHeight+\"px\";}};});\nvar ee=document.getElementById(\"tl\");\nee.innerHTML=\"<div class=\\\"ev\\\"><div class=\\\"when\\\">2023</div><h3>Founded</h3><p>Two friends, one laptop, one big idea.</p></div><div class=\\\"ev\\\"><div class=\\\"when\\\">2025</div><h3>10,000 users</h3><p>Crossed five figures — still free for students.</p></div><div class=\\\"ev\\\"><div class=\\\"when\\\">2026</div><h3>CodeKhazana v4</h3><p>200+ snippets and counting.</p></div>\";</script></body></html>",
  "previewHeight": 720,
  "files": [
   {
    "name": "index.html",
    "lang": "html",
    "code": "<body><main><h1>Support center</h1><h2>Common questions</h2><div id=\"faqs\"></div><h2>Our story</h2><div class=\"tl\" id=\"tl\"></div></main>"
   },
   {
    "name": "style.css",
    "lang": "css",
    "code": "body{margin:0;font-family:Inter,system-ui;background:#fff7ed;color:#431407;padding:36px 20px}main{max-width:780px;margin:auto}h1{text-align:center}h2{margin:34px 0 14px}.item{background:white;border:1px solid #fed7aa;border-radius:16px;margin:10px 0;overflow:hidden}.q{width:100%;display:flex;justify-content:space-between;background:none;border:0;padding:17px 19px;font-weight:900;cursor:pointer;color:#431407;text-align:left}.a{max-height:0;overflow:hidden;transition:max-height .3s}.a p{margin:0;padding:0 19px 17px;color:#78716c;line-height:1.6}.tl{position:relative;padding-left:26px}.tl:before{content:\"\";position:absolute;left:8px;top:4px;bottom:4px;width:3px;background:linear-gradient(#f59e0b,#ec4899)}.ev{position:relative;background:white;border:1px solid #fed7aa;border-radius:16px;padding:17px 19px;margin:0 0 14px}.ev:before{content:\"\";position:absolute;left:-25px;top:20px;width:13px;height:13px;border-radius:50%;background:#f59e0b;border:3px solid #fff7ed}.ev .when{color:#b45309;font-weight:900;font-size:.8rem}.ev h3{margin:5px 0}.ev p{color:#78716c;margin:0;line-height:1.6}"
   },
   {
    "name": "script.js",
    "lang": "js",
    "code": "var faqs=[[\"How do I get support?\",\"Use the chat button or email support@example.com — median first reply is under 2 hours.\"]];\nvar c=document.getElementById(\"faqs\");\nc.innerHTML=\"<div class=\\\"item open\\\"><button class=\\\"q\\\"><span>How do I get support?</span><span>⌄</span></button><div class=\\\"a\\\" style=\\\"max-height:200px\\\"><p>Use the chat button or email support@example.com — median first reply is under 2 hours.</p></div></div><div class=\\\"item\\\"><button class=\\\"q\\\"><span>Can I migrate my data?</span><span>⌄</span></button><div class=\\\"a\\\"><p>Yes, free assisted migration on Pro plans within 48 hours.</p></div></div>\";\ndocument.querySelectorAll(\".item\").forEach(function(item){var b=item.querySelector(\".q\");b.onclick=function(){var was=item.classList.contains(\"open\");document.querySelectorAll(\".item\").forEach(function(x){x.classList.remove(\"open\");x.querySelector(\".a\").style.maxHeight=\"0px\";});if(!was){item.classList.add(\"open\");var a=item.querySelector(\".a\");a.style.maxHeight=a.scrollHeight+\"px\";}};});\nvar ee=document.getElementById(\"tl\");\nee.innerHTML=\"<div class=\\\"ev\\\"><div class=\\\"when\\\">2023</div><h3>Founded</h3><p>Two friends, one laptop, one big idea.</p></div><div class=\\\"ev\\\"><div class=\\\"when\\\">2025</div><h3>10,000 users</h3><p>Crossed five figures — still free for students.</p></div><div class=\\\"ev\\\"><div class=\\\"when\\\">2026</div><h3>CodeKhazana v4</h3><p>200+ snippets and counting.</p></div>\";"
   }
  ],
  "howto": "Two patterns stapled elegantly — reuse each independently.",
  "featured": false
 },
 {
  "id": "sticky-stack-cards",
  "title": "Sticky Stack Cards",
  "category": "Animations & Effects",
  "desc": "Cards stack and stick while scrolling — the “how it works” section trick.",
  "icon": "🥞",
  "difficulty": "Intermediate",
  "tags": [
   "sticky",
   "scroll",
   "cards",
   "stack"
  ],
  "stacks": [
   "html"
  ],
  "preview": "<!DOCTYPE html><html lang=\"en\"><head><meta charset=\"UTF-8\"><meta name=\"viewport\" content=\"width=device-width, initial-scale=1.0\"><style>body{margin:0;font-family:Inter,system-ui;background:#f8fafc;color:#0f172a;padding:38px 20px;text-align:center}main{max-width:720px;margin:auto}h1{margin-bottom:30px}.stk{position:sticky;top:110px;border-radius:24px;padding:34px;margin:0 0 26px;color:white;text-align:left;box-shadow:0 22px 55px rgba(15,23,42,.2)}.stk h2{margin:0 0 8px}.stk p{line-height:1.65;opacity:.92}.end{color:#64748b;font-weight:800;padding:40px 0}</style></head><body><main><h1>How it works</h1><div id=\"stack\"></div><p class=\"end\">End — scroll back up to replay the stack.</p></main><script>var steps=[['1 · Find it 🔍','Search or browse by category and stack. Every card shows difficulty and popularity at a glance.','#2563eb'],['2 · Preview it 👁️','Open the live preview — what you see working is exactly what you will copy. No surprises.','#9333ea'],['3 · Copy it 📋','One click copies the full code, or download everything as a ZIP and ship today.','#db2777']];\nsteps.forEach(function(s){var d=document.createElement('div');d.className='stk';d.style.background=s[2];d.innerHTML='<h2>'+s[0]+'</h2><p>'+s[1]+'</p>';stack.appendChild(d);});</script></body></html>",
  "previewHeight": 720,
  "files": [
   {
    "name": "index.html",
    "lang": "html",
    "code": "<body><main><h1>How it works</h1><div id=\"stack\"></div><p class=\"end\">End — scroll back up to replay the stack.</p></main>"
   },
   {
    "name": "style.css",
    "lang": "css",
    "code": "body{margin:0;font-family:Inter,system-ui;background:#f8fafc;color:#0f172a;padding:38px 20px;text-align:center}main{max-width:720px;margin:auto}h1{margin-bottom:30px}.stk{position:sticky;top:110px;border-radius:24px;padding:34px;margin:0 0 26px;color:white;text-align:left;box-shadow:0 22px 55px rgba(15,23,42,.2)}.stk h2{margin:0 0 8px}.stk p{line-height:1.65;opacity:.92}.end{color:#64748b;font-weight:800;padding:40px 0}"
   },
   {
    "name": "script.js",
    "lang": "js",
    "code": "var steps=[['1 · Find it 🔍','Search or browse by category and stack. Every card shows difficulty and popularity at a glance.','#2563eb'],['2 · Preview it 👁️','Open the live preview — what you see working is exactly what you will copy. No surprises.','#9333ea'],['3 · Copy it 📋','One click copies the full code, or download everything as a ZIP and ship today.','#db2777']];\nsteps.forEach(function(s){var d=document.createElement('div');d.className='stk';d.style.background=s[2];d.innerHTML='<h2>'+s[0]+'</h2><p>'+s[1]+'</p>';stack.appendChild(d);});"
   }
  ],
  "howto": "position:sticky + top offset stacks cards as you scroll. No JS needed.",
  "featured": false
 },
 {
  "id": "before-after-slider",
  "title": "Before / After Slider",
  "category": "UI Components",
  "desc": "Drag to compare two images — the portfolio/renovation classic.",
  "icon": "◐",
  "difficulty": "Intermediate",
  "tags": [
   "before-after",
   "slider",
   "compare",
   "images"
  ],
  "stacks": [
   "html"
  ],
  "preview": "<!DOCTYPE html><html lang=\"en\"><head><meta charset=\"UTF-8\"><meta name=\"viewport\" content=\"width=device-width, initial-scale=1.0\"><style>body{margin:0;font-family:Inter,system-ui;background:#f8fafc;color:#0f172a;padding:34px 20px;text-align:center}main{max-width:760px;margin:auto}.cmp{position:relative;height:360px;border-radius:24px;overflow:hidden;cursor:ew-resize;touch-action:none;box-shadow:0 24px 60px rgba(15,23,42,.18)}.after,.before{position:absolute;inset:0;display:grid;place-items:center;font-size:5rem}.after{background:linear-gradient(140deg,#f59e0b,#ec4899);color:white}.before{overflow:hidden}.before .scene{position:absolute;inset:0;background:linear-gradient(140deg,#1e293b,#334155);color:#cbd5e1;display:grid;place-items:center;font-size:5rem;width:760px;max-width:760px}.cmp span{position:absolute;bottom:14px;font-size:.8rem;font-weight:900;letter-spacing:.1em;background:rgba(0,0,0,.35);color:white;padding:6px 12px;border-radius:999px}.after span{right:16px}.before span{left:16px}.handle{position:absolute;right:-19px;top:0;width:38px;height:100%;cursor:ew-resize}.handle:before{content:\"↔\";position:absolute;top:50%;left:50%;transform:translate(-50%,-50%);width:44px;height:44px;border-radius:50%;background:white;display:grid;place-items:center;font-weight:900;color:#0f172a;box-shadow:0 8px 22px rgba(0,0,0,.3)}</style></head><body><main><h1>Drag to compare ↔</h1><div class=\"cmp\" id=\"cmp\"><div class=\"after\">🌅<span>AFTER</span></div><div class=\"before\" id=\"before\" style=\"width:55%\"><div class=\"scene\">🌃<span>BEFORE</span></div><i class=\"handle\"></i></div></div><p>Drag the handle (mouse or touch).</p></main><script>var cmp=document.getElementById('cmp'),before=document.getElementById('before'),drag=false;\nfunction setX(clientX){var r=cmp.getBoundingClientRect(),pct=Math.max(5,Math.min(95,(clientX-r.left)/r.width*100));before.style.width=pct+'%';}\ncmp.addEventListener('pointerdown',function(e){drag=true;cmp.setPointerCapture(e.pointerId);setX(e.clientX);});\ncmp.addEventListener('pointermove',function(e){if(drag)setX(e.clientX);});\n['pointerup','pointercancel'].forEach(function(ev){cmp.addEventListener(ev,function(){drag=false})});</script></body></html>",
  "previewHeight": 600,
  "files": [
   {
    "name": "index.html",
    "lang": "html",
    "code": "<body><main><h1>Drag to compare ↔</h1><div class=\"cmp\" id=\"cmp\"><div class=\"after\">🌅<span>AFTER</span></div><div class=\"before\" id=\"before\" style=\"width:55%\"><div class=\"scene\">🌃<span>BEFORE</span></div><i class=\"handle\"></i></div></div><p>Drag the handle (mouse or touch).</p></main>"
   },
   {
    "name": "style.css",
    "lang": "css",
    "code": "body{margin:0;font-family:Inter,system-ui;background:#f8fafc;color:#0f172a;padding:34px 20px;text-align:center}main{max-width:760px;margin:auto}.cmp{position:relative;height:360px;border-radius:24px;overflow:hidden;cursor:ew-resize;touch-action:none;box-shadow:0 24px 60px rgba(15,23,42,.18)}.after,.before{position:absolute;inset:0;display:grid;place-items:center;font-size:5rem}.after{background:linear-gradient(140deg,#f59e0b,#ec4899);color:white}.before{overflow:hidden}.before .scene{position:absolute;inset:0;background:linear-gradient(140deg,#1e293b,#334155);color:#cbd5e1;display:grid;place-items:center;font-size:5rem;width:760px;max-width:760px}.cmp span{position:absolute;bottom:14px;font-size:.8rem;font-weight:900;letter-spacing:.1em;background:rgba(0,0,0,.35);color:white;padding:6px 12px;border-radius:999px}.after span{right:16px}.before span{left:16px}.handle{position:absolute;right:-19px;top:0;width:38px;height:100%;cursor:ew-resize}.handle:before{content:\"↔\";position:absolute;top:50%;left:50%;transform:translate(-50%,-50%);width:44px;height:44px;border-radius:50%;background:white;display:grid;place-items:center;font-weight:900;color:#0f172a;box-shadow:0 8px 22px rgba(0,0,0,.3)}"
   },
   {
    "name": "script.js",
    "lang": "js",
    "code": "var cmp=document.getElementById('cmp'),before=document.getElementById('before'),drag=false;\nfunction setX(clientX){var r=cmp.getBoundingClientRect(),pct=Math.max(5,Math.min(95,(clientX-r.left)/r.width*100));before.style.width=pct+'%';}\ncmp.addEventListener('pointerdown',function(e){drag=true;cmp.setPointerCapture(e.pointerId);setX(e.clientX);});\ncmp.addEventListener('pointermove',function(e){if(drag)setX(e.clientX);});\n['pointerup','pointercancel'].forEach(function(ev){cmp.addEventListener(ev,function(){drag=false})});"
   }
  ],
  "howto": "Inner scene needs fixed pixel width matching container — set it from JS for perfect alignment in production.",
  "featured": false
 },
 {
  "id": "infinite-marquee-logos",
  "title": "Logo Marquee",
  "category": "Landing Sections",
  "desc": "Trusted-by logo ribbon that scrolls forever and pauses on hover.",
  "icon": "🏢",
  "difficulty": "Beginner",
  "tags": [
   "logos",
   "marquee",
   "trust",
   "social-proof"
  ],
  "stacks": [
   "html"
  ],
  "preview": "<!DOCTYPE html><html lang=\"en\"><head><meta charset=\"UTF-8\"><meta name=\"viewport\" content=\"width=device-width, initial-scale=1.0\"><style>body{margin:0;font-family:Inter,system-ui;background:white;color:#334155;padding:60px 0;text-align:center}.kick{font-weight:900;letter-spacing:.18em;color:#94a3b8}.belt{overflow:hidden;margin-top:26px;mask-image:linear-gradient(90deg,transparent,#000 12%,#000 88%,transparent)}.seq{display:flex;gap:0;width:max-content;animation:scroll 22s linear infinite}.seq:hover{animation-play-state:paused}.seq span{font-size:1.5rem;font-weight:900;color:#94a3b8;padding:0 30px;white-space:nowrap}@keyframes scroll{to{transform:translateX(-50%)}}</style></head><body><main><p class=\"kick\">TRUSTED BY TEAMS AT</p><div class=\"belt\"><div class=\"seq\" id=\"seq\"></div></div></main><script>var logos=['◆ NOVATECH','● CLOUDLY','▲ STACKUP','■ DEVHUB','✦ PIXELCO','⬢ NORTHLOOP'];\nvar one=logos.map(function(l){return '<span>'+l+'</span>'}).join('');seq.innerHTML=one+one;</script></body></html>",
  "previewHeight": 420,
  "files": [
   {
    "name": "index.html",
    "lang": "html",
    "code": "<body><main><p class=\"kick\">TRUSTED BY TEAMS AT</p><div class=\"belt\"><div class=\"seq\" id=\"seq\"></div></div></main>"
   },
   {
    "name": "style.css",
    "lang": "css",
    "code": "body{margin:0;font-family:Inter,system-ui;background:white;color:#334155;padding:60px 0;text-align:center}.kick{font-weight:900;letter-spacing:.18em;color:#94a3b8}.belt{overflow:hidden;margin-top:26px;mask-image:linear-gradient(90deg,transparent,#000 12%,#000 88%,transparent)}.seq{display:flex;gap:0;width:max-content;animation:scroll 22s linear infinite}.seq:hover{animation-play-state:paused}.seq span{font-size:1.5rem;font-weight:900;color:#94a3b8;padding:0 30px;white-space:nowrap}@keyframes scroll{to{transform:translateX(-50%)}}"
   },
   {
    "name": "script.js",
    "lang": "js",
    "code": "var logos=['◆ NOVATECH','● CLOUDLY','▲ STACKUP','■ DEVHUB','✦ PIXELCO','⬢ NORTHLOOP'];\nvar one=logos.map(function(l){return '<span>'+l+'</span>'}).join('');seq.innerHTML=one+one;"
   }
  ],
  "howto": "Edge fading via mask-image. Pause-on-hover is one CSS rule.",
  "featured": false
 },
 {
  "id": "feature-comparison-table",
  "title": "Comparison Table",
  "category": "Landing Sections",
  "desc": "Us-vs-them comparison table with checkmarks — conversion workhorse.",
  "icon": "⚖️",
  "difficulty": "Beginner",
  "tags": [
   "comparison",
   "table",
   "features",
   "saas"
  ],
  "stacks": [
   "html"
  ],
  "preview": "<!DOCTYPE html><html lang=\"en\"><head><meta charset=\"UTF-8\"><meta name=\"viewport\" content=\"width=device-width, initial-scale=1.0\"><style>body{margin:0;font-family:Inter,system-ui;background:#f8fafc;color:#0f172a;padding:40px 20px}main{max-width:800px;margin:auto}h1{text-align:center;margin-bottom:26px}table{width:100%;border-collapse:collapse;background:white;border-radius:20px;overflow:hidden;box-shadow:0 18px 50px rgba(15,23,42,.09)}th,td{padding:16px 18px;text-align:left;border-bottom:1px solid #f1f5f9}th{background:#0f172a;color:white}.yes{color:#059669;font-weight:900}.no{color:#dc2626}.mid{color:#64748b}</style></head><body><main><h1>CodeKhazana vs the rest</h1><table><thead><tr><th>Feature</th><th>Us</th><th>Others</th></tr></thead><tbody id=\"body\"></tbody></table></main><script>var rows=[['Live working previews',1,0],['One-click copy + ZIP',1,1],['No signup walls',1,0],['Beginner-friendly notes',1,0],['Dark previews galore',0,1]];\nbody.innerHTML=rows.map(function(r){function cell(v){return v===1?'<td class=\"yes\">✓ Yes</td>':'<td class=\"no\">✕ No</td>'}return '<tr><td>'+r[0]+'</td>'+cell(r[1])+cell(r[2])+'</tr>'}).join('');</script></body></html>",
  "previewHeight": 560,
  "files": [
   {
    "name": "index.html",
    "lang": "html",
    "code": "<body><main><h1>CodeKhazana vs the rest</h1><table><thead><tr><th>Feature</th><th>Us</th><th>Others</th></tr></thead><tbody id=\"body\"></tbody></table></main>"
   },
   {
    "name": "style.css",
    "lang": "css",
    "code": "body{margin:0;font-family:Inter,system-ui;background:#f8fafc;color:#0f172a;padding:40px 20px}main{max-width:800px;margin:auto}h1{text-align:center;margin-bottom:26px}table{width:100%;border-collapse:collapse;background:white;border-radius:20px;overflow:hidden;box-shadow:0 18px 50px rgba(15,23,42,.09)}th,td{padding:16px 18px;text-align:left;border-bottom:1px solid #f1f5f9}th{background:#0f172a;color:white}.yes{color:#059669;font-weight:900}.no{color:#dc2626}.mid{color:#64748b}"
   },
   {
    "name": "script.js",
    "lang": "js",
    "code": "var rows=[['Live working previews',1,0],['One-click copy + ZIP',1,1],['No signup walls',1,0],['Beginner-friendly notes',1,0],['Dark previews galore',0,1]];\nbody.innerHTML=rows.map(function(r){function cell(v){return v===1?'<td class=\"yes\">✓ Yes</td>':'<td class=\"no\">✕ No</td>'}return '<tr><td>'+r[0]+'</td>'+cell(r[1])+cell(r[2])+'</tr>'}).join('');"
   }
  ],
  "howto": "Keep the first column benefit-led (“Find it in 10 seconds”), not feature-led.",
  "featured": false
 },
 {
  "id": "testimonials-marquee",
  "title": "Testimonials Marquee",
  "category": "Landing Sections",
  "desc": "Two rows of reviews scrolling opposite directions — social proof in motion.",
  "icon": "💬",
  "difficulty": "Intermediate",
  "tags": [
   "testimonials",
   "marquee",
   "social-proof",
   "reviews"
  ],
  "stacks": [
   "html"
  ],
  "preview": "<!DOCTYPE html><html lang=\"en\"><head><meta charset=\"UTF-8\"><meta name=\"viewport\" content=\"width=device-width, initial-scale=1.0\"><style>body{margin:0;font-family:Inter,system-ui;background:#fffbeb;color:#451a03;padding:40px 0;overflow-x:hidden}main{text-align:center}h1{margin-bottom:26px}.row{display:flex;margin:14px 0;overflow:hidden;mask-image:linear-gradient(90deg,transparent,#000 8%,#000 92%,transparent)}.seq{display:flex;width:max-content;animation:scroll 30s linear infinite}.row.rev .seq{animation-direction:reverse}.seq span{background:white;border:1px solid #fde68a;border-radius:16px;padding:15px 18px;margin:0 7px;white-space:nowrap;font-weight:700;box-shadow:0 8px 22px rgba(245,158,11,.12)}@keyframes scroll{to{transform:translateX(-50%)}}</style></head><body><main><h1>Loved by developers ❤️</h1><div class=\"row\" id=\"r1\"></div><div class=\"row rev\" id=\"r2\"></div></main><script>var quotes=['“Saved my weekend project 🚀” — Priya','“The OTP flow is perfect.” — Rahul','“Clean code, honest notes.” — Sneha','“JWT snippet just worked.” — Arjun','“Bookmarked forever.” — Kavya','“Best free vault on the internet.” — Dev'];\nfunction fill(el,arr){var one=arr.map(function(q){return '<span>'+q+'</span>'}).join('');el.innerHTML='<div class=\"seq\">'+one+one+'</div>';}\nfill(document.getElementById('r1'),quotes.slice(0,3));fill(document.getElementById('r2'),quotes.slice(3));</script></body></html>",
  "previewHeight": 560,
  "files": [
   {
    "name": "index.html",
    "lang": "html",
    "code": "<body><main><h1>Loved by developers ❤️</h1><div class=\"row\" id=\"r1\"></div><div class=\"row rev\" id=\"r2\"></div></main>"
   },
   {
    "name": "style.css",
    "lang": "css",
    "code": "body{margin:0;font-family:Inter,system-ui;background:#fffbeb;color:#451a03;padding:40px 0;overflow-x:hidden}main{text-align:center}h1{margin-bottom:26px}.row{display:flex;margin:14px 0;overflow:hidden;mask-image:linear-gradient(90deg,transparent,#000 8%,#000 92%,transparent)}.seq{display:flex;width:max-content;animation:scroll 30s linear infinite}.row.rev .seq{animation-direction:reverse}.seq span{background:white;border:1px solid #fde68a;border-radius:16px;padding:15px 18px;margin:0 7px;white-space:nowrap;font-weight:700;box-shadow:0 8px 22px rgba(245,158,11,.12)}@keyframes scroll{to{transform:translateX(-50%)}}"
   },
   {
    "name": "script.js",
    "lang": "js",
    "code": "var quotes=['“Saved my weekend project 🚀” — Priya','“The OTP flow is perfect.” — Rahul','“Clean code, honest notes.” — Sneha','“JWT snippet just worked.” — Arjun','“Bookmarked forever.” — Kavya','“Best free vault on the internet.” — Dev'];\nfunction fill(el,arr){var one=arr.map(function(q){return '<span>'+q+'</span>'}).join('');el.innerHTML='<div class=\"seq\">'+one+one+'</div>';}\nfill(document.getElementById('r1'),quotes.slice(0,3));fill(document.getElementById('r2'),quotes.slice(3));"
   }
  ],
  "howto": "Direction-reverse on the second row adds life without extra JS.",
  "featured": false
 },
 {
  "id": "pricing-dark-lux",
  "title": "Luxury Dark Pricing",
  "category": "Commerce UI",
  "desc": "Gold-on-black three-tier pricing with a highlighted flagship plan.",
  "icon": "👑",
  "difficulty": "Beginner",
  "tags": [
   "pricing",
   "dark",
   "luxury",
   "gold"
  ],
  "stacks": [
   "html"
  ],
  "preview": "<!DOCTYPE html><html lang=\"en\"><head><meta charset=\"UTF-8\"><meta name=\"viewport\" content=\"width=device-width, initial-scale=1.0\"><style>body{margin:0;font-family:Inter,system-ui;background:radial-gradient(700px 420px at 50% 0%,#3b2a10,transparent 65%),#14100a;color:#f5ead9;padding:52px 20px;text-align:center}.kick{color:#f59e0b;font-weight:900;letter-spacing:.22em;font-size:.78rem}h1{color:white;margin:8px 0 32px}.grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(235px,1fr));gap:16px;max-width:940px;margin:auto}.card{background:#1e1a14;border:1px solid #3f3423;border-radius:22px;padding:30px;text-align:left;transition:.2s}.card:hover{transform:translateY(-4px)}.card.hot{border:2px solid #f59e0b;background:#241a0d;transform:scale(1.03)}.name{color:#fbbf24;font-weight:900;letter-spacing:.08em}.price{font-size:2.3rem;font-weight:900;color:white;margin:12px 0}.card ul{list-style:none;padding:0;color:#d6d3d1;line-height:2}.card ul li:before{content:\"✓ \";color:#f59e0b;font-weight:900}.card button{width:100%;margin-top:16px;border:1.5px solid #f59e0b;background:transparent;color:#fbd38d;border-radius:999px;padding:13px;font-weight:900;cursor:pointer}.card.hot button{background:#f59e0b;color:#1c1206}</style></head><body><main><p class=\"kick\">MEMBERSHIP</p><h1>Choose your tier</h1><div class=\"grid\" id=\"grid\"></div></main><script>var plans=[['ESSENTIAL',0,['3 projects','Community support']],['SIGNATURE ★',799,['Unlimited projects','Priority support','Custom domain','Advanced analytics']],['PRIVATE',2499,['Everything in Signature','Dedicated manager','SLA 99.9%']]];\nplans.forEach(function(p,i){var d=document.createElement('div');d.className='card'+(i===1?' hot':'');d.innerHTML='<div class=\"name\">'+p[0]+'</div><div class=\"price\">₹'+p[1].toLocaleString('en-IN')+'<small style=\"font-size:.9rem;color:#a8a29e\">/mo</small></div><ul>'+p[2].map(function(x){return '<li>'+x+'</li>'}).join('')+'</ul><button>Choose '+p[0].split(' ')[0].charAt(0)+p[0].split(' ')[0].slice(1).toLowerCase()+'</button>';grid.appendChild(d);});</script></body></html>",
  "previewHeight": 600,
  "files": [
   {
    "name": "index.html",
    "lang": "html",
    "code": "<body><main><p class=\"kick\">MEMBERSHIP</p><h1>Choose your tier</h1><div class=\"grid\" id=\"grid\"></div></main>"
   },
   {
    "name": "style.css",
    "lang": "css",
    "code": "body{margin:0;font-family:Inter,system-ui;background:radial-gradient(700px 420px at 50% 0%,#3b2a10,transparent 65%),#14100a;color:#f5ead9;padding:52px 20px;text-align:center}.kick{color:#f59e0b;font-weight:900;letter-spacing:.22em;font-size:.78rem}h1{color:white;margin:8px 0 32px}.grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(235px,1fr));gap:16px;max-width:940px;margin:auto}.card{background:#1e1a14;border:1px solid #3f3423;border-radius:22px;padding:30px;text-align:left;transition:.2s}.card:hover{transform:translateY(-4px)}.card.hot{border:2px solid #f59e0b;background:#241a0d;transform:scale(1.03)}.name{color:#fbbf24;font-weight:900;letter-spacing:.08em}.price{font-size:2.3rem;font-weight:900;color:white;margin:12px 0}.card ul{list-style:none;padding:0;color:#d6d3d1;line-height:2}.card ul li:before{content:\"✓ \";color:#f59e0b;font-weight:900}.card button{width:100%;margin-top:16px;border:1.5px solid #f59e0b;background:transparent;color:#fbd38d;border-radius:999px;padding:13px;font-weight:900;cursor:pointer}.card.hot button{background:#f59e0b;color:#1c1206}"
   },
   {
    "name": "script.js",
    "lang": "js",
    "code": "var plans=[['ESSENTIAL',0,['3 projects','Community support']],['SIGNATURE ★',799,['Unlimited projects','Priority support','Custom domain','Advanced analytics']],['PRIVATE',2499,['Everything in Signature','Dedicated manager','SLA 99.9%']]];\nplans.forEach(function(p,i){var d=document.createElement('div');d.className='card'+(i===1?' hot':'');d.innerHTML='<div class=\"name\">'+p[0]+'</div><div class=\"price\">₹'+p[1].toLocaleString('en-IN')+'<small style=\"font-size:.9rem;color:#a8a29e\">/mo</small></div><ul>'+p[2].map(function(x){return '<li>'+x+'</li>'}).join('')+'</ul><button>Choose '+p[0].split(' ')[0].charAt(0)+p[0].split(' ')[0].slice(1).toLowerCase()+'</button>';grid.appendChild(d);});"
   }
  ],
  "howto": "Luxury palette: near-black + gold + generous whitespace. Scale the hot tier 1.03×.",
  "featured": false
 }
];
