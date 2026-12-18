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

# ---------------- LOGIN THEMES (24, loop) ----------------
LOGIN_CSS = """*{box-sizing:border-box}body{margin:0;min-height:100vh;display:grid;place-items:center;background:__BG__;font-family:Inter,system-ui,sans-serif;padding:20px;color:__INK__}.card{width:min(420px,100%);background:#ffffff;border-radius:22px;padding:32px 28px;box-shadow:0 24px 60px rgba(0,0,0,.28)}h1{margin:0 0 6px;font-size:1.55rem}.sub{margin:0 0 18px;opacity:.72;line-height:1.55}label{display:block;font-weight:800;font-size:.76rem;letter-spacing:.06em;margin:15px 0 6px}input{width:100%;padding:13px 14px;border-radius:12px;border:1.5px solid #cbd5e1;background:#ffffff;color:#0f172a;font-size:1rem}input:focus{outline:3px solid __IFOCUS__;border-color:__ACCENT__}.row{display:flex;justify-content:space-between;align-items:center;margin-top:13px;font-size:.88rem}.row a{color:__ACCENT__;font-weight:800;text-decoration:none}.rem{display:flex!important;gap:8px;align-items:center;font-weight:600!important;letter-spacing:0!important;margin:0!important}.rem input{width:auto}button.main{width:100%;margin-top:18px;border:0;border-radius:999px;padding:14px;font-weight:900;cursor:pointer;background:__ACCENT__;color:#ffffff}button.main:hover{filter:brightness(1.12)}.err{display:none;background:#fef2f2;color:#b91c1c;border:1px solid #fecaca;border-radius:11px;padding:10px 12px;margin-bottom:12px}.foot{text-align:center;margin-top:18px;font-size:.9rem;opacity:.85}.foot a{color:__ACCENT__;font-weight:800;text-decoration:none}"""

login_palettes = [('azure','Azure',205,242),('cobalt','Cobalt',222,255),('indigo','Indigo',240,272),('ultraviolet','Ultraviolet',262,292),('orchid','Orchid',285,318),('magenta','Magenta',320,348),('crimson','Crimson',350,14),('flame','Flame',16,42),('tangerine','Tangerine',28,54),('amber','Amber',42,68),('olive','Olive',85,112),('emerald','Emerald',150,178),('minty','Minty',160,190),('teal','Teal',175,205),('lagoon','Lagoon',190,218),('sky','Sky',198,230),('glacier','Glacier',195,222),('periwinkle','Periwinkle',225,252),('lilac','Lilac',255,288),('plum','Plum',275,308),('fuchsia','Fuchsia',305,338),('scarlet','Scarlet',358,20),('rosewood','Rosewood',340,8),('slateblue','Slate Blue',235,262),('horizon','Horizon',210,248)]
login_icons = ['🎨','✨','💎','🌈']
for idx, (slug, name, h1, h2) in enumerate(login_palettes):
    accent = f"hsl({h1},78%,46%)"
    bg = f"linear-gradient(140deg,hsl({h1},68%,26%),hsl({h2},72%,42%))"
    ink = f"hsl({h1},65%,15%)"
    ifocus = f"hsl({h1},85%,90%)"
    css = LOGIN_CSS.replace('__BG__', bg).replace('__ACCENT__', accent).replace('__INK__', ink).replace('__IFOCUS__', ifocus)
    body = f"""<form class="card" id="f" novalidate><h1>Welcome back</h1><p class="sub">Sign in to continue your journey.</p><div class="err" id="err"></div><label>EMAIL</label><input id="email" type="email" placeholder="you@example.com"><label>PASSWORD</label><input id="password" type="password" placeholder="••••••••"><div class="row"><label class="rem"><input type="checkbox" id="remember"> Remember me</label><a href="#">Forgot?</a></div><button class="main" type="submit" id="mainBtn">Sign in →</button><p class="foot">New here? <a href="#">Create account</a></p></form>"""
    js = """document.getElementById('f').addEventListener('submit',function(e){e.preventDefault();var err=document.getElementById('err');if(email.value.indexOf('@')<1){err.textContent='Please enter a valid email.';err.style.display='block';return;}if(password.value.length<8){err.textContent='Password must be at least 8 characters.';err.style.display='block';return;}err.style.display='none';mainBtn.textContent='Signed in ✓';});"""
    add(f'login-{slug}', f'{name} Login', 'Login & Auth', f'{name} palette login — hsl({h1}) family, white card.', login_icons[idx % 4], 'Beginner', ['login','theme',slug], page(body, css, js), 'Palette swap only — same proven structure, new skin.', height=600)

# ---------------- HERO THEMES (24, loop) ----------------
HERO_CSS = """*{box-sizing:border-box}body{margin:0;min-height:100vh;display:grid;place-items:center;background:__BG__;color:__INK__;font-family:Inter,system-ui,sans-serif;text-align:center;padding:36px 20px}.hbadge{display:inline-block;border:1.5px solid __LINE__;border-radius:999px;padding:8px 16px;font-weight:800;font-size:.82rem;background:rgba(255,255,255,.22)}h1{font-size:clamp(2.2rem,6vw,4rem);line-height:1.12;margin:22px auto 14px;max-width:720px}p{max-width:560px;margin:0 auto 26px;line-height:1.65;opacity:.85;font-size:1.06rem}.hbtns{display:flex;gap:11px;justify-content:center;flex-wrap:wrap}.hcta{background:__ACCENT__;color:__ABTN__;text-decoration:none;border-radius:999px;padding:15px 27px;font-weight:900}.hghost{border:1.5px solid __LINE__;color:inherit;text-decoration:none;border-radius:999px;padding:14px 24px;font-weight:900}"""
hero_palettes = [('azure','Azure',205,242),('cobalt','Cobalt',222,255),('indigo','Indigo',240,272),('ultraviolet','Ultraviolet',262,292),('orchid','Orchid',285,318),('magenta','Magenta',320,348),('crimson','Crimson',350,14),('flame','Flame',16,42),('tangerine','Tangerine',28,54),('amber','Amber',42,68),('olive','Olive',85,112),('emerald','Emerald',150,178),('minty','Minty',160,190),('teal','Teal',175,205),('lagoon','Lagoon',190,218),('glacier','Glacier',195,222),('periwinkle','Periwinkle',225,252),('lilac','Lilac',255,288),('plum','Plum',275,308),('fuchsia','Fuchsia',305,338),('scarlet','Scarlet',358,20),('rosewood','Rosewood',340,8),('slateblue','Slate Blue',235,262),('verdant','Verdant',140,172)]
hero_heads = ['Bold moves in {}','Meet {} energy','{} by default','The {} standard']
for idx, (slug, name, h1, h2) in enumerate(hero_palettes):
    if idx % 2 == 0:
        bg = f"linear-gradient(135deg,hsl({h1},66%,24%),hsl({h2},72%,40%))"
        ink = '#ffffff'; accent = f"hsl({h2},85%,68%)"; line = 'rgba(255,255,255,.45)'; abtn = '#17102b'
    else:
        bg = f"linear-gradient(135deg,hsl({h1},90%,94%),hsl({h2},92%,87%))"
        ink = f"hsl({h1},68%,18%)"; accent = f"hsl({h1},75%,45%)"; line = f"hsl({h1},70%,72%)"; abtn = '#ffffff'
    css = HERO_CSS.replace('__BG__', bg).replace('__INK__', ink).replace('__ACCENT__', accent).replace('__LINE__', line).replace('__ABTN__', abtn)
    head = hero_heads[idx % 4].format(name)
    body = f'<main><span class="hbadge">✨ {name} theme</span><h1>{head}</h1><p>The {name} palette — deep, usable, and ready to copy. Swap the stops for your brand.</p><div class="hbtns"><a class="hcta" href="#">Get started →</a><a class="hghost" href="#">See demo</a></div></main>'
    add(f'hero-theme-{slug}', f'Hero Theme: {name}', 'Landing Sections', f'{name} hero palette ({"dark" if idx%2==0 else "light"} variant).', '🎨', 'Beginner', ['hero', slug, 'theme'], page(body, css, ''), 'Gradient stops are the whole theme — swap accent for your brand.', height=560)

# ---------------- BUTTON THEMES (24, loop) ----------------
btn_hues = [(205,'azure','Azure'),(340,'rose','Rose'),(150,'emerald','Emerald'),(28,'tangerine','Tangerine'),(262,'violet','Violet'),(190,'lagoon','Lagoon')]
btn_styles = ['flat','gradient','outline','soft']
for h, hslug, hname in btn_hues:
    acc = f"hsl({h},78%,47%)"
    acc2 = f"hsl({(h+45)%360},82%,56%)"
    tint = f"hsl({h},90%,96%)"
    for style in btn_styles:
        if style == 'flat':
            css = f".tb{{border:0;border-radius:12px;padding:15px 28px;font-weight:900;color:#fff;background:{acc};cursor:pointer;transition:.18s}}.tb:hover{{filter:brightness(1.12);transform:translateY(-2px)}}"
            desc = f'{hname} flat solid button — one color, perfect contrast.'
        elif style == 'gradient':
            css = f".tb{{border:0;border-radius:999px;padding:15px 28px;font-weight:900;color:#fff;background:linear-gradient(120deg,{acc},{acc2});cursor:pointer;box-shadow:0 12px 28px {acc}55;transition:.18s}}.tb:hover{{transform:translateY(-2px) scale(1.02)}}"
            desc = f'{hname} gradient button — sibling stops 45° apart.'
        elif style == 'outline':
            css = f".tb{{border:2.5px solid {acc};border-radius:10px;padding:14px 28px;font-weight:900;color:{acc};background:transparent;cursor:pointer;transition:.18s}}.tb:hover{{background:{acc};color:#fff}}"
            desc = f'{hname} outline button — fills on hover.'
        else:
            css = f".tb{{border:0;border-radius:999px;padding:15px 28px;font-weight:900;color:hsl({h},70%,32%);background:hsl({h},85%,91%);cursor:pointer;transition:.18s}}.tb:hover{{background:hsl({h},85%,85%);transform:translateY(-2px)}}"
            desc = f'{hname} soft pastel button — gentle surfaces.'
        add(f'btn-var-{hslug}-{style}', f'Button: {hname} {style.capitalize()}', 'UI Components', desc, '🔘', 'Beginner', ['button', style, hslug], comp(f'Button: {hname} {style.capitalize()}', desc, '<button class="tb">Click me</button>', css, bg=tint, ink=f"hsl({h},65%,22%)"), 'Hover transition is the personality — keep the base color honest.', height=400)

# ---------------- PRODUCT CARD THEMES (24, loop) ----------------
products = [('runner','👟','Velocity Runner','₹4,999'),('backpack','🎒','Everyday Backpack','₹1,499'),('lamp','💡','Aura Desk Lamp','₹1,299'),('speaker','🔊','Echo Speaker','₹3,999'),('watch','⌚','Pulse Watch','₹4,999'),('keyboard','⌨️','Mech Keyboard','₹2,199')]
prod_hues = [(205,'azure','Azure'),(340,'rose','Rose'),(150,'emerald','Emerald'),(262,'violet','Violet')]
for pslug, emoji, pname, price in products:
    for h, hslug, hname in prod_hues:
        c1 = f"hsl({h},75%,47%)"; c2 = f"hsl({(h+35)%360},80%,60%)"; tint = f"hsl({h},90%,96%)"
        inner = f'<div class="ptcard"><div class="ptimg" style="background:linear-gradient(140deg,{c1},{c2})">{emoji}<span class="ptbadge">NEW</span></div><div class="ptbody"><h3>{pname}</h3><p class="ptstars">★★★★★ <span>4.8</span></p><div class="ptrow"><b>{price}</b><button id="ptAdd">Add +</button></div></div></div><p id="ptMsg" style="font-weight:900"></p>'
        css = f'.ptcard{{width:min(300px,92vw);background:#fff;border:1px solid #e2e8f0;border-radius:22px;overflow:hidden;text-align:left;box-shadow:0 16px 40px rgba(15,23,42,.08)}}.ptimg{{height:180px;display:grid;place-items:center;font-size:4.2rem;position:relative}}.ptbadge{{position:absolute;top:12px;left:12px;background:#fff;color:{c1};border-radius:999px;padding:5px 11px;font-size:.72rem;font-weight:900}}.ptbody{{padding:17px}}.ptbody h3{{margin:0 0 5px}}.ptstars{{color:#f59e0b;font-weight:800;margin:0 0 12px}}.ptstars span{{color:#94a3b8}}.ptrow{{display:flex;justify-content:space-between;align-items:center}}.ptrow b{{font-size:1.2rem}}.ptrow button{{border:0;background:{c1};color:#fff;border-radius:999px;padding:11px 17px;font-weight:900;cursor:pointer}}'
        js = "var added=false;ptAdd.onclick=function(){if(added)return;added=true;ptAdd.textContent='Added ✓';ptMsg.textContent='✓ Added (demo)';};"
        add(f'card-product-var-{pslug}-{hslug}', f'Product Card: {pname.split()[0]} {hname}', 'Commerce UI', f'{pname} in the {hname} palette — same anatomy, new skin.', emoji, 'Beginner', ['card','product',hslug], comp(f'Product: {hname}', f'{pname} wearing the {hname} palette.', inner, css, js, bg=tint), 'Accent drives badge and button — retheme by swapping the hue.', height=520)

# ---------------- INPUT THEMES (16, loop) ----------------
input_hues = [(205,'azure','Azure'),(340,'rose','Rose'),(150,'emerald','Emerald'),(262,'violet','Violet')]
def input_style(style, h):
    acc = f"hsl({h},75%,46%)"; soft = f"hsl({h},90%,92%)"
    if style == 'pill':
        return f"border-radius:999px;padding:14px 20px;border:1.5px solid #cbd5e1;background:#fff", f".ti:focus{{outline:3px solid {soft};border-color:{acc}}}"
    if style == 'sharp':
        return f"border-radius:4px;padding:14px 15px;border:2px solid hsl({h},65%,30%);background:#fff", f".ti:focus{{outline:none;box-shadow:5px 5px 0 {acc}}}"
    if style == 'soft':
        return f"border-radius:16px;padding:15px 17px;border:1.5px solid #eef2f7;background:#fff;box-shadow:0 10px 26px rgba(15,23,42,.07)", f".ti:focus{{outline:none;border-color:{acc};box-shadow:0 14px 34px {soft}}}"
    return f"border:0;border-bottom:3px solid #e2e8f0;padding:12px 4px;background:transparent", f".ti:focus{{outline:none;border-bottom-color:{acc}}}"

for style in ['pill','sharp','soft','underline']:
    for h, hslug, hname in input_hues:
        fields, focuscss = input_style(style, h)
        tint = f"hsl({h},90%,97%)"
        inner = f'<div style="display:grid;gap:8px;width:min(380px,92vw);text-align:left"><label style="font-weight:900;font-size:.8rem;letter-spacing:.05em">EMAIL</label><input class="ti" style="{fields}" placeholder="you@example.com"></div>'
        css = f".ti{{width:min(380px,92vw);font-size:1rem;transition:.18s}}" + focuscss
        add(f'input-var-{style}-{hslug}', f'Input: {style.capitalize()} {hname}', 'Forms & Inputs', f'{style.capitalize()} field in the {hname} palette.', '⌨️', 'Beginner', ['input', style, hslug], comp(f'Input: {style} {hname}', f'{style.capitalize()} field, {hname} focus ring.', inner, css, bg=tint, ink=f"hsl({h},65%,20%)"), 'Border-radius and focus color carry the theme.', height=420)

# ---------------- PRICING SECTION THEMES (12, loop) ----------------
pricing_hues = [(205,'azure','Azure'),(262,'violet','Violet'),(340,'rose','Rose'),(150,'emerald','Emerald'),(28,'tangerine','Tangerine'),(190,'lagoon','Lagoon'),(45,'amber','Amber'),(320,'magenta','Magenta'),(175,'teal','Teal'),(230,'indigo','Indigo'),(358,'crimson','Crimson'),(285,'orchid','Orchid')]
PRICE_CSS = """body{margin:0;font-family:Inter,system-ui,sans-serif;background:#fbfbff;color:#17102b;text-align:center;padding:44px 20px}.pp-kick{color:__A__;font-weight:900;letter-spacing:.18em;font-size:.76rem}h1{margin:10px 0 30px;font-size:clamp(1.9rem,5vw,3rem)}.pp-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(215px,1fr));gap:15px;max-width:900px;margin:auto}.pp-card{background:#fff;border:1.5px solid #e9e6f5;border-radius:22px;padding:26px;text-align:left}.pp-card.hot{border:2.5px solid __A__;transform:scale(1.03)}.pp-price{display:block;font-size:2rem;font-weight:900;margin:10px 0}.pp-card ul{list-style:none;padding:0;color:#64748b;line-height:2}.pp-card li:before{content:"✓ ";color:__A__;font-weight:900}.pp-btn{display:block;text-align:center;text-decoration:none;border-radius:999px;padding:13px;font-weight:900;background:#fff;border:2px solid __A__;color:__A__}.pp-card.hot .pp-btn{background:__A__;color:#fff}"""
for h, slug, name in pricing_hues:
    acc = f"hsl({h},78%,47%)"
    css = PRICE_CSS.replace('__A__', acc)
    body = '<main><p class="pp-kick">PRICING</p><h1>Simple plans that scale</h1><div class="pp-grid" id="ppGrid"></div></main>'
    js = "var plans=[['Starter',0,'For side projects'],['Pro',499,'For growing teams'],['Team',1499,'For companies']];ppGrid.innerHTML=plans.map(function(p,i){return '<div class=\"pp-card'+(i===1?' hot':'')+'\"><b>'+p[0]+'</b><span class=\"pp-price\">₹'+p[2].split(' ')[0]+'</span><p style=\"color:#64748b\">'+p[1]+'</p><ul><li>Unlimited snippets</li><li>Live previews</li><li>ZIP download</li></ul><a class=\"pp-btn\" href=\"#\">Choose '+p[0]+'</a></div>'}).join('');"
    # fix price rendering: plans tuples above are (name, price, desc) — rebuild cleanly
    js = "var plans=[['Starter',0,'For side projects'],['Pro',499,'For growing teams'],['Team',1499,'For companies']];ppGrid.innerHTML=plans.map(function(p,i){return '<div class=\"pp-card'+(i===1?' hot':'')+'\"><b>'+p[0]+'</b><span class=\"pp-price\">₹'+p[1]+'<small style=\"font-size:.85rem;color:#94a3b8\">/mo</small></span><p style=\"color:#64748b\">'+p[2]+'</p><ul><li>Unlimited snippets</li><li>Live previews</li><li>ZIP download</li></ul><a class=\"pp-btn\" href=\"#\">Choose '+p[0]+'</a></div>'}).join('');"
    add(f'pricing-theme-{slug}', f'Pricing Section: {name}', 'Landing Sections', f'Three-tier pricing in the {name} palette with highlighted middle plan.', '💸', 'Beginner', ['pricing','theme',slug], page(body, css, js), 'Middle tier scales up and fills — the conversion standard.', height=560)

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
