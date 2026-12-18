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

THREE_LOADER = """
function loadThree(cb){
  if(window.THREE){cb();return;}
  var s=document.createElement('script');
  s.src='https://cdnjs.cloudflare.com/ajax/libs/three.js/r128/three.min.js';
  s.onload=cb;
  s.onerror=function(){var el=document.getElementById('threeMsg');if(el)el.textContent='Three.js CDN could not load — check connection.';};
  document.head.appendChild(s);
}
"""

add('three-rotating-cube','Three.js Rotating Cube','Animations & Effects','Your first Three.js scene: cube, camera, lights and a render loop.','🧊','Intermediate',['threejs','webgl','3d','cube'], comp('Three.js Cube','A real WebGL cube — loads three.js from CDN.','<div id="threeBox"><p id="threeMsg">Loading Three.js…</p></div>', '#threeBox{width:min(480px,94vw);height:300px;border-radius:20px;overflow:hidden;background:#0b0812;display:grid;place-items:center;color:#c4b5fd;font-weight:800}#threeBox canvas{display:block}', THREE_LOADER + """
loadThree(function(){
  var box=document.getElementById('threeBox');
  var scene=new THREE.Scene();
  var camera=new THREE.PerspectiveCamera(60,box.clientWidth/300,0.1,1000);
  camera.position.z=5;
  var renderer=new THREE.WebGLRenderer({antialias:true});
  renderer.setSize(box.clientWidth,300);
  box.innerHTML='';box.appendChild(renderer.domElement);
  var geo=new THREE.BoxGeometry(1.6,1.6,1.6);
  var mat=new THREE.MeshStandardMaterial({color:0xf59e0b,roughness:0.35,metalness:0.1});
  var cube=new THREE.Mesh(geo,mat);scene.add(cube);
  var edges=new THREE.LineSegments(new THREE.EdgesGeometry(geo),new THREE.LineBasicMaterial({color:0xffffff}));
  cube.add(edges);
  scene.add(new THREE.AmbientLight(0xffffff,0.55));
  var light=new THREE.PointLight(0xffffff,1.1);light.position.set(4,4,6);scene.add(light);
  (function animate(){requestAnimationFrame(animate);cube.rotation.x+=0.012;cube.rotation.y+=0.018;renderer.render(scene,camera);})();
});
""", bg='#0b0812', ink='#ffffff'), 'Needs internet for the cdnjs three.js r128 build. Swap color/metalness to restyle.', height=540)
add('three-particle-wave','Three.js Particle Wave','Animations & Effects','A plane of 2,500 points rippling like water in WebGL.','🌊','Advanced',['threejs','particles','wave','webgl'], comp('Particle Wave','2,500 points in a sine wave — pure Three.js BufferGeometry.','<div id="threeBox2"><p id="threeMsg">Loading Three.js…</p></div>', '#threeBox2{width:min(520px,96vw);height:320px;border-radius:20px;overflow:hidden;background:#020617;display:grid;place-items:center;color:#7dd3fc;font-weight:800}#threeBox2 canvas{display:block}', THREE_LOADER + """
loadThree(function(){
  var box=document.getElementById('threeBox2');
  var scene=new THREE.Scene();
  var camera=new THREE.PerspectiveCamera(60,box.clientWidth/320,0.1,1000);
  camera.position.set(0,7,13);camera.lookAt(0,0,0);
  var renderer=new THREE.WebGLRenderer({antialias:true});
  renderer.setSize(box.clientWidth,320);
  box.innerHTML='';box.appendChild(renderer.domElement);
  var COUNT=2500,SIZE=22;
  var positions=new Float32Array(COUNT*3);
  var seeds=[];
  for(var i=0;i<COUNT;i++){
    var x=(i%50)/49-0.5,y=Math.floor(i/50)/49-0.5;
    positions[i*3]=x*22;positions[i*3+1]=0;positions[i*3+2]=y*22;
    seeds.push(Math.random()*Math.PI*2);
  }
  var geo=new THREE.BufferGeometry();
  geo.setAttribute('position',new THREE.BufferAttribute(positions,3));
  var pts=new THREE.Points(geo,new THREE.PointsMaterial({color:0x38bdf8,size:0.09}));
  scene.add(pts);
  var t=0;
  (function animate(){requestAnimationFrame(animate);t+=0.03;var pos=geo.attributes.position.array;
    for(var i=0;i<COUNT;i++){pos[i*3+1]=Math.sin(pos[i*3]*0.55+t+seeds[i]*0.25)*0.9+Math.cos(pos[i*3+2]*0.5+t*0.8)*0.6;}
    geo.attributes.position.needsUpdate=true;
    pts.rotation.y=t*0.12;
    renderer.render(scene,camera);})();
});
""", bg='#020617', ink='#ffffff'), 'Heights computed on CPU each frame — move to a shader for 100k+ points.', height=560)
add('three-torus-knot','Three.js Torus Knot','Animations & Effects','Metallic torus knot with studio lights and auto-rotation.','🪢','Intermediate',['threejs','torus','metal','webgl'], comp('Torus Knot','One geometry, two lights, endless spin.','<div id="threeBox3"><p id="threeMsg">Loading Three.js…</p></div>', '#threeBox3{width:min(480px,94vw);height:320px;border-radius:20px;overflow:hidden;background:#12061f;display:grid;place-items:center;color:#f0abfc;font-weight:800}#threeBox3 canvas{display:block}', THREE_LOADER + """
loadThree(function(){
  var box=document.getElementById('threeBox3');
  var scene=new THREE.Scene();
  var camera=new THREE.PerspectiveCamera(55,box.clientWidth/320,0.1,1000);
  camera.position.z=6;
  var renderer=new THREE.WebGLRenderer({antialias:true});
  renderer.setSize(box.clientWidth,320);
  box.innerHTML='';box.appendChild(renderer.domElement);
  var geo=new THREE.TorusKnotGeometry(1.15,0.36,180,28);
  var mat=new THREE.MeshStandardMaterial({color:0xd946ef,roughness:0.22,metalness:0.75});
  var knot=new THREE.Mesh(geo,mat);scene.add(knot);
  scene.add(new THREE.AmbientLight(0xffffff,0.4));
  var key=new THREE.DirectionalLight(0xffffff,1.1);key.position.set(4,5,6);scene.add(key);
  var rim=new THREE.PointLight(0x38bdf8,1.4);rim.position.set(-5,-3,3);scene.add(rim);
  (function animate(){requestAnimationFrame(animate);knot.rotation.x+=0.006;knot.rotation.y+=0.011;knot.rotation.z+=0.003;renderer.render(scene,camera);})();
});
""", bg='#12061f', ink='#ffffff'), 'Metalness needs lights to read — tweak roughness for chrome vs plastic.', height=560)

add('canvas-flow-field','Canvas Flow Field Art','Animations & Effects','Thousands of particles surfing a sine flow field, leaving trails.','🌀','Advanced',['canvas','generative','particles','art'], comp('Flow Field','Particles ride invisible math winds. Click to reseed.','<canvas id="flow" width="520" height="300"></canvas>', 'canvas{width:min(520px,96vw);height:auto;border-radius:20px;background:#020617;cursor:pointer;box-shadow:0 20px 50px rgba(15,23,42,.3)}', "var fc=document.getElementById('flow'),fx=fc.getContext('2d');var parts=[],t=0;function seedFlow(){fx.fillStyle='#020617';fx.fillRect(0,0,520,300);parts=[];for(var i=0;i<420;i++)parts.push({x:Math.random()*520,y:Math.random()*300,vx:0,vy:0,life:60+Math.random()*120});}seedFlow();fc.addEventListener('click',seedFlow);(function loopFlow(){fx.fillStyle='rgba(2,6,23,0.08)';fx.fillRect(0,0,520,300);t+=0.01;parts.forEach(function(p){var ang=Math.sin(p.x*0.012+t)*Math.cos(p.y*0.012-t)*Math.PI*2;p.vx+=(Math.cos(ang)-p.vx)*0.08;p.vy+=(Math.sin(ang)-p.vy)*0.08;p.x+=p.vx*2.2;p.y+=p.vy*2.2;p.life--;fx.strokeStyle='hsl('+(190+Math.sin(t+p.x*0.004)*40)+',90%,65%)';fx.beginPath();fx.moveTo(p.x,p.y);fx.lineTo(p.x-p.vx*3,p.y-p.vy*3);fx.stroke();if(p.life<=0||p.x<0||p.x>520||p.y<0||p.y>300){p.x=Math.random()*520;p.y=Math.random()*300;p.life=60+Math.random()*120;}});requestAnimationFrame(loopFlow);})();", bg='#020617', ink='#ffffff'), 'Fade rect (alpha 0.08) creates trails; angle from sin/cos field.', height=540, )
add('canvas-sine-waves','Canvas Sine Wave Lines','Animations & Effects','Layered sine waves breathing into a landscape.','🌊','Intermediate',['canvas','sine','waves','generative'], comp('Sine Waves','Five translucent waves, one shared clock.','<canvas id="waves" width="520" height="300"></canvas>', 'canvas{width:min(520px,96vw);height:auto;border-radius:20px;background:linear-gradient(180deg,#082f49,#0b1020);box-shadow:0 20px 50px rgba(2,132,199,.25)}', "var wc=document.getElementById('waves'),wx=wc.getContext('2d');var wt=0;(function loopWaves(){wx.clearRect(0,0,520,300);wt+=0.02;for(var layer=0;layer<5;layer++){wx.beginPath();var base=90+layer*38;var amp=16+layer*5;wx.moveTo(0,300);for(var x=0;x<=520;x+=8){var y=base+Math.sin(x*0.02+wt*(1+layer*0.23)+layer)*amp+Math.sin(x*0.006-wt*0.7)*10;wx.lineTo(x,y);}wx.lineTo(520,300);wx.closePath();wx.fillStyle='hsla('+(195+layer*14)+',90%,'+(52-layer*5)+'%,0.35)';wx.fill();}requestAnimationFrame(loopWaves);})();", bg='#082f49', ink='#ffffff'), 'Each layer offset in phase, amplitude and hue — depth from math.', height=520)
add('canvas-orbit-system','Canvas Orbit System','Animations & Effects','Planets orbiting with trails — gravity maths you can see.','🪐','Intermediate',['canvas','orbits','planets','animation'], comp('Orbit System','Three planets, three radii, endless circles.','<canvas id="orbit" width="520" height="320"></canvas>', 'canvas{width:min(520px,96vw);height:auto;border-radius:20px;background:radial-gradient(420px 240px at 50% 50%,#1e1b4b,#050510);box-shadow:0 20px 50px rgba(15,23,42,.3)}', "var oc=document.getElementById('orbit'),ox=oc.getContext('2d');var planets=[{r:58,speed:0.021,size:9,col:'#38bdf8',trail:[]},{r:98,speed:0.013,size:13,col:'#f59e0b',trail:[]},{r:140,speed:0.008,size:17,col:'#ec4899',trail:[]}];var ot=0;for(var i=0;i<110;i++){/* stars drawn inline each frame */}(function loopOrbit(){ox.clearRect(0,0,520,320);ot+=1;ox.fillStyle='rgba(255,255,255,.8)';for(var s=0;s<70;s++){ox.fillRect((s*173)%520,(s*97)%320,2,2);}planets.forEach(function(p){var a=ot*p.speed;var x=260+Math.cos(a)*p.r,y=160+Math.sin(a)*p.r*0.72;p.trail.push({x:x,y:y});if(p.trail.length>46)p.trail.shift();ox.strokeStyle='rgba(255,255,255,.18)';ox.beginPath();ox.ellipse(260,160,p.r,p.r*0.72,0,0,7);ox.stroke();p.trail.forEach(function(tr,k){ox.fillStyle=p.col;ox.globalAlpha=(k/p.trail.length)*0.55;ox.beginPath();ox.arc(tr.x,tr.y,p.size*0.45,0,7);ox.fill();});ox.globalAlpha=1;ox.fillStyle=p.col;ox.beginPath();ox.arc(x,y,p.size,0,7);ox.fill();});ox.fillStyle='#fde68a';ox.beginPath();ox.arc(260,160,22,0,7);ox.fill();ox.fillStyle='#b45309';ox.beginPath();ox.arc(252,152,6,0,7);ox.fill();requestAnimationFrame(loopOrbit);})();", bg='#050510', ink='#ffffff'), 'Ellipse orbits via y-squash 0.72 — tilted solar-system look for free.', height=540)
add('canvas-matrix-rain','Matrix Rain Canvas','Animations & Effects','Falling katakana columns with fading trails.','🟩','Intermediate',['canvas','matrix','rain','terminal'], comp('Matrix Rain','Green code rain — canvas classic, ~30 lines.','<canvas id="matrix" width="520" height="300"></canvas>', 'canvas{width:min(520px,96vw);height:auto;border-radius:20px;background:#000;box-shadow:0 20px 50px rgba(0,0,0,.4)}', "var mc=document.getElementById('matrix'),mx=mc.getContext('2d');var chars='アイウエオカキクケコサシスセソタチツテト0123456789';var fontSize=16,cols2=Math.floor(520/fontSize),drops=[];for(var i=0;i<cols2;i++)drops.push(Math.floor(Math.random()*20));mx.font=fontSize+'px monospace';setInterval(function(){mx.fillStyle='rgba(0,0,0,0.08)';mx.fillRect(0,0,520,300);mx.fillStyle='#22c55e';for(var c=0;c<cols2;c++){var ch=chars[Math.floor(Math.random()*chars.length)];mx.fillText(ch,c*fontSize,drops[c]*fontSize);if(drops[c]*fontSize>300&&Math.random()>0.976)drops[c]=0;drops[c]++;}},50);", bg='#000000', ink='#ffffff'), 'Semi-transparent black each tick fades trails; random resets reseed columns.', height=500)
add('canvas-dvd-bounce','DVD Bounce Screensaver','Animations & Effects','Logo bouncing corner-to-corner, changing color on every hit.','📺','Beginner',['canvas','dvd','bounce','screensaver'], comp('DVD Bounce','Will it hit the corner exactly? Watch forever.','<canvas id="dvd" width="520" height="300"></canvas>', 'canvas{width:min(520px,96vw);height:auto;border-radius:20px;background:#0b1020;box-shadow:0 20px 50px rgba(15,23,42,.3)}', "var dc=document.getElementById('dvd'),dx2=dc.getContext('2d');var bx3=60,by3=50,vx4=2.4,vy4=1.9,hue=200;function loopDvd(){dx2.clearRect(0,0,520,300);bx3+=vx4;by3+=vy4;if(bx3<=0||bx3>=452){vx4*=-1;hue=(hue+70)%360;}if(by3<=0||by3>=258){vy4*=-1;hue=(hue+70)%360;}dx2.fillStyle='hsl('+hue+',90%,62%)';dx2.beginPath();dx2.roundRect?dx2.roundRect(bx3,by3,68,42,10):dx2.rect(bx3,by3,68,42);dx2.fill();dx2.fillStyle='#0b1020';dx2.font='900 24px Inter,sans-serif';dx2.fillText('DVD',bx3+14,by3+29);requestAnimationFrame(loopDvd);}loopDvd();", bg='#0b1020', ink='#ffffff'), 'Bounds check flips velocity and rotates hue each bounce.', height=500)
add('anim-gsap-free-reveal','GSAP-Free Stagger Reveal','Animations & Effects','Scroll-triggered stagger reveals with zero libraries — IO + CSS vars.','✨','Intermediate',['scroll','reveal','stagger','observer'], page('<main><p class="gr-hint">Scroll ↓ cards cascade in with stagger</p><div class="gr-spacer"></div><div class="gr-grid" id="grGrid"></div><div class="gr-spacer"></div><p class="gr-hint">Same effect as GSAP ScrollTrigger — no CDN needed.</p></main>', 'body{margin:0;font-family:Inter,system-ui,sans-serif;background:#f8fafc;color:#0f172a}main{min-height:220vh;max-width:720px;margin:auto;padding:60px 20px;text-align:center}.gr-hint{color:#94a3b8;font-weight:800}.gr-spacer{height:46vh}.gr-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(150px,1fr));gap:13px}.gr-card{background:#fff;border:1px solid #e2e8f0;border-radius:19px;padding:22px;text-align:center;opacity:0;transform:translateY(34px) scale(.96);transition:opacity .65s ease,transform .65s cubic-bezier(.2,.8,.2,1);transition-delay:var(--d)}.gr-card.in{opacity:1;transform:none}.gr-card span{font-size:2.2rem;display:block;margin-bottom:9px}', "var items2=[['🚀','Fast'],['🎨','Pretty'],['⚡','Light'],['🧩','Modular']];grGrid.innerHTML=items2.map(function(it,i){return '<div class=\"gr-card\" style=\"--d:'+(i*0.13)+'s\"><span>'+it[0]+'</span><b>'+it[1]+'</b></div>'}).join('');var io3=new IntersectionObserver(function(es){es.forEach(function(en){if(en.isIntersecting){en.target.querySelectorAll('.gr-card').forEach(function(c){c.classList.add('in')});io3.unobserve(en.target);}});},{threshold:0.3});io3.observe(grGrid);"), 'Per-card --d delay creates the stagger; IO adds .in once. Scroll inside the preview.', height=700)
add('anim-parallax-hero','Parallax Hero Layers','Animations & Effects','Hero layers drift at different speeds while scrolling.','🪐','Intermediate',['parallax','hero','scroll','layers'], page('<section class="phero"><div class="player far" data-speed="0.18">⭐</div><div class="player mid" data-speed="0.42">🌙</div><div class="player near" data-speed="0.7">🚀</div><div class="phcontent"><span class="phkick">SCROLL DOWN</span><h1>Depth is just different speeds</h1><p>Stars crawl, the moon glides, the rocket races — all from one scroll handler.</p></div><div class="phfiller"></div></section>', 'body{margin:0;font-family:Inter,system-ui,sans-serif;background:linear-gradient(180deg,#0b0812,#312e81 60%,#fbbf24);color:#fff;overflow-x:hidden}.phero{position:relative;min-height:230vh}.player{position:absolute;font-size:3rem;will-change:transform}.player.far{top:12%;right:14%}.player.mid{top:38%;left:12%;font-size:4rem}.player.near{top:64%;right:20%;font-size:3.4rem}.phcontent{position:sticky;top:0;height:100vh;display:grid;place-items:center;align-content:center;text-align:center;padding:24px}.phkick{color:#f59e0b;font-weight:900;letter-spacing:.18em;font-size:.8rem}.phcontent h1{font-size:clamp(2rem,6vw,3.8rem);margin:14px 0 10px;max-width:640px}.phcontent p{color:#ddd6fe;max-width:480px;line-height:1.65}.phfiller{height:120vh}', "var layers=document.querySelectorAll('.player');addEventListener('scroll',function(){layers.forEach(function(l){l.style.transform='translateY('+(scrollY*l.dataset.speed)+'px)';});},{passive:true});"), 'Sticky content + translateY(scrollY × speed) per layer. Scroll inside the preview.', height=700)
add('canvas-snowfall','Interactive Snowfall Canvas','Animations & Effects','Snowfall with a wind slider you control.','❄️','Intermediate',['canvas','snow','winter','particles'], comp('Snowfall','Wind slider steers every flake.','<canvas id="snow" width="520" height="300"></canvas><label class="windrow">Wind <input type="range" id="windRange" min="-3" max="3" step="0.5" value="0.6"> <b id="windVal">0.6</b></label>', 'canvas{width:min(520px,96vw);height:auto;border-radius:20px;background:linear-gradient(180deg,#0c4a6e,#082f49);box-shadow:0 20px 50px rgba(2,132,199,.3)}.windrow{font-weight:900;display:flex;gap:10px;align-items:center}', "var sc2=document.getElementById('snow'),sx=sc2.getContext('2d');var flakes=[];for(var i=0;i<130;i++)flakes.push({x:Math.random()*520,y:Math.random()*300,r:1+Math.random()*3.2,s:0.5+Math.random()*1.6,ph:Math.random()*7});windRange.addEventListener('input',function(){windVal.textContent=Number(windRange.value).toFixed(1);});(function loopSnow(){sx.clearRect(0,0,520,300);var wind=Number(windRange.value);flakes.forEach(function(f){f.y+=f.s;f.ph+=0.02;f.x+=wind*0.7+Math.sin(f.ph)*0.5;if(f.y>302){f.y=-6;f.x=Math.random()*520;}if(f.x>524)f.x=-4;if(f.x<-4)f.x=524;sx.fillStyle='rgba(255,255,255,.92)';sx.beginPath();sx.arc(f.x,f.y,f.r,0,7);sx.fill();});requestAnimationFrame(loopSnow);})();", bg='#082f49', ink='#ffffff'), 'Per-flake phase gives the sway; wind is one shared variable.', height=540)
add('canvas-paint-blend','Blend Mode Paint','Animations & Effects','Painting with hue-rotating composite glow stamps.','🎨','Intermediate',['canvas','paint','blend','draw'], comp('Blend Paint','Drag to paint glowing hue stamps.','<canvas id="paint" width="520" height="300"></canvas><button class="pbtn" id="paintClear">Clear canvas</button>', 'canvas{width:min(520px,96vw);height:auto;border-radius:20px;background:#050510;cursor:crosshair;touch-action:none;box-shadow:0 20px 50px rgba(15,23,42,.3)}.pbtn{border:0;background:#0f172a;color:#fff;border-radius:999px;padding:12px 20px;font-weight:900;cursor:pointer}', "var pc2=document.getElementById('paint'),pxx=pc2.getContext('2d');pxx.fillStyle='#050510';pxx.fillRect(0,0,520,300);var drawing=false,hue2=0,last={x:0,y:0};function pos(e){var r=pc2.getBoundingClientRect();return {x:(e.clientX-r.left)*(520/r.width),y:(e.clientY-r.top)*(300/r.height)};}pc2.addEventListener('pointerdown',function(e){drawing=true;last=pos(e);});pc2.addEventListener('pointermove',function(e){if(!drawing)return;var p=pos(e);hue2=(hue2+2)%360;pxx.globalCompositeOperation='lighter';pxx.strokeStyle='hsl('+hue2+',95%,60%)';pxx.lineWidth=15;pxx.lineCap='round';pxx.beginPath();pxx.moveTo(last.x,last.y);pxx.lineTo(p.x,p.y);pxx.stroke();last=p;});addEventListener('pointerup',function(){drawing=false;});paintClear.onclick=function(){pxx.globalCompositeOperation='source-over';pxx.fillStyle='#050510';pxx.fillRect(0,0,520,300);};", bg='#050510', ink='#ffffff'), 'lighter composite makes overlapping strokes glow and mix.', height=540)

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
