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
  "id": "login-split",
  "title": "Split-Screen Login (Brand + Form)",
  "category": "Login & Auth",
  "desc": "Two-column login: bold brand panel beside the form; stacks vertically on mobile.",
  "icon": "🪟",
  "difficulty": "Intermediate",
  "tags": [
   "login",
   "split-layout",
   "responsive",
   "branding"
  ],
  "stacks": [
   "html"
  ],
  "preview": "<!DOCTYPE html>\n<html lang=\"en\"><head><meta charset=\"UTF-8\"><meta name=\"viewport\" content=\"width=device-width, initial-scale=1.0\">\n<title>Welcome back</title><style>\n*{box-sizing:border-box}body{margin:0;min-height:100vh;display:grid;place-items:center;background:#0c1222;font-family:'Segoe UI',Arial,sans-serif;padding:20px}\n.card{width:100%;max-width:400px;background:#111827;border-radius:18px;padding:34px 30px;box-shadow:0 24px 60px rgba(0,0,0,.45)}\nh1{color:#fff;margin:0 0 6px;font-size:1.6rem}p.sub{color:#a8a29e;margin:0 0 22px;font-size:.92rem}\nlabel{display:block;color:#d6d3d1;font-size:.8rem;font-weight:700;letter-spacing:.06em;margin:14px 0 6px}\ninput{width:100%;background:#0c0a09;border:1px solid #44403c;border-radius:11px;padding:13px 14px;color:#fff;font-size:.98rem}input:focus{outline:2px solid #f59e0b;border-color:transparent}\nbutton.main{width:100%;margin-top:20px;border:0;border-radius:12px;padding:14px;font-size:1rem;font-weight:800;cursor:pointer;background:#0284c7;color:#fff}\nbutton.main:hover{filter:brightness(1.12)}\n.row{display:flex;justify-content:space-between;align-items:center;margin-top:14px;font-size:.86rem}\n.row a{color:#0284c7;text-decoration:none;font-weight:700}\n.alts{display:grid;grid-template-columns:1fr 1fr;gap:10px;margin-top:16px}\na.alt{text-align:center;border:1px solid #44403c;color:#e7e5e4;border-radius:11px;padding:11px;text-decoration:none;font-weight:700;font-size:.9rem}\n.foot{text-align:center;color:#a8a29e;font-size:.86rem;margin-top:20px}\n.foot a{color:#0284c7;font-weight:700;text-decoration:none}\n.err{display:none;background:#7f1d1d;color:#fecaca;border-radius:10px;padding:10px 12px;font-size:.88rem;margin-bottom:12px}\n</style></head><body>\n<form class=\"card\" id=\"f\" novalidate>\n<h1>Welcome back</h1><p class=\"sub\">Welcome back — sign in to continue.</p>\n<div class=\"err\" id=\"err\"></div>\n<label for=\"email\">EMAIL</label><input id=\"email\" type=\"email\" placeholder=\"you@example.com\" autocomplete=\"email\">\n<label for=\"password\">PASSWORD</label><input id=\"password\" type=\"password\" placeholder=\"••••••••\" autocomplete=\"current-password\">\n<div class=\"row\"><label style=\"margin:0;display:flex;gap:7px;align-items:center;font-weight:500\"><input type=\"checkbox\" id=\"remember\"> Remember me</label><a href=\"#\">Forgot password?</a></div>\n<button class=\"main\" type=\"submit\">Sign in →</button>\n<div class=\"alts\"><a class=\"alt\" href=\"#\">Google</a><a class=\"alt\" href=\"#\">GitHub</a></div>\n<div class=\"foot\">New here? <a href=\"#\">Create account</a></div>\n</form>\n<script>\ndocument.getElementById('f').addEventListener('submit',function(e){e.preventDefault();\nvar em=document.getElementById('email').value.trim(),pw=document.getElementById('password').value,err=document.getElementById('err');\nif(!/^[^\\s@]+@[^\\s@]+\\.[^\\s@]+$/.test(em)){err.textContent='Please enter a valid email address.';err.style.display='block';return;}\nif(pw.length<8){err.textContent='Password must be at least 8 characters.';err.style.display='block';return;}\nerr.style.display='none';document.querySelector('button.main').textContent='Signed in ✓ (demo)';\n});\n</script></body></html>",
  "previewHeight": 520,
  "files": [
   {
    "name": "index.html",
    "lang": "html",
    "code": "<body>\n<form class=\"card\" id=\"f\" novalidate>\n<h1>Welcome back 📦</h1><p class=\"sub\">Welcome back — sign in to continue.</p>\n<div class=\"err\" id=\"err\"></div>\n<label for=\"email\">EMAIL</label><input id=\"email\" type=\"email\" placeholder=\"you@example.com\" autocomplete=\"email\">\n<label for=\"password\">PASSWORD</label><input id=\"password\" type=\"password\" placeholder=\"••••••••\" autocomplete=\"current-password\">\n<div class=\"row\"><label style=\"margin:0;display:flex;gap:7px;align-items:center;font-weight:500\"><input type=\"checkbox\" id=\"remember\"> Remember me</label><a href=\"#\">Forgot password?</a></div>\n<button class=\"main\" type=\"submit\">Sign in →</button>\n<div class=\"alts\"><a class=\"alt\" href=\"#\">Google</a><a class=\"alt\" href=\"#\">GitHub</a></div>\n<div class=\"foot\">New here? <a href=\"#\">Create account</a></div>\n</form>"
   },
   {
    "name": "style.css",
    "lang": "css",
    "code": "*{box-sizing:border-box}body{margin:0;min-height:100vh;display:grid;place-items:center;background:#0c1222;font-family:'Segoe UI',Arial,sans-serif;padding:20px}\n.card{width:100%;max-width:400px;background:#111827;border-radius:18px;padding:34px 30px;box-shadow:0 24px 60px rgba(0,0,0,.45)}\nh1{color:#fff;margin:0 0 6px;font-size:1.6rem}p.sub{color:#a8a29e;margin:0 0 22px;font-size:.92rem}\nlabel{display:block;color:#d6d3d1;font-size:.8rem;font-weight:700;letter-spacing:.06em;margin:14px 0 6px}\ninput{width:100%;background:#0c0a09;border:1px solid #44403c;border-radius:11px;padding:13px 14px;color:#fff;font-size:.98rem}input:focus{outline:2px solid #f59e0b;border-color:transparent}\nbutton.main{width:100%;margin-top:20px;border:0;border-radius:12px;padding:14px;font-size:1rem;font-weight:800;cursor:pointer;background:#0284c7;color:#fff}\nbutton.main:hover{filter:brightness(1.12)}\n.row{display:flex;justify-content:space-between;align-items:center;margin-top:14px;font-size:.86rem}\n.row a{color:#0284c7;text-decoration:none;font-weight:700}\n.alts{display:grid;grid-template-columns:1fr 1fr;gap:10px;margin-top:16px}\na.alt{text-align:center;border:1px solid #44403c;color:#e7e5e4;border-radius:11px;padding:11px;text-decoration:none;font-weight:700;font-size:.9rem}\n.foot{text-align:center;color:#a8a29e;font-size:.86rem;margin-top:20px}\n.foot a{color:#0284c7;font-weight:700;text-decoration:none}\n.err{display:none;background:#7f1d1d;color:#fecaca;border-radius:10px;padding:10px 12px;font-size:.88rem;margin-bottom:12px}"
   },
   {
    "name": "script.js",
    "lang": "js",
    "code": "document.getElementById('f').addEventListener('submit',function(e){e.preventDefault();\nvar em=document.getElementById('email').value.trim(),pw=document.getElementById('password').value,err=document.getElementById('err');\nif(!/^[^\\s@]+@[^\\s@]+\\.[^\\s@]+$/.test(em)){err.textContent='Please enter a valid email address.';err.style.display='block';return;}\nif(pw.length<8){err.textContent='Password must be at least 8 characters.';err.style.display='block';return;}\nerr.style.display='none';document.querySelector('button.main').textContent='Signed in ✓ (demo)';\n});"
   }
  ],
  "howto": "A solid single-card start. To make the split version: wrap the form and a gradient brand div in a flex row — the CSS pattern is in the dashboard snippet.",
  "featured": true
 },
 {
  "id": "dashboard",
  "title": "Admin Dashboard Layout",
  "category": "Dashboards & Layouts",
  "desc": "Sidebar + stat cards + data table. Collapses to icons on small screens.",
  "icon": "📊",
  "difficulty": "Intermediate",
  "tags": [
   "dashboard",
   "sidebar",
   "admin",
   "table",
   "responsive"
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
 }
];
