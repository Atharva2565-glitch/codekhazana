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
  "preview": "<!DOCTYPE html>\n<html lang=\"en\"><head><meta charset=\"UTF-8\"><meta name=\"viewport\" content=\"width=device-width, initial-scale=1.0\">\n<title>CGPA Calculator</title><style>\n*{box-sizing:border-box}body{margin:0;font-family:Inter,system-ui,sans-serif;background:#fffbeb;color:#451a03;padding:28px}main{max-width:780px;margin:auto}.card{background:white;border:1px solid #fde68a;border-radius:24px;padding:26px;box-shadow:0 20px 55px rgba(245,158,11,.14)}h1{margin-top:0}.row{display:grid;grid-template-columns:1.5fr .7fr .9fr auto;gap:9px;align-items:end;margin-bottom:10px}@media(max-width:620px){.row{grid-template-columns:1fr 1fr}}label{font-size:.75rem;font-weight:800;letter-spacing:.05em}input{width:100%;padding:12px;border:1.5px solid #fde68a;border-radius:11px}.btns{display:flex;gap:9px;flex-wrap:wrap;margin:16px 0}button{border:0;border-radius:999px;padding:12px 18px;font-weight:900;cursor:pointer}.add{background:#f59e0b;color:#451a03}.calc{background:#451a03;color:#fde68a}.del{background:#fee2e2;color:#991b1b}.result{font-size:1.15rem;background:#fffbeb;border:1px solid #fde68a;border-radius:16px;padding:18px}.result b{font-size:2rem;color:#b45309}\n</style></head><body><main><div class=\"card\"><h1>🎓 SGPA / CGPA Calculator</h1><p>Enter subjects, credits and grade points (O=10 … F=0). SGPA = Σ(credit × grade point) ÷ Σcredits.</p><div id=\"rows\"></div><div class=\"btns\"><button class=\"add\" id=\"add\" type=\"button\">+ Add subject</button><button class=\"calc\" id=\"calc\" type=\"button\">Calculate</button></div><div class=\"result\" id=\"result\">Add subjects and press Calculate.</div></div></main><script>\nvar rows=document.getElementById('rows');\nfunction addRow(name,credit,gp){var d=document.createElement('div');d.className='row';d.innerHTML='<div><label>SUBJECT</label><input class=\"name\" value=\"'+(name||'')+'\" placeholder=\"Maths\"></div><div><label>CREDITS</label><input class=\"credit\" type=\"number\" min=\"0\" step=\"0.5\" value=\"'+(credit||4)+'\"></div><div><label>GRADE PT</label><input class=\"gp\" type=\"number\" min=\"0\" max=\"10\" step=\"0.5\" value=\"'+(gp||8)+'\"></div><button type=\"button\" class=\"del\">✕</button>';d.querySelector('.del').onclick=function(){d.remove();calc();};rows.appendChild(d);}\nfunction calc(){var total=0,weighted=0;rows.querySelectorAll('.row').forEach(function(r){var c=Number(r.querySelector('.credit').value)||0,g=Number(r.querySelector('.gp').value)||0;total+=c;weighted+=c*g;});result.innerHTML=total?('Your SGPA: <b>'+(weighted/total).toFixed(2)+'</b> over '+total+' credits'):'Add at least one subject.';}\ndocument.getElementById('add').onclick=function(){addRow('',3,8)};\ndocument.getElementById('calc').onclick=calc;\naddRow('Mathematics',4,9);addRow('Physics',4,8);addRow('Programming',5,9);addRow('English',2,7);\n</script></body></html>",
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
    "code": "var rows=document.getElementById('rows');\nfunction addRow(name,credit,gp){var d=document.createElement('div');d.className='row';d.innerHTML='<div><label>SUBJECT</label><input class=\"name\" value=\"'+(name||'')+'\" placeholder=\"Maths\"></div><div><label>CREDITS</label><input class=\"credit\" type=\"number\" min=\"0\" step=\"0.5\" value=\"'+(credit||4)+'\"></div><div><label>GRADE PT</label><input class=\"gp\" type=\"number\" min=\"0\" max=\"10\" step=\"0.5\" value=\"'+(gp||8)+'\"></div><button type=\"button\" class=\"del\">✕</button>';d.querySelector('.del').onclick=function(){d.remove();calc();};rows.appendChild(d);}\nfunction calc(){var total=0,weighted=0;rows.querySelectorAll('.row').forEach(function(r){var c=Number(r.querySelector('.credit').value)||0,g=Number(r.querySelector('.gp').value)||0;total+=c;weighted+=c*g;});result.innerHTML=total?('Your SGPA: <b>'+(weighted/total).toFixed(2)+'</b> over '+total+' credits'):'Add at least one subject.';}\ndocument.getElementById('add').onclick=function(){addRow('',3,8)};\ndocument.getElementById('calc').onclick=calc;\naddRow('Mathematics',4,9);addRow('Physics',4,8);addRow('Programming',5,9);addRow('English',2,7);"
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
 }
];
