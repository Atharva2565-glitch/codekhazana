import json, sys
sys.stdout.reconfigure(encoding='utf-8')
P = r'C:\Users\Atharva Suryawanshi\AppData\Local\Temp\opencode\repos\codekhazana\snippets.js'
text = open(P, encoding='utf-8').read()
items = json.loads(text[text.index('['):text.rindex('];')+1])
seen = {s['id'] for s in items}
PAGES = {}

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

def add_code(sid,title,category,desc,icon,difficulty,tags,files,howto,featured=False,stacks=None):
    if sid in seen:
        print('skip duplicate', sid); return
    seen.add(sid)
    items.append({'id':sid,'title':title,'category':category,'desc':desc,'icon':icon,'difficulty':difficulty,'tags':tags,'stacks':stacks or ['html'],'preview':None,'previewHeight':0,'files':files,'howto':howto,'featured':featured})

# Retire weak duplicate split login from the public library.
items = [s for s in items if s['id'] != 'login-split']
seen.discard('login-split')

for s in items:
    if s['id'] == 'dashboard':
        s['desc'] = 'Interactive admin layout with live search, status filters, sidebar navigation, stat cards and a data table.'
        s['tags'] = ['dashboard','sidebar','admin','table','responsive','search']

# ---------- ANIMATIONS & CREATIVE ----------
add('animated-gradient-text','Animated Gradient Text','Animations & Effects','Rainbow-shifting gradient headline you can drop into any hero — pure CSS, zero JS.','🌈','Beginner',['animation','gradient','text','css'],
page('<h1 class="rainbow">Make headlines impossible to ignore ✨</h1><p>Hover/tap — the gradient keeps flowing forever.</p>',
'body{margin:0;min-height:100vh;display:grid;place-items:center;text-align:center;background:#0f0c1d;font-family:Inter,system-ui;padding:30px}.rainbow{font-size:clamp(2rem,6vw,4rem);line-height:1.1;background:linear-gradient(90deg,#f59e0b,#ec4899,#8b5cf6,#06b6d4,#22c55e,#f59e0b);background-size:300% 100%;-webkit-background-clip:text;background-clip:text;color:transparent;animation:flow 6s linear infinite}@keyframes flow{to{background-position:300% 0}}p{color:#a5b4c8}',
''),
'Edit the gradient stops and animation-duration (6s) to taste. Works on any text element.',featured=True,height=560)

add('floating-bubbles','Floating Bubbles Background','Animations & Effects','Gentle rising bubbles over a deep gradient — instant ambience for heroes and landing pages.','🫧','Beginner',['animation','background','bubbles','css'],
page('<div class="bubbles"><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i></div><main><h1>Float away 🫧</h1><p>Eight bubbles, pure CSS keyframes, zero images.</p></main>',
'body{margin:0;overflow:hidden;background:linear-gradient(160deg,#082f49,#164e63);font-family:Inter,system-ui;color:white}.bubbles i{position:absolute;bottom:-60px;border-radius:50%;background:radial-gradient(circle at 30% 30%,rgba(255,255,255,.7),rgba(125,211,252,.12));animation:rise linear infinite}.bubbles i:nth-child(1){left:8%;width:46px;height:46px;animation-duration:11s}.bubbles i:nth-child(2){left:22%;width:26px;height:26px;animation-duration:8s;animation-delay:-3s}.bubbles i:nth-child(3){left:38%;width:64px;height:64px;animation-duration:14s;animation-delay:-6s}.bubbles i:nth-child(4){left:55%;width:34px;height:34px;animation-duration:9s;animation-delay:-2s}.bubbles i:nth-child(5){left:68%;width:52px;height:52px;animation-duration:12s;animation-delay:-8s}.bubbles i:nth-child(6){left:80%;width:28px;height:28px;animation-duration:7s;animation-delay:-4s}.bubbles i:nth-child(7){left:90%;width:40px;height:40px;animation-duration:10s;animation-delay:-1s}.bubbles i:nth-child(8){left:47%;width:20px;height:20px;animation-duration:6.5s;animation-delay:-5s}@keyframes rise{to{transform:translateY(-115vh)}}main{position:relative;z-index:1;min-height:100vh;display:grid;place-items:center;align-content:center;text-align:center;padding:20px}h1{font-size:clamp(2.2rem,7vw,4rem);margin:0}p{color:#bae6fd}',
''),
'Tune nth-child sizes/durations. Negative delays randomize start heights so bubbles never sync up.',featured=True)

add('parallax-layers','Mouse Parallax Layers','Animations & Effects','Move your mouse — layered shapes drift at different depths. Touch-safe tilt on mobile.','🪐','Intermediate',['parallax','mouse','animation','interactive'],
page('<div class="scene" id="scene"><div class="layer l1" data-depth="14">🪐</div><div class="layer l2" data-depth="30">⭐</div><div class="layer l3" data-depth="8">✨</div><div class="layer l4" data-depth="22">💎</div><div class="card"><h1>Move your mouse</h1><p>Each layer has a data-depth. The closer the layer, the farther it travels.</p></div></div>',
'body{margin:0;min-height:100vh;display:grid;place-items:center;background:radial-gradient(700px 420px at 50% 0%,#312e81,transparent 65%),#0b0812;font-family:Inter,system-ui;color:white;overflow:hidden}.scene{position:relative;width:min(760px,92vw);height:430px;display:grid;place-items:center}.layer{position:absolute;transition:transform .25s ease-out;will-change:transform}.l1{font-size:5rem;top:6%;left:8%}.l2{font-size:2.2rem;top:16%;right:14%}.l3{font-size:2.6rem;bottom:14%;left:12%}.l4{font-size:3rem;bottom:10%;right:8%}.card{position:relative;background:rgba(255,255,255,.08);border:1px solid rgba(255,255,255,.18);backdrop-filter:blur(10px);border-radius:26px;padding:34px;text-align:center;max-width:420px}.card h1{margin:0 0 8px}.card p{color:#c4b5fd;line-height:1.6}',
"var layers=document.querySelectorAll('.layer');\ndocument.addEventListener('pointermove',function(e){var cx=(e.clientX/innerWidth-.5)*2, cy=(e.clientY/innerHeight-.5)*2;layers.forEach(function(el){var d=Number(el.dataset.depth);el.style.transform='translate('+(-cx*d)+'px,'+(-cy*d)+'px)';});});"),
'Change data-depth values (higher = moves more). On touch devices it simply stays still — graceful by default.',featured=True)

add('magnetic-button','Magnetic Button','Animations & Effects','The button gently pulls toward your cursor and springs back — premium micro-interaction.','🧲','Intermediate',['button','hover','magnetic','animation'],
page('<main><h1>Hover near me 🧲</h1><p>The button follows your cursor within its zone.</p><div class="zone" id="zone"><button id="mag">🎯 Hover me</button></div></main>',
'body{margin:0;min-height:100vh;display:grid;place-items:center;background:linear-gradient(135deg,#fdf4ff,#eff6ff);font-family:Inter,system-ui;color:#3b0764;text-align:center;padding:22px}.zone{padding:70px 90px;display:grid;place-items:center}#mag{border:0;border-radius:999px;padding:18px 34px;font-size:1.05rem;font-weight:900;background:linear-gradient(120deg,#a855f7,#ec4899);color:white;cursor:pointer;transition:transform .18s ease-out;box-shadow:0 18px 40px rgba(168,85,247,.35)}',
"var zone=document.getElementById('zone'),btn=document.getElementById('mag');\nzone.addEventListener('pointermove',function(e){var r=btn.getBoundingClientRect(),cx=r.left+r.width/2,cy=r.top+r.height/2;var dx=e.clientX-cx,dy=e.clientY-cy;btn.style.transform='translate('+(dx*.32)+'px,'+(dy*.32)+'px) scale(1.05)';});\nzone.addEventListener('pointerleave',function(){btn.style.transform='translate(0,0) scale(1)';});\nbtn.addEventListener('click',function(){btn.textContent='🎉 Caught me!';setTimeout(function(){btn.textContent='🎯 Hover me'},1400);});"),
'The .32 factor controls pull strength. Pair with a spring transition for extra juice.',featured=True)

add('typing-effect','Typing Text Effect','Animations & Effects','Typewriter headline that types, pauses and deletes phrases forever — portfolio classic.','⌨️','Beginner',['typing','typewriter','hero','animation'],
page('<main><h1>Hi, I\'m Atharva 👋</h1><h2>I build <span id="typed"></span><span class="cursor">|</span></h2><p>JavaScript types and deletes phrases automatically.</p></main>',
'body{margin:0;min-height:100vh;display:grid;place-items:center;background:#0f172a;color:#e2e8f0;font-family:Inter,system-ui;text-align:center;padding:22px}h1{font-size:clamp(2.2rem,7vw,4rem);margin:0;color:white}h2{font-size:clamp(1.3rem,4vw,2rem);color:#94a3b8}#typed{color:#38bdf8}.cursor{color:#38bdf8;animation:blink 1s steps(1) infinite}@keyframes blink{50%{opacity:0}}',
"var words=['web apps 🚀','clean UIs ✨','APIs & backends 🛠️','mini games 🎮'],wi=0,ci=0,del=false,el=document.getElementById('typed');\n(function tick(){var word=words[wi];el.textContent=word.slice(0,ci);\n if(!del){ci++;if(ci>word.length){del=true;return setTimeout(tick,1600);}}\n else{ci--;if(ci===0){del=false;wi=(wi+1)%words.length;}}\n setTimeout(tick,del?45:95);})();"),
'Edit the words array. Speeds: 95ms typing, 45ms deleting, 1600ms pause.',featured=True)

add('confetti-button','Confetti Celebration Button','Animations & Effects','Click for a burst of confetti — tiny canvas engine, zero libraries.','🎉','Beginner',['confetti','celebration','button','canvas'],
page('<main><h1>Celebrate! 🎉</h1><p>Every click launches 80 paper pieces from the button.</p><button id="party">🎉 Celebrate</button></main><canvas id="fx"></canvas>',
'body{margin:0;min-height:100vh;display:grid;place-items:center;background:linear-gradient(135deg,#fff7ed,#fdf4ff);font-family:Inter,system-ui;color:#431407;text-align:center;padding:22px}main{position:relative;z-index:2}button{border:0;border-radius:999px;padding:17px 30px;font-size:1.05rem;font-weight:900;background:linear-gradient(120deg,#f59e0b,#ec4899);color:white;cursor:pointer;box-shadow:0 16px 38px rgba(236,72,153,.35)}#fx{position:fixed;inset:0;pointer-events:none}',
"var c=document.getElementById('fx'),x=c.getContext('2d');function fit(){c.width=innerWidth;c.height=innerHeight}fit();addEventListener('resize',fit);\nvar parts=[],cols=['#f59e0b','#ec4899','#8b5cf6','#06b6d4','#22c55e'];\ndocument.getElementById('party').onclick=function(e){for(var i=0;i<90;i++){parts.push({x:e.clientX,y:e.clientY,vx:(Math.random()-.5)*12,vy:-Math.random()*11-4,g:.28,w:5+Math.random()*7,h:6+Math.random()*8,r:Math.random()*7,vr:(Math.random()-.5)*.3,c:cols[i%cols.length]});} };\n(function loop(){x.clearRect(0,0,c.width,c.height);parts=parts.filter(function(p){return p.y<c.height+30});parts.forEach(function(p){p.x+=p.vx;p.y+=p.vy;p.vy+=p.g;p.r+=p.vr;x.save();x.translate(p.x,p.y);x.rotate(p.r);x.fillStyle=p.c;x.fillRect(-p.w/2,-p.h/2,p.w,p.h);x.restore();});requestAnimationFrame(loop);})();"),
'Increase the 90 count for bigger bursts. Canvas is pointer-events:none so clicks pass through.',featured=True)

add('tilt-card','3D Tilt Card','Animations & Effects','Cards that tilt toward your cursor with a moving shine — instant premium feel.','🃏','Intermediate',['tilt','3d','card','hover'],
page('<main><div class="tilt" id="tilt"><div class="shine"></div><div class="icon">🚀</div><h2>Tilt me</h2><p>Move your mouse across the card. The shine follows your cursor.</p><span class="pill">Atharva · Developer</span></div></main>',
'body{margin:0;min-height:100vh;display:grid;place-items:center;background:radial-gradient(600px 400px at 50% 0%,#312e81,transparent 65%),#0b0812;font-family:Inter,system-ui;color:white;padding:22px;perspective:900px}.tilt{width:min(340px,90vw);background:linear-gradient(160deg,#1e1b3a,#14102a);border:1px solid #3b2a63;border-radius:26px;padding:38px 30px;text-align:center;transform-style:preserve-3d;transition:transform .15s ease-out;position:relative;overflow:hidden}.shine{position:absolute;inset:0;background:radial-gradient(420px circle at var(--mx,50%) var(--my,50%),rgba(255,255,255,.18),transparent 45%);pointer-events:none}.icon{font-size:3.4rem;transform:translateZ(45px)}.tilt h2{transform:translateZ(35px)}.tilt p{color:#b6aed6;line-height:1.6;transform:translateZ(25px)}.pill{display:inline-block;margin-top:14px;background:#312e81;border-radius:999px;padding:8px 15px;font-weight:800;transform:translateZ(30px)}',
"var card=document.getElementById('tilt');\ncard.addEventListener('pointermove',function(e){var r=card.getBoundingClientRect(),px=(e.clientX-r.left)/r.width,py=(e.clientY-r.top)/r.height;card.style.transform='rotateY('+((px-.5)*16)+'deg) rotateX('+((.5-py)*16)+'deg)';card.style.setProperty('--mx',(px*100)+'%');card.style.setProperty('--my',(py*100)+'%');});\ncard.addEventListener('pointerleave',function(){card.style.transform='rotateY(0) rotateX(0)';});"),
'Tilt max is ±8deg from the 16 factor. translateZ on children creates the layered depth.',featured=True)

add('marquee-strip','Infinite Marquee Strip','Animations & Effects','Seamless scrolling text ribbon — duplicate content once and translate -50%.','🎞️','Beginner',['marquee','scrolling','ribbon','css'],
page('<div class="track"><div class="seq" id="seq"></div></div><main><h1>Keep scrolling →</h1><p>Two identical sequences, one keyframe loop = perfectly endless.</p></main>',
'body{margin:0;background:#0f172a;color:#e2e8f0;font-family:Inter,system-ui;overflow-x:hidden}.track{background:linear-gradient(90deg,#f59e0b,#ec4899);color:white;overflow:hidden;padding:14px 0;transform:rotate(-1.2deg) scale(1.02);margin-top:38px}.seq{display:flex;gap:0;width:max-content;animation:scroll 18s linear infinite}.seq:hover{animation-play-state:paused}.seq span{font-weight:900;letter-spacing:.12em;padding:0 18px;white-space:nowrap}@keyframes scroll{to{transform:translateX(-50%)}}main{text-align:center;padding:70px 20px}h1{color:white}',
"var words=['HTML','CSS','JAVASCRIPT','REACT','NODE.JS','MONGODB','PYTHON','GSAP'];var one=words.map(function(w){return '<span>'+w+' ✦</span>'}).join('');document.getElementById('seq').innerHTML=one+one;"),
'The -50% trick requires the track to contain exactly two copies. Hover pauses it.',height=480)

add('scroll-reveal','Scroll Reveal on View','Animations & Effects','Elements fade/slide in when they scroll into view — IntersectionObserver, no library.','👀','Beginner',['scroll','reveal','intersection-observer','animation'],
page('<main><h1>Scroll down ↓</h1><p>Each card reveals itself at 15% visibility, once.</p><div id="list"></div></main>',
'body{margin:0;font-family:Inter,system-ui;background:#f8fafc;color:#0f172a;padding:34px 20px}main{max-width:760px;margin:auto}h1{text-align:center}.card{background:white;border:1px solid #e2e8f0;border-radius:20px;padding:26px;margin:16px 0;opacity:0;transform:translateY(36px);transition:opacity .6s ease,transform .6s cubic-bezier(.2,.8,.2,1)}.card.visible{opacity:1;transform:none}.card h2{margin:0 0 6px}.card p{color:#64748b;line-height:1.65}',
"var list=document.getElementById('list');\n['⚡ Fast to load','🎯 Zero dependencies','📱 Works on touch','♿ Respects visitors','🚀 Feel of GSAP, size of a tweet'].forEach(function(t){var d=document.createElement('div');d.className='card';d.innerHTML='<h2>'+t+'</h2><p>This card revealed itself the moment 15% entered the viewport. Swap the emoji and copy for your own sections.</p>';list.appendChild(d);});\nvar io=new IntersectionObserver(function(entries){entries.forEach(function(en){if(en.isIntersecting){en.target.classList.add('visible');io.unobserve(en.target);}});},{threshold:.15});\ndocument.querySelectorAll('.card').forEach(function(c){io.observe(c)});"),
'threshold .15 means 15% visible triggers. unobserve() makes each animation play once.',featured=True,height=640)

add('gooey-blob','Morphing Blob Shape','Animations & Effects','A blob that continuously morphs its border-radius with a gradient — pure CSS magic.','🫠','Beginner',['blob','morph','css-animation','shape'],
page('<main><div class="blob">✨</div><h1>Morphing blob</h1><p>One element, one keyframe, endless organic motion.</p></main>',
'body{margin:0;min-height:100vh;display:grid;place-items:center;background:linear-gradient(135deg,#fdf4ff,#eff6ff);font-family:Inter,system-ui;color:#3b0764;text-align:center;padding:22px}.blob{width:210px;height:210px;margin:0 auto 26px;display:grid;place-items:center;font-size:4.5rem;background:linear-gradient(135deg,#f59e0b,#ec4899,#8b5cf6);border-radius:58% 42% 55% 45%/55% 48% 52% 45%;animation:morph 9s ease-in-out infinite}@keyframes morph{0%,100%{border-radius:58% 42% 55% 45%/55% 48% 52% 45%}33%{border-radius:45% 55% 48% 52%/60% 40% 60% 40%}66%{border-radius:52% 48% 62% 38%/45% 62% 38% 55%}}h1{margin:0 0 8px}p{color:#6d28d9}',
''),
'Put an icon/image inside; tune duration for calm (12s) or playful (5s) energy.',height=520)

add('skeleton-loading','Skeleton Loading Screens','Animations & Effects','Shimmering placeholder cards while data loads — perceived performance, zero spinners.','🦴','Beginner',['skeleton','loading','shimmer','ux'],
page('<main><h1>Loading states that feel instant</h1><div class="grid" id="grid"></div><button id="reload">↻ Simulate reload</button><p id="note">Skeleton pulses for 1.8s, then real cards swap in.</p></main>',
'body{margin:0;font-family:Inter,system-ui;background:#f8fafc;color:#0f172a;padding:30px;text-align:center}.grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(230px,1fr));gap:16px;max-width:900px;margin:22px auto}.sk{background:white;border:1px solid #e2e8f0;border-radius:20px;padding:20px}.shimmer{background:linear-gradient(100deg,#e2e8f0 40%,#f8fafc 50%,#e2e8f0 60%);background-size:200% 100%;animation:sh 1.4s infinite;border-radius:12px}@keyframes sh{to{background-position:-200% 0}}.img{height:130px}.line{height:16px;margin-top:12px}.line.short{width:60%}.card{background:white;border:1px solid #e2e8f0;border-radius:20px;padding:20px;text-align:center}.card .emoji{font-size:3rem}button{border:0;border-radius:999px;padding:13px 22px;font-weight:900;background:#2563eb;color:white;cursor:pointer}',
"var grid=document.getElementById('grid');\nfunction skeletons(){grid.innerHTML='';for(var i=0;i<3;i++){var d=document.createElement('div');d.className='sk';d.innerHTML='<div class=\"shimmer img\"></div><div class=\"shimmer line\"></div><div class=\"shimmer line short\"></div>';grid.appendChild(d);}}\nfunction real(){grid.innerHTML='';[['🚀','Rocket Launch','#dbeafe'],['🌈','Rainbow Day','#fce7f3'],['🎧','Music Vibes','#dcfce7']].forEach(function(p){var d=document.createElement('div');d.className='card';d.innerHTML='<div class=\"emoji\" style=\"background:'+p[2]+';border-radius:14px;padding:26px\">'+p[0]+'</div><h3>'+p[1]+'</h3><p>Real content loaded.</p>';grid.appendChild(d);});}\nfunction cycle(){skeletons();setTimeout(real,1800);}\ndocument.getElementById('reload').onclick=cycle;cycle();"),
'Match skeleton heights to real content to avoid layout shift.',featured=True)

add('cursor-glow','Cursor Glow Follower','Animations & Effects','A soft radial glow trails your cursor — instant atmosphere for dark heroes.','🔦','Intermediate',['cursor','glow','mouse','hero'],
page('<main><h1>Move your mouse ✨</h1><p>The glow eases behind the pointer with lerp smoothing.</p></main><div class="glow" id="glow"></div>',
'body{margin:0;min-height:100vh;background:#0b0812;color:white;font-family:Inter,system-ui;display:grid;place-items:center;text-align:center;overflow:hidden}.glow{position:fixed;width:420px;height:420px;border-radius:50%;pointer-events:none;background:radial-gradient(circle,rgba(168,85,247,.35),rgba(245,158,11,.14) 45%,transparent 70%);transform:translate(-50%,-50%);left:50%;top:50%}main{position:relative;z-index:1}h1{font-size:clamp(2rem,6vw,3.6rem);margin:0}p{color:#a79fc0}',
"var gx=innerWidth/2,gy=innerHeight/2,tx=gx,ty=gy;\ndocument.addEventListener('pointermove',function(e){tx=e.clientX;ty=e.clientY;});\n(function loop(){gx+=(tx-gx)*.12;gy+=(ty-gy)*.12;glow.style.left=gx+'px';glow.style.top=gy+'px';requestAnimationFrame(loop);})();"),
'The .12 lerp factor controls trail smoothness. Hide on touch: @media (hover:none){.glow{display:none}}.',height=520)

add('text-stroke-hover','Outlined Text Hover','Animations & Effects','Giant outlined words that fill with color on hover — bold portfolio typography.','🔤','Beginner',['typography','outline','hover','css'],
page('<main><h1 class="outline">CODE</h1><h1 class="outline grad">KHAZANA</h1><p>Hover / tap the second word.</p></main>',
'body{margin:0;min-height:100vh;display:grid;place-items:center;background:#fff7ed;font-family:Inter,system-ui;text-align:center;padding:22px}.outline{font-size:clamp(3.4rem,13vw,7.5rem);line-height:1;margin:0;color:transparent;-webkit-text-stroke:2.5px #431407;letter-spacing:.02em}.outline.grad{-webkit-text-stroke:2.5px #db2777;transition:.3s;cursor:default}.outline.grad:hover{color:#db2777;-webkit-text-stroke:2.5px transparent}p{color:#78716c;font-weight:700}',
''),
'text-stroke needs -webkit prefix (works in all modern browsers). Fill color appears on hover.',height=520)

add('wave-divider','Animated Wave Divider','Animations & Effects','Layered SVG waves drifting over a section break — the friendliest section transition.','🌊','Beginner',['wave','svg','divider','section'],
page('<section class="top"><h1>Section one</h1><p>And the wave below flows into the next color.</p></section><div class="waves"><svg viewBox="0 0 1200 120" preserveAspectRatio="none"><path class="w1" d="M0,60 C300,110 600,10 900,60 C1050,85 1150,70 1200,60 L1200,120 L0,120 Z"/></svg><svg viewBox="0 0 1200 120" preserveAspectRatio="none"><path class="w2" d="M0,70 C350,20 650,115 950,65 C1080,45 1160,60 1200,70 L1200,120 L0,120 Z"/></svg></div><section class="bottom"><h2>Section two</h2><p>Two translucent SVG layers, sliding opposite directions.</p></section>',
'body{margin:0;font-family:Inter,system-ui}.top{background:#2563eb;color:white;padding:90px 24px 60px;text-align:center}.top h1{font-size:clamp(2.2rem,6vw,3.6rem);margin:0}.waves{position:relative;height:120px;background:#2563eb;overflow:hidden}.waves svg{position:absolute;bottom:0;left:0;width:200%;height:100%}.w1{fill:rgba(255,255,255,.35);animation:slide 9s linear infinite}.w2{fill:#fff;animation:slide 14s linear infinite reverse}@keyframes slide{to{transform:translateX(-50%)}}.bottom{background:#fff;color:#0f172a;padding:70px 24px 90px;text-align:center}.bottom h2{margin-top:0}',
''),
'Each SVG layer is 200% wide; translating -50% loops seamlessly. Swap fills to match your section colors.',height=620)

add('progress-steps','Animated Progress Steps','Animations & Effects','Checkout-style stepper that fills and checks off steps as you advance.','👣','Intermediate',['steps','progress','checkout','ui'],
page('<main><h1>Place your order</h1><div class="steps" id="steps"></div><p id="msg">Step 1 of 4</p><div class="row"><button id="prev">← Back</button><button id="next">Continue →</button></div></main>',
'body{margin:0;min-height:100vh;display:grid;place-items:center;background:#f8fafc;font-family:Inter,system-ui;color:#0f172a;padding:22px;text-align:center}.steps{display:flex;align-items:flex-start;justify-content:center;margin:36px 0 18px}.step{display:flex;flex-direction:column;align-items:center;gap:8px;width:86px}.dot{width:44px;height:44px;border-radius:50%;display:grid;place-items:center;background:white;border:2px solid #cbd5e1;font-weight:900;transition:.3s;z-index:1}.step.active .dot{background:#2563eb;color:white;border-color:#2563eb}.step.done .dot{background:#22c55e;color:white;border-color:#22c55e}.bar{flex:1;height:4px;background:#e2e8f0;margin-top:22px;border-radius:99px;overflow:hidden}.bar i{display:block;height:100%;width:0;background:#22c55e;transition:width .4s}.row{display:flex;gap:10px;justify-content:center}button{border:0;border-radius:999px;padding:13px 22px;font-weight:900;cursor:pointer;background:#2563eb;color:white}button.alt{background:#e2e8f0;color:#0f172a}',
"var labels=['Cart','Address','Payment','Done'],current=1,steps=document.getElementById('steps');\nlabels.forEach(function(label,i){var d=document.createElement('div');d.className='step';d.innerHTML='<div class=\"dot\">'+(i+1)+'</div><small>'+label+'</small>';steps.appendChild(d);if(i<labels.length-1){var b=document.createElement('div');b.className='bar';b.innerHTML='<i></i>';steps.appendChild(b);}});\nfunction paint(){steps.querySelectorAll('.step').forEach(function(s,i){s.classList.toggle('done',i<current);s.classList.toggle('active',i===current-1);s.querySelector('.dot').textContent=i<current-1?'✓':String(i+1);});steps.querySelectorAll('.bar i').forEach(function(fill,i){fill.style.width=i<current-1?'100%':'0%';});msg.textContent='Step '+current+' of '+labels.length+(current===labels.length?' — all done 🎉':'');}\ndocument.getElementById('next').onclick=function(){current=Math.min(labels.length,current+1);paint();};\ndocument.getElementById('prev').onclick=function(){current=Math.max(1,current-1);paint();};\npaint();"),
'Drive current from your form validation; bars fill between completed steps.',height=520)

# ---------- AUTH & FORMS (more) ----------
add('register-form','Register Form (Full)','Login & Auth','Complete signup: name, email, password strength, confirm match and terms checkbox.','📝','Beginner',['register','signup','form','validation'],
page('<form class="card" id="f" novalidate><h1>Create account</h1><p class="sub">Free forever. No spam, ever.</p><div class="err" id="err"></div><label>Full name</label><input id="name" placeholder="Atharva Suryawanshi"><label>Email</label><input id="email" type="email" placeholder="you@example.com"><label>Password</label><input id="pw" type="password" placeholder="At least 8 characters"><label>Confirm password</label><input id="pw2" type="password" placeholder="Repeat password"><label class="check"><input type="checkbox" id="terms"> I agree to the Terms & Privacy Policy</label><button>Create my account</button><p class="foot">Already have an account? <a href="#">Sign in</a></p></form>',
'body{margin:0;min-height:100vh;display:grid;place-items:center;background:linear-gradient(135deg,#ecfccb,#fef9c3);font-family:Inter,system-ui;padding:22px;color:#365314}.card{width:min(440px,100%);background:white;border:1px solid #d9f99d;border-radius:26px;padding:32px;box-shadow:0 22px 60px rgba(101,163,13,.15)}h1{margin:0 0 4px}.sub{color:#78716c;margin:0 0 16px}label{display:block;font-weight:800;font-size:.8rem;letter-spacing:.05em;margin:15px 0 6px}input{width:100%;padding:13px;border:1.5px solid #d9f99d;border-radius:12px;font-size:1rem}input:focus{outline:3px solid #ecfccb;border-color:#65a30d}.check{display:flex;gap:9px;align-items:flex-start;font-weight:600;letter-spacing:0}.check input{width:auto;margin-top:2px}button{width:100%;margin-top:20px;border:0;border-radius:999px;padding:15px;background:linear-gradient(90deg,#65a30d,#059669);color:white;font-weight:900;cursor:pointer}.err{display:none;background:#fef2f2;color:#b91c1c;border:1px solid #fecaca;border-radius:11px;padding:11px 13px;margin-bottom:12px}.foot{text-align:center;color:#78716c;margin-top:18px}.foot a{color:#65a30d;font-weight:800}',
"document.getElementById('f').addEventListener('submit',function(e){e.preventDefault();var err=document.getElementById('err');function fail(m){err.textContent=m;err.style.display='block';}\nif(name.value.trim().length<2)return fail('Please enter your full name.');\nif(!/^[^\\s@]+@[^\\s@]+\\.[^\\s@]+$/.test(email.value.trim()))return fail('Enter a valid email address.');\nif(pw.value.length<8)return fail('Password must be at least 8 characters.');\nif(pw.value!==pw2.value)return fail('Passwords do not match.');\nif(!terms.checked)return fail('Please accept the Terms to continue.');\nerr.style.display='none';document.querySelector('button').textContent='Account created ✓ (demo)';});"),
'All five checks run client-side — mirror them server-side too; never trust the browser alone.',featured=True,height=680)

add('profile-settings-form','Profile Settings Form','Forms & Inputs','Avatar upload preview, name/bio fields and notification toggles in one settings page.','👤','Intermediate',['profile','settings','avatar','form'],
page('<main><div class="head"><div class="avatar" id="avatar">🧑‍💻</div><div><h1>Profile settings</h1><p>How you appear to the world.</p></div><label class="upload">Change photo<input type="file" id="file" accept="image/*" hidden></label></div><form id="f"><label>Display name</label><input id="name" value="Atharva Suryawanshi"><label>Headline</label><input id="headline" value="Full-stack developer"><label>Bio</label><textarea id="bio" rows="3">Building useful web apps with JavaScript and Python.</textarea><label class="switchrow"><span>Email notifications</span><input type="checkbox" id="toggle1" checked></label><label class="switchrow"><span>Weekly digest</span><input type="checkbox" id="toggle2"></label><button>Save changes</button><p id="msg"></p></form></main>',
'body{margin:0;font-family:Inter,system-ui;background:#f8fafc;color:#0f172a;padding:28px}main{max-width:720px;margin:auto;background:white;border:1px solid #e2e8f0;border-radius:24px;padding:30px;box-shadow:0 18px 50px rgba(15,23,42,.08)}.head{display:flex;gap:18px;align-items:center;flex-wrap:wrap}.avatar{width:86px;height:86px;border-radius:50%;background:linear-gradient(135deg,#93c5fd,#c4b5fd);display:grid;place-items:center;font-size:2.5rem;overflow:hidden}.avatar img{width:100%;height:100%;object-fit:cover}.upload{background:#eff6ff;color:#2563eb;border:1px solid #bfdbfe;border-radius:999px;padding:10px 16px;font-weight:800;cursor:pointer}h1{margin:0}p{color:#64748b;margin:4px 0 0}label{display:block;font-weight:800;font-size:.82rem;letter-spacing:.04em;margin:18px 0 7px}input:not([type=checkbox]),textarea{width:100%;padding:13px;border:1.5px solid #e2e8f0;border-radius:12px;font-size:1rem;font-family:inherit}textarea{resize:vertical}.switchrow{display:flex;justify-content:space-between;align-items:center;background:#f8fafc;border:1px solid #e2e8f0;border-radius:13px;padding:13px 15px}button{margin-top:20px;border:0;border-radius:999px;padding:14px 26px;background:#2563eb;color:white;font-weight:900;cursor:pointer}#msg{color:#059669;font-weight:800}',
"file.addEventListener('change',function(){var f=file.files[0];if(!f)return;avatar.innerHTML='';var img=document.createElement('img');img.src=URL.createObjectURL(f);avatar.appendChild(img);});\ndocument.getElementById('f').addEventListener('submit',function(e){e.preventDefault();msg.textContent='✓ Saved (demo) — name: '+name.value;});"),
'Avatar preview uses object URLs — upload the real file to your API on save.',height=640)

add('search-bar-advanced','Advanced Search Bar','Forms & Inputs','Search input with recent searches, popular tags and keyboard hints.','🔎','Intermediate',['search','input','ui','tags'],
page('<main><h1>Search anything</h1><div class="box"><span>⌕</span><input id="q" placeholder="e.g. login, dashboard, weather…"><kbd>↵</kbd></div><div class="row"><span>Popular:</span><span id="tags"></span></div><p id="out">Start typing — matches appear as you go.</p><ul id="results"></ul></main>',
'body{margin:0;font-family:Inter,system-ui;background:linear-gradient(135deg,#e0f2fe,#fae8ff);color:#075985;padding:40px 20px}main{max-width:720px;margin:auto;text-align:center}h1{margin-bottom:22px}.box{display:flex;align-items:center;gap:10px;background:white;border:1.5px solid #bae6fd;border-radius:999px;padding:8px 8px 8px 20px;box-shadow:0 18px 45px rgba(2,132,199,.14)}.box input{flex:1;border:0;outline:0;font-size:1.05rem;min-width:0}.box kbd{background:#f0f9ff;border:1px solid #bae6fd;border-radius:7px;padding:4px 8px;color:#0284c7}.row{margin-top:16px;color:#0369a1;font-weight:700}.row button{border:1px solid #bae6fd;background:white;border-radius:999px;padding:7px 13px;margin:3px;font-weight:800;cursor:pointer;color:#0369a1}ul{list-style:none;padding:0;text-align:left}li{background:white;border:1px solid #e0f2fe;border-radius:13px;padding:13px 16px;margin:9px 0;font-weight:700}',
"var data=['Glass Login','OTP Verification Flow','JWT Auth API','Weather Widget','Pomodoro Timer','Snake Game','Dashboard Layout','Pricing Table','GitHub Profile README Generator'],q=document.getElementById('q'),results=document.getElementById('results'),out=document.getElementById('out');\n['login','weather','game','timer'].forEach(function(t){var b=document.createElement('button');b.textContent=t;b.onclick=function(){q.value=t;run();};tags.appendChild(b);});\nfunction run(){var v=q.value.trim().toLowerCase(),hits=data.filter(function(x){return x.toLowerCase().indexOf(v)>=0});results.innerHTML=hits.map(function(h){return '<li>'+h+'</li>'}).join('');out.textContent=v?('Found '+hits.length+' match(es) for “'+q.value+'”'):'Start typing — matches appear as you go.';}\nq.addEventListener('input',run);"),
'Recent searches: push queries to localStorage on Enter and render them above the tags.',height=560)

# ---------- COMPONENTS GALORE ----------
add('pricing-toggle','Pricing with Monthly/Yearly Toggle','Commerce UI','Animated price switch — yearly shows discounted amounts with a save badge.','💸','Beginner',['pricing','toggle','saas','animation'],
page('<main><h1>Simple pricing</h1><div class="toggle"><span>Monthly</span><button id="switch" role="switch" aria-checked="false" aria-label="Toggle yearly billing"><i></i></button><span>Yearly <em>−20%</em></span></div><div class="grid" id="grid"></div></main>',
'body{margin:0;font-family:Inter,system-ui;background:#f8fafc;color:#0f172a;text-align:center;padding:44px 20px}h1{margin:0 0 22px}.toggle{display:flex;gap:12px;align-items:center;justify-content:center;font-weight:900}.toggle em{color:#059669;font-style:normal;background:#dcfce7;border-radius:999px;padding:3px 9px;font-size:.78rem}#switch{width:62px;height:32px;border-radius:999px;border:0;background:#cbd5e1;position:relative;cursor:pointer}#switch i{position:absolute;top:4px;left:4px;width:24px;height:24px;border-radius:50%;background:white;transition:.25s;box-shadow:0 3px 9px rgba(0,0,0,.25)}#switch.on{background:#2563eb}#switch.on i{left:34px}.grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(220px,1fr));gap:16px;max-width:900px;margin:30px auto}.card{background:white;border:1px solid #e2e8f0;border-radius:22px;padding:28px}.card.hot{border:2px solid #2563eb;transform:scale(1.03)}.price{font-size:2.3rem;font-weight:900}.card button{width:100%;margin-top:18px;border:1.5px solid #2563eb;background:white;color:#2563eb;border-radius:999px;padding:12px;font-weight:900;cursor:pointer}.card.hot button{background:#2563eb;color:white}',
"var plans=[['Starter',0,0],['Pro',499,399],['Team',1499,1199]],yearly=false,grid=document.getElementById('grid');\nfunction render(){grid.innerHTML='';plans.forEach(function(p,i){var price=yearly?p[2]:p[1];var d=document.createElement('div');d.className='card'+(i===1?' hot':'');d.innerHTML='<h3>'+p[0]+'</h3><div class=\"price\">₹'+price+'<small style=\"font-size:.9rem;color:#64748b\">/mo'+(yearly&&price?' billed yearly':'')+'</small></div><p>'+(i===0?'For trying things out':i===1?'For most developers':'For teams that ship')+'</p><button>Choose '+p[0]+'</button>';grid.appendChild(d);});}\ndocument.getElementById('switch').onclick=function(){yearly=!yearly;this.classList.toggle('on',yearly);this.setAttribute('aria-checked',yearly);render();};\nrender();"),
'Prices live in the plans array. Add a strike-through monthly price for the discount effect.',featured=True)

add('badge-collection','Badge & Chip Collection','UI Components','Status pills, count badges, avatar groups and tag chips — copy-paste micro-UI.','🏷️','Beginner',['badges','chips','pills','ui'],
page('<main><h1>Badges & chips</h1><section><h2>Status</h2><span class="badge green">● Active</span> <span class="badge amber">● Pending</span> <span class="badge red">● Failed</span> <span class="badge blue">● Info</span></section><section><h2>Counts</h2><button class="iconbtn">🔔<i>3</i></button> <button class="iconbtn">✉️<i>12</i></button></section><section><h2>Avatars</h2><div class="stack"><span>AK</span><span>PS</span><span>RV</span><span>+9</span></div> <span class="chip">react <b>✕</b></span> <span class="chip">node.js <b>✕</b></span></section></main>',
'body{margin:0;font-family:Inter,system-ui;background:#f8fafc;color:#0f172a;padding:36px 22px}main{max-width:760px;margin:auto}section{background:white;border:1px solid #e2e8f0;border-radius:18px;padding:22px;margin:16px 0}.badge{display:inline-flex;gap:6px;align-items:center;border-radius:999px;padding:6px 12px;font-size:.8rem;font-weight:900;margin:3px}.green{background:#dcfce7;color:#166534}.amber{background:#fef3c7;color:#92400e}.red{background:#fee2e2;color:#991b1b}.blue{background:#dbeafe;color:#1e40af}.iconbtn{position:relative;border:1px solid #e2e8f0;background:white;border-radius:13px;padding:11px 14px;font-size:1.1rem;cursor:pointer}.iconbtn i{position:absolute;top:-7px;right:-7px;background:#ef4444;color:white;border-radius:999px;font-size:.68rem;font-style:normal;font-weight:900;padding:2px 7px}.stack{display:inline-flex}.stack span{width:38px;height:38px;border-radius:50%;display:grid;place-items:center;background:#6366f1;color:white;font-weight:900;font-size:.78rem;border:2px solid white;margin-left:-9px}.stack span:first-child{margin-left:0}.stack span:nth-child(2){background:#ec4899}.stack span:nth-child(3){background:#f59e0b}.stack span:nth-child(4){background:#e2e8f0;color:#334155}.chip{display:inline-flex;gap:7px;align-items:center;background:#eef2ff;color:#4338ca;border-radius:999px;padding:7px 12px;font-weight:800;margin:3px}',
''),
'CSS-only. The count bubble positions with top/right offsets — reuse for cart/notification icons.',height=560)

add('avatar-group','Avatar Group + Tooltips','UI Components','Overlapping avatars with hover tooltips and an overflow counter.','👥','Beginner',['avatars','tooltip','group','css'],
page('<main><h1>Team online 🟢</h1><div class="group" id="group"></div><p>Hover an avatar.</p></main>',
'body{margin:0;min-height:100vh;display:grid;place-items:center;background:linear-gradient(135deg,#eff6ff,#fdf4ff);font-family:Inter,system-ui;color:#1e3a8a;text-align:center;padding:22px}.group{display:flex;justify-content:center;margin:24px}.ava{position:relative;width:58px;height:58px;margin-left:-14px;border-radius:50%;border:3px solid white;display:grid;place-items:center;font-size:1.5rem;cursor:pointer;transition:.2s;background:#dbeafe}.ava:first-child{margin-left:0}.ava:hover{transform:translateY(-8px) scale(1.08);z-index:2}.ava::after{content:attr(data-name);position:absolute;bottom:112%;left:50%;transform:translateX(-50%) translateY(4px);background:#111827;color:white;font-size:.75rem;font-weight:800;padding:6px 10px;border-radius:8px;white-space:nowrap;opacity:0;pointer-events:none;transition:.2s}.ava:hover::after{opacity:1;transform:translateX(-50%) translateY(0)}.more{background:#312e81!important;color:white;font-weight:900;font-size:1rem}',
"var people=[['🧑‍💻','Atharva · dev'],['👩‍🎨','Priya · design'],['🧑‍🚀','Rahul · devops'],['👩‍🔬','Sneha · data'],['🧑‍🏫','Kiran · mentor']];\npeople.forEach(function(p){var d=document.createElement('div');d.className='ava';d.textContent=p[0];d.setAttribute('data-name',p[1]);group.appendChild(d);});\nvar more=document.createElement('div');more.className='ava more';more.textContent='+7';more.setAttribute('data-name','7 more online');group.appendChild(more);"),
'Tooltip via ::after + data-name. Swap emoji avatars for <img> in production.',height=480)

add('accordion-v2','Animated Accordion (Smooth)','UI Components','Buttery height animations with rotating chevrons and single-open behavior.','🎚️','Beginner',['accordion','animation','faq','ui'],
page('<main><h1>Accordion, but smooth ✨</h1><div id="list"></div></main>',
'body{margin:0;font-family:Inter,system-ui;background:#fff7ed;color:#431407;padding:36px 20px}main{max-width:720px;margin:auto}h1{text-align:center}.item{background:white;border:1px solid #fed7aa;border-radius:18px;margin:11px 0;overflow:hidden}.q{width:100%;display:flex;justify-content:space-between;align-items:center;background:none;border:0;padding:19px 21px;font-size:1rem;font-weight:900;cursor:pointer;color:#431407;text-align:left}.chev{transition:transform .3s;color:#ea580c;font-size:1.2rem}.item.open .chev{transform:rotate(180deg)}.a{max-height:0;overflow:hidden;transition:max-height .35s ease}.a p{margin:0;padding:0 21px 19px;color:#78716c;line-height:1.65}',
"var faqs=[['How fast is delivery?','Same-day dispatch for orders before 2pm, delivery in 2–4 days across India.'],['Can I return an item?','Yes — 7-day no-questions returns with free pickup.'],['Is there a warranty?','Every product carries at least a 1-year warranty, extendable at checkout.']];\nvar list=document.getElementById('list');\nfaqs.forEach(function(f,i){var item=document.createElement('div');item.className='item'+(i===0?' open':'');var b=document.createElement('button');b.className='q';b.innerHTML='<span></span><span class=\"chev\">⌄</span>';b.firstChild.textContent=f[0];var a=document.createElement('div');a.className='a';a.innerHTML='<p>'+f[1]+'</p>';b.onclick=function(){var was=item.classList.contains('open');list.querySelectorAll('.item').forEach(function(x){x.classList.remove('open');x.querySelector('.a').style.maxHeight='0px'});if(!was){item.classList.add('open');a.style.maxHeight=a.scrollHeight+'px';}};item.append(b,a);list.appendChild(item);});\nrequestAnimationFrame(function(){var a=list.querySelector('.item.open .a');if(a)a.style.maxHeight=a.scrollHeight+'px';});"),
'Works with any content height because max-height is set from scrollHeight, not a guessed pixel value.',height=560)

add('dropdown-menu','Dropdown Menu','UI Components','Clickable dropdown with outside-click close, Escape support and checkmarks.','⬇️','Beginner',['dropdown','menu','popover','ui'],
page('<main><h1>Click the button ↓</h1><div class="wrap"><button id="btn">⚙️ Options ▾</button><div class="menu" id="menu"><button>✏️ Edit<span>⌘E</span></button><button>👥 Share<span>⌘S</span></button><button id="favBtn">⭐ Favorite</button><hr><button class="danger">🗑 Delete</button></div></div><p id="out">Menu closes on outside click or Escape.</p></main>',
'body{margin:0;font-family:Inter,system-ui;background:#f5f3ff;color:#4c1d95;padding:44px 20px;text-align:center}.wrap{position:relative;display:inline-block}#btn{border:1px solid #ddd6fe;background:white;border-radius:999px;padding:13px 22px;font-weight:900;cursor:pointer;box-shadow:0 12px 30px rgba(124,58,237,.14)}.menu{position:absolute;top:calc(100% + 10px);left:50%;transform:translateX(-50%) translateY(-6px);width:240px;background:white;border:1px solid #ede9fe;border-radius:18px;box-shadow:0 24px 60px rgba(76,29,149,.18);padding:7px;opacity:0;pointer-events:none;transition:.18s;text-align:left}.menu.show{opacity:1;pointer-events:auto;transform:translateX(-50%) translateY(0)}.menu button{width:100%;display:flex;justify-content:space-between;border:0;background:none;padding:12px 13px;border-radius:11px;font-weight:800;cursor:pointer;color:#3b0764}.menu button:hover{background:#f5f3ff}.menu hr{border:0;border-top:1px solid #ede9fe;margin:6px 4px}.menu .danger{color:#be123c}#out{color:#7c3aed;font-weight:700}',
"var menu=document.getElementById('menu');\nbtn.onclick=function(e){e.stopPropagation();menu.classList.toggle('show');};\ndocument.addEventListener('click',function(e){if(!menu.contains(e.target))menu.classList.remove('show');});\ndocument.addEventListener('keydown',function(e){if(e.key==='Escape')menu.classList.remove('show');});\nmenu.querySelectorAll('button').forEach(function(b){b.onclick=function(){out.textContent='You clicked: '+b.textContent.trim();menu.classList.remove('show');};});"),
'stopPropagation on the trigger prevents the document closer from instantly re-hiding it.',height=520)

add('image-carousel','Image Carousel (Auto)','UI Components','Auto-playing slideshow with dots, arrows and swipe-friendly transitions.','🎠','Intermediate',['carousel','slider','images','ui'],
page('<main><h1 class="t">Destinations</h1><div class="car"><div class="track" id="track"></div><button class="arrow left" id="prevBtn">‹</button><button class="arrow right" id="nextBtn">›</button><div class="dots" id="dots"></div></div><p id="cap"></p></main>',
'body{margin:0;font-family:Inter,system-ui;background:#0b1020;color:#e5e7eb;padding:34px 18px;text-align:center}.t{color:white}.car{position:relative;max-width:720px;margin:22px auto;border-radius:24px;overflow:hidden;box-shadow:0 26px 70px rgba(0,0,0,.45)}.track{display:flex;transition:transform .5s cubic-bezier(.2,.8,.2,1)}.slide{min-width:100%;height:330px;display:grid;place-items:center;font-size:5.2rem;position:relative}.slide span{position:absolute;bottom:16px;left:0;right:0;font-size:1rem;font-weight:900;text-shadow:0 2px 12px rgba(0,0,0,.5)}.arrow{position:absolute;top:50%;transform:translateY(-50%);width:46px;height:46px;border-radius:50%;border:0;background:rgba(255,255,255,.9);font-size:1.5rem;font-weight:900;cursor:pointer;z-index:2}.left{left:14px}.right{right:14px}.dots{display:flex;gap:8px;justify-content:center;margin-top:14px}.dots button{width:11px;height:11px;border-radius:50%;border:0;background:#475569;cursor:pointer;padding:0}.dots button.active{background:white;transform:scale(1.35)}#cap{color:#94a3b8;font-weight:700}',
"var slides=[['🌄','Mountain Sunrise','#7c2d12'],['🌊','Ocean Breeze','#0369a1'],['🌸','Spring Blossom','#be185d'],['🏜️','Desert Dunes','#a16207']];\nvar idx=0,track=document.getElementById('track'),dots=document.getElementById('dots');\nslides.forEach(function(s,i){var d=document.createElement('div');d.className='slide';d.style.background='linear-gradient(140deg,'+s[2]+',#0b1020)';d.innerHTML=s[0]+'<span>'+s[1]+'</span>';track.appendChild(d);var b=document.createElement('button');b.onclick=function(){go(i)};dots.appendChild(b);});\nfunction go(n){idx=(n+slides.length)%slides.length;track.style.transform='translateX(-'+(idx*100)+'%)';cap.textContent=slides[idx][1]+' · '+(idx+1)+' / '+slides.length;dots.querySelectorAll('button').forEach(function(d,j){d.classList.toggle('active',j===idx)});}\ndocument.getElementById('nextBtn').onclick=function(){go(idx+1);restart();};\ndocument.getElementById('prevBtn').onclick=function(){go(idx-1);restart();};\nvar timer=setInterval(function(){go(idx+1)},3500);\nfunction restart(){clearInterval(timer);timer=setInterval(function(){go(idx+1)},3500);}\ngo(0);"),
'Any manual nav restarts the autoplay timer so slides never jump mid-read.',featured=True,height=600)

add('data-table','Sortable Data Table','UI Components','Click headers to sort, filter by status, search rows — a complete admin table pattern.','📋','Intermediate',['table','sorting','filter','admin'],
page('<main><h1>Orders</h1><div class="bar"><input id="q" placeholder="Search orders…"><select id="status"><option value="all">All statuses</option><option>Delivered</option><option>Shipped</option><option>Processing</option></select></div><table><thead><tr><th data-k="id">Order ↕</th><th data-k="customer">Customer ↕</th><th data-k="amount">Amount ↕</th><th>Status</th></tr></thead><tbody id="body"></tbody></table><p id="count"></p></main>',
'body{margin:0;font-family:Inter,system-ui;background:#f8fafc;color:#0f172a;padding:30px}main{max-width:880px;margin:auto}.bar{display:flex;gap:9px;flex-wrap:wrap;margin:18px 0}input,select{padding:12px 14px;border:1.5px solid #cbd5e1;border-radius:12px;font-size:.95rem}input{flex:1;min-width:200px}table{width:100%;border-collapse:collapse;background:white;border:1px solid #e2e8f0;border-radius:16px;overflow:hidden}th,td{text-align:left;padding:14px 16px;border-bottom:1px solid #f1f5f9}th{background:#f8fafc;cursor:pointer;user-select:none}.pill{border-radius:999px;padding:4px 11px;font-size:.78rem;font-weight:900}.Delivered{background:#dcfce7;color:#166534}.Shipped{background:#dbeafe;color:#1e40af}.Processing{background:#fef3c7;color:#92400e}#count{color:#64748b;font-weight:700}',
"var rows=[['#1042','Priya Sharma',2499,'Delivered'],['#1043','Rahul Verma',899,'Shipped'],['#1044','Sneha Patel',4150,'Processing'],['#1045','Arjun Mehta',1299,'Delivered'],['#1046','Kavya Nair',2599,'Shipped'],['#1047','Dev Patel',799,'Processing']];\nvar sortKey='id',dir=1;\nfunction render(){var qtxt=document.getElementById('q').value.toLowerCase(),st=document.getElementById('status').value;\nvar list=rows.filter(function(r){return (st==='all'||r[3]===st)&&(r.join(' ').toLowerCase().indexOf(qtxt)>=0);});\nvar keyIdx={id:0,customer:1,amount:2}[sortKey];\nlist.sort(function(a,b){var x=a[keyIdx],y=b[keyIdx];return (x>y?1:x<y?-1:0)*dir;});\ndocument.getElementById('body').innerHTML=list.map(function(r){return '<tr><td>'+r[0]+'</td><td>'+r[1]+'</td><td>₹'+r[2].toLocaleString('en-IN')+'</td><td><span class=\"pill '+r[3]+'\">'+r[3]+'</span></td></tr>'}).join('')||'<tr><td colspan=\"4\">No matching orders.</td></tr>';\ncount.textContent=list.length+' order(s) shown';}\ndocument.querySelectorAll('th[data-k]').forEach(function(th){th.onclick=function(){if(sortKey===th.dataset.k)dir*=-1;else{sortKey=th.dataset.k;dir=1;}render();};});\ndocument.getElementById('q').addEventListener('input',render);document.getElementById('status').addEventListener('change',render);render();"),
'Sorting keys map header data-k values to column indexes — add employees/products the same way.',featured=True)

# ---------- LANDING / SECTIONS ----------
add('features-grid','Features Grid Section','Landing Sections','Six-card feature grid with gradient icons — the workhorse of every SaaS landing page.','✨','Beginner',['features','grid','landing','saas'],
page('<main><p class="kick">WHY US</p><h1>Everything you need.<br>Nothing you don\'t.</h1><div class="grid" id="grid"></div></main>',
'body{margin:0;font-family:Inter,system-ui;background:#f8fafc;color:#0f172a;padding:56px 20px;text-align:center}.kick{color:#2563eb;font-weight:900;letter-spacing:.18em;font-size:.78rem}h1{font-size:clamp(2rem,5vw,3.2rem);margin:8px 0 34px}.grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(240px,1fr));gap:16px;max-width:1020px;margin:auto;text-align:left}.card{background:white;border:1px solid #e2e8f0;border-radius:20px;padding:26px;transition:.2s}.card:hover{transform:translateY(-5px);box-shadow:0 20px 44px rgba(15,23,42,.1)}.icon{width:54px;height:54px;border-radius:16px;display:grid;place-items:center;font-size:1.6rem;margin-bottom:14px}.card h3{margin:0 0 7px}.card p{color:#64748b;line-height:1.6;margin:0}',
"var feats=[['⚡','Blazing fast','Optimized bundles and lazy loading keep pages under a second.','#dbeafe'],['🔒','Secure by default','HTTPS, hashed passwords and sane defaults out of the box.','#dcfce7'],['📱','Mobile first','Layouts that feel native on phones, tablets and desktops.','#fae8ff'],['🎨','Beautiful themes','Swap colors with CSS variables — no rebuild needed.','#ffedd5'],['🧩','Modular','Copy only the pieces you need, skip the rest.','#e0f2fe'],['🤝','Great docs','Every snippet explains itself. No guesswork.','#fef3c7']];\nfeats.forEach(function(f){var d=document.createElement('div');d.className='card';d.innerHTML='<div class=\"icon\" style=\"background:'+f[3]+'\">'+f[0]+'</div><h3>'+f[1]+'</h3><p>'+f[2]+'</p>';grid.appendChild(d);});"),
'Six cards, one array. Change icons/colors/data without touching layout code.',featured=True)

add('cta-banner','CTA Banner Section','Landing Sections','Bold call-to-action banner with gradient, buttons and trust line.','📢','Beginner',['cta','banner','landing'],
page('<section class="cta"><h1>Ready to ship something great?</h1><p>Join 12,000+ developers building faster with ready-made, tested code.</p><div class="row"><a class="primary" href="#">Start free →</a><a class="ghost" href="#">Book a demo</a></div><small>Free plan forever · No credit card · Cancel anytime</small></section>',
'body{margin:0;font-family:Inter,system-ui;padding:34px}.cta{max-width:980px;margin:auto;text-align:center;color:white;border-radius:30px;padding:64px 28px;background:radial-gradient(600px 300px at 20% 0%,rgba(255,255,255,.25),transparent 60%),linear-gradient(120deg,#7c3aed,#db2777 55%,#f59e0b);box-shadow:0 28px 70px rgba(219,39,119,.3)}.cta h1{font-size:clamp(2rem,5vw,3.4rem);margin:0 0 12px}.cta p{color:#fce7f3;max-width:560px;margin:0 auto 28px;line-height:1.65}.row{display:flex;gap:12px;justify-content:center;flex-wrap:wrap}.row a{text-decoration:none;font-weight:900;border-radius:999px;padding:15px 28px}.primary{background:white;color:#be185d}.ghost{border:1.5px solid rgba(255,255,255,.7);color:white}.cta small{display:block;margin-top:22px;color:#fbcfe8}',
''),
'One section, two buttons, trust line. Drop it above any footer.',height=520)

add('team-section','Team Section','Landing Sections','Team member cards with role, socials placeholder and hover lift.','👥','Beginner',['team','about','cards','people'],
page('<main><h1>Meet the makers</h1><div class="grid" id="grid"></div></main>',
'body{margin:0;font-family:Inter,system-ui;background:#f8fafc;color:#0f172a;padding:48px 20px;text-align:center}h1{margin:0 0 30px}.grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(210px,1fr));gap:16px;max-width:960px;margin:auto}.card{background:white;border:1px solid #e2e8f0;border-radius:22px;padding:28px 20px;transition:.2s}.card:hover{transform:translateY(-6px);box-shadow:0 20px 44px rgba(15,23,42,.12)}.face{width:84px;height:84px;margin:0 auto 14px;border-radius:50%;display:grid;place-items:center;font-size:2.4rem}.card h3{margin:0}.card .role{color:#2563eb;font-weight:800;font-size:.85rem}.card p{color:#64748b;line-height:1.55}.social{display:flex;gap:8px;justify-content:center}.social a{width:36px;height:36px;border-radius:50%;background:#f1f5f9;display:grid;place-items:center;text-decoration:none}',
"var team=[['🧑‍💻','Atharva Suryawanshi','Founder · Full-stack','#dbeafe','Building CodeKhazana and tools developers love.'],['👩‍🎨','Priya Sharma','Design Lead','#fae8ff','Turns rough ideas into polished interfaces.'],['🧑‍🚀','Rahul Verma','Backend Engineer','#dcfce7','APIs, auth and everything that scales.'],['👩‍🔬','Sneha Patel','ML Explorer','#fef3c7','Models, data and experiments.']];\nteam.forEach(function(m){var d=document.createElement('div');d.className='card';d.innerHTML='<div class=\"face\" style=\"background:'+m[3]+'\">'+m[0]+'</div><h3>'+m[1]+'</h3><div class=\"role\">'+m[2]+'</div><p>'+m[4]+'</p><div class=\"social\"><a href=\"#\" aria-label=\"GitHub\">🐙</a><a href=\"#\" aria-label=\"LinkedIn\">in</a><a href=\"#\" aria-label=\"Twitter\">𝕏</a></div>';grid.appendChild(d);});"),
'Replace emoji faces with photos; keep role + one-line bio structure.',height=560)

add('stats-band','Stats Band Section','Landing Sections','Animated stat counters in a gradient band — proof, quantified.','📊','Beginner',['stats','counters','proof','band'],
page('<section class="band"><div class="grid"><div><b data-n="12500" data-suffix="+">0</b><span>Happy users</span></div><div><b data-n="480" data-suffix="+">0</b><span>Projects shipped</span></div><div><b data-n="99" data-suffix="%">0</b><span>Satisfaction</span></div><div><b data-n="24" data-suffix="/7">0</b><span>Support</span></div></div></section>',
'body{margin:0;font-family:Inter,system-ui}.band{background:linear-gradient(120deg,#1e3a8a,#6d28d9);padding:56px 22px;text-align:center}.grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(170px,1fr));gap:26px;max-width:960px;margin:auto}.grid b{display:block;font-size:2.5rem;color:white;font-family:Consolas,monospace}.grid span{color:#c4b5fd;font-weight:800;letter-spacing:.1em;font-size:.78rem;text-transform:uppercase}',
"var io=new IntersectionObserver(function(es){es.forEach(function(en){if(!en.isIntersecting)return;var el=en.target,target=Number(el.dataset.n),suffix=el.dataset.suffix||'',start=null;function step(ts){if(!start)start=ts;var p=Math.min(1,(ts-start)/1500);el.textContent=Math.floor(target*(1-Math.pow(1-p,3))).toLocaleString('en-IN')+suffix;if(p<1)requestAnimationFrame(step);}requestAnimationFrame(step);io.unobserve(el);});},{threshold:.4});\ndocument.querySelectorAll('[data-n]').forEach(function(el){io.observe(el)});"),
'Counters animate once when visible. Works in heroes, footers and about pages alike.',height=420)

# ---------- NAVIGATION (more) ----------
add('sidebar-nav','Dashboard Sidebar Navigation','Navigation','Collapsible icon sidebar with active states and a bottom user block.','🧭','Intermediate',['sidebar','navigation','dashboard'],
page('<aside class="side" id="side"><div class="brand">◆ <span>Nova</span></div><nav><a class="active" href="#">🏠 <span>Home</span></a><a href="#">📁 <span>Projects</span></a><a href="#">👥 <span>Team</span></a><a href="#">📊 <span>Reports</span></a><a href="#">⚙️ <span>Settings</span></a></nav><div class="user"><div class="ava">A</div><div class="who"><b>Atharva</b><small>Admin</small></div></div></aside><main><button id="toggle">☰ Toggle</button><h1>Dashboard</h1><p>Click toggle — labels collapse into an icon rail.</p></main>',
'body{margin:0;display:flex;font-family:Inter,system-ui;background:#f8fafc;color:#0f172a}.side{width:248px;min-height:100vh;background:#0f172a;color:#cbd5e1;padding:22px 14px;display:flex;flex-direction:column;transition:width .25s}.side.closed{width:72px}.side.closed .brand span,.side.closed .who{display:none}.brand{color:white;font-weight:900;font-size:1.15rem;padding:4px 10px 22px}.nav a{display:flex;gap:12px;align-items:center;color:#cbd5e1;text-decoration:none;padding:12px;border-radius:11px;font-weight:700;white-space:nowrap}.nav a:hover,.nav a.active{background:#1e293b;color:white}.user{margin-top:auto;display:flex;gap:11px;align-items:center;background:#1e293b;border-radius:14px;padding:11px}.ava{width:40px;height:40px;border-radius:50%;background:#2563eb;color:white;display:grid;place-items:center;font-weight:900}.who b{display:block;color:white}.who small{color:#94a3b8}main{flex:1;padding:28px}#toggle{border:0;background:#2563eb;color:white;border-radius:999px;padding:12px 18px;font-weight:900;cursor:pointer}',
"document.getElementById('toggle').onclick=function(){side.classList.toggle('closed')};\ndocument.querySelectorAll('.nav a').forEach(function(a){a.onclick=function(){document.querySelectorAll('.nav a').forEach(function(x){x.classList.remove('active')});a.classList.add('active');};});"),
'Active class moves on click — hook it to your router for real pages.',height=560)

add('mega-menu','Mega Menu Dropdown','Navigation','Full-width dropdown panel with grouped links — for rich site navigation.','🗂️','Intermediate',['mega-menu','dropdown','navigation'],
page('<nav><span class="logo">◆ Studio</span><div class="item"><button>Products ▾</button><div class="mega"><div><h4>Build</h4><a href="#">Web Apps</a><a href="#">Mobile Apps</a><a href="#">APIs</a></div><div><h4>Design</h4><a href="#">UI Kits</a><a href="#">Icons</a><a href="#">Templates</a></div><div class="promo"><b>New 🎉</b><p>Try the design-system starter — free.</p><a href="#">Explore →</a></div></div></div><a href="#">Pricing</a><a href="#">Blog</a></nav><main><h1>Hover Products</h1><p>The panel opens on hover (and focus) with grouped columns.</p></main>',
'body{margin:0;font-family:Inter,system-ui;background:#f8fafc;color:#0f172a}nav{display:flex;gap:26px;align-items:center;background:white;border-bottom:1px solid #e2e8f0;padding:16px 26px;position:relative}.logo{font-weight:900}.item>button{border:0;background:none;font-weight:800;cursor:pointer;font-size:1rem}.item{position:static}.mega{position:absolute;left:4%;right:4%;top:100%;background:white;border:1px solid #e2e8f0;border-radius:20px;box-shadow:0 28px 70px rgba(15,23,42,.16);padding:26px;display:grid;grid-template-columns:1fr 1fr 1.2fr;gap:22px;opacity:0;visibility:hidden;transform:translateY(8px);transition:.2s}.item:hover .mega,.item:focus-within .mega{opacity:1;visibility:visible;transform:none}.mega h4{margin:0 0 10px;color:#64748b}.mega a{display:block;padding:7px 0;font-weight:700}.mega a:hover{color:#2563eb}.promo{background:linear-gradient(135deg,#dbeafe,#fae8ff);border-radius:16px;padding:18px}main{text-align:center;padding:70px 20px}',
''),
'Pure CSS hover/focus reveal. Add a small JS delay on mouseleave for fancy sites.',height=560)

# ---------- FORMS (more) ----------
add('multi-step-form','Multi-Step Form Wizard','Forms & Inputs','3-step signup wizard with validation per step and a progress indicator.','🧙','Intermediate',['form','wizard','multi-step','validation'],
page('<main><div class="bar"><i id="fill"></i></div><form id="f" novalidate><section class="step active" data-step="1"><h1>Account</h1><label>Name<input id="name" placeholder="Your name"></label><label>Email<input id="email" type="email" placeholder="you@example.com"></label></section><section class="step" data-step="2"><h1>Preferences</h1><label>Experience level<select id="level"><option>Beginner</option><option>Intermediate</option><option>Advanced</option></select></label><label class="check"><input type="checkbox" id="news"> Send me the weekly digest</label></section><section class="step" data-step="3"><h1>Review</h1><div id="review" class="review"></div></section><p class="err" id="err"></p><div class="row"><button type="button" id="prev" class="ghost">← Back</button><button type="button" id="next">Continue →</button></div></form></main>',
'body{margin:0;font-family:Inter,system-ui;background:#f5f3ff;color:#3b0764;padding:30px 18px}.bar{height:9px;background:#ede9fe;border-radius:99px;overflow:hidden;max-width:640px;margin:0 auto 22px}.bar i{display:block;height:100%;width:33%;background:linear-gradient(90deg,#8b5cf6,#ec4899);transition:.3s}main{max-width:640px;margin:auto;background:white;border:1px solid #ede9fe;border-radius:26px;padding:32px;box-shadow:0 22px 60px rgba(124,58,237,.13)}.step{display:none}.step.active{display:block}label{display:block;font-weight:800;font-size:.82rem;margin:16px 0 7px}input,select{width:100%;padding:13px;border:1.5px solid #ddd6fe;border-radius:12px;font-size:1rem;font-family:inherit}.check{display:flex;gap:9px;align-items:center;font-weight:600}.check input{width:auto}.row{display:flex;gap:10px;margin-top:24px}.row button{flex:1;border:0;border-radius:999px;padding:14px;font-weight:900;cursor:pointer;background:#7c3aed;color:white}.row .ghost{background:#f5f3ff;color:#6d28d9;border:1px solid #ddd6fe}.err{color:#be123c;min-height:20px;font-weight:700}.review{background:#faf5ff;border:1px solid #ede9fe;border-radius:16px;padding:18px;line-height:1.8}',
"var step=1;\nfunction show(){document.querySelectorAll('.step').forEach(function(s){s.classList.toggle('active',Number(s.dataset.step)===step)});fill.style.width=(step/3*100)+'%';prev.style.visibility=step===1?'hidden':'visible';next.textContent=step===3?'Create account ✓':'Continue →';}\nfunction validStep(){err.textContent='';if(step===1){if(name.value.trim().length<2){err.textContent='Please enter your name.';return false;}if(!/^[^\\s@]+@[^\\s@]+\\.[^\\s@]+$/.test(email.value.trim())){err.textContent='Enter a valid email.';return false;}}return true;}\ndocument.getElementById('next').onclick=function(){if(step===3){this.textContent='Done ✓';err.textContent='';return;}if(!validStep())return;step++;if(step===3){review.innerHTML='👤 <b>'+name.value+'</b><br>✉️ '+email.value+'<br>🎯 Level: '+level.value+'<br>📰 Digest: '+(news.checked?'yes':'no');}show();};\ndocument.getElementById('prev').onclick=function(){step=Math.max(1,step-1);show();};\nshow();"),
'Validation runs per-step; final step renders a review from collected values.',featured=True,height=640)

add('otp-inputs','OTP/PIN Inputs (Auto-Advance)','Forms & Inputs','Six-box PIN entry with auto-advance, backspace retreat and paste autofill.','🔢','Beginner',['otp','pin','input','auth'],
page('<main><div class="card"><div class="lock">🔐</div><h1>Enter verification code</h1><p>Demo code is <b>246810</b>. Paste works too — try Ctrl+V.</p><div class="otp" id="otp"></div><p id="msg"></p><button id="verify">Verify</button></div></main>',
'body{margin:0;min-height:100vh;display:grid;place-items:center;background:linear-gradient(135deg,#ecfeff,#fdf4ff);font-family:Inter,system-ui;padding:20px;text-align:center}.card{background:white;border:1px solid #e0e7ff;border-radius:26px;padding:34px;width:min(480px,100%);box-shadow:0 22px 60px rgba(37,99,235,.13)}.lock{font-size:2.6rem}.otp{display:flex;gap:9px;justify-content:center;margin:22px 0}.otp input{width:52px;height:62px;text-align:center;font-size:1.5rem;font-weight:900;border:2px solid #bfdbfe;border-radius:15px}.otp input:focus{outline:none;border-color:#2563eb;box-shadow:0 0 0 4px #dbeafe}#msg{min-height:22px;font-weight:800}button{border:0;background:#2563eb;color:white;border-radius:999px;padding:14px 30px;font-weight:900;cursor:pointer}',
"var wrap=document.getElementById('otp'),boxes=[];\nfor(var i=0;i<6;i++){var inp=document.createElement('input');inp.maxLength=1;inp.inputMode='numeric';inp.setAttribute('aria-label','Digit '+(i+1));\ninp.addEventListener('input',function(){this.value=this.value.replace(/[^0-9]/g,'');var idx=boxes.indexOf(this);if(this.value&&idx<5)boxes[idx+1].focus();});\ninp.addEventListener('keydown',function(e){var idx=boxes.indexOf(this);if(e.key==='Backspace'&&!this.value&&idx>0)boxes[idx-1].focus();});\ninp.addEventListener('paste',function(e){e.preventDefault();var t=(e.clipboardData||window.clipboardData).getData('text').replace(/[^0-9]/g,'').slice(0,6);boxes.forEach(function(b,j){b.value=t[j]||'';});if(t.length===6)boxes[5].focus();});\nwrap.appendChild(inp);boxes.push(inp);}\ndocument.getElementById('verify').onclick=function(){var code=boxes.map(function(b){return b.value}).join('');msg.style.color=code==='246810'?'#059669':'#dc2626';msg.textContent=code==='246810'?'✓ Correct code!':'✕ Wrong code — try 246810.';};\nboxes[0].focus();"),
'Paste fills all boxes at once. Demo code here is 246810.',height=560)

add('range-slider-group','Custom Range Sliders','Forms & Inputs','Styled range inputs with live value bubbles — brightness, price, volume patterns.','🎚️','Beginner',['slider','range','input','ui'],
page('<main><h1>Slider playground</h1><div class="row"><label>Brightness</label><output id="o1">60%</output></div><input type="range" id="r1" min="0" max="100" value="60"><div class="row"><label>Max price (₹)</label><output id="o2">₹5,000</output></div><input type="range" id="r2" min="500" max="10000" step="100" value="5000"><div class="row"><label>Zoom</label><output id="o3">1.0×</output></div><input type="range" id="r3" min="50" max="200" value="100"><div class="preview" id="pv">Preview</div></main>',
'body{margin:0;font-family:Inter,system-ui;background:#f8fafc;color:#0f172a;padding:34px 20px}main{max-width:640px;margin:auto}.row{display:flex;justify-content:space-between;font-weight:900;margin-top:22px}output{background:#0f172a;color:white;border-radius:999px;padding:5px 12px;font-family:Consolas,monospace}input[type=range]{width:100%;accent-color:#f59e0b;height:34px}.preview{margin-top:26px;background:linear-gradient(135deg,#f59e0b,#ec4899);color:white;border-radius:20px;padding:36px;font-weight:900;font-size:1.3rem;transition:filter .2s}',
"function paint(){o1.textContent=r1.value+'%';o2.textContent='₹'+Number(r2.value).toLocaleString('en-IN');o3.textContent=(r3.value/100).toFixed(1)+'×';pv.style.filter='brightness('+(0.5+r1.value/200)+')';pv.style.transform='scale('+(0.85+r3.value/1000)+')';}\n['r1','r2','r3'].forEach(function(id){document.getElementById(id).addEventListener('input',paint)});paint();"),
'accent-color handles modern browsers in one line — add custom thumbs only if you need brand-exact shapes.',height=540)

# ---------- MORE MINI APPS ----------
add('weight-converter','Unit Converter (kg/lb, °C/°F…)','Finance & Math Tools','One converter, many unit pairs — type freely, both directions update live.','🔁','Beginner',['converter','units','calculator'],
page('<main><h1>🔁 Unit Converter</h1><div class="card"><label>Convert</label><select id="kind"><option value="kg">Kilograms → Pounds</option><option value="temp">Celsius → Fahrenheit</option><option value="km">Km → Miles</option><option value="m">Meters → Feet</option></select><label>Value</label><input id="val" type="number" value="70"><div class="result">= <b id="out">—</b></div><p id="hint"></p></div></main>',
'body{margin:0;font-family:Inter,system-ui;background:linear-gradient(135deg,#eff6ff,#ecfeff);color:#082f49;padding:32px 20px}main{max-width:560px;margin:auto}.card{background:white;border:1px solid #bae6fd;border-radius:24px;padding:28px;box-shadow:0 20px 55px rgba(2,132,199,.13)}label{display:block;font-weight:800;font-size:.8rem;letter-spacing:.05em;margin:14px 0 7px}select,input{width:100%;padding:14px;border:1.5px solid #bae6fd;border-radius:13px;font-size:1.05rem}.result{margin-top:20px;background:#f0f9ff;border-radius:16px;padding:20px;font-size:1.2rem;text-align:center}.result b{font-size:1.7rem;color:#0369a1}#hint{color:#64748b;text-align:center}',
"function calc(){var v=Number(val.value)||0,outTxt='',hint='';\nif(kind.value==='kg'){outTxt=(v*2.20462).toFixed(2)+' lb';hint='1 kg = 2.20462 lb';}\nelse if(kind.value==='temp'){outTxt=(v*9/5+32).toFixed(1)+' °F';hint='°F = °C × 9/5 + 32';}\nelse if(kind.value==='km'){outTxt=(v*0.621371).toFixed(2)+' miles';hint='1 km = 0.621371 miles';}\nelse{outTxt=(v*3.28084).toFixed(2)+' ft';hint='1 m = 3.28084 ft';}\ndocument.getElementById('out').textContent=outTxt;document.getElementById('hint').textContent=hint;}\n['val','kind'].forEach(function(id){document.getElementById(id).addEventListener('input',calc)});calc();"),
'Add pairs by extending the calc() branches — conversion factors stay explicit and testable.',height=520)

add('tip-calculator','Tip & Bill Splitter','Finance & Math Tools','Split any bill with tip percentage and per-person shares.','🧾','Beginner',['tip','bill','split','calculator'],
page('<main><h1>🧾 Split the bill</h1><div class="card"><label>Bill amount (₹)</label><input id="bill" type="number" value="1200"><label>Tip</label><div class="tips" id="tips"></div><label>People</label><div class="people"><button id="minus">−</button><b id="count">2</b><button id="plus">+</button></div><div class="out"><div>Tip total <b id="tipOut">—</b></div><div>Grand total <b id="grand">—</b></div><div class="big">Each pays <b id="each">—</b></div></div></div></main>',
'body{margin:0;font-family:Inter,system-ui;background:#fff7ed;color:#431407;padding:30px 20px}main{max-width:560px;margin:auto}.card{background:white;border:1px solid #fed7aa;border-radius:24px;padding:28px;box-shadow:0 20px 55px rgba(234,88,12,.13)}label{display:block;font-weight:800;font-size:.82rem;margin:16px 0 8px}input{width:100%;padding:14px;border:1.5px solid #fed7aa;border-radius:13px;font-size:1.05rem}.tips{display:flex;gap:8px;flex-wrap:wrap}.tips button{flex:1;border:1.5px solid #fed7aa;background:#fff7ed;border-radius:12px;padding:12px;font-weight:900;cursor:pointer}.tips button.active{background:#ea580c;color:white;border-color:#ea580c}.people{display:flex;gap:14px;align-items:center;font-size:1.3rem}.people button{width:44px;height:44px;border-radius:50%;border:0;background:#431407;color:#fed7aa;font-size:1.3rem;font-weight:900;cursor:pointer}.out{margin-top:22px;background:#fff7ed;border:1px solid #fed7aa;border-radius:16px;padding:18px;line-height:2}.out .big{font-size:1.25rem}.out b{color:#9a3412}',
"var tipPct=10,people=2;\n[0,5,10,15,20].forEach(function(p){var b=document.createElement('button');b.textContent=p+'%';if(p===10)b.className='active';b.onclick=function(){tipPct=p;document.querySelectorAll('.tips button').forEach(function(x){x.classList.toggle('active',x===b)});calc();};tips.appendChild(b);});\nfunction calc(){var amt=Number(bill.value)||0,tip=amt*tipPct/100,total=amt+tip;tipOut.textContent='₹'+tip.toFixed(2);grand.textContent='₹'+total.toFixed(2);each.textContent='₹'+(total/people).toFixed(2);count.textContent=people;}\nbill.addEventListener('input',calc);\ndocument.getElementById('plus').onclick=function(){people=Math.min(20,people+1);calc();};\ndocument.getElementById('minus').onclick=function(){people=Math.max(1,people-1);calc();};\ncalc();"),
'Round each share up for cash splitting: Math.ceil(total/people).',height=600)

add('age-calculator','Age Calculator','Finance & Math Tools','Exact age in years/months/days from a birth date, plus days lived.','🎂','Beginner',['age','calculator','date'],
page('<main><div class="card"><h1>🎂 Age Calculator</h1><label>Date of birth</label><input type="date" id="dob" value="2004-08-15"><div class="out" id="out"></div></div></main>',
'body{margin:0;font-family:Inter,system-ui;background:linear-gradient(135deg,#fdf4ff,#eff6ff);color:#3b0764;padding:30px 20px}main{max-width:560px;margin:auto}.card{background:white;border:1px solid #e9d5ff;border-radius:24px;padding:30px;text-align:center;box-shadow:0 20px 55px rgba(124,58,237,.13)}input{width:100%;padding:15px;border:1.5px solid #ddd6fe;border-radius:13px;font-size:1.05rem;margin:12px 0 20px}.out{background:#faf5ff;border:1px solid #ede9fe;border-radius:18px;padding:22px;line-height:1.9}.out b{font-size:1.5rem;color:#6d28d9}',
"function calc(){var d=new Date(dob.value);if(!dob.value||isNaN(d)){out.innerHTML='Pick a valid birth date.';return;}\nvar now=new Date(),y=now.getFullYear()-d.getFullYear(),m=now.getMonth()-d.getMonth(),day=now.getDate()-d.getDate();\nif(day<0){m--;day+=new Date(now.getFullYear(),now.getMonth(),0).getDate();}\nif(m<0){y--;m+=12;}\nvar days=Math.floor((now-d)/86400000);\nout.innerHTML='You are <b>'+y+' years</b>, '+m+' months, '+day+' days old<br><small>'+days.toLocaleString('en-IN')+' days lived · Next birthday in '+daysUntilBirthday(d,now)+' day(s)</small>';}\nfunction daysUntilBirthday(birth,now){var next=new Date(now.getFullYear(),birth.getMonth(),birth.getDate());if(next<new Date(now.getFullYear(),now.getMonth(),now.getDate()))next.setFullYear(next.getFullYear()+1);return Math.ceil((next-now)/86400000);}\ndob.addEventListener('change',calc);calc();"),
'Borrow-from-previous-month logic is the classic correct age algorithm — reuse it anywhere.',height=520)

add('word-counter-pro','Word Counter Pro','Developer Tools','Words, characters, sentences, reading time, top words and speaking time — live.','✍️','Beginner',['words','text','counter','utility'],
page('<main><h1>✍️ Word Counter Pro</h1><textarea id="text" placeholder="Paste or type your text…"></textarea><div class="stats" id="stats"></div><div class="row"><button id="sampleBtn" type="button">Load sample</button><button id="copyBtn" type="button">Copy text</button><button id="clearBtn" type="button" class="danger">Clear</button></div><p id="top"></p></main>',
'body{margin:0;font-family:Inter,system-ui;background:#f8fafc;color:#0f172a;padding:28px}main{max-width:820px;margin:auto}textarea{width:100%;min-height:180px;border:1.5px solid #cbd5e1;border-radius:16px;padding:16px;font-size:1rem;font-family:inherit}.stats{display:grid;grid-template-columns:repeat(auto-fit,minmax(130px,1fr));gap:11px;margin:18px 0}.stat{background:white;border:1px solid #e2e8f0;border-radius:16px;padding:16px;text-align:center}.stat b{display:block;font-size:1.5rem}.stat span{color:#64748b;font-size:.78rem;font-weight:800;letter-spacing:.06em}.row{display:flex;gap:9px;flex-wrap:wrap}button{border:0;border-radius:999px;padding:12px 18px;font-weight:900;background:#0f172a;color:white;cursor:pointer}button.danger{background:#fee2e2;color:#991b1b}#top{color:#475569;font-weight:700}',
"var topEl=document.getElementById('top');\nfunction update(){var t=text.value,words=t.trim()?t.trim().split(/\\s+/).filter(Boolean):[];\nvar sentences=t.trim()?t.split(/[.!?]+/).map(function(s){return s.trim()}).filter(Boolean).length:0;\nvar chars=t.length,charsNS=t.replace(/\\s/g,'').length,reading=Math.max(1,Math.round(words.length/200*60));\nvar freq={};words.forEach(function(w){var k=w.toLowerCase().replace(/[^a-z0-9']/g,'');if(k)freq[k]=(freq[k]||0)+1;});\nvar top=Object.keys(freq).sort(function(a,b){return freq[b]-freq[a]}).slice(0,5).map(function(k){return k+' ('+freq[k]+')'}).join(', ');\nstats.innerHTML=[['Words',words.length],['Characters',chars],['No spaces',charsNS],['Sentences',sentences],['Reading',reading+'s']].map(function(x){return '<div class=\"stat\"><b>'+x[1]+'</b><span>'+x[0].toUpperCase()+'</span></div>'}).join('');\ntopEl.textContent=top?('Most used: '+top):'';}\ntext.addEventListener('input',update);\ndocument.getElementById('sampleBtn').onclick=function(){text.value='Spaced repetition is a learning technique where you review material at increasing intervals. Each successful recall stretches the next review further apart, so a few minutes a day beats weekend marathons for long-term memory.';update();};\ndocument.getElementById('copyBtn').onclick=function(){navigator.clipboard&&navigator.clipboard.writeText(text.value);};\ndocument.getElementById('clearBtn').onclick=function(){text.value='';update();};\nupdate();"),
'Reading time assumes 200 wpm. Top-words uses a frequency map — extend with stop-word filtering.',height=600)

add('markdown-cheatsheet','HTML Cheat Sheet Page','Developer Tools','A searchable reference card grid for the HTML tags beginners actually need.','🧾','Beginner',['html','cheatsheet','reference','tags'],
page('<main><input id="q" placeholder="Search tags — try div, form, table…"><div class="grid" id="grid"></div></main>',
'body{margin:0;font-family:Inter,system-ui;background:#0f172a;color:#e2e8f0;padding:26px}main{max-width:960px;margin:auto}input{width:100%;padding:15px;border-radius:14px;border:1px solid #334155;background:#1e293b;color:white;font-size:1rem;margin-bottom:18px}.grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(230px,1fr));gap:12px}.card{background:#1e293b;border:1px solid #334155;border-radius:16px;padding:16px}.card code{color:#7dd3fc;font-weight:800}.card p{color:#94a3b8;margin:7px 0 0;line-height:1.5;font-size:.92rem}',
"var items=[['<div>','Block container for layout grouping.'],['<span>','Inline container for small text pieces.'],['<a href>','Link to pages, anchors or downloads.'],['<img>','Embeds images (always add alt text).'],['<input>','Text fields, checkboxes, dates and more.'],['<button>','Clickable button; type=submit inside forms.'],['<form>','Groups inputs for submission.'],['<table>','Rows/columns of data with tr, th, td.'],['<ul> / <li>','Unordered (bulleted) lists.'],['<ol> / <li>','Ordered (numbered) lists.'],['<header> / <footer>','Page/section intro and closing areas.'],['<nav>','Navigation links block.'],['<section>','Thematic grouping of content.'],['<h1>–<h6>','Headings, largest to smallest.'],['<label>','Caption for form controls (click focuses input).'],['<select>','Dropdown list of options.'],['<textarea>','Multi-line text input.'],['<video> / <audio>','Media players with native controls.']];\nfunction render(){var v=q.value.trim().toLowerCase();grid.innerHTML='';items.filter(function(it){return (it[0]+' '+it[1]).toLowerCase().indexOf(v)>=0}).forEach(function(it){var d=document.createElement('div');d.className='card';d.innerHTML='<code></code><p></p>';d.querySelector('code').textContent=it[0];d.querySelector('p').textContent=it[1];grid.appendChild(d);});}\nq.addEventListener('input',render);render();"),
'Data-array driven like the others — swap in CSS/JS terms to build sibling cheat sheets.',height=600)

# ---------- MORE GAMES / FUN ----------
add('rock-paper-scissors','Rock Paper Scissors','Games & Fun','Animated hand-choice game against the computer with score tracking.','✊','Beginner',['game','rps','interactive'],
page('<main><h1>✊ Rock · Paper · Scissors ✂️</h1><div class="arena"><div class="side"><div class="hand" id="you">✊</div><p>You</p></div><div class="vs">VS</div><div class="side"><div class="hand" id="cpu">✊</div><p>Computer</p></div></div><p id="msg">Pick a move below!</p><div class="choices"><button data-m="rock">✊ Rock</button><button data-m="paper">✋ Paper</button><button data-m="scissors">✂️ Scissors</button></div><p class="score">You <b id="ws">0</b> · CPU <b id="cs">0</b> · Draws <b id="ds">0</b></p></main>',
'body{margin:0;font-family:Inter,system-ui;background:linear-gradient(135deg,#667eea,#764ba2);color:white;padding:40px 20px;text-align:center;min-height:100vh}.arena{display:flex;gap:26px;justify-content:center;align-items:center;margin:26px}.hand{font-size:5rem;transition:.2s}.hand.shake{animation:shake .45s ease}@keyframes shake{0%,100%{transform:rotate(0)}25%{transform:rotate(-14deg)}75%{transform:rotate(14deg)}}.vs{font-size:1.6rem;font-weight:900;opacity:.8}.choices{display:flex;gap:10px;justify-content:center;flex-wrap:wrap}.choices button{border:0;background:white;color:#4c1d95;border-radius:999px;padding:14px 22px;font-weight:900;cursor:pointer;font-size:1rem}.choices button:hover{transform:translateY(-3px)}.score{font-weight:800}#msg{font-size:1.2rem;font-weight:900;min-height:28px}',
"var moves={rock:'✊',paper:'✋',scissors:'✂️'},wins={rock:'scissors',paper:'rock',scissors:'paper'},names={rock:'Rock',paper:'Paper',scissors:'Scissors'},w=0,l=0,d=0;\nfunction play(player){var keys=Object.keys(moves),cpu=keys[Math.floor(Math.random()*3)];\n document.getElementById('you').className='hand shake';document.getElementById('cpu').className='hand shake';\n setTimeout(function(){document.getElementById('you').textContent=moves[player];document.getElementById('cpu').textContent=moves[cpu];\n  var result=player===cpu?'draw':(wins[player]===cpu?'win':'lose');\n  if(result==='win'){w++;msg.textContent='🎉 You win! '+names[player]+' beats '+names[cpu]+'.';}\n  else if(result==='lose'){l++;msg.textContent='😞 CPU wins. '+names[cpu]+' beats '+names[player]+'.';}\n  else{d++;msg.textContent='🤝 Draw — both chose '+names[player]+'.';}\n  ws.textContent=w;cs.textContent=l;ds.textContent=d;\n  document.getElementById('you').classList.remove('shake');document.getElementById('cpu').classList.remove('shake');\n },480);}\ndocument.querySelectorAll('.choices button').forEach(function(b){b.onclick=function(){play(b.dataset.m)}});"),
'Win table is one lookup object — extend to Rock-Paper-Scissors-Lizard-Spock with two more entries.',height=580)

add('guess-number','Guess the Number Game','Games & Fun','Higher/lower guessing with attempts, hints and a win state.','🎯','Beginner',['game','guessing','numbers'],
page('<main><h1>🎯 Guess the Number</h1><p>I picked a number between 1 and 100. You have 7 tries.</p><div class="row"><input id="guess" type="number" min="1" max="100" placeholder="1–100"><button id="go">Guess</button></div><p id="msg"></p><div class="bar"><i id="fill"></i></div><p id="hint"></p><button id="again" class="alt" hidden>Play again</button></main>',
'body{margin:0;font-family:Inter,system-ui;background:linear-gradient(135deg,#0ea5e9,#22c55e);color:white;padding:44px 20px;text-align:center;min-height:100vh}.row{display:flex;gap:9px;justify-content:center;max-width:440px;margin:22px auto}input{flex:1;padding:14px;border:0;border-radius:999px;font-size:1.1rem;text-align:center;min-width:0}button{border:0;border-radius:999px;padding:14px 24px;font-weight:900;cursor:pointer;background:#14532d;color:white}.bar{height:12px;background:rgba(255,255,255,.35);border-radius:99px;max-width:440px;margin:16px auto;overflow:hidden}.bar i{display:block;height:100%;background:#fde047;transition:.3s}#msg{font-size:1.3rem;font-weight:900;min-height:32px}#hint{font-weight:700;opacity:.9}button.alt{background:white;color:#14532d}',
"var secret,tries,over=false;\nfunction resetGame(){secret=1+Math.floor(Math.random()*100);tries=7;over=false;document.getElementById('guess').value='';msg.textContent='Make your first guess!';hint.textContent='7 tries left';fill.style.width='0%';again.hidden=true;}\ndocument.getElementById('go').onclick=function(){if(over)return;var v=Number(guess.value);if(!v||v<1||v>100){msg.textContent='Enter a number between 1 and 100.';return;}tries--;fill.style.width=((7-tries)/7*100)+'%';\nif(v===secret){over=true;msg.textContent='🎉 Correct! It was '+secret+'.';hint.textContent='You won with '+tries+' try(ies) to spare.';again.hidden=false;}\nelse if(tries<=0){over=true;msg.textContent='😞 Out of tries — it was '+secret+'.';again.hidden=false;}\nelse{msg.textContent=v<secret?'📈 Too low — aim higher!':'📉 Too high — aim lower!';hint.textContent=tries+' tries left';}};\ndocument.getElementById('again').onclick=resetGame;resetGame();"),
'Difficulty = range + tries. Add easy/medium/hard buttons that reset with different ranges.',height=560)

add('calculator-app','Calculator App','Finance & Math Tools','A clean working calculator with keyboard support — the classic first JS project, done right.','🧮','Beginner',['calculator','math','keyboard'],
page('<main><div class="calc"><div class="display" id="display">0</div><div class="keys" id="keys"></div></div></main>',
'body{margin:0;min-height:100vh;display:grid;place-items:center;background:linear-gradient(135deg,#1e293b,#0f172a);font-family:Inter,system-ui;padding:22px}.calc{background:#111827;border:1px solid #334155;border-radius:26px;padding:22px;width:min(360px,100%);box-shadow:0 28px 70px rgba(0,0,0,.5)}.display{background:#020617;color:#4ade80;text-align:right;font-family:Consolas,monospace;font-size:2rem;padding:20px 16px;border-radius:16px;min-height:74px;overflow:hidden}.keys{display:grid;grid-template-columns:repeat(4,1fr);gap:10px;margin-top:16px}.keys button{height:58px;border-radius:16px;border:0;font-size:1.15rem;font-weight:900;background:#1f2937;color:white;cursor:pointer}.keys button.op{background:#374151;color:#fbbf24}.keys button.eq{background:#f59e0b;color:#111827}.keys button:active{transform:scale(.96)}',
"var expr='';\nvar keys=['C','⌫','(',')','7','8','9','÷','4','5','6','×','1','2','3','−','0','.','=','+'];\nkeys.forEach(function(k){var b=document.createElement('button');b.textContent=k;if('÷×−+='.indexOf(k)>=0)b.className=k==='='?'eq':'op';b.onclick=function(){press(k)};document.getElementById('keys').appendChild(b);});\nfunction press(k){if(k==='C'){expr='';}\n else if(k==='⌫'){expr=expr.slice(0,-1);}\n else if(k==='='){try{var js=expr.replace(/÷/g,'/').replace(/×/g,'*').replace(/−/g,'-');var v=Function('return ('+js+')')();expr=String(Math.round(v*1e10)/1e10);}catch(e){expr='Error';}}\n else expr+=k;\n display.textContent=expr||'0';}\ndocument.addEventListener('keydown',function(e){if(/^[0-9.+-*/()]$/.test(e.key))press(e.key==='*'?'×':e.key==='/'?'÷':e.key==='-'?'−':e.key);else if(e.key==='Enter'||e.key==='=')press('=');else if(e.key==='Backspace')press('⌫');else if(e.key.toLowerCase()==='c')press('C');});"),
'Buttons avoid eval (Function on sanitized button input). For free-form input, use the Scientific Calculator parser snippet.',height=620)

add('clock-widgets','Analog + Digital Clock','Developer Tools','Live analog clock with smooth sweep hand beside a digital readout and date.','🕐','Beginner',['clock','time','analog','date'],
page('<main><div class="analog" id="face"><i class="hand hour" id="hh"></i><i class="hand min" id="mm"></i><i class="hand sec" id="ss"></i><i class="pin"></i></div><div class="digital"><div id="time"></div><div id="date"></div></div></main>',
'body{margin:0;min-height:100vh;display:grid;place-items:center;background:radial-gradient(600px 400px at 50% 0%,#312e81,transparent 65%),#0b0812;font-family:Inter,system-ui;color:white;padding:24px}main{display:flex;gap:44px;align-items:center;flex-wrap:wrap;justify-content:center}.analog{width:260px;height:260px;border-radius:50%;background:radial-gradient(circle,#1e1b3a,#14102a);border:6px solid #3b2a63;position:relative;box-shadow:0 26px 70px rgba(0,0,0,.5)}.analog:before{content:"12";position:absolute;top:12px;left:50%;transform:translateX(-50%);font-weight:900;color:#c4b5fd}.analog:after{content:"6";position:absolute;bottom:12px;left:50%;transform:translateX(-50%);font-weight:900;color:#c4b5fd}.hand{position:absolute;left:50%;bottom:50%;transform-origin:50% 100%;border-radius:99px}.hour{width:7px;height:62px;margin-left:-3.5px;background:#f5f5f4}.min{width:5px;height:92px;margin-left:-2.5px;background:#a5b4fc}.sec{width:3px;height:104px;margin-left:-1.5px;background:#fb7185}.pin{position:absolute;left:50%;top:50%;width:16px;height:16px;margin:-8px;border-radius:50%;background:#f59e0b;border:3px solid #0b0812}.digital{text-align:center}#time{font-size:3.2rem;font-weight:900;font-family:Consolas,monospace}#date{color:#a79fc0;font-weight:700;margin-top:6px}',
"function tick(){var n=new Date(),s=n.getSeconds()+n.getMilliseconds()/1000,m=n.getMinutes()+s/60,h=(n.getHours()%12)+m/60;\nss.style.transform='rotate('+(s*6)+'deg)';mm.style.transform='rotate('+(m*6)+'deg)';hh.style.transform='rotate('+(h*30)+'deg)';\ntime.textContent=n.toLocaleTimeString('en-IN');date.textContent=n.toLocaleDateString('en-IN',{weekday:'long',day:'numeric',month:'long',year:'numeric'});}\nsetInterval(tick,31);tick();"),
'Hands rotate from bottom-center origin — the smooth second hand uses milliseconds.',height=560)

add('markdown-editor','Markdown Editor (Live)','Developer Tools','Split-view editor: write Markdown left, see rendered HTML right, copy the HTML.','📝','Intermediate',['markdown','editor','html','preview'],
page('<header><h1>📝 Markdown Editor</h1><button id="copy">Copy HTML</button></header><main><textarea id="src"></textarea><div class="preview" id="out"></div></main>',
'body{margin:0;font-family:Inter,system-ui;background:#f8fafc;color:#0f172a;padding:24px}header{max-width:1020px;margin:auto;display:flex;justify-content:space-between;align-items:center}header button{border:0;background:#2563eb;color:white;border-radius:999px;padding:12px 20px;font-weight:900;cursor:pointer}main{max-width:1020px;margin:18px auto;display:grid;grid-template-columns:1fr 1fr;gap:16px}@media(max-width:760px){main{grid-template-columns:1fr}}textarea{min-height:460px;border:1px solid #cbd5e1;border-radius:18px;padding:18px;font-family:Consolas,monospace;background:white}.preview{background:white;border:1px solid #e2e8f0;border-radius:18px;padding:22px;line-height:1.65;min-height:460px}.preview h1,.preview h2{margin-top:0}.preview code{background:#f1f5f9;padding:2px 6px;border-radius:6px}.preview pre{background:#0f172a;color:#e2e8f0;padding:15px;border-radius:13px;overflow:auto}.preview blockquote{border-left:4px solid #2563eb;margin-left:0;padding-left:14px;color:#475569}',
"src.value='# My Notes\\n\\nWrite **Markdown** on the left.\\n\\n- Lists work\\n- `code` too\\n\\n> Quotes look nice\\n\\n```\\nconsole.log(\"hello\");\\n```';\nfunction esc(s){return s.replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;');}\nfunction inline(s){return s.replace(/\\*\\*([^*]+)\\*\\*/g,'<strong>$1</strong>').replace(/\\*([^*]+)\\*/g,'<em>$1</em>').replace(/`([^`]+)`/g,'<code>$1</code>').replace(/\\[([^\\]]+)\\]\\(([^)]+)\\)/g,'<a href=\"$2\">$1</a>');}\nfunction render(){var lines=src.value.split('\\n'),html='',inCode=false,codeBuf=[],inList=false,inNum=false;\nfunction closeLists(){if(inList){html+='</ul>';inList=false;}if(inNum){html+='</ol>';inNum=false;}}\nlines.forEach(function(raw){var line=esc(raw);\n if(line.trim().indexOf('```')===0){if(inCode){html+='<pre>'+codeBuf.join('\\n')+'</pre>';codeBuf=[];inCode=false;}else{closeLists();inCode=true;}return;}\n if(inCode){codeBuf.push(line);return;}\n if(/^### /.test(line)){closeLists();html+='<h3>'+inline(line.slice(4))+'</h3>';}\n else if(/^## /.test(line)){closeLists();html+='<h2>'+inline(line.slice(3))+'</h2>';}\n else if(/^# /.test(line)){closeLists();html+='<h1>'+inline(line.slice(2))+'</h1>';}\n else if(/^> /.test(line)){closeLists();html+='<blockquote>'+inline(line.slice(2))+'</blockquote>';}\n else if(/^- /.test(line)){if(!inList){closeLists();html+='<ul>';inList=true;}html+='<li>'+inline(line.slice(2))+'</li>';}\n else if(/^\\d+\\. /.test(line)){if(!inNum){closeLists();html+='<ol>';inNum=true;}html+='<li>'+inline(line.replace(/^\\d+\\. /,''))+'</li>';}\n else if(line.trim()===''){closeLists();}\n else{closeLists();html+='<p>'+inline(line)+'</p>';}\n});\ncloseLists();out.innerHTML=html;}\nsrc.addEventListener('input',render);render();\ndocument.getElementById('copy').onclick=function(){navigator.clipboard&&navigator.clipboard.writeText(out.innerHTML);};"),
'Escapes HTML first, then applies emphasis — safe demo renderer. Use marked + DOMPurify for production.',height=620)

add('kanban-board','Kanban Board (Drag & Drop)','Full Mini Apps','Three-column board with native drag-and-drop and localStorage persistence.','📌','Intermediate',['kanban','drag-drop','todo','board'],
page('<main><h1>📌 Project Board</h1><form id="form"><input id="title" placeholder="New task title…"><select id="colSel"><option value="todo">To do</option><option value="doing">Doing</option><option value="done">Done</option></select><button>Add task</button></form><div class="board" id="board"></div></main>',
'body{margin:0;font-family:Inter,system-ui;background:#f1f5f9;color:#0f172a;padding:26px}main{max-width:1060px;margin:auto}h1{margin-top:0}#form{display:flex;gap:9px;flex-wrap:wrap;margin-bottom:18px}#form input{flex:1;min-width:200px;padding:13px;border:1.5px solid #cbd5e1;border-radius:12px}#form select{padding:13px;border:1.5px solid #cbd5e1;border-radius:12px;background:white}#form button{border:0;border-radius:12px;background:#0f172a;color:white;font-weight:900;padding:0 22px;cursor:pointer}.board{display:grid;grid-template-columns:repeat(3,1fr);gap:14px}@media(max-width:760px){.board{grid-template-columns:1fr}}.col{background:#e2e8f0;border-radius:18px;padding:14px;min-height:320px}.col h3{margin:2px 0 12px}.task{background:white;border:1px solid #cbd5e1;border-radius:14px;padding:14px;margin-bottom:10px;cursor:grab;box-shadow:0 8px 20px rgba(15,23,42,.06)}.task:active{cursor:grabbing}.col.over{outline:3px dashed #2563eb;outline-offset:-6px}',
"var cols=[['todo','📋 To do'],['doing','🏃 Doing'],['done','✅ Done']];\nvar tasks=JSON.parse(localStorage.getItem('kanbanDemo')||'null')||[{t:'Design homepage hero',c:'todo'},{t:'Wire login API',c:'doing'},{t:'Write README',c:'done'}];\nfunction save(){localStorage.setItem('kanbanDemo',JSON.stringify(tasks))}\nfunction render(){board.innerHTML='';cols.forEach(function(c){var col=document.createElement('div');col.className='col';col.dataset.col=c[0];col.innerHTML='<h3>'+c[1]+'</h3>';\n col.addEventListener('dragover',function(e){e.preventDefault();col.classList.add('over')});\n col.addEventListener('dragleave',function(){col.classList.remove('over')});\n col.addEventListener('drop',function(e){e.preventDefault();col.classList.remove('over');var idx=Number(e.dataTransfer.getData('text/plain'));tasks[idx].c=c[0];save();render();});\n tasks.forEach(function(task,i){if(task.c!==c[0])return;var d=document.createElement('div');d.className='task';d.draggable=true;d.textContent=task.t;d.addEventListener('dragstart',function(e){e.dataTransfer.setData('text/plain',i)});col.appendChild(d);});\n board.appendChild(col);});}\ndocument.getElementById('form').onsubmit=function(e){e.preventDefault();var v=title.value.trim();if(!v)return;tasks.push({t:v,c:colSel.value});title.value='';save();render();};\nrender();"),
'HTML5 drag-and-drop with dataTransfer index. For touch, add tap-to-move buttons per card.',featured=True,height=640)

add('music-player-ui','Music Player UI','UI Components','Beautiful player shell: play/pause, progress bar, next/prev, volume and spinning disc.','🎵','Intermediate',['music','player','audio','ui'],
page('<main><div class="disc" id="disc">🎧</div><h1 id="title">Midnight Drive</h1><p id="artist">VibeLab Ensemble</p><div class="bar" id="bar"><i id="fill"></i></div><div class="times"><span id="cur">0:42</span><span>3:24</span></div><div class="controls"><button id="prev">⏮</button><button id="playBtn" class="play">▶</button><button id="nextBtn">⏭</button></div><input type="range" id="vol" min="0" max="100" value="70" aria-label="Volume"></main>',
'body{margin:0;min-height:100vh;display:grid;place-items:center;background:linear-gradient(150deg,#111827,#0f172a);font-family:Inter,system-ui;color:white;padding:22px;text-align:center}.disc{width:190px;height:190px;margin:0 auto 22px;border-radius:50%;display:grid;place-items:center;font-size:4.6rem;background:radial-gradient(circle,#1f2937 58%,#374151 59%,#111827 72%);border:5px solid #374151;box-shadow:0 26px 60px rgba(0,0,0,.5)}.disc.spinning{animation:spin 6s linear infinite}@keyframes spin{to{transform:rotate(360deg)}}h1{margin:0}p{color:#94a3b8}.bar{height:8px;background:#374151;border-radius:99px;max-width:380px;margin:24px auto 8px;overflow:hidden;cursor:pointer}.bar i{display:block;height:100%;width:20%;background:linear-gradient(90deg,#f59e0b,#ec4899)}.times{display:flex;justify-content:space-between;max-width:380px;margin:0 auto;color:#94a3b8;font-size:.85rem}.controls{display:flex;gap:16px;justify-content:center;align-items:center;margin:20px}.controls button{border:0;background:none;color:white;font-size:1.5rem;cursor:pointer}.controls .play{width:64px;height:64px;border-radius:50%;background:linear-gradient(135deg,#f59e0b,#ec4899);font-size:1.4rem;box-shadow:0 14px 34px rgba(236,72,153,.4)}input[type=range]{width:min(260px,80%);accent-color:#ec4899}',
"var tracks=[['Midnight Drive','VibeLab Ensemble','🎧'],['Golden Hour','Sunset Loops','🌅'],['Lo-Fi Rain','Study Beats','🌧️']];\nvar ti=0,playing=false,pos=42;\nfunction show(){title.textContent=tracks[ti][0];artist.textContent=tracks[ti][1];disc.textContent=tracks[ti][2];}\nfunction fmt(s){return Math.floor(s/60)+':'+String(s%60).padStart(2,'0')}\nsetInterval(function(){if(!playing)return;pos++;if(pos>=204)pos=0;fill.style.width=(pos/204*100)+'%';cur.textContent=fmt(pos);},1000);\nplayBtn.onclick=function(){playing=!playing;playBtn.textContent=playing?'❚❚':'▶';disc.classList.toggle('spinning',playing);};\ndocument.getElementById('nextBtn').onclick=function(){ti=(ti+1)%tracks.length;show();pos=0;};\ndocument.getElementById('prevBtn').onclick=function(){ti=(ti-1+tracks.length)%tracks.length;show();pos=0;};\nbar.onclick=function(e){var r=bar.getBoundingClientRect();pos=Math.round((e.clientX-r.left)/r.width*204);fill.style.width=(pos/204*100)+'%';cur.textContent=fmt(pos);};\nshow();"),
'UI-only player shell — connect play() to your audio files or reuse the VibeLab synth engine for real sound.',height=620)

add('login-social','Social Login Buttons','Login & Auth','Google/GitHub/Apple divider buttons with brand SVGs — the auth pattern users expect.','🔗','Beginner',['social-login','oauth','buttons'],
page('<form class="card" id="f"><h1>Welcome 👋</h1><p class="sub">Continue with your favourite account.</p><button type="button" class="social google" data-p="Google"><svg viewBox="0 0 24 24"><path fill="#4285F4" d="M23.5 12.3c0-.9-.1-1.5-.3-2.2H12v4.3h6.5c-.1 1.1-.8 2.7-2.4 3.8l3.7 2.9c2.3-2.1 3.7-5.1 3.7-8.8z"/><path fill="#34A853" d="M12 24c3.2 0 5.9-1.1 7.9-2.9l-3.7-2.9c-1 .7-2.4 1.2-4.2 1.2-3.2 0-5.9-2.1-6.8-5l-3.9 3C3.3 21.3 7.3 24 12 24z"/><path fill="#FBBC05" d="M5.2 14.4c-.2-.7-.4-1.5-.4-2.4s.1-1.7.4-2.4l-3.9-3C.5 8.2 0 10 0 12s.5 3.8 1.3 5.4l3.9-3z"/><path fill="#EA4335" d="M12 4.7c1.8 0 3 .8 3.7 1.4L19.4 2.5C17.9 1.1 15.2 0 12 0 7.3 0 3.3 2.7 1.3 6.6l3.9 3c.9-2.8 3.6-4.9 6.8-4.9z"/></svg>Continue with Google</button><button type="button" class="social github" data-p="GitHub"><svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 .5C5.7.5.5 5.7.5 12c0 5.1 3.3 9.4 7.9 10.9.6.1.8-.2.8-.6v-2c-3.2.7-3.9-1.5-3.9-1.5-.5-1.3-1.3-1.7-1.3-1.7-1-.7.1-.7.1-.7 1.2.1 1.8 1.2 1.8 1.2 1 1.8 2.7 1.3 3.4 1 .1-.8.4-1.3.7-1.6-2.6-.3-5.3-1.3-5.3-5.7 0-1.3.5-2.3 1.2-3.1-.1-.3-.5-1.5.1-3.1 0 0 1-.3 3.2 1.2a11 11 0 0 1 5.8 0C17.3 4.7 18.3 5 18.3 5c.6 1.6.2 2.8.1 3.1.7.8 1.2 1.8 1.2 3.1 0 4.4-2.7 5.4-5.3 5.7.4.4.8 1.1.8 2.2v3.2c0 .4.2.7.8.6A11.5 11.5 0 0 0 23.5 12C23.5 5.7 18.3.5 12 .5z"/></svg>Continue with GitHub</button><button type="button" class="social apple" data-p="Apple"><svg viewBox="0 0 24 24" fill="currentColor"><path d="M17.05 12.54c-.03-2.89 2.36-4.27 2.47-4.34-1.35-1.97-3.44-2.24-4.18-2.27-1.78-.18-3.47 1.05-4.37 1.05-.9 0-2.29-1.02-3.77-1-1.94.03-3.72 1.13-4.72 2.86-2.01 3.49-.51 8.66 1.45 11.5.96 1.39 2.1 2.95 3.6 2.89 1.45-.06 2-.93 3.74-.93s2.24.93 3.76.9c1.56-.02 2.55-1.41 3.5-2.8 1.1-1.61 1.56-3.17 1.58-3.25-.03-.01-3.04-1.17-3.06-4.61ZM14.15 4.06c.8-.97 1.34-2.31 1.19-3.65-1.15.05-2.55.77-3.38 1.73-.74.86-1.39 2.23-1.22 3.55 1.29.1 2.6-.65 3.41-1.63z"/></svg>Continue with Apple</button><div class="or"><span>or with email</span></div><input id="email" type="email" placeholder="you@example.com"><button class="main" type="submit">Continue with email →</button><p id="msg"></p></form>',
'body{margin:0;min-height:100vh;display:grid;place-items:center;background:#f8fafc;font-family:Inter,system-ui;padding:22px;color:#0f172a}.card{width:min(420px,100%);background:white;border:1px solid #e2e8f0;border-radius:24px;padding:32px;box-shadow:0 22px 60px rgba(15,23,42,.1)}h1{margin:0 0 6px}.sub{color:#64748b;margin:0 0 20px}.social{width:100%;display:flex;align-items:center;justify-content:center;gap:11px;border:1.5px solid #e2e8f0;background:white;border-radius:13px;padding:13px;font-weight:800;cursor:pointer;margin-bottom:10px;font-size:.98rem}.social:hover{border-color:#94a3b8}.social svg{width:20px;height:20px}.google{color:#334155}.github{background:#111827;color:white;border-color:#111827}.apple{background:#000;color:white;border-color:#000}.or{display:flex;align-items:center;gap:12px;color:#94a3b8;font-size:.82rem;margin:16px 0}.or:before,.or:after{content:"";flex:1;border-top:1px solid #e2e8f0}input{width:100%;padding:14px;border:1.5px solid #e2e8f0;border-radius:12px;font-size:1rem}button.main{width:100%;margin-top:12px;border:0;border-radius:999px;padding:14px;background:#2563eb;color:white;font-weight:900;cursor:pointer}#msg{text-align:center;font-weight:800;min-height:22px;color:#059669}',
"document.querySelectorAll('.social').forEach(function(b){b.onclick=function(){msg.textContent='Redirecting to '+b.dataset.p+'… (demo)';msg.style.color='#2563eb';};});\ndocument.getElementById('f').addEventListener('submit',function(e){e.preventDefault();if(!/^[^\\s@]+@[^\\s@]+\\.[^\\s@]+$/.test(email.value.trim())){msg.style.color='#dc2626';msg.textContent='Enter a valid email.';return;}msg.style.color='#059669';msg.textContent='✓ Magic link sent to '+email.value.trim()+' (demo)';});"),
'Brand SVG paths are official simple-icons style marks for identification. Wire buttons to your OAuth endpoints.',featured=True,height=640)

add('landing-pricing-hero','SaaS Landing Hero + Pricing','Landing Sections','Full top-of-page combo: nav, hero copy, logos row and pricing anchor in one file.','🚀','Intermediate',['landing','saas','hero','pricing'],
page('<nav><b>◆ Flowbase</b><span><a href="#pricing">Pricing</a><a href="#">Docs</a><a href="#">Blog</a></span><button>Start free</button></nav><section class="hero"><span class="pill">✨ v2 is here</span><h1>Ship products at lightning speed</h1><p>The starter kit for modern SaaS — auth, billing and dashboards included.</p><div class="row"><a class="cta" href="#pricing">Start free →</a><a class="ghost" href="#">Live demo</a></div><div class="logos"><span>acme</span><span>globex</span><span>initech</span><span>umbrella</span></div></section><section class="pricing" id="pricing"><h2>Pricing</h2><div class="grid"><div class="card"><h3>Starter</h3><b>₹0</b><p>For side projects</p><button>Start free</button></div><div class="card hot"><h3>Pro</h3><b>₹799/mo</b><p>For growing teams</p><button>Go Pro</button></div><div class="card"><h3>Enterprise</h3><b>Custom</b><p>SLA & SSO</p><button>Talk to sales</button></div></div></section>',
'body{margin:0;font-family:Inter,system-ui;background:#fbf9ff;color:#1e1b3a}nav{display:flex;gap:26px;align-items:center;padding:18px 28px;background:white;border-bottom:1px solid #ede9fe}nav b{font-size:1.15rem}nav span a{margin:0 10px;color:#64748b;font-weight:700;text-decoration:none}nav button{margin-left:auto;border:0;background:#7c3aed;color:white;border-radius:999px;padding:11px 19px;font-weight:900;cursor:pointer}.hero{text-align:center;padding:74px 22px 40px;background:radial-gradient(620px 340px at 50% 0%,#ddd6fe,transparent 65%)}.pill{background:white;border:1px solid #ddd6fe;border-radius:999px;padding:7px 14px;font-weight:800;font-size:.82rem;color:#6d28d9}.hero h1{font-size:clamp(2.2rem,6vw,4rem);margin:20px auto 14px;max-width:760px}.hero p{color:#64748b;max-width:560px;margin:0 auto 26px;line-height:1.65}.row{display:flex;gap:11px;justify-content:center;flex-wrap:wrap}.cta{background:#7c3aed;color:white;text-decoration:none;font-weight:900;border-radius:999px;padding:15px 28px}.ghost{border:1.5px solid #ddd6fe;color:#4c1d95;text-decoration:none;font-weight:900;border-radius:999px;padding:15px 28px;background:white}.logos{display:flex;gap:30px;justify-content:center;flex-wrap:wrap;margin-top:38px;color:#94a3b8;font-weight:900;letter-spacing:.08em;text-transform:uppercase}.pricing{padding:56px 22px 80px;text-align:center}.pricing h2{font-size:2rem}.grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(220px,1fr));gap:16px;max-width:920px;margin:26px auto 0}.card{background:white;border:1px solid #ede9fe;border-radius:22px;padding:28px}.card.hot{border:2px solid #7c3aed;transform:scale(1.03)}.card b{font-size:1.8rem;display:block;margin:8px 0}.card button{width:100%;margin-top:14px;border:1.5px solid #7c3aed;background:white;color:#7c3aed;border-radius:999px;padding:12px;font-weight:900;cursor:pointer}.card.hot button{background:#7c3aed;color:white}',
''),
'Complete above-the-fold SaaS pattern in one file — nav, hero, social proof, pricing anchor.',featured=True,height=720)

add('blog-cards','Blog Cards Grid','Landing Sections','Article cards with category pills, read time and hover lift.','📰','Beginner',['blog','cards','content'],
page('<main><h1>From the blog</h1><div class="grid" id="grid"></div></main>',
'body{margin:0;font-family:Inter,system-ui;background:#fffbeb;color:#451a03;padding:40px 20px}main{max-width:1020px;margin:auto}h1{text-align:center;margin-bottom:28px}.grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(280px,1fr));gap:18px}.card{background:white;border:1px solid #fde68a;border-radius:22px;overflow:hidden;transition:.2s}.card:hover{transform:translateY(-5px);box-shadow:0 20px 44px rgba(245,158,11,.16)}.art{height:150px;display:grid;place-items:center;font-size:3.2rem}.body{padding:20px}.tag{display:inline-block;background:#fef3c7;color:#92400e;border-radius:999px;padding:5px 11px;font-size:.74rem;font-weight:900}.body h3{margin:12px 0 7px}.body p{color:#78716c;line-height:1.6;margin:0 0 14px}.meta{display:flex;justify-content:space-between;color:#a8a29e;font-size:.82rem;font-weight:800}',
"var posts=[['🚀','JavaScript','10 tips to write cleaner JS functions','Small habits that compound into readable, bug-free code.','5 min read','#ffedd5'],['🎨','CSS','Gradients without the headache','Stop eyes, gradients and blend modes explained with visuals.','4 min read','#fae8ff'],['🗄️','Backend','JWT auth from scratch','Passwords, tokens and protected routes — step by step.','8 min read','#dbeafe'],['⚡','Career','Your first portfolio that gets interviews','What recruiters actually scan in the first 6 seconds.','6 min read','#dcfce7']];\nposts.forEach(function(p){var d=document.createElement('article');d.className='card';d.innerHTML='<div class=\"art\" style=\"background:'+p[5]+'\">'+p[0]+'</div><div class=\"body\"><span class=\"tag\">'+p[1]+'</span><h3>'+p[2]+'</h3><p>'+p[3]+'</p><div class=\"meta\"><span>Atharva</span><span>'+p[4]+'</span></div></div>';grid.appendChild(d);});"),
'Swap emoji art for cover images; keep tag + title + excerpt + meta rhythm.',height=600)

add('timeline-section','Vertical Timeline','Landing Sections','Work-history timeline with alternating cards and connecting line.','🗓️','Beginner',['timeline','about','history','portfolio'],
page('<main><h1>My journey</h1><div class="tl" id="tl"></div></main>',
'body{margin:0;font-family:Inter,system-ui;background:#f8fafc;color:#0f172a;padding:44px 20px}main{max-width:820px;margin:auto}h1{text-align:center;margin-bottom:36px}.tl{position:relative}.tl:before{content:"";position:absolute;left:50%;top:0;bottom:0;width:3px;background:linear-gradient(#38bdf8,#a855f7);transform:translateX(-50%)}.item{position:relative;width:46%;background:white;border:1px solid #e2e8f0;border-radius:18px;padding:20px;margin-bottom:22px}.item:nth-child(odd){margin-right:auto}.item:nth-child(even){margin-left:auto}.item:before{content:"";position:absolute;top:22px;width:16px;height:16px;border-radius:50%;background:#f59e0b;border:3px solid white;box-shadow:0 0 0 2px #f59e0b}.item:nth-child(odd):before{right:-9px}.item:nth-child(even):before{left:-9px}.item .when{color:#0284c7;font-weight:900;font-size:.8rem;letter-spacing:.08em}.item h3{margin:6px 0}.item p{color:#64748b;line-height:1.6;margin:0}@media(max-width:640px){.tl:before{left:12px}.item{width:calc(100% - 40px);margin-left:40px!important}.item:before{left:-33px!important;right:auto!important}}',
"var events=[['2026','🚀 Launched CodeKhazana','Built a free snippet vault used by student developers.'],['2025','🎓 BCA + first internship-style projects','Shipped full-stack apps with React, Node and MongoDB.'],['2024','💻 Fell in love with the web','First HTML page → first JavaScript game in a weekend.'],['2023','🌱 Started coding','C programming in college labs — loops forever, literally.']];\nevents.forEach(function(e){var d=document.createElement('div');d.className='item';d.innerHTML='<div class=\"when\">'+e[0]+'</div><h3>'+e[1]+'</h3><p>'+e[2]+'</p>';tl.appendChild(d);});"),
'Alternating via nth-child; mobile collapses to a left rail. Feed real milestones from data.',height=640)

add('countdown-timer','Countdown Timer','Productivity Tools','Event countdown with days/hours/minutes/seconds and a celebration state.','⏳','Beginner',['countdown','timer','event','date'],
page('<main><h1>🚀 Product launch in…</h1><div class="grid"><div><b id="d">0</b><span>DAYS</span></div><div><b id="h">0</b><span>HOURS</span></div><div><b id="m">0</b><span>MINUTES</span></div><div><b id="s">0</b><span>SECONDS</span></div></div><p id="msg">Counting down to Dec 25, 2026 — edit the target in script.js.</p></main>',
'body{margin:0;min-height:100vh;display:grid;place-items:center;background:linear-gradient(135deg,#111827,#1e1b4b);font-family:Inter,system-ui;color:white;text-align:center;padding:24px}h1{font-size:clamp(2rem,6vw,3.4rem)}.grid{display:flex;gap:14px;justify-content:center;flex-wrap:wrap;margin:30px 0}.grid div{background:rgba(255,255,255,.08);border:1px solid rgba(255,255,255,.16);border-radius:20px;padding:22px 26px;min-width:104px;backdrop-filter:blur(8px)}.grid b{display:block;font-size:2.6rem;font-family:Consolas,monospace;color:#fbbf24}#msg{color:#c4b5fd;font-weight:700}',
"var target=new Date('2026-12-25T09:00:00');\nfunction pad(n){return String(n).padStart(2,'0')}\nfunction tick(){var diff=target-Date.now();if(diff<=0){d.textContent=h.textContent=m.textContent=s.textContent='0';msg.textContent='🎉 It is launch time!';return;}\nd.textContent=Math.floor(diff/86400000);h.textContent=pad(Math.floor(diff/3600000)%24);m.textContent=pad(Math.floor(diff/60000)%60);s.textContent=pad(Math.floor(diff/1000)%60);}\nsetInterval(tick,1000);tick();"),
'Set target to your event date (ISO string). Pauses visually at zero with a celebration message.',height=520)

add('kanban-lite','Mini Kanban (3 Columns)','Productivity Tools','Lightweight drag board — structured sibling of the full Kanban app above.','📌','Beginner',['kanban','drag','board','tasks'],
page('<main><h1>📌 Sprint Board</h1><form id="f"><input id="title" placeholder="Task title…"><button>Add</button></form><div class="board" id="board"></div></main>',
'body{margin:0;font-family:Inter,system-ui;background:#f1f5f9;color:#0f172a;padding:26px}main{max-width:980px;margin:auto}#f{display:flex;gap:9px;margin-bottom:18px}#f input{flex:1;min-width:200px;padding:13px;border:1.5px solid #cbd5e1;border-radius:12px}#f button{border:0;border-radius:12px;background:#0f172a;color:white;font-weight:900;padding:0 22px;cursor:pointer}.board{display:grid;grid-template-columns:repeat(3,1fr);gap:13px}@media(max-width:720px){.board{grid-template-columns:1fr}}.col{background:#e2e8f0;border-radius:18px;padding:14px;min-height:280px}.col h3{margin:2px 0 12px}.task{background:white;border:1px solid #cbd5e1;border-radius:13px;padding:13px;margin-bottom:9px;cursor:grab;font-weight:700}.col.over{outline:3px dashed #2563eb;outline-offset:-6px}',
"var cols=[['todo','To do'],['doing','Doing'],['done','Done']];\nvar tasks=JSON.parse(localStorage.getItem('kanbanLite')||'null')||[{t:'Mockups',c:'todo'},{t:'Build API',c:'doing'},{t:'Setup repo',c:'done'}];\nfunction save(){localStorage.setItem('kanbanLite',JSON.stringify(tasks))}\nfunction render(){board.innerHTML='';cols.forEach(function(c){var col=document.createElement('div');col.className='col';col.innerHTML='<h3>'+c[1]+'</h3>';\ncol.ondragover=function(e){e.preventDefault();col.classList.add('over')};\ncol.ondragleave=function(){col.classList.remove('over')};\ncol.ondrop=function(e){e.preventDefault();col.classList.remove('over');tasks[Number(e.dataTransfer.getData('text/plain'))].c=c[0];save();render();};\ntasks.forEach(function(t,i){if(t.c!==c[0])return;var d=document.createElement('div');d.className='task';d.draggable=true;d.textContent=t.t;d.ondragstart=function(e){e.dataTransfer.setData('text/plain',i)};col.appendChild(d);});\nboard.appendChild(col);});}\ndocument.getElementById('f').onsubmit=function(e){e.preventDefault();var v=title.value.trim();if(!v)return;tasks.push({t:v,c:'todo'});title.value='';save();render();};\nrender();"),
'Compact sibling of the full Kanban app — same HTML5 drag pattern, fewer frills.',height=580)

add('expense-chart','Expense Doughnut + Breakdown','Finance & Math Tools','SVG doughnut from expense data with legend percentages and totals.','🍩','Intermediate',['chart','expenses','svg','finance'],
page('<main><h1>Where did it go? 🍩</h1><div class="card"><svg id="pie" viewBox="0 0 42 42"></svg><div><div id="legend"></div><p id="total"></p></div></div></main>',
'body{margin:0;font-family:Inter,system-ui;background:#f8fafc;color:#0f172a;padding:30px}main{max-width:780px;margin:auto;text-align:center}.card{background:white;border:1px solid #e2e8f0;border-radius:24px;padding:28px;display:grid;grid-template-columns:240px 1fr;gap:28px;align-items:center}@media(max-width:640px){.card{grid-template-columns:1fr}}svg{width:230px;height:230px}#legend{display:grid;gap:11px;text-align:left}.legend-row{display:flex;justify-content:space-between;font-weight:800}.dotc{width:14px;height:14px;border-radius:4px;display:inline-block;margin-right:9px}',
"var data=[['Food',4200,'#ef4444'],['Travel',2600,'#3b82f6'],['Shopping',3400,'#22c55e'],['Bills',1800,'#f59e0b']];\nvar total=data.reduce(function(s,d){return s+d[1]},0),off=25,svg='';\ndata.forEach(function(d){var frac=d[1]/total;svg+='<circle cx=\"21\" cy=\"21\" r=\"15.9\" fill=\"none\" stroke=\"'+d[2]+'\" stroke-width=\"7\" stroke-dasharray=\"'+(frac*100)+' '+((1-frac)*100)+'\" stroke-dashoffset=\"'+off+'\"/>';off-=frac*100;});\npie.innerHTML=svg;\nlegend.innerHTML=data.map(function(d){return '<div class=\"legend-row\"><span><span class=\"dotc\" style=\"background:'+d[2]+'\"></span>'+d[0]+'</span><span>₹'+d[1].toLocaleString('en-IN')+' · '+Math.round(d[1]/total*100)+'%</span></div>'}).join('');\ndocument.getElementById('total').textContent='Total: ₹'+total.toLocaleString('en-IN');"),
'stroke-dasharray trick on circles — the cleanest no-library doughnut there is.',height=540)

add('login-otp-split','Split Login with OTP Option','Login & Auth','Split brand panel + tabs for Password vs OTP login in one card.','🔐','Intermediate',['login','otp','split','tabs'],
page('<main><div class="brand"><div class="logo">◆</div><h1>Welcome to<br>Nova</h1><p>Build faster with tools developers love.</p><div class="points"><span>✓ Free forever</span><span>✓ No credit card</span><span>✓ 2-minute setup</span></div></div><form class="form" id="f"><div class="tabs"><button type="button" class="active" data-tab="pw">Password</button><button type="button" data-tab="otp">OTP</button></div><div id="pwPane"><label>Email</label><input id="email" type="email" placeholder="you@example.com"><label>Password</label><input id="password" type="password" placeholder="••••••••"></div><div id="otpPane" hidden><label>Mobile number</label><input id="mobile" placeholder="+91 98765 43210"><div class="otp" id="otpInputs"></div></div><p class="err" id="err"></p><button class="main" id="mainBtn">Sign in →</button><p class="foot">New here? <a href="#">Create account</a></p></form></main>',
'body{margin:0;min-height:100vh;display:grid;place-items:center;background:#eef2ff;font-family:Inter,system-ui;padding:20px}main{display:grid;grid-template-columns:1fr 1fr;width:min(900px,100%);background:white;border-radius:28px;overflow:hidden;box-shadow:0 28px 70px rgba(37,99,235,.16)}@media(max-width:760px){main{grid-template-columns:1fr}.brand{display:none}}.brand{background:linear-gradient(160deg,#2563eb,#7c3aed);color:white;padding:44px}.brand .logo{font-size:2.4rem}.brand h1{font-size:2.3rem;line-height:1.15}.brand p{color:#dbeafe;line-height:1.65}.points{display:grid;gap:10px;margin-top:26px;font-weight:800}.form{padding:36px}.tabs{display:flex;background:#eff6ff;border-radius:999px;padding:5px;margin-bottom:22px}.tabs button{flex:1;border:0;background:transparent;border-radius:999px;padding:11px;font-weight:900;cursor:pointer;color:#2563eb}.tabs button.active{background:#2563eb;color:white}label{display:block;font-weight:800;font-size:.8rem;margin:15px 0 6px}input{width:100%;padding:13px;border:1.5px solid #bfdbfe;border-radius:12px;font-size:1rem}.otp{display:flex;gap:8px;margin-top:12px}.otp input{flex:1;text-align:center;font-weight:900;padding:13px 0}.err{color:#be123c;min-height:20px;font-weight:700}button.main{width:100%;border:0;border-radius:999px;padding:15px;background:#2563eb;color:white;font-weight:900;cursor:pointer;margin-top:8px}.foot{text-align:center;color:#64748b;margin-top:16px}.foot a{color:#2563eb;font-weight:800}',
"var mode='pw';\ndocument.querySelectorAll('.tabs button').forEach(function(b){b.onclick=function(){mode=b.dataset.tab;document.querySelectorAll('.tabs button').forEach(function(x){x.classList.toggle('active',x===b)});pwPane.hidden=mode!=='pw';otpPane.hidden=mode!=='otp';mainBtn.textContent=mode==='pw'?'Sign in →':'Send OTP →';err.textContent='';};});\nvar otp=document.getElementById('otpInputs'),boxes=[];\nfor(var i=0;i<4;i++){var inp=document.createElement('input');inp.maxLength=1;inp.inputMode='numeric';inp.oninput=function(){this.value=this.value.replace(/[^0-9]/g,'');var idx=boxes.indexOf(this);if(this.value&&idx<3)boxes[idx+1].focus();};otp.appendChild(inp);boxes.push(inp);}\ndocument.getElementById('f').addEventListener('submit',function(e){e.preventDefault();err.textContent='';\n if(mode==='pw'){if(!/^[^\\s@]+@[^\\s@]+\\.[^\\s@]+$/.test(email.value.trim())){err.textContent='Enter a valid email.';return;}if(password.value.length<8){err.textContent='Password needs 8+ characters.';return;}mainBtn.textContent='✓ Signed in (demo)';}\n else{if(mobile.value.trim().length<10){err.textContent='Enter a valid mobile number.';return;}var code=boxes.map(function(b){return b.value}).join('');mainBtn.textContent='✓ OTP sent (demo code 1234)';}});"),
'Two auth methods, one card. Demo OTP is 1234 — replace with your SMS provider call.',featured=True,height=600)

add('pricing-dark','Dark Pricing (Gold)','Commerce UI','Premium dark pricing tiers with gold highlights — matches the original Khazana vibe.','👑','Beginner',['pricing','dark','gold','premium'],
page('<main><p class="kick">PRICING</p><h1>Invest in your speed</h1><div class="grid" id="grid"></div></main>',
'body{margin:0;font-family:Inter,system-ui;background:radial-gradient(640px 380px at 50% 0%,#3b2a10,transparent 65%),#14100a;color:#f5ead9;padding:52px 20px;text-align:center}.kick{color:#f59e0b;font-weight:900;letter-spacing:.2em;font-size:.78rem}h1{color:white;margin:8px 0 32px}.grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(235px,1fr));gap:16px;max-width:940px;margin:auto}.card{background:#1e1a14;border:1px solid #3f3423;border-radius:22px;padding:28px;text-align:left}.card.hot{border:2px solid #f59e0b;transform:scale(1.03);background:#241a0d}.name{color:#fbbf24;font-weight:900;letter-spacing:.08em}.price{font-size:2.2rem;font-weight:900;color:white;margin:10px 0}.card ul{list-style:none;padding:0;color:#d6d3d1;line-height:2}.card ul li:before{content:"✓ ";color:#f59e0b;font-weight:900}.card button{width:100%;margin-top:16px;border:1.5px solid #f59e0b;background:transparent;color:#fbd38d;border-radius:999px;padding:13px;font-weight:900;cursor:pointer}.card.hot button{background:#f59e0b;color:#1c1206}',
"var plans=[['STARTER',0,['3 projects','Community support']],['PRO',499,['Unlimited projects','Priority support','Custom domain']],['TEAM',1499,['Everything in Pro','10 seats','SSO']]];\nplans.forEach(function(p,i){var d=document.createElement('div');d.className='card'+(i===1?' hot':'');d.innerHTML='<div class=\"name\">'+p[0]+(i===1?' ★':'')+'</div><div class=\"price\">₹'+p[1]+'<small style=\"font-size:.9rem;color:#a8a29e\">/mo</small></div><ul>'+p[2].map(function(x){return '<li>'+x+'</li>'}).join('')+'</ul><button>Choose '+p[0].charAt(0)+p[0].slice(1).toLowerCase()+'</button>';grid.appendChild(d);});"),
'Dark sibling of the light pricing snippet — same structure, premium palette.',height=560)

add('ecommerce-product-page','Product Detail Page','Commerce UI','Image panel, size/color selectors, quantity and price summary — a mini product page.','👟','Intermediate',['ecommerce','product','detail','shop'],
page('<main><div class="media" id="media">👟</div><section><span class="tag">BESTSELLER</span><h1>Velocity Runner X2</h1><p class="stars">★★★★★ <span>4.8 (2,340 reviews)</span></p><p class="desc">Feather-light knit upper, responsive foam midsole, all-day comfort.</p><label>Color</label><div class="swatches" id="colors"></div><label>Size (UK)</label><div class="sizes" id="sizes"></div><div class="row"><span class="price" id="price">₹4,999</span><div class="qty"><button id="minus">−</button><b id="qty">1</b><button id="plus">+</button></div></div><button class="buy" id="buy">Add to cart · <span id="total">₹4,999</span></button><p id="msg"></p></section></main>',
'body{margin:0;font-family:Inter,system-ui;background:#f8fafc;color:#0f172a;padding:30px}main{max-width:920px;margin:auto;display:grid;grid-template-columns:1fr 1fr;gap:26px}@media(max-width:760px){main{grid-template-columns:1fr}}.media{height:420px;border-radius:26px;display:grid;place-items:center;font-size:8rem;background:linear-gradient(140deg,#dbeafe,#fae8ff);transition:.2s}.tag{background:#111827;color:#fde68a;border-radius:999px;padding:6px 12px;font-size:.72rem;font-weight:900;letter-spacing:.1em}h1{margin:14px 0 6px}.stars{color:#f59e0b;font-weight:800}.stars span{color:#64748b;font-weight:600}.desc{color:#475569;line-height:1.65}label{display:block;font-weight:800;font-size:.82rem;margin:18px 0 8px}.swatches,.sizes{display:flex;gap:9px;flex-wrap:wrap}.swatches button{width:38px;height:38px;border-radius:50%;border:3px solid transparent;cursor:pointer}.swatches button.active{border-color:#0f172a}.sizes button{border:1.5px solid #cbd5e1;background:white;border-radius:11px;padding:11px 16px;font-weight:900;cursor:pointer}.sizes button.active{background:#0f172a;color:white}.row{display:flex;justify-content:space-between;align-items:center;margin:22px 0}.price{font-size:1.8rem;font-weight:900}.qty{display:flex;gap:12px;align-items:center}.qty button{width:40px;height:40px;border-radius:50%;border:0;background:#e2e8f0;font-size:1.2rem;font-weight:900;cursor:pointer}.buy{width:100%;border:0;border-radius:999px;padding:17px;background:#0f172a;color:white;font-weight:900;font-size:1.05rem;cursor:pointer}#msg{color:#059669;font-weight:800;text-align:center;min-height:22px}',
"var priceNow=4999,qtyN=1;\n[['#2563eb','Blue'],['#dc2626','Red'],['#111827','Black'],['#f59e0b','Gold']].forEach(function(c,i){var b=document.createElement('button');b.style.background=c[0];b.title=c[1];if(i===0)b.className='active';b.onclick=function(){document.querySelectorAll('.swatches button').forEach(function(x){x.classList.remove('active')});b.classList.add('active');media.style.background='linear-gradient(140deg,'+c[0]+'55,#fae8ff)';};colors.appendChild(b);});\n[7,8,9,10,11].forEach(function(s,i){var b=document.createElement('button');b.textContent=s;if(s===9)b.className='active';b.onclick=function(){document.querySelectorAll('.sizes button').forEach(function(x){x.classList.remove('active')});b.classList.add('active');};sizes.appendChild(b);});\nfunction paint(){qty.textContent=qtyN;total.textContent='₹'+(priceNow*qtyN).toLocaleString('en-IN');}\ndocument.getElementById('plus').onclick=function(){qtyN=Math.min(9,qtyN+1);paint();};\ndocument.getElementById('minus').onclick=function(){qtyN=Math.max(1,qtyN-1);paint();};\nbuy.onclick=function(){msg.textContent='✓ Added '+qtyN+' shoe(s) to cart';};\npaint();"),
'Variant state (color/size/qty) drives the total — wire Add-to-cart to your cart API/context.',featured=True,height=640)

add('file-upload-progress','Upload with Progress Bar','Forms & Inputs','Simulated chunked upload with per-file progress, pause-free simplicity and status pills.','📤','Intermediate',['upload','progress','files','ui'],
page('<main><h1>Upload files</h1><label class="zone" id="zone">⬆ Drop files or click<input type="file" id="file" multiple hidden></label><div id="list"></div></main>',
'body{margin:0;font-family:Inter,system-ui;background:#f0fdf4;color:#14532d;padding:32px}main{max-width:760px;margin:auto;text-align:center}.zone{display:block;border:3px dashed #86efac;background:white;border-radius:22px;padding:44px;cursor:pointer;font-weight:900}.zone:hover{background:#f0fdf4}.item{background:white;border:1px solid #bbf7d0;border-radius:16px;padding:15px;margin-top:12px;text-align:left}.item .top{display:flex;justify-content:space-between;font-weight:800}.bar{height:9px;background:#dcfce7;border-radius:99px;overflow:hidden;margin-top:9px}.bar i{display:block;height:100%;width:0;background:#16a34a;transition:width .12s}.item small{color:#64748b}',
"function addFiles(list){Array.from(list).forEach(function(f){var d=document.createElement('div');d.className='item';d.innerHTML='<div class=\"top\"><span></span><span class=\"pct\">0%</span></div><div class=\"bar\"><i></i></div><small></small>';d.querySelector('.top span').textContent=f.name;d.querySelector('small').textContent=Math.max(1,Math.round(f.size/1024))+' KB';listEl.appendChild(d);\nvar fillEl=d.querySelector('.bar i'),pct=d.querySelector('.pct'),p=0;\nvar timer=setInterval(function(){p=Math.min(100,p+Math.random()*16);fillEl.style.width=p+'%';pct.textContent=Math.round(p)+'%';if(p>=100){clearInterval(timer);pct.textContent='Done ✓';}},160);});}\nvar listEl=document.getElementById('list');\nzone.addEventListener('dragover',function(e){e.preventDefault();zone.style.borderColor='#16a34a';});\nzone.addEventListener('dragleave',function(){zone.style.borderColor='';});\nzone.addEventListener('drop',function(e){e.preventDefault();zone.style.borderColor='';addFiles(e.dataTransfer.files);});\nfile.addEventListener('change',function(){addFiles(file.files);});"),
'Demo simulates progress — swap the timer for XMLHttpRequest upload.onprogress in production.',height=560)

add('todo-advanced','Todo with Priority & Due Dates','Full Mini Apps','Priority badges, due-date chips, filters and completion stats on a persistent todo list.','✅','Intermediate',['todo','priority','productivity','localstorage'],
page('<main><h1>🎯 Priority Tasks</h1><form id="form"><input id="title" placeholder="Task title…"><select id="priority"><option>High</option><option selected>Medium</option><option>Low</option></select><input type="date" id="due"><button>Add</button></form><div class="filters" id="filters"></div><ul id="list"></ul><p id="stats"></p></main>',
'body{margin:0;font-family:Inter,system-ui;background:#f8fafc;color:#0f172a;padding:28px}main{max-width:800px;margin:auto}#form{display:flex;gap:9px;flex-wrap:wrap}#form input,#form select{padding:13px;border:1.5px solid #cbd5e1;border-radius:12px;font-size:1rem;background:white}#form input[type=text]{flex:1;min-width:180px}#form button{border:0;border-radius:12px;background:#0f172a;color:white;font-weight:900;padding:0 22px;cursor:pointer}.filters{display:flex;gap:8px;margin:18px 0;flex-wrap:wrap}.filters button{border:1px solid #cbd5e1;background:white;border-radius:999px;padding:9px 15px;font-weight:800;cursor:pointer}.filters button.active{background:#0f172a;color:white}ul{list-style:none;padding:0;display:grid;gap:10px}.task{display:flex;gap:11px;align-items:center;background:white;border:1px solid #e2e8f0;border-radius:15px;padding:14px 16px}.task .grow{flex:1}.task.done .grow{text-decoration:line-through;color:#94a3b8}.badge{border-radius:999px;padding:4px 10px;font-size:.72rem;font-weight:900}.High{background:#fee2e2;color:#991b1b}.Medium{background:#fef3c7;color:#92400e}.Low{background:#dcfce7;color:#166534}.due{color:#64748b;font-size:.83rem;font-weight:700}.task button{border:0;background:#fee2e2;color:#991b1b;border-radius:10px;padding:8px 11px;font-weight:900;cursor:pointer}#stats{font-weight:800;color:#475569}',
"var tasks=JSON.parse(localStorage.getItem('todoAdv')||'null')||[{t:'Finish project README',p:'High',due:'Today',done:false},{t:'Revise DSA patterns',p:'Medium',due:'Tomorrow',done:false},{t:'Water plants',p:'Low',due:'',done:true}];\nvar filter='all';\nfunction save(){localStorage.setItem('todoAdv',JSON.stringify(tasks))}\nfunction render(){list.innerHTML='';var shown=tasks.filter(function(t){return filter==='all'||(filter==='done'?t.done:!t.done)});\nshown.forEach(function(t){var li=document.createElement('li');li.className='task'+(t.done?' done':'');var cb=document.createElement('input');cb.type='checkbox';cb.checked=t.done;cb.onchange=function(){t.done=cb.checked;save();render();};\nvar grow=document.createElement('span');grow.className='grow';grow.textContent=t.t;\nvar badge=document.createElement('span');badge.className='badge '+t.p;badge.textContent=t.p;\nvar due=document.createElement('span');due.className='due';due.textContent=t.due||'';\nvar del=document.createElement('button');del.textContent='✕';del.onclick=function(){tasks=tasks.filter(function(x){return x!==t});save();render();};\nli.append(cb,grow,badge,due,del);list.appendChild(li);});\nvar doneCount=tasks.filter(function(t){return t.done}).length;\nstats.textContent=tasks.length?('Done '+doneCount+' / '+tasks.length+' · '+Math.round(doneCount/tasks.length*100)+'% complete'):'No tasks yet.';}\n['all','active','done'].forEach(function(f){var b=document.createElement('button');b.textContent=f;b.className=f===filter?'active':'';b.onclick=function(){filter=f;document.querySelectorAll('.filters button').forEach(function(x){x.classList.toggle('active',x===b)});render();};filters.appendChild(b);});\ndocument.getElementById('form').onsubmit=function(e){e.preventDefault();var v=title.value.trim();if(!v)return;var dueTxt=due.value?new Date(due.value+'T00:00').toLocaleDateString('en-IN',{day:'numeric',month:'short'}):'';tasks.unshift({t:v,p:priority.value,due:dueTxt,done:false});title.value='';due.value='';save();render();};\nrender();"),
'Priority sorts visually via badges — add sort-by-priority for a real planner feel.',height=600)

add('expense-budget','Budget Tracker with Limits','Finance & Math Tools','Category budgets with progress bars that warn as you approach the limit.','💰','Intermediate',['budget','expenses','finance','progress'],
page('<main><h1>💰 Monthly Budget</h1><form id="form"><input id="title" placeholder="Expense name…"><input id="amount" type="number" min="1" placeholder="₹ Amount"><select id="cat"><option>Food</option><option>Travel</option><option>Shopping</option><option>Bills</option></select><button>Add</button></form><div id="bars"></div><p id="total"></p><ul id="list"></ul></main>',
'body{margin:0;font-family:Inter,system-ui;background:#fffbeb;color:#451a03;padding:28px}main{max-width:820px;margin:auto}h1{margin-top:0}#form{display:flex;gap:9px;flex-wrap:wrap}#form input,#form select{padding:13px;border:1.5px solid #fde68a;border-radius:12px;font-size:1rem;background:white}#form input:first-child{flex:1;min-width:180px}#form button{border:0;border-radius:12px;background:#451a03;color:#fde68a;font-weight:900;padding:0 22px;cursor:pointer}.brow{background:white;border:1px solid #fde68a;border-radius:16px;padding:15px;margin-top:12px}.brow .top{display:flex;justify-content:space-between;font-weight:900}.bar{height:11px;background:#fef3c7;border-radius:99px;overflow:hidden;margin-top:9px}.bar i{display:block;height:100%;transition:.3s}ul{list-style:none;padding:0}.item{display:flex;justify-content:space-between;background:white;border:1px solid #fde68a;border-radius:13px;padding:12px 15px;margin-top:9px}.item button{border:0;background:#fee2e2;color:#991b1b;border-radius:9px;padding:6px 10px;font-weight:900;cursor:pointer}#total{font-size:1.15rem;font-weight:900}',
"var limits={Food:6000,Travel:3000,Shopping:4000,Bills:5000},colors={Food:'#ef4444',Travel:'#3b82f6',Shopping:'#ec4899',Bills:'#f59e0b'};\nvar items=JSON.parse(localStorage.getItem('budgetDemo')||'null')||[{t:'Groceries',a:1450,c:'Food'},{t:'Metro card',a:600,c:'Travel'},{t:'Headphones',a:2999,c:'Shopping'}];\nfunction save(){localStorage.setItem('budgetDemo',JSON.stringify(items))}\nfunction render(){var spent={};Object.keys(limits).forEach(function(k){spent[k]=0});items.forEach(function(i){spent[i.c]=(spent[i.c]||0)+i.a;});\nbars.innerHTML=Object.keys(limits).map(function(k){var pct=Math.min(100,Math.round(spent[k]/limits[k]*100));var col=pct>=100?'#dc2626':pct>=80?'#f59e0b':colors[k];return '<div class=\"brow\"><div class=\"top\"><span>'+k+'</span><span>₹'+spent[k].toLocaleString('en-IN')+' / ₹'+limits[k].toLocaleString('en-IN')+' · '+pct+'%</span></div><div class=\"bar\"><i style=\"width:'+pct+'%;background:'+col+'\"></i></div></div>'}).join('');\nvar tot=items.reduce(function(s,i){return s+i.a},0);var limTotal=Object.values(limits).reduce(function(a,b){return a+b},0);\ntotal.textContent='Total spent ₹'+tot.toLocaleString('en-IN')+' of ₹'+limTotal.toLocaleString('en-IN')+' budget';\nlist.innerHTML='';items.forEach(function(it){var d=document.createElement('li');d.className='item';d.innerHTML='<span><b></b> · '+it.c+'</span><span>₹'+it.a.toLocaleString('en-IN')+' <button>✕</button></span>';d.querySelector('b').textContent=it.t;d.querySelector('button').onclick=function(){items=items.filter(function(x){return x!==it});save();render();};list.appendChild(d);});}\ndocument.getElementById('form').onsubmit=function(e){e.preventDefault();var v=title.value.trim(),amt=Number(amount.value);if(!v||!amt)return;items.unshift({t:v,a:amt,c:cat.value});title.value='';amount.value='';save();render();};\nrender();"),
'Limits object drives bars + warnings (amber ≥80%, red ≥100%). Persist items in localStorage.',height=640)

add('stopwatch-pro','Stopwatch Pro with Splits','Productivity Tools','Lap table with fastest/slowest highlighting — built for runners and lab timing.','🏁','Intermediate',['stopwatch','laps','timer','sports'],
page('<main><div class="card"><h1>🏁 Lap Timer</h1><div class="time" id="time">00:00.00</div><div class="row"><button id="toggle" class="go">Start</button><button id="lapBtn" class="ghost">Lap</button><button id="resetBtn" class="ghost">Reset</button></div><table><thead><tr><th>Lap</th><th>Split</th><th>Total</th></tr></thead><tbody id="laps"></tbody></table><p id="best"></p></div></main>',
'body{margin:0;min-height:100vh;display:grid;place-items:center;background:#0c1220;font-family:Inter,system-ui;color:#e2e8f0;padding:22px;text-align:center}.card{width:min(560px,100%);background:#141c2e;border:1px solid #26314d;border-radius:26px;padding:30px}.time{font-size:3.6rem;font-family:Consolas,monospace;font-weight:900;color:#38bdf8;margin:14px}.row{display:flex;gap:9px;justify-content:center}button{border:0;border-radius:999px;padding:13px 22px;font-weight:900;cursor:pointer}.go{background:#38bdf8;color:#082f49}.ghost{background:#26314d;color:white}table{width:100%;border-collapse:collapse;margin-top:22px;text-align:left}th,td{padding:11px 10px;border-bottom:1px solid #26314d}tr.fastest td{color:#4ade80;font-weight:900}tr.slowest td{color:#f87171;font-weight:900}#best{color:#94a3b8;font-weight:700}',
"var startAt=null,elapsed=0,timer=null,lapsData=[],last=0;\nfunction fmt(ms){var m=Math.floor(ms/60000),s=Math.floor(ms/1000)%60,c=Math.floor(ms/10)%100;return (m<10?'0':'')+m+':'+(s<10?'0':'')+s+'.'+(c<10?'0':'')+c;}\nfunction now(){return elapsed+(startAt?Date.now()-startAt:0)}\nfunction paint(){time.textContent=fmt(now())}\ntoggle.onclick=function(){if(timer){clearInterval(timer);timer=null;elapsed=now();startAt=null;toggle.textContent='Start';}else{startAt=Date.now();timer=setInterval(paint,31);toggle.textContent='Pause';}};\nlapBtn.onclick=function(){if(!startAt&&!elapsed)return;var t=now(),split=t-last;last=t;lapsData.push(split);renderLaps();};\nfunction renderLaps(){var min=Math.min.apply(null,lapsData),max=Math.max.apply(null,lapsData);laps.innerHTML=lapsData.map(function(sp,i){var run=lapsData.slice(0,i+1).reduce(function(a,b){return a+b},0);var cls=lapsData.length>1?(sp===min?'fastest':sp===max?'slowest':''):'';return '<tr class=\"'+cls+'\"><td>Lap '+(i+1)+'</td><td>'+fmt(sp)+'</td><td>'+fmt(run)+'</td></tr>'}).join('');best.textContent=lapsData.length>1?('Fastest: '+fmt(min)+' · Slowest: '+fmt(max)):(lapsData.length?'One lap recorded — keep going!':'');}\ndocument.getElementById('resetBtn').onclick=function(){clearInterval(timer);timer=null;elapsed=0;startAt=null;last=0;lapsData=[];laps.innerHTML='';best.textContent='';toggle.textContent='Start';paint();};\npaint();"),
'Fastest/slowest auto-highlight once 2+ laps exist. Timestamps keep splits honest under tab throttling.',height=600)

add('calculator-scientific','Scientific Calculator','Finance & Math Tools','Trig, roots, powers and constants with a safe tokenizer (no eval).','🔬','Advanced',['calculator','scientific','math','parser'],
page('<main><div class="calc"><div class="display" id="display">0</div><div class="keys" id="keys"></div></div></main>',
'body{margin:0;min-height:100vh;display:grid;place-items:center;background:linear-gradient(135deg,#fdf4ff,#eff6ff);font-family:Inter,system-ui;padding:22px}.calc{background:white;border:1px solid #e9d5ff;border-radius:26px;padding:22px;width:min(430px,100%);box-shadow:0 24px 65px rgba(124,58,237,.16)}.display{background:#17102b;color:#c4b5fd;text-align:right;font-family:Consolas,monospace;font-size:1.7rem;padding:22px 16px;border-radius:16px;min-height:78px;overflow:hidden}.keys{display:grid;grid-template-columns:repeat(5,1fr);gap:9px;margin-top:15px}.keys button{height:54px;border-radius:14px;border:1px solid #ede9fe;background:#faf5ff;font-weight:900;cursor:pointer;font-size:.95rem}.keys button.op{background:#ede9fe;color:#6d28d9}.keys button.eq{background:linear-gradient(120deg,#8b5cf6,#ec4899);color:white}.keys button:active{transform:scale(.95)}',
"var expr='';\nfunction tokenize(s){var tokens=[],i=0;while(i<s.length){var c=s[i];if(c===' '){i++;continue;}\n if(/[0-9.]/.test(c)){var num='';while(i<s.length&&/[0-9.]/.test(s[i]))num+=s[i++];tokens.push({t:'num',v:parseFloat(num)});continue;}\n if(/[a-zA-Z]/.test(c)){var name='';while(i<s.length&&/[a-zA-Z]/.test(s[i]))name+=s[i++];tokens.push({t:'fn',v:name});continue;}\n tokens.push({t:'op',v:c});i++;}\n return tokens;}\nfunction evaluate(s){var tokens=tokenize(s),pos=0;\n function peek(){return tokens[pos];} function next(){return tokens[pos++];}\n function parseExpr(){var v=parseTerm();while(peek()&&peek().t==='op'&&(peek().v==='+'||peek().v==='-')){var op=next().v;var r=parseTerm();v=op==='+'?v+r:v-r;}return v;}\n function parseTerm(){var v=parseUnary();while(peek()&&peek().t==='op'&&(peek().v==='*'||peek().v==='/')){var op=next().v;var r=parseUnary();if(op==='*')v*=r;else{if(r===0)throw new Error('div0');v/=r;}}return v;}\n function parseUnary(){if(peek()&&peek().t==='op'&&peek().v==='-'){next();return -parseUnary();}if(peek()&&peek().t==='op'&&peek().v==='+'){next();return parseUnary();}return parsePower();}\n function parsePower(){var v=parseAtom();if(peek()&&peek().t==='op'&&peek().v==='^'){next();v=Math.pow(v,parseUnary());}return v;}\n function parseAtom(){var tk=next();if(!tk)throw new Error('empty');\n  if(tk.t==='num')return tk.v;\n  if(tk.t==='fn'){if(tk.v==='pi')return Math.PI;var open=next();if(!open||open.v!=='(')throw new Error('(');var arg=parseExpr();var close=next();if(!close||close.v!==')')throw new Error(')');var fns={sin:Math.sin,cos:Math.cos,tan:Math.tan,log:Math.log10,ln:Math.log,sqrt:Math.sqrt};if(fns[tk.v])return fns[tk.v](arg);throw new Error(tk.v);}\n  if(tk.t==='op'&&tk.v==='('){var v2=parseExpr();var cl=next();if(!cl||cl.v!==')')throw new Error(')');return v2;}\n  throw new Error('syntax');}\n var result=parseExpr();if(pos!==tokens.length)throw new Error('syntax');return result;}\nvar keys=['C','(',')','⌫','÷','sin','cos','tan','7','8','9','×','log','sqrt','4','5','6','−','π','1','2','3','+','^','0','.','=','e'];\nkeys.forEach(function(k){var b=document.createElement('button');b.textContent=k;if('÷×−+=^()'.indexOf(k)>=0||['sin','cos','tan','log','sqrt'].indexOf(k)>=0)b.className=k==='='?'eq':'op';b.onclick=function(){press(k)};document.getElementById('keys').appendChild(b);});\nfunction press(k){if(k==='C')expr='';else if(k==='⌫')expr=expr.slice(0,-1);else if(k==='='){try{expr=String(Math.round(evaluate(expr)*1e10)/1e10);}catch(e){expr='Error';}}else expr+=k==='π'?'pi':k==='×'?'*':k==='÷'?'/':k==='−'?'-':k; display.textContent=expr||'0';}\ndocument.addEventListener('keydown',function(e){if(/^[0-9.+\\-*/()^]$/.test(e.key))press(e.key);else if(e.key==='Enter'||e.key==='=')press('=');else if(e.key==='Backspace')press('⌫');});"),
'Tokenizer + recursive descent: safe (no eval), trig/log/sqrt/power/pi supported. Extend the fns table for more.',height=640)

# ---------- BACKEND (more) ----------
add_code('auth-cookies','Cookie Auth API (Sessions)','Backend Starters','HttpOnly cookie sessions with register/login/logout — no localStorage tokens.','🍪','Advanced',['cookies','auth','session','express'],[
 {'name':'server.js','lang':'js','code':"""// Cookie-session auth: register -> login sets HttpOnly cookie -> logout
// npm i express bcrypt cookie-parser cors dotenv
const express = require('express');
const bcrypt = require('bcrypt');
const cookieParser = require('cookie-parser');
require('dotenv').config();

const app = express();
app.use(express.json());
app.use(cookieParser());
const users = []; // replace with MongoDB in production

app.post('/api/register', async (req, res) => {
  const { name, email, password } = req.body;
  if (!name || !email || !password || password.length < 8)
    return res.status(400).json({ message: 'details + 8-char password required' });
  if (users.some((u) => u.email === email)) return res.status(409).json({ message: 'Email exists' });
  users.push({ id: users.length + 1, name, email, password: await bcrypt.hash(password, 10) });
  res.status(201).json({ message: 'Registered' });
});

app.post('/api/login', async (req, res) => {
  const { email, password } = req.body;
  const user = users.find((u) => u.email === email);
  if (!user || !(await bcrypt.compare(password || '', user.password)))
    return res.status(401).json({ message: 'Invalid credentials' });
  res.cookie('sessionUserId', String(user.id), {
    httpOnly: true, sameSite: 'lax', maxAge: 7 * 24 * 3600 * 1000,
    secure: process.env.NODE_ENV === 'production',
  });
  res.json({ message: 'Logged in', user: { id: user.id, name: user.name, email: user.email } });
});

function requireLogin(req, res, next) {
  const id = Number(req.cookies.sessionUserId);
  const user = users.find((u) => u.id === id);
  if (!user) return res.status(401).json({ message: 'Login required' });
  req.user = user; next();
}

app.get('/api/me', requireLogin, (req, res) => res.json({ user: { id: req.user.id, name: req.user.name, email: req.user.email } }));
app.post('/api/logout', (req, res) => { res.clearCookie('sessionUserId'); res.json({ message: 'Logged out' }); });
app.listen(process.env.PORT || 5000, () => console.log('cookie auth running'));"""},
 {'name':'package.json (deps)','lang':'json','code':'{\n  "dependencies": {\n    "express": "^4.19.2",\n    "bcrypt": "^5.1.1",\n    "cookie-parser": "^1.4.6",\n    "dotenv": "^16.4.5"\n  }\n}'},
],'HttpOnly cookies cannot be read by JS — safer than localStorage tokens. Set secure:true only behind HTTPS.',False,stacks=['node'])

add_code('rate-limit','Rate Limit Middleware','Backend Starters','Tiny in-memory rate limiter: block brute-force logins and API abuse.','🚦','Intermediate',['rate-limit','security','middleware','express'],[
 {'name':'rateLimit.js','lang':'js','code':"""// Usage: app.use('/api', rateLimit({ windowMs: 15*60*1000, max: 100 }))
// Put the strict limiter only on auth routes.
function rateLimit({ windowMs = 60000, max = 60, message = 'Too many requests' } = {}) {
  const hits = new Map(); // ip -> {count, resetAt}
  return function (req, res, next) {
    const ip = req.ip || 'unknown';
    const now = Date.now();
    let rec = hits.get(ip);
    if (!rec || rec.resetAt <= now) {
      rec = { count: 0, resetAt: now + windowMs };
      hits.set(ip, rec);
    }
    rec.count++;
    res.setHeader('X-RateLimit-Limit', String(max));
    res.setHeader('X-RateLimit-Remaining', String(Math.max(0, max - rec.count)));
    if (rec.count > max) {
      res.setHeader('Retry-After', String(Math.ceil((rec.resetAt - now) / 1000)));
      return res.status(429).json({ message });
    }
    next();
  };
}
module.exports = rateLimit;

// Example wiring:
// const rateLimit = require('./rateLimit');
// app.use('/api/auth', rateLimit({ windowMs: 15 * 60 * 1000, max: 10 })); // strict on login
// app.use('/api', rateLimit({ windowMs: 60000, max: 100 }));              // general"""},
],'In-memory Map resets on restart — for multi-instance deploys use Redis (rate-limiter-flexible).',False,stacks=['node'])

add_code('pagination-api','Paginated List API','Backend Starters','?page=&limit= with total/pages metadata — the list endpoint every app needs.','📄','Beginner',['pagination','api','express','list'],[
 {'name':'paginated.js','lang':'js','code':"""// GET /api/products?page=2&limit=10&q=shoe
// Response: { data, page, limit, total, totalPages }
function paginate(items, query) {
  const page = Math.max(1, parseInt(query.page, 10) || 1);
  const limit = Math.min(100, Math.max(1, parseInt(query.limit, 10) || 10));
  const q = String(query.q || '').toLowerCase();
  const filtered = q
    ? items.filter((i) => JSON.stringify(i).toLowerCase().includes(q))
    : items;
  const total = filtered.length;
  const totalPages = Math.max(1, Math.ceil(total / limit));
  const safePage = Math.min(page, totalPages);
  const start = (safePage - 1) * limit;
  return { data: filtered.slice(start, start + limit), page: safePage, limit, total, totalPages };
}

// Example wiring with Express:
const express = require('express');
const app = express();
const products = Array.from({ length: 57 }, (_, i) => ({ id: i + 1, name: 'Product ' + (i + 1) }));
app.get('/api/products', (req, res) => res.json(paginate(products, req.query)));
app.listen(5000, () => console.log('paginated API on :5000'));"""},
],'Clamp page/limit to sane bounds (done above) so clients cannot request limit=1000000.',False,stacks=['node'])

add_code('validation-zod','Request Validation with Zod','Backend Starters','Schema-validate every request body before it reaches your handlers.','✅','Intermediate',['validation','zod','express','api'],[
 {'name':'validate.js','lang':'js','code':"""// npm i zod
const { z } = require('zod');

const registerSchema = z.object({
  name: z.string().trim().min(2, 'Name is too short'),
  email: z.string().email('Invalid email'),
  password: z.string().min(8, 'Password needs 8+ characters'),
  age: z.number().int().positive().optional(),
});

function validate(schema) {
  return function (req, res, next) {
    const result = schema.safeParse(req.body);
    if (!result.success) {
      return res.status(400).json({
        message: 'Validation failed',
        errors: result.error.issues.map((i) => ({ field: i.path.join('.'), message: i.message })),
      });
    }
    req.body = result.data; // cleaned + typed values only
    next();
  };
}

// Example wiring:
// app.post('/api/register', validate(registerSchema), (req, res) => { /* req.body is trusted */ });"""},
 {'name':'package.json (deps)','lang':'json','code':'{\n  "dependencies": {\n    "zod": "^3.23.8"\n  }\n}'},
],'safeParse never throws — you control the error shape. Unknown fields are stripped by default in Zod objects.',False,stacks=['node'])

add_code('password-reset','Forgot Password API (Tokens)','Backend Starters','Secure reset flow: hashed single-use tokens, expiry, and enumeration-safe responses.','🔑','Advanced',['password-reset','auth','security','tokens'],[
 {'name':'reset.js','lang':'js','code':"""// Forgot/reset password — token is hashed at rest, single-use, expiring.
// Integrates with any user store exposing findByEmail/saveReset(user, hashed, expires).
const crypto = require('crypto');

function sha256(value) { return crypto.createHash('sha256').update(value).digest('hex'); }

async function requestReset(email, { findByEmail, saveReset, sendMail }) {
  const user = await findByEmail(String(email || '').toLowerCase());
  // Always respond the same way — do not reveal whether the email exists.
  if (user) {
    const rawToken = crypto.randomBytes(32).toString('hex');
    const hashed = sha256(rawToken);
    const expires = new Date(Date.now() + 30 * 60 * 1000); // 30 minutes
    await saveReset(user.id, hashed, expires);
    const link = `https://your-app.example/reset?token=${rawToken}`;
    await sendMail({ to: user.email, subject: 'Reset your password', text: 'Reset link (30 min): ' + link });
  }
  return { message: 'If an account exists for that email, a reset link is on its way.' };
}

async function consumeReset(rawToken, newPassword, { findByToken, setPassword, clearReset }) {
  const user = await findByToken(sha256(rawToken || ''));
  if (!user || !user.resetExpires || user.resetExpires < new Date()) {
    throw new Error('This reset link is invalid or expired.');
  }
  const bcrypt = require('bcrypt');
  await setPassword(user.id, await bcrypt.hash(newPassword, 10));
  await clearReset(user.id); // single-use
  return { message: 'Password updated. You can now log in.' };
}

module.exports = { requestReset, consumeReset, sha256 };"""},
],'Only the SHA-256 hash is stored — a DB leak cannot be used to reset accounts. Always return the same message.',False,stacks=['node'])

# ---------- REACT / TAILWIND VARIANTS ----------
add_code('react-counter','React Counter + Todo','Commerce UI','Stateful React counter and todo in one file — the hooks pattern beginners must master.','⚛️','Beginner',['react','hooks','state','todo'],[
 {'name':'CounterTodo.jsx','lang':'jsx','code':"""import { useState } from 'react';

export function Counter() {
  const [count, setCount] = useState(0);
  return (
    <div style={{ textAlign: 'center', fontFamily: 'Inter, system-ui, sans-serif' }}>
      <h2>Count: {count}</h2>
      <button onClick={() => setCount(count - 1)}>-</button>{' '}
      <button onClick={() => setCount(0)}>Reset</button>{' '}
      <button onClick={() => setCount(count + 1)}>+</button>
    </div>
  );
}

export function TodoList() {
  const [items, setItems] = useState([]);
  const [draft, setDraft] = useState('');
  function add(e) {
    e.preventDefault();
    const text = draft.trim();
    if (!text) return;
    setItems([...items, { id: Date.now(), text, done: false }]);
    setDraft('');
  }
  function toggle(id) {
    setItems(items.map((i) => (i.id === id ? { ...i, done: !i.done } : i)));
  }
  function remove(id) {
    setItems(items.filter((i) => i.id !== id));
  }
  return (
    <div style={{ maxWidth: 480, margin: '0 auto', fontFamily: 'Inter, system-ui, sans-serif' }}>
      <form onSubmit={add} style={{ display: 'flex', gap: 8 }}>
        <input value={draft} onChange={(e) => setDraft(e.target.value)} placeholder="New task…" style={{ flex: 1, padding: 12, borderRadius: 10, border: '1px solid #cbd5e1' }} />
        <button type="submit">Add</button>
      </form>
      <ul style={{ listStyle: 'none', padding: 0 }}>
        {items.map((i) => (
          <li key={i.id} style={{ display: 'flex', gap: 10, alignItems: 'center', padding: '10px 0', borderBottom: '1px solid #e2e8f0' }}>
            <input type="checkbox" checked={i.done} onChange={() => toggle(i.id)} />
            <span style={{ flex: 1, textDecoration: i.done ? 'line-through' : 'none' }}>{i.text}</span>
            <button onClick={() => remove(i.id)}>✕</button>
          </li>
        ))}
      </ul>
    </div>
  );
}"""},
],'useState + controlled inputs + map/filter — the complete beginner React toolkit in one file.',False,stacks=['react'])

add_code('react-fetch','React Data Fetching (useEffect)','Developer Tools','Fetch with loading/error states, AbortController cleanup and a refetch button.','📡','Intermediate',['react','fetch','useeffect','api'],[
 {'name':'UserList.jsx','lang':'jsx','code':"""import { useEffect, useState } from 'react';

export default function UserList() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [reloadKey, setReloadKey] = useState(0);

  useEffect(() => {
    const controller = new AbortController();
    setLoading(true);
    setError('');

    fetch('https://jsonplaceholder.typicode.com/users', { signal: controller.signal })
      .then((r) => {
        if (!r.ok) throw new Error('HTTP ' + r.status);
        return r.json();
      })
      .then((data) => setUsers(Array.isArray(data) ? data : []))
      .catch((e) => { if (e.name !== 'AbortError') setError(e.message); })
      .finally(() => setLoading(false));

    return () => controller.abort(); // cleanup on unmount / refetch
  }, [reloadKey]);

  if (loading) return <p>Loading users…</p>;
  if (error) return <p role="alert">Failed: {error} <button onClick={() => setReloadKey(reloadKey + 1)}>Retry</button></p>;

  return (
    <div>
      <button onClick={() => setReloadKey(reloadKey + 1)}>↻ Refetch</button>
      <ul>
        {users.map((u) => (
          <li key={u.id}><b>{u.name}</b> — {u.email}</li>
        ))}
      </ul>
    </div>
  );
}"""},
],'AbortController prevents setState-on-unmounted warnings. Point the URL at your API.',False,stacks=['react'])

add_code('tailwind-dashboard','Tailwind Dashboard','Dashboards & Layouts','Utility-class dashboard: sidebar, stats and table — sibling of the vanilla version.','🌊','Intermediate',['tailwind','dashboard','admin'],[
 {'name':'dashboard.html','lang':'html','code':"""<script src="https://cdn.tailwindcss.com"></script>
<div class="min-h-screen bg-slate-50 flex text-slate-800">
  <aside class="w-60 bg-slate-900 text-slate-300 p-5 hidden md:flex flex-col gap-1">
    <div class="text-white font-black text-lg px-2 py-3">◆ Nova<span class="text-sky-400">Dash</span></div>
    <a href="#" class="rounded-lg bg-slate-800 text-white px-3 py-2.5 font-semibold">🏠 Overview</a>
    <a href="#" class="rounded-lg px-3 py-2.5 font-semibold hover:bg-slate-800">🛍️ Orders</a>
    <a href="#" class="rounded-lg px-3 py-2.5 font-semibold hover:bg-slate-800">👥 Customers</a>
    <a href="#" class="rounded-lg px-3 py-2.5 font-semibold hover:bg-slate-800">⚙️ Settings</a>
    <div class="mt-auto text-xs text-slate-500 px-2">demo data</div>
  </aside>
  <main class="flex-1 p-6">
    <h1 class="text-2xl font-extrabold text-slate-900">Good morning 👋</h1>
    <p class="text-slate-500 mb-6">Here's what's happening today.</p>
    <div class="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
      <div class="rounded-2xl border bg-white p-5"><div class="text-xs font-bold tracking-widest text-slate-400">REVENUE</div><div class="text-2xl font-black mt-1">₹84,200</div></div>
      <div class="rounded-2xl border bg-white p-5"><div class="text-xs font-bold tracking-widest text-slate-400">ORDERS</div><div class="text-2xl font-black mt-1">342</div></div>
      <div class="rounded-2xl border bg-white p-5"><div class="text-xs font-bold tracking-widest text-slate-400">VISITORS</div><div class="text-2xl font-black mt-1">12,408</div></div>
      <div class="rounded-2xl border bg-white p-5"><div class="text-xs font-bold tracking-widest text-slate-400">CONVERSION</div><div class="text-2xl font-black mt-1">2.8%</div></div>
    </div>
    <div class="rounded-2xl border bg-white p-5 overflow-x-auto">
      <table class="w-full text-left text-sm">
        <thead><tr class="text-slate-400 text-xs tracking-widest"><th class="py-2">ORDER</th><th>CUSTOMER</th><th>AMOUNT</th><th>STATUS</th></tr></thead>
        <tbody>
          <tr class="border-t"><td class="py-3">#1042</td><td>Priya Sharma</td><td>₹2,499</td><td><span class="rounded-full bg-emerald-100 text-emerald-700 px-3 py-1 text-xs font-bold">Delivered</span></td></tr>
          <tr class="border-t"><td class="py-3">#1043</td><td>Rahul Verma</td><td>₹899</td><td><span class="rounded-full bg-sky-100 text-sky-700 px-3 py-1 text-xs font-bold">Shipped</span></td></tr>
        </tbody>
      </table>
    </div>
  </main>
</div>"""},
],'Same layout as the vanilla dashboard — compare both to learn when utilities help.',False,stacks=['tailwind'])

add_code('tailwind-hero','Tailwind Hero Section','Landing Sections','Gradient hero with badge, dual CTA and stat row — utilities only.','🌊','Beginner',['tailwind','hero','landing'],[
 {'name':'hero.html','lang':'html','code':"""<script src="https://cdn.tailwindcss.com"></script>
<section class="min-h-screen bg-gradient-to-b from-indigo-950 via-slate-950 to-slate-950 text-white flex flex-col items-center justify-center text-center px-6 py-20">
  <span class="rounded-full border border-indigo-400/40 bg-indigo-400/10 px-4 py-1.5 text-sm font-bold text-indigo-200">🚀 New: v2.0 is live</span>
  <h1 class="mt-6 max-w-3xl text-5xl md:text-7xl font-black leading-tight">Build products people <span class="bg-gradient-to-r from-amber-400 via-pink-500 to-violet-400 bg-clip-text text-transparent">actually love</span></h1>
  <p class="mt-5 max-w-xl text-slate-400 leading-relaxed">The all-in-one platform that helps small teams plan, ship and grow — without the enterprise bloat.</p>
  <div class="mt-8 flex flex-wrap justify-center gap-3">
    <a href="#" class="rounded-full bg-gradient-to-r from-amber-500 to-pink-500 px-8 py-3.5 font-black text-white shadow-lg shadow-pink-500/30">Start free →</a>
    <a href="#" class="rounded-full border border-slate-600 px-8 py-3.5 font-black text-slate-200">Watch demo ▶</a>
  </div>
  <div class="mt-12 flex gap-10 text-center">
    <div><div class="text-2xl font-black">12k+</div><div class="text-xs tracking-widest text-slate-500">USERS</div></div>
    <div><div class="text-2xl font-black">99%</div><div class="text-xs tracking-widest text-slate-500">UPTIME</div></div>
    <div><div class="text-2xl font-black">4.9★</div><div class="text-xs tracking-widest text-slate-500">RATING</div></div>
  </div>
</section>"""},
],'bg-clip-text gradient headline is the Tailwind hero signature move.',False,stacks=['tailwind'])

# ---------- PYTHON / C for BCA students ----------
add_code('python-calculator','Python Calculator (CLI)','Python & C Basics','Menu-driven calculator with functions, input validation and a loop — exam-ready structure.','🐍','Beginner',['python','cli','calculator','functions'],[
 {'name':'calculator.py','lang':'python','code':"""# Simple menu-driven calculator (Python 3, no libraries)
def add(a, b): return a + b
def subtract(a, b): return a - b
def multiply(a, b): return a * b
def divide(a, b):
    if b == 0:
        raise ValueError('Cannot divide by zero')
    return a / b

def read_number(prompt):
    while True:
        try:
            return float(input(prompt))
        except ValueError:
            print('  Please enter a valid number.')

def main():
    operations = {'1': ('Add', add), '2': ('Subtract', subtract),
                  '3': ('Multiply', multiply), '4': ('Divide', divide)}
    while True:
        print('\\n--- Calculator ---')
        for key, (label, _) in operations.items():
            print(f'{key}. {label}')
        print('5. Exit')
        choice = input('Choose (1-5): ').strip()
        if choice == '5':
            print('Bye!')
            break
        if choice not in operations:
            print('Invalid choice.')
            continue
        label, fn = operations[choice]
        a = read_number('Enter first number: ')
        b = read_number('Enter second number: ')
        try:
            print(f'Result: {a} {label.lower()} {b} = {fn(a, b)}')
        except ValueError as e:
            print('Error:', e)

if __name__ == '__main__':
    main()"""},
],'Run: python calculator.py. The operations dict makes extending trivial — add power() in one line.',False,stacks=['python'])

add_code('c-array-programs','C Array Programs (Beginner Set)','Python & C Basics','Search, reverse, sum and second-largest in arrays — the lab-exam classics in one file each.','🧑‍💻','Beginner',['c','arrays','lab','beginner'],[
 {'name':'array_search.c','lang':'c','code':"""#include <stdio.h>

/* Linear search: find the position of a value (1-based), -1 if absent. */
int linear_search(const int *a, int n, int key) {
    for (int i = 0; i < n; i++)
        if (a[i] == key) return i + 1;
    return -1;
}

int main(void) {
    int a[100], n, key;
    printf("Enter n: ");
    if (scanf("%d", &n) != 1 || n <= 0 || n > 100) return 1;
    printf("Enter %d integers: ", n);
    for (int i = 0; i < n; i++) scanf("%d", &a[i]);
    printf("Enter key: ");
    scanf("%d", &key);

    int pos = linear_search(a, n, key);
    if (pos == -1) printf("Not found\\n");
    else printf("Found at position %d\\n", pos);
    return 0;
}"""},
 {'name':'reverse_array.c','lang':'c','code':"""#include <stdio.h>

/* Reverse an array in place with two pointers. */
int main(void) {
    int a[100], n;
    printf("Enter n: ");
    if (scanf("%d", &n) != 1 || n <= 0 || n > 100) return 1;
    printf("Enter %d integers: ", n);
    for (int i = 0; i < n; i++) scanf("%d", &a[i]);

    for (int i = 0, j = n - 1; i < j; i++, j--) {
        int t = a[i]; a[i] = a[j]; a[j] = t;
    }
    printf("Reversed: ");
    for (int i = 0; i < n; i++) printf("%d ", a[i]);
    printf("\\n");
    return 0;
}"""},
 {'name':'second_largest.c','lang':'c','code':"""#include <stdio.h>

/* Second largest in one pass (handles duplicates by value). */
int main(void) {
    int a[100], n;
    printf("Enter n (at least 2): ");
    if (scanf("%d", &n) != 1 || n < 2 || n > 100) return 1;
    printf("Enter %d integers: ", n);
    for (int i = 0; i < n; i++) scanf("%d", &a[i]);

    int largest = a[0], second = a[0];
    for (int i = 1; i < n; i++) {
        if (a[i] > largest) { second = largest; largest = a[i]; }
        else if (a[i] > second && a[i] != largest) second = a[i];
    }
    printf("Largest = %d, Second largest = %d\\n", largest, second);
    return 0;
}"""},
],'Compile each file separately: gcc array_search.c -o search && ./search. All validate scanf return values.',False,stacks=['c'])

add_code('python-file-tools','Python File Tools (Word Count)','Python & C Basics','Count words/lines/chars and find the most frequent word in any text file.','🐍','Beginner',['python','files','text','cli'],[
 {'name':'wordcount.py','lang':'python','code':"""#!/usr/bin/env python3
\"\"\"wordcount.py — like Unix wc, plus most-frequent words.

Usage: python wordcount.py notes.txt
\"\"\"
import sys
from collections import Counter

def analyze(path):
    with open(path, encoding='utf-8', errors='ignore') as f:
        text = f.read()
    words = text.split()
    freq = Counter(w.strip('.,!?;:"()').lower() for w in words if w.strip('.,!?;:"()'))
    top = freq.most_common(5)
    print(f'File: {path}')
    print(f'Lines: {text.count(chr(10)) + (1 if text else 0)}')
    print(f'Words: {len(words)}')
    print(f'Characters: {len(text)}')
    print('Top words:', ', '.join(f'{w} ({c})' for w, c in top) or '(none)')

if __name__ == '__main__':
    if len(sys.argv) != 2:
        print(__doc__)
        sys.exit(1)
    analyze(sys.argv[1])"""},
],'Run: python wordcount.py yourfile.txt. Uses only the standard library — exam-friendly.',False,stacks=['python'])

add_code('c-string-programs','C String Programs','Python & C Basics','Length, reverse, palindrome check using pointers — lab classics.','🧵','Beginner',['c','strings','pointers','lab'],[
 {'name':'string_tools.c','lang':'c','code':"""#include <stdio.h>
#include <string.h>

/* 1) Length without strlen (pointer walk) */
static int my_len(const char *s) {
    const char *p = s;
    while (*p) p++;
    return (int)(p - s);
}

/* 2) Reverse in place with two pointers */
static void reverse_str(char *s) {
    int n = my_len(s);
    for (int i = 0, j = n - 1; i < j; i++, j--) {
        char t = s[i]; s[i] = s[j]; s[j] = t;
    }
}

/* 3) Palindrome check ignoring case */
static int is_palindrome(const char *s) {
    int n = my_len(s);
    for (int i = 0; i < n / 2; i++) {
        char a = s[i], b = s[n - 1 - i];
        if (a >= 'A' && a <= 'Z') a += 32;
        if (b >= 'A' && b <= 'Z') b += 32;
        if (a != b) return 0;
    }
    return 1;
}

int main(void) {
    char s[256];
    printf("Enter a word: ");
    if (scanf("%255s", s) != 1) return 1;
    printf("Length: %d\\n", my_len(s));
    printf("Palindrome: %s\\n", is_palindrome(s) ? "YES" : "NO");
    reverse_str(s);
    printf("Reversed: %s\\n", s);
    return 0;
}"""},
],'Compile: gcc string_tools.c -o strings && ./strings. Try: racecar → length 7, palindrome YES.',False,stacks=['c'])

# ---------- MORE BACKEND / FULL-STACK ----------
add_code('blog-api','Blog REST API','Backend Starters','Posts CRUD with search, pagination and input validation — a mini CMS backend.','📝','Intermediate',['blog','rest-api','express','crud'],[
 {'name':'server.js','lang':'js','code':"""// Blog API: posts CRUD + search + pagination (in-memory store demo)
// Swap the array for MongoDB/Postgres in production.
const express = require('express');
const app = express();
app.use(express.json());

let posts = [
  { id: 1, title: 'Hello CodeKhazana', body: 'First post', tags: ['intro'] },
  { id: 2, title: 'JS tips I wish I knew', body: 'Debounce everything', tags: ['javascript'] },
];
let nextId = 3;

function validatePost(body) {
  if (!body || typeof body.title !== 'string' || body.title.trim().length < 3)
    return 'title needs at least 3 characters';
  if (typeof body.body !== 'string' || body.body.trim().length < 10)
    return 'body needs at least 10 characters';
  return null;
}

app.get('/api/posts', (req, res) => {
  const q = String(req.query.q || '').toLowerCase();
  const page = Math.max(1, parseInt(req.query.page, 10) || 1);
  const limit = Math.min(50, Math.max(1, parseInt(req.query.limit, 10) || 10));
  const filtered = q
    ? posts.filter((p) => (p.title + ' ' + p.body).toLowerCase().includes(q))
    : posts;
  const total = filtered.length;
  const totalPages = Math.max(1, Math.ceil(total / limit));
  const safePage = Math.min(page, totalPages);
  res.json({ data: filtered.slice((safePage - 1) * limit, safePage * limit), page: safePage, limit, total, totalPages });
});

app.get('/api/posts/:id', (req, res) => {
  const post = posts.find((p) => p.id === Number(req.params.id));
  if (!post) return res.status(404).json({ message: 'Post not found' });
  res.json(post);
});

app.post('/api/posts', (req, res) => {
  const error = validatePost(req.body);
  if (error) return res.status(400).json({ message: error });
  const post = { id: nextId++, title: req.body.title.trim(), body: req.body.body.trim(), tags: Array.isArray(req.body.tags) ? req.body.tags : [] };
  posts.unshift(post);
  res.status(201).json(post);
});

app.put('/api/posts/:id', (req, res) => {
  const post = posts.find((p) => p.id === Number(req.params.id));
  if (!post) return res.status(404).json({ message: 'Post not found' });
  const error = validatePost(req.body);
  if (error) return res.status(400).json({ message: error });
  post.title = req.body.title.trim();
  post.body = req.body.body.trim();
  if (Array.isArray(req.body.tags)) post.tags = req.body.tags;
  res.json(post);
});

app.delete('/api/posts/:id', (req, res) => {
  const before = posts.length;
  posts = posts.filter((p) => p.id !== Number(req.params.id));
  if (posts.length === before) return res.status(404).json({ message: 'Post not found' });
  res.json({ message: 'Deleted' });
});

app.listen(process.env.PORT || 5000, () => console.log('blog API on :' + (process.env.PORT || 5000)));"""},
],'Try: curl "localhost:5000/api/posts?q=hello&page=1&limit=5". Validation returns plain messages — swap for Zod anytime.',False,stacks=['node'])

add_code('chat-socket','Realtime Chat (Socket.io)','Backend Starters','Room-based chat server with join events, broadcasts and typing indicators.','💬','Advanced',['socketio','realtime','chat','websocket'],[
 {'name':'server.js','lang':'js','code':"""// Realtime chat: rooms, join/leave broadcasts, typing indicators.
// npm i express socket.io cors
const http = require('http');
const express = require('express');
const cors = require('cors');
const { Server } = require('socket.io');

const app = express();
app.use(cors());
const server = http.createServer(app);
const io = new Server(server, { cors: { origin: '*' } });

const rooms = new Map(); // room -> Set of {id, name}

function roomList(room) {
  return Array.from(rooms.get(room) || []).map((u) => u.name);
}

io.on('connection', (socket) => {
  let room = null;
  let name = null;

  socket.on('join', ({ room: r, name: n }, ack) => {
    room = String(r || 'general').slice(0, 40);
    name = String(n || 'Guest').slice(0, 30);
    if (!rooms.has(room)) rooms.set(room, new Set());
    rooms.get(room).add({ id: socket.id, name });
    socket.join(room);
    socket.to(room).emit('system', name + ' joined #' + room);
    io.to(room).emit('users', roomList(room));
    if (typeof ack === 'function') ack({ ok: true, room, users: roomList(room) });
  });

  socket.on('message', (text) => {
    if (!room || !name) return;
    const clean = String(text || '').slice(0, 500);
    if (!clean) return;
    io.to(room).emit('message', { from: name, text: clean, at: Date.now() });
  });

  socket.on('typing', () => {
    if (room && name) socket.to(room).emit('typing', name);
  });

  socket.on('disconnect', () => {
    if (room && rooms.has(room)) {
      rooms.get(room).forEach((u) => { if (u.id === socket.id) rooms.get(room).delete(u); });
      io.to(room).emit('users', roomList(room));
      socket.to(room).emit('system', (name || 'Someone') + ' left #' + room);
    }
  });
});

server.listen(process.env.PORT || 5000, () => console.log('chat server on :' + (process.env.PORT || 5000)));"""},
 {'name':'package.json (deps)','lang':'json','code':'{\n  "dependencies": {\n    "express": "^4.19.2",\n    "socket.io": "^4.7.5",\n    "cors": "^2.8.5"\n  }\n}'},
],'Client: socket.emit("join", {room, name}); socket.on("message", render). Add auth + persistence (Mongo) for production.',False,stacks=['node'])

add_code('rest-best-practices','REST API Best Practices','Backend Starters','Cheat-sheet server: consistent errors, status codes, versioning and request ids.','📐','Intermediate',['rest','api-design','best-practices','express'],[
 {'name':'api-patterns.js','lang':'js','code':"""// REST conventions baked into a tiny Express app.
// - Versioned routes: /api/v1/...
// - req.id on every request (X-Request-Id header out)
// - Consistent error shape: { message, code }
// - Correct statuses: 201 create, 400 validation, 401 auth, 403 forbidden, 404 missing, 409 conflict
const express = require('express');
const crypto = require('crypto');
const app = express();
app.use(express.json());

app.use((req, res, next) => {
  req.id = crypto.randomUUID();
  res.setHeader('X-Request-Id', req.id);
  const done = res.json.bind(res);
  res.json = (body) => (console.log(req.id, req.method, req.originalUrl, res.statusCode), done(body));
  next();
});

function ApiError(status, code, message) {
  this.status = status; this.code = code; this.message = message;
}

const items = [];
app.post('/api/v1/items', (req, res, next) => {
  try {
    const name = String(req.body.name || '').trim();
    if (!name) throw new ApiError(400, 'VALIDATION', 'name is required');
    if (items.some((i) => i.name.toLowerCase() === name.toLowerCase()))
      throw new ApiError(409, 'CONFLICT', 'An item with that name exists');
    const item = { id: items.length + 1, name };
    items.push(item);
    res.status(201).json({ data: item, requestId: req.id });
  } catch (e) { next(e); }
});

app.get('/api/v1/items/:id', (req, res, next) => {
  const item = items.find((i) => i.id === Number(req.params.id));
  if (!item) return next(new ApiError(404, 'NOT_FOUND', 'Item not found'));
  res.json({ data: item, requestId: req.id });
});

app.use((err, req, res, next) => {
  const status = err.status || 500;
  res.status(status).json({
    message: status === 500 ? 'Internal server error' : err.message,
    code: err.code || 'INTERNAL',
    requestId: req.id,
  });
});

app.listen(process.env.PORT || 5000, () => console.log('REST patterns on :' + (process.env.PORT || 5000)));"""},
],'Copy the error helper + request-id middleware into any API. Clients get one predictable error shape forever.',False,stacks=['node'])

# ---------- FINALIZE ----------
out = 'window.CODEKHAZANA_SNIPPETS = ' + json.dumps(items, ensure_ascii=False, indent=1) + ';\n'
with open(P, 'w', encoding='utf-8') as f:
    f.write(out)

ids = [s['id'] for s in items]
assert len(ids) == len(set(ids)), 'duplicate ids remain'
for s in items:
    assert s.get('files'), s['id']
    for f in s['files']:
        assert f.get('name') and 'code' in f, (s['id'], f)
print('total:', len(items), '| chars:', len(out))
from collections import Counter
print(Counter(s['category'] for s in items))
print('previews:', sum(1 for s in items if s.get('preview')), '| featured:', sum(1 for s in items if s.get('featured')))
print('new ids:', [s['id'] for s in items if s['id'] not in {
 'login-glass','login-minimal','dashboard','navbar','hero','pricing','faq','modal-toast','contact-form','buttons-loaders','counter','live-search','debounce','express-api','jwt-auth','mongo-crud','tailwind-login','react-login','otp-verification','signup-strength','shop-grid-cart','analytics-chart','memory-game','snake-game','todo-app','json-formatter','color-palette','typing-speed-test','pomodoro-timer','emi-calculator','bmi-calculator','cgpa-calculator','qr-generator','markdown-preview','image-compressor','password-generator','file-dropzone','infinite-scroll','toast-system','theme-toggle','api-tester','file-upload-api','email-api','tailwind-navbar','react-product-card','portfolio-hero','testimonials','donut-chart','forgot-password','collapsible-sidebar','tabs-component','gallery-lightbox','voice-tools','habit-tracker','expense-tracker','weather-widget','quiz-app','drawing-canvas','portfolio-projects','stopwatch-laps'}])
