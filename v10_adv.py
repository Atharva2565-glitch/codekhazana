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
             '<div class="stage"><div class="vizcard">'
             '<div id="out" style="margin-top:14px;font-weight:700;color:#334155;min-height:20px"></div>'
             '<button id="runBtn">Run</button>'
             '</div></div></main>')

JS_HEAD = ("var out=document.getElementById('out');"
           "var runBtn=document.getElementById('runBtn');"
           "function show(t){out.textContent=t;}\n")

# Each spec: (sid, title, sub, icon, difficulty, tags, howto, js_lines or None)
SPECS = [
 ('adv-quickselect', 'Quickselect (k-th smallest)', 'Hoare partition — find the k-th smallest in expected O(n).', '🎯',
  'Advanced', ['algorithm', 'quickselect', 'partition'],
  'Array [7,10,4,3,8,2,9,1,5,6] — the 5th smallest is shown.',
  [
   "var ARR=[7,10,4,3,8,2,9,1,5,6];",
   "function quickselect(a,k){",
   "  var arr=a.slice();",
   "  function rec(l,r){",
   "    if(l>=r)return arr[l];",
   "    var p=arr[l+Math.floor((r-l)/2)],i=l,j=r;",
   "    while(i<=j){",
   "      while(arr[i]<p)i++;",
   "      while(arr[j]>p)j--;",
   "      if(i<=j){var t=arr[i];arr[i]=arr[j];arr[j]=t;i++;j--;}",
   "    }",
   "    if(k<=j)return rec(l,j);",
   "    return rec(j+1,r);",
   "  }",
   "  return rec(0,arr.length-1);",
   "}",
   "function compute(){return '5th smallest of ['+ARR.join(', ')+'] = '+quickselect(ARR,4);}",
  ]),
 ('adv-edit-distance', 'Levenshtein Edit Distance', 'The classic edit-distance DP — full matrix, min cost.', '✏️',
  'Advanced', ['algorithm', 'edit-distance', 'dp'],
  '"kitten" → "sitting" costs 3 edits. The full DP matrix is shown.',
  [
   "var A='kitten',B='sitting';",
   "function lev(a,b){",
   "  var m=a.length,n=b.length,d=Array.from({length:m+1},function(){return new Array(n+1).fill(0);});",
   "  for(var i=0;i<=m;i++)d[i][0]=i;for(var j=0;j<=n;j++)d[0][j]=j;",
   "  for(var i=1;i<=m;i++){for(var j=1;j<=n;j++){d[i][j]=Math.min(d[i-1][j]+1,d[i][j-1]+1,d[i-1][j-1]+(a[i-1]===b[j-1]?0:1));}}",
   "  var lines=['Levenshtein distance between \"'+a+'\" and \"'+B+'\": '+(d[m][n])];",
   "  lines.push('DP matrix (rows=chars of A, cols=chars of B):');",
   "  for(var i=0;i<=m;i++){var row=[];for(var j=0;j<=n;j++)row.push(d[i][j]);lines.push('  '+row.join(' '));}",
   "  return lines.join('\\n');",
   "}",
   "function compute(){return lev(A,B);}",
  ]),
 ('adv-matrix-chain', 'Matrix Chain Multiplication', 'DP over parenthesisations — optimal cost and splits.', '📊',
  'Hard', ['algorithm', 'dp', 'matrix'],
  'dims [4,5,6,3] — the cheapest parenthesisation is listed.',
  [
   "var D=[4,5,6,3];",
   "function mc(d){",
   "  var n=d.length-1,m=Array.from({length:n+1},function(){return new Array(n+1).fill(0);}),p=Array.from({length:n+1},function(){return new Array(n+1).fill(0);});",
   "  for(var i=0;i<=n;i++)m[i][i]=1;",
   "  for(var len=2;len<=n;len++){for(var i=0;i<=n-len;i++){var j=i+len-1;var best=Infinity;var bk=-1;for(var k=i;k<j;k++){var v=d[i]*d[k+1]*d[j+1]*m[k][j];if(v<best){best=v;bk=k;}}m[i][j]=best;p[i][j]=bk;}}",
   "  var lines=['Matrix chain products (dims '+d.join(', ')+'):'];",
   "  for(var len=2;len<=n;len++){for(var i=0;i<=n-len;i++){var j=i+len-1;lines.push('  m('+i+'..'+j+') = '+m[i][j]+' (split at '+p[i][j]+')');}}",
   "  return lines.join('\\n');",
   "}",
   "function compute(){return mc(D);}",
  ]),
 ('hard-convex-hull', 'Convex Hull (Andrew monotone chain)', 'Sort + cross-product pruning — hull vertices and area.', '⬡',
  'Hard', ['algorithm', 'geometry', 'hull'],
  'Points incl. interior points — hull vertices and shoelace area are shown.',
  [
   "var PTS=[[0,0],[4,0],[4,3],[0,3],[2,1],[1,2]];",
   "function cross(o,a,b){return (a[0]-o[0])*(b[1]-o[1])-(a[1]-o[1])*(b[0]-o[0]);}",
   "function hull(pts){",
   "  var P=pts.slice().sort(function(a,b){return a[0]-b[0]||a[1]-b[1];}),H=[];",
   "  function half(Q){var h=[];for(var i=0;i<Q.length;i++){while(h.length>=2&&cross(h[h.length-2],h[h.length-1],Q[i])<=0)h.pop();h.push(Q[i]);}return h;}",
   "  var lower=half(P),upper=half(P.slice().reverse());",
   "  return lower.slice(0,-1).concat(upper.slice(0,-1));",
   "}",
   "function compute(){",
   "  var H=hull(PTS),area=0;",
   "  for(var i=0;i<H.length;i++){var a=H[i],b=H[(i+1)%H.length];area+=a[0]*b[1]-b[0]*a[1];}",
   "  area=Math.abs(area)/2;",
   "  var s='Convex hull vertices: '+(H.map(function(p){return p[0]+','+p[1];}).join(' '));",
   "  s+='\\nArea: '+area;",
   "  return s;",
   "}",
  ]),
 ('adv-container-queries', 'Container Queries Playground', 'Style components inside a size context — no media queries.', '📦',
  'Advanced', ['css', 'container-queries'],
  'Resizing the preview changes which blocks apply.',
  None),
]

for (sid, title, sub, icon, difficulty, tags, howto, js_lines) in SPECS:
    if sid in seen:
        print('skip duplicate', sid); continue
    seen.add(sid)
    if js_lines is None:
        body = ('<main><h1>{title}</h1><p class="sub2">{sub}</p><div class="stage">'
                '<div class="vizcard"><div class="vq-demo">'
                '<div class="vq-box"><span class="vq-tag">card-a</span><b>Card A</b><p>container queries: 320px and up</p></div>'
                '<div class="vq-box vq-hide"><span class="vq-tag">card-b</span><b>Card B</b><p>container queries: 480px and up</p></div>'
                '<div class="vq-box vq-hide"><span class="vq-tag">card-c</span><b>Card C</b><p>container queries: 640px and up</p></div>'
                '</div></div></main>').format(title=title, sub=sub)
        files = [{'name': 'index.html', 'lang': 'html', 'code': body},
                 {'name': 'style.css', 'lang': 'css', 'code': CSS + "\n.vq-demo{display:grid;gap:12px;max-width:640px}.vq-box{border:1.5px solid #cbd5e1;border-radius:14px;padding:14px;background:#fff}.vq-box b{margin:0 0 4px}.vq-box p{margin:0;opacity:.72;font-size:.85rem}.vq-hide{display:none}@media (min-width:480px){.vq-box.vq-hide:nth-child(2){display:block}}@media (min-width:640px){.vq-box.vq-hide:nth-child(3){display:block}}"}]
        html = ('<!DOCTYPE html><html lang="en"><head><meta charset="UTF-8">'
                '<meta name="viewport" content="width=device-width, initial-scale=1.0">'
                '<style>' + CSS + '\n.vq-demo{display:grid;gap:12px;max-width:640px}.vq-box{border:1.5px solid #cbd5e1;border-radius:14px;padding:14px;background:#fff}.vq-box b{margin:0 0 4px}.vq-box p{margin:0;opacity:.72;font-size:.85rem}.vq-hide{display:none}@media (min-width:480px){.vq-box.vq-hide:nth-child(2){display:block}}@media (min-width:640px){.vq-box.vq-hide:nth-child(3){display:block}}' + '</style></head><body>' + body + '</body></html>')
    else:
        body = BODY_TMPL.format(title=title, sub=sub)
        js_full = JS_HEAD + '\n'.join(js_lines) + '\nrunBtn.onclick=function(){show(compute());};\n'
        files = [{'name': 'index.html', 'lang': 'html', 'code': body},
                 {'name': 'style.css', 'lang': 'css', 'code': CSS},
                 {'name': 'script.js', 'lang': 'js', 'code': js_full}]
        html = ('<!DOCTYPE html><html lang="en"><head><meta charset="UTF-8">'
                '<meta name="viewport" content="width=device-width, initial-scale=1.0">'
                '<style>' + CSS + '</style></head><body>' + body +
                '<script>' + js_full + '</script></body></html>')
    cat = 'UI Components' if sid == 'adv-container-queries' else 'Developer Tools'
    data = {'id': sid, 'files': files, 'preview': html, 'howto': howto}
    with open(REPO + '/data/' + sid + '.json', 'w', encoding='utf-8') as f:
        f.write(json.dumps(data, ensure_ascii=False))
    items.append({'id': sid, 'title': title, 'category': cat, 'desc': howto,
                  'icon': icon, 'difficulty': difficulty, 'tags': tags, 'stacks': ['html'],
                  'previewHeight': 520, 'hasPreview': True, 'featured': False})

out = 'window.CODEKHAZANA_SNIPPETS = ' + json.dumps(items, ensure_ascii=False, indent=1) + ';\n'
with open(P, 'w', encoding='utf-8') as f:
    f.write(out)
ids = [s['id'] for s in items]
assert len(ids) == len(set(ids)), 'duplicate ids'
print('total:', len(items))
