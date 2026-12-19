import json, sys
sys.stdout.reconfigure(encoding='utf-8')
REPO = r'C:\Users\Atharva Suryawanshi\AppData\Local\Temp\opencode\repos\codekhazana'
P = REPO + '/snippets.js'
text = open(P, encoding='utf-8').read()
items = json.loads(text[text.index('['):text.rindex('];')+1])
seen = {s['id'] for s in items}
ds = json.load(open(REPO + '/data/dsa-viz-bfs-graph.json', encoding='utf-8'))
BASE_CSS = ds['files'][1]['code']

def add_custom(sid, title, sub, icon, difficulty, tags, howto, body, extra_css, js_lines, cat='Advanced Algorithms', featured=False, height=620):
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

# 1) A* grid
body1 = ('<main><h1>A* Pathfinding Grid</h1><p class="sub2">Click cells to add or remove walls, then run A* from the green start to the red goal.</p>'
         '<div class="stage"><div class="vizcard" style="width:min(700px,96vw)">'
         '<div id="grid"></div>'
         '<div id="out" class="vizmsg">Ready — press Run.</div>'
         '<div class="vizbtns" style="justify-content:center"><button id="runBtn">Run A*</button><button id="resetBtn" class="alt">Reset walls</button></div>'
         '</div></div></main>')
css1 = '.pg{display:grid;gap:2px;margin-top:10px}.pg-cell{height:24px;border:1px solid #e2e8f0;border-radius:5px;background:#fff;cursor:pointer}.pg-cell.wall{background:#1c1917;border-color:#1c1917}.pg-cell.start{background:#dcfce7;border-color:#86efac}.pg-cell.goal{background:#fee2e2;border-color:#fca5a5}.pg-cell.seen{background:#dbeafe}.pg-cell.path{background:#f59e0b;border-color:#f59e0b}'
js1 = [
 "var ROWS=10,COLS=16,START=[1,1],GOAL=[8,14],walls={},cells=[];",
 "var gridEl=document.getElementById('grid'),out=document.getElementById('out');",
 "gridEl.className='pg';gridEl.style.gridTemplateColumns='repeat('+COLS+',1fr)';",
 "function key(r,c){return r+','+c;}",
 "function render(){gridEl.innerHTML='';cells=[];for(var r=0;r<ROWS;r++){cells[r]=[];for(var c=0;c<COLS;c++){(function(r,c){var d=document.createElement('div');d.className='pg-cell'+(walls[key(r,c)]?' wall':'')+((r===START[0]&&c===START[1])?' start':(r===GOAL[0]&&c===GOAL[1])?' goal':'');d.onclick=function(){if((r===START[0]&&c===START[1])||(r===GOAL[0]&&c===GOAL[1]))return;if(walls[key(r,c)])delete walls[key(r,c)];else walls[key(r,c)]=1;render();};gridEl.appendChild(d);cells[r][c]=d;})(r,c);}}}",
 "function heuristic(r,c){return Math.abs(GOAL[0]-r)+Math.abs(GOAL[1]-c);}",
 "function runAstar(){var sk=key(START[0],START[1]),gk=key(GOAL[0],GOAL[1]);var openMap={},g={},came={},closed={};openMap[sk]=1;g[sk]=0;var visited=0;",
 "  while(Object.keys(openMap).length){var best=null,bf=Infinity;for(var k in openMap){var p=k.split(',').map(Number);var f=g[k]+heuristic(p[0],p[1]);if(f<bf){bf=f;best=k;}}delete openMap[best];closed[best]=1;visited++;",
 "    if(best===gk){var path=[],cur=best;while(cur){path.unshift(cur);cur=came[cur];}return {path:path,visited:visited};}",
 "    var pr=best.split(',').map(Number);[[1,0],[-1,0],[0,1],[0,-1]].forEach(function(d){var nr=pr[0]+d[0],nc=pr[1]+d[1];if(nr<0||nc<0||nr>=ROWS||nc>=COLS)return;var nk=key(nr,nc);if(walls[nk]||closed[nk])return;var tg=g[best]+1;if(g[nk]===undefined||tg<g[nk]){g[nk]=tg;came[nk]=best;openMap[nk]=1;}});}",
 "  return null;}",
 "document.getElementById('runBtn').onclick=function(){render();var res=runAstar();if(!res){out.textContent='No path — the goal is walled off.';return;}res.path.forEach(function(k){var p=k.split(',').map(Number);if(cells[p[0]])cells[p[0]][p[1]].classList.add('path');});out.textContent='Path found: '+(res.path.length-1)+' steps, '+res.visited+' cells expanded. Click cells to change walls, then Run again.';};",
 "document.getElementById('resetBtn').onclick=function(){walls={};render();out.textContent='Walls cleared.';};",
 "render();",
]
add_custom('adv-astar-grid', 'A* Pathfinding Grid', 'Interactive A* — f=g+h with Manhattan heuristic on a clickable grid.', '🧭',
 'Advanced', ['algorithm', 'astar', 'pathfinding', 'grid'],
 'Click cells to toggle walls (start green, goal red), press Run A* to animate the route.',
 body1, css1, js1, featured=True)

# 2) Game of Life
body2 = ('<main><h1>Conway\u2019s Game of Life</h1><p class="sub2">Click cells to toggle life. Rules: live cells with 2–3 neighbours survive, dead cells with exactly 3 are born.</p>'
         '<div class="stage"><div class="vizcard" style="width:min(680px,96vw)">'
         '<div id="lifeGrid"></div>'
         '<div id="out" class="vizmsg">Generation 0 — press Play or Step.</div>'
         '<div class="vizbtns" style="justify-content:center"><button id="playBtn">▶ Play</button><button id="stepBtn" class="alt">Step</button><button id="randBtn" class="alt">🎲 Random</button><button id="clearBtn" class="alt">Clear</button></div>'
         '</div></div></main>')
css2 = '.life{display:grid;gap:2px;margin-top:10px}.life-cell{height:20px;border:1px solid #e2e8f0;border-radius:4px;background:#fff;cursor:pointer}.life-cell.alive{background:#1c1917;border-color:#1c1917}'
js2 = [
 "var ROWS=12,COLS=20,grid=[],gen=0,timer=null;",
 "var gridEl=document.getElementById('lifeGrid'),out=document.getElementById('out'),playBtn=document.getElementById('playBtn');",
 "gridEl.className='life';gridEl.style.gridTemplateColumns='repeat('+COLS+',1fr)';",
 "function blank(){grid=[];for(var r=0;r<ROWS;r++){var row=[];for(var c=0;c<COLS;c++)row.push(0);grid.push(row);}}",
 "function render(){gridEl.innerHTML='';for(var r=0;r<ROWS;r++)for(var c=0;c<COLS;c++){(function(r,c){var d=document.createElement('div');d.className='life-cell'+(grid[r][c]?' alive':'');d.onclick=function(){grid[r][c]=grid[r][c]?0:1;render();};gridEl.appendChild(d);})(r,c);}}",
 "function neighbours(r,c){var n=0;for(var dr=-1;dr<=1;dr++)for(var dc=-1;dc<=1;dc++){if(!dr&&!dc)continue;var nr=r+dr,nc=c+dc;if(nr>=0&&nc>=0&&nr<ROWS&&nc<COLS&&grid[nr][nc])n++;}return n;}",
 "function step(){var next=[];for(var r=0;r<ROWS;r++){var row=[];for(var c=0;c<COLS;c++){var n=neighbours(r,c);row.push(grid[r][c]?(n===2||n===3?1:0):(n===3?1:0));}next.push(row);}grid=next;gen++;render();out.textContent='Generation '+gen;}",
 "function stopPlay(){if(timer){clearInterval(timer);timer=null;playBtn.textContent='▶ Play';}}",
 "playBtn.onclick=function(){if(timer){stopPlay();return;}playBtn.textContent='❚❚ Pause';timer=setInterval(step,350);};",
 "document.getElementById('stepBtn').onclick=function(){stopPlay();step();};",
 "document.getElementById('randBtn').onclick=function(){stopPlay();blank();for(var r=0;r<ROWS;r++)for(var c=0;c<COLS;c++)if(Math.random()<0.22)grid[r][c]=1;gen=0;render();out.textContent='Random soup seeded — generation 0.';};",
 "document.getElementById('clearBtn').onclick=function(){stopPlay();blank();gen=0;render();out.textContent='Cleared — click cells to seed life.';};",
 "blank();grid[5][9]=1;grid[6][10]=1;grid[6][11]=1;grid[6][9]=1;grid[7][10]=1;render();",
]
add_custom('algo-game-of-life', 'Conway\u2019s Game of Life', 'Cellular automaton — click to seed, play/step through generations.', '🌱',
 'Advanced', ['simulation', 'game-of-life', 'cellular-automaton'],
 'Toggle cells alive, then Play/Step/Random/Clear. A glider is seeded by default.',
 body2, css2, js2, cat='Developer Tools', featured=True)

# 3) N-Queens
body3 = ('<main><h1>N-Queens Puzzle</h1><p class="sub2">Place N queens so none attack each other — backtracking counts every solution.</p>'
         '<div class="stage"><div class="vizcard" style="width:min(560px,96vw)">'
         '<div class="vizbtns" style="justify-content:center"><label style="font-weight:800">N <select id="nSel"><option>4</option><option>5</option><option>6</option><option>7</option><option selected>8</option></select></label>'
         '<button id="solveBtn">Solve</button></div>'
         '<div id="board" class="qboard"></div>'
         '<div id="out" class="vizmsg">Pick N and press Solve.</div>'
         '</div></div></main>')
css3 = '.qboard{display:grid;gap:2px;margin-top:14px}.qcell{aspect-ratio:1;display:grid;place-items:center;font-size:1.25rem;border:1px solid #e2e8f0;border-radius:6px;background:#fff}.qcell.qdark{background:#f1f5f9}.qcell.qqueen{color:#b45309;font-weight:900;background:#fffbeb}'
js3 = [
 "var boardEl=document.getElementById('board'),out=document.getElementById('out');",
 "function renderBoard(cols){var n=cols.length;boardEl.style.gridTemplateColumns='repeat('+n+',1fr)';boardEl.innerHTML='';for(var r=0;r<n;r++)for(var c=0;c<n;c++){var d=document.createElement('div');var queen=cols[r]===c;d.className='qcell'+(((r+c)%2)?' qdark':'')+(queen?' qqueen':'');d.textContent=queen?'♛':'';boardEl.appendChild(d);}}",
 "function solveN(n){var cols=new Array(n).fill(-1),solutions=0,first=null;",
 "  function ok(row,col){for(var r=0;r<row;r++){if(cols[r]===col||Math.abs(cols[r]-col)===row-r)return false;}return true;}",
  "  function bt(row){if(row===n){solutions++;if(!first)first=cols.slice();return;}for(var c=0;c<n;c++){if(ok(row,c)){cols[row]=c;bt(row+1);cols[row]=-1;}}}",
  "  bt(0);return {count:solutions,first:first};}",
 "document.getElementById('solveBtn').onclick=function(){var n=parseInt(document.getElementById('nSel').value,10);var res=solveN(n);renderBoard(res.first);out.textContent='N='+n+': '+res.count+' solution(s). First solution shown — queens occupy ['+res.first.join(', ')+'] by row.';};",
 "renderBoard([0,4,7,5,2,6,1,3]);",
]
add_custom('hard-n-queens-board', 'N-Queens Solver', 'Backtracking over columns — first solution rendered, all counted.', '♛',
 'Hard', ['algorithm', 'backtracking', 'n-queens'],
 'Choose N=4..8 and Solve — total solution count plus the first solution board.',
 body3, css3, js3, featured=True)

# 4) Sudoku
body4 = ('<main><h1>Sudoku Solver</h1><p class="sub2">Backtracking with row/column/box checks. Edit any cell, then Solve.</p>'
         '<div class="stage"><div class="vizcard" style="width:min(560px,96vw)">'
         '<div id="sudoku" class="sudoku"></div>'
         '<div id="out" class="vizmsg">Puzzle loaded — press Solve.</div>'
         '<div class="vizbtns" style="justify-content:center"><button id="solveBtn">Solve</button><button id="clearBtn" class="alt">Reset puzzle</button></div>'
         '</div></div></main>')
css4 = '.sudoku{display:grid;grid-template-columns:repeat(9,34px);gap:2px;justify-content:center;margin-top:12px}.sudoku input{width:34px;height:34px;text-align:center;font-size:1rem;font-weight:700;border:1px solid #cbd5e1;border-radius:6px;background:#fff;color:#0f172a}.sudoku input.given{background:#f1f5f9;font-weight:900}.sudoku input.err{border-color:#f43f5e;background:#fff1f2}'
js4 = [
 "var PUZZLE='530070000600195000098000060800060003400803001700020006060000280000419005000080079';",
 "var gridEl=document.getElementById('sudoku'),out=document.getElementById('out'),inputs=[];",
 "function loadPuzzle(){gridEl.innerHTML='';inputs=[];for(var i=0;i<81;i++){var inp=document.createElement('input');inp.inputMode='numeric';inp.maxLength=1;var v=PUZZLE[i];inp.value=v==='0'?'':v;if(v!=='0')inp.className='given';inp.oninput=function(){this.value=this.value.replace(/[^1-9]/g,'');this.classList.remove('err');};inputs.push(inp);gridEl.appendChild(inp);}}",
 "function readGrid(){var g=[];for(var i=0;i<81;i++)g.push(inputs[i].value?parseInt(inputs[i].value,10):0);return g;}",
 "function valid(g,pos,val){var r=Math.floor(pos/9),c=pos%9;for(var k=0;k<9;k++){if(g[r*9+k]===val||g[k*9+c]===val)return false;}var br=r-r%3,bc=c-c%3;for(var dr=0;dr<3;dr++)for(var dc=0;dc<3;dc++)if(g[(br+dr)*9+(bc+dc)]===val)return false;return true;}",
 "function solveGrid(g){var pos=g.indexOf(0);if(pos===-1)return true;for(var v=1;v<=9;v++){if(valid(g,pos,v)){g[pos]=v;if(solveGrid(g))return true;g[pos]=0;}}return false;}",
 "document.getElementById('solveBtn').onclick=function(){var g=readGrid();if(solveGrid(g)){for(var i=0;i<81;i++)inputs[i].value=g[i];out.textContent='Solved — every row, column and box checks out.';}else out.textContent='No solution from the current entries.';};",
 "document.getElementById('clearBtn').onclick=function(){loadPuzzle();out.textContent='Puzzle reset.';};",
 "loadPuzzle();",
]
add_custom('hard-sudoku-solver', 'Sudoku Solver', 'Recursive backtracking fills the grid — try your own puzzle.', '🔢',
 'Hard', ['algorithm', 'backtracking', 'sudoku'],
 'A classic puzzle is pre-loaded. Edit givens, press Solve, or reset.',
 body4, css4, js4, featured=True)

# 5) Maze
body5 = ('<main><h1>Maze Generator + Solver</h1><p class="sub2">Recursive-backtracker carves the maze (canvases) — BFS then finds the shortest path.</p>'
         '<div class="stage"><div class="vizcard" style="width:min(620px,96vw)">'
         '<canvas id="mazeCv" width="440" height="440" style="max-width:96vw;height:auto;border:1px solid #cbd5e1;border-radius:12px;background:#fff;margin-top:10px"></canvas>'
         '<div id="out" class="vizmsg">Press Generate, then Solve.</div>'
         '<div class="vizbtns" style="justify-content:center"><button id="genBtn">Generate</button><button id="solveBtn" class="alt">Solve (BFS)</button></div>'
         '</div></div></main>')
css5 = ''
js5 = [
 "var cv=document.getElementById('mazeCv'),ctx=cv.getContext('2d'),out=document.getElementById('out');",
 "var COLS=20,ROWS=20,CELL=22,cells=[],solution=null;",
 "function idx(r,c){return r*COLS+c;}",
 "function generate(){cells=[];for(var i=0;i<ROWS*COLS;i++)cells.push({walls:[1,1,1,1],visited:false});var stack=[[0,0]];cells[0].visited=true;",
 "  while(stack.length){var cur=stack[stack.length-1],r=cur[0],c=cur[1];var nbrs=[];[[r-1,c,0],[r,c+1,1],[r+1,c,2],[r,c-1,3]].forEach(function(d){var nr=d[0],nc=d[1];if(nr>=0&&nc>=0&&nr<ROWS&&nc<COLS&&!cells[idx(nr,nc)].visited)nbrs.push([nr,nc,d[2]]);});",
 "    if(!nbrs.length){stack.pop();continue;}",
 "    var pick=nbrs[Math.floor(Math.random()*nbrs.length)],nr=pick[0],nc=pick[1],dir=pick[2];",
 "    cells[idx(r,c)].walls[dir]=0;cells[idx(nr,nc)].walls[(dir+2)%4]=0;cells[idx(nr,nc)].visited=true;stack.push([nr,nc]);}",
 "  solution=null;draw();out.textContent='Maze generated (20x20) — press Solve (BFS).';}",
 "function draw(){ctx.clearRect(0,0,440,440);ctx.strokeStyle='#334155';ctx.lineWidth=2;",
 "  for(var r=0;r<ROWS;r++)for(var c=0;c<COLS;c++){var cell=cells[idx(r,c)],x=c*CELL,y=r*CELL;",
 "    ctx.beginPath();",
 "    if(cell.walls[0]){ctx.moveTo(x,y);ctx.lineTo(x+CELL,y);}",
 "    if(cell.walls[1]){ctx.moveTo(x+CELL,y);ctx.lineTo(x+CELL,y+CELL);}",
 "    if(cell.walls[2]){ctx.moveTo(x,y+CELL);ctx.lineTo(x+CELL,y+CELL);}",
 "    if(cell.walls[3]){ctx.moveTo(x,y);ctx.lineTo(x,y+CELL);}",
 "    ctx.stroke();}",
 "  ctx.fillStyle='#22c55e';ctx.fillRect(4,4,CELL-8,CELL-8);",
 "  ctx.fillStyle='#ef4444';ctx.fillRect((COLS-1)*CELL+4,(ROWS-1)*CELL+4,CELL-8,CELL-8);",
 "  if(solution){ctx.strokeStyle='#f59e0b';ctx.lineWidth=4;ctx.beginPath();solution.forEach(function(p,i){var x=p[1]*CELL+CELL/2,y=p[0]*CELL+CELL/2;if(i===0)ctx.moveTo(x,y);else ctx.lineTo(x,y);});ctx.stroke();}}",
 "function solve(){var prev={},q=[[0,0]],seen={};seen[idx(0,0)]=1;var goal=idx(ROWS-1,COLS-1);",
 "  while(q.length){var cur=q.shift(),r=cur[0],c=cur[1];if(idx(r,c)===goal)break;var cell=cells[idx(r,c)];var dirs=[[ -1,0,0],[0,1,1],[1,0,2],[0,-1,3]];",
 "    dirs.forEach(function(d){if(cell.walls[d[2]])return;var nr=r+d[0],nc=c+d[1];if(nr<0||nc<0||nr>=ROWS||nc>=COLS)return;var ni=idx(nr,nc);if(!seen[ni]){seen[ni]=1;prev[ni]=idx(r,c);q.push([nr,nc]);}});}",
 "  if(!seen[goal]){out.textContent='No path found.';return;}",
 "  var path=[],cur=goal;while(cur!==undefined){path.unshift([Math.floor(cur/COLS),cur%COLS]);if(cur===0)break;cur=prev[cur];}",
 "  solution=path;draw();out.textContent='BFS solution: '+path.length+' cells (shortest path).';}",
 "document.getElementById('genBtn').onclick=generate;",
 "document.getElementById('solveBtn').onclick=solve;",
 "generate();",
]
add_custom('hard-maze-generator', 'Maze Generator + BFS Solver', 'Recursive backtracker carves a perfect maze on canvas; BFS solves it.', '🧱',
 'Hard', ['algorithm', 'maze', 'bfs', 'canvas'],
 'Generate a fresh 20×20 maze, then Solve to draw the shortest orange path.',
 body5, css5, js5, featured=True, height=760)

# 6) Trie autocomplete
body6 = ('<main><h1>Trie Autocomplete</h1><p class="sub2">A prefix tree — walk the prefix, then DFS only that subtree for suggestions.</p>'
         '<div class="stage"><div class="vizcard" style="width:min(560px,96vw);text-align:left">'
         '<label style="font-weight:800;font-size:.85rem">ADD WORD</label><div class="vizbtns" style="justify-content:flex-start"><input id="wordIn" class="trie-in" placeholder="type a word"><button id="addBtn">Add</button></div>'
         '<label style="font-weight:800;font-size:.85rem">SEARCH PREFIX</label><input id="searchIn" class="trie-in" placeholder="start typing…">'
         '<div id="out" class="vizmsg">Suggestions appear here.</div>'
         '</div></div></main>')
css6 = '.trie-in{flex:1;padding:12px 14px;border:1.5px solid #cbd5e1;border-radius:12px;font-size:1rem;font-family:inherit;background:#fff;color:#0f172a;width:100%}'
js6 = [
 "var root={next:{},end:false};",
 "function insert(word){var node=root;for(var i=0;i<word.length;i++){var ch=word[i];if(!node.next[ch])node.next[ch]={next:{},end:false};node=node.next[ch];}node.end=true;}",
 "function collect(node,prefix,out){if(node.end)out.push(prefix);Object.keys(node.next).sort().forEach(function(ch){collect(node.next[ch],prefix+ch,out);});}",
 "function search(prefix){var node=root;for(var i=0;i<prefix.length;i++){node=node.next[prefix[i]];if(!node)return [];}var out=[];collect(node,prefix,out);return out;}",
 "var searchIn=document.getElementById('searchIn'),out=document.getElementById('out');",
 "['apple','application','apply','banana','band','bandana','cat','catalog','code','coding','coffee'].forEach(insert);",
 "function refresh(){var q=searchIn.value.trim().toLowerCase();if(!q){out.textContent='Suggestions appear here.';return;}var res=search(q);out.textContent=res.length?('Matches for \"'+q+'\": '+res.slice(0,10).join(', ')):'No words start with \"'+q+'\" yet — add one above.';}",
 "searchIn.oninput=refresh;",
 "document.getElementById('addBtn').onclick=function(){var w=document.getElementById('wordIn').value.trim().toLowerCase();if(!w)return;insert(w);document.getElementById('wordIn').value='';searchIn.value=w;refresh();};",
]
add_custom('adv-trie-autocomplete', 'Trie Autocomplete', 'Prefix tree insert + subtree DFS suggestions, live as you type.', '🔤',
 'Advanced', ['algorithm', 'trie', 'autocomplete', 'search'],
 'Type a prefix to see matches, or add your own word — suggestions update instantly.',
 body6, css6, js6, cat='Developer Tools', featured=True)

# 7) Mandelbrot
body7 = ('<main><h1>Mandelbrot Explorer</h1><p class="sub2">Escape-time fractal — click anywhere to zoom in, Reset to zoom back out.</p>'
         '<div class="stage"><div class="vizcard" style="width:min(620px,96vw)">'
         '<canvas id="fractalCv" width="480" height="300" style="max-width:96vw;height:auto;border-radius:12px;cursor:zoom-in;margin-top:10px"></canvas>'
         '<div id="out" class="vizmsg">Rendering…</div>'
         '<div class="vizbtns" style="justify-content:center"><button id="resetBtn">Reset view</button></div>'
         '</div></div></main>')
css7 = ''
js7 = [
 "var cv=document.getElementById('fractalCv'),ctx=cv.getContext('2d'),out=document.getElementById('out');",
 "var W=480,H=300,MAXI=50,view={cx:-0.6,cy:0,span:3.2};",
 "function render(){var img=ctx.createImageData(W,H);",
 "  for(var py=0;py<H;py++){for(var px=0;px<W;px++){",
 "    var x0=view.cx+(px/W-0.5)*view.span;",
 "    var y0=view.cy+(py/H-0.5)*view.span*(H/W);",
 "    var x=0,y=0,iter=0;",
 "    while(x*x+y*y<=4&&iter<MAXI){var xt=x*x-y*y+x0;y=2*x*y+y0;x=xt;iter++;}",
 "    var idx=(py*W+px)*4;",
 "    if(iter>=MAXI){img.data[idx]=15;img.data[idx+1]=12;img.data[idx+2]=28;}",
 "    else{var t=iter/MAXI;img.data[idx]=Math.floor(40+180*t);img.data[idx+1]=Math.floor(30+90*t);img.data[idx+2]=Math.floor(120+120*t);}",
 "    img.data[idx+3]=255;",
 "  }}",
 "  ctx.putImageData(img,0,0);",
 "  out.textContent='Center ('+view.cx.toFixed(4)+', '+view.cy.toFixed(4)+') · span '+view.span.toFixed(4)+' — click the fractal to zoom.';}",
 "cv.onclick=function(e){var rect=cv.getBoundingClientRect();var px=(e.clientX-rect.left)/rect.width,py=(e.clientY-rect.top)/rect.height;view.cx=view.cx+(px-0.5)*view.span;view.cy=view.cy+(py-0.5)*view.span*0.625;view.span*=0.45;render();};",
 "document.getElementById('resetBtn').onclick=function(){view={cx:-0.6,cy:0,span:3.2};render();};",
 "render();",
]
add_custom('hard-mandelbrot-explorer', 'Mandelbrot Explorer', 'Escape-time fractal renderer — click to zoom into the set.', '🌀',
 'Hard', ['canvas', 'fractal', 'math-visualization'],
 'Click anywhere on the fractal to zoom in 2×; Reset restores the full set view.',
 body7, css7, js7, cat='Developer Tools', featured=True)

out = 'window.CODEKHAZANA_SNIPPETS = ' + json.dumps(items, ensure_ascii=False, indent=1) + ';\n'
with open(P, 'w', encoding='utf-8') as f:
    f.write(out)
ids = [s['id'] for s in items]
assert len(ids) == len(set(ids)), 'duplicate ids'
from collections import Counter
print('total:', len(items), Counter(s['difficulty'] for s in items))
print('previews:', sum(1 for s in items if s.get('hasPreview')))
