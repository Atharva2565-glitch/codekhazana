import json, sys
sys.stdout.reconfigure(encoding='utf-8')
REPO = r'C:\Users\Atharva Suryawanshi\AppData\Local\Temp\opencode\repos\codekhazana'
P = REPO + '/snippets.js'
text = open(P, encoding='utf-8').read()
items = json.loads(text[text.index('['):text.rindex('];')+1])
seen = {s['id'] for s in items}
ds = json.load(open(REPO + '/data/dsa-viz-bfs-graph.json', encoding='utf-8'))
CSS = ds['files'][1]['code']

BODY_TMPL = ('<main><h1>{title}</h1><p class="sub2">{sub}</p>'
             '<div class="stage"><div class="vizcard" style="width:min(640px,96vw)">'
             '<pre id="out" style="margin-top:14px;text-align:left;white-space:pre-wrap;font-family:Consolas,monospace;font-size:.86rem;background:#f8fafc;border:1px solid #eef2f7;border-radius:12px;padding:12px 15px;color:#334155;min-height:64px">Press Run to compute.</pre>'
             '<div class="vizbtns" style="justify-content:center"><button id="runBtn">Run</button></div>'
             '</div></div></main>')
JS_HEAD = ("var out=document.getElementById('out');"
           "var runBtn=document.getElementById('runBtn');"
           "function show(t){out.textContent=t;}\n")

def add_run(sid, title, sub, icon, difficulty, tags, howto, js_lines, cat='Advanced Algorithms', featured=False):
    if sid in seen:
        print('skip duplicate', sid); return
    seen.add(sid)
    body = BODY_TMPL.format(title=title, sub=sub)
    js_full = JS_HEAD + '\n'.join(js_lines) + '\nrunBtn.onclick=function(){show(compute());};\n'
    html = ('<!DOCTYPE html><html lang="en"><head><meta charset="UTF-8">'
            '<meta name="viewport" content="width=device-width, initial-scale=1.0">'
            '<style>' + CSS + '</style></head><body>' + body +
            '<script>' + js_full + '</script></body></html>')
    files = [{'name': 'index.html', 'lang': 'html', 'code': body},
             {'name': 'style.css', 'lang': 'css', 'code': CSS},
             {'name': 'script.js', 'lang': 'js', 'code': js_full}]
    data = {'id': sid, 'files': files, 'preview': html, 'howto': howto}
    with open(REPO + '/data/' + sid + '.json', 'w', encoding='utf-8') as f:
        f.write(json.dumps(data, ensure_ascii=False))
    items.append({'id': sid, 'title': title, 'category': cat, 'desc': howto,
                  'icon': icon, 'difficulty': difficulty, 'tags': tags, 'stacks': ['html'],
                  'previewHeight': 560, 'hasPreview': True, 'featured': featured})

# ---------- graphs ----------
add_run('algo-dijkstra', 'Dijkstra Shortest Path', 'Weighted graph — settle the closest unsettled node, relax its edges.', '🧭',
 'Advanced', ['algorithm', 'graph', 'dijkstra'],
 'From A: edges A-B(4), A-C(2), C-B(1), B-D(5), C-D(8), C-E(10), D-E(2), D-F(6), E-F(3).',
 [
  "var E=[['A','B',4],['A','C',2],['C','B',1],['B','D',5],['C','D',8],['C','E',10],['D','E',2],['D','F',6],['E','F',3]];",
  "function dijkstra(edges,start){",
  "  var adj={},nodes={};",
  "  edges.forEach(function(e){nodes[e[0]]=1;nodes[e[1]]=1;(adj[e[0]]=adj[e[0]]||[]).push([e[1],e[2]]);(adj[e[1]]=adj[e[1]]||[]).push([e[0],e[2]]);});",
  "  var dist={},vis={},order=[];",
  "  for(var n in nodes)dist[n]=Infinity;",
  "  dist[start]=0;",
  "  for(var k=0;k<Object.keys(nodes).length;k++){",
  "    var u=null,best=Infinity;",
  "    for(var n in dist){if(!vis[n]&&dist[n]<best){best=dist[n];u=n;}}",
  "    if(u===null)break;",
  "    vis[u]=true;order.push(u+'('+dist[u]+')');",
  "    (adj[u]||[]).forEach(function(v){if(dist[u]+v[1]<dist[v[0]])dist[v[0]]=dist[u]+v[1];});",
  "  }",
  "  var lines=['Visit order: '+order.join(' -> ')];",
  "  lines.push('Distances from '+start+':');",
  "  Object.keys(dist).sort().forEach(function(n){lines.push('  '+n+' = '+dist[n]);});",
  "  return lines.join('\\n');",
  "}",
  "function compute(){return dijkstra(E,'A');}",
 ], featured=True)

add_run('algo-astar-heuristic', 'A* Search (heuristic)', 'f = g + h — Manhattan distance guides the search to the goal.', '🎯',
 'Advanced', ['algorithm', 'astar', 'graph'],
 'Grid graph A(0,0) to F(4,3) with blocked nodes B and D — A* finds the shortest route.',
 [
  "var POS={A:[0,0],B:[1,0],C:[2,0],D:[2,1],E:[3,1],F:[4,3],G:[1,2],H:[3,2],I:[4,1]};",
  "var LINKS={A:['B','G'],B:['C'],C:['E'],D:['E'],E:['F','H'],G:['H'],H:['I'],I:['F']};",
  "function h(a,b){return Math.abs(POS[a][0]-POS[b][0])+Math.abs(POS[a][1]-POS[b][1]);}",
  "function astar(start,goal){",
  "  var open=[start],came={},g={};g[start]=0;var closed={};",
  "  while(open.length){",
  "    var bi=0,bf=Infinity;",
  "    open.forEach(function(n,i){var f=g[n]+h(n,goal);if(f<bf){bf=f;bi=i;}});",
  "    var cur=open.splice(bi,1)[0];",
  "    if(cur===goal){var path=[cur];while(came[cur]){cur=came[cur];path.unshift(cur);}return path;}",
  "    closed[cur]=1;",
  "    (LINKS[cur]||[]).forEach(function(nb){",
  "      var tg=g[cur]+1;",
  "      if(g[nb]===undefined||tg<g[nb]){g[nb]=tg;came[nb]=cur;if(open.indexOf(nb)<0&&!closed[nb])open.push(nb);}",
  "    });",
  "  }",
  "  return [];",
  "}",
  "function compute(){var p=astar('A','F');return 'A* path: '+(p.join(' -> ')||'none')+'\\nSteps: '+(p.length-1)+'\\nHeuristic h = Manhattan distance to F.';}",
 ])

add_run('hard-bellman-ford', 'Bellman–Ford', 'Relax every edge V−1 times — handles negative weights, detects cycles.', '🔔',
 'Hard', ['algorithm', 'graph', 'bellman-ford'],
 'Edges: S-A(6), S-B(7), A-B(8), A-D(5), B-C(-3), B-D(-2), C-E(4), D-E(-1). No negative cycle.',
 [
  "var V=['S','A','B','C','D','E'];",
  "var E=[['S','A',6],['S','B',7],['A','B',8],['A','D',5],['B','C',-3],['B','D',-2],['C','E',4],['D','E',-1]];",
  "function bellman(vs,edges,start){",
  "  var d={};vs.forEach(function(n){d[n]=Infinity;});d[start]=0;var rounds=[];",
  "  for(var i=0;i<vs.length-1;i++){var changed=0;",
  "    edges.forEach(function(e){if(d[e[0]]!==Infinity&&d[e[0]]+e[2]<d[e[1]]){d[e[1]]=d[e[0]]+e[2];changed++;}});",
  "    rounds.push('round '+(i+1)+': '+changed+' relaxations');",
  "  }",
  "  var neg=false;",
  "  edges.forEach(function(e){if(d[e[1]]>d[e[0]]+e[2])neg=true;});",
  "  var lines=rounds;",
  "  lines.push(neg?'Negative cycle reachable!':'No negative cycle.');",
  "  lines.push('Distances from '+start+':');",
  "  vs.forEach(function(n){lines.push('  '+n+' = '+d[n]);});",
  "  return lines.join('\\n');",
  "}",
  "function compute(){return bellman(V,E,'S');}",
 ])

add_run('hard-floyd-warshall', 'Floyd–Warshall', 'All-pairs shortest paths — one intermediate node at a time.', '🗺️',
 'Hard', ['algorithm', 'graph', 'floyd-warshall'],
 '4-node graph A,B,C,D — the full distance matrix after Floyd–Warshall.',
 [
  "var N=['A','B','C','D'];",
  "var M=[[0,3,8,20],[3,0,2,6],[8,2,0,4],[20,6,4,0]];",
  "function floyd(m){",
  "  var n=m.length,d=m.map(function(r){return r.slice();}),steps=[];",
  "  for(var k=0;k<n;k++)for(var i=0;i<n;i++)for(var j=0;j<n;j++){if(d[i][k]+d[k][j]<d[i][j])d[i][j]=d[i][k]+d[k][j];}",
  "  steps.push('Via A: '+d.map(function(r){return r.join(' ');}).join(' | '));",
  "  steps.push('Final all-pairs matrix:');",
  "  d.forEach(function(r,i){steps.push('  '+N[i]+': '+r.join('  '));});",
  "  return steps.join('\\n');",
  "}",
  "function compute(){return floyd(M);}",
 ])

add_run('algo-kruskal-mst', 'Kruskal MST (Union–Find)', 'Sort edges, add if it connects two different components.', '🌉',
 'Advanced', ['algorithm', 'mst', 'kruskal', 'union-find'],
 '7 edges over A–E — Kruskal picks the minimum spanning tree (weight + edges).',
 [
  "var E=[['A','B',4],['A','C',3],['B','C',1],['B','D',2],['C','D',4],['C','E',5],['D','E',7]];",
  "function kruskal(edges){",
  "  var parent={};function find(x){while(parent[x]!==x){parent[x]=parent[parent[x]];x=parent[x];}return x;}",
  "  edges.forEach(function(e){if(!parent[e[0]])parent[e[0]]=e[0];if(!parent[e[1]])parent[e[1]]=e[1];});",
  "  var sorted=edges.slice().sort(function(a,b){return a[2]-b[2];}),mst=[],total=0;",
  "  sorted.forEach(function(e){var ra=find(e[0]),rb=find(e[1]);if(ra!==rb){parent[ra]=rb;mst.push(e[0]+'-'+e[1]+'('+e[2]+')');total+=e[2];}});",
  "  return 'Edges considered (sorted): '+sorted.map(function(e){return e[0]+'-'+e[1]+'('+e[2]+')';}).join(' ')+'\\nMST: '+mst.join(' ')+'\\nTotal weight: '+total;",
  "}",
  "function compute(){return kruskal(E);}",
 ])

add_run('algo-prim-mst', 'Prim MST', 'Grow the tree from one node — always take the cheapest edge out.', '🌱',
 'Advanced', ['algorithm', 'mst', 'prim'],
 'Same weighted graph — Prim builds the MST starting from A.',
 [
  "var E=[['A','B',4],['A','C',3],['B','C',1],['B','D',2],['C','D',4],['C','E',5],['D','E',7]];",
  "function prim(edges,start){",
  "  var adj={};edges.forEach(function(e){(adj[e[0]]=adj[e[0]]||[]).push([e[1],e[2]]);(adj[e[1]]=adj[e[1]]||[]).push([e[0],e[2]]);});",
  "  var inTree={},mst=[],total=0;inTree[start]=1;",
  "  for(var step=0;step<Object.keys(adj).length-1;step++){",
  "    var best=null;",
  "    for(var u in adj){if(!inTree[u])continue;adj[u].forEach(function(v){if(!inTree[v[0]]&&(!best||v[1]<best[2]))best=[u,v[0],v[1]];});}",
  "    if(!best)break;",
  "    inTree[best[1]]=1;mst.push(best[0]+'-'+best[1]+'('+best[2]+')');total+=best[2];",
  "  }",
  "  return 'MST: '+mst.join(' ')+'\\nTotal weight: '+total;",
  "}",
  "function compute(){return prim(E,'A');}",
 ])

add_run('algo-topological-sort', 'Topological Sort (Kahn)', 'Courses before dependents — peel away zero-indegree nodes.', '🎓',
 'Advanced', ['algorithm', 'graph', 'topological-sort'],
 'Prerequisites: Math→Physics, Math→CS, Physics→Chemistry, CS→DSA, DSA→AI. A valid order is printed.',
 [
  "var EDGES=[['Math','Physics'],['Math','CS'],['Physics','Chemistry'],['CS','DSA'],['DSA','AI']];",
  "function kahn(edges){",
  "  var indeg={},adj={};",
  "  edges.forEach(function(e){indeg[e[0]]=indeg[e[0]]||0;indeg[e[1]]=(indeg[e[1]]||0)+1;(adj[e[0]]=adj[e[0]]||[]).push(e[1]);});",
  "  var q=Object.keys(indeg).filter(function(n){return indeg[n]===0;}),order=[];",
  "  while(q.length){var n=q.shift();order.push(n);(adj[n]||[]).forEach(function(m){indeg[m]--;if(indeg[m]===0)q.push(m);});}",
  "  return 'Order: '+order.join(' -> ')+'\\n('+(order.length===Object.keys(indeg).length?'valid — no cycles':'CYCLE detected')+')';",
  "}",
  "function compute(){return kahn(EDGES);}",
 ])

add_run('hard-kosaraju-scc', 'Kosaraju SCC', 'Two DFS passes — finish order, then reverse graph, get components.', '🧩',
 'Hard', ['algorithm', 'graph', 'scc'],
 'Graph: A→B→C→A, C→D, D→E→D, E→F. Strongly connected components are grouped.',
 [
  "var ADJ={A:['B'],B:['C'],C:['A','D'],D:['E'],E:['D','F'],F:[]};",
  "function scc(adj){",
  "  var seen={},order=[];",
  "  function dfs1(u){seen[u]=1;(adj[u]||[]).forEach(function(v){if(!seen[v])dfs1(v);});order.push(u);}",
  "  Object.keys(adj).forEach(function(n){if(!seen[n])dfs1(n);});",
  "  var radj={};Object.keys(adj).forEach(function(n){adj[n].forEach(function(m){(radj[m]=radj[m]||[]).push(n);});});",
  "  var assigned={},comps=[];",
  "  function dfs2(u,acc){assigned[u]=1;acc.push(u);(radj[u]||[]).forEach(function(v){if(!assigned[v])dfs2(v,acc);});}",
  "  for(var i=order.length-1;i>=0;i--){if(!assigned[order[i]]){var acc=[];dfs2(order[i],acc);comps.push(acc);}}",
  "  return comps.map(function(c,i){return 'Component '+(i+1)+': { '+c.join(', ')+' }';}).join('\\n');",
  "}",
  "function compute(){return 'Strongly connected components:\\n'+scc(ADJ);}",
 ])

add_run('hard-max-flow', 'Max Flow (Edmonds–Karp)', 'BFS augmenting paths in the residual graph until none remain.', '🌊',
 'Hard', ['algorithm', 'graph', 'max-flow'],
 'Source S → sink T network — the maximum flow value and bottleneck paths are shown.',
 [
  "var CAP={S:{A:10,B:5},A:{B:4,C:8},B:{D:9},C:{D:3,T:6},D:{T:10}};",
  "function maxflow(cap,s,t){",
  "  var res={},nodes={};nodes[s]=1;nodes[t]=1;",
  "  for(var u in cap)for(var v in cap[u]){nodes[u]=1;nodes[v]=1;res[u]=res[u]||{};res[v]=res[v]||{};res[u][v]=cap[u][v];if(res[v][u]===undefined)res[v][u]=0;}",
  "  var flow=0,paths=[];",
  "  while(true){",
  "    var parent={},q=[s];parent[s]=null;",
  "    while(q.length&&parent[t]===undefined){var u=q.shift();for(var v in (res[u]||{})){if(res[u][v]>0&&parent[v]===undefined&&v!==s){parent[v]=u;q.push(v);}}}",
  "    if(parent[t]===undefined)break;",
  "    var aug=Infinity,v2=t;while(v2!==s){aug=Math.min(aug,res[parent[v2]][v2]);v2=parent[v2];}",
  "    var path=[],v3=t;while(v3!==null&&v3!==undefined){path.unshift(v3);v3=parent[v3];}",
  "    paths.push(path.join(' -> ')+'  (+'+aug+')');",
  "    v2=t;while(v2!==s){res[parent[v2]][v2]-=aug;res[v2][parent[v2]]+=aug;v2=parent[v2];}",
  "    flow+=aug;",
  "  }",
  "  return 'Augmenting paths:\\n'+paths.join('\\n')+'\\nMax flow S->T = '+flow;",
  "}",
  "function compute(){return maxflow(CAP,'S','T');}",
 ])

add_run('algo-bipartite-check', 'Bipartite Check (BFS 2-colouring)', 'Colour neighbours the opposite colour — a clash means odd cycle.', '🎨',
 'Advanced', ['algorithm', 'graph', 'bipartite'],
 'Graph A-B, B-C, C-D, D-A (even cycle) is bipartite; colours and result shown.',
 [
  "var ADJ={A:['B','D'],B:['A','C'],C:['B','D'],D:['C','A'],E:['F'],F:['E']};",
  "function check(adj){",
  "  var color={},ok=true;",
  "  for(var start in adj){if(color[start]!==undefined)continue;",
  "    color[start]=0;var q=[start];",
  "    while(q.length){var u=q.shift();(adj[u]||[]).forEach(function(v){",
  "      if(color[v]===undefined){color[v]=1-color[u];q.push(v);}",
  "      else if(color[v]===color[u])ok=false;",
  "    });}",
  "  }",
  "  var lines=[ok?'Bipartite: YES (no odd cycle)':'Bipartite: NO — same-colour edge found'];",
  "  Object.keys(color).sort().forEach(function(n){lines.push('  '+n+' = colour '+color[n]);});",
  "  return lines.join('\\n');",
  "}",
  "function compute(){return check(ADJ);}",
 ])

add_run('hard-eulerian-trail', 'Eulerian Trail (Hierholzer)', 'Use every edge exactly once — stack, walk, reverse.', '🖊️',
 'Hard', ['algorithm', 'graph', 'euler'],
 'Graph A-B, B-C, C-A, A-D, D-B has an Eulerian circuit using all 5 edges.',
 [
  "var EDGES=[['A','B'],['B','C'],['C','A'],['A','D'],['D','B']];",
  "function euler(edges){",
  "  var adj={};edges.forEach(function(e,idx){(adj[e[0]]=adj[e[0]]||[]).push([e[1],idx]);(adj[e[1]]=adj[e[1]]||[]).push([e[0],idx]);});",
  "  var used={},stack=['A'],circuit=[];",
  "  while(stack.length){",
  "    var u=stack[stack.length-1],progress=false;",
  "    while(adj[u]&&adj[u].length){var top=adj[u].pop();if(!used[top[1]]){used[top[1]]=1;stack.push(top[0]);progress=true;break;}}",
  "    if(!progress)circuit.push(stack.pop());",
  "  }",
  "  circuit.reverse();",
  "  return 'Circuit: '+circuit.join(' -> ')+'\\nEdges used: '+Object.keys(used).length+' of '+edges.length;",
  "}",
  "function compute(){return euler(EDGES);}",
 ])

# ---------- DP ----------
add_run('algo-knapsack-01', '0/1 Knapsack (reconstruction)', 'DP table + walk back to recover the chosen items.', '💰',
 'Advanced', ['algorithm', 'dp', 'knapsack'],
 'Capacity 7, items (w,v): (2,3) (3,4) (4,5) (5,6) (1,1). Best value and the chosen items.',
 [
  "var ITEMS=[[2,3],[3,4],[4,5],[5,6],[1,1]],CAP=7;",
  "function knapsack(items,cap){",
  "  var n=items.length,dp=Array.from({length:n+1},function(){return new Array(cap+1).fill(0);});",
  "  for(var i=1;i<=n;i++)for(var w=0;w<=cap;w++){var take=items[i-1][0]<=w?dp[i-1][w-items[i-1][0]]+items[i-1][1]:0;dp[i][w]=Math.max(take,dp[i-1][w]);}",
  "  var chosen=[],w=cap;",
  "  for(var i=n;i>=1;i--){if(dp[i][w]!==dp[i-1][w]){chosen.push('item'+i+'(w'+items[i-1][0]+',v'+items[i-1][1]+')');w-=items[i-1][0];}}",
  "  chosen.reverse();",
  "  return 'Best value: '+dp[n][cap]+'\\nChosen: '+(chosen.join(' + ')||'(none)');",
  "}",
  "function compute(){return knapsack(ITEMS,CAP);}",
 ], featured=True)

add_run('algo-lis-onlogn', 'Longest Increasing Subsequence (O(n log n))', 'Patience piles — each x replaces the first tail ≥ x.', '📈',
 'Advanced', ['algorithm', 'dp', 'lis'],
 'Array [10,9,2,5,3,7,101,18] — length via binary-search piles.',
 [
  "var ARR=[10,9,2,5,3,7,101,18];",
  "function lis(a){",
  "  var tails=[],steps=[];",
  "  a.forEach(function(x){",
  "    var lo=0,hi=tails.length;",
  "    while(lo<hi){var mid=(lo+hi)>>1;if(tails[mid]<x)lo=mid+1;else hi=mid;}",
  "    tails[lo]=x;steps.push(x+' -> tails ['+tails.join(', ')+']');",
  "  });",
  "  return steps.join('\\n')+'\\nLIS length: '+tails.length;",
  "}",
  "function compute(){return lis(ARR);}",
 ])

add_run('algo-lcs', 'Longest Common Subsequence', 'DP over prefixes — length and one reconstructed LCS.', '🔗',
 'Advanced', ['algorithm', 'dp', 'lcs'],
 '"ABCBDAB" vs "BDCAB" — the LCS is reconstructed from the table.',
 [
  "var A='ABCBDAB',B='BDCAB';",
  "function lcs(a,b){",
  "  var m=a.length,n=b.length,d=Array.from({length:m+1},function(){return new Array(n+1).fill(0);});",
  "  for(var i=1;i<=m;i++)for(var j=1;j<=n;j++)d[i][j]=a[i-1]===b[j-1]?d[i-1][j-1]+1:Math.max(d[i-1][j],d[i][j-1]);",
  "  var i=m,j=n,seq=[];",
  "  while(i>0&&j>0){if(a[i-1]===b[j-1]){seq.unshift(a[i-1]);i--;j--;}else if(d[i-1][j]>=d[i][j-1])i--;else j--;}",
  "  return 'LCS length: '+d[m][n]+'\\nOne LCS: '+seq.join('');",
  "}",
  "function compute(){return lcs(A,B);}",
 ])

add_run('algo-coin-change', 'Coin Change (min coins)', 'Bottom-up DP — fewest coins plus the actual coin mix.', '🪙',
 'Advanced', ['algorithm', 'dp', 'coin-change'],
 'Coins [1,2,5,10,20,50], amount 63 — minimum coins and the mix.',
 [
  "var COINS=[1,2,5,10,20,50],AMT=63;",
  "function change(coins,amt){",
  "  var dp=new Array(amt+1).fill(Infinity);dp[0]=0;",
  "  for(var a=1;a<=amt;a++)for(var i=0;i<coins.length;i++){if(coins[i]<=a&&dp[a-coins[i]]+1<dp[a])dp[a]=dp[a-coins[i]]+1;}",
  "  var mix={},a=amt,row=[];",
  "  while(a>0){for(var i=coins.length-1;i>=0;i--){if(coins[i]<=a&&dp[a]===dp[a-coins[i]]+1){mix[coins[i]]=(mix[coins[i]]||0)+1;row.push(coins[i]);a-=coins[i];break;}}}",
  "  return 'Min coins for '+amt+': '+dp[amt]+'\\nMix: '+Object.keys(mix).sort(function(x,y){return y-x;}).map(function(c){return c+' x'+mix[c];}).join(', ');",
  "}",
  "function compute(){return change(COINS,AMT);}",
 ])

add_run('algo-rod-cutting', 'Rod Cutting', 'Price table DP — best revenue and the cut positions.', '✂️',
 'Advanced', ['algorithm', 'dp', 'rod-cutting'],
 'Rod length 8, prices [1,5,8,9,10,17,17,20] for lengths 1..8.',
 [
  "var PRICE=[1,5,8,9,10,17,17,20];",
  "function rod(price){",
  "  var n=price.length,dp=new Array(n+1).fill(0),cut=new Array(n+1).fill(0);",
  "  for(var len=1;len<=n;len++){var best=-1,bk=1;for(var first=1;first<=len;first++){var v=price[first-1]+dp[len-first];if(v>best){best=v;bk=first;}}dp[len]=best;cut[len]=bk;}",
  "  var pieces=[],len=n;while(len>0){pieces.push(cut[len]);len-=cut[len];}",
  "  return 'Best revenue for length '+n+': '+dp[n]+'\\nPieces: '+pieces.join(' + ');",
  "}",
  "function compute(){return rod(PRICE);}",
 ])

add_run('algo-word-break', 'Word Break (DP)', 'Can the string be segmented with dictionary words?', '🧱',
 'Advanced', ['algorithm', 'dp', 'word-break'],
 '"leetcode" with dict [leet, code] — segmentation shown.',
 [
  "var S='leetcode',DICT=['leet','code','le','et','co','de'];",
  "function wb(s,dict){",
  "  var set={};dict.forEach(function(w){set[w]=1;});",
  "  var n=s.length,dp=new Array(n+1).fill(false);dp[0]=true;",
  "  for(var i=1;i<=n;i++)for(var j=0;j<i;j++){if(dp[j]&&set[s.slice(j,i)])dp[i]=true;}",
  "  if(!dp[n])return 'Segmentation: impossible';",
  "  var parts=[],i=n;while(i>0){for(var j=0;j<i;j++){if(dp[j]&&set[s.slice(j,i)]&&dp[i]){parts.unshift(s.slice(j,i));i=j;break;}}}",
  "  return 'Segmentable: YES\\nOne segmentation: '+parts.join(' | ');",
  "}",
  "function compute(){return wb(S,DICT);}",
 ])

add_run('hard-egg-drop', 'Egg Drop', 'Worst-case optimal strategy — DP over floors and eggs.', '🥚',
 'Hard', ['algorithm', 'dp', 'egg-drop'],
 '2 eggs, 36 floors — minimum worst-case trials and the DP table.',
 [
  "var EGGS=2,FLOORS=36;",
  "function egg(eggs,floors){",
  "  var dp=Array.from({length:floors+1},function(){return new Array(eggs+1).fill(0);});",
  "  for(var f=1;f<=floors;f++){dp[f][1]=f;dp[f][0]=f;}",
  "  for(var t=1;t<=floors;t++)dp[0][t]=0;",
  "  for(var f=1;f<=floors;f++)for(var e=2;e<=eggs;e++){",
  "    var best=f;for(var x=1;x<=f;x++){var v=1+Math.max(dp[x-1][e-1],dp[f-x][e]);if(v<best)best=v;}",
  "    dp[f][e]=best;",
  "  }",
  "  return 'Min worst-case trials ('+eggs+' eggs, '+floors+' floors): '+dp[floors][eggs];",
  "}",
  "function compute(){return egg(EGGS,FLOORS);}",
 ])

add_run('algo-unique-paths-grid', 'Unique Paths with Obstacles', 'Grid DP — count routes from top-left to bottom-right.', '🛤️',
 'Advanced', ['algorithm', 'dp', 'grid'],
 '4x4 grid with two blocked cells (marked X) — number of right/down paths.',
 [
  "var GRID=[[0,0,0,0],[0,1,0,0],[0,0,0,1],[1,0,0,0]];",
  "function paths(g){",
  "  var rows=g.length,cols=g[0].length,dp=Array.from({length:rows},function(){return new Array(cols).fill(0);});",
  "  for(var i=0;i<rows;i++)for(var j=0;j<cols;j++){",
  "    if(g[i][j]===1){dp[i][j]=0;continue;}",
  "    if(i===0&&j===0)dp[i][j]=1;",
  "    else dp[i][j]=(i>0?dp[i-1][j]:0)+(j>0?dp[i][j-1]:0);",
  "  }",
  "  var lines=['DP table (X = blocked):'];",
  "  for(var i=0;i<rows;i++){var row=[];for(var j=0;j<cols;j++)row.push(g[i][j]===1?'X':dp[i][j]);lines.push('  '+row.join(' '));}",
  "  lines.push('Paths: '+dp[rows-1][cols-1]);",
  "  return lines.join('\\n');",
  "}",
  "function compute(){return paths(GRID);}",
 ])

out = 'window.CODEKHAZANA_SNIPPETS = ' + json.dumps(items, ensure_ascii=False, indent=1) + ';\n'
with open(P, 'w', encoding='utf-8') as f:
    f.write(out)
ids = [s['id'] for s in items]
assert len(ids) == len(set(ids)), 'duplicate ids'
from collections import Counter
print('total:', len(items), Counter(s['difficulty'] for s in items))
