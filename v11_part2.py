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

# ---------- strings ----------
add_run('hard-kmp-search', 'KMP String Search', 'Prefix function π — never rewind the text pointer.', '🔍',
 'Hard', ['algorithm', 'strings', 'kmp'],
 'Text "ababcabcababa", pattern "ababa" — π table and match position.',
 [
  "var TEXT='ababcabcababa',PAT='ababa';",
  "function kmp(text,pat){",
  "  var pi=new Array(pat.length).fill(0);",
  "  for(var i=1,j=0;i<pat.length;i++){while(j>0&&pat[i]!==pat[j])j=pi[j-1];if(pat[i]===pat[j])j++;pi[i]=j;}",
  "  var matches=[];",
  "  for(var i=0,j=0;i<text.length;i++){",
  "    while(j>0&&text[i]!==pat[j])j=pi[j-1];",
  "    if(text[i]===pat[j])j++;",
  "    if(j===pat.length){matches.push(i-j+1);j=pi[j-1];}",
  "  }",
  "  return 'pi table: ['+pi.join(', ')+']\\nMatches at index: '+(matches.join(', ')||'none');",
  "}",
  "function compute(){return kmp(TEXT,PAT);}",
 ])

add_run('hard-rabin-karp', 'Rabin–Karp (rolling hash)', 'Hash the window, roll in O(1), verify real matches.', '🪟',
 'Hard', ['algorithm', 'strings', 'rolling-hash'],
 'Text "hello world hello", pattern "hello" — rolling base-31 hash finds both hits.',
 [
  "var TEXT='hello world hello',PAT='hello',BASE=31,MOD=1000000007;",
  "function rk(text,pat){",
  "  var m=pat.length,n=text.length,h=0,ph=0,pw=1;",
  "  function val(c){return c.charCodeAt(0)-96;}",
  "  for(var i=0;i<m;i++){ph=(ph*BASE+val(pat[i]))%MOD;h=(h*BASE+val(text[i]))%MOD;if(i>0)pw=pw*BASE%MOD;}",
  "  var matches=[];",
  "  for(var i=0;i<=n-m;i++){",
  "    if(h===ph&&text.slice(i,i+m)===pat)matches.push(i);",
  "    if(i<n-m){h=((h-val(text[i])*pw)%MOD+MOD)%MOD;h=(h*BASE+val(text[i+m]))%MOD;}",
  "  }",
  "  return 'Pattern hash: '+ph+'\\nVerified matches at index: '+matches.join(', ');",
  "}",
  "function compute(){return rk(TEXT,PAT);}",
 ])

add_run('hard-z-algorithm', 'Z-Algorithm', 'Z-boxes give LCP of every suffix with the whole string.', '⚡',
 'Hard', ['algorithm', 'strings', 'z-algorithm'],
 '"aabcaabxaaaz" — Z array printed (Z[i] = longest prefix match starting at i).',
 [
  "var S='aabcaabxaaaz';",
  "function z(s){",
  "  var n=s.length,Z=new Array(n).fill(0),l=0,r=0;",
  "  for(var i=1;i<n;i++){",
  "    if(i<r)Z[i]=Math.min(r-i+1,Z[i-l]);",
  "    while(i+Z[i]<n&&s[Z[i]]===s[i+Z[i]])Z[i]++;",
  "    if(i+Z[i]-1>r){l=i;r=i+Z[i]-1;}",
  "  }",
  "  return 'String: '+s+'\\nZ array: ['+Z.join(', ')+']';",
  "}",
  "function compute(){return z(S);}",
 ])

add_run('algo-horspool', 'Boyer–Moore–Horspool', 'Bad-character shift table — skip ahead on mismatches.', '🐎',
 'Advanced', ['algorithm', 'strings', 'boyer-moore'],
 'Text "HERE IS A SIMPLE EXAMPLE", pattern "EXAMPLE" — shift table and hit index.',
 [
  "var TEXT='HERE IS A SIMPLE EXAMPLE',PAT='EXAMPLE';",
  "function horspool(text,pat){",
  "  var m=pat.length,shift={},n=text.length;",
  "  for(var i=0;i<m-1;i++)shift[pat[i]]=m-1-i;",
  "  var i=m-1,steps=[];",
  "  while(i<n){",
  "    var j=0;while(j<m&&text[i-j]===pat[m-1-j])j++;",
  "    if(j===m)return 'Shift table: '+JSON.stringify(shift)+'\\nMatch at index: '+(i-m+1);",
  "    i+=(shift[text[i]]===undefined?m:shift[text[i]]);",
  "    steps.push(i);",
  "    if(steps.length>50)break;",
  "  }",
  "  return 'Not found';",
  "}",
  "function compute(){return horspool(TEXT,PAT);}",
 ])

add_run('algo-majority-vote', 'Majority Vote (Boyer–Moore)', 'Cancel pairs — the candidate must appear > n/2 times.', '🗳️',
 'Advanced', ['algorithm', 'array', 'majority-vote'],
 '[2,2,1,1,1,2,2] — candidate found by counter voting, then verified by counting.',
 [
  "var ARR=[2,2,1,1,1,2,2];",
  "function majority(a){",
  "  var cand=null,count=0;",
  "  a.forEach(function(x){if(count===0){cand=x;count=1;}else if(x===cand)count++;else count--;});",
  "  var real=a.filter(function(x){return x===cand;}).length;",
  "  return 'Candidate: '+cand+' (appears '+real+' of '+a.length+')\\n'+(real>a.length/2?'Majority: YES':'Majority: NO');",
  "}",
  "function compute(){return majority(ARR);}",
 ])

add_run('algo-next-permutation', 'Next Permutation', 'Find the pivot, swap with successor, reverse the tail.', '🔁',
 'Advanced', ['algorithm', 'array', 'permutation'],
 '[1,2,3,6,5,4] → next lexicographic permutation shown step by step.',
 [
  "var ARR=[1,2,3,6,5,4];",
  "function nextPerm(a){",
  "  var x=a.slice(),n=x.length,i=n-2;",
  "  while(i>=0&&x[i]>=x[i+1])i--;",
  "  if(i<0){x.reverse();return '['+x.join(', ')+'] (wrapped to first)';}",
  "  var pivot=i,j=n-1;while(x[j]<=x[pivot])j--;",
  "  var t=x[pivot];x[pivot]=x[j];x[j]=t;",
  "  var l=pivot+1,r=n-1;while(l<r){var t2=x[l];x[l]=x[r];x[r]=t2;l++;r--;}",
  "  return 'Pivot at index '+pivot+', swapped with index '+j+'\\nNext permutation: ['+x.join(', ')+']';",
  "}",
  "function compute(){return nextPerm(ARR);}",
 ])

add_run('algo-merge-intervals', 'Merge Intervals', 'Sort by start — extend the overlap, emit disjoint runs.', '📏',
 'Advanced', ['algorithm', 'intervals'],
 '[[1,3],[2,6],[8,10],[15,18],[9,12]] — merged result.',
 [
  "var IV=[[1,3],[2,6],[8,10],[15,18],[9,12]];",
  "function merge(iv){",
  "  var s=iv.slice().sort(function(a,b){return a[0]-b[0];}),out=[];",
  "  s.forEach(function(cur){",
  "    var last=out[out.length-1];",
  "    if(last&&cur[0]<=last[1])last[1]=Math.max(last[1],cur[1]);",
  "    else out.push(cur.slice());",
  "  });",
  "  return 'Merged: '+out.map(function(x){return '['+x.join(', ')+']';}).join(' ');",
  "}",
  "function compute(){return merge(IV);}",
 ])

add_run('algo-kadane-subarray', 'Maximum Subarray (Kadane)', 'Running best ending here — plus the actual subarray.', '📊',
 'Advanced', ['algorithm', 'array', 'kadane'],
 '[-2,1,-3,4,-1,2,1,-5,4] — max sum and the winning window.',
 [
  "var ARR=[-2,1,-3,4,-1,2,1,-5,4];",
  "function compute(){",
  "  var a=ARR,best=a[0],lo=0,hi=0,cur=a[0],left=0;",
  "  for(var i=1;i<a.length;i++){if(cur<0){cur=a[i];left=i;}else cur+=a[i];if(cur>best){best=cur;lo=left;hi=i;}}",
  "  return 'Max sum: '+best+'\\nSubarray: ['+a.slice(lo,hi+1).join(', ')+'] (indices '+lo+'..'+hi+')';",
  "}",
 ])

# ---------- structures ----------
add_run('algo-union-find', 'Union–Find (DSU)', 'Path compression + union by rank — prove the sets.', '🔗',
 'Advanced', ['algorithm', 'union-find', 'dsu'],
 'Unions: 1-2, 2-3, 4-5, 3-4. Finds show flattened parents after compression.',
 [
  "function makeDSU(n){var p=[],r=[];for(var i=0;i<n;i++){p[i]=i;r[i]=0;}",
  "  function find(x){while(p[x]!==x){p[x]=p[p[x]];x=p[x];}return x;}",
  "  return {find:find,parent:p,union:function(a,b){var ra=find(a),rb=find(b);if(ra===rb)return false;if(r[ra]<r[rb]){var t=ra;ra=rb;rb=t;}p[rb]=ra;if(r[ra]===r[rb])r[ra]++;return true;}};}",
  "function compute(){",
  "  var d=makeDSU(6),log=[];",
  "  [[1,2],[2,3],[4,5],[3,4]].forEach(function(e){log.push('union('+e[0]+','+e[1]+') = '+d.union(e[0],e[1]));});",
  "  log.push('find(1) = '+d.find(1)+' · find(5) = '+d.find(5));",
  "  log.push('same set (1,5)? '+(d.find(1)===d.find(5)));",
  "  log.push('parents: '+d.parent.join(', '));",
  "  return log.join('\\n');",
  "}",
 ])

add_run('hard-segment-tree', 'Segment Tree', 'Build once, query/update ranges in O(log n).', '🌲',
 'Hard', ['algorithm', 'segment-tree'],
 'Array [1,3,5,7,9,11] — sum queries and a point update are shown.',
 [
  "var ARR=[1,3,5,7,9,11];",
  "function compute(){",
  "  var n=ARR.length,tree=new Array(4*n).fill(0);",
  "  function build(i,l,r){if(l===r){tree[i]=ARR[l];return;}var m=(l+r)>>1;build(i*2,l,m);build(i*2+1,m+1,r);tree[i]=tree[i*2]+tree[i*2+1];}",
  "  function query(i,l,r,ql,qr){if(ql>r||qr<l)return 0;if(ql<=l&&r<=qr)return tree[i];var m=(l+r)>>1;return query(i*2,l,m,ql,qr)+query(i*2+1,m+1,r,ql,qr);}",
  "  function update(i,l,r,pos,val){if(l===r){tree[i]=val;return;}var m=(l+r)>>1;if(pos<=m)update(i*2,l,m,pos,val);else update(i*2+1,m+1,r,pos,val);tree[i]=tree[i*2]+tree[i*2+1];}",
  "  build(1,0,n-1);",
  "  var lines=['Build: total sum = '+tree[1]];",
  "  lines.push('sum(1..3) = '+query(1,0,n-1,1,3));",
  "  update(1,0,n-1,2,50);",
  "  lines.push('After arr[2]=50: total = '+tree[1]+', sum(0..2) = '+query(1,0,n-1,0,2));",
  "  return lines.join('\\n');",
  "}",
 ])

add_run('hard-fenwick-tree', 'Fenwick Tree (BIT)', 'Binary indexed tree — prefix sums with lowbit walks.', '🪜',
 'Hard', ['algorithm', 'fenwick', 'bit'],
 'Array [3,2,1,4,2,5] — prefix sums, range sum, point update.',
 [
  "var ARR=[3,2,1,4,2,5];",
  "function compute(){",
  "  var n=ARR.length,bit=new Array(n+1).fill(0);",
  "  function add(i,delta){for(i++;i<=n;i+=i&-i)bit[i]+=delta;}",
  "  function sum(i){var s=0;for(i++;i>0;i-=i&-i)s+=bit[i];return s;}",
  "  ARR.forEach(function(v,i){add(i,v);});",
  "  var lines=['prefix(2) = '+sum(2),'prefix(5) = '+sum(5),'range(1..4) = '+(sum(4)-sum(0))];",
  "  add(2,10);",
  "  lines.push('After arr[2]+=10: prefix(5) = '+sum(5));",
  "  return lines.join('\\n');",
  "}",
 ])

add_run('hard-sparse-table', 'Sparse Table RMQ', 'Static RMQ in O(1) — overlapping interval trick.', '🧱',
 'Hard', ['algorithm', 'sparse-table', 'rmq'],
 'Array [7,2,5,9,1,6,3] — range-min queries answered in O(1).',
 [
  "var ARR=[7,2,5,9,1,6,3];",
  "function compute(){",
  "  var n=ARR.length,K=Math.floor(Math.log2(n))+1,lg=new Array(n+1).fill(0);",
  "  for(var i=2;i<=n;i++)lg[i]=lg[i>>1]+1;",
  "  var st=[ARR.slice()];",
  "  for(var k=1;k<K;k++){var prev=st[k-1],cur=[];for(var i=0;i+(1<<k)<=n;i++)cur[i]=Math.min(prev[i],prev[i+(1<<(k-1))]);st[k]=cur;}",
  "  function rmq(l,r){var k=lg[r-l+1];return Math.min(st[k][l],st[k][r-(1<<k)+1]);}",
  "  return 'min(0..6) = '+rmq(0,6)+'\\nmin(2..5) = '+rmq(2,5)+'\\nmin(1..3) = '+rmq(1,3);",
  "}",
 ])

add_run('hard-lca-binary-lifting', 'LCA Binary Lifting', '2^k ancestors — climb both nodes, then jump together.', '⬆️',
 'Hard', ['algorithm', 'lca', 'binary-lifting', 'tree'],
 'Tree 1-{2,3}, 2-{4,5}, 3-{6,7} — LCA(4,5), LCA(4,6), LCA(6,7) answered.',
 [
  "var CHILD={1:[2,3],2:[4,5],3:[6,7],4:[],5:[],6:[],7:[]};",
  "function compute(){",
  "  var LOG=3,up=[[0,0,0,0,0,0,0,0]],depth=new Array(8).fill(0);",
  "  (function dfs(u){CHILD[u].forEach(function(v){depth[v]=depth[u]+1;up[0][v]=u;dfs(v);});})(1);",
  "  for(var k=1;k<=LOG;k++){up[k]=new Array(8).fill(0);for(var v=1;v<=7;v++)up[k][v]=up[k-1][up[k-1][v]];}",
  "  function lift(u,d){for(var k=0;k<=LOG;k++)if(d>>k&1)u=up[k][u];return u;}",
  "  function lca(a,b){if(depth[a]<depth[b]){var t=a;a=b;b=t;}a=lift(a,depth[a]-depth[b]);if(a===b)return a;for(var k=LOG;k>=0;k--)if(up[k][a]!==up[k][b]){a=up[k][a];b=up[k][b];}return up[0][a];}",
  "  return 'LCA(4,5) = '+lca(4,5)+'\\nLCA(4,6) = '+lca(4,6)+'\\nLCA(6,7) = '+lca(6,7);",
  "}",
 ])

add_run('hard-huffman-coding', 'Huffman Coding', 'Greedy merge of rarest symbols — optimal prefix codes.', '🗜️',
 'Hard', ['algorithm', 'huffman', 'compression'],
 '"mississippi" — code table, encoded bits and space saved.',
 [
  "function compute(){",
  "  var s='mississippi',freq={};",
  "  s.split('').forEach(function(c){freq[c]=(freq[c]||0)+1;});",
  "  var pq=Object.keys(freq).map(function(c){return {ch:c,f:freq[c],kids:null};});",
  "  while(pq.length>1){pq.sort(function(a,b){return a.f-b.f;});var a=pq.shift(),b=pq.shift();pq.push({ch:'',f:a.f+b.f,kids:[a,b]});}",
  "  var codes={};",
  "  (function walk(node,prefix){if(!node.kids){codes[node.ch]=prefix;return;}walk(node.kids[0],prefix+'0');walk(node.kids[1],prefix+'1');})(pq[0],'');",
  "  var enc=s.split('').map(function(c){return codes[c];}).join('');",
  "  var lines=['Code table:'];",
  "  Object.keys(codes).sort().forEach(function(c){lines.push('  '+c+' -> '+codes[c]+'  (x'+freq[c]+')');});",
  "  lines.push('Encoded ('+enc.length+' bits): '+enc);",
  "  lines.push('Original: '+(s.length*8)+' bits — saved '+(s.length*8-enc.length)+' bits');",
  "  return lines.join('\\n');",
  "}",
 ], featured=True)

add_run('algo-heap-kth-largest', 'K-th Largest (custom min-heap)', 'Hand-rolled heap — push all, keep the heap at size k.', '⛏️',
 'Advanced', ['algorithm', 'heap', 'kth-largest'],
 '[3,2,1,5,6,4] with k=2 — min-heap of size 2 ends with the answer on top.',
 [
  "var ARR=[3,2,1,5,6,4],K=2;",
  "function compute(){",
  "  var heap=[];",
  "  function push(x){heap.push(x);var i=heap.length-1;while(i>0){var p=(i-1)>>1;if(heap[p]<=heap[i])break;var t=heap[p];heap[p]=heap[i];heap[i]=t;i=p;}}",
  "  function pop(){var top=heap[0],last=heap.pop();if(heap.length){heap[0]=last;var i=0;while(true){var l=i*2+1,r=l+1,s=i;if(l<heap.length&&heap[l]<heap[s])s=l;if(r<heap.length&&heap[r]<heap[s])s=r;if(s===i)break;var t=heap[s];heap[s]=heap[i];heap[i]=t;i=s;}}return top;}",
  "  ARR.forEach(function(x){push(x);if(heap.length>K)pop();});",
  "  return 'k-th largest (k='+K+'): '+heap[0]+'\\nHeap kept: ['+heap.join(', ')+']';",
  "}",
 ])

add_run('algo-heapsort-trace', 'Heap Sort Trace', 'Build max-heap, extract max one swap at a time.', '📚',
 'Advanced', ['algorithm', 'heap', 'heapsort', 'sorting'],
 '[4,10,3,5,1] — heapify then sorted order with the final array.',
 [
  "var ARR=[4,10,3,5,1];",
  "function compute(){",
  "  var a=ARR.slice(),n=a.length,lines=['Heapify [4, 10, 3, 5, 1] -> max-heap'];",
  "  function down(i,size){while(true){var l=i*2+1,r=l+1,m=i;if(l<size&&a[l]>a[m])m=l;if(r<size&&a[r]>a[m])m=r;if(m===i)break;var t=a[i];a[i]=a[m];a[m]=t;i=m;}}",
  "  for(var i=(n>>1)-1;i>=0;i--)down(i,n);",
  "  lines.push('Heap: ['+a.join(', ')+']');",
  "  for(var end=n-1;end>0;end--){var t=a[0];a[0]=a[end];a[end]=t;down(0,end);}",
  "  lines.push('Sorted: ['+a.join(', ')+']');",
  "  return lines.join('\\n');",
  "}",
 ])

add_run('algo-morris-traversal', 'Morris Inorder Traversal', 'Thread successors — inorder with O(1) extra space.', '🧵',
 'Advanced', ['algorithm', 'tree', 'morris'],
 'Tree 4-{2,6}, 2-{1,3}, 6-{5,7} — Morris inorder without recursion or stack.',
 [
  "function node(v){return {v:v,left:null,right:null};}",
  "function compute(){",
  "  var r=node(4);r.left=node(2);r.right=node(6);r.left.left=node(1);r.left.right=node(3);r.right.left=node(5);r.right.right=node(7);",
  "  var out=[],cur=r;",
  "  while(cur){",
  "    if(!cur.left){out.push(cur.v);cur=cur.right;}",
  "    else{var pred=cur.left;while(pred.right&&pred.right!==cur)pred=pred.right;",
  "      if(!pred.right){pred.right=cur;cur=cur.left;}",
  "      else{pred.right=null;out.push(cur.v);cur=cur.right;}}",
  "  }",
  "  return 'Morris inorder: '+out.join(' -> ');",
  "}",
 ])

add_run('algo-bst-operations', 'BST Insert / Search / Delete', 'Classic binary search tree — insert, find, delete, print levels.',
 '🌳', 'Advanced', ['algorithm', 'bst', 'tree'],
 'Insert [5,3,8,1,4,7,9,2,6], search 7, delete 3 — level-order result.',
 [
  "function N(v){return {v:v,l:null,r:null};}",
  "function insert(root,v){if(!root)return N(v);if(v<root.v)root.l=insert(root.l,v);else root.r=insert(root.r,v);return root;}",
  "function del(root,v){if(!root)return null;if(v<root.v)root.l=del(root.l,v);else if(v>root.v)root.r=del(root.r,v);else{if(!root.l)return root.r;if(!root.r)return root.l;var s=root.r;while(s.l)s=s.l;root.v=s.v;root.r=del(root.r,s.v);}return root;}",
  "function levels(root){if(!root)return '(empty)';var out=[],q=[root];while(q.length){var sz=q.length,row=[];for(var i=0;i<sz;i++){var n=q.shift();row.push(n?n.v:'-');if(n){q.push(n.l);q.push(n.r);}}while(row.length&&row[row.length-1]==='-')row.pop();out.push(row.join(' '));if(!q.some(Boolean))break;}return out.join('\\n  ');}",
  "function compute(){",
  "  var root=null;[5,3,8,1,4,7,9,2,6].forEach(function(v){root=insert(root,v);});",
  "  root=del(root,3);",
  "  return 'After insert + delete(3), level order:\\n  '+levels(root);",
  "}",
 ])

add_run('hard-avl-insert', 'AVL Tree Insert', 'Self-balancing BST — rotations keep height difference ≤ 1.', '⚖️',
 'Hard', ['algorithm', 'avl', 'tree', 'balancing'],
 'Insert [10,20,30,40,50,25] — each rotation logged, final level order shown.',
 [
  "function N(v){return {v:v,l:null,r:null,h:1};}",
  "function h(n){return n?n.h:0;}",
  "function bal(n){return n?h(n.l)-h(n.r):0;}",
  "function upd(n){n.h=1+Math.max(h(n.l),h(n.r));return n;}",
  "function rotR(y){var x=y.l,t=x.r;x.r=y;y.l=t;upd(y);upd(x);return x;}",
  "function rotL(x){var y=x.r,t=y.l;y.l=x;x.r=t;upd(x);upd(y);return y;}",
  "var LOG=[];",
  "function ins(n,v){if(!n)return N(v);if(v<n.v)n.l=ins(n.l,v);else if(v>n.v)n.r=ins(n.r,v);else return n;upd(n);var b=bal(n);",
  "  if(b>1&&v<n.l.v){LOG.push('RR at '+n.v);return rotR(n);}",
  "  if(b<-1&&v>n.r.v){LOG.push('LL at '+n.v);return rotL(n);}",
  "  if(b>1&&v>n.l.v){LOG.push('LR at '+n.v);n.l=rotL(n.l);return rotR(n);}",
  "  if(b<-1&&v<n.r.v){LOG.push('RL at '+n.v);n.r=rotR(n.r);return rotL(n);}",
  "  return n;}",
  "function levels(root){var out=[],q=[root];while(q.length){var sz=q.length,row=[];for(var i=0;i<sz;i++){var n=q.shift();row.push(n?n.v:'-');if(n){q.push(n.l);q.push(n.r);}}while(row.length&&row[row.length-1]==='-')row.pop();out.push(row.join(' '));if(!q.some(Boolean))break;}return out.join('\\n  ');}",
  "function compute(){var root=null;[10,20,30,40,50,25].forEach(function(v){root=ins(root,v);});return 'Rotations: '+(LOG.join(', ')||'none')+'\\nLevel order:\\n  '+levels(root);}",
 ])

out = 'window.CODEKHAZANA_SNIPPETS = ' + json.dumps(items, ensure_ascii=False, indent=1) + ';\n'
with open(P, 'w', encoding='utf-8') as f:
    f.write(out)
ids = [s['id'] for s in items]
assert len(ids) == len(set(ids)), 'duplicate ids'
from collections import Counter
print('total:', len(items), Counter(s['difficulty'] for s in items))
