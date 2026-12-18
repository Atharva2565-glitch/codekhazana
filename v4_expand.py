import json, sys
sys.stdout.reconfigure(encoding='utf-8')
P = r'C:\Users\Atharva Suryawanshi\AppData\Local\Temp\opencode\repos\codekhazana\snippets.js'
text = open(P, encoding='utf-8').read()
items = json.loads(text[text.index('['):text.rindex('];')+1])
seen = {s['id'] for s in items}

def page(body, css, js):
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

def login_page(title, heading, sub, body_bg, card_bg, accent, input_style, buttons_html, foot_html, extra_css='', extra_js=''):
    body = f"""<form class="card" id="f" novalidate><h1>{heading}</h1><p class="sub">{sub}</p><div class="err" id="err"></div><label>EMAIL</label><input id="email" type="email" placeholder="you@example.com" autocomplete="email"><label>PASSWORD</label><input id="password" type="password" placeholder="••••••••" autocomplete="current-password">{buttons_html}<div class="row"><label class="rem"><input type="checkbox" id="remember"> Remember me</label><a href="#">Forgot?</a></div><button class="main" type="submit" id="mainBtn">Sign in →</button><div class="foot">{foot_html}</div></form>"""
    css = f"""*{{box-sizing:border-box}}body{{margin:0;min-height:100vh;display:grid;place-items:center;background:{body_bg};font-family:Inter,system-ui,sans-serif;padding:20px;color:#f8fafc}}.card{{width:min(420px,100%);background:{card_bg};border-radius:22px;padding:32px 28px;box-shadow:0 24px 60px rgba(0,0,0,.35)}}h1{{margin:0 0 6px;font-size:1.55rem}}p.sub{{margin:0 0 18px;opacity:.75;line-height:1.55}}label{{display:block;font-weight:800;font-size:.78rem;letter-spacing:.06em;margin:15px 0 6px}}{input_style}.row{{display:flex;justify-content:space-between;align-items:center;margin-top:13px;font-size:.88rem}}.row a{{color:{accent};font-weight:800;text-decoration:none}}.rem{{display:flex!important;gap:8px;align-items:center;font-weight:600!important;letter-spacing:0!important;margin:0!important}}button.main{{width:100%;margin-top:18px;border:0;border-radius:999px;padding:14px;font-weight:900;cursor:pointer;background:{accent};color:#fff}}button.main:hover{{filter:brightness(1.12)}}.err{{display:none;background:#7f1d1d;color:#fecaca;border-radius:11px;padding:10px 12px;margin-bottom:12px}}.foot{{text-align:center;margin-top:18px;font-size:.9rem;opacity:.8}}.foot a{{color:{accent};font-weight:800;text-decoration:none}}{extra_css}"""
    js = """document.getElementById('f').addEventListener('submit',function(e){e.preventDefault();var err=document.getElementById('err');var em=document.getElementById('email').value.trim(),pw=document.getElementById('password').value;if(!/^[^\\s@]+@[^\\s@]+\\.[^\\s@]+$/.test(em)){err.textContent='Please enter a valid email.';err.style.display='block';return;}if(pw.length<8){err.textContent='Password must be at least 8 characters.';err.style.display='block';return;}err.style.display='none';document.getElementById('mainBtn').textContent='Signed in ✓';});""" + extra_js
    return page(body, css, js)

PLAIN = "input{width:100%;padding:13px 14px;border-radius:12px;border:1.5px solid #475569;background:#0f172a;color:#fff;font-size:1rem}input:focus{outline:3px solid rgba(255,255,255,.18);border-color:#f59e0b}"
LIGHTIN = "input{width:100%;padding:13px 14px;border-radius:12px;border:1.5px solid #cbd5e1;background:#fff;color:#0f172a;font-size:1rem}input:focus{outline:3px solid #dbeafe;border-color:#2563eb}"
NEONIN = "input{width:100%;padding:13px 14px;border-radius:12px;border:1.5px solid #7c3aed;background:#0b0812;color:#e9d5ff;font-size:1rem;box-shadow:inset 0 0 18px rgba(124,58,237,.15)}input:focus{outline:none;border-color:#ec4899;box-shadow:0 0 0 4px rgba(236,72,153,.18)}"

# L1 Neon dark
add('login-neon','Neon Cyber Login','Login & Auth','Black cyberpunk card, pink/violet glow borders and neon focus rings.','🌃','Beginner',['login','neon','dark','cyberpunk'],
login_page('Neon Login','Welcome back neon','Sign in to the future.','radial-gradient(600px 400px at 20% 0%,#701a75,transparent 60%),radial-gradient(500px 350px at 90% 100%,#164e63,transparent 60%),#050510','#0d0a1a','#d946ef',NEONIN,'','New here? <a href="#">Create account</a>'),
'Pure CSS glow — swap the two accent colors in body/card styles for your brand.',featured=True,height=600)

# L2 Gradient mesh
add('login-gradient-mesh','Gradient Mesh Login','Login & Auth','Dreamy multi-color mesh background with a frosted white card.','🌈','Beginner',['login','gradient','mesh','modern'],
login_page('Mesh Login','Hello again','Your workspace missed you.','radial-gradient(500px 320px at 15% 15%,#f9a8d4,transparent 60%),radial-gradient(520px 360px at 85% 10%,#93c5fd,transparent 60%),radial-gradient(460px 420px at 50% 100%,#fde68a,transparent 60%),#fdf4ff','rgba(255,255,255,.9)','#db2777',LIGHTIN,'','New here? <a href="#">Create account</a>','h1{color:#831843}.sub{color:#9d174d}.foot{color:#9d174d}.rem{color:#831843}label{color:#831843}.row a{color:#db2777}'),
'Mesh = three radial-gradients. Change the three color stops to re-theme instantly.',featured=True,height=600)

# L3 Split image/brand panel (CSS art panel)
split_css = """*{box-sizing:border-box}body{margin:0;min-height:100vh;display:grid;place-items:center;background:#eef2ff;font-family:Inter,system-ui;padding:20px;color:#0f172a}main{display:grid;grid-template-columns:1fr 1fr;width:min(920px,100%);background:white;border-radius:26px;overflow:hidden;box-shadow:0 28px 70px rgba(37,99,235,.18)}@media(max-width:760px){main{grid-template-columns:1fr}.brand{display:none}}.brand{background:linear-gradient(150deg,#f59e0b,#ec4899 55%,#8b5cf6);color:white;padding:44px;display:flex;flex-direction:column;justify-content:center}.brand .art{font-size:4.5rem;margin-bottom:18px}.brand h1{font-size:2.2rem;line-height:1.15;margin:0 0 12px}.brand p{line-height:1.65;color:#ffe4e6}.form{padding:40px 36px}label{display:block;font-weight:800;font-size:.78rem;letter-spacing:.06em;margin:15px 0 6px}input{width:100%;padding:13px;border:1.5px solid #cbd5e1;border-radius:12px;font-size:1rem}input:focus{outline:3px solid #dbeafe;border-color:#2563eb}button.main{width:100%;margin-top:20px;border:0;border-radius:999px;padding:15px;background:#2563eb;color:white;font-weight:900;cursor:pointer}.err{display:none;background:#fef2f2;color:#b91c1c;border:1px solid #fecaca;border-radius:11px;padding:10px 12px;margin-bottom:12px}.foot{text-align:center;color:#64748b;margin-top:18px}.foot a{color:#2563eb;font-weight:800;text-decoration:none}"""
split_body = """<main><section class="brand"><div class="art">🎨</div><h1>Design.<br>Develop.<br>Deploy.</h1><p>One account for your whole creative workflow — projects, reviews and publishing in one place.</p></section><form class="form" id="f" novalidate><h1 style="margin:0 0 6px">Welcome back</h1><p style="color:#64748b;margin:0 0 18px">Sign in to continue.</p><div class="err" id="err"></div><label>EMAIL</label><input id="email" type="email" placeholder="you@example.com"><label>PASSWORD</label><input id="password" type="password" placeholder="••••••••"><button class="main" type="submit" id="mainBtn">Sign in →</button><p class="foot">New here? <a href="#">Create account</a></p></form></main>"""
split_js = """document.getElementById('f').addEventListener('submit',function(e){e.preventDefault();var err=document.getElementById('err');if(!/^[^\\s@]+@[^\\s@]+\\.[^\\s@]+$/.test(email.value.trim())){err.textContent='Please enter a valid email.';err.style.display='block';return;}if(password.value.length<8){err.textContent='Password needs 8+ characters.';err.style.display='block';return;}err.style.display='none';mainBtn.textContent='Signed in ✓';});"""
add('login-split-panel','Split Brand Panel Login','Login & Auth','Full-height gradient brand panel beside the form — collapses cleanly on mobile.','🪟','Beginner',['login','split','brand','responsive'],
page(split_body, split_css, split_js),
'Replace the emoji art block with your product screenshot or illustration.',featured=True,height=620)

# L4 3D tilt card login
add('login-3d-tilt','3D Tilt Login Card','Login & Auth','Card tilts in 3D toward the cursor with layered depth and shine.','🃏','Intermediate',['login','3d','tilt','animation'],
login_page('3D Tilt Login','Tilt to login','Move your mouse — the card follows.','radial-gradient(650px 420px at 50% 0%,#312e81,transparent 65%),#0b0812','linear-gradient(160deg,#1e1b3a,#14102a)','#8b5cf6',PLAIN,'','New here? <a href="#">Create account</a>',
'.card{transform-style:preserve-3d;transition:transform .18s ease-out;position:relative;overflow:hidden}.card:before{content:"";position:absolute;inset:0;background:radial-gradient(420px circle at var(--mx,50%) var(--my,50%),rgba(255,255,255,.14),transparent 45%);pointer-events:none}.card h1,.card .sub,.card label,.card input{transform:translateZ(28px)}',
"""var card=document.querySelector('.card');
card.addEventListener('pointermove',function(e){var r=card.getBoundingClientRect(),px=(e.clientX-r.left)/r.width,py=(e.clientY-r.top)/r.height;card.style.transform='perspective(900px) rotateY('+((px-.5)*14)+'deg) rotateX('+((.5-py)*14)+'deg)';card.style.setProperty('--mx',(px*100)+'%');card.style.setProperty('--my',(py*100)+'%');});
card.addEventListener('pointerleave',function(){card.style.transform='perspective(900px) rotateY(0) rotateX(0)';});"""),
'Tilt ±7deg with translateZ layers. Disable tilt on touch via (hover:none) media query.',featured=True,height=640)

# L5 Centered minimal top-bar style
add('login-topbar','Top-Bar Minimal Login','Login & Auth','Floating card with a top brand bar — great for SaaS dashboards and admin tools.','▭','Beginner',['login','minimal','saas','clean'],
login_page('TopBar Login','Account sign in','Use your work email to continue.','linear-gradient(180deg,#e0f2fe,#f8fafc)','#ffffff','#0284c7',LIGHTIN,'','New here? <a href="#">Create account</a>',
'h1{color:#0f172a}.sub{color:#64748b}label{color:#334155}.rem{color:#334155}.foot{color:#64748b}.card{border-top:6px solid #0284c7;color:#0f172a}'),
'The colored top border is the whole trick — change it to match your brand.',height=600)

# L6 OTP-first mobile login
otp_first_js = """
var boxes=[];
for(var i=0;i<4;i++){var inp=document.createElement('input');inp.maxLength=1;inp.inputMode='numeric';inp.setAttribute('aria-label','Digit '+(i+1));
 inp.oninput=function(){this.value=this.value.replace(/[^0-9]/g,'');var idx=boxes.indexOf(this);if(this.value&&idx<3)boxes[idx+1].focus();};
 inp.onkeydown=function(e){var idx=boxes.indexOf(this);if(e.key==='Backspace'&&!this.value&&idx>0)boxes[idx-1].focus();};
 otpRow.appendChild(inp);boxes.push(inp);}
document.getElementById('sendBtn').onclick=function(){if(!/^\\+?[0-9 ]{10,15}$/.test(phone.value.trim())){err.textContent='Enter a valid mobile number.';err.style.display='block';return;}err.style.display='none';sendBtn.textContent='OTP sent ✓ (demo code 1234)';boxes[0].focus();};
document.getElementById('verifyBtn').onclick=function(){var code=boxes.map(function(b){return b.value}).join('');err.style.display='block';err.style.background=code==='1234'?'#dcfce7':'#fee2e2';err.style.color=code==='1234'?'#166534':'#991b1b';err.textContent=code==='1234'?'✓ Verified — welcome!':'✕ Wrong code. Demo code is 1234.';};
"""
otp_first_body = """<form class="card" id="f" novalidate><div class="phone">📱</div><h1>Login with OTP</h1><p class="sub">No password needed. We’ll text a 4-digit code (demo: 1234).</p><div class="err" id="err"></div><label>MOBILE NUMBER</label><input id="phone" placeholder="+91 98765 43210"><div class="otp" id="otpRow"></div><button type="button" class="main" id="sendBtn">Send OTP</button><button type="button" class="ghost" id="verifyBtn">Verify & sign in</button><p class="foot">By continuing you agree to our Terms.</p></form>"""
otp_first_css = """*{box-sizing:border-box}body{margin:0;min-height:100vh;display:grid;place-items:center;background:linear-gradient(150deg,#ecfeff,#f0fdf4);font-family:Inter,system-ui;padding:20px;color:#164e63;text-align:center}.card{width:min(440px,100%);background:white;border:1px solid #a5f3fc;border-radius:26px;padding:34px;box-shadow:0 24px 60px rgba(8,145,178,.16)}.phone{font-size:3rem}h1{margin:10px 0 6px}.sub{color:#64748b;line-height:1.6;margin:0 0 18px}label{display:block;text-align:left;font-weight:800;font-size:.78rem;letter-spacing:.06em;margin:14px 0 6px}input{width:100%;padding:13px;border:1.5px solid #a5f3fc;border-radius:12px;font-size:1rem;text-align:center}.otp{display:flex;gap:9px;justify-content:center;margin:16px 0}.otp input{width:56px;height:62px;font-size:1.4rem;font-weight:900;text-align:center;padding:0}.err{display:none;border-radius:11px;padding:10px 12px;margin-bottom:12px;font-weight:800}button.main{width:100%;border:0;border-radius:999px;padding:15px;background:#0891b2;color:white;font-weight:900;cursor:pointer}button.ghost{width:100%;margin-top:10px;border:1.5px solid #a5f3fc;background:white;color:#155e75;border-radius:999px;padding:14px;font-weight:900;cursor:pointer}.foot{color:#94a3b8;font-size:.85rem;margin-top:16px}"""
add('login-mobile-otp','Mobile OTP Login','Login & Auth','Phone-number first login with OTP boxes — the pattern Indian apps use daily.','📱','Beginner',['login','mobile','otp','phone'],
page(otp_first_body, otp_first_css, otp_first_js),
'Demo code is 1234. Replace send/verify with your SMS provider (Twilio/MSG91) calls.',featured=True,height=640)

# L7 Animated gradient border
add('login-gradient-border','Animated Gradient Border Login','Login & Auth','Conic-gradient border that rotates around the card — pure CSS motion.','🌈','Intermediate',['login','gradient','border','animation'],
login_page('Gradient Border','Glow sign in','A living border around your card.','radial-gradient(600px 380px at 50% 0%,#3b0764,transparent 65%),#0a0614','#120b22','#a855f7',NEONIN,'','New here? <a href="#">Create account</a>',
'.card{position:relative;border:2px solid transparent;background:linear-gradient(#120b22,#120b22) padding-box,conic-gradient(from var(--a),#f59e0b,#ec4899,#8b5cf6,#06b6d4,#f59e0b) border-box;animation:spin-border 5s linear infinite}@property --a{syntax:"<angle>";initial-value:0deg;inherits:false}@keyframes spin-border{to{--a:360deg}}'),
'Uses CSS @property for the rotating angle. Older browsers keep a static gradient border.',featured=True,height=620)

# L8 Neumorphic soft login
add('login-neumorphic','Neumorphic Soft Login','Login & Auth','Soft extruded light UI — pressed-in inputs and raised buttons, no hard shadows.','☁️','Beginner',['login','neumorphism','soft','light'],
login_page('Soft Login','Soft sign in','Gentle, tactile, calm.','linear-gradient(145deg,#e6e9f5,#dfe4f3)','#e6e9f5','#6366f1',
"input{width:100%;padding:14px 16px;border:0;border-radius:16px;background:#e6e9f5;color:#334155;font-size:1rem;box-shadow:inset 5px 5px 10px #c8cede,inset -5px -5px 10px #ffffff}input:focus{outline:2px solid #a5b4fc}",
'','New here? <a href="#">Create account</a>',
'.card{box-shadow:10px 10px 24px #c3cadf,-10px -10px 24px #ffffff;color:#334155}h1{color:#1e293b}.sub{color:#64748b}label{color:#475569}.rem{color:#475569}.foot{color:#64748b}button.main{box-shadow:6px 6px 14px #c3cadf,-6px -6px 14px #ffffff}'),
'Neumorphism needs a solid background matching the card fill — keep both the same hex.',height=640)

# L9 Retro / terminal login
add('login-terminal','Terminal / Hacker Login','Login & Auth','Monospace terminal aesthetic with green-on-black prompt styling.','💻','Beginner',['login','terminal','retro','mono'],
login_page('Terminal Login','root@codekhazana:~$ ./login','Authenticate to continue_','linear-gradient(180deg,#052e16,#02120a)','#04150c','#22c55e',
"input{width:100%;padding:13px 14px;border:1px solid #166534;border-radius:6px;background:#02120a;color:#4ade80;font-family:Consolas,monospace;font-size:1rem}input:focus{outline:none;border-color:#4ade80;box-shadow:0 0 0 3px rgba(34,197,94,.18)}",
'','New? <a href="#">./register --now</a>',
".card{border-radius:8px;border:1px solid #166534;box-shadow:0 0 0 1px #14532d,0 24px 60px rgba(0,0,0,.6);font-family:Consolas,monospace}h1{color:#4ade80;font-size:1.25rem}.sub,.foot{color:#86efac}label{color:#86efac}.rem{color:#86efac}button.main{background:#16a34a;border-radius:6px;font-family:Consolas,monospace}"),
'Monospace everywhere + single green accent. Great for dev-tools branding.',height=600)

# L10 Card flip login/register
flip_body = """<div class="scene"><div class="flip" id="flip"><form class="face front" id="loginF" novalidate><h1>Welcome back</h1><p class="sub">Sign in to continue.</p><div class="err" id="errL"></div><label>EMAIL</label><input id="email" type="email" placeholder="you@example.com"><label>PASSWORD</label><input id="password" type="password" placeholder="••••••••"><button class="main">Sign in →</button><p class="foot">No account? <a href="#" id="toReg">Create one</a></p></form><form class="face back" id="regF" novalidate><h1>Create account</h1><p class="sub">Free forever.</p><div class="err" id="errR"></div><label>NAME</label><input id="rname" placeholder="Your name"><label>EMAIL</label><input id="remail" type="email" placeholder="you@example.com"><label>PASSWORD</label><input id="rpassword" type="password" placeholder="8+ characters"><button class="main">Create account</button><p class="foot">Have an account? <a href="#" id="toLog">Sign in</a></p></form></div></div>"""
flip_css = """*{box-sizing:border-box}body{margin:0;min-height:100vh;display:grid;place-items:center;background:radial-gradient(620px 400px at 50% 0%,#312e81,transparent 65%),#0b0812;font-family:Inter,system-ui;padding:22px;color:#f3efff}.scene{perspective:1200px;width:min(430px,100%)}.flip{position:relative;transform-style:preserve-3d;transition:transform .65s cubic-bezier(.2,.8,.2,1)}.flip.flipped{transform:rotateY(180deg)}.face{backface-visibility:hidden;-webkit-backface-visibility:hidden;background:#151022;border:1px solid #2c2145;border-radius:24px;padding:32px 28px;box-shadow:0 26px 70px rgba(0,0,0,.5)}.face.back{position:absolute;inset:0;transform:rotateY(180deg)}.face h1{margin:0 0 6px;font-size:1.5rem}.sub{color:#a79fc0;margin:0 0 16px}label{display:block;font-weight:800;font-size:.76rem;letter-spacing:.06em;margin:14px 0 6px;color:#c4b5fd}input{width:100%;padding:13px;border:1.5px solid #2c2145;border-radius:12px;background:#0a0714;color:#fff;font-size:1rem}input:focus{outline:3px solid rgba(245,185,66,.25);border-color:#f5b942}button.main{width:100%;margin-top:18px;border:0;border-radius:999px;padding:14px;background:linear-gradient(120deg,#f5b942,#ff8a3d);color:#1a1206;font-weight:900;cursor:pointer}.err{display:none;background:#7f1d1d;color:#fecaca;border-radius:11px;padding:10px 12px;margin-bottom:12px}.foot{text-align:center;color:#a79fc0;margin-top:16px}.foot a{color:#f5b942;font-weight:800;text-decoration:none}"""
flip_js = """function bind(form,errId,fields,okMsg){
 document.getElementById(form).addEventListener('submit',function(e){e.preventDefault();var err=document.getElementById(errId);
  for(var i=0;i<fields.length;i++){var f=fields[i];var v=document.getElementById(f[0]).value.trim();
   if(f[1]==='email'&&!/^[^\\s@]+@[^\\s@]+\\.[^\\s@]+$/.test(v)){err.textContent='Enter a valid email.';err.style.display='block';return;}
   if(f[1]==='pw'&&v.length<8){err.textContent='Password needs 8+ characters.';err.style.display='block';return;}
   if(f[1]==='text'&&v.length<2){err.textContent='Please enter your name.';err.style.display='block';return;}}
  err.style.display='none';this.querySelector('button.main').textContent=okMsg;});
}
bind('loginF','errL',[['email','email'],['password','pw']],'Signed in ✓');
bind('regF','errR',[['rname','text'],['remail','email'],['rpassword','pw']],'Account created ✓');
document.getElementById('toReg').onclick=function(e){e.preventDefault();flip.classList.add('flipped')};
document.getElementById('toLog').onclick=function(e){e.preventDefault();flip.classList.remove('flipped')};"""
add('login-flip-card','Flip Login/Register Card','Login & Auth','One card that flips between login and register with a 3D turn.','🔄','Intermediate',['login','register','flip','3d'],
page(flip_body, flip_css, flip_js),
'Click “Create one” to flip. Back face is absolutely positioned — give .scene a fixed height via content.',featured=True,height=660)

# ---------- LOADING ANIMATIONS (batch) ----------
def loader_page(title, subtitle, inner, css, js=''):
    return page(f'<main><h1>{title}</h1><p>{subtitle}</p><div class="stage">{inner}</div></main>',
    'body{margin:0;min-height:100vh;display:grid;place-items:center;background:radial-gradient(620px 400px at 50% 0%,#312e81,transparent 65%),#0b0812;font-family:Inter,system-ui;color:white;text-align:center;padding:24px}h1{margin:0 0 8px;font-size:clamp(1.7rem,5vw,2.6rem)}p{color:#a79fc0;margin:0}.stage{margin-top:34px;display:grid;place-items:center;min-height:170px}' + css, js)

add('loader-spinner-ring','Ring Spinner','Loading Animations','The classic border spinner — border-top colored, rotate keyframes. The most copied loader on earth.','🌀','Beginner',['spinner','loading','ring','css'],
loader_page('Ring Spinner','Border-top spins. Works at any size.', '<div class="ring"></div>',
'.ring{width:64px;height:64px;border-radius:50%;border:6px solid #2c2145;border-top-color:#f5b942;animation:sp .8s linear infinite}@keyframes sp{to{transform:rotate(360deg)}}'),
'Pure CSS. Change border-top-color for your brand; size via width/height.',height=420)

add('loader-dots','Bouncing Dots','Loading Animations','Three dots bouncing in sequence with staggered delays.','•••','Beginner',['dots','loading','bounce'],
loader_page('Bouncing Dots','Staggered delays create the wave.','<div class="dots"><span></span><span></span><span></span></div>',
'.dots{display:flex;gap:10px}.dots span{width:16px;height:16px;border-radius:50%;background:#ec4899;animation:b 1s infinite}.dots span:nth-child(2){background:#f59e0b;animation-delay:.15s}.dots span:nth-child(3){background:#8b5cf6;animation-delay:.3s}@keyframes b{0%,100%{transform:translateY(0);opacity:.55}50%{transform:translateY(-14px);opacity:1}}'),
'Delay steps of .15s. Add more spans for longer waves.',height=420)

add('loader-bar','Loading Progress Bar','Loading Animations','Indeterminate sliding bar + determinate demo with percentage.','▬','Beginner',['progress','bar','loading'],
loader_page('Progress Bars','Indeterminate slide on top, determinate fills below on loop.','<div class="bar ind"><i></i></div><div class="bar det"><i id="detFill"></i></div><p id="pct">0%</p>',
'.bar{width:min(360px,80vw);height:12px;background:#2c2145;border-radius:99px;overflow:hidden;margin:12px auto;position:relative}.bar i{display:block;height:100%;border-radius:99px}.ind i{width:40%;background:linear-gradient(90deg,#f59e0b,#ec4899);animation:slide 1.2s ease-in-out infinite}@keyframes slide{0%{transform:translateX(-110%)}100%{transform:translateX(260%)}}.det i{width:0;background:linear-gradient(90deg,#22c55e,#06b6d4)}p{font-family:Consolas,monospace;color:#a79fc0}',
"""var p=0;setInterval(function(){p=(p+7)%101;detFill.style.width=p+'%';document.getElementById('pct').textContent=p+'%';},90);"""),
'Indeterminate = animated translateX. Determinate animates width from JS progress.',height=460)

add('loader-cube','3D Cube Flip','Loading Animations','A cube flipping end-over-end — perspective + rotateX keyframes.','🧊','Intermediate',['cube','3d','flip','loading'],
loader_page('Cube Flip','One div, perspective, rotateX forever.','<div class="cube"></div>',
'.cube{width:64px;height:64px;background:linear-gradient(135deg,#f59e0b,#ec4899);border-radius:12px;animation:flip 1.6s cubic-bezier(.6,.05,.3,.95) infinite}@keyframes flip{0%{transform:perspective(220px) rotateX(0) rotateY(0)}50%{transform:perspective(220px) rotateX(-180deg) rotateY(0)}100%{transform:perspective(220px) rotateX(-180deg) rotateY(-180deg)}}'),
'Perspective inside the keyframe gives the real 3D tumbling feel.',height=420)

add('loader-heartbeat','Heartbeat Pulse','Loading Animations','Scaling pulse rings — great for “connecting…” or live-status indicators.','💓','Beginner',['pulse','heartbeat','live','loading'],
loader_page('Heartbeat','A dot with expanding rings.','<div class="pulse"><i></i><i></i><span></span></div>',
'.pulse{position:relative;width:30px;height:30px}.pulse span{position:absolute;inset:0;border-radius:50%;background:#ec4899}.pulse i{position:absolute;inset:0;border-radius:50%;border:2px solid #ec4899;animation:ring 1.8s ease-out infinite}.pulse i:nth-child(2){animation-delay:.6s}@keyframes ring{to{transform:scale(3.2);opacity:0}}'),
'Rings scale + fade. Use for live badges, recording dots and sync indicators.',height=420)

add('loader-typing','Typing Indicator','Loading Animations','Chat-style “someone is typing…” dots that fade in sequence.','💬','Beginner',['typing','chat','dots','loading'],
loader_page('Typing…','The chat bubble classic.','<div class="bubble"><span></span><span></span><span></span></div>',
'.bubble{display:inline-flex;gap:7px;background:#1e1b3a;border:1px solid #3b2a63;border-radius:22px 22px 22px 6px;padding:16px 20px}.bubble span{width:10px;height:10px;border-radius:50%;background:#a79fc0;animation:ty 1.2s infinite}.bubble span:nth-child(2){animation-delay:.2s}.bubble span:nth-child(3){animation-delay:.4s}@keyframes ty{0%,60%,100%{transform:translateY(0);opacity:.45}30%{transform:translateY(-6px);opacity:1}}'),
'Pair with your chat data-layer; show/hide by toggling display.',height=420)

add('loader-liquid','Liquid Fill Loader','Loading Animations','Water rising inside a glass with a wavy surface — progress you can feel.','🌊','Intermediate',['liquid','fill','wave','loading'],
loader_page('Liquid Fill','Wave layer + rising level.','<div class="glass"><div class="wave"></div><b id="pct">0%</b></div>',
'.glass{width:150px;height:190px;border:3px solid #7dd3fc;border-top:0;border-radius:0 0 22px 22px;position:relative;overflow:hidden;background:rgba(255,255,255,.04)}.wave{position:absolute;bottom:0;left:0;right:0;height:0%;background:linear-gradient(180deg,#38bdf8,#2563eb);transition:height .15s}.glass b{position:absolute;inset:0;display:grid;place-items:center;font-size:1.4rem;color:white;text-shadow:0 2px 10px rgba(0,0,0,.4)}',
"""var p=0;setInterval(function(){p=(p+3)%102;if(p>100)p=0;document.querySelector('.wave').style.height=p+'%';document.getElementById('pct').textContent=p+'%';},80);"""),
'Level height animates; add a rotating ::before ellipse for a true wavy surface.',height=480)

add('loader-radar','Radar Scanning Loader','Loading Animations','Sweeping radar cone over concentric rings — search/location vibes.','📡','Intermediate',['radar','scan','loading','location'],
loader_page('Radar Scan','A rotating conic sweep.','<div class="radar"><i></i><i></i><i></i><em></em></div>',
'.radar{width:180px;height:180px;border-radius:50%;border:2px solid #22c55e;position:relative;background:radial-gradient(circle,rgba(34,197,94,.12),transparent 70%)}.radar i{position:absolute;border:1px solid rgba(34,197,94,.5);border-radius:50%;inset:22%}.radar i:nth-child(2){inset:38%}.radar i:nth-child(3){inset:47%}.radar em{position:absolute;inset:0;border-radius:50%;background:conic-gradient(from 0deg,rgba(34,197,94,.55),transparent 70deg);animation:scan 2.4s linear infinite}@keyframes scan{to{transform:rotate(360deg)}}'),
'conic-gradient wedge rotating — perfect for “searching devices” screens.',height=480)

add('loader-orbit','Orbiting Particles','Loading Animations','Dots orbiting a core — atom-style loader with pure CSS.','⚛️','Intermediate',['orbit','particles','atom','loading'],
loader_page('Orbit','Three tilted rings spinning at different speeds.','<div class="orbit"><i></i><i></i><i></i><b></b></div>',
'.orbit{position:relative;width:150px;height:150px}.orbit b{position:absolute;left:50%;top:50%;width:22px;height:22px;margin:-11px;border-radius:50%;background:#f59e0b;box-shadow:0 0 24px #f59e0b}.orbit i{position:absolute;inset:0;border-radius:50%;border:2px solid transparent;border-top-color:#38bdf8;animation:sp 2.2s linear infinite}.orbit i:nth-child(2){inset:18px;border-top-color:#ec4899;animation-duration:1.6s;animation-direction:reverse}.orbit i:nth-child(3){inset:36px;border-top-color:#a78bfa;animation-duration:3s}@keyframes sp{to{transform:rotate(360deg)}}'),
'Inset offsets create nested orbits. Tilt the container for a 3D atom look.',height=460)

add('loader-shimmer-button','Shimmer Button Loading','Loading Animations','Button with moving shine while “processing”, then success state.','✨','Beginner',['button','shimmer','loading','submit'],
loader_page('Processing Button','Click — shine sweeps, text changes, then success.','<button id="btn" class="proc"><span>Upload photo</span></button>',
'.proc{position:relative;overflow:hidden;border:0;border-radius:999px;padding:17px 34px;font-size:1.05rem;font-weight:900;background:linear-gradient(120deg,#2563eb,#7c3aed);color:white;cursor:pointer}.proc:after{content:"";position:absolute;inset:0;background:linear-gradient(115deg,transparent 30%,rgba(255,255,255,.45) 48%,transparent 62%);transform:translateX(-130%);animation:shine 1.15s infinite}@keyframes shine{to{transform:translateX(130%)}}',
"""btn.onclick=function(){var t=btn.querySelector('span');btn.disabled=true;t.textContent='Uploading…';setTimeout(function(){t.textContent='Uploaded ✓';setTimeout(function(){t.textContent='Upload photo';btn.disabled=false;},1400);},1600);};"""),
'Shimmer runs forever in demo; toggle a .loading class in production to start/stop it.',height=440)

add('loader-barber','Barber Pole Loader','Loading Animations','Classic diagonal stripes racing sideways — construction/processing vibes.','💈','Beginner',['barber','stripes','progress','css'],
loader_page('Barber Pole','Repeating-linear-gradient stripes in motion.','<div class="pole"><i></i></div>',
'.pole{width:min(340px,80vw);height:26px;border-radius:99px;overflow:hidden;border:1px solid #3b2a63}.pole i{display:block;height:100%;background:repeating-linear-gradient(45deg,#f59e0b 0 18px,#17102b 18px 36px);animation:barber 1s linear infinite}@keyframes barber{to{background-position:51px 0}}'),
'Background-position must move by exactly one stripe period (51px ≈ 36×√2) for a seamless loop.',height=420)

add('loader-dual-ring','Dual Ring Spinner','Loading Animations','Two rings counter-rotating — more refined than a single spinner.','🔄','Beginner',['spinner','dual','ring','loading'],
loader_page('Dual Ring','Outer clockwise, inner counter-clockwise.','<div class="dual"><i></i><i></i></div>',
'.dual{position:relative;width:84px;height:84px}.dual i{position:absolute;inset:0;border-radius:50%;border:5px solid transparent;border-top-color:#8b5cf6;border-right-color:#ec4899;animation:sp 1.1s linear infinite}.dual i:nth-child(2){inset:16px;border-top-color:#06b6d4;border-right-color:#f59e0b;animation-direction:reverse;animation-duration:.8s}@keyframes sp{to{transform:rotate(360deg)}}'),
'Reverse direction on the inner ring for the counter-rotation effect.',height=420)

add('loader-square-chase','Box Chase Loader','Loading Animations','Four squares chasing around a square path — playful preloader.','■','Intermediate',['chase','squares','loader','animation'],
loader_page('Box Chase','Four squares orbit a square path with delays.','<div class="chase"><i></i><i></i><i></i><i></i></div>',
'.chase{position:relative;width:110px;height:110px}.chase i{position:absolute;width:24px;height:24px;border-radius:7px;background:#f59e0b;animation:chase 2s cubic-bezier(.5,.05,.5,.95) infinite}.chase i:nth-child(2){background:#ec4899;animation-delay:-.5s}.chase i:nth-child(3){background:#8b5cf6;animation-delay:-1s}.chase i:nth-child(4){background:#06b6d4;animation-delay:-1.5s}@keyframes chase{0%{top:0;left:0}25%{top:0;left:86px}50%{top:86px;left:86px}75%{top:86px;left:0}100%{top:0;left:0}}'),
'Negative delays offset each square a quarter-step behind — instant chase illusion.',height=460)

add('loader-morph','Morphing Loader Shapes','Loading Animations','Circle morphs to square to diamond while spinning and changing color.','🔷','Beginner',['morph','shape','loader','css'],
loader_page('Morph Loader','Border-radius + rotation + color, all keyframed.','<div class="morph"></div>',
'.morph{width:78px;height:78px;background:#ec4899;animation:morph 2.2s ease-in-out infinite}@keyframes morph{0%{border-radius:50%;transform:rotate(0);background:#ec4899}50%{border-radius:18%;transform:rotate(180deg) scale(1.12);background:#8b5cf6}100%{border-radius:50%;transform:rotate(360deg);background:#ec4899}}'),
'50% radius = circle, ~18% = rounded square. Add a mid-step for diamonds.',height=420)

# ---------- MORE FRONTEND (creative/advanced-but-friendly) ----------
add('glassmorphism-card','Glassmorphism Card','UI Components','Frosted glass card over aurora blobs with inner glow and hover lift.','🪟','Beginner',['glassmorphism','card','blur','ui'],
page('<div class="bg"><i></i><i></i><i></i></div><main><div class="glass"><span class="tag">PRO</span><h1>Glass Card</h1><p>Frosted surfaces, soft borders and a blur that sells the depth.</p><div class="row"><b>₹499/mo</b><button>Upgrade</button></div></div></main>',
'body{margin:0;min-height:100vh;display:grid;place-items:center;background:#17102b;font-family:Inter,system-ui;color:white;padding:22px}.bg i{position:absolute;border-radius:50%;filter:blur(8px)}.bg i:nth-child(1){width:340px;height:340px;background:#7c3aed;top:-90px;left:8%}.bg i:nth-child(2){width:300px;height:300px;background:#ec4899;bottom:-80px;right:10%}.bg i:nth-child(3){width:220px;height:220px;background:#f59e0b;top:44%;left:44%}.glass{position:relative;background:rgba(255,255,255,.09);border:1px solid rgba(255,255,255,.2);backdrop-filter:blur(18px);-webkit-backdrop-filter:blur(18px);border-radius:26px;padding:34px;width:min(420px,92vw);box-shadow:0 28px 70px rgba(0,0,0,.4);transition:.25s}.glass:hover{transform:translateY(-6px)}.glass .tag{background:#f59e0b;color:#1c1206;border-radius:999px;padding:5px 12px;font-size:.72rem;font-weight:900}.glass h1{margin:16px 0 8px}.glass p{color:#ddd6fe;line-height:1.65}.row{display:flex;justify-content:space-between;align-items:center;margin-top:20px}.row b{font-size:1.5rem}.row button{border:0;background:white;color:#4c1d95;border-radius:999px;padding:12px 20px;font-weight:900;cursor:pointer}',
''),
'backdrop-filter needs a semi-transparent background to show through. Keep borders at ~20% white.',height=540)

add('profile-card-3d','3D Profile Card','UI Components','Holographic profile card: tilt, shine sweep and layered avatar depth.','🪪','Intermediate',['profile','card','3d','holographic'],
page('<main><div class="card3d" id="card3d"><div class="shine"></div><div class="avatar">🧑‍💻</div><h2>Atharva Suryawanshi</h2><p class="role">Full-Stack Developer</p><div class="stats"><span><b>32</b>Repos</span><span><b>1.2k</b>Followers</span><span><b>480+</b>Commits</span></div><button>Follow</button></div></main>',
'body{margin:0;min-height:100vh;display:grid;place-items:center;background:radial-gradient(620px 400px at 50% 0%,#312e81,transparent 65%),#0b0812;font-family:Inter,system-ui;color:white;padding:24px;perspective:1000px}.card3d{width:min(350px,92vw);background:linear-gradient(165deg,#1e1b3a,#14102a);border:1px solid #3b2a63;border-radius:28px;padding:36px 28px;text-align:center;transform-style:preserve-3d;transition:transform .15s ease-out;position:relative;overflow:hidden}.shine{position:absolute;inset:0;background:linear-gradient(115deg,transparent 30%,rgba(255,255,255,.14) 48%,transparent 62%);transform:translateX(-130%);transition:transform .7s}.card3d:hover .shine{transform:translateX(130%)}.avatar{width:96px;height:96px;margin:0 auto 16px;border-radius:50%;display:grid;place-items:center;font-size:2.8rem;background:linear-gradient(135deg,#2563eb,#9333ea);border:4px solid #93c5fd;transform:translateZ(40px)}.card3d h2{margin:0;transform:translateZ(32px)}.role{color:#93c5fd;font-weight:800;margin:6px 0 18px;transform:translateZ(28px)}.stats{display:flex;justify-content:space-around;color:#a79fc0;font-size:.85rem;margin-bottom:20px;transform:translateZ(24px)}.stats b{display:block;color:white;font-size:1.25rem}.card3d button{border:0;border-radius:999px;padding:13px 30px;background:linear-gradient(120deg,#f59e0b,#ec4899);color:white;font-weight:900;cursor:pointer;transform:translateZ(36px)}',
"var card=document.getElementById('card3d');\ncard.addEventListener('pointermove',function(e){var r=card.getBoundingClientRect(),px=(e.clientX-r.left)/r.width,py=(e.clientY-r.top)/r.height;card.style.transform='rotateY('+((px-.5)*14)+'deg) rotateX('+((.5-py)*14)+'deg)';});\ncard.addEventListener('pointerleave',function(){card.style.transform='rotateY(0) rotateX(0)';});"),
'translateZ layers children at different depths; shine sweep on hover sells the premium feel.',height=600)

add('spotlight-card','Spotlight Hover Card','UI Components','Radial spotlight follows the cursor inside the card — Linear/Vercel style.','🔦','Intermediate',['spotlight','hover','card','mouse'],
page('<main><div class="grid" id="grid"></div></main>',
'body{margin:0;min-height:100vh;display:grid;place-items:center;background:#0b0812;font-family:Inter,system-ui;color:white;padding:24px}.grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(240px,1fr));gap:16px;width:min(860px,100%)}.spot{position:relative;background:#151022;border:1px solid #2c2145;border-radius:22px;padding:28px;overflow:hidden}.spot:before{content:"";position:absolute;inset:0;background:radial-gradient(340px circle at var(--mx,50%) var(--my,50%),rgba(245,158,11,.16),transparent 45%);opacity:0;transition:opacity .25s}.spot:hover:before{opacity:1}.spot .icon{font-size:2.2rem}.spot h3{margin:12px 0 6px}.spot p{color:#a79fc0;line-height:1.6;margin:0}',
"var items=[['⚡','Fast by default','Optimized rendering keeps interactions at 60fps.'],['🎨','CSS variables','One token change re-themes every card.'],['♿','Accessible','Keyboard-focusable and screen-reader friendly.'],['📱','Responsive','Grid adapts from phone to widescreen.']];\nitems.forEach(function(it){var d=document.createElement('div');d.className='spot';d.innerHTML='<div class=\"icon\">'+it[0]+'</div><h3>'+it[1]+'</h3><p>'+it[2]+'</p>';d.addEventListener('pointermove',function(e){var r=d.getBoundingClientRect();d.style.setProperty('--mx',((e.clientX-r.left)/r.width*100)+'%');d.style.setProperty('--my',((e.clientY-r.top)/r.height*100)+'%');});grid.appendChild(d);});"),
'CSS vars --mx/--my updated per pointermove — zero extra DOM, pure gradient positioning.',height=540)

add('bento-grid','Bento Grid Layout','Landing Sections','Mixed-size bento tiles — the layout every modern product page copies.','🍱','Beginner',['bento','grid','layout','landing'],
page('<main><h1>Why teams switch</h1><div class="bento"><div class="tile big"><span>⚡</span><h3>10× faster deploys</h3><p>Edge-first builds with instant rollbacks.</p></div><div class="tile"><span>🔒</span><h3>Secure</h3><p>SSO & audit logs.</p></div><div class="tile"><span>📊</span><h3>Analytics</h3><p>Real-time dashboards.</p></div><div class="tile wide"><span>🌍</span><h3>Global by default</h3><p>Deployed to 34 regions.</p></div><div class="tile"><span>🤝</span><h3>Support</h3><p>Humans, fast.</p></div></div></main>',
'body{margin:0;font-family:Inter,system-ui;background:#f8fafc;color:#0f172a;padding:40px 20px}main{max-width:920px;margin:auto}h1{text-align:center;margin:0 0 28px}.bento{display:grid;grid-template-columns:repeat(4,1fr);gap:14px}@media(max-width:700px){.bento{grid-template-columns:1fr 1fr}}.tile{background:white;border:1px solid #e2e8f0;border-radius:22px;padding:24px;transition:.2s}.tile:hover{transform:translateY(-4px);box-shadow:0 18px 40px rgba(15,23,42,.1)}.tile.big{grid-column:span 2;background:linear-gradient(140deg,#2563eb,#7c3aed);color:white}.tile.big p{color:#dbeafe}.tile.wide{grid-column:span 2}.tile span{font-size:1.8rem}.tile h3{margin:12px 0 5px}.tile p{color:#64748b;margin:0;line-height:1.55}.tile.big p{color:#ddd6fe}',
''),
'grid-column: span N creates the bento rhythm. One tile carries a gradient for hierarchy.',height=600)

add('faq-timeline','FAQ + Timeline Combo','Landing Sections','Support page pattern: FAQ accordion above, milestone timeline below.','🧭','Beginner',['faq','timeline','support'],
page('<main><h1>Support center</h1><h2>Common questions</h2><div id="faqs"></div><h2>Our story</h2><div class="tl" id="tl"></div></main>',
'body{margin:0;font-family:Inter,system-ui;background:#fff7ed;color:#431407;padding:36px 20px}main{max-width:780px;margin:auto}h1{text-align:center}h2{margin:34px 0 14px}.item{background:white;border:1px solid #fed7aa;border-radius:16px;margin:10px 0;overflow:hidden}.q{width:100%;display:flex;justify-content:space-between;background:none;border:0;padding:17px 19px;font-weight:900;cursor:pointer;color:#431407;text-align:left}.a{max-height:0;overflow:hidden;transition:max-height .3s}.a p{margin:0;padding:0 19px 17px;color:#78716c;line-height:1.6}.tl{position:relative;padding-left:26px}.tl:before{content:"";position:absolute;left:8px;top:4px;bottom:4px;width:3px;background:linear-gradient(#f59e0b,#ec4899)}.ev{position:relative;background:white;border:1px solid #fed7aa;border-radius:16px;padding:17px 19px;margin:0 0 14px}.ev:before{content:"";position:absolute;left:-25px;top:20px;width:13px;height:13px;border-radius:50%;background:#f59e0b;border:3px solid #fff7ed}.ev .when{color:#b45309;font-weight:900;font-size:.8rem}.ev h3{margin:5px 0}.ev p{color:#78716c;margin:0;line-height:1.6}',
'var faqs=[["How do I get support?","Use the chat button or email support@example.com — median first reply is under 2 hours."]];\nvar c=document.getElementById("faqs");\nc.innerHTML="<div class=\\"item open\\"><button class=\\"q\\"><span>How do I get support?</span><span>⌄</span></button><div class=\\"a\\" style=\\"max-height:200px\\"><p>Use the chat button or email support@example.com — median first reply is under 2 hours.</p></div></div><div class=\\"item\\"><button class=\\"q\\"><span>Can I migrate my data?</span><span>⌄</span></button><div class=\\"a\\"><p>Yes, free assisted migration on Pro plans within 48 hours.</p></div></div>";\ndocument.querySelectorAll(".item").forEach(function(item){var b=item.querySelector(".q");b.onclick=function(){var was=item.classList.contains("open");document.querySelectorAll(".item").forEach(function(x){x.classList.remove("open");x.querySelector(".a").style.maxHeight="0px";});if(!was){item.classList.add("open");var a=item.querySelector(".a");a.style.maxHeight=a.scrollHeight+"px";}};});\nvar ee=document.getElementById("tl");\nee.innerHTML="<div class=\\"ev\\"><div class=\\"when\\">2023</div><h3>Founded</h3><p>Two friends, one laptop, one big idea.</p></div><div class=\\"ev\\"><div class=\\"when\\">2025</div><h3>10,000 users</h3><p>Crossed five figures — still free for students.</p></div><div class=\\"ev\\"><div class=\\"when\\">2026</div><h3>CodeKhazana v4</h3><p>200+ snippets and counting.</p></div>";'),

'Two patterns stapled elegantly — reuse each independently.',height=720)

add('sticky-stack-cards','Sticky Stack Cards','Animations & Effects','Cards stack and stick while scrolling — the “how it works” section trick.','🥞','Intermediate',['sticky','scroll','cards','stack'],
page('<main><h1>How it works</h1><div id="stack"></div><p class="end">End — scroll back up to replay the stack.</p></main>',
'body{margin:0;font-family:Inter,system-ui;background:#f8fafc;color:#0f172a;padding:38px 20px;text-align:center}main{max-width:720px;margin:auto}h1{margin-bottom:30px}.stk{position:sticky;top:110px;border-radius:24px;padding:34px;margin:0 0 26px;color:white;text-align:left;box-shadow:0 22px 55px rgba(15,23,42,.2)}.stk h2{margin:0 0 8px}.stk p{line-height:1.65;opacity:.92}.end{color:#64748b;font-weight:800;padding:40px 0}',
"var steps=[['1 · Find it 🔍','Search or browse by category and stack. Every card shows difficulty and popularity at a glance.','#2563eb'],['2 · Preview it 👁️','Open the live preview — what you see working is exactly what you will copy. No surprises.','#9333ea'],['3 · Copy it 📋','One click copies the full code, or download everything as a ZIP and ship today.','#db2777']];\nsteps.forEach(function(s){var d=document.createElement('div');d.className='stk';d.style.background=s[2];d.innerHTML='<h2>'+s[0]+'</h2><p>'+s[1]+'</p>';stack.appendChild(d);});"),
'position:sticky + top offset stacks cards as you scroll. No JS needed.',height=720)

add('before-after-slider','Before / After Slider','UI Components','Drag to compare two images — the portfolio/renovation classic.','◐','Intermediate',['before-after','slider','compare','images'],
page('<main><h1>Drag to compare ↔</h1><div class="cmp" id="cmp"><div class="after">🌅<span>AFTER</span></div><div class="before" id="before" style="width:55%"><div class="scene">🌃<span>BEFORE</span></div><i class="handle"></i></div></div><p>Drag the handle (mouse or touch).</p></main>',
'body{margin:0;font-family:Inter,system-ui;background:#f8fafc;color:#0f172a;padding:34px 20px;text-align:center}main{max-width:760px;margin:auto}.cmp{position:relative;height:360px;border-radius:24px;overflow:hidden;cursor:ew-resize;touch-action:none;box-shadow:0 24px 60px rgba(15,23,42,.18)}.after,.before{position:absolute;inset:0;display:grid;place-items:center;font-size:5rem}.after{background:linear-gradient(140deg,#f59e0b,#ec4899);color:white}.before{overflow:hidden}.before .scene{position:absolute;inset:0;background:linear-gradient(140deg,#1e293b,#334155);color:#cbd5e1;display:grid;place-items:center;font-size:5rem;width:760px;max-width:760px}.cmp span{position:absolute;bottom:14px;font-size:.8rem;font-weight:900;letter-spacing:.1em;background:rgba(0,0,0,.35);color:white;padding:6px 12px;border-radius:999px}.after span{right:16px}.before span{left:16px}.handle{position:absolute;right:-19px;top:0;width:38px;height:100%;cursor:ew-resize}.handle:before{content:"↔";position:absolute;top:50%;left:50%;transform:translate(-50%,-50%);width:44px;height:44px;border-radius:50%;background:white;display:grid;place-items:center;font-weight:900;color:#0f172a;box-shadow:0 8px 22px rgba(0,0,0,.3)}',
"""var cmp=document.getElementById('cmp'),before=document.getElementById('before'),drag=false;
function setX(clientX){var r=cmp.getBoundingClientRect(),pct=Math.max(5,Math.min(95,(clientX-r.left)/r.width*100));before.style.width=pct+'%';}
cmp.addEventListener('pointerdown',function(e){drag=true;cmp.setPointerCapture(e.pointerId);setX(e.clientX);});
cmp.addEventListener('pointermove',function(e){if(drag)setX(e.clientX);});
['pointerup','pointercancel'].forEach(function(ev){cmp.addEventListener(ev,function(){drag=false})});"""),
'Inner scene needs fixed pixel width matching container — set it from JS for perfect alignment in production.',height=600)

add('infinite-marquee-logos','Logo Marquee','Landing Sections','Trusted-by logo ribbon that scrolls forever and pauses on hover.','🏢','Beginner',['logos','marquee','trust','social-proof'],
page('<main><p class="kick">TRUSTED BY TEAMS AT</p><div class="belt"><div class="seq" id="seq"></div></div></main>',
'body{margin:0;font-family:Inter,system-ui;background:white;color:#334155;padding:60px 0;text-align:center}.kick{font-weight:900;letter-spacing:.18em;color:#94a3b8}.belt{overflow:hidden;margin-top:26px;mask-image:linear-gradient(90deg,transparent,#000 12%,#000 88%,transparent)}.seq{display:flex;gap:0;width:max-content;animation:scroll 22s linear infinite}.seq:hover{animation-play-state:paused}.seq span{font-size:1.5rem;font-weight:900;color:#94a3b8;padding:0 30px;white-space:nowrap}@keyframes scroll{to{transform:translateX(-50%)}}',
"var logos=['◆ NOVATECH','● CLOUDLY','▲ STACKUP','■ DEVHUB','✦ PIXELCO','⬢ NORTHLOOP'];\nvar one=logos.map(function(l){return '<span>'+l+'</span>'}).join('');seq.innerHTML=one+one;"),
'Edge fading via mask-image. Pause-on-hover is one CSS rule.',height=420)

add('feature-comparison-table','Comparison Table','Landing Sections','Us-vs-them comparison table with checkmarks — conversion workhorse.','⚖️','Beginner',['comparison','table','features','saas'],
page('<main><h1>CodeKhazana vs the rest</h1><table><thead><tr><th>Feature</th><th>Us</th><th>Others</th></tr></thead><tbody id="body"></tbody></table></main>',
'body{margin:0;font-family:Inter,system-ui;background:#f8fafc;color:#0f172a;padding:40px 20px}main{max-width:800px;margin:auto}h1{text-align:center;margin-bottom:26px}table{width:100%;border-collapse:collapse;background:white;border-radius:20px;overflow:hidden;box-shadow:0 18px 50px rgba(15,23,42,.09)}th,td{padding:16px 18px;text-align:left;border-bottom:1px solid #f1f5f9}th{background:#0f172a;color:white}.yes{color:#059669;font-weight:900}.no{color:#dc2626}.mid{color:#64748b}',
"""var rows=[['Live working previews',1,0],['One-click copy + ZIP',1,1],['No signup walls',1,0],['Beginner-friendly notes',1,0],['Dark previews galore',0,1]];
body.innerHTML=rows.map(function(r){function cell(v){return v===1?'<td class=\"yes\">✓ Yes</td>':'<td class=\"no\">✕ No</td>'}return '<tr><td>'+r[0]+'</td>'+cell(r[1])+cell(r[2])+'</tr>'}).join('');"""),
'Keep the first column benefit-led (“Find it in 10 seconds”), not feature-led.',height=560)

add('testimonials-marquee','Testimonials Marquee','Landing Sections','Two rows of reviews scrolling opposite directions — social proof in motion.','💬','Intermediate',['testimonials','marquee','social-proof','reviews'],
page('<main><h1>Loved by developers ❤️</h1><div class="row" id="r1"></div><div class="row rev" id="r2"></div></main>',
'body{margin:0;font-family:Inter,system-ui;background:#fffbeb;color:#451a03;padding:40px 0;overflow-x:hidden}main{text-align:center}h1{margin-bottom:26px}.row{display:flex;margin:14px 0;overflow:hidden;mask-image:linear-gradient(90deg,transparent,#000 8%,#000 92%,transparent)}.seq{display:flex;width:max-content;animation:scroll 30s linear infinite}.row.rev .seq{animation-direction:reverse}.seq span{background:white;border:1px solid #fde68a;border-radius:16px;padding:15px 18px;margin:0 7px;white-space:nowrap;font-weight:700;box-shadow:0 8px 22px rgba(245,158,11,.12)}@keyframes scroll{to{transform:translateX(-50%)}}',
"""var quotes=['“Saved my weekend project 🚀” — Priya','“The OTP flow is perfect.” — Rahul','“Clean code, honest notes.” — Sneha','“JWT snippet just worked.” — Arjun','“Bookmarked forever.” — Kavya','“Best free vault on the internet.” — Dev'];
function fill(el,arr){var one=arr.map(function(q){return '<span>'+q+'</span>'}).join('');el.innerHTML='<div class=\"seq\">'+one+one+'</div>';}
fill(document.getElementById('r1'),quotes.slice(0,3));fill(document.getElementById('r2'),quotes.slice(3));"""),
'Direction-reverse on the second row adds life without extra JS.',height=560)

add('pricing-dark-lux','Luxury Dark Pricing','Commerce UI','Gold-on-black three-tier pricing with a highlighted flagship plan.','👑','Beginner',['pricing','dark','luxury','gold'],
page('<main><p class="kick">MEMBERSHIP</p><h1>Choose your tier</h1><div class="grid" id="grid"></div></main>',
'body{margin:0;font-family:Inter,system-ui;background:radial-gradient(700px 420px at 50% 0%,#3b2a10,transparent 65%),#14100a;color:#f5ead9;padding:52px 20px;text-align:center}.kick{color:#f59e0b;font-weight:900;letter-spacing:.22em;font-size:.78rem}h1{color:white;margin:8px 0 32px}.grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(235px,1fr));gap:16px;max-width:940px;margin:auto}.card{background:#1e1a14;border:1px solid #3f3423;border-radius:22px;padding:30px;text-align:left;transition:.2s}.card:hover{transform:translateY(-4px)}.card.hot{border:2px solid #f59e0b;background:#241a0d;transform:scale(1.03)}.name{color:#fbbf24;font-weight:900;letter-spacing:.08em}.price{font-size:2.3rem;font-weight:900;color:white;margin:12px 0}.card ul{list-style:none;padding:0;color:#d6d3d1;line-height:2}.card ul li:before{content:"✓ ";color:#f59e0b;font-weight:900}.card button{width:100%;margin-top:16px;border:1.5px solid #f59e0b;background:transparent;color:#fbd38d;border-radius:999px;padding:13px;font-weight:900;cursor:pointer}.card.hot button{background:#f59e0b;color:#1c1206}',
"var plans=[['ESSENTIAL',0,['3 projects','Community support']],['SIGNATURE ★',799,['Unlimited projects','Priority support','Custom domain','Advanced analytics']],['PRIVATE',2499,['Everything in Signature','Dedicated manager','SLA 99.9%']]];\nplans.forEach(function(p,i){var d=document.createElement('div');d.className='card'+(i===1?' hot':'');d.innerHTML='<div class=\"name\">'+p[0]+'</div><div class=\"price\">₹'+p[1].toLocaleString('en-IN')+'<small style=\"font-size:.9rem;color:#a8a29e\">/mo</small></div><ul>'+p[2].map(function(x){return '<li>'+x+'</li>'}).join('')+'</ul><button>Choose '+p[0].split(' ')[0].charAt(0)+p[0].split(' ')[0].slice(1).toLowerCase()+'</button>';grid.appendChild(d);});"),
'Luxury palette: near-black + gold + generous whitespace. Scale the hot tier 1.03×.',height=600)

out = 'window.CODEKHAZANA_SNIPPETS = ' + json.dumps(items, ensure_ascii=False, indent=1) + ';\n'
with open(P, 'w', encoding='utf-8') as f:
    f.write(out)
ids = [s['id'] for s in items]
assert len(ids) == len(set(ids)), 'duplicate ids'
for s in items:
    assert s.get('files'), s['id']
print('total:', len(items), '| chars:', len(out))
from collections import Counter
print(Counter(s['category'] for s in items))
print('previews:', sum(1 for s in items if s.get('preview')))
print('new in v4:', [s['id'] for s in items][-30:])
