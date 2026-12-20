import json, sys
sys.stdout.reconfigure(encoding='utf-8')
REPO = r'C:\Users\Atharva Suryawanshi\AppData\Local\Temp\opencode\repos\codekhazana'
P = REPO + '/snippets.js'
text = open(P, encoding='utf-8').read()
items = json.loads(text[text.index('['):text.rindex('];')+1])
seen = {s['id'] for s in items}
ds = json.load(open(REPO + '/data/dsa-viz-bfs-graph.json', encoding='utf-8'))
BASE_CSS = ds['files'][1]['code']

def add(sid, title, sub, icon, difficulty, tags, howto, body, extra_css, js_lines, cat='Developer Tools', featured=False, height=680):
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
BTN = '<div class="vizbtns" style="justify-content:center">'

# 1 asteroids
body = card('Asteroids Engine', 'Thrust, rotate and shoot — split big rocks into small ones. Arrow keys/WASD + Space.',
  '<canvas id="astCv" width="560" height="340" ' + CVS + '></canvas>'
  '<div class="vizmsg" id="out">Flying — ArrowLeft/Right rotate, ArrowUp thrusts, Space fires.</div>'
  + BTN + '<button id="fireBtn">Fire</button><button id="resetBtn" class="alt">New game</button></div>')
js = [
 "var cv=document.getElementById('astCv'),ctx=cv.getContext('2d'),out=document.getElementById('out');",
 "var W=560,H=340,ship=null,rocks=[],bullets=[],keys={},score=0,lives=3,invuln=0;",
 "function newRock(x,y,r){var verts=[];var n=9+Math.floor(Math.random()*3);for(var i=0;i<n;i++)verts.push(0.72+Math.random()*0.45);",
 "  return {x:x,y:y,vx:(Math.random()-0.5)*1.3,vy:(Math.random()-0.5)*1.3,r:r,rot:Math.random()*6,vr:(Math.random()-0.5)*0.03,verts:verts};}",
 "function reset(){ship={x:W/2,y:H/2,a:-Math.PI/2,vx:0,vy:0,r:11};rocks=[];bullets=[];score=0;lives=3;invuln=90;",
 "  for(var i=0;i<5;i++){var x,y;do{x=Math.random()*W;y=Math.random()*H;}while(Math.hypot(x-W/2,y-H/2)<110);rocks.push(newRock(x,y,34+Math.random()*14));}",
 "  out.textContent='Score 0 · Lives 3 · Rocks 5 — good hunting, pilot.';}",
 "function wrap(o){if(o.x<-10)o.x=W+10;if(o.x>W+10)o.x=-10;if(o.y<-10)o.y=H+10;if(o.y>H+10)o.y=-10;}",
 "function fire(){if(!ship)return;bullets.push({x:ship.x+Math.cos(ship.a)*14,y:ship.y+Math.sin(ship.a)*14,vx:Math.cos(ship.a)*5.2+ship.vx,vy:Math.sin(ship.a)*5.2+ship.vy,life:52});}",
 "function stepSim(){",
 "  if(keys.ArrowLeft||keys.a)ship.a-=0.055;if(keys.ArrowRight||keys.d)ship.a+=0.055;",
 "  if(keys.ArrowUp||keys.w){ship.vx+=Math.cos(ship.a)*0.14;ship.vy+=Math.sin(ship.a)*0.14;}",
 "  ship.vx*=0.992;ship.vy*=0.992;ship.x+=ship.vx;ship.y+=ship.vy;wrap(ship);if(invuln>0)invuln--;",
 "  bullets=bullets.filter(function(b){b.x+=b.vx;b.y+=b.vy;b.life--;wrap(b);return b.life>0;});",
 "  rocks.forEach(function(r){r.x+=r.vx;r.y+=r.vy;r.rot+=r.vr;wrap(r);});",
 "  for(var bi=bullets.length-1;bi>=0;bi--){var b=bullets[bi];var hit=false;",
 "    for(var ri=rocks.length-1;ri>=0;ri--){var r2=rocks[ri];if(Math.hypot(b.x-r2.x,b.y-r2.y)<r2.r){hit=true;rocks.splice(ri,1);score+=r2.r>30?20:50;",
 "      if(r2.r>24){rocks.push(newRock(r2.x,r2.y,r2.r*0.55));rocks.push(newRock(r2.x+6,r2.y+4,r2.r*0.55));}break;}}",
 "    if(hit)bullets.splice(bi,1);}",
 "  if(invuln===0){for(var ri2=0;ri2<rocks.length;ri2++){var r3=rocks[ri2];if(Math.hypot(ship.x-r3.x,ship.y-r3.y)<r3.r+ship.r*0.7){lives--;invuln=140;ship.x=W/2;ship.y=H/2;ship.vx=0;ship.vy=0;",
 "    if(lives<=0){out.textContent='Game over — final score '+score+'. Press New game.';lives=0;reset();}else out.textContent='Hull hit! Lives left '+lives+' · Score '+score;break;}}}",
 "  if(rocks.length===0){for(var i2=0;i2<6;i2++)rocks.push(newRock(Math.random()*W,Math.random()*H,34));out.textContent='Wave cleared! Score '+score+' — new rocks inbound.';}",
 "  else if(Math.random()<0.5)out.textContent='Score '+score+' · Lives '+lives+' · Rocks '+rocks.length;}",
 "function draw(){ctx.fillStyle='#020617';ctx.fillRect(0,0,W,H);ctx.fillStyle='#e2e8f0';for(var i=0;i<40;i++){ctx.fillRect((i*137)%W,(i*89)%H,1.6,1.6);}",
 "  if(!(invuln>0&&Math.floor(invuln/6)%2===0)){ctx.save();ctx.translate(ship.x,ship.y);ctx.rotate(ship.a);ctx.beginPath();ctx.moveTo(15,0);ctx.lineTo(-10,8);ctx.lineTo(-6,0);ctx.lineTo(-10,-8);ctx.closePath();ctx.strokeStyle='#fbbf24';ctx.lineWidth=2;ctx.stroke();",
 "    if(keys.ArrowUp||keys.w){ctx.beginPath();ctx.moveTo(-8,4);ctx.lineTo(-18-Math.random()*7,0);ctx.lineTo(-8,-4);ctx.strokeStyle='#fb923c';ctx.stroke();}ctx.restore();}",
 "  ctx.fillStyle='#fde68a';bullets.forEach(function(b){ctx.beginPath();ctx.arc(b.x,b.y,2.4,0,Math.PI*2);ctx.fill();});",
 "  rocks.forEach(function(r){ctx.save();ctx.translate(r.x,r.y);ctx.rotate(r.rot);ctx.beginPath();r.verts.forEach(function(f,i2){var ang=i2/r.verts.length*Math.PI*2;var px=Math.cos(ang)*r.r*f,py=Math.sin(ang)*r.r*f;if(i2===0)ctx.moveTo(px,py);else ctx.lineTo(px,py);});ctx.closePath();ctx.strokeStyle='#cbd5e1';ctx.lineWidth=1.8;ctx.stroke();ctx.restore();});}",
 "function frame(){requestAnimationFrame(frame);stepSim();draw();}",
 "window.addEventListener('keydown',function(e){keys[e.key]=true;if(e.key===' '){fire();e.preventDefault();}if(['ArrowUp','ArrowDown','ArrowLeft','ArrowRight'].indexOf(e.key)>=0)e.preventDefault();});",
 "window.addEventListener('keyup',function(e){keys[e.key]=false;});",
 "document.getElementById('fireBtn').onclick=fire;",
 "document.getElementById('resetBtn').onclick=reset;",
 "reset();frame();",
]
add('eng-canvas-asteroids', 'Asteroids Engine', 'Thrust/rotate/shoot with splitting rocks, lives and score — keyboard or buttons.', '☄️',
 'Advanced', ['game', 'canvas', 'physics', 'engine'],
 'Classic vector-shooter loop: thrust physics, wrap-around world, rock splitting on bullet hits.',
 body, '', js, cat='Games & Fun', featured=True)

# 2 platformer
body = card('Side-Scroller Platformer Engine', 'Gravity, jumping, coins and a goal flag — Arrow keys or AD, Space/W to jump.',
  '<canvas id="platCv" width="560" height="320" ' + CVS + '></canvas>'
  '<div class="vizmsg" id="out">Run right, grab coins, reach the flag!</div>'
  + BTN + '<button id="leftBtn" class="alt">◀ Left</button><button id="jumpBtn">Jump</button><button id="rightBtn" class="alt">Right ▶</button><button id="restartBtn" class="alt">Restart</button></div>')
js = [
 "var cv=document.getElementById('platCv'),ctx=cv.getContext('2d'),out=document.getElementById('out');",
 "var W=560,H=320,GRAV=0.55;",
 "var LEVEL={w:1200,platforms:[[0,290,320,30],[360,250,170,18],[580,205,160,18],[790,160,180,18],[1010,250,190,70]],coins:[[410,215],[640,170],[850,125],[1060,215]],goal:[1140,196]};",
 "var player=null,coinsTaken=[],keys={},camX=0,won=false;",
 "function reset(){player={x:36,y:230,w:26,h:34,vx:0,vy:0,ground:false};coinsTaken=LEVEL.coins.map(function(){return false;});won=false;camX=0;out.textContent='Run right, grab coins, reach the flag!';}",
 "function stepSim(){var L=keys.ArrowLeft||keys.a,R=keys.ArrowRight||keys.d;",
 "  player.vx=(R?3.4:0)+(L?-3.4:0);",
 "  player.vy+=GRAV;if(player.vy>13)player.vy=13;",
 "  if((keys.ArrowUp||keys.w||keys[' '])&&player.ground){player.vy=-12.4;player.ground=false;}",
 "  player.x+=player.vx;player.y+=player.vy;player.ground=false;",
 "  LEVEL.platforms.forEach(function(p){if(player.x+player.w>p[0]&&player.x<p[0]+p[2]){if(player.vy>=0&&player.y+player.h>=p[1]&&player.y+player.h-player.vy<=p[1]+6){player.y=p[1]-player.h;player.vy=0;player.ground=true;}}});",
 "  if(player.y>H+60){player.x=36;player.y=230;player.vy=0;out.textContent='You fell — respawned at the start.';}",
 "  LEVEL.coins.forEach(function(c,i){if(!coinsTaken[i]&&Math.abs(player.x+13-c[0])<26&&Math.abs(player.y+17-c[1])<30){coinsTaken[i]=true;var got=coinsTaken.filter(Boolean).length;out.textContent='Coin! '+got+' / '+LEVEL.coins.length;}});",
 "  if(!won&&player.x+player.w>LEVEL.goal[0]){won=true;out.textContent='You reached the flag with '+coinsTaken.filter(Boolean).length+' of '+LEVEL.coins.length+' coins! 🎉';}",
 "  camX=Math.max(0,Math.min(LEVEL.w-W,player.x-W/2));}",
 "function draw(){var sky=ctx.createLinearGradient(0,0,0,H);sky.addColorStop(0,'#38bdf8');sky.addColorStop(1,'#e0f2fe');ctx.fillStyle=sky;ctx.fillRect(0,0,W,H);",
 "  ctx.fillStyle='#fde68a';ctx.beginPath();ctx.arc(W-70,52,26,0,Math.PI*2);ctx.fill();",
 "  ctx.fillStyle='rgba(101,163,13,0.5)';for(var i=0;i<6;i++){var hx=((i*230-camX*0.3)%(LEVEL.w))%W;ctx.beginPath();ctx.arc(hx,300,90,Math.PI,0);ctx.fill();}",
 "  ctx.save();ctx.translate(-camX,0);",
 "  LEVEL.platforms.forEach(function(p){ctx.fillStyle='#65a30d';ctx.fillRect(p[0],p[1],p[2],p[3]);ctx.fillStyle='#84cc16';ctx.fillRect(p[0],p[1],p[2],7);});",
 "  LEVEL.coins.forEach(function(c,i){if(coinsTaken[i])return;ctx.beginPath();ctx.arc(c[0],c[1],10,0,Math.PI*2);ctx.fillStyle='#facc15';ctx.fill();ctx.strokeStyle='#a16207';ctx.stroke();ctx.fillStyle='#a16207';ctx.font='bold 11px Inter';ctx.textAlign='center';ctx.fillText('$',c[0],c[1]+4);});",
 "  var g=LEVEL.goal;ctx.strokeStyle='#334155';ctx.lineWidth=3;ctx.beginPath();ctx.moveTo(g[0],g[1]+54);ctx.lineTo(g[0],g[1]-14);ctx.stroke();ctx.fillStyle='#ef4444';ctx.beginPath();ctx.moveTo(g[0],g[1]-14);ctx.lineTo(g[0]+30,g[1]-4);ctx.lineTo(g[0],g[1]+8);ctx.closePath();ctx.fill();",
 "  ctx.fillStyle='#f97316';ctx.fillRect(player.x,player.y,player.w,player.h);ctx.fillStyle='#fff';ctx.fillRect(player.x+16,player.y+9,6,6);ctx.fillStyle='#111827';ctx.fillRect(player.x+19,player.y+11,3,3);",
 "  ctx.restore();}",
 "function frame(){requestAnimationFrame(frame);stepSim();draw();}",
 "window.addEventListener('keydown',function(e){keys[e.key]=true;});",
 "window.addEventListener('keyup',function(e){keys[e.key]=false;});",
 "function hold(id,key){var el=document.getElementById(id);el.addEventListener('pointerdown',function(e){keys[key]=true;e.preventDefault();});['pointerup','pointerleave','pointercancel'].forEach(function(ev){el.addEventListener(ev,function(){keys[key]=false;});});}",
 "hold('leftBtn','ArrowLeft');hold('rightBtn','ArrowRight');hold('jumpBtn',' ');",
 "document.getElementById('restartBtn').onclick=reset;",
 "reset();frame();",
]
add('eng-canvas-platformer', 'Side-Scroller Platformer Engine', 'Gravity jumping, one-way platforms, coins and a goal — camera follows you.', '🏃',
 'Hard', ['game', 'platformer', 'physics', 'canvas'],
 'AABB platform collision, coyote-free fixed-step physics, parallax hills and touch buttons.',
 body, '', js, cat='Games & Fun', featured=True)

# 3 isometric map
body = card('Isometric Tile Map Engine', 'Diamond tiles with extruded heights — hover to inspect, click to raise a stack.',
  '<canvas id="isoCv" width="560" height="360" ' + CVS + ' style="background:#dbeafe"></canvas>'
  '<div class="vizmsg" id="out">Hover a tile… click one to raise it.</div>'
  + BTN + '<button id="resetBtn" class="alt">Reset heights</button></div>')
js = [
 "var cv=document.getElementById('isoCv'),ctx=cv.getContext('2d'),out=document.getElementById('out');",
 "var W=560,H=360,N=8,TW=62,TH=31,OX=W/2,OY=36,heights=[],hover=null;",
 "function seedHeights(){heights=[];for(var i=0;i<N;i++){var row=[];for(var j=0;j<N;j++)row.push(1+((i*7+j*13+((i+j)%3))%4));heights.push(row);}}",
 "function center(i,j){return [OX+(i-j)*TW/2,OY+(i+j)*TH/2];}",
 "function draw(){ctx.fillStyle='#dbeafe';ctx.fillRect(0,0,W,H);",
 "  for(var s=0;s<2*N-1;s++)for(var i=0;i<N;i++){var j=s-i;if(j<0||j>=N)continue;var h=heights[i][j];var c=center(i,j);var lift=h*11;var cx=c[0],cy=c[1];",
 "    var top=[cx,cy-TH/2-lift],right=[cx+TW/2,cy-lift],bottom=[cx,cy+TH/2-lift],left=[cx-TW/2,cy-lift];",
 "    ctx.beginPath();ctx.moveTo(left[0],left[1]);ctx.lineTo(bottom[0],bottom[1]);ctx.lineTo(bottom[0],bottom[1]+lift);ctx.lineTo(left[0],left[1]+lift);ctx.closePath();ctx.fillStyle='#65a30d';ctx.fill();",
 "    ctx.beginPath();ctx.moveTo(bottom[0],bottom[1]);ctx.lineTo(right[0],right[1]);ctx.lineTo(right[0],right[1]+lift);ctx.lineTo(bottom[0],bottom[1]+lift);ctx.closePath();ctx.fillStyle='#4d7c0f';ctx.fill();",
 "    var isH=hover&&hover[0]===i&&hover[1]===j;",
 "    ctx.beginPath();ctx.moveTo(top[0],top[1]);ctx.lineTo(right[0],right[1]);ctx.lineTo(bottom[0],bottom[1]);ctx.lineTo(left[0],left[1]);ctx.closePath();ctx.fillStyle=isH?'#fde68a':'#84cc16';ctx.fill();ctx.strokeStyle=isH?'#b45309':'#3f6212';ctx.lineWidth=isH?2:1;ctx.stroke();}}",
 "function pick(e){var r=cv.getBoundingClientRect();var mx=(e.clientX-r.left)*W/r.width,my=(e.clientY-r.top)*H/r.height;",
 "  for(var i=0;i<N;i++)for(var j=0;j<N;j++){var c=center(i,j);var lift=heights[i][j]*11;var dx=Math.abs(mx-c[0])/(TW/2);var dy=Math.abs(my-(c[1]-lift))/(TH/2);if(dx+dy<=1.05)return [i,j];}return null;}",
 "cv.addEventListener('pointermove',function(e){hover=pick(e);draw();if(hover)out.textContent='Tile ('+hover[0]+', '+hover[1]+') — height '+heights[hover[0]][hover[1]]+' — click to raise.';});",
 "cv.addEventListener('pointerdown',function(e){var t2=pick(e);if(!t2)return;heights[t2[0]][t2[1]]=Math.min(6,heights[t2[0]][t2[1]]+1);draw();out.textContent='Raised tile ('+t2[0]+', '+t2[1]+') to height '+heights[t2[0]][t2[1]]+'.';});",
 "document.getElementById('resetBtn').onclick=function(){seedHeights();draw();out.textContent='Heights reset.';};",
 "cv.addEventListener('pointerleave',function(){hover=null;draw();});",
 "seedHeights();draw();",
]
add('hard-canvas-isometric', 'Isometric Tile Map Engine', 'Extruded diamond tiles — hover inspect, click to stack higher.', '🧊',
 'Hard', ['isometric', 'canvas', 'tiles', 'game-engine'],
 'Iso projection (i−j, i+j), painter-ordered extrusion, diamond hit-testing.',
 body, '', js, featured=True)

# 4 water ripple
body = card('Water Ripple Simulator', 'Classic two-buffer ripple algorithm — click and drag to splash.', 'skip')
body = card('Water Ripple Simulator', 'Classic two-buffer ripple algorithm — click and drag to splash.',
  '<canvas id="ripCv" width="560" height="340" ' + CVS + '></canvas>'
  '<div class="vizmsg" id="out">Click and drag on the water…</div>')
js = [
 "var cv=document.getElementById('ripCv'),ctx=cv.getContext('2d'),out=document.getElementById('out');",
 "var SW=140,SH=85,W=560,H=340,buf1=new Float32Array(SW*SH),buf2=new Float32Array(SW*SH);",
 "var off=document.createElement('canvas');off.width=SW;off.height=SH;var octx=off.getContext('2d');var img=octx.createImageData(SW,SH);",
 "function splash(cx,cy){var gx=Math.floor(cx/W*SW),gy=Math.floor(cy/H*SH);for(var y=-3;y<=3;y++)for(var x=-3;x<=3;x++){var xx=gx+x,yy=gy+y;if(xx>0&&yy>0&&xx<SW-1&&yy<SH-1)buf1[yy*SW+xx]=2600;}}",
 "function stepSim(){for(var y=1;y<SH-1;y++)for(var x=1;x<SW-1;x++){var i=y*SW+x;var v=((buf1[i-1]+buf1[i+1]+buf1[i-SW]+buf1[i+SW])/2-buf2[i])*0.985;buf2[i]=v;}",
 "  var t2=buf1;buf1=buf2;buf2=t2;}",
 "function draw(){var d=img.data;for(var i=0;i<SW*SH;i++){var v=Math.max(0,Math.min(255,118+(buf1[i]-(buf1[i+1]||0))*0.012));var o=i*4;d[o]=v*0.32;d[o+1]=v*0.72;d[o+2]=Math.min(255,v*1.15);d[o+3]=255;}",
 "  octx.putImageData(img,0,0);ctx.imageSmoothingEnabled=false;ctx.drawImage(off,0,0,W,H);}",
 "function posOf(e){var r=cv.getBoundingClientRect();return [(e.clientX-r.left)*W/r.width,(e.clientY-r.top)*H/r.height];}",
 "var splashing=false;",
 "cv.addEventListener('pointerdown',function(e){splashing=true;var p=posOf(e);splash(p[0],p[1]);out.textContent='Splash! Watch the waves reflect off the edges.';});",
 "cv.addEventListener('pointermove',function(e){if(!splashing)return;var p=posOf(e);splash(p[0],p[1]);});",
 "window.addEventListener('pointerup',function(){splashing=false;});",
 "function frame(){requestAnimationFrame(frame);stepSim();draw();}",
 "splash(W*0.5,H*0.5);frame();",
]
add('hard-canvas-water-ripple', 'Water Ripple Simulator', 'Two-buffer heightfield waves — click/drag to splash, reflections included.', '💧',
 'Hard', ['canvas', 'simulation', 'ripple', 'algorithm'],
 'Classic 2D water: v = avg(neighbours)/2 − prev, damped 0.985, shaded by height gradient.',
 body, '', js, featured=True)

# 5 terrain generator
body = card('Procedural Terrain Generator', 'Midpoint displacement builds a new landscape on every click — with trees and water.',
  '<canvas id="terrCv" width="560" height="340" ' + CVS + '></canvas>'
  '<div class="vizmsg" id="out">Generating…</div>'
  + BTN + '<button id="genBtn">New terrain</button></div>')
js = [
 "var cv=document.getElementById('terrCv'),ctx=cv.getContext('2d'),out=document.getElementById('out');",
 "var W=560,H=340,N=129,heights=[],seed=0;",
 "function generate(){seed=Math.floor(Math.random()*90000)+1000;var h=new Array(N).fill(0);h[0]=170+Math.random()*40;h[N-1]=170+Math.random()*40;",
 "  var stack=[[0,N-1,74]];while(stack.length){var seg=stack.pop();var a=seg[0],b=seg[1],amp=seg[2];if(b-a<2)continue;var m=Math.floor((a+b)/2);h[m]=(h[a]+h[b])/2+(Math.random()-0.5)*2*amp;stack.push([a,m,amp/2]);stack.push([m,b,amp/2]);}",
 "  heights=h;draw();}",
 "function groundY(x){var idx=Math.max(0,Math.min(N-1,Math.round(x/(W-1)*(N-1))));return heights[idx];}",
 "function draw(){var sky=ctx.createLinearGradient(0,0,0,H);sky.addColorStop(0,'#7dd3fc');sky.addColorStop(1,'#fef9c3');ctx.fillStyle=sky;ctx.fillRect(0,0,W,H);",
 "  ctx.fillStyle='#fde68a';ctx.beginPath();ctx.arc(W-80,58,24,0,Math.PI*2);ctx.fill();",
 "  ctx.fillStyle='rgba(255,255,255,0.9)';[[90,60],[300,44],[460,84]].forEach(function(c2){ctx.beginPath();ctx.ellipse(c2[0],c2[1],34,12,0,0,Math.PI*2);ctx.ellipse(c2[0]+24,c2[1]-6,24,10,0,0,Math.PI*2);ctx.fill();});",
 "  ctx.beginPath();ctx.moveTo(0,H);for(var i=0;i<N;i++){var x=i/(N-1)*W;ctx.lineTo(x,heights[i]);}ctx.lineTo(W,H);ctx.closePath();",
 "  var g=ctx.createLinearGradient(0,90,0,H);g.addColorStop(0,'#65a30d');g.addColorStop(0.6,'#a16207');g.addColorStop(1,'#78350f');ctx.fillStyle=g;ctx.fill();",
 "  var wy=292;ctx.fillStyle='rgba(56,189,248,0.55)';ctx.fillRect(0,wy,W,H-wy);",
 "  for(var tx=14;tx<W;tx+=15+((tx*7)%23)){var gy=groundY(tx);if(gy>wy)continue;ctx.fillStyle='#92400e';ctx.fillRect(tx-1.5,gy-9,3,9);ctx.fillStyle='#15803d';ctx.beginPath();ctx.moveTo(tx-8,gy-6);ctx.lineTo(tx,gy-22);ctx.lineTo(tx+8,gy-6);ctx.closePath();ctx.fill();}",
 "  out.textContent='Seed '+seed+' · midpoint-displacement ridge, 129 samples — click New terrain again.';}",
 "document.getElementById('genBtn').onclick=generate;",
 "generate();",
]
add('eng-canvas-terrain-gen', 'Procedural Terrain Generator', 'Midpoint displacement landscapes with trees, lake and clouds — new seed per click.', '🏞️',
 'Advanced', ['canvas', 'procedural', 'terrain', 'generative'],
 'Iterative midpoint displacement with halving amplitude; deterministic shape from seed display.',
 body, '', js, cat='Animations & Effects')

# 6 boids
body = card('Boids Flocking Simulation', 'Separation + alignment + cohesion — tune the three rules and watch the flock.', 'skip')
body = card('Boids Flocking Simulation', 'Separation + alignment + cohesion — tune the three rules and watch the flock.',
  '<canvas id="boidCv" width="560" height="340" ' + CVS + '></canvas>'
  '<div class="vizmsg" id="out">90 boids flocking…</div>'
  + BTN + '<label style="font-weight:800">Cohesion <input id="cohR" type="range" min="0" max="100" value="45"></label>'
  '<label style="font-weight:800">Alignment <input id="aliR" type="range" min="0" max="100" value="60"></label>'
  '<label style="font-weight:800">Separation <input id="sepR" type="range" min="0" max="100" value="75"></label>'
  '<button id="resetBtn" class="alt">Reset flock</button></div>')
js = [
 "var cv=document.getElementById('boidCv'),ctx=cv.getContext('2d'),out=document.getElementById('out');",
 "var W=560,H=340,boids=[];",
 "function reset(){boids=[];for(var i=0;i<90;i++)boids.push({x:Math.random()*W,y:Math.random()*H,vx:(Math.random()-0.5)*3,vy:(Math.random()-0.5)*3});out.textContent='90 boids — tune the three sliders live.';}",
 "function stepSim(){var wc=parseFloat(document.getElementById('cohR').value)/50,wa=parseFloat(document.getElementById('aliR').value)/50,ws=parseFloat(document.getElementById('sepR').value)/50;",
 "  boids.forEach(function(b){var cx=0,cy=0,ax=0,ay=0,sx=0,sy=0,n=0;",
 "    boids.forEach(function(o){if(o===b)return;var dx=o.x-b.x,dy=o.y-b.y,d2=dx*dx+dy*dy;",
 "      if(d2<4900){cx+=o.x;cy+=o.y;ax+=o.vx;ay+=o.vy;n++;if(d2<900&&d2>0.01){sx-=dx/d2*60;sy-=dy/d2*60;}}});",
 "    if(n){b.vx+=(cx/n-b.x)*0.004*wc+(ax/n-b.vx)*0.05*wa+sx*0.02*ws;b.vy+=(cy/n-b.y)*0.004*wc+(ay/n-b.vy)*0.05*wa+sy*0.02*ws;}",
 "    var sp=Math.hypot(b.vx,b.vy)||1;var cl=Math.max(1.1,Math.min(2.8,sp));b.vx=b.vx/sp*cl;b.vy=b.vy/sp*cl;b.x+=b.vx;b.y+=b.vy;",
 "    if(b.x<0)b.x+=W;if(b.x>W)b.x-=W;if(b.y<0)b.y+=H;if(b.y>H)b.y-=H;});}",
 "function draw(){ctx.fillStyle='#0f172a';ctx.fillRect(0,0,W,H);",
 "  boids.forEach(function(b){var a=Math.atan2(b.vy,b.vx);ctx.save();ctx.translate(b.x,b.y);ctx.rotate(a);ctx.beginPath();ctx.moveTo(7,0);ctx.lineTo(-5,4);ctx.lineTo(-5,-4);ctx.closePath();ctx.fillStyle='#38bdf8';ctx.fill();ctx.restore();});}",
 "function frame(){requestAnimationFrame(frame);stepSim();draw();}",
 "document.getElementById('resetBtn').onclick=reset;",
 "reset();frame();",
]
add('adv-canvas-boids', 'Boids Flocking Simulation', 'Craig Reynolds\u2019 three rules with live weights — separation, alignment, cohesion.', '🐦',
 'Advanced', ['simulation', 'boids', 'flocking', 'agents'],
 'Neighbour steering within a 70px radius; speed clamped, edges wrap.',
 body, '', js, featured=True)

# 7 spirograph
body = card('Spirograph Engine', 'Hypotrochoid curves drawn in real time — change R, r and pen offset.',
  '<canvas id="spiroCv" width="520" height="320" ' + CVS + '></canvas>'
  '<div class="vizmsg" id="out">Drawing curve…</div>'
  + BTN + '<label style="font-weight:800">R <input id="bigR" type="range" min="60" max="170" value="150"> <span id="vR">150</span></label>'
  '<label style="font-weight:800">r <input id="smallR" type="range" min="8" max="120" value="52"> <span id="vr">52</span></label>'
  '<label style="font-weight:800">Pen d <input id="penR" type="range" min="0" max="150" value="80"> <span id="vd">80</span></label>'
  '<button id="randBtn" class="alt">Randomize</button></div>')
js = [
 "var cv=document.getElementById('spiroCv'),ctx=cv.getContext('2d'),out=document.getElementById('out');",
 "var W=520,H=320,CX=W/2,CY=H/2,points=[],drawn=0;",
 "function gcd(a,b){return b?gcd(b,a%b):a;}",
 "function build(){var R=parseInt(document.getElementById('bigR').value,10),r=Math.max(4,parseInt(document.getElementById('smallR').value,10)),d=parseInt(document.getElementById('penR').value,10);",
 "  document.getElementById('vR').textContent=R;document.getElementById('vr').textContent=r;document.getElementById('vd').textContent=d;",
 "  var g=gcd(R,r);var tMax=2*Math.PI*(r/g);points=[];var scale=Math.min(1,(H/2-14)/(R*0.92+4));if(scale<1)scale=Math.max(0.4,scale);",
 "  for(var t2=0;t2<=tMax;t2+=0.015){var x=(R-r)*Math.cos(t2)+d*Math.cos(((R-r)/r)*t2);var y=(R-r)*Math.sin(t2)-d*Math.sin(((R-r)/r)*t2);points.push([CX+x*scale,CY+y*scale]);}",
 "  drawn=0;out.textContent='Hypotrochoid R='+R+' r='+r+' d='+d+' — '+points.length+' points drawing…';}",
 "function frame(){requestAnimationFrame(frame);ctx.fillStyle='#0f172a';ctx.fillRect(0,0,W,H);",
 "  ctx.beginPath();ctx.arc(CX,CY,parseInt(document.getElementById('bigR').value,10)*0.96,0,Math.PI*2);ctx.strokeStyle='rgba(148,163,184,0.25)';ctx.stroke();",
 "  if(drawn<points.length){drawn=Math.min(points.length,drawn+26);}",
 "  if(drawn>1){ctx.beginPath();for(var i=0;i<drawn;i++){if(i===0)ctx.moveTo(points[i][0],points[i][1]);else ctx.lineTo(points[i][0],points[i][1]);}ctx.strokeStyle='hsl('+((performance.now()/40)%360)+',90%,65%)';ctx.lineWidth=1.6;ctx.stroke();}}",
 "['bigR','smallR','penR'].forEach(function(id){document.getElementById(id).addEventListener('input',build);});",
 "document.getElementById('randBtn').onclick=function(){document.getElementById('bigR').value=90+Math.floor(Math.random()*80);document.getElementById('smallR').value=14+Math.floor(Math.random()*70);document.getElementById('penR').value=Math.floor(Math.random()*120);build();};",
 "build();frame();",
]
add('adv-canvas-spirograph', 'Spirograph Engine', 'Hypotrochoid curve engine — R, r and pen-offset sliders redraw the flower.', '🌸',
 'Advanced', ['canvas', 'spirograph', 'math-art', 'generative'],
 'Points = (R−r)·e^{it} + d·e^{−i((R−r)/r)t}; drawn progressively with hue shift.',
 body, '', js, cat='Animations & Effects', featured=True)

# 8 drum machine
body = card('Drum Machine (synthesized)', 'Kick, snare, hat and tom synthesized live with WebAudio — toggle steps, press Play.',
  '<div id="drumGrid"></div>'
  '<div class="vizmsg" id="out">Press Play — toggle any step.</div>'
  + BTN + '<button id="playBtn">▶ Play groove</button>'
  '<label style="font-weight:800">Tempo <input id="tempoR" type="range" min="80" max="220" value="124"> <span id="tempoVal">124</span> BPM</label>'
  '<button id="clearBtn" class="alt">Clear</button></div>')
css8 = '#drumGrid{display:grid;gap:4px;margin-top:12px}.seq-row{display:grid;grid-template-columns:52px_repeat(16,1fr);gap:4px;align-items:center}.seq-label{font-size:.72rem;font-weight:900;color:#64748b;text-align:left}.seq-cell{height:26px;border-radius:7px;border:1.5px solid #cbd5e1;background:#fff;cursor:pointer;padding:0}.seq-cell.on{background:#38bdf8;border-color:#0284c7}.seq-cell.now{box-shadow:0 0 0 3px rgba(56,189,248,.45)}'
js = [
 "var SOUNDS=['KICK','SNARE','HAT','TOM'];var STEPS=16,state=[],gridEl=document.getElementById('drumGrid'),out=document.getElementById('out'),playBtn=document.getElementById('playBtn');",
 "var actx=null,noiseBuf=null,timer=null,curStep=0;",
 "function build(){gridEl.innerHTML='';state=[];SOUNDS.forEach(function(name,r){var row=document.createElement('div');row.className='seq-row';",
 "  var lab=document.createElement('span');lab.className='seq-label';lab.textContent=name;row.appendChild(lab);state[r]=[];",
 "  for(var s=0;s<STEPS;s++){var b=document.createElement('button');b.type='button';b.className='seq-cell';b.dataset.r=r;b.dataset.s=s;",
 "    (function(r,s){b.onclick=function(){state[r][s]=!state[r][s];b.classList.toggle('on',state[r][s]);if(state[r][s]){ensureCtx();playSound(r);}}})(r,s);",
 "    row.appendChild(b);state[r][s]=false;}",
 "  gridEl.appendChild(row);});",
 "  var preset=[[0,4,8,12],[4,12],[2,6,10,14],[7,15]];",
 "  preset.forEach(function(steps,r){steps.forEach(function(s){state[r][s]=true;});});",
 "  gridEl.querySelectorAll('.seq-cell').forEach(function(b){if(state[b.dataset.r][b.dataset.s])b.classList.add('on');});}",
 "function ensureCtx(){if(!actx){actx=new (window.AudioContext||window.webkitAudioContext)();var len=actx.sampleRate*0.5;noiseBuf=actx.createBuffer(1,len,actx.sampleRate);var d=noiseBuf.getChannelData(0);for(var i=0;i<len;i++)d[i]=Math.random()*2-1;}if(actx.state==='suspended')actx.resume();return actx;}",
 "function env(g,peak,dur){var t2=actx.currentTime;g.gain.setValueAtTime(peak,t2);g.gain.exponentialRampToValueAtTime(0.001,t2+dur);}",
 "function playSound(r){var ac=ensureCtx(),t0=ac.currentTime;",
 "  if(r===0){var o=ac.createOscillator(),g=ac.createGain();o.type='sine';o.frequency.setValueAtTime(155,t0);o.frequency.exponentialRampToValueAtTime(42,t0+0.11);env(g,0.55,0.26);o.connect(g);g.connect(ac.destination);o.start(t0);o.stop(t0+0.3);}",
 "  else if(r===1){var src=ac.createBufferSource();src.buffer=noiseBuf;var bp=ac.createBiquadFilter();bp.type='bandpass';bp.frequency.value=1800;var g2=ac.createGain();env(g2,0.32,0.16);src.connect(bp);bp.connect(g2);g2.connect(ac.destination);src.start(t0);src.stop(t0+0.2);}",
 "  else if(r===2){var src2=ac.createBufferSource();src2.buffer=noiseBuf;var hp=ac.createBiquadFilter();hp.type='highpass';hp.frequency.value=7500;var g3=ac.createGain();env(g3,0.14,0.05);src2.connect(hp);hp.connect(g3);g3.connect(ac.destination);src2.start(t0);src2.stop(t0+0.06);}",
 "  else{var o2=ac.createOscillator(),g4=ac.createGain();o2.type='sine';o2.frequency.setValueAtTime(170,t0);o2.frequency.exponentialRampToValueAtTime(82,t0+0.18);env(g4,0.3,0.3);o2.connect(g4);g4.connect(ac.destination);o2.start(t0);o2.stop(t0+0.32);}}",
 "function tick(){document.querySelectorAll('.seq-cell.now').forEach(function(b){b.classList.remove('now');});curStep=(curStep+1)%STEPS;",
 "  document.querySelectorAll('.seq-cell[data-s=\"'+curStep+'\"]').forEach(function(b){b.classList.add('now');});",
 "  for(var r=0;r<4;r++)if(state[r][curStep])playSound(r);",
 "  out.textContent='Step '+(curStep+1)+' / '+STEPS;}",
 "function startTimer(){if(timer)clearInterval(timer);var bpm=parseInt(document.getElementById('tempoR').value,10);timer=setInterval(tick,60000/bpm/4);}",
 "playBtn.onclick=function(){if(timer){clearInterval(timer);timer=null;playBtn.textContent='▶ Play groove';document.querySelectorAll('.seq-cell.now').forEach(function(b){b.classList.remove('now');});out.textContent='Paused at step '+(curStep+1)+'.';return;}ensureCtx();playBtn.textContent='❚❚ Pause';startTimer();};",
 "document.getElementById('tempoR').oninput=function(){document.getElementById('tempoVal').textContent=this.value;if(timer)startTimer();};",
 "document.getElementById('clearBtn').onclick=function(){state.forEach(function(row){for(var i=0;i<row.length;i++)row[i]=false;});document.querySelectorAll('.seq-cell.on').forEach(function(b){b.classList.remove('on');});};",
 "build();",
]
add('hard-drum-machine', 'Drum Machine (synthesized)', 'WebAudio kick/snare/hat/tom synthesized from oscillators + filtered noise.', '🥁',
 'Hard', ['webaudio', 'drum-machine', 'synth', 'music'],
 'Pitch-dropping sine kick, noise+bandpass snare, high-pass hat — no audio files needed.',
 body, css8, js, featured=True)

# 9 json tree viewer
body = card('JSON Tree Explorer', 'Collapsible JSON viewer — click leaves for paths, search highlights matches.',
  '<textarea id="jsonIn" spellcheck="false" style="width:100%;height:110px;border:1.5px solid #cbd5e1;border-radius:12px;padding:12px;font-family:Consolas,monospace;font-size:.82rem;margin-top:10px"></textarea>'
  '<div class="vizbtns" style="justify-content:flex-start"><button id="renderBtn">Render tree</button>'
  '<input id="jsonSearch" placeholder="Highlight keys/values…" style="flex:1;min-width:160px;padding:11px 14px;border:1.5px solid #cbd5e1;border-radius:12px;font-family:inherit"></div>'
  '<div id="jsonTree" style="text-align:left;margin-top:12px;font-family:Consolas,monospace;font-size:.85rem"></div>'
  '<div class="vizmsg" id="out">Sample loaded — press Render tree.</div>')
css9 = '.tree-node{margin-left:16px}.tree-row{padding:2.5px 6px;border-radius:6px;cursor:pointer}.tree-row:hover{background:#f1f5f9}.tree-key{color:#7c3aed;font-weight:800}.tree-str{color:#059669}.tree-num{color:#d97706}.tree-bool{color:#db2777}.tree-null{color:#94a3b8;font-style:italic}.tree-type{color:#64748b}.tree-row.hl{background:#fef08a}.tree-leaf-path{color:#0284c7}'
SAMPLE = ['{','  "user": {','    "name": "Asha",','    "age": 24,','    "skills": ["javascript", "three.js", "node"],','    "address": { "city": "Pune", "pin": 411001 }','  },','  "projects": 14,','  "openSource": true,','  "mentor": null','}']
js = [
 "var area=document.getElementById('jsonIn'),treeEl=document.getElementById('jsonTree'),out=document.getElementById('out'),searchEl=document.getElementById('jsonSearch');",
 "var SAMPLE=" + json.dumps('\n'.join(SAMPLE)) + ";",
 "function esc(s){return s.replace(/&/g,'&amp;').replace(/</g,'&lt;');}",
 "function fmtVal(v){if(v===null)return '<span class=\"tree-null\">null</span>';if(typeof v==='string')return '<span class=\"tree-str\">\"'+esc(v)+'\"</span>';if(typeof v==='number')return '<span class=\"tree-num\">'+v+'</span>';if(typeof v==='boolean')return '<span class=\"tree-bool\">'+v+'</span>';return esc(String(v));}",
 "function makeRow(pathStr,labelHtml){var row=document.createElement('div');row.className='tree-row';row.innerHTML=labelHtml+' <span class=\"tree-leaf-path\">'+esc(pathStr)+'</span>';row.onclick=function(e){out.textContent='Path: '+pathStr;};return row;}",
 "function build(value,pathStr,label){var wrap=document.createElement('div');wrap.className='tree-node';",
 "  if(value!==null&&typeof value==='object'){var isArr=Array.isArray(value);var keys=Object.keys(value);",
 "    var det=document.createElement('details');det.open=true;var sum=document.createElement('summary');sum.className='tree-row';",
 "    sum.innerHTML='<span class=\"tree-key\">'+esc(label)+'</span> <span class=\"tree-type\">'+(isArr?'['+keys.length+' items]':'{'+keys.length+' keys}')+'</span>';",
 "    det.appendChild(sum);wrap.appendChild(det);wrap.appendChild(det);",
 "    keys.forEach(function(k){var childPath=pathStr+(isArr?'['+k+']':'.'+k);var childWrap=build(value[k],childPath,isArr?k:'\"'+k+'\"');det.appendChild(childWrap);});",
 "    return wrap;}",
 "  wrap.appendChild(makeRow(pathStr,'<span class=\"tree-key\">'+esc(label)+'</span>: '+fmtVal(value)));return wrap;}",
 "function applySearch(){var q=searchEl.value.trim().toLowerCase();treeEl.querySelectorAll('.hl').forEach(function(e){e.classList.remove('hl');});",
 "  if(!q)return;var hit=0;treeEl.querySelectorAll('.tree-row,.tree-node summary').forEach(function(row){if(row.textContent.toLowerCase().indexOf(q)>=0){row.classList.add('hl');hit++;}});",
 "  out.textContent=hit+' row(s) match \"'+q+'\" (highlighted) — open/close folds to reveal all.';}",
 "function renderTree(){var parsed;try{parsed=JSON.parse(area.value);}catch(err){out.textContent='Invalid JSON: '+err.message;return;}",
 "  treeEl.innerHTML='';treeEl.appendChild(build(parsed,'root','root'));applySearch();out.textContent='Tree rendered — click any leaf to see its path.';}",
 "document.getElementById('renderBtn').onclick=renderTree;",
 "searchEl.addEventListener('input',applySearch);",
 "area.value=SAMPLE;renderTree();",
]
add('adv-json-tree-viewer', 'JSON Tree Explorer', 'Collapsible JSON tree with clickable paths and live search highlighting.', '🌲',
 'Advanced', ['json', 'tree', 'viewer', 'devtools'],
 'Recursive <details> folds; leaf clicks report their full path; substring search highlights rows.',
 body, css9, js, featured=True)

# 10 text diff viewer
body = card('Text Diff Viewer', 'Line-by-line LCS diff of two texts — paste, press Diff, see adds/removes highlighted.',
  '<div style="display:grid;grid-template-columns:1fr 1fr;gap:10px;margin-top:12px;text-align:left">'
  '<div><label style="font-weight:800;font-size:.82rem">ORIGINAL</label><textarea id="diffA" spellcheck="false" style="width:100%;height:150px;border:1.5px solid #cbd5e1;border-radius:12px;padding:11px;font-family:Consolas,monospace;font-size:.82rem"></textarea></div>'
  '<div><label style="font-weight:800;font-size:.82rem">EDITED</label><textarea id="diffB" spellcheck="false" style="width:100%;height:150px;border:1.5px solid #cbd5e1;border-radius:12px;padding:11px;font-family:Consolas,monospace;font-size:.82rem"></textarea></div></div>'
  + BTN + '<button id="diffBtn">Diff lines</button></div>'
  '<div id="diffOut" style="text-align:left;margin-top:14px;font-family:Consolas,monospace;font-size:.82rem"></div>'
  '<div class="vizmsg" id="out">Loaded with a sample — press Diff lines.</div>')
css10 = '.diff-row{display:grid;grid-template-columns:34px 1fr;gap:8px;padding:3px 8px;border-radius:6px}.diff-same{color:#334155}.diff-add{background:#dcfce7;color:#14532d}.diff-del{background:#fee2e2;color:#7f1d1d;text-decoration:line-through}.diff-no{color:#94a3b8;text-align:right}'
js = [
 "var SAMPLE_A='function greet(name) {\\n  return \"Hello \" + name;\\n}\\n\\nconst skills = [\"html\", \"css\"];\\nconsole.log(greet(\"dev\"));';",
 "var SAMPLE_B='function greet(name, lang = \"en\") {\\n  const prefix = lang === \"hi\" ? \"Namaste \" : \"Hello \";\\n  return prefix + name;\\n}\\n\\nconst skills = [\"html\", \"css\", \"javascript\"];\\nconsole.log(greet(\"dev\", \"hi\"));';",
 "var outEl=document.getElementById('diffOut'),out=document.getElementById('out');",
 "function esc(s){return s.replace(/&/g,'&amp;').replace(/</g,'&lt;');}",
 "function diffLines(a,b){var m=a.length,n=b.length,dp=Array.from({length:m+1},function(){return new Array(n+1).fill(0);});",
 "  for(var i=m-1;i>=0;i--)for(var j=n-1;j>=0;j--)dp[i][j]=a[i]===b[j]?dp[i+1][j+1]+1:Math.max(dp[i+1][j],dp[i][j+1]);",
 "  var ops=[],x=0,y=0;",
 "  while(x<m&&y<n){if(a[x]===b[y]){ops.push({t:'same',text:a[x],ln:x+1});x++;y++;}else if(dp[x+1][y]>=dp[x][y+1]){ops.push({t:'del',text:a[x],ln:x+1});x++;}else{ops.push({t:'add',text:b[y],ln:y+1});y++;}}",
 "  while(x<m){ops.push({t:'del',text:a[x],ln:x+1});x++;}",
 "  while(y<n){ops.push({t:'add',text:b[y],ln:y+1});y++;}",
 "  return ops;}",
 "function computeDiff(){var a=document.getElementById('diffA').value.split('\\n'),b=document.getElementById('diffB').value.split('\\n');",
 "  a=a.slice(0,120);b=b.slice(0,120);",
 "  var ops=diffLines(a,b),html='',adds=0,dels=0;",
 "  ops.forEach(function(op){var cls=op.t==='same'?'diff-same':op.t==='add'?'diff-add':'diff-del';if(op.t==='add')adds++;if(op.t==='del')dels++;",
 "    html+='<div class=\"diff-row '+cls+'\"><span class=\"diff-no\">'+op.ln+'</span><span>'+esc(op.text||' ')+'</span></div>';});",
 "  outEl.innerHTML=html;",
 "  out.textContent='Diff: +'+adds+' added · −'+dels+' removed · '+(ops.length-adds-dels)+' unchanged (LCS over '+a.length+'×'+b.length+' lines).';}",
 "document.getElementById('diffBtn').onclick=computeDiff;",
 "document.getElementById('diffA').value=SAMPLE_A;document.getElementById('diffB').value=SAMPLE_B;computeDiff();",
]
add('adv-text-diff-viewer', 'Text Diff Viewer', 'LCS line diff with added/removed highlighting — paste two versions, compare.', '🔀',
 'Advanced', ['diff', 'text', 'lcs', 'devtools'],
 'Suffix-LCS DP backtracked into same/add/delete ops with line numbers.',
 body, css10, js, featured=True)

# 11 csv chart studio
body = card('CSV Chart Studio', 'Paste CSV — get a table plus an auto bar chart of the first numeric column.',
  '<textarea id="csvIn" spellcheck="false" style="width:100%;height:130px;border:1.5px solid #cbd5e1;border-radius:12px;padding:12px;font-family:Consolas,monospace;font-size:.82rem;margin-top:10px"></textarea>'
  + BTN + '<button id="renderBtn">Parse + chart</button></div>'
  '<canvas id="csvCv" width="560" height="260" ' + CVS + '></canvas>'
  '<div id="csvTable" style="overflow-x:auto;margin-top:14px"></div>'
  '<div class="vizmsg" id="out">Sample loaded.</div>')
css11 = '#csvTable table{border-collapse:collapse;width:100%;font-size:.85rem}#csvTable th,#csvTable td{border:1px solid #e2e8f0;padding:7px 10px;text-align:left}#csvTable th{background:#f1f5f9;font-weight:900}'
SAMPLE_CSV = ['Month,Sales,Users', 'Jan,42,120', 'Feb,58,180', 'Mar,51,150', 'Apr,73,210', 'May,66,240', 'Jun,88,300', 'Jul,79,275', 'Aug,95,340', 'Sep,84,390', 'Oct,110,460']
js = [
 "var SAMPLE_CSV=" + json.dumps('\n'.join(SAMPLE_CSV)) + ";",
 "var cv=document.getElementById('csvCv'),ctx=cv.getContext('2d'),out=document.getElementById('out'),area=document.getElementById('csvIn'),tableEl=document.getElementById('csvTable');",
 "function esc(s){return s.replace(/&/g,'&amp;').replace(/</g,'&lt;');}",
 "function parseCSV(text){var lines=text.split('\\n').filter(function(l){return l.trim()!=='';});return lines.map(function(l){return l.split(',').map(function(c){return c.trim();});});}",
 "function renderAll(){var rows=parseCSV(area.value);if(!rows.length){out.textContent='Add some CSV rows first.';return;}",
 "  var header=rows[0],data=rows.slice(1,31);",
 "  var numCol=-1;for(var c=1;c<header.length;c++){var ok=data.length>0&&data.every(function(r){return !isNaN(parseFloat(r[c]));});if(ok){numCol=c;break;}}",
 "  var html='<table><tr>'+header.map(function(h){return '<th>'+esc(h)+'</th>';}).join('')+'</tr>';",
 "  data.forEach(function(r){html+='<tr>'+r.map(function(cell){return '<td>'+esc(cell)+'</td>';}).join('')+'</tr>';});html+='</table>';tableEl.innerHTML=html;",
 "  var W=560,H=260;ctx.fillStyle='#f8fafc';ctx.fillRect(0,0,W,H);",
 "  if(numCol<0){out.textContent='Parsed '+data.length+' rows — no fully numeric column found to chart.';return;}",
 "  var vals=data.map(function(r){return parseFloat(r[numCol]);});var max=Math.max.apply(null,vals.concat([1]));var bw=(W-60)/vals.length;",
 "  ctx.font='bold 11px Inter,sans-serif';ctx.textAlign='center';",
 "  ctx.fillStyle='#0f172a';vals.forEach(function(v,i){var bh=(H-70)*v/max;var x=30+i*bw;ctx.fillStyle='#4f46e5';ctx.fillRect(x+3,H-34-bh,bw-6,bh);ctx.fillStyle='#334155';ctx.fillText(data[i][0],x+bw/2,H-14);ctx.fillStyle='#0f172a';ctx.fillText(v,x+bw/2,H-40-bh);});",
 "  out.textContent='Parsed '+data.length+' rows · charting \"'+header[numCol]+'\" · max '+max+' ('+data[vals.indexOf(max)][0]+').';}",
 "document.getElementById('renderBtn').onclick=renderAll;",
 "area.value=SAMPLE_CSV;renderAll();",
]
add('adv-csv-chart-studio', 'CSV Chart Studio', 'Paste CSV in, get a data table + auto bar chart of the first numeric column.', '📊',
 'Advanced', ['csv', 'chart', 'table', 'devtools'],
 'Naive CSV split + numeric-column detection; canvas bar chart scaled to max.',
 body, css11, js)

out = 'window.CODEKHAZANA_SNIPPETS = ' + json.dumps(items, ensure_ascii=False, indent=1) + ';\n'
with open(P, 'w', encoding='utf-8') as f:
    f.write(out)
ids = [s['id'] for s in items]
assert len(ids) == len(set(ids)), 'duplicate ids'
from collections import Counter
print('total:', len(items), Counter(s['difficulty'] for s in items))
print('previews:', sum(1 for s in items if s.get('hasPreview')))
