import json, sys
sys.stdout.reconfigure(encoding='utf-8')
REPO = r'C:\Users\Atharva Suryawanshi\AppData\Local\Temp\opencode\repos\codekhazana'
P = REPO + '/snippets.js'
text = open(P, encoding='utf-8').read()
items = json.loads(text[text.index('['):text.rindex('];')+1])
seen = {s['id'] for s in items}

DARK_CSS = "body{margin:0;min-height:100vh;display:grid;place-items:center;background:#020617;color:#f8fafc;font-family:Inter,system-ui,sans-serif;padding:26px 18px;text-align:center}main{width:min(760px,100%)}h1{margin:0 0 8px;font-size:clamp(1.7rem,5vw,2.5rem)}.sub2{opacity:.75;margin:0 0 8px;line-height:1.6}.stage{margin-top:28px;display:grid;gap:16px;justify-items:center}.vizmsg{background:#0f172a;border:1px solid #1e293b;border-radius:12px;padding:12px 15px;margin-top:16px;font-weight:800;color:#cbd5e1;min-height:48px}.vizbtns{display:flex;gap:9px;margin-top:15px;justify-content:center;flex-wrap:wrap;align-items:center}.vizbtns button{border:0;border-radius:999px;padding:12px 20px;font-weight:900;cursor:pointer;background:#38bdf8;color:#082f49}.vizbtns button.alt{background:#1e293b;color:#e2e8f0}.vizbtns label{font-weight:800;font-size:.86rem}#threeBox{width:min(560px,96vw);height:340px;border-radius:18px;overflow:hidden;background:#020617;display:grid;place-items:center;color:#7dd3fc;font-weight:800;border:1px solid #1e293b}#threeBox canvas{display:block}canvas.gl{border-radius:14px;max-width:96vw;height:auto;display:block}input[type=range]{accent-color:#38bdf8}"

LOAD_THREE = """function loadThree(cb){
  if(window.THREE){cb();return;}
  var s=document.createElement('script');
  s.src='https://cdnjs.cloudflare.com/ajax/libs/three.js/r128/three.min.js';
  s.onload=cb;
  s.onerror=function(){var el=document.getElementById('out');if(el)el.textContent='Three.js CDN could not load — check your connection.';};
  document.head.appendChild(s);
}
var OUT=document.getElementById('out');
function setOut(t){if(OUT)OUT.textContent=t;}
"""

def add(sid, title, sub, icon, difficulty, tags, howto, body, js_lines, cat='Animations & Effects', featured=False, height=680):
    if sid in seen:
        print('skip duplicate', sid); return
    seen.add(sid)
    js_full = '\n'.join(js_lines) + '\n'
    html = ('<!DOCTYPE html><html lang="en"><head><meta charset="UTF-8">'
            '<meta name="viewport" content="width=device-width, initial-scale=1.0">'
            '<style>' + DARK_CSS + '</style></head><body>' + body +
            '<script>' + js_full + '</script></body></html>')
    files = [{'name': 'index.html', 'lang': 'html', 'code': body},
             {'name': 'style.css', 'lang': 'css', 'code': DARK_CSS},
             {'name': 'script.js', 'lang': 'js', 'code': js_full}]
    data = {'id': sid, 'files': files, 'preview': html, 'howto': howto}
    with open(REPO + '/data/' + sid + '.json', 'w', encoding='utf-8') as f:
        f.write(json.dumps(data, ensure_ascii=False))
    items.append({'id': sid, 'title': title, 'category': cat, 'desc': howto,
                  'icon': icon, 'difficulty': difficulty, 'tags': tags, 'stacks': ['html'],
                  'previewHeight': height, 'hasPreview': True, 'featured': featured})

def three_body(title, sub, controls=''):
    return ('<main><h1>' + title + '</h1><p class="sub2">' + sub + '</p>'
            '<div class="stage"><div id="threeBox"><p id="threeMsg">Loading Three.js…</p></div>'
            + controls +
            '<div id="out" class="vizmsg">Starting scene…</div></div></main>')

# 1 showroom car
controls1 = ('<div class="vizbtns">'
  '<button data-c="#dc2626" style="background:#dc2626;color:#fff">Red</button>'
  '<button data-c="#2563eb" style="background:#2563eb;color:#fff">Blue</button>'
  '<button data-c="#f59e0b" style="background:#f59e0b;color:#451a03">Gold</button>'
  '<button data-c="#10b981" style="background:#10b981;color:#022c22">Green</button>'
  '<button data-c="#e5e7eb" style="background:#e5e7eb;color:#111827">Silver</button></div>')
js = LOAD_THREE.splitlines() + [
 "loadThree(function(){",
 "  var box=document.getElementById('threeBox');",
 "  var scene=new THREE.Scene();scene.fog=new THREE.Fog(0x020617,16,34);",
 "  var camera=new THREE.PerspectiveCamera(55,box.clientWidth/340,0.1,120);",
 "  var renderer=new THREE.WebGLRenderer({antialias:true});renderer.setSize(box.clientWidth,340);box.innerHTML='';box.appendChild(renderer.domElement);",
 "  var car=new THREE.Group();scene.add(car);",
 "  var paint=new THREE.MeshStandardMaterial({color:0xdc2626,metalness:0.65,roughness:0.32});",
 "  var body=new THREE.Mesh(new THREE.BoxGeometry(3.7,0.55,1.55),paint);body.position.y=0.62;car.add(body);",
 "  var nose=new THREE.Mesh(new THREE.BoxGeometry(0.9,0.38,1.45),paint);nose.position.set(2.1,0.48,0);nose.rotation.z=-0.1;car.add(nose);",
 "  var cabin=new THREE.Mesh(new THREE.BoxGeometry(1.9,0.52,1.35),new THREE.MeshStandardMaterial({color:0x111827,metalness:0.4,roughness:0.25}));cabin.position.set(-0.25,1.08,0);car.add(cabin);",
 "  var spoiler=new THREE.Mesh(new THREE.BoxGeometry(0.5,0.08,1.6),paint);spoiler.position.set(-1.95,1.12,0);car.add(spoiler);",
 "  var wheelGeo=new THREE.CylinderGeometry(0.36,0.36,0.24,20);wheelGeo.rotateX(Math.PI/2);var tyre=new THREE.MeshStandardMaterial({color:0x111827,roughness:0.85});var hub=new THREE.MeshStandardMaterial({color:0xd1d5db,metalness:0.8,roughness:0.3});",
 "  [[1.28,0.82],[1.28,-0.82],[-1.28,0.82],[-1.28,-0.82]].forEach(function(p){var w=new THREE.Mesh(wheelGeo,tyre);w.position.set(p[0],0.36,p[1]);car.add(w);var h=new THREE.Mesh(new THREE.CylinderGeometry(0.17,0.17,0.26,12),hub);h.geometry.rotateX(0);h.rotation.x=Math.PI/2;h.position.set(p[0],0.36,p[1]);car.add(h);});",
 "  var hlMat=new THREE.MeshStandardMaterial({color:0xfef08a,emissive:0xf59e0b,emissiveIntensity:1.6});",
 "  [0.5,-0.5].forEach(function(z){var hl=new THREE.Mesh(new THREE.SphereGeometry(0.13,12,10),hlMat);hl.position.set(2.52,0.52,z);car.add(hl);var tl=new THREE.Mesh(new THREE.SphereGeometry(0.11,12,10),new THREE.MeshStandardMaterial({color:0xef4444,emissive:0xdc2626,emissiveIntensity:1.4}));tl.position.set(-1.88,0.66,z);car.add(tl);});",
 "  var floor=new THREE.Mesh(new THREE.CircleGeometry(5.4,48),new THREE.MeshStandardMaterial({color:0x0f172a,roughness:0.5,metalness:0.3}));floor.rotation.x=-Math.PI/2;floor.position.y=0.01;scene.add(floor);",
 "  var ring=new THREE.Mesh(new THREE.TorusGeometry(5.4,0.045,8,80),new THREE.MeshBasicMaterial({color:0x38bdf8}));ring.rotation.x=Math.PI/2;ring.position.y=0.03;scene.add(ring);",
 "  scene.add(new THREE.AmbientLight(0xffffff,0.5));var sun=new THREE.DirectionalLight(0xffffff,1.05);sun.position.set(6,10,5);scene.add(sun);var rim=new THREE.DirectionalLight(0x7dd3fc,0.6);rim.position.set(-6,4,-6);scene.add(rim);",
 "  document.querySelectorAll('[data-c]').forEach(function(b){b.addEventListener('click',function(){paint.color.set(b.dataset.c);setOut('Showroom: paint switched — the turntable keeps spinning.');});});",
 "  var t=0;(function animate(){requestAnimationFrame(animate);t+=0.012;car.rotation.y=t;camera.position.set(Math.sin(0.6)*10,3.6,Math.cos(0.6)*10);camera.lookAt(0,0.6,0);renderer.render(scene,camera);})();",
 "  setOut('Showroom live: primitives-built sports car on a turntable — click a colour below.');",
 "});",
]
add('eng-three-showroom', 'Three.js Car Showroom', 'A sports car built from boxes/cylinders on a spinning turntable, live paint switcher.', '🏎️',
 'Advanced', ['three.js', 'primitives', 'showroom', 'webgl'],
 'Box/cylinder/sphere primitives assembled into a car; paint material shared by body parts.',
 three_body('Car Showroom', 'Primitives-built sports car on a rotating platform.', controls1), js, featured=True)

# 2 city night
js = LOAD_THREE.splitlines() + [
 "loadThree(function(){",
 "  var box=document.getElementById('threeBox');",
 "  var scene=new THREE.Scene();scene.fog=new THREE.Fog(0x020617,16,46);",
 "  var camera=new THREE.PerspectiveCamera(55,box.clientWidth/340,0.1,160);",
 "  var renderer=new THREE.WebGLRenderer({antialias:true});renderer.setSize(box.clientWidth,340);box.innerHTML='';box.appendChild(renderer.domElement);",
 "  var wc=document.createElement('canvas');wc.width=64;wc.height=128;var wctx=wc.getContext('2d');wctx.fillStyle='#000';wctx.fillRect(0,0,64,128);",
 "  for(var wy=4;wy<124;wy+=10)for(var wx=4;wx<60;wx+=10){if(Math.random()<0.45){wctx.fillStyle=Math.random()<0.82?'#fde68a':'#67e8f9';wctx.fillRect(wx,wy,6,6);}}",
 "  var winTex=new THREE.CanvasTexture(wc);",
 "  var bMat=new THREE.MeshStandardMaterial({color:0x22304a,roughness:0.85,emissive:0xffffff,emissiveMap:winTex,emissiveIntensity:0.9});",
 "  var geo=new THREE.BoxGeometry(1.6,1,1.6);var count=0;",
 "  for(var gx=-11;gx<=11;gx+=2.3)for(var gz=-11;gz<=11;gz+=2.3){if(Math.abs(gx)<2.2||Math.abs(gz)<2.2)continue;",
 "    var centerBoost=Math.max(0,9-Math.hypot(gx,gz));var h=1+Math.random()*3+centerBoost*0.55;",
 "    var m=new THREE.Mesh(geo,bMat);m.scale.y=h;m.position.set(gx,h/2,gz);scene.add(m);count++;}",
 "  var ground=new THREE.Mesh(new THREE.PlaneGeometry(60,60),new THREE.MeshStandardMaterial({color:0x0b1220,roughness:1}));ground.rotation.x=-Math.PI/2;scene.add(ground);",
 "  var SN=500,spos=new Float32Array(SN*3);for(var si=0;si<SN;si++){var th=Math.random()*Math.PI*2,ph=Math.acos(Math.random()*0.9);var rr=42;spos[si*3]=rr*Math.sin(ph)*Math.cos(th);spos[si*3+1]=rr*Math.cos(ph)+4;spos[si*3+2]=rr*Math.sin(ph)*Math.sin(th);}",
 "  var sgeo=new THREE.BufferGeometry();sgeo.setAttribute('position',new THREE.BufferAttribute(spos,3));scene.add(new THREE.Points(sgeo,new THREE.PointsMaterial({color:0xbae6fd,size:0.16})));",
 "  scene.add(new THREE.AmbientLight(0x93c5fd,0.35));var moon=new THREE.DirectionalLight(0xbfdbfe,0.55);moon.position.set(-8,14,6);scene.add(moon);",
 "  var theta=0.4;(function animate(){requestAnimationFrame(animate);theta+=0.0016;camera.position.set(Math.sin(theta)*21,9,Math.cos(theta)*21);camera.lookAt(0,2.4,0);renderer.render(scene,camera);})();",
 "  setOut('Night city live: '+count+' towers with canvas-generated lit windows, slow orbital camera.');",
 "});",
]
add('eng-three-city', 'Three.js Night City', 'Procedural towers with canvas-texture lit windows under a star dome.', '🌃',
 'Hard', ['three.js', 'procedural', 'city', 'canvas-texture'],
 'CanvasTexture windows as emissiveMap; taller towers cluster at the centre.',
 three_body('Night City', 'Procedural towers, lit windows, stars and fog — camera slowly orbits.'), js, featured=True)

# 3 robot arm
controls3 = ('<div class="vizbtns" style="flex-direction:column;align-items:stretch;text-align:left">'
  '<label>Base yaw <input id="j0" type="range" min="-180" max="180" value="0"> <span id="v0">0°</span></label>'
  '<label>Shoulder <input id="j1" type="range" min="-80" max="80" value="-25"> <span id="v1">-25°</span></label>'
  '<label>Elbow <input id="j2" type="range" min="-120" max="120" value="55"> <span id="v2">55°</span></label>'
  '<label>Wrist <input id="j3" type="range" min="-120" max="120" value="-30"> <span id="v3">-30°</span></label></div>')
js = LOAD_THREE.splitlines() + [
 "loadThree(function(){",
 "  var box=document.getElementById('threeBox');",
 "  var scene=new THREE.Scene();",
 "  var camera=new THREE.PerspectiveCamera(55,box.clientWidth/340,0.1,120);camera.position.set(0,3.4,8.5);camera.lookAt(0,1.4,0);",
 "  var renderer=new THREE.WebGLRenderer({antialias:true});renderer.setSize(box.clientWidth,340);box.innerHTML='';box.appendChild(renderer.domElement);",
 "  var grid=new THREE.GridHelper(14,14,0x334155,0x1e293b);scene.add(grid);",
 "  var metal=new THREE.MeshStandardMaterial({color:0xf59e0b,metalness:0.55,roughness:0.4});",
 "  var darkM=new THREE.MeshStandardMaterial({color:0x334155,metalness:0.6,roughness:0.45});",
 "  var baseG=new THREE.Group();baseG.position.y=0.25;scene.add(baseG);",
 "  var pedestal=new THREE.Mesh(new THREE.CylinderGeometry(0.55,0.7,0.5,20),darkM);pedestal.position.y=0.25;baseG.add(pedestal);",
 "  function joint(r){var j=new THREE.Mesh(new THREE.SphereGeometry(r,18,14),darkM);return j;}",
 "  function segment(len,mat){var g=new THREE.Group();var m=new THREE.Mesh(new THREE.BoxGeometry(len,0.3,0.3),mat);m.position.x=len/2;g.add(m);var j=joint(0.21);g.add(j);return g;}",
 "  var shoulder=segment(2.1,metal);shoulder.position.y=0.55;baseG.add(shoulder);",
 "  var elbow=segment(1.8,metal);elbow.position.x=2.1;shoulder.add(elbow);",
 "  var wrist=segment(1.3,darkM);wrist.position.x=1.8;elbow.add(wrist);",
 "  var grip=new THREE.Group();grip.position.x=1.3;wrist.add(grip);",
 "  [-0.16,0.16].forEach(function(z){var f=new THREE.Mesh(new THREE.BoxGeometry(0.55,0.09,0.09),darkM);f.position.set(0.3,0,z);grip.add(f);var tip=new THREE.Mesh(new THREE.BoxGeometry(0.09,0.3,0.09),darkM);tip.position.set(0.55,0,z+(z>0?-0.08:0.08));grip.add(tip);});",
 "  scene.add(new THREE.AmbientLight(0xffffff,0.55));var sun=new THREE.DirectionalLight(0xffffff,1);sun.position.set(5,9,6);scene.add(sun);",
 "  function apply(){var vals=[0,1,2,3].map(function(i){return parseFloat(document.getElementById('j'+i).value);});",
 "    baseG.rotation.y=vals[0]*Math.PI/180;shoulder.rotation.z=vals[1]*Math.PI/180;elbow.rotation.z=vals[2]*Math.PI/180;wrist.rotation.z=vals[3]*Math.PI/180;",
 "    vals.forEach(function(v,i){document.getElementById('v'+i).textContent=Math.round(v)+'°';});",
 "    setOut('Arm pose — base '+vals[0]+'° · shoulder '+vals[1]+'° · elbow '+vals[2]+'° · wrist '+vals[3]+'°.');}",
 "  [0,1,2,3].forEach(function(i){document.getElementById('j'+i).addEventListener('input',apply);});apply();",
 "  (function animate(){requestAnimationFrame(animate);renderer.render(scene,camera);})();",
 "});",
]
add('eng-three-robot-arm', 'Three.js Robot Arm', 'Nested joint groups driven by sliders — base, shoulder, elbow, wrist + gripper.', '🦾',
 'Advanced', ['three.js', 'robotics', 'kinematics', 'webgl'],
 'Parent-child THREE.Group hierarchy: each joint rotation compounds down the chain.',
 three_body('Robot Arm', 'Drag the joint sliders — nested groups pose the arm.', controls3), js, featured=True)

# 4 solar system
controls4 = ('<div class="vizbtns">'
  '<button data-p="0" class="alt">Mercury</button><button data-p="1" class="alt">Venus</button>'
  '<button data-p="2" class="alt">Earth</button><button data-p="3" class="alt">Mars</button>'
  '<button data-p="4" class="alt">Jupiter</button><button data-p="5" class="alt">Saturn</button></div>')
js = LOAD_THREE.splitlines() + [
 "loadThree(function(){",
 "  var box=document.getElementById('threeBox');",
 "  var scene=new THREE.Scene();",
 "  var camera=new THREE.PerspectiveCamera(55,box.clientWidth/340,0.1,200);",
 "  var renderer=new THREE.WebGLRenderer({antialias:true});renderer.setSize(box.clientWidth,340);box.innerHTML='';box.appendChild(renderer.domElement);",
 "  var sun=new THREE.Mesh(new THREE.SphereGeometry(1.15,32,24),new THREE.MeshBasicMaterial({color:0xfbbf24}));scene.add(sun);",
 "  var glow=new THREE.Mesh(new THREE.SphereGeometry(1.45,32,24),new THREE.MeshBasicMaterial({color:0xf59e0b,transparent:true,opacity:0.22}));scene.add(glow);",
 "  scene.add(new THREE.PointLight(0xffffff,1.6,60));",
 "  var SN=700,spos=new Float32Array(SN*3);for(var si=0;si<SN;si++){var th=Math.random()*64,ph=Math.acos(2*Math.random()-1),rr=26+Math.random()*16;spos[si*3]=rr*Math.sin(ph)*Math.cos(th);spos[si*3+1]=rr*Math.cos(ph);spos[si*3+2]=rr*Math.sin(ph)*Math.sin(th);}",
 "  var sgeo=new THREE.BufferGeometry();sgeo.setAttribute('position',new THREE.BufferAttribute(spos,3));scene.add(new THREE.Points(sgeo,new THREE.PointsMaterial({color:0xe2e8f0,size:0.14})));",
 "  var PLANETS=[{n:'Mercury',d:2.6,r:0.16,sp:0.016,c:0xb8a99a,info:'Closest to the Sun — year lasts 88 Earth days.'},{n:'Venus',d:3.6,r:0.26,sp:0.011,c:0xe8c47a,info:'Hottest planet, spins backwards under thick clouds.'},{n:'Earth',d:4.8,r:0.27,sp:0.009,c:0x3b82f6,info:'Our home — the only known world with life.'},{n:'Mars',d:6.0,r:0.2,sp:0.007,c:0xef6a4a,info:'The red planet — home to Olympus Mons, the tallest volcano.'},{n:'Jupiter',d:8.2,r:0.62,sp:0.004,c:0xd8b48a,info:'Giant with the centuries-old Great Red Spot storm.'},{n:'Saturn',d:10.6,r:0.52,sp:0.003,c:0xe6d3a3,info:'Famous for its bright icy ring system.'}];",
 "  var planets=[];",
 "  PLANETS.forEach(function(p,i){var pivot=new THREE.Group();scene.add(pivot);",
 "    var m=new THREE.Mesh(new THREE.SphereGeometry(p.r,24,18),new THREE.MeshStandardMaterial({color:p.c,roughness:0.75}));m.position.x=p.d;pivot.add(m);",
 "    if(p.n==='Saturn'){var ring=new THREE.Mesh(new THREE.TorusGeometry(p.r*1.8,0.07,8,48),new THREE.MeshBasicMaterial({color:0xe6d3a3,transparent:true,opacity:0.85}));ring.rotation.x=Math.PI/2.5;m.add(ring);}",
 "    var circle=new THREE.LineLoop(new THREE.BufferGeometry().setAttribute('position',new THREE.Float32BufferAttribute((function(){var arr=[];for(var a=0;a<64;a++){var t2=a/64*Math.PI*2;arr.push(Math.cos(t2)*p.d,0,Math.sin(t2)*p.d);}return arr;})(),3)),new THREE.LineBasicMaterial({color:0x334155,transparent:true,opacity:0.8}));scene.add(circle);",
 "    planets.push({pivot:pivot,mesh:m,data:p,angle:Math.random()*6});});",
 "  var selected=2;",
 "  function showInfo(i){selected=i;var p=PLANETS[i];setOut(p.n+' — orbit radius '+p.d+' · '+p.info);}",
 "  document.querySelectorAll('[data-p]').forEach(function(b){b.addEventListener('click',function(){showInfo(parseInt(b.dataset.p,10));});});",
 "  showInfo(2);",
 "  var theta=0.5;(function animate(){requestAnimationFrame(animate);planets.forEach(function(pl){pl.angle+=pl.data.sp;pl.pivot.rotation.y=pl.angle;var s2=pl===planets[selected]?1.35:1;pl.mesh.scale.set(s2,s2,s2);});sun.rotation.y+=0.003;theta+=0.0012;camera.position.set(Math.sin(theta)*17,7.5,Math.cos(theta)*17);camera.lookAt(0,0,0);renderer.render(scene,camera);})();",
 "});",
]
add('eng-three-solar', 'Three.js Solar System', 'Six orbiting planets with rings and info buttons — pick one to enlarge it.', '🪐',
 'Advanced', ['three.js', 'space', 'solar-system', 'webgl'],
 'Pivot groups per planet; orbit circle LineLoop guides; Saturn gets a torus ring.',
 three_body('Solar System', 'Six planets orbit the sun. Click a planet name for facts.', controls4), js)

# 5 morph sphere
controls5 = ('<div class="vizbtns"><label>Warp <input id="ampR" type="range" min="0" max="100" value="45"> <span id="ampVal">0.45</span></label>'
  '<button id="wireBtn" class="alt">Toggle wireframe</button></div>')
js = LOAD_THREE.splitlines() + [
 "loadThree(function(){",
 "  var box=document.getElementById('threeBox');",
 "  var scene=new THREE.Scene();",
 "  var camera=new THREE.PerspectiveCamera(55,box.clientWidth/340,0.1,120);camera.position.set(0,1.6,8);camera.lookAt(0,0,0);",
 "  var renderer=new THREE.WebGLRenderer({antialias:true});renderer.setSize(box.clientWidth,340);box.innerHTML='';box.appendChild(renderer.domElement);",
 "  var geo=new THREE.SphereGeometry(2.6,44,44);var pos=geo.attributes.position;var dirs=[];",
 "  for(var i=0;i<pos.count;i++){var v=new THREE.Vector3().fromBufferAttribute(pos,i).normalize();dirs.push(v.clone());}",
 "  var solid=new THREE.Mesh(geo,new THREE.MeshStandardMaterial({color:0x8b5cf6,roughness:0.42,metalness:0.25,flatShading:true}));scene.add(solid);",
 "  var wire=new THREE.Mesh(geo,new THREE.MeshBasicMaterial({color:0x22d3ee,wireframe:true,transparent:true,opacity:0.28}));scene.add(wire);",
 "  scene.add(new THREE.AmbientLight(0xffffff,0.45));var sun=new THREE.DirectionalLight(0xffffff,1);sun.position.set(5,7,6);scene.add(sun);var rim=new THREE.DirectionalLight(0x22d3ee,0.5);rim.position.set(-6,-3,-5);scene.add(rim);",
 "  var ampEl=document.getElementById('ampR');",
 "  document.getElementById('wireBtn').onclick=function(){wire.visible=!wire.visible;setOut('Wireframe '+(wire.visible?'shown':'hidden')+' — the same geometry morphs underneath.');};",
 "  var t=0;(function animate(){requestAnimationFrame(animate);t+=0.016;var amp=parseFloat(ampEl.value)/100;document.getElementById('ampVal').textContent=amp.toFixed(2);",
 "    for(var i2=0;i2<pos.count;i2++){var d=dirs[i2];var w=Math.sin(d.x*3.2+t*1.3)+Math.sin(d.y*4.1-t*1.7)+Math.sin(d.z*3.6+t*0.9);var r=2.6*(1+amp*w/3.4);pos.setXYZ(i2,d.x*r,d.y*r,d.z*r);}",
 "    pos.needsUpdate=true;geo.computeVertexNormals();solid.rotation.y=t*0.25;wire.rotation.y=t*0.25;renderer.render(scene,camera);})();",
 "  setOut('Morphing sphere live: vertices ride a trig warp field — raise Warp.');",
 "});",
]
add('eng-three-morph', 'Three.js Morphing Sphere', 'Every vertex rides a trig warp — solid + wireframe share one geometry.', '🔮',
 'Hard', ['three.js', 'morph', 'vertices', 'webgl'],
 'Store unit directions once; per-frame radius = base × (1 + warp(dir, t)) and recompute normals.',
 three_body('Morphing Sphere', 'Slide Warp to inflate the trig-distorted blob.'), js)
# morph controls missing place: append buttons into body after threeBox via js DOM? Instead rebuild body:
items[-1]['_fix'] = True
d = json.load(open(REPO + '/data/eng-three-morph.json', encoding='utf-8'))
d['files'][0]['code'] = d['files'][0]['code'].replace('<div id="out"', controls5 + '<div id="out"')
d['preview'] = d['preview'].replace('<div id="out"', controls5 + '<div id="out"', 1)
with open(REPO + '/data/eng-three-morph.json', 'w', encoding='utf-8') as f:
    f.write(json.dumps(d, ensure_ascii=False))
del items[-1]['_fix']

# 6 tunnel flight
controls6 = ('<div class="vizbtns"><label>Speed <input id="speedR" type="range" min="10" max="300" value="110"> <span id="speedVal">1.1</span></label></div>')
js = LOAD_THREE.splitlines() + [
 "loadThree(function(){",
 "  var box=document.getElementById('threeBox');",
 "  var scene=new THREE.Scene();scene.fog=new THREE.FogExp2(0x020617,0.045);",
 "  var camera=new THREE.PerspectiveCamera(62,box.clientWidth/340,0.1,160);camera.position.set(0,0,6);",
 "  var renderer=new THREE.WebGLRenderer({antialias:true});renderer.setSize(box.clientWidth,340);box.innerHTML='';box.appendChild(renderer.domElement);",
 "  var COLORS=[0x8b5cf6,0x22d3ee,0xec4899,0xf59e0b,0x34d399];",
 "  var rings=[];",
 "  for(var i=0;i<16;i++){var mat=new THREE.MeshBasicMaterial({color:COLORS[i%COLORS.length],transparent:true,opacity:0.9});var ring=new THREE.Mesh(new THREE.TorusGeometry(3.1,0.09,10,44),mat);ring.position.z=-i*4;ring.rotation.z=Math.random()*Math.PI;scene.add(ring);rings.push(ring);}",
 "  var SN=420,spos=new Float32Array(SN*3);for(var si=0;si<SN;si++){var th=Math.random()*Math.PI*2,rr=3.4+Math.random()*3.2;spos[si*3]=Math.cos(th)*rr;spos[si*3+1]=Math.sin(th)*rr;spos[si*3+2]=-Math.random()*60;}",
 "  var sgeo=new THREE.BufferGeometry();sgeo.setAttribute('position',new THREE.BufferAttribute(spos,3));scene.add(new THREE.Points(sgeo,new THREE.PointsMaterial({color:0xffffff,size:0.07})));",
 "  var t=0;(function animate(){requestAnimationFrame(animate);t+=0.016;var sp=parseFloat(document.getElementById('speedR').value)/100;document.getElementById('speedVal').textContent=sp.toFixed(1);",
 "    rings.forEach(function(ring,i){ring.position.z+=sp*0.55;ring.rotation.z+=0.01*(i%2?1:-1);if(ring.position.z>7){ring.position.z-=16*4;ring.material.color.setHex(COLORS[Math.floor(Math.random()*COLORS.length)]);}});",
 "    camera.position.x=Math.sin(t*0.7)*0.7;camera.position.y=Math.cos(t*0.55)*0.5;camera.lookAt(0,0,-8);renderer.render(scene,camera);})();",
 "  setOut('Tunnel flight live: endlessly recycled glowing rings — raise Speed.');",
 "});",
]
add('eng-three-tunnel', 'Three.js Tunnel Flight', 'Endless glowing rings rush past — recycled forever, speed slider included.', '🌀',
 'Advanced', ['three.js', 'tunnel', 'animation', 'webgl'],
 'Ring pool recycled when behind the camera — zero allocation in the loop.',
 three_body('Tunnel Flight', 'Rings stream past forever. Raise the speed.'), js)
items[-1]['_x'] = 1
d = json.load(open(REPO + '/data/eng-three-tunnel.json', encoding='utf-8'))
d['files'][0]['code'] = d['files'][0]['code'].replace('<div id="out"', controls6 + '<div id="out"')
d['preview'] = d['preview'].replace('<div id="out"', controls6 + '<div id="out"', 1)
open(REPO + '/data/eng-three-tunnel.json', 'w', encoding='utf-8').write(json.dumps(d, ensure_ascii=False))
del items[-1]['_x']

# 7 particle heart morph
js = LOAD_THREE.splitlines() + [
 "loadThree(function(){",
 "  var box=document.getElementById('threeBox');",
 "  var scene=new THREE.Scene();",
 "  var camera=new THREE.PerspectiveCamera(55,box.clientWidth/340,0.1,160);camera.position.set(0,0.4,10.5);camera.lookAt(0,0.2,0);",
 "  var renderer=new THREE.WebGLRenderer({antialias:true});renderer.setSize(box.clientWidth,340);box.innerHTML='';box.appendChild(renderer.domElement);",
 "  var N=1700;var startPts=new Float32Array(N*3),heartPts=new Float32Array(N*3),pos=new Float32Array(N*3),col=new Float32Array(N*3);",
 "  var rnd=(function(){var s=42;return function(){s=(s*16807)%2147483647;return (s-1)/2147483646;};})();",
 "  for(var i=0;i<N;i++){var th=rnd()*Math.PI*2,ph=Math.acos(2*rnd()-1),rr=2.9,start=[rr*Math.sin(ph)*Math.cos(th),rr*Math.cos(ph),rr*Math.sin(ph)*Math.sin(th)];",
 "    startPts[i*3]=start[0];startPts[i*3+1]=start[1];startPts[i*3+2]=start[2];",
 "    var ht=rnd()*Math.PI*2;var hx=16*Math.pow(Math.sin(ht),3)*0.17;var hy=(13*Math.cos(ht)-5*Math.cos(2*ht)-2*Math.cos(3*ht)-Math.cos(4*ht))*0.17;",
 "    var fill=rnd();var hx2=hx*(0.35+0.65*fill),hy2=hy*(0.35+0.65*fill);var hz=(rnd()-0.5)*1.1*(1-Math.abs(hx2)/3);",
 "    heartPts[i*3]=hx2;heartPts[i*3+1]=hy2+0.55;heartPts[i*3+2]=hz;",
 "    var warm=Math.min(1,Math.max(0,(hy2+2.6)/3.4));col[i*3]=0.95;col[i*3+1]=0.25+0.4*warm;col[i*3+2]=0.45+0.3*warm;}",
 "  var geo=new THREE.BufferGeometry();geo.setAttribute('position',new THREE.BufferAttribute(pos,3));geo.setAttribute('color',new THREE.BufferAttribute(col,3));",
 "  var pts=new THREE.Points(geo,new THREE.PointsMaterial({size:0.085,vertexColors:true,transparent:true,opacity:0.95}));scene.add(pts);",
 "  var t=0;(function animate(){requestAnimationFrame(animate);t+=0.011;var f=(Math.sin(t*0.55)+1)/2;f=f*f*(3-2*f);",
 "    var beat=1+0.05*Math.pow(Math.max(0,Math.sin(t*2.6)),3)*f;",
 "    for(var i2=0;i2<N;i2++){var j=i2*3;pos[j]=(startPts[j]+(heartPts[j]-startPts[j])*f)*beat;pos[j+1]=(startPts[j+1]+(heartPts[j+1]-startPts[j+1])*f)*beat;pos[j+2]=startPts[j+2]+(heartPts[j+2]-startPts[j+2])*f;}",
 "    geo.attributes.position.needsUpdate=true;pts.rotation.y=t*0.35;renderer.render(scene,camera);})();",
 "  setOut('Particle heart live: 1,700 points morph sphere ↔ heart with a heartbeat pulse.');",
 "});",
]
add('eng-three-heart', 'Three.js Particle Heart', '1,700 points flow from a sphere into a beating heart and back.', '💗',
 'Hard', ['three.js', 'particles', 'morph', 'heart'],
 'Lerp between Fibonacci-sphere starts and parametric heart targets with smoothstep timing.',
 three_body('Particle Heart', 'Points morph between a sphere and a heart — with a heartbeat pulse.'), js, featured=True)

# 8 webgl raymarch
body8 = ('<main><h1>WebGL Raymarcher</h1><p class="sub2">Signed-distance raymarching in raw GLSL — drag to orbit the shape.</p>'
         '<div class="stage"><canvas id="glCv" class="gl" width="520" height="320"></canvas>'
         '<div id="out" class="vizmsg">Compiling raymarcher…</div></div></main>')
js8 = [
 "var cv=document.getElementById('glCv'),out=document.getElementById('out');",
 "var gl=cv.getContext('webgl')||cv.getContext('experimental-webgl');",
 "if(!gl){out.textContent='WebGL is not available in this browser.';}",
 "else{",
 "var vert='attribute vec2 p;void main(){gl_Position=vec4(p,0.0,1.0);}';",
 "var frag=[",
 "'precision highp float;',",
 "'uniform vec2 uRes;uniform float uTime;uniform vec2 uRot;',",
 "'mat3 rotX(float a){float c=cos(a),s=sin(a);return mat3(1.,0.,0.,0.,c,-s,0.,s,c);}',",
 "'mat3 rotY(float a){float c=cos(a),s=sin(a);return mat3(c,0.,s,0.,1.,0.,-s,0.,c);}',",
 "'float sdSphere(vec3 p,float r){return length(p)-r;}',",
 "'float sdTorus(vec3 p,vec2 t){vec2 q=vec2(length(p.xz)-t.x,p.y);return length(q)-t.y;}',",
 "'float opSmin(float a,float b,float k){float h=clamp(0.5+0.5*(b-a)/k,0.,1.);return mix(b,a,h)-k*h*(1.-h);}',",
 "'float map(vec3 p){p=rotY(uTime*0.4)*p;float d1=sdSphere(p,0.85);float d2=sdTorus(p-vec3(0.0,0.9,0.0),vec2(0.75,0.28));return opSmin(d1,d2,0.35);}',",
 "'vec3 calcN(vec3 p){vec2 e=vec2(0.0015,-0.0015);return normalize(e.xyy*map(p+e.xyy)+e.yyx*map(p+e.yyx)+e.yxy*map(p+e.yxy)+e.xxx*map(p+e.xxx));}',",
 "'void main(){vec2 uv=(gl_FragCoord.xy*2.-uRes)/uRes.y;vec3 ro=vec3(0.,0.3,4.2);ro*=rotY(uRot.x);ro*=rotX(uRot.y);vec3 rd=normalize(vec3(uv,-1.6));rd*=rotY(uRot.x);rd*=rotX(uRot.y);',",
 "' float t=0.;vec3 col=vec3(0.02,0.03,0.09);',",
 "' for(int i=0;i<72;i++){vec3 p=ro+rd*t;float d=map(p);if(d<0.0015){vec3 n=calcN(p);vec3 L=normalize(vec3(0.6,0.8,0.5));float dif=max(dot(n,L),0.05);float fre=pow(1.-max(dot(n,-rd),0.),2.);col=vec3(0.55,0.35,0.95)*dif+vec3(0.15,0.8,1.0)*fre;break;}t+=d;if(t>14.)break;}',",
 "' gl_FragColor=vec4(col,1.);}',",
 "].join('\\n');",
 "function sh(type,src){var s=gl.createShader(type);gl.shaderSource(s,src);gl.compileShader(s);if(!gl.getShaderParameter(s,gl.COMPILE_STATUS))console.error(gl.getShaderInfoLog(s));return s;}",
 "var prog=gl.createProgram();gl.attachShader(prog,sh(gl.VERTEX_SHADER,vert));gl.attachShader(prog,sh(gl.FRAGMENT_SHADER,frag));gl.linkProgram(prog);gl.useProgram(prog);",
 "var buf=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,buf);gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,1,-1,-1,1,-1,1,1,-1,1,1]),gl.STATIC_DRAW);",
 "var loc=gl.getAttribLocation(prog,'p');gl.enableVertexAttribArray(loc);gl.vertexAttribPointer(loc,2,gl.FLOAT,false,0,0);",
 "var uRes=gl.getUniformLocation(prog,'uRes'),uTime=gl.getUniformLocation(prog,'uTime'),uRot=gl.getUniformLocation(prog,'uRot');",
 "var rot=[0.4,0.35],dragging=false,lx=0,ly=0;",
 "cv.addEventListener('pointerdown',function(e){dragging=true;lx=e.clientX;ly=e.clientY;});",
 "window.addEventListener('pointermove',function(e){if(!dragging)return;rot[0]+=(e.clientX-lx)*0.008;rot[1]=Math.max(-1.2,Math.min(1.2,rot[1]+(e.clientY-ly)*0.006));lx=e.clientX;ly=e.clientY;});",
 "window.addEventListener('pointerup',function(){dragging=false;});",
 "gl.viewport(0,0,cv.width,cv.height);var start=Date.now();",
 "(function frame(){requestAnimationFrame(frame);gl.uniform2f(uRes,cv.width,cv.height);gl.uniform1f(uTime,(Date.now()-start)/1000);gl.uniform2f(uRot,rot[0],rot[1]);gl.drawArrays(gl.TRIANGLES,0,6);})();",
 "out.textContent='Raymarcher live: sphere + torus smooth-union, 72 SDF steps — drag to orbit.';",
 "}",
]
add('eng-webgl-raymarch', 'WebGL Raymarcher', 'SDF raymarching in raw GLSL — smooth-union sphere and torus, drag to orbit.', '✨',
 'Hard', ['webgl', 'glsl', 'raymarching', 'shader'],
 'Sphere-field tracing with tetrahedron normals, fresnel rim glow.',
 body8, js8, featured=True, cat='Developer Tools')

# 9 kaleidoscope
body9 = ('<main><h1>WebGL Kaleidoscope</h1><p class="sub2">Polar-folded plasma — change the segment count, click to invert.</p>'
         '<div class="stage"><canvas id="glCv" class="gl" width="520" height="340"></canvas>'
         '<div class="vizbtns"><label>Segments <input id="segR" type="range" min="3" max="16" step="1" value="8"> <span id="segVal">8</span></label></div>'
         '<div id="out" class="vizmsg">Compiling shader…</div></div></main>')
js9 = [
 "var cv=document.getElementById('glCv'),out=document.getElementById('out');",
 "var gl=cv.getContext('webgl')||cv.getContext('experimental-webgl');",
 "if(!gl){out.textContent='WebGL is not available in this browser.';}",
 "else{",
 "var vert='attribute vec2 p;void main(){gl_Position=vec4(p,0.0,1.0);}';",
 "var frag=[",
 "'precision mediump float;uniform vec2 uRes;uniform float uTime;uniform float uSeg;uniform float uInv;',",
 "'void main(){vec2 uv=(gl_FragCoord.xy*2.-uRes)/uRes.y;float r=length(uv);float a=atan(uv.y,uv.x);float seg=6.28318/uSeg;a=mod(a,seg);a=abs(a-seg*0.5);',",
 "' vec2 p=vec2(cos(a),sin(a))*r;float t=uTime*0.25;',",
 "' float v=sin(p.x*6.+t)+sin(p.y*7.-t*1.3)+sin((p.x+p.y)*4.+t*0.6)+sin(r*10.-t*2.);v=v*0.25+0.5;',",
 "' vec3 col=mix(vec3(0.05,0.05,0.25),vec3(0.95,0.4,0.8),v);col=mix(col,vec3(0.2,0.85,1.),pow(v,3.)*0.7);',",
 "' if(uInv>0.5)col=1.-col;gl_FragColor=vec4(col,1.);}',",
 "].join('\\n');",
 "function sh(type,src){var s=gl.createShader(type);gl.shaderSource(s,src);gl.compileShader(s);return s;}",
 "var prog=gl.createProgram();gl.attachShader(prog,sh(gl.VERTEX_SHADER,vert));gl.attachShader(prog,sh(gl.FRAGMENT_SHADER,frag));gl.linkProgram(prog);gl.useProgram(prog);",
 "var buf=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,buf);gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,1,-1,-1,1,-1,1,1,-1,1,1]),gl.STATIC_DRAW);",
 "var loc=gl.getAttribLocation(prog,'p');gl.enableVertexAttribArray(loc);gl.vertexAttribPointer(loc,2,gl.FLOAT,false,0,0);",
 "var uRes=gl.getUniformLocation(prog,'uRes'),uTime=gl.getUniformLocation(prog,'uTime'),uSeg=gl.getUniformLocation(prog,'uSeg'),uInv=gl.getUniformLocation(prog,'uInv');",
 "var inv=0;cv.addEventListener('pointerdown',function(){inv=inv?0:1;out.textContent='Kaleidoscope live — inverted: '+(inv?'yes':'no')+'. Drag Segments to refold.';});",
 "document.getElementById('segR').addEventListener('input',function(){document.getElementById('segVal').textContent=this.value;});",
 "gl.viewport(0,0,cv.width,cv.height);var start=Date.now();",
 "(function frame(){requestAnimationFrame(frame);gl.uniform2f(uRes,cv.width,cv.height);gl.uniform1f(uTime,(Date.now()-start)/1000);gl.uniform1f(uSeg,parseFloat(document.getElementById('segR').value));gl.uniform1f(uInv,inv);gl.drawArrays(gl.TRIANGLES,0,6);})();",
 "out.textContent='Kaleidoscope live: polar-folded plasma — click the canvas to invert colours.';",
 "}",
]
add('eng-webgl-kaleidoscope', 'WebGL Kaleidoscope', 'Polar-folded plasma shader — segment slider, click to invert.', '🔮',
 'Advanced', ['webgl', 'glsl', 'shader', 'kaleidoscope'],
 'atan/mod fold mirrors the plane into N symmetric wedges each frame.',
 body9, js9, cat='Developer Tools')

out = 'window.CODEKHAZANA_SNIPPETS = ' + json.dumps(items, ensure_ascii=False, indent=1) + ';\n'
with open(P, 'w', encoding='utf-8') as f:
    f.write(out)
ids = [s['id'] for s in items]
assert len(ids) == len(set(ids)), 'duplicate ids'
from collections import Counter
print('total:', len(items), Counter(s['difficulty'] for s in items))
