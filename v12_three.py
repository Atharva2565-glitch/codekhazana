import json, sys
sys.stdout.reconfigure(encoding='utf-8')
REPO = r'C:\Users\Atharva Suryawanshi\AppData\Local\Temp\opencode\repos\codekhazana'
P = REPO + '/snippets.js'
text = open(P, encoding='utf-8').read()
items = json.loads(text[text.index('['):text.rindex('];')+1])
seen = {s['id'] for s in items}

LIGHT_CSS = "body{margin:0;min-height:100vh;display:grid;place-items:center;background:#f8fafc;color:#0f172a;font-family:Inter,system-ui,sans-serif;padding:26px 18px;text-align:center}main{width:min(760px,100%)}h1{margin:0 0 8px;font-size:clamp(1.7rem,5vw,2.5rem)}.sub2{opacity:.72;margin:0 0 8px;line-height:1.6}.stage{margin-top:28px;display:grid;gap:16px;justify-items:center}.vizcard{width:min(640px,96vw);background:#fff;border:1px solid #e2e8f0;border-radius:18px;padding:20px}.vizmsg{background:#f8fafc;border:1px solid #eef2f7;border-radius:12px;padding:12px 15px;margin-top:16px;font-weight:800;color:#334155;min-height:48px}.vizbtns{display:flex;gap:9px;margin-top:15px;justify-content:center;flex-wrap:wrap}.vizbtns button,.darkbtn{border:0;border-radius:999px;padding:12px 20px;font-weight:900;cursor:pointer;background:#0f172a;color:#fff}.vizbtns button.alt{background:#e2e8f0;color:#0f172a}#threeBox{width:min(560px,96vw);height:340px;border-radius:18px;overflow:hidden;background:#020617;display:grid;place-items:center;color:#7dd3fc;font-weight:800}#threeBox canvas{display:block}"
DARK_CSS = "body{margin:0;min-height:100vh;display:grid;place-items:center;background:#020617;color:#f8fafc;font-family:Inter,system-ui,sans-serif;padding:26px 18px;text-align:center}main{width:min(760px,100%)}h1{margin:0 0 8px;font-size:clamp(1.7rem,5vw,2.5rem)}.sub2{opacity:.75;margin:0 0 8px;line-height:1.6}.stage{margin-top:28px;display:grid;gap:16px;justify-items:center}.vizmsg{background:#0f172a;border:1px solid #1e293b;border-radius:12px;padding:12px 15px;margin-top:16px;font-weight:800;color:#cbd5e1;min-height:48px}.vizbtns{display:flex;gap:9px;margin-top:15px;justify-content:center;flex-wrap:wrap}.vizbtns button{border:0;border-radius:999px;padding:12px 20px;font-weight:900;cursor:pointer;background:#38bdf8;color:#082f49}.vizbtns button.alt{background:#1e293b;color:#e2e8f0}#threeBox{width:min(560px,96vw);height:340px;border-radius:18px;overflow:hidden;background:#020617;display:grid;place-items:center;color:#7dd3fc;font-weight:800;border:1px solid #1e293b}#threeBox canvas{display:block}canvas.gl{border-radius:14px;max-width:96vw;height:auto;display:block}"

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

def add(sid, title, sub, icon, difficulty, tags, howto, body, css, js_lines, cat='Animations & Effects', featured=False, height=640):
    if sid in seen:
        print('skip duplicate', sid); return
    seen.add(sid)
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

def three_body(title, sub):
    return ('<main><h1>' + title + '</h1><p class="sub2">' + sub + '</p>'
            '<div class="stage"><div id="threeBox"><p id="threeMsg">Loading Three.js…</p></div>'
            '<div id="out" class="vizmsg">Starting scene…</div></div></main>')

# 1 galaxy
js = LOAD_THREE.splitlines() + [
 "loadThree(function(){",
 "  var box=document.getElementById('threeBox');",
 "  var scene=new THREE.Scene();scene.fog=new THREE.FogExp2(0x020617,0.028);",
 "  var camera=new THREE.PerspectiveCamera(60,box.clientWidth/340,0.1,200);camera.position.set(0,3.1,9.2);camera.lookAt(0,0,0);",
 "  var renderer=new THREE.WebGLRenderer({antialias:true});renderer.setSize(box.clientWidth,340);box.innerHTML='';box.appendChild(renderer.domElement);",
 "  var N=2400,pos=new Float32Array(N*3),col=new Float32Array(N*3);",
 "  var cCore=new THREE.Color(0xffd9a0),cMid=new THREE.Color(0xf472b6),cEdge=new THREE.Color(0x38bdf8),tmp=new THREE.Color();",
 "  for(var i=0;i<N;i++){var arm=i%3;var rad=Math.pow(Math.random(),0.65)*9;var twist=rad*1.15;var ang=arm*(Math.PI*2/3)+twist+(Math.random()-0.5)*(0.55-rad*0.03);var thick=(1.1-rad*0.09)*(Math.random()-0.5);",
 "    pos[i*3]=Math.cos(ang)*rad;pos[i*3+1]=thick;pos[i*3+2]=Math.sin(ang)*rad;",
 "    tmp.copy(rad<4?cCore:cMid).lerp(cEdge,Math.max(0,(rad-4)/5));col[i*3]=tmp.r;col[i*3+1]=tmp.g;col[i*3+2]=tmp.b;}",
 "  var geo=new THREE.BufferGeometry();geo.setAttribute('position',new THREE.BufferAttribute(pos,3));geo.setAttribute('color',new THREE.BufferAttribute(col,3));",
 "  var pts=new THREE.Points(geo,new THREE.PointsMaterial({size:0.13,vertexColors:true,transparent:true,opacity:0.95}));scene.add(pts);",
 "  var mx=0,my=0;window.addEventListener('pointermove',function(e){mx=e.clientX/window.innerWidth-0.5;my=e.clientY/window.innerHeight-0.5;});",
 "  var t=0;(function animate(){requestAnimationFrame(animate);t+=0.008;pts.rotation.y=t;camera.position.x+=(mx*3-camera.position.x)*0.04;camera.position.y+=(3.1-my*2.2-camera.position.y)*0.04;camera.lookAt(0,0,0);renderer.render(scene,camera);})();",
 "  setOut('Galaxy live: 2,400 coloured points in 3 spiral arms — move your mouse to parallax the camera.');",
 "});",
]
add('eng-three-galaxy', 'Three.js Spiral Galaxy', '2,400 vertex-coloured points in 3 twisting arms, fog + mouse parallax.', '🌌',
 'Hard', ['three.js', 'particles', 'galaxy', 'webgl'],
 'Three.js (CDN) BufferGeometry points — drag the mouse over the page to move the camera.',
 three_body('Spiral Galaxy', '2,400 points, 3 arms, core-to-edge colour ramp. Move your mouse to parallax.'), DARK_CSS, js, featured=True)

# 2 terrain
js = LOAD_THREE.splitlines() + [
 "loadThree(function(){",
 "  var box=document.getElementById('threeBox');",
 "  var scene=new THREE.Scene();scene.fog=new THREE.Fog(0x0b1220,18,42);",
 "  var camera=new THREE.PerspectiveCamera(55,box.clientWidth/340,0.1,200);",
 "  var renderer=new THREE.WebGLRenderer({antialias:true});renderer.setSize(box.clientWidth,340);box.innerHTML='';box.appendChild(renderer.domElement);",
 "  function heightAt(x,y){return Math.sin(x*0.55)*Math.cos(y*0.45)*1.5+Math.sin(x*1.6+y*1.1)*0.45+Math.cos(Math.sqrt(x*x+y*y)*1.1)*0.7;}",
 "  var geo=new THREE.PlaneGeometry(20,20,56,56);var pos=geo.attributes.position;var colors=[];",
 "  var cLow=new THREE.Color(0x14532d),cMid=new THREE.Color(0x84cc16),cHigh=new THREE.Color(0xf8fafc),tmp=new THREE.Color();",
 "  for(var i=0;i<pos.count;i++){var x=pos.getX(i),y=pos.getY(i);var h=heightAt(x,y);pos.setZ(i,h);tmp.copy(h<0.4?cLow:cMid).lerp(cHigh,Math.max(0,Math.min(1,(h-0.4)/2.2)));colors.push(tmp.r,tmp.g,tmp.b);}",
 "  geo.setAttribute('color',new THREE.Float32BufferAttribute(colors,3));geo.computeVertexNormals();",
 "  var terrain=new THREE.Mesh(geo,new THREE.MeshStandardMaterial({vertexColors:true,flatShading:true,roughness:0.9}));terrain.rotation.x=-Math.PI/2;scene.add(terrain);",
 "  scene.add(new THREE.AmbientLight(0xffffff,0.55));var sun=new THREE.DirectionalLight(0xffffff,0.9);sun.position.set(6,10,4);scene.add(sun);",
 "  var theta=0.7,phi=1.05,dragging=false,lx=0,ly=0;",
 "  renderer.domElement.addEventListener('pointerdown',function(e){dragging=true;lx=e.clientX;ly=e.clientY;});",
 "  window.addEventListener('pointermove',function(e){if(!dragging)return;theta-=(e.clientX-lx)*0.008;phi=Math.max(0.25,Math.min(1.35,phi-(e.clientY-ly)*0.006));lx=e.clientX;ly=e.clientY;});",
 "  window.addEventListener('pointerup',function(){dragging=false;});",
 "  var t=0;(function animate(){requestAnimationFrame(animate);t+=0.016;terrain.position.y=Math.sin(t*0.7)*0.04;camera.position.set(Math.sin(theta)*Math.sin(phi)*24,Math.cos(phi)*24,Math.cos(theta)*Math.sin(phi)*24);camera.lookAt(0,0.5,0);renderer.render(scene,camera);})();",
 "  setOut('Low-poly terrain live — drag on the scene to orbit the camera.');",
 "});",
]
add('eng-three-terrain', 'Three.js Terrain Flyover', 'Heightmap plane with vertex colours — drag to orbit a low-poly island.', '🏔️',
 'Hard', ['three.js', 'terrain', 'low-poly', 'webgl'],
 'PlaneGeometry displaced by a trig height function; manual spherical orbit camera (pointer drag).',
 three_body('Low-Poly Terrain', 'A trig heightmap coloured by altitude. Drag the scene to orbit.'), DARK_CSS, js, featured=True)

# 3 globe
js = LOAD_THREE.splitlines() + [
 "loadThree(function(){",
 "  var box=document.getElementById('threeBox');",
 "  var scene=new THREE.Scene();",
 "  var camera=new THREE.PerspectiveCamera(55,box.clientWidth/340,0.1,100);",
 "  var renderer=new THREE.WebGLRenderer({antialias:true});renderer.setSize(box.clientWidth,340);box.innerHTML='';box.appendChild(renderer.domElement);",
 "  var group=new THREE.Group();scene.add(group);",
 "  var core=new THREE.Mesh(new THREE.SphereGeometry(2.9,48,48),new THREE.MeshStandardMaterial({color:0x0c4a6e,roughness:0.65,metalness:0.15}));group.add(core);",
 "  var wire=new THREE.Mesh(new THREE.SphereGeometry(2.93,24,16),new THREE.MeshBasicMaterial({color:0x38bdf8,wireframe:true,transparent:true,opacity:0.16}));group.add(wire);",
 "  var N=1400,pos=new Float32Array(N*3),golden=Math.PI*(3-Math.sqrt(5));",
 "  for(var i=0;i<N;i++){var y=1-(i/(N-1))*2;var r=Math.sqrt(Math.max(0,1-y*y));var th=golden*i;pos[i*3]=Math.cos(th)*r*3.02;pos[i*3+1]=y*3.02;pos[i*3+2]=Math.sin(th)*r*3.02;}",
 "  var geo=new THREE.BufferGeometry();geo.setAttribute('position',new THREE.BufferAttribute(pos,3));",
 "  var pts=new THREE.Points(geo,new THREE.PointsMaterial({color:0x7dd3fc,size:0.07}));group.add(pts);",
 "  var ring=new THREE.Mesh(new THREE.TorusGeometry(4.2,0.03,8,80),new THREE.MeshBasicMaterial({color:0xf59e0b,transparent:true,opacity:0.8}));ring.rotation.x=Math.PI/2.4;group.add(ring);",
 "  scene.add(new THREE.AmbientLight(0xffffff,0.5));var sun=new THREE.DirectionalLight(0xffffff,1);sun.position.set(6,4,6);scene.add(sun);",
 "  var theta=0.6,phi=1.1,dragging=false,lx=0,ly=0;",
 "  renderer.domElement.addEventListener('pointerdown',function(e){dragging=true;lx=e.clientX;ly=e.clientY;});",
 "  window.addEventListener('pointermove',function(e){if(!dragging)return;theta+=(e.clientX-lx)*0.01;phi=Math.max(0.3,Math.min(2.7,phi+(e.clientY-ly)*0.008));lx=e.clientX;ly=e.clientY;});",
 "  window.addEventListener('pointerup',function(){dragging=false;});",
 "  (function animate(){requestAnimationFrame(animate);group.rotation.y+=0.004;camera.position.set(Math.sin(phi)*Math.cos(theta)*11,Math.cos(phi)*11,Math.sin(phi)*Math.sin(theta)*11);camera.lookAt(0,0,0);renderer.render(scene,camera);})();",
 "  setOut('Point globe live (Fibonacci sphere of 1,400 dots) — drag to spin it.');",
 "});",
]
add('eng-three-globe', 'Three.js Point Globe', 'Fibonacci-sphere dots over a wireframe planet with an orbit ring.', '🌍',
 'Advanced', ['three.js', 'globe', 'points', 'webgl'],
 'Golden-angle Fibonacci distribution places evenly spaced points on the sphere.',
 three_body('Point Globe', '1,400 evenly spaced dots, wireframe graticule and an amber orbit ring. Drag to spin.'), DARK_CSS, js)

# 4 instanced wave
js = LOAD_THREE.splitlines() + [
 "loadThree(function(){",
 "  var box=document.getElementById('threeBox');",
 "  var scene=new THREE.Scene();scene.fog=new THREE.Fog(0x020617,16,34);",
 "  var camera=new THREE.PerspectiveCamera(55,box.clientWidth/340,0.1,100);camera.position.set(0,9,15);camera.lookAt(0,0,0);",
 "  var renderer=new THREE.WebGLRenderer({antialias:true});renderer.setSize(box.clientWidth,340);box.innerHTML='';box.appendChild(renderer.domElement);",
 "  var GRID=30,COUNT=GRID*GRID;",
 "  var mesh=new THREE.InstancedMesh(new THREE.BoxGeometry(0.42,0.42,0.42),new THREE.MeshStandardMaterial({roughness:0.45,metalness:0.1}),COUNT);",
 "  var dummy=new THREE.Object3D(),cA=new THREE.Color(0x0369a1),cB=new THREE.Color(0xf59e0b),tmp=new THREE.Color();",
 "  var idx=0;for(var gx=0;gx<GRID;gx++)for(var gz=0;gz<GRID;gz++){dummy.position.set(gx-GRID/2,0,gz-GRID/2);dummy.updateMatrix();mesh.setMatrixAt(idx,dummy.matrix);var d=Math.sqrt((gx-GRID/2)*(gx-GRID/2)+(gz-GRID/2)*(gz-GRID/2))/(GRID*0.7);tmp.copy(cA).lerp(cB,Math.min(1,d));mesh.setColorAt(idx,tmp);idx++;}",
 "  scene.add(mesh);scene.add(new THREE.AmbientLight(0xffffff,0.55));var sun=new THREE.DirectionalLight(0xffffff,0.95);sun.position.set(6,12,4);scene.add(sun);",
 "  var t=0;(function animate(){requestAnimationFrame(animate);t+=0.035;var idx2=0;",
 "    for(var gx=0;gx<GRID;gx++)for(var gz=0;gz<GRID;gz++){var x=gx-GRID/2,z=gz-GRID/2;var d2=Math.sqrt(x*x+z*z);dummy.position.set(x,Math.sin(d2*0.55-t*2.2)*0.85+Math.sin(x*0.4+t)*0.3,z);dummy.rotation.x=t*0.4+x*0.02;dummy.rotation.y=t*0.3+z*0.02;dummy.updateMatrix();mesh.setMatrixAt(idx2++,dummy.matrix);}",
 "    mesh.instanceMatrix.needsUpdate=true;renderer.render(scene,camera);})();",
 "  setOut('Instanced wave live: 900 boxes, one draw call, per-instance colours.');",
 "});",
]
add('eng-three-instanced', 'Three.js Instanced Wave', '900 instanced boxes in a ripple — one draw call, GPU-friendly.', '🌊',
 'Hard', ['three.js', 'instancing', 'performance', 'webgl'],
 'InstancedMesh + setColorAt — animate matrices each frame without 900 scene objects.',
 three_body('Instanced Wave', '900 GPU instances ripple from a centre wave. One draw call for the whole grid.'), DARK_CSS, js)

# 5 island
js = LOAD_THREE.splitlines() + [
 "loadThree(function(){",
 "  var box=document.getElementById('threeBox');",
 "  var scene=new THREE.Scene();scene.background=new THREE.Color(0x7dd3fc);",
 "  var camera=new THREE.PerspectiveCamera(55,box.clientWidth/340,0.1,120);",
 "  var renderer=new THREE.WebGLRenderer({antialias:true});renderer.setSize(box.clientWidth,340);box.innerHTML='';box.appendChild(renderer.domElement);",
 "  var world=new THREE.Group();scene.add(world);",
 "  var islGeo=new THREE.CylinderGeometry(2.0,3.4,1.7,9);var pp=islGeo.attributes.position;",
 "  for(var i=0;i<pp.count;i++){pp.setX(i,pp.getX(i)+(Math.random()-0.5)*0.35);pp.setZ(i,pp.getZ(i)+(Math.random()-0.5)*0.35);}",
 "  islGeo.computeVertexNormals();",
 "  var island=new THREE.Mesh(islGeo,new THREE.MeshStandardMaterial({color:0x76b041,flatShading:true,roughness:0.95}));world.add(island);",
 "  var trunkMat=new THREE.MeshStandardMaterial({color:0x8b5e34,flatShading:true});var leafMat=new THREE.MeshStandardMaterial({color:0x15803d,flatShading:true});",
 "  for(var t2=0;t2<14;t2++){var ang=Math.random()*Math.PI*2,rr=Math.random()*1.55;var tx=Math.cos(ang)*rr,tz=Math.sin(ang)*rr;",
 "    var trunk=new THREE.Mesh(new THREE.CylinderGeometry(0.07,0.1,0.55,6),trunkMat);trunk.position.set(tx,1.1,tz);world.add(trunk);",
 "    var cone=new THREE.Mesh(new THREE.ConeGeometry(0.42,1.0,7),leafMat);cone.position.set(tx,1.85,tz);world.add(cone);}",
 "  var ocean=new THREE.Mesh(new THREE.CylinderGeometry(9,9,0.3,40),new THREE.MeshStandardMaterial({color:0x0369a1,transparent:true,opacity:0.85,roughness:0.4}));ocean.position.y=-1.25;scene.add(ocean);",
 "  var cloudMat=new THREE.MeshStandardMaterial({color:0xffffff,flatShading:true,transparent:true,opacity:0.92});var clouds=[];",
 "  for(var c2=0;c2<5;c2++){var cl=new THREE.Group();for(var b=0;b<3;b++){var s2=new THREE.Mesh(new THREE.SphereGeometry(0.42-b*0.08,7,6),cloudMat);s2.position.set(b*0.55-0.5,Math.random()*0.15,0);cl.add(s2);}cl.position.set(-6+c2*3,3.2+Math.random(),-2+Math.random()*4);world.add(cl);clouds.push(cl);}",
 "  scene.add(new THREE.AmbientLight(0xffffff,0.6));var sun=new THREE.DirectionalLight(0xffffff,1);sun.position.set(7,11,5);scene.add(sun);",
 "  var theta=0.8,phi=1.05,dragging=false,lx=0,ly=0;",
 "  renderer.domElement.addEventListener('pointerdown',function(e){dragging=true;lx=e.clientX;ly=e.clientY;});",
 "  window.addEventListener('pointermove',function(e){if(!dragging)return;theta-=(e.clientX-lx)*0.008;phi=Math.max(0.3,Math.min(1.4,phi-(e.clientY-ly)*0.006));lx=e.clientX;ly=e.clientY;});",
 "  window.addEventListener('pointerup',function(){dragging=false;});",
 "  var tt=0;(function animate(){requestAnimationFrame(animate);tt+=0.016;island.position.y=Math.sin(tt*0.9)*0.08;world.rotation.y+=0.0015;clouds.forEach(function(cl,i){cl.position.x+=0.008+i*0.001;if(cl.position.x>8)cl.position.x=-8;});camera.position.set(Math.sin(theta)*Math.sin(phi)*13,Math.cos(phi)*13,Math.cos(theta)*Math.sin(phi)*13);camera.lookAt(0,0.6,0);renderer.render(scene,camera);})();",
 "  setOut('Island live: jittered low-poly island, pine trees, drifting clouds — drag to orbit.');",
 "});",
]
add('eng-three-island', 'Three.js Low-Poly Island', 'Jittered island mesh, cone pines and drifting clouds — manual orbit.', '🏝️',
 'Advanced', ['three.js', 'low-poly', 'island', 'webgl'],
 'Displaced cylinder + cone trees + cloud clusters; spherical drag-orbit camera.',
 three_body('Low-Poly Island', 'A jittered island with pine trees, ocean and drifting clouds. Drag to orbit.'), DARK_CSS, js, featured=True)

# 6 raw webgl plasma
body6 = ('<main><h1>WebGL Plasma Shader</h1><p class="sub2">Raw WebGL fragment shader — no libraries. Move your mouse over it.</p>'
         '<div class="stage"><canvas id="glCv" class="gl" width="560" height="320"></canvas>'
         '<div id="out" class="vizmsg">Compiling shader…</div></div></main>')
css6 = DARK_CSS
js6 = [
 "var cv=document.getElementById('glCv'),out=document.getElementById('out');",
 "var gl=cv.getContext('webgl')||cv.getContext('experimental-webgl');",
 "if(!gl){out.textContent='WebGL is not available in this browser.';}",
 "else{",
 "var vert='attribute vec2 p;void main(){gl_Position=vec4(p,0.0,1.0);}';",
 "var frag=[",
 "'precision mediump float;',",
 "'uniform vec2 uRes;uniform float uTime;uniform vec2 uMouse;',",
 "'void main(){',",
 "' vec2 uv=gl_FragCoord.xy/uRes*2.0-1.0;',",
 "' uv.x*=uRes.x/uRes.y;',",
 "' float t=uTime*0.35;',",
 "' vec2 m=uMouse*2.0-1.0;',",
 "' float d=length(uv-m);',",
 "' float v=sin(uv.x*3.0+t)+sin(uv.y*4.0-t*1.3)+sin((uv.x+uv.y)*2.0+t*0.7)+sin(d*9.0-t*2.0);',",
 "' v=v*0.25+0.5;',",
 "' vec3 col=mix(vec3(0.05,0.1,0.35),vec3(0.95,0.45,0.85),v);',",
 "' col=mix(col,vec3(0.2,0.9,1.0),pow(max(0.0,1.0-d),2.0)*0.6);',",
 "' gl_FragColor=vec4(col,1.0);',",
 "'}'",
 "].join('\\n');",
 "function sh(type,src){var s=gl.createShader(type);gl.shaderSource(s,src);gl.compileShader(s);return s;}",
 "var prog=gl.createProgram();gl.attachShader(prog,sh(gl.VERTEX_SHADER,vert));gl.attachShader(prog,sh(gl.FRAGMENT_SHADER,frag));gl.linkProgram(prog);gl.useProgram(prog);",
 "var buf=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,buf);gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,1,-1,-1,1,-1,1,1,-1,1,1]),gl.STATIC_DRAW);",
 "var loc=gl.getAttribLocation(prog,'p');gl.enableVertexAttribArray(loc);gl.vertexAttribPointer(loc,2,gl.FLOAT,false,0,0);",
 "var uRes=gl.getUniformLocation(prog,'uRes'),uTime=gl.getUniformLocation(prog,'uTime'),uMouse=gl.getUniformLocation(prog,'uMouse');",
 "var mouse=[0.5,0.5];cv.addEventListener('pointermove',function(e){var r=cv.getBoundingClientRect();mouse=[(e.clientX-r.left)/r.width,1-(e.clientY-r.top)/r.height];});",
 "gl.viewport(0,0,cv.width,cv.height);",
 "var start=Date.now();",
 "(function frame(){requestAnimationFrame(frame);gl.uniform2f(uRes,cv.width,cv.height);gl.uniform1f(uTime,(Date.now()-start)/1000);gl.uniform2f(uMouse,mouse[0],mouse[1]);gl.drawArrays(gl.TRIANGLES,0,6);})();",
 "out.textContent='Shader live: fullscreen quad + plasma field — move your mouse over the canvas.';",
 "}",
]
add('eng-webgl-plasma', 'Raw WebGL Plasma Shader', 'Hand-written GLSL plasma on a fullscreen quad — zero libraries.', '🌀',
 'Hard', ['webgl', 'glsl', 'shader', 'canvas'],
 'Vertex passthrough + fragment plasma with mouse uniform; two-triangle strip drawn per frame.',
 body6, css6, js6, featured=True)

# 7 raw webgl cube
body7 = ('<main><h1>Raw WebGL Cube</h1><p class="sub2">Hand-rolled matrices, Lambert lighting per-face colours — no Three.js.</p>'
         '<div class="stage"><canvas id="glCv" class="gl" width="520" height="340"></canvas>'
         '<div id="out" class="vizmsg">Building matrices…</div></div></main>')
js7 = [
 "var cv=document.getElementById('glCv'),out=document.getElementById('out');",
 "var gl=cv.getContext('webgl')||cv.getContext('experimental-webgl');",
 "if(!gl){out.textContent='WebGL is not available in this browser.';}",
 "else{",
 "var vert=[",
 "'attribute vec3 aPos;attribute vec3 aNorm;attribute vec3 aCol;',",
 "'uniform mat4 uMVP;uniform mat4 uMV;',",
 "'varying vec3 vCol;varying vec3 vNorm;',",
 "'void main(){gl_Position=uMVP*vec4(aPos,1.0);vCol=aCol;vNorm=mat3(uMV)*aNorm;}'].join('\\n');",
 "var frag=[",
 "'precision mediump float;varying vec3 vCol;varying vec3 vNorm;',",
 "'void main(){vec3 L=normalize(vec3(0.5,0.8,0.6));float d=max(dot(normalize(vNorm),L),0.15);gl_FragColor=vec4(vCol*d,1.0);}'].join('\\n');",
 "function sh(t,src){var s=gl.createShader(t);gl.shaderSource(s,src);gl.compileShader(s);return s;}",
 "var prog=gl.createProgram();gl.attachShader(prog,sh(gl.VERTEX_SHADER,vert));gl.attachShader(prog,sh(gl.FRAGMENT_SHADER,frag));gl.linkProgram(prog);gl.useProgram(prog);",
 "var F=[[-1,-1,1],[1,-1,1],[1,1,1],[-1,1,1],[-1,-1,-1],[-1,1,-1],[1,1,-1],[1,-1,-1]];",
 "var faces=[[0,1,2,3,[0,0,1]],[5,4,7,6,[0,0,-1]],[4,0,3,5,[-1,0,0]],[3,2,6,5,[0,1,0]],[2,1,7,6,[1,0,0]],[1,0,4,7,[0,-1,0]]];",
 "var cols=[[0.91,0.3,0.24],[0.2,0.55,0.95],[0.95,0.7,0.2],[0.3,0.8,0.4],[0.75,0.4,0.9],[0.2,0.85,0.8]];",
 "var pos=[],nor=[],col=[];",
 "faces.forEach(function(f,fi){var quad=f.slice(0,4);[0,1,2,0,2,3].forEach(function(i){pos.push.apply(pos,F[quad[i]]);nor.push.apply(nor,f[4]);col.push.apply(col,cols[fi]);});});",
 "function buf(data){var b=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,b);gl.bufferData(gl.ARRAY_BUFFER,new Float32Array(data),gl.STATIC_DRAW);return b;}",
 "function bind(name,data,size){var l=gl.getAttribLocation(prog,name);gl.bindBuffer(gl.ARRAY_BUFFER,buf(data));gl.enableVertexAttribArray(l);gl.vertexAttribPointer(l,size,gl.FLOAT,false,0,0);}",
 "bind('aPos',pos,3);bind('aNorm',nor,3);bind('aCol',col,3);",
 "function persp(fov,asp,n,f){var t=1/Math.tan(fov/2);return [t/asp,0,0,0, 0,t,0,0, 0,0,(f+n)/(n-f),-1, 0,0,2*f*n/(n-f),0];}",
 "function mul(a,b){var o=new Array(16);for(var c=0;c<4;c++)for(var r=0;r<4;r++){var s=0;for(var k=0;k<4;k++)s+=a[k*4+r]*b[c*4+k];o[c*4+r]=s;}return o;}",
 "function trans(x,y,z){return [1,0,0,0, 0,1,0,0, 0,0,1,0, x,y,z,1];}",
 "function rotX(a){var c=Math.cos(a),s=Math.sin(a);return [1,0,0,0, 0,c,s,0, 0,-s,c,0, 0,0,0,1];}",
 "function rotY(a){var c=Math.cos(a),s=Math.sin(a);return [c,0,-s,0, 0,1,0,0, s,0,c,0, 0,0,0,1];}",
 "var uMVP=gl.getUniformLocation(prog,'uMVP'),uMV=gl.getUniformLocation(prog,'uMV');",
 "gl.enable(gl.DEPTH_TEST);gl.viewport(0,0,cv.width,cv.height);",
 "var start=Date.now();",
 "(function frame(){requestAnimationFrame(frame);var t=(Date.now()-start)/1000;var mv=mul(mul(trans(0,0,-7),rotY(t*0.7)),rotX(t*0.45));var mvp=mul(persp(1.0,cv.width/cv.height,0.1,100),mv);gl.uniformMatrix4fv(uMVP,false,new Float32Array(mvp));gl.uniformMatrix4fv(uMV,false,new Float32Array(mv));gl.clearColor(0.02,0.03,0.08,1);gl.clear(gl.COLOR_BUFFER_BIT|gl.DEPTH_BUFFER_BIT);gl.drawArrays(gl.TRIANGLES,0,36);})();",
 "out.textContent='Cube live: 36 vertices, hand-built MVP matrices, per-face Lambert shading.';",
 "}",
]
add('eng-webgl-cube', 'Raw WebGL Cube', 'Custom MVP matrices + Lambert shading — the math Three.js hides.', '🧊',
 'Hard', ['webgl', 'glsl', 'matrices', '3d'],
 'Perspective/rotation/translation matrices built in JS; normals transformed in the vertex shader.',
 body7, DARK_CSS, js7, featured=True)

out = 'window.CODEKHAZANA_SNIPPETS = ' + json.dumps(items, ensure_ascii=False, indent=1) + ';\n'
with open(P, 'w', encoding='utf-8') as f:
    f.write(out)
ids = [s['id'] for s in items]
assert len(ids) == len(set(ids)), 'duplicate ids'
from collections import Counter
print('total:', len(items), Counter(s['difficulty'] for s in items))
