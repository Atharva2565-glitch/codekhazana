import json, sys
sys.stdout.reconfigure(encoding='utf-8')
REPO = r'C:\Users\Atharva Suryawanshi\AppData\Local\Temp\opencode\repos\codekhazana'
P = REPO + '/snippets.js'
text = open(P, encoding='utf-8').read()
items = json.loads(text[text.index('['):text.rindex('];')+1])
seen = {s['id'] for s in items}
ds = json.load(open(REPO + '/data/dsa-viz-bfs-graph.json', encoding='utf-8'))
BASE_CSS = ds['files'][1]['code']

def add(sid, title, sub, icon, difficulty, tags, howto, body, extra_css, js_lines, cat='Developer Tools', featured=False, height=660):
    if sid in seen:
        print('skip duplicate', sid); return
    seen.add(sid)
    css = BASE_CSS + extra_css
    js_full = '\n'.join(js_lines) + '\n'
    html = ('<!DOCTYPE html><html lang="en"><head><meta charset="UTF-8">'
            '<meta name="viewport" content="width=device-width, initial-scale=1.0">'
            '<style>' + css + '</style></head><body>' + body +
            '<script>' + js_full + '</script></body></html>')
    files = [{'name': 'index.html', 'lang': 'html', 'code': body},
             {'name': 'style.css', 'lang': 'css', 'code': css},
             {'name': 'script.js', 'lang': 'js', 'code': js_full}]
    data = {'id': sid, 'files': files, 'preview': html, 'howto': howto}
    with open(REPO + '/data/' + sid + '.json', 'w', encoding='utf-8') as f:
        f.write(json.dumps(data, ensure_ascii=False))
    items.append({'id': sid, 'title': title, 'category': cat, 'desc': howto,
                  'icon': icon, 'difficulty': difficulty, 'tags': tags, 'stacks': ['html'],
                  'previewHeight': height, 'hasPreview': True, 'featured': featured})

def card(title, sub, inner):
    return ('<main><h1>' + title + '</h1><p class="sub2">' + sub + '</p>'
            '<div class="stage"><div class="vizcard" style="width:min(680px,96vw)">' + inner + '</div></div></main>')

CVS = 'style="max-width:100%;height:auto;display:block;margin:10px auto 0;border-radius:12px;background:#0f172a"'

# 1 physics playground
body = card('2D Physics Playground', 'Bodies collide, bounce and can be dragged/throws. Gravity slider included.',
  '<canvas id="physCv" width="560" height="340" ' + CVS + '></canvas>'
  '<div class="vizmsg" id="out">Bouncing… drag any ball and throw it.</div>'
  '<div class="vizbtns" style="justify-content:center"><label style="font-weight:800">Gravity <input id="gravR" type="range" min="0" max="100" value="35"> <span id="gravVal">0.35</span></label>'
  '<button id="addBtn">Drop 3 balls</button><button id="resetBtn" class="alt">Reset</button></div>')
js = [
 "var cv=document.getElementById('physCv'),ctx=cv.getContext('2d'),out=document.getElementById('out');",
 "var W=560,H=340,bodies=[],drag=null,lastPos=null;",
 "var COLORS=['#38bdf8','#f472b6','#fbbf24','#34d399','#a78bfa','#f87171','#60a5fa','#fb923c'];",
 "function spawn(n){for(var i=0;i<n;i++)bodies.push({x:60+Math.random()*(W-120),y:30+Math.random()*80,vx:(Math.random()-0.5)*3,vy:Math.random()*2,r:11+Math.random()*13,c:COLORS[Math.floor(Math.random()*COLORS.length)]});}",
 "function reset(){bodies=[];spawn(12);out.textContent='12 balls — drag one and throw it.';}",
 "function stepBall(b,g){b.vy+=g;b.x+=b.vx;b.y+=b.vy;",
 "  if(b.x<b.r){b.x=b.r;b.vx=Math.abs(b.vx)*0.84;}if(b.x>W-b.r){b.x=W-b.r;b.vx=-Math.abs(b.vx)*0.84;}",
 "  if(b.y<b.r){b.y=b.r;b.vy=Math.abs(b.vy)*0.84;}if(b.y>H-b.r){b.y=H-b.r;b.vy=-Math.abs(b.vy)*0.84;}}",
 "function collide(){for(var i=0;i<bodies.length;i++)for(var j=i+1;j<bodies.length;j++){var a=bodies[i],b=bodies[j];var dx=b.x-a.x,dy=b.y-a.y;var d2=dx*dx+dy*dy;var min=a.r+b.r;",
 "  if(d2<min*min&&d2>0.01){var d=Math.sqrt(d2),nx=dx/d,ny=dy/d,overlap=(min-d)/2;a.x-=nx*overlap;a.y-=ny*overlap;b.x+=nx*overlap;b.y+=ny*overlap;",
 "    var rvx=b.vx-a.vx,rvy=b.vy-a.vy,imp=-(rvx*nx+rvy*ny)*0.9;a.vx-=imp*nx*0.5;a.vy-=imp*ny*0.5;b.vx+=imp*nx*0.5;b.vy+=imp*ny*0.5;}}}",
 "function frame(){requestAnimationFrame(frame);var g=parseFloat(document.getElementById('gravR').value)/100;",
 "  bodies.forEach(function(b){if(b!==drag)stepBall(b,g);});collide();",
 "  ctx.fillStyle='#0f172a';ctx.fillRect(0,0,W,H);ctx.strokeStyle='rgba(148,163,184,0.18)';for(var gx=0;gx<=W;gx+=40){ctx.beginPath();ctx.moveTo(gx,0);ctx.lineTo(gx,H);ctx.stroke();}",
 "  bodies.forEach(function(b){ctx.beginPath();ctx.arc(b.x,b.y,b.r,0,Math.PI*2);ctx.fillStyle=b.c;ctx.fill();ctx.beginPath();ctx.arc(b.x-b.r*0.3,b.y-b.r*0.3,b.r*0.28,0,Math.PI*2);ctx.fillStyle='rgba(255,255,255,0.65)';ctx.fill();});}",
 "function posOf(e){var r=cv.getBoundingClientRect();return [(e.clientX-r.left)*W/r.width,(e.clientY-r.top)*H/r.height];}",
 "cv.addEventListener('pointerdown',function(e){var p=posOf(e);drag=null;for(var i=bodies.length-1;i>=0;i--){var b=bodies[i];if(Math.hypot(b.x-p[0],b.y-p[1])<=b.r+4){drag=b;lastPos=p;break;}}});",
 "cv.addEventListener('pointermove',function(e){if(!drag)return;var p=posOf(e);drag.vx=(p[0]-lastPos[0])*0.55;drag.vy=(p[1]-lastPos[1])*0.55;drag.x=p[0];drag.y=p[1];lastPos=p;});",
 "window.addEventListener('pointerup',function(){drag=null;});",
 "document.getElementById('gravR').oninput=function(){document.getElementById('gravVal').textContent=(this.value/100).toFixed(2);};",
 "document.getElementById('addBtn').onclick=function(){spawn(3);out.textContent=bodies.length+' balls now.';};",
 "document.getElementById('resetBtn').onclick=reset;",
 "reset();frame();",
]
add('eng-physics-playground', '2D Physics Playground', 'Elastic circle collisions, wall bounce, drag-and-throw, gravity slider.', '🎱',
 'Hard', ['physics', 'canvas', 'simulation', 'engine'],
 'Verlet-free impulse collisions with restitution; drag any ball to throw it.',
 body, '', js, featured=True)

# 2 cloth
body = card('Verlet Cloth Simulation', 'A pinned grid cloth with constraint relaxation — drag it, change the wind.',
  '<canvas id="clothCv" width="520" height="340" ' + CVS + '></canvas>'
  '<div class="vizmsg" id="out">Cloth live — grab and pull the fabric.</div>'
  '<div class="vizbtns" style="justify-content:center"><label style="font-weight:800">Wind <input id="windR" type="range" min="-30" max="60" value="10"> <span id="windVal">10</span></label>'
  '<button id="resetBtn" class="alt">Reset cloth</button></div>')
js = [
 "var cv=document.getElementById('clothCv'),ctx=cv.getContext('2d'),out=document.getElementById('out');",
 "var W=520,H=340,COLS=15,ROWS=10,SP=30,OX=50,OY=36,pts=[],cons=[],drag=null,t=0;",
 "function build(){pts=[];cons=[];for(var r=0;r<ROWS;r++)for(var c=0;c<COLS;c++)pts.push({x:OX+c*SP,y:OY+r*SP,px:OX+c*SP,py:OY+r*SP,pinned:r===0});",
 "  function id(r,c){return r*COLS+c;}",
 "  for(var r=0;r<ROWS;r++)for(var c=0;c<COLS;c++){if(c<COLS-1)cons.push([id(r,c),id(r,c+1),SP]);if(r<ROWS-1)cons.push([id(r,c),id(r+1,c),SP]);}}",
 "function satisfy(){for(var k=0;k<cons.length;k++){var cn=cons[k],a=pts[cn[0]],b=pts[cn[1]],rest=cn[2];var dx=b.x-a.x,dy=b.y-a.y;var d=Math.sqrt(dx*dx+dy*dy)||0.0001;var diff=(d-rest)/d*0.5;",
 "  if(!a.pinned){a.x-=dx*diff*(b.pinned?2:1);}if(!b.pinned){b.x+=dx*diff*(a.pinned?2:1);}if(!a.pinned){a.y-=dy*diff*(b.pinned?2:1);}if(!b.pinned){b.y+=dy*diff*(a.pinned?2:1);}}}",
 "function stepSim(){var wind=parseFloat(document.getElementById('windR').value)*0.012*Math.sin(t*0.02);t++;",
 "  pts.forEach(function(p){if(p.pinned||p===drag)return;var vx=(p.x-p.px)*0.985,vy=(p.y-p.py)*0.985;p.px=p.x;p.py=p.y;p.x+=vx+wind;p.y+=vy+0.45;});",
 "  for(var i=0;i<3;i++){satisfy();pts.forEach(function(p){if(p.pinned)return;p.x=Math.max(-30,Math.min(W+30,p.x));p.y=Math.min(H+20,p.y);});}}",
 "function draw(){ctx.fillStyle='#0f172a';ctx.fillRect(0,0,W,H);ctx.strokeStyle='rgba(125,211,252,0.75)';ctx.lineWidth=1.4;ctx.beginPath();",
 "  cons.forEach(function(cn){var a=pts[cn[0]],b=pts[cn[1]];ctx.moveTo(a.x,a.y);ctx.lineTo(b.x,b.y);});ctx.stroke();",
 "  ctx.fillStyle='#f8fafc';pts.forEach(function(p){ctx.beginPath();ctx.arc(p.x,p.y,p.pinned?3.4:2,0,Math.PI*2);ctx.fillStyle=p.pinned?'#f59e0b':'#bae6fd';ctx.fill();});}",
 "function frame(){requestAnimationFrame(frame);stepSim();draw();}",
 "function posOf(e){var r=cv.getBoundingClientRect();return [(e.clientX-r.left)*W/r.width,(e.clientY-r.top)*H/r.height];}",
 "cv.addEventListener('pointerdown',function(e){var p=posOf(e),best=null,bd=1e9;pts.forEach(function(pt){var d=Math.hypot(pt.x-p[0],pt.y-p[1]);if(d<bd){bd=d;best=pt;}});if(best&&bd<26){drag=best;best.px=p[0];best.py=p[1];}});",
 "cv.addEventListener('pointermove',function(e){if(!drag)return;var p=posOf(e);drag.x=p[0];drag.y=p[1];drag.px=p[0];drag.py=p[1];});",
 "window.addEventListener('pointerup',function(){drag=null;});",
 "document.getElementById('windR').oninput=function(){document.getElementById('windVal').textContent=this.value;};",
 "document.getElementById('resetBtn').onclick=function(){build();out.textContent='Cloth reset — drag the fabric.';};",
 "build();frame();",
]
add('hard-cloth-sim', 'Verlet Cloth Simulation', 'Constraint-relaxed cloth pinned at the top — drag it, blow it.', '🧣',
 'Hard', ['physics', 'verlet', 'cloth', 'canvas'],
 'Verlet integration + 3 relaxation passes per frame; top row pinned, wind slider drives gusts.',
 body, '', js, featured=True)

# 3 n-body
body = card('N-Body Gravity Simulator', 'Mutual gravity with softening — click anywhere to launch a new orbiting body.',
  '<canvas id="nbodyCv" width="520" height="340" ' + CVS + '></canvas>'
  '<div class="vizmsg" id="out">Click the canvas to add a body.</div>'
  '<div class="vizbtns" style="justify-content:center"><button id="resetBtn">Reset system</button><button id="clearBtn" class="alt">Clear trails</button></div>')
js = [
 "var cv=document.getElementById('nbodyCv'),ctx=cv.getContext('2d'),out=document.getElementById('out');",
 "var W=520,H=340,G=0.55,bodies=[],frames=0;",
 "var COLORS=['#38bdf8','#f472b6','#fbbf24','#34d399','#a78bfa','#fb923c','#e2e8f0'];",
 "function addBody(x,y,vx,vy,m,c){bodies.push({x:x,y:y,vx:vx,vy:vy,m:m,c:c,trail:[]});}",
 "function reset(){bodies=[];addBody(W/2,H/2,0,0,2600,'#f59e0b');",
 "  [[150,0],[210,0.4],[-180,0.9]].forEach(function(o,i){var x=W/2+o[0],y=H/2+o[0]*0.22;var sp=Math.sqrt(G*2600/Math.max(40,Math.abs(o[0])));addBody(x,y,0,(o[0]>0?sp:-sp)*0.9,26,COLORS[(i+1)%COLORS.length]);});",
 "  out.textContent=bodies.length+' bodies — click canvas to add another orbiter.';}",
 "function stepSim(){for(var i=0;i<bodies.length;i++){var a=bodies[i];var fx=0,fy=0;",
 "    for(var j=0;j<bodies.length;j++){if(i===j)continue;var b=bodies[j];var dx=b.x-a.x,dy=b.y-a.y;var d2=dx*dx+dy*dy+90;var d=Math.sqrt(d2);var f=G*a.m*b.m/(d2*d);fx+=dx*f;fy+=dy*f;}",
 "    a.vx+=fx/a.m;a.vy+=fy/a.m;a.x+=a.vx;a.y+=a.vy;a.trail.push([a.x,a.y]);if(a.trail.length>46)a.trail.shift();}}",
 "function draw(){ctx.fillStyle='rgba(2,6,23,0.32)';ctx.fillRect(0,0,W,H);",
 "  bodies.forEach(function(b){if(b.trail.length>1){ctx.beginPath();b.trail.forEach(function(p,i){if(i===0)ctx.moveTo(p[0],p[1]);else ctx.lineTo(p[0],p[1]);});ctx.strokeStyle=b.c+'55';ctx.lineWidth=1.2;ctx.stroke();}",
 "    ctx.beginPath();ctx.arc(b.x,b.y,Math.max(2.4,Math.min(9,b.m/320)),0,Math.PI*2);ctx.fillStyle=b.c;ctx.fill();});}",
 "function frame(){requestAnimationFrame(frame);stepSim();draw();}",
 "cv.addEventListener('pointerdown',function(e){var r=cv.getBoundingClientRect();var x=(e.clientX-r.left)*W/r.width,y=(e.clientY-r.top)*H/r.height;",
 "  var dx=x-W/2,dy=y-H/2,d=Math.max(30,Math.hypot(dx,dy));var sp=Math.sqrt(G*2600/d);",
 "  addBody(x,y,-dy/d*sp*0.92,dx/d*sp*0.92,26,COLORS[Math.floor(Math.random()*COLORS.length)]);",
 "  out.textContent=bodies.length+' bodies — launched tangentially at ('+Math.round(x)+', '+Math.round(y)+').';});",
 "document.getElementById('resetBtn').onclick=reset;",
 "document.getElementById('clearBtn').onclick=function(){bodies.forEach(function(b){b.trail=[];});ctx.fillStyle='#020617';ctx.fillRect(0,0,W,H);};",
 "reset();ctx.fillStyle='#020617';ctx.fillRect(0,0,W,H);frame();",
]
add('eng-nbody-gravity', 'N-Body Gravity Simulator', 'Bodies attract each other (softened inverse-square) — click to add orbiters.', '🪐',
 'Advanced', ['physics', 'gravity', 'space', 'canvas'],
 'O(n²) pairwise gravity with softening; click launches a body tangentially into orbit.',
 body, '', js)

# 4 force graph
body = card('Force-Directed Graph', 'Repulsion + springs settle the layout — drag any node.', 'skip')
body = card('Force-Directed Graph', 'Repulsion + springs settle the layout — drag any node.',
  '<canvas id="forceCv" width="560" height="340" ' + CVS + '></canvas>'
  '<div class="vizmsg" id="out">Simulating layout…</div>'
  '<div class="vizbtns" style="justify-content:center"><button id="resetBtn" class="alt">Reset layout</button></div>')
js = [
 "var cv=document.getElementById('forceCv'),ctx=cv.getContext('2d'),out=document.getElementById('out');",
 "var W=560,H=340,nodes=[],edges=[],drag=null;",
 "var LABELS=['A','B','C','D','E','F','G','H','I','J','K','L','M','N','O','P'];",
 "function build(){nodes=[];edges=[];LABELS.forEach(function(l,i){nodes.push({x:60+Math.random()*(W-120),y:50+Math.random()*(H-100),vx:0,vy:0,label:l});});",
 "  var seen={};function link(a,b){var k=Math.min(a,b)+'-'+Math.max(a,b);if(!seen[k]){seen[k]=1;edges.push([a,b]);}}",
 "  for(var i=0;i<16;i++){link(i,(i+1)%16);link(i,(i+3)%16);link(i,(i+7)%16);}drag=null;}",
 "function stepSim(){for(var i=0;i<nodes.length;i++){var a=nodes[i];",
 "    for(var j=i+1;j<nodes.length;j++){var b=nodes[j];var dx=b.x-a.x,dy=b.y-a.y;var d2=dx*dx+dy*dy+40;var d=Math.sqrt(d2);var f=2600/(d2*d);var fx=dx*f,fy=dy*f;a.vx-=fx;a.vy-=fy;b.vx+=fx;b.vy+=fy;}",
 "    a.vx+=(W/2-a.x)*0.0035;a.vy+=(H/2-a.y)*0.0035;}",
 "  edges.forEach(function(e){var a=nodes[e[0]],b=nodes[e[1]];var dx=b.x-a.x,dy=b.y-a.y;var d=Math.sqrt(dx*dx+dy*dy)||0.001;var f=(d-95)*0.022;var fx=dx/d*f,fy=dy/d*f;a.vx+=fx;a.vy+=fy;b.vx-=fx;b.vy-=fy;});",
 "  nodes.forEach(function(n){if(n===drag)return;n.vx*=0.82;n.vy*=0.82;n.x+=n.vx;n.y+=n.vy;n.x=Math.max(14,Math.min(W-14,n.x));n.y=Math.max(14,Math.min(H-14,n.y));});}",
 "function draw(){ctx.fillStyle='#f8fafc';ctx.fillRect(0,0,W,H);ctx.strokeStyle='#cbd5e1';ctx.lineWidth=1.4;ctx.beginPath();",
 "  edges.forEach(function(e){ctx.moveTo(nodes[e[0]].x,nodes[e[0]].y);ctx.lineTo(nodes[e[1]].x,nodes[e[1]].y);});ctx.stroke();",
 "  nodes.forEach(function(n,i){ctx.beginPath();ctx.arc(n.x,n.y,11,0,Math.PI*2);ctx.fillStyle='hsl('+((i*47)%360)+',70%,55%)';ctx.fill();ctx.fillStyle='#fff';ctx.font='bold 10px Inter,sans-serif';ctx.textAlign='center';ctx.fillText(n.label,n.x,n.y+3.5);});}",
 "function frame(){requestAnimationFrame(frame);stepSim();draw();}",
 "function posOf(e){var r=cv.getBoundingClientRect();return [(e.clientX-r.left)*W/r.width,(e.clientY-r.top)*H/r.height];}",
 "cv.addEventListener('pointerdown',function(e){var p=posOf(e);drag=null;nodes.forEach(function(n){if(Math.hypot(n.x-p[0],n.y-p[1])<16)drag=n;});});",
 "cv.addEventListener('pointermove',function(e){if(!drag)return;var p=posOf(e);drag.x=p[0];drag.y=p[1];drag.vx=0;drag.vy=0;});",
 "window.addEventListener('pointerup',function(){drag=null;});",
 "document.getElementById('resetBtn').onclick=function(){build();};",
 "build();frame();out.textContent='16 nodes · '+edges.length+' edges — forces settling live; drag a node.';",
]
add('hard-force-graph', 'Force-Directed Graph', 'Spring-electrical layout simulation — drag nodes, watch it re-settle.', '🕸️',
 'Hard', ['graph', 'physics', 'canvas', 'simulation'],
 'Repulsion + spring + centering forces, damped integration each frame.',
 body, '', js, featured=True)

# 5 flow field
body = card('Flow Field Particles', 'Particles surf a sine/cosine vector field with fading trails.',
  '<canvas id="flowCv" width="560" height="320" ' + CVS + '></canvas>'
  '<div class="vizmsg" id="out">Flowing — raise the speed slider.</div>'
  '<div class="vizbtns" style="justify-content:center"><label style="font-weight:800">Speed <input id="speedR" type="range" min="30" max="400" value="130"> <span id="speedVal">1.3</span></label></div>')
js = [
 "var cv=document.getElementById('flowCv'),ctx=cv.getContext('2d'),out=document.getElementById('out');",
 "var W=560,H=320,parts=[],t=0;",
 "function spawn(p){p.x=Math.random()*W;p.y=Math.random()*H;p.life=0;p.max=60+Math.random()*140;return p;}",
 "for(var i=0;i<380;i++)parts.push(spawn({}));",
 "ctx.fillStyle='#020617';ctx.fillRect(0,0,W,H);",
 "function frame(){requestAnimationFrame(frame);t+=0.005;var sp=parseFloat(document.getElementById('speedR').value)/100;",
 "  ctx.fillStyle='rgba(2,6,23,0.075)';ctx.fillRect(0,0,W,H);",
 "  parts.forEach(function(p){var ang=(Math.sin(p.x*0.008+t)+Math.cos(p.y*0.008-t*0.7))*2.3;var nx=p.x+Math.cos(ang)*sp*2.1,ny=p.y+Math.sin(ang)*sp*2.1;",
 "    ctx.beginPath();ctx.moveTo(p.x,p.y);ctx.lineTo(nx,ny);ctx.strokeStyle='hsl('+(190+p.life*0.7)+',95%,'+(55+Math.sin(p.life*0.1)*12)+'%)';ctx.lineWidth=1.3;ctx.stroke();",
 "    p.x=nx;p.y=ny;p.life++;if(p.life>p.max||p.x<0||p.x>W||p.y<0||p.y>H)spawn(p);});}",
 "document.getElementById('speedR').oninput=function(){document.getElementById('speedVal').textContent=(this.value/100).toFixed(1);};",
 "frame();out.textContent='380 particles riding the field — trails fade every frame.';",
]
add('adv-flow-field', 'Flow Field Particles', 'A living vector field — sine/cosine angles steer 380 fading trails.', '🌊',
 'Advanced', ['canvas', 'particles', 'flow-field', 'animation'],
 'Angle(p) = sin/cos field; short line segments per frame with exponential fade.',
 body, '', js, cat='Animations & Effects')

# 6 fourier epicycle
body = card('Fourier Epicycle Drawing', 'Discrete Fourier transform turns a heart path into rotating circles that draw it.',
  '<canvas id="fourCv" width="520" height="320" ' + CVS + '></canvas>'
  '<div class="vizmsg" id="out">Computing DFT…</div>')
js = [
 "var cv=document.getElementById('fourCv'),ctx=cv.getContext('2d'),out=document.getElementById('out');",
 "var W=520,H=320,N=200,CX=W/2,CY=H/2+6,SCALE=8.2;",
 "var pts=[];for(var i=0;i<N;i++){var t2=i/N*Math.PI*2;var x=16*Math.pow(Math.sin(t2),3);var y=13*Math.cos(t2)-5*Math.cos(2*t2)-2*Math.cos(3*t2)-Math.cos(4*t2);pts.push([x*SCALE,-y*SCALE]);}",
 "var coeffs=[];for(var k=0;k<N;k++){var reX=0,imX=0,reY=0,imY=0;",
 "  for(var j=0;j<N;j++){var ang=2*Math.PI*k*j/N;var c=Math.cos(ang),s=Math.sin(ang);reX+=pts[j][0]*c;imX-=pts[j][0]*s;reY+=pts[j][1]*c;imY-=pts[j][1]*s;}",
 "  coeffs.push({k:k,cx:reX/N,cy:imX/N,dx:reY/N,dy:imY/N,amp:Math.hypot(reX/N,imX/N)+Math.hypot(reY/N,imY/N)});}",
 "coeffs.sort(function(a,b){return b.amp-a.amp;});coeffs=coeffs.slice(0,72);",
 "coeffs.sort(function(a,b){return a.k-b.k;});",
 "var phase=0,trail=[];",
 "function frame(){requestAnimationFrame(frame);ctx.fillStyle='#0b1020';ctx.fillRect(0,0,W,H);",
 "  var x=CX,y=CY;",
 "  coeffs.forEach(function(c2){var px=x,py=y;var ang=2*Math.PI*c2.k*phase;",
 "    x+=c2.cx*Math.cos(ang)-c2.cy*Math.sin(ang);y+=c2.dx*Math.cos(ang)-c2.dy*Math.sin(ang);",
 "    ctx.beginPath();ctx.arc(px,py,Math.max(1,Math.hypot(c2.cx,c2.cy)),0,Math.PI*2);ctx.strokeStyle='rgba(125,211,252,0.35)';ctx.lineWidth=1;ctx.stroke();",
 "    ctx.beginPath();ctx.moveTo(px,py);ctx.lineTo(x,y);ctx.strokeStyle='rgba(125,211,252,0.5)';ctx.stroke();});",
 "  trail.push([x,y]);if(trail.length>420)trail.shift();",
 "  ctx.beginPath();trail.forEach(function(p,i){if(i===0)ctx.moveTo(p[0],p[1]);else ctx.lineTo(p[0],p[1]);});ctx.strokeStyle='#f472b6';ctx.lineWidth=2;ctx.stroke();",
 "  ctx.beginPath();ctx.arc(x,y,3.4,0,Math.PI*2);ctx.fillStyle='#fff';ctx.fill();",
 "  phase+=2/N;if(phase>=1)phase-=1;}",
 "frame();out.textContent='72 harmonics approximating the heart — the pink tip traces the DFT sum.';",
]
add('adv-fourier-epicycle', 'Fourier Epicycle Drawing', '72 DFT harmonics draw a heart — circles summing into a curve.', '❤️',
 'Advanced', ['fourier', 'dft', 'canvas', 'animation'],
 'Real DFT over 200 path samples; strongest harmonics drawn as rotating vector chains.',
 body, '', js, cat='Animations & Effects', featured=True)

# 7 code editor highlight
body = card('Code Editor with Highlighting', 'Textarea-over-pre editor: live JS highlighting, line numbers, Tab support, download.',
  '<div class="ed-wrap"><pre id="edGutter" class="ed-gutter"></pre><div class="ed-stack"><pre id="edPre" aria-hidden="true"><code id="edCode"></code></pre>'
  '<textarea id="edArea" spellcheck="false" aria-label="Code editor"></textarea></div></div>'
  '<div class="vizmsg" id="out">Edit the code — Tab inserts spaces.</div>'
  '<div class="vizbtns" style="justify-content:center"><button id="dlBtn">Download .js</button><button id="resetEdBtn" class="alt">Reset sample</button></div>')
css7 = '.ed-wrap{display:flex;background:#0f172a;border-radius:14px;overflow:hidden;text-align:left;margin-top:12px;border:1px solid #1e293b}.ed-gutter{margin:0;padding:14px 10px;background:#0b1226;color:#64748b;font-family:Consolas,monospace;font-size:13px;line-height:1.55;text-align:right;overflow:hidden;min-width:44px}.ed-stack{position:relative;flex:1;height:280px}#edPre{position:absolute;inset:0;margin:0;padding:14px;overflow:hidden;pointer-events:none}#edPre code{font-family:Consolas,monospace;font-size:13px;line-height:1.55;color:#e2e8f0;white-space:pre}#edArea{position:absolute;inset:0;width:100%;height:100%;padding:14px;background:transparent;color:transparent;caret-color:#fff;border:0;outline:none;resize:none;font-family:Consolas,monospace;font-size:13px;line-height:1.55;white-space:pre;overflow:auto}.tk-k{color:#c084fc}.tk-s{color:#86efac}.tk-c{color:#64748b;font-style:italic}.tk-n{color:#fbbf24}'
js = [
 "var area=document.getElementById('edArea'),pre=document.getElementById('edPre'),codeEl=document.getElementById('edCode'),gutter=document.getElementById('edGutter'),out=document.getElementById('out');",
 "var SAMPLE=[\"function greet(name) {\",\"  const msg = 'Hello, ' + name;\",\"  return msg.toUpperCase();\",\"}\",\"\",\"for (let i = 0; i < 3; i++) {\",\"  console.log(greet('Developer #' + i));\",\"}\"].join('\\n');",
 "function esc(s){return s.replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;');}",
 "function highlight(src){return esc(src).replace(/(\\/\\/[^\\n]*)|(\"(?:[^\"\\\\]|\\\\.)*\"|'(?:[^'\\\\]|\\\\.)*')|\\b(const|let|var|function|return|if|else|for|while|new|class|typeof|await|async)\\b|(\\b\\d+(?:\\.\\d+)?\\b)/g,function(m,com,str,kw,num){",
 "  if(com)return '<span class=\"tk-c\">'+m+'</span>';",
 "  if(str)return '<span class=\"tk-s\">'+m+'</span>';",
 "  if(kw)return '<span class=\"tk-k\">'+m+'</span>';",
 "  if(num)return '<span class=\"tk-n\">'+m+'</span>';",
 "  return m;});}",
 "function paint(){var src=area.value;codeEl.innerHTML=highlight(src)+'\\n';var lines=src.split('\\n').length;var g='';for(var i=1;i<=lines;i++)g+=i+'\\n';gutter.textContent=g;out.textContent=lines+' lines · '+src.length+' chars';pre.scrollTop=area.scrollTop;pre.scrollLeft=area.scrollLeft;gutter.scrollTop=area.scrollTop;}",
 "area.addEventListener('input',paint);",
 "area.addEventListener('scroll',function(){pre.scrollTop=area.scrollTop;pre.scrollLeft=area.scrollLeft;gutter.scrollTop=area.scrollTop;});",
 "area.addEventListener('keydown',function(e){if(e.key==='Tab'){e.preventDefault();var s=this.selectionStart;this.setRangeText('  ',s,this.selectionEnd,'end');paint();}});",
 "document.getElementById('dlBtn').onclick=function(){var blob=new Blob([area.value],{type:'text/javascript'});var a=document.createElement('a');a.href=URL.createObjectURL(blob);a.download='snippet.js';a.click();setTimeout(function(){URL.revokeObjectURL(a.href);},400);};",
 "document.getElementById('resetEdBtn').onclick=function(){area.value=SAMPLE;paint();};",
 "area.value=SAMPLE;paint();",
]
add('adv-code-editor-highlight', 'Code Editor with Highlighting', 'Live syntax highlight over a textarea, synced gutter, Tab + download.', '✍️',
 'Advanced', ['editor', 'syntax-highlight', 'frontend'],
 'Transparent textarea over highlighted <pre>; regex tokenizer, synced scroll and line numbers.',
 body, css7, js, featured=True)

# 8 step sequencer
rows_js = "var NOTES=[{n:'C5 523',f:523.25},{n:'A4 440',f:440},{n:'G4 392',f:392},{n:'E4 329',f:329.63},{n:'C4 261',f:261.63}];"
body = card('Step Sequencer (WebAudio)', '16-step × 5-note sequencer — click cells, press Play. Sound on.',
  '<div id="seqGrid"></div>'
  '<div class="vizmsg" id="out">Press Play to hear the pattern.</div>'
  '<div class="vizbtns" style="justify-content:center"><button id="playBtn">▶ Play</button>'
  '<label style="font-weight:800">Tempo <input id="tempoR" type="range" min="70" max="200" value="132"> <span id="tempoVal">132</span> BPM</label>'
  '<button id="clearBtn" class="alt">Clear pattern</button></div>')
css8 = '#seqGrid{display:grid;gap:4px;margin-top:12px}.seq-row{display:grid;grid-template-columns:52px_repeat(16,1fr);gap:4px;align-items:center}.seq-label{font-size:.72rem;font-weight:900;color:#64748b;text-align:left}.seq-cell{height:26px;border-radius:7px;border:1.5px solid #cbd5e1;background:#fff;cursor:pointer;padding:0}.seq-cell.on{background:#f59e0b;border-color:#d97706}.seq-cell.now{box-shadow:0 0 0 3px rgba(245,158,11,.5)}'
js = [
 rows_js,
 "var STEPS=16,state=[],gridEl=document.getElementById('seqGrid'),out=document.getElementById('out'),playBtn=document.getElementById('playBtn');",
 "var audioCtx=null,timer=null,curStep=0;",
 "function build(){gridEl.innerHTML='';state=[];NOTES.forEach(function(note,r){var row=document.createElement('div');row.className='seq-row';",
 "  var lab=document.createElement('span');lab.className='seq-label';lab.textContent=note.n.split(' ')[0];row.appendChild(lab);state[r]=[];",
 "  for(var s=0;s<STEPS;s++){var b=document.createElement('button');b.type='button';b.className='seq-cell';b.dataset.r=r;b.dataset.s=s;",
 "    (function(r,s){b.onclick=function(){state[r][s]=!state[r][s];b.classList.toggle('on',state[r][s]);if(state[r][s])ensureCtx();}})(r,s);",
 "    row.appendChild(b);state[r][s]=false;}",
 "  gridEl.appendChild(row);});",
 "  var preset=[[0,4,8,12],[2,6,10,14],[4,12],[0,8],[0,4,8,12]];",
 "  preset.forEach(function(steps,r){steps.forEach(function(s){state[r][s]=true;});});",
 "  gridEl.querySelectorAll('.seq-cell').forEach(function(b){if(state[b.dataset.r][b.dataset.s])b.classList.add('on');});}",
 "function ensureCtx(){if(!audioCtx)audioCtx=new (window.AudioContext||window.webkitAudioContext)();if(audioCtx.state==='suspended')audioCtx.resume();return audioCtx;}",
 "function tone(freq){var ac=ensureCtx();var o=ac.createOscillator(),g=ac.createGain();o.type='triangle';o.frequency.value=freq;g.gain.setValueAtTime(0.16,ac.currentTime);g.gain.exponentialRampToValueAtTime(0.001,ac.currentTime+0.22);o.connect(g);g.connect(ac.destination);o.start();o.stop(ac.currentTime+0.24);}",
 "function tick(){document.querySelectorAll('.seq-cell.now').forEach(function(b){b.classList.remove('now');});curStep=(curStep+1)%STEPS;",
 "  document.querySelectorAll('.seq-cell[data-s=\"'+curStep+'\"]').forEach(function(b){b.classList.add('now');});",
 "  NOTES.forEach(function(note,r){if(state[r][curStep])tone(note.f);});",
 "  out.textContent='Step '+(curStep+1)+' / '+STEPS;}",
 "function startTimer(){if(timer)clearInterval(timer);var bpm=parseInt(document.getElementById('tempoR').value,10);timer=setInterval(tick,30000/bpm);}",
 "playBtn.onclick=function(){if(timer){clearInterval(timer);timer=null;playBtn.textContent='▶ Play';document.querySelectorAll('.seq-cell.now').forEach(function(b){b.classList.remove('now');});out.textContent='Paused at step '+(curStep+1)+'.';return;}ensureCtx();playBtn.textContent='❚❚ Pause';startTimer();};",
 "document.getElementById('tempoR').oninput=function(){document.getElementById('tempoVal').textContent=this.value;if(timer)startTimer();};",
 "document.getElementById('clearBtn').onclick=function(){state.forEach(function(row){for(var i=0;i<row.length;i++)row[i]=false;});document.querySelectorAll('.seq-cell.on').forEach(function(b){b.classList.remove('on');});};",
 "build();",
]
add('hard-step-sequencer', 'Step Sequencer (WebAudio)', '16×5 WebAudio step sequencer with tempo control and column cursor.', '🎛️',
 'Hard', ['webaudio', 'sequencer', 'music', 'frontend'],
 'Oscillator+gain envelopes scheduled per step; AudioContext created on first gesture.',
 body, css8, js, featured=True)

# 9 audio visualizer
body = card('Audio Visualizer Synth', 'A looping synth melody through an AnalyserNode — bars, line or wave view.',
  '<canvas id="vizCv" width="560" height="300" ' + CVS + '></canvas>'
  '<div class="vizmsg" id="out">Press Play — move the melody with the controls.</div>'
  '<div class="vizbtns" style="justify-content:center"><button id="playBtn">▶ Play melody</button>'
  '<label style="font-weight:800">Wave <select id="waveSel"><option value="triangle">triangle</option><option value="sine">sine</option><option value="square">square</option><option value="sawtooth">sawtooth</option></select></label>'
  '<label style="font-weight:800">View <select id="vizSel"><option value="bars">bars</option><option value="line">line</option><option value="wave">wave</option></select></label></div>')
js = [
 "var cv=document.getElementById('vizCv'),ctx=cv.getContext('2d'),out=document.getElementById('out'),playBtn=document.getElementById('playBtn');",
 "var W=560,H=300,actx=null,analyser=null,melTimer=null,noteIdx=0;",
 "var MELODY=[261.63,329.63,392,523.25,392,329.63,261.63,220,261.63,329.63,392,440,392,329.63,293.66,261.63];",
 "function ensureAudio(){if(actx)return;actx=new (window.AudioContext||window.webkitAudioContext)();analyser=actx.createAnalyser();analyser.fftSize=256;analyser.connect(actx.destination);}",
 "function playNote(){var f=MELODY[noteIdx%MELODY.length];noteIdx++;var o=actx.createOscillator(),g=actx.createGain();o.type=document.getElementById('waveSel').value;o.frequency.value=f;g.gain.setValueAtTime(0.0001,actx.currentTime);g.gain.exponentialRampToValueAtTime(0.14,actx.currentTime+0.03);g.gain.exponentialRampToValueAtTime(0.001,actx.currentTime+0.24);o.connect(g);g.connect(analyser);o.start();o.stop(actx.currentTime+0.26);}",
 "function draw(){requestAnimationFrame(draw);ctx.fillStyle='#020617';ctx.fillRect(0,0,W,H);var mode=document.getElementById('vizSel').value;",
 "  if(!analyser){ctx.fillStyle='#334155';ctx.font='bold 15px Inter,sans-serif';ctx.textAlign='center';ctx.fillText('Press Play to start the synth',W/2,H/2);return;}",
 "  analyser.getByteFrequencyData(new Uint8Array(analyser.frequencyBinCount));var data=new Uint8Array(analyser.frequencyBinCount);analyser.getByteFrequencyData(data);",
 "  var time2=new Uint8Array(analyser.fftSize);analyser.getByteTimeDomainData(time2);",
 "  if(mode==='wave'){ctx.beginPath();for(var i=0;i<time2.length;i++){var x=i/time2.length*W,y=H/2+(time2[i]-128)/128*110;if(i===0)ctx.moveTo(x,y);else ctx.lineTo(x,y);}ctx.strokeStyle='#38bdf8';ctx.lineWidth=2.5;ctx.stroke();}",
 "  else if(mode==='line'){ctx.beginPath();for(var i2=0;i2<64;i2++){var x2=i2/63*W,y2=H-8-(data[i2]/255)*(H-30);if(i2===0)ctx.moveTo(x2,y2);else ctx.lineTo(x2,y2);}ctx.strokeStyle='#f472b6';ctx.lineWidth=2.5;ctx.stroke();}",
 "  else{var bw=W/48;for(var i3=0;i3<48;i3++){var v=data[i3*2]/255;var bh=Math.max(3,v*(H-30));ctx.fillStyle='hsl('+(190+i3*3)+',90%,60%)';ctx.fillRect(i3*bw+1,H-bh,bw-2,bh);}}}",
 "playBtn.onclick=function(){ensureAudio();if(actx.state==='suspended')actx.resume();",
 "  if(melTimer){clearInterval(melTimer);melTimer=null;playBtn.textContent='▶ Play melody';out.textContent='Stopped.';return;}",
 "  playNote();melTimer=setInterval(playNote,250);playBtn.textContent='❚❚ Stop';out.textContent='Playing — switch wave/view while it runs.';};",
 "draw();",
]
add('adv-audio-visualizer', 'Audio Visualizer Synth', 'WebAudio analyser feeding bars/line/wave views of a live synth melody.', '🔊',
 'Advanced', ['webaudio', 'analyser', 'canvas', 'music'],
 'Oscillator melody -> AnalyserNode -> three canvas render modes; wave type switchable live.',
 body, '', js)

# 10 chart tooltip
body = card('Interactive Canvas Chart', 'Smooth canvas chart with crosshair + tooltip — hover the points.',
  '<canvas id="chartCv" width="560" height="320" ' + CVS + '></canvas>'
  '<div class="vizmsg" id="out">Hover a point…</div>'
  '<div class="vizbtns" style="justify-content:center"><label style="font-weight:800">Dataset <select id="dataSel"><option>Sales</option><option>Users</option><option>Revenue</option></select></label></div>')
js = [
 "var cv=document.getElementById('chartCv'),ctx=cv.getContext('2d'),out=document.getElementById('out');",
 "var W=560,H=320,PAD={l:48,r:18,t:20,b:34};",
 "var DATA={Sales:[42,58,51,73,66,88,79,95,84,110],Users:[120,180,150,210,240,300,275,340,390,460],Revenue:[18,24,21,30,34,41,38,47,52,60]};",
 "var MONTHS=['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct'];",
 "var hover=-1;",
 "function draw(){var key=document.getElementById('dataSel').value;var vals=DATA[key];var max=0;vals.forEach(function(v){if(v>max)max=v;});max=Math.ceil(max*1.15);",
 "  ctx.fillStyle='#f8fafc';ctx.fillRect(0,0,W,H);",
 "  ctx.font='11px Inter,sans-serif';ctx.textAlign='right';",
 "  for(var g=0;g<=4;g++){var gy=PAD.t+(H-PAD.t-PAD.b)*g/4;var gv=Math.round(max*(1-g/4));ctx.strokeStyle='#e2e8f0';ctx.beginPath();ctx.moveTo(PAD.l,gy);ctx.lineTo(W-PAD.r,gy);ctx.stroke();ctx.fillStyle='#64748b';ctx.fillText(gv,PAD.l-8,gy+4);}",
 "  function X(i){return PAD.l+(W-PAD.l-PAD.r)*i/(vals.length-1);}",
 "  function Y(v){return PAD.t+(H-PAD.t-PAD.b)*(1-v/max);}",
 "  ctx.beginPath();vals.forEach(function(v,i){var x=X(i),y=Y(v);if(i===0)ctx.moveTo(x,y);else{var px=X(i-1),py=Y(vals[i-1]);var mx=(px+x)/2;ctx.quadraticCurveTo(px,py,mx,(py+y)/2);ctx.quadraticCurveTo(mx,(py+y)/2,x,y);}});",
 "  ctx.strokeStyle='#4f46e5';ctx.lineWidth=3;ctx.stroke();",
 "  ctx.lineTo(X(vals.length-1),H-PAD.b);ctx.lineTo(X(0),H-PAD.b);ctx.closePath();ctx.fillStyle='rgba(79,70,229,0.10)';ctx.fill();",
 "  vals.forEach(function(v,i){var x=X(i),y=Y(v);ctx.beginPath();ctx.arc(x,y,i===hover?6:4,0,Math.PI*2);ctx.fillStyle=i===hover?'#f59e0b':'#4f46e5';ctx.fill();ctx.fillStyle='#fff';ctx.fill();",
 "    if(i===hover){ctx.strokeStyle='rgba(245,158,11,0.5)';ctx.setLineDash([4,4]);ctx.beginPath();ctx.moveTo(x,PAD.t);ctx.lineTo(x,H-PAD.b);ctx.stroke();ctx.setLineDash([]);",
 "      var label=MONTHS[i]+': '+v;ctx.font='bold 12px Inter,sans-serif';var tw=ctx.measureText(label).width+18;var bx=Math.min(W-PAD.r-tw,Math.max(PAD.l,x-tw/2));ctx.fillStyle='#0f172a';ctx.fillRect(bx,y-38,tw,24);ctx.fillStyle='#fff';ctx.textAlign='center';ctx.fillText(label,bx+tw/2,y-22);ctx.textAlign='right';}});",
 "  ctx.fillStyle='#64748b';ctx.font='11px Inter,sans-serif';ctx.textAlign='center';vals.forEach(function(v,i){ctx.fillText(MONTHS[i],X(i),H-12);});}",
 "cv.addEventListener('pointermove',function(e){var r=cv.getBoundingClientRect();var mx=(e.clientX-r.left)*W/r.width;var vals=DATA[document.getElementById('dataSel').value];var best=-1,bd=1e9;",
 "  vals.forEach(function(v,i){var x=PAD.l+(W-PAD.l-PAD.r)*i/(vals.length-1);var d=Math.abs(x-mx);if(d<bd){bd=d;best=i;}});",
 "  if(best!==hover){hover=best;draw();out.textContent=MONTHS[best]+' — '+document.getElementById('dataSel').value+': '+vals[best];}});",
 "cv.addEventListener('pointerleave',function(){hover=-1;draw();});",
 "document.getElementById('dataSel').onchange=function(){hover=-1;draw();out.textContent='Dataset: '+this.value;};",
 "draw();out.textContent='Hover any point for its value.';",
]
add('adv-canvas-chart-tooltip', 'Interactive Canvas Chart', 'Hand-drawn smooth chart — crosshair, tooltip and dataset switcher.', '📈',
 'Advanced', ['canvas', 'chart', 'interaction'],
 'Quadratic-midpoint smoothing, nearest-point hover with snapped crosshair.',
 body, '', js)

# 11 image filter studio
sliders = ''.join(['<label style="font-weight:800;font-size:.82rem">' + n + ' <input class="frange" type="range" min="' + str(mn) + '" max="' + str(mx) + '" value="' + str(dv) + '" data-k="' + k + '"> <span id="v-' + k + '">' + str(dv) + '</span></label>'
                    for (n, k, mn, mx, dv) in [('Brightness %', 'brightness', '20', '200', '100'), ('Contrast %', 'contrast', '20', '200', '100'), ('Saturate %', 'saturate', '0', '300', '100'), ('Hue °', 'hue', '0', '360', '0'), ('Blur px', 'blur', '0', '12', '0'), ('Grayscale %', 'grayscale', '0', '100', '0')]])
body = card('Image Filter Studio', 'Live canvas filters on a generated scene — slide, compare, download the PNG.',
  '<canvas id="imgCv" width="480" height="300" ' + CVS + '></canvas>'
  '<div class="vizmsg" id="out">Filter: none (original scene)</div>'
  '<div style="display:grid;grid-template-columns:1fr 1fr;gap:8px 18px;text-align:left;margin-top:14px">' + sliders + '</div>'
  '<div class="vizbtns" style="justify-content:center"><button id="dlBtn">Download PNG</button><button id="resetBtn" class="alt">Reset filters</button></div>')
js = [
 "var cv=document.getElementById('imgCv'),ctx=cv.getContext('2d'),out=document.getElementById('out');",
 "var W=480,H=300,src=document.createElement('canvas');src.width=W;src.height=H;",
 "(function paintScene(){var c=src.getContext('2d');var sky=c.createLinearGradient(0,0,0,H);sky.addColorStop(0,'#38bdf8');sky.addColorStop(0.65,'#fef3c7');sky.addColorStop(1,'#fde68a');c.fillStyle=sky;c.fillRect(0,0,W,H);",
 "  c.fillStyle='#f59e0b';c.beginPath();c.arc(390,70,34,0,Math.PI*2);c.fill();",
 "  c.fillStyle='#fb7185';c.beginPath();c.moveTo(0,210);c.quadraticCurveTo(140,120,300,205);c.quadraticCurveTo(400,250,480,215);c.lineTo(480,300);c.lineTo(0,300);c.closePath();c.fill();",
 "  c.fillStyle='#65a30d';c.beginPath();c.moveTo(0,250);c.quadraticCurveTo(200,205,480,255);c.lineTo(480,300);c.lineTo(0,300);c.closePath();c.fill();",
 "  c.fillStyle='#92400e';c.fillRect(96,200,54,44);c.fillStyle='#b91c1c';c.beginPath();c.moveTo(88,202);c.lineTo(123,176);c.lineTo(158,202);c.closePath();c.fill();",
 "  c.fillStyle='#ffffff';for(var i=0;i<14;i++){c.beginPath();c.arc(Math.random()*W,20+Math.random()*70,2+Math.random()*3,0,Math.PI*2);c.fill();}})();",
 "function curFilter(){var f='';document.querySelectorAll('.frange').forEach(function(r){var k=r.dataset.k,v=r.value;if(k==='hue')f+='hue-rotate('+v+'deg) ';else if(k==='blur')f+='blur('+v+'px) ';else f+=k+'('+v+'%) ';});return f.trim();}",
 "function apply(){var f=curFilter();ctx.filter=f;ctx.drawImage(src,0,0);document.querySelectorAll('.frange').forEach(function(r){document.getElementById('v-'+r.dataset.k).textContent=r.value;});out.textContent='Filter: '+(f==='brightness(100%) contrast(100%) saturate(100%) hue-rotate(0deg) blur(0px) grayscale(0%)'?'none (original scene)':f);}",
 "document.querySelectorAll('.frange').forEach(function(r){r.addEventListener('input',apply);});",
 "document.getElementById('resetBtn').onclick=function(){document.querySelectorAll('.frange').forEach(function(r){r.value=r.id==='x'?r.value:({'brightness':100,'contrast':100,'saturate':100,'hue':0,'blur':0,'grayscale':0}[r.dataset.k]);});ctx.filter='none';ctx.drawImage(src,0,0);apply();};",
 "document.getElementById('dlBtn').onclick=function(){var a=document.createElement('a');a.href=cv.toDataURL('image/png');a.download='filtered.png';a.click();};",
 "apply();",
]
add('adv-image-filter-studio', 'Image Filter Studio', 'Six live canvas filters over a generated scene, PNG export included.', '🎨',
 'Advanced', ['canvas', 'image', 'filters', 'frontend'],
 'ctx.filter pipeline on an offscreen-rendered scene; sliders rebuild the filter string live.',
 body, '', js)

# 12 vector path editor
body = card('Vector Path Editor', 'Drag the anchor points — a smooth SVG path updates live.',
  '<svg id="pathSvg" viewBox="0 0 520 300" style="width:100%;max-width:560px;height:auto;background:#f8fafc;border:1px solid #e2e8f0;border-radius:12px;margin-top:12px;touch-action:none"><polyline id="guideEl" fill="none" stroke="#cbd5e1" stroke-width="1.5" stroke-dasharray="5 5"/><path id="pathEl" fill="none" stroke="#7c3aed" stroke-width="3.5" stroke-linecap="round"/></svg>'
  '<div class="vizmsg" id="out" style="word-break:break-all;text-align:left;font-family:Consolas,monospace;font-size:.8rem">…</div>'
  '<div class="vizbtns" style="justify-content:center"><button id="dlBtn">Download SVG</button><button id="resetBtn" class="alt">Reset points</button></div>')
js = [
 "var svg=document.getElementById('pathSvg'),pathEl=document.getElementById('pathEl'),guideEl=document.getElementById('guideEl'),out=document.getElementById('out');",
 "var START=[[40,150],[140,60],[240,240],[340,70],[470,160]];",
 "var pts=START.map(function(p){return p.slice();});var dragIdx=-1,circles=[];",
 "function mid(a,b){return [(a[0]+b[0])/2,(a[1]+b[1])/2];}",
 "function buildD(){var d='M '+pts[0][0]+' '+pts[0][1];for(var i=1;i<pts.length-1;i++){var m=mid(pts[i],pts[i+1]);d+=' Q '+pts[i][0]+' '+pts[i][1]+' '+m[0].toFixed(1)+' '+m[1].toFixed(1);}d+=' L '+pts[pts.length-1][0]+' '+pts[pts.length-1][1];return d;}",
 "function render(){var d=buildD();pathEl.setAttribute('d',d);guideEl.setAttribute('points',pts.map(function(p){return p.join(',');}).join(' '));",
 "  circles.forEach(function(c2,i){c2.setAttribute('cx',pts[i][0]);c2.setAttribute('cy',pts[i][1]);});",
 "  out.textContent=d;}",
 "for(var i=0;i<pts.length;i++){(function(i){var c2=document.createElementNS('http://www.w3.org/2000/svg','circle');c2.setAttribute('r',9);c2.setAttribute('fill','#fff');c2.setAttribute('stroke','#7c3aed');c2.setAttribute('stroke-width','3');c2.style.cursor='grab';",
 "  c2.addEventListener('pointerdown',function(e){dragIdx=i;try{svg.setPointerCapture(e.pointerId);}catch(err){}});svg.appendChild(c2);circles.push(c2);})(i);}",
 "svg.addEventListener('pointermove',function(e){if(dragIdx<0)return;var r=svg.getBoundingClientRect();var x=Math.max(8,Math.min(512,(e.clientX-r.left)*520/r.width));var y=Math.max(8,Math.min(292,(e.clientY-r.top)*300/r.height));pts[dragIdx]=[Math.round(x),Math.round(y)];render();});",
 "svg.addEventListener('pointerup',function(){dragIdx=-1;});",
 "document.getElementById('dlBtn').onclick=function(){var markup='<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 520 300\"><path d=\"'+buildD()+'\" fill=\"none\" stroke=\"#7c3aed\" stroke-width=\"3.5\" stroke-linecap=\"round\"/></svg>';var blob=new Blob([markup],{type:'image/svg+xml'});var a=document.createElement('a');a.href=URL.createObjectURL(blob);a.download='path.svg';a.click();setTimeout(function(){URL.revokeObjectURL(a.href);},400);};",
 "document.getElementById('resetBtn').onclick=function(){pts=START.map(function(p){return p.slice();});render();};",
 "render();",
]
add('adv-vector-path-editor', 'Vector Path Editor', 'Draggable SVG anchors smoothing through midpoint quadratics.', '✒️',
 'Advanced', ['svg', 'vector', 'editor', 'frontend'],
 'Midpoint-quadratic smoothing through draggable anchors; live path string + SVG download.',
 body, '', js, featured=True)

# 13 snake ai
body = card('Self-Playing Snake (BFS AI)', 'BFS pathfinding steers the snake to food — it evades its own body alone.',
  '<canvas id="snakeCv" width="408" height="408" ' + CVS + '></canvas>'
  '<div class="vizmsg" id="out">AI starting…</div>'
  '<div class="vizbtns" style="justify-content:center"><button id="pauseBtn">❚❚ Pause</button>'
  '<label style="font-weight:800">Speed <select id="speedSel"><option value="70">fast</option><option value="130" selected>normal</option><option value="220">chill</option></select></label>'
  '<button id="restartBtn" class="alt">Restart</button></div>')
js = [
 "var cv=document.getElementById('snakeCv'),ctx=cv.getContext('2d'),out=document.getElementById('out');",
 "var N=17,CELL=24,W=408,H=408,snake=[],food=null,score=0,deaths=0,timer=null;",
 "function keyOf(x,y){return x+','+y;}",
 "function spawnFood(){var occ={};snake.forEach(function(s){occ[keyOf(s[0],s[1])]=1;});var x,y;do{x=Math.floor(Math.random()*N);y=Math.floor(Math.random()*N);}while(occ[keyOf(x,y)]);food=[x,y];}",
 "function reset(){snake=[[8,8],[7,8],[6,8]];score=0;spawnFood();paint();out.textContent='Score 0 · Deaths '+deaths+' — AI hunting.';}",
 "function bfsTarget(tx,ty){var blocked={};snake.forEach(function(s,i){if(i<snake.length-1)blocked[keyOf(s[0],s[1])]=1;});",
 "  var head=snake[0],q=[[head[0],head[1]]],prev={};prev[keyOf(head[0],head[1])]=null;",
 "  while(q.length){var cur=q.shift();if(cur[0]===tx&&cur[1]===ty){var path=[];var k2=keyOf(tx,ty);while(k2){var parts2=k2.split(',').map(Number);path.unshift(parts2);k2=prev[k2];}return path[1]||null;}",
 "    [[1,0],[-1,0],[0,1],[0,-1]].forEach(function(d){var nx=cur[0]+d[0],ny=cur[1]+d[1];var nk=keyOf(nx,ny);if(nx<0||ny<0||nx>=N||ny>=N)return;if(blocked[nk]||prev.hasOwnProperty(nk))return;prev[nk]=keyOf(cur[0],cur[1]);q.push([nx,ny]);});}",
 "  return null;}",
 "function tick(){var next2=bfsTarget(food[0],food[1]);if(!next2){var tail=snake[snake.length-1];next2=bfsTarget(tail[0],tail[1]);}",
 "  if(!next2){deaths++;reset();out.textContent='Trapped — restarted. Deaths '+deaths;return;}",
 "  snake.unshift(next2);",
 "  if(next2[0]===food[0]&&next2[1]===food[1]){score++;spawnFood();}else snake.pop();",
 "  paint();out.textContent='Score '+score+' · Length '+snake.length+' · Deaths '+deaths;}",
 "function paint(){ctx.fillStyle='#0f172a';ctx.fillRect(0,0,W,H);ctx.strokeStyle='rgba(148,163,184,0.14)';for(var i=0;i<=N;i++){ctx.beginPath();ctx.moveTo(i*CELL,0);ctx.lineTo(i*CELL,H);ctx.stroke();ctx.beginPath();ctx.moveTo(0,i*CELL);ctx.lineTo(W,i*CELL);ctx.stroke();}",
 "  if(food){ctx.fillStyle='#f43f5e';ctx.beginPath();ctx.arc(food[0]*CELL+12,food[1]*CELL+12,8,0,Math.PI*2);ctx.fill();}",
 "  snake.forEach(function(s,i){ctx.fillStyle=i===0?'#4ade80':'#22c55e';ctx.fillRect(s[0]*CELL+2,s[1]*CELL+2,CELL-4,CELL-4);});}",
 "function startTimer(){if(timer)clearInterval(timer);timer=setInterval(tick,parseInt(document.getElementById('speedSel').value,10));}",
 "document.getElementById('pauseBtn').onclick=function(){if(timer){clearInterval(timer);timer=null;this.textContent='▶ Play';}else{startTimer();this.textContent='❚❚ Pause';}};",
 "document.getElementById('restartBtn').onclick=function(){deaths++;reset();};",
 "document.getElementById('speedSel').onchange=function(){if(timer)startTimer();};",
 "reset();startTimer();",
]
add('adv-snake-ai', 'Self-Playing Snake (BFS AI)', 'BFS steers the snake to food and around its own body — watch it play.', '🐍',
 'Advanced', ['game', 'ai', 'bfs', 'canvas'],
 'Every tick recomputes the shortest safe path; tail-chasing fallback when trapped.',
 body, '', js, cat='Games & Fun', featured=True)

out = 'window.CODEKHAZANA_SNIPPETS = ' + json.dumps(items, ensure_ascii=False, indent=1) + ';\n'
with open(P, 'w', encoding='utf-8') as f:
    f.write(out)
ids = [s['id'] for s in items]
assert len(ids) == len(set(ids)), 'duplicate ids'
from collections import Counter
print('total:', len(items), Counter(s['difficulty'] for s in items))
print('previews:', sum(1 for s in items if s.get('hasPreview')))
