import json, sys
sys.stdout.reconfigure(encoding='utf-8')
P = r'C:\Users\Atharva Suryawanshi\AppData\Local\Temp\opencode\repos\codekhazana\snippets.js'
text = open(P, encoding='utf-8').read()
items = json.loads(text[text.index('['):text.rindex('];')+1])
seen = {s['id'] for s in items}

def page(body, css, js='', **kw):
    return "<!DOCTYPE html><html lang=\"en\"><head><meta charset=\"UTF-8\"><meta name=\"viewport\" content=\"width=device-width, initial-scale=1.0\"><style>" + css + "</style></head><body>" + body + ("<script>" + js + "</script>" if js else "") + "</body></html>"

def files_of(html):
    style = html.split('<style>',1)[1].split('</style>',1)[0].strip() if '<style>' in html else ''
    rest = html.split('</style>',1)[1] if '</style>' in html else html
    body = rest.split('<script>',1)[0].replace('</head>','').replace('</body></html>','').strip()
    js = rest.split('<script>',1)[1].rsplit('</script>',1)[0].strip() if '<script>' in rest else ''
    out = [{'name':'index.html','lang':'html','code':body},{'name':'style.css','lang':'css','code':style}]
    if js: out.append({'name':'script.js','lang':'js','code':js})
    return out

def add(sid,title,category,desc,icon,difficulty,tags,html,howto,featured=False,height=560):
    if sid in seen:
        print('skip duplicate', sid); return
    seen.add(sid)
    items.append({'id':sid,'title':title,'category':category,'desc':desc,'icon':icon,'difficulty':difficulty,'tags':tags,'stacks':['html'],'preview':html,'previewHeight':height,'files':files_of(html),'howto':howto,'featured':featured})

def comp(title, sub, inner, css, js='', bg='#f8fafc', ink='#0f172a'):
    body = f'<main><h1>{title}</h1><p class="sub2">{sub}</p><div class="stage">{inner}</div></main>'
    full = f"body{{margin:0;min-height:100vh;display:grid;place-items:center;background:{bg};color:{ink};font-family:Inter,system-ui,sans-serif;padding:26px 18px;text-align:center}}main{{width:min(760px,100%)}}h1{{margin:0 0 8px;font-size:clamp(1.7rem,5vw,2.5rem)}}.sub2{{opacity:.72;margin:0 0 8px;line-height:1.6}}.stage{{margin-top:28px;display:grid;gap:16px;justify-items:center}}" + css
    return page(body, full, js)

LOGIN_CSS = """*{box-sizing:border-box}body{margin:0;min-height:100vh;display:grid;place-items:center;background:__BG__;font-family:Inter,system-ui,sans-serif;padding:20px;color:__INK__}.card{width:min(420px,100%);background:__CARD__;border-radius:22px;padding:32px 28px;box-shadow:0 24px 60px rgba(0,0,0,.28)}h1{margin:0 0 6px;font-size:1.55rem}.sub{margin:0 0 18px;opacity:.72;line-height:1.55}label{display:block;font-weight:800;font-size:.76rem;letter-spacing:.06em;margin:15px 0 6px}input{width:100%;padding:13px 14px;border-radius:12px;border:1.5px solid __IBORDER__;background:__IBG__;color:__IINK__;font-size:1rem}input:focus{outline:3px solid __IFOCUS__;border-color:__ACCENT__}.row{display:flex;justify-content:space-between;align-items:center;margin-top:13px;font-size:.88rem}.row a{color:__ACCENT__;font-weight:800;text-decoration:none}.rem{display:flex!important;gap:8px;align-items:center;font-weight:600!important;letter-spacing:0!important;margin:0!important}.rem input{width:auto}button.main{width:100%;margin-top:18px;border:0;border-radius:999px;padding:14px;font-weight:900;cursor:pointer;background:__ACCENT__;color:__ABTN__}button.main:hover{filter:brightness(1.12)}.err{display:none;background:#fef2f2;color:#b91c1c;border:1px solid #fecaca;border-radius:11px;padding:10px 12px;margin-bottom:12px}.foot{text-align:center;margin-top:18px;font-size:.9rem;opacity:.85}.foot a{color:__ACCENT__;font-weight:800;text-decoration:none}"""

def login_page(heading, sub, t):
    bg, card, accent, ink, ibg, iborder, iink, ifocus, abtn = t
    css = LOGIN_CSS.replace('__BG__', bg).replace('__CARD__', card).replace('__ACCENT__', accent).replace('__INK__', ink).replace('__IBG__', ibg).replace('__IBORDER__', iborder).replace('__IINK__', iink).replace('__IFOCUS__', ifocus).replace('__ABTN__', abtn)
    body = f"""<form class="card" id="f" novalidate><h1>{heading}</h1><p class="sub">{sub}</p><div class="err" id="err"></div><label>EMAIL</label><input id="email" type="email" placeholder="you@example.com"><label>PASSWORD</label><input id="password" type="password" placeholder="••••••••"><div class="row"><label class="rem"><input type="checkbox" id="remember"> Remember me</label><a href="#">Forgot?</a></div><button class="main" type="submit" id="mainBtn">Sign in →</button><p class="foot">New here? <a href="#">Create account</a></p></form>"""
    js = """document.getElementById('f').addEventListener('submit',function(e){e.preventDefault();var err=document.getElementById('err');if(email.value.indexOf('@')<1){err.textContent='Please enter a valid email.';err.style.display='block';return;}if(password.value.length<8){err.textContent='Password must be at least 8 characters.';err.style.display='block';return;}err.style.display='none';mainBtn.textContent='Signed in ✓';});"""
    return page(body, css, js)

LIGHT_IN = ('#ffffff', '#cbd5e1', '#0f172a', '#dbeafe', '#ffffff')
login_themes = [
 ('login-coral','Coral Login','Crimson-to-rose page gradient with a clean white card.','🪸','linear-gradient(140deg,#7f1d1d,#be123c 55%,#fb7185)','#ffffff','#e11d48','#881337',*LIGHT_IN),
 ('login-mint','Mint Login','Emerald-to-mint gradient, soft green card, calm energy.','🌿','linear-gradient(150deg,#064e3b,#059669 60%,#34d399)','#ecfdf5','#059669','#022c22',*LIGHT_IN),
 ('login-sky','Sky Login','Bright sky-blue gradient over a white card.','☁️','linear-gradient(160deg,#0c4a6e,#0284c7 55%,#38bdf8)','#ffffff','#0284c7','#082f49',*LIGHT_IN),
 ('login-grape','Grape Login','Purple gradient page, crisp white card, violet accent.','🍇','linear-gradient(140deg,#4c1d95,#7c3aed 55%,#a78bfa)','#ffffff','#7c3aed','#2e1065',*LIGHT_IN),
 ('login-sand','Sand Login','Warm sand gradient with a cream card and amber accent.','🏖️','linear-gradient(135deg,#fef3c7,#fde68a 55%,#fcd34d)','#fffdf5','#d97706','#451a03',*LIGHT_IN),
 ('login-ice','Ice Login','Pale cyan wash, white card, glacier-blue accent.','🧊','linear-gradient(160deg,#ecfeff,#cffafe 55%,#a5f3fc)','#ffffff','#0891b2','#164e63',*LIGHT_IN),
 ('login-ember','Ember Login','Dark ember theme: charcoal card, orange glow accent.','🔥','radial-gradient(620px 400px at 50% 0%,#431407,transparent 65%),#160a05','#241610','#f97316','#ffedd5','#170d08','#57534e','#ffedd5','rgba(249,115,22,.25)','#1c1206'),
 ('login-slate','Slate Login','Slate gradient page, white card, near-black button.','🪨','linear-gradient(180deg,#0f172a,#334155)','#ffffff','#0f172a','#0f172a',*LIGHT_IN),
]
for tid, title, desc, icon, *t in login_themes:
    add(tid, title, 'Login & Auth', desc, icon, 'Beginner', ['login','theme',title.lower().split()[0]], login_page('Welcome back', 'Sign in to continue your journey.', tuple(t)), 'Palette swap only — same proven structure, new skin.', height=600)

HERO_CSS = """*{box-sizing:border-box}body{margin:0;min-height:100vh;display:grid;place-items:center;background:__BG__;color:__INK__;font-family:Inter,system-ui,sans-serif;text-align:center;padding:36px 20px}.hbadge{display:inline-block;border:1.5px solid __LINE__;border-radius:999px;padding:8px 16px;font-weight:800;font-size:.82rem;background:rgba(255,255,255,.25)}h1{font-size:clamp(2.2rem,6vw,4rem);line-height:1.12;margin:22px auto 14px;max-width:720px}p{max-width:560px;margin:0 auto 26px;line-height:1.65;opacity:.85;font-size:1.06rem}.hbtns{display:flex;gap:11px;justify-content:center;flex-wrap:wrap}.hcta{background:__ACCENT__;color:__ABTN__;text-decoration:none;border-radius:999px;padding:15px 27px;font-weight:900}.hghost{border:1.5px solid __LINE__;color:inherit;text-decoration:none;border-radius:999px;padding:14px 24px;font-weight:900}"""
hero_themes = [
 ('hero-theme-coral','Coral','linear-gradient(140deg,#7f1d1d,#be123c 55%,#fb7185)','#ffffff','#fda4af','#fecdd3','#ffffff','Bold moves, warm welcome','Crimson energy for launches that refuse to be quiet.'),
 ('hero-theme-mint','Mint','linear-gradient(150deg,#064e3b,#059669 60%,#34d399)','#ecfdf5','#6ee7b7','#a7f3d0','#022c22','Fresh by default','Calm greens for fintech, health and climate.'),
 ('hero-theme-sky','Sky','linear-gradient(160deg,#0c4a6e,#0284c7 55%,#38bdf8)','#ffffff','#7dd3fc','#bae6fd','#082f49','Head in the clouds, feet in prod','Open-air blues for SaaS that loves daylight.'),
 ('hero-theme-grape','Grape','linear-gradient(140deg,#4c1d95,#7c3aed 55%,#a78bfa)','#ffffff','#c4b5fd','#ddd6fe','#ffffff','Rich, ripe, ready','Purple depth for creative tools and AI products.'),
 ('hero-theme-sand','Sand','linear-gradient(135deg,#fef3c7,#fde68a 55%,#fcd34d)','#451a03','#d97706','#fcd34d','#ffffff','Warmth wins clicks','Golden-hour tones for food, travel and craft brands.'),
 ('hero-theme-ice','Ice','linear-gradient(160deg,#ecfeff,#cffafe 55%,#a5f3fc)','#164e63','#0891b2','#67e8f9','#ffffff','Cool, calm, collecting signups','Glacier pastels for healthtech and remote work.'),
 ('hero-theme-ember','Ember','linear-gradient(140deg,#431407,#9a3412 55%,#ea580c)','#ffedd5','#fdba74','#fed7aa','#1c1206','Spark the scroll-stop','Ember oranges for energy, food and bold startups.'),
 ('hero-theme-slate','Slate','linear-gradient(180deg,#020617,#0f172a 55%,#334155)','#f8fafc','#e2e8f0','#475569','#ffffff','Serious software, styled','Slate monochrome for dev tools and B2B.'),
]
for hid, name, bg, ink, accent, line, abtn, head, sub in hero_themes:
    css = HERO_CSS.replace('__BG__', bg).replace('__INK__', ink).replace('__ACCENT__', accent).replace('__LINE__', line).replace('__ABTN__', abtn)
    body = f'<main><span class="hbadge">✨ {name} theme</span><h1>{head}</h1><p>{sub} Copy this hero, swap the two gradient stops, ship.</p><div class="hbtns"><a class="hcta" href="#">Get started →</a><a class="hghost" href="#">See demo</a></div></main>'
    add(hid, 'Hero Theme: ' + name, 'Landing Sections', name + ' gradient hero — badge, headline, dual CTA.', '🎨', 'Beginner', ['hero', name.lower(), 'theme', 'gradient'], page(body, css, ''), 'Gradient stops are the whole theme — swap accent for your brand.', height=560)

prod_themes = [
 ('card-product-ocean','Ocean','👟','Velocity Runner','₹4,999','#2563eb','#38bdf8','#eff6ff'),
 ('card-product-rose','Rose','🎒','Everyday Backpack','₹1,499','#db2777','#f472b6','#fff1f2'),
 ('card-product-forest','Forest','💡','Aura Desk Lamp','₹1,299','#059669','#34d399','#ecfdf5'),
 ('card-product-mono','Mono','🔊','Echo Speaker Mini','₹3,999','#0f172a','#475569','#f1f5f9'),
 ('card-product-gold','Gold','⌚','Pulse Watch S','₹4,999','#d97706','#fbbf24','#fffbeb'),
 ('card-product-violet','Violet','⌨️','Mech Keyboard 75','₹2,199','#7c3aed','#a78bfa','#f5f3ff'),
]
for pid, name, emoji, prod, price, c1, c2, tint in prod_themes:
    inner = f'<div class="ptcard"><div class="ptimg" style="background:linear-gradient(140deg,{c1},{c2})">{emoji}<span class="ptbadge">NEW</span></div><div class="ptbody"><h3>{prod}</h3><p class="ptstars">★★★★★ <span>4.8</span></p><div class="ptrow"><b>{price}</b><button id="ptAdd">Add +</button></div></div></div><p id="ptMsg" style="font-weight:900"></p>'
    css = f'.ptcard{{width:min(300px,92vw);background:#fff;border:1px solid #e2e8f0;border-radius:22px;overflow:hidden;text-align:left;box-shadow:0 16px 40px rgba(15,23,42,.08)}}.ptimg{{height:180px;display:grid;place-items:center;font-size:4.2rem;position:relative}}.ptbadge{{position:absolute;top:12px;left:12px;background:#fff;color:{c1};border-radius:999px;padding:5px 11px;font-size:.72rem;font-weight:900}}.ptbody{{padding:17px}}.ptbody h3{{margin:0 0 5px}}.ptstars{{color:#f59e0b;font-weight:800;margin:0 0 12px}}.ptstars span{{color:#94a3b8}}.ptrow{{display:flex;justify-content:space-between;align-items:center}}.ptrow b{{font-size:1.2rem}}.ptrow button{{border:0;background:{c1};color:#fff;border-radius:999px;padding:11px 17px;font-weight:900;cursor:pointer}}'
    js = "var added=false;ptAdd.onclick=function(){if(added)return;added=true;ptAdd.textContent='Added ✓';ptMsg.textContent='✓ "+prod+" added (demo)';};"
    add(pid, 'Product Card Theme: ' + name, 'Commerce UI', name + ' themed product card — same anatomy, new palette.', emoji, 'Beginner', ['card','product',name.lower(),'theme'], comp('Product: ' + name, name + ' palette product card with working Add state.', inner, css, js, bg=tint), 'Accent hex drives badge and button — retheme in one swap.', height=520)

out = 'window.CODEKHAZANA_SNIPPETS = ' + json.dumps(items, ensure_ascii=False, indent=1) + ';\n'
with open(P, 'w', encoding='utf-8') as f:
    f.write(out)
ids = [s['id'] for s in items]
assert len(ids) == len(set(ids)), 'duplicate ids'
for s in items:
    assert s.get('files'), s['id']
print('total:', len(items))
from collections import Counter
print(Counter(s['category'] for s in items))
print('previews:', sum(1 for s in items if s.get('preview')))
