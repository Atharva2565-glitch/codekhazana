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

def add_code(sid, title, sub, icon, difficulty, tags, howto, files, cat='Backend Starters'):
    if sid in seen:
        print('skip duplicate', sid); return
    seen.add(sid)
    data = {'id': sid, 'files': files, 'preview': None, 'howto': howto}
    with open(REPO + '/data/' + sid + '.json', 'w', encoding='utf-8') as f:
        f.write(json.dumps(data, ensure_ascii=False))
    items.append({'id': sid, 'title': title, 'category': cat, 'desc': howto,
                  'icon': icon, 'difficulty': difficulty, 'tags': tags, 'stacks': ['node'],
                  'previewHeight': 520, 'hasPreview': False, 'featured': False})

# ---------- math ----------
add_run('hard-miller-rabin', 'Miller–Rabin Primality', 'Probabilistic becomes certain — deterministic bases with BigInt.', '🧮',
 'Hard', ['algorithm', 'math', 'primality'],
 'Tests Carmichael numbers 561/1105, 2047 and true primes 97, 104729.',
 [
  "function powmod(a,d,n){var r=1n;a%=n;while(d>0n){if(d&1n)r=r*a%n;a=a*a%n;d>>=1n;}return r;}",
  "function isPrime(n){",
  "  n=BigInt(n);if(n<2n)return false;",
  "  var small=[2n,3n,5n,7n,11n,13n,17n,19n,23n,29n,31n,37n];",
  "  for(var i=0;i<small.length;i++){if(n===small[i])return true;if(n%small[i]===0n)return false;}",
  "  var d=n-1n,s=0n;while((d&1n)===0n){d>>=1n;s++;}",
  "  for(var j=0;j<small.length;j++){var a=small[j]%n;if(a===0n)continue;var x=powmod(a,d,n);if(x===1n||x===n-1n)continue;var comp=true;for(var r=1n;r<s;r++){x=x*x%n;if(x===n-1n){comp=false;break;}}if(comp)return false;}",
  "  return true;",
  "}",
  "function compute(){return [561,1105,2047,97,104729,999983].map(function(n){return n+': '+(isPrime(n)?'prime':'composite');}).join('\\n');}",
 ], featured=True)

add_run('algo-sieve-primes', 'Sieve of Eratosthenes', 'Mark multiples — every prime up to 100.', '🪣',
 'Advanced', ['algorithm', 'math', 'sieve'],
 'Primes ≤ 100 listed, π(100) counted.',
 [
  "function compute(){",
  "  var n=100,isP=new Array(n+1).fill(true);isP[0]=isP[1]=false;",
  "  for(var i=2;i*i<=n;i++)if(isP[i])for(var j=i*i;j<=n;j+=i)isP[j]=false;",
  "  var primes=[];for(var i=2;i<=n;i++)if(isP[i])primes.push(i);",
  "  return 'pi(100) = '+primes.length+'\\nPrimes: '+primes.join(', ');",
  "}",
 ])

add_run('hard-segmented-sieve', 'Segmented Sieve', 'Primes in [1000, 1100] without sieving from zero.', '🎛️',
 'Hard', ['algorithm', 'math', 'segmented-sieve'],
 'Only the window is sieved — memory stays tiny for huge offsets.',
 [
  "function compute(){",
  "  var lo=1000,hi=1100,limit=Math.floor(Math.sqrt(hi)),isP=new Array(limit+1).fill(true);isP[0]=isP[1]=false;",
  "  for(var i=2;i*i<=limit;i++)if(isP[i])for(var j=i*i;j<=limit;j+=i)isP[j]=false;",
  "  var seg=new Array(hi-lo+1).fill(true);",
  "  for(var p=2;p<=limit;p++){if(!isP[p])continue;var start=Math.max(p*p,Math.ceil(lo/p)*p);for(var j=start;j<=hi;j+=p)seg[j-lo]=false;}",
  "  var primes=[];for(var k=0;k<seg.length;k++)if(seg[k])primes.push(lo+k);",
  "  return 'Primes in ['+lo+', '+hi+'] ('+primes.length+'):\\n'+primes.join(', ');",
  "}",
 ])

add_run('hard-extended-gcd', 'Extended Euclidean Algorithm', 'Bézout coefficients — and modular inverses for free.', '➗',
 'Hard', ['algorithm', 'math', 'extended-gcd'],
 'egcd(240, 46): gcd plus x,y with 240x + 46y = gcd. Inverse of 3 mod 11.',
 [
  "function egcd(a,b){if(b===0)return [a,1,0];var r=egcd(b,a%b);return [r[0],r[2],r[1]-Math.floor(a/b)*r[2]];}",
  "function compute(){",
  "  var r=egcd(240,46);",
  "  var inv=egcd(3,11);var x=((inv[1]%11)+11)%11;",
  "  return 'egcd(240,46): gcd='+r[0]+', '+r[1]+'*240 + '+r[2]+'*46 = '+(240*r[1]+46*r[2])+'\\nInverse of 3 mod 11: '+x+' (3*'+x+' = '+(3*x)+')';",
  "}",
 ])

add_run('algo-fast-powmod', 'Binary Exponentiation', 'Square-and-multiply — a^b mod m in O(log b) steps.', '🚀',
 'Advanced', ['algorithm', 'math', 'powmod'],
 '7^256 mod 1000 traced step by step.',
 [
  "function compute(){",
  "  var base=7,exp=256,mod=1000,result=1,lines=['Square-and-multiply: '+base+'^'+exp+' mod '+mod];",
  "  var b=base,e=exp;",
  "  while(e>0){",
  "    if(e&1){result=result*b%mod;lines.push('bit set: result = '+result);}",
  "    e>>=1;b=b*b%mod;",
  "    if(e>0)lines.push('square base -> '+b+' (exp remaining '+e+')');",
  "  }",
  "  lines.push('Result: '+result);",
  "  return lines.join('\\n');",
  "}",
 ])

add_run('algo-euler-totient', 'Euler Totient (sieve)', 'φ(n) for all n ≤ 30 in one sieve pass.', 'φ',
 'Advanced', ['algorithm', 'math', 'totient'],
 'φ counts numbers coprime to n — values and the running sum.',
 [
  "function compute(){",
  "  var n=30,phi=[];for(var i=0;i<=n;i++)phi[i]=i;",
  "  for(var i=2;i<=n;i++)if(phi[i]===i)for(var j=i;j<=n;j+=i)phi[j]-=phi[j]/i;",
  "  var sum=0;for(var i=1;i<=n;i++)sum+=phi[i];",
  "  return 'phi(1..30): '+phi.slice(1).join(', ')+'\\nSum = '+sum;",
  "}",
 ])

add_run('hard-graph-coloring', 'Graph Coloring (backtracking)', 'Assign the fewest colours so neighbours differ.', '🖍️',
 'Hard', ['algorithm', 'graph', 'backtracking', 'coloring'],
 '5-node graph coloured with 3 colours — first valid assignment found.',
 [
  "var ADJ={A:['B','C'],B:['A','C','D'],C:['A','B','E'],D:['B','E'],E:['C','D']};",
  "var M=3;",
  "function compute(){",
  "  var nodes=Object.keys(ADJ),color={};",
  "  function ok(u,c){return ADJ[u].every(function(v){return color[v]!==c;});}",
  "  function bt(i){",
  "    if(i===nodes.length)return true;",
  "    var u=nodes[i];",
  "    for(var c=1;c<=M;c++){if(ok(u,c)){color[u]=c;if(bt(i+1))return true;color[u]=0;}}",
  "    return false;",
  "  }",
  "  bt(0);",
  "  var lines=['Colouring with '+M+' colours:'];",
  "  nodes.forEach(function(u){lines.push('  '+u+' -> colour '+color[u]);});",
  "  return lines.join('\\n');",
  "}",
 ])

add_run('hard-word-ladder', 'Word Ladder (BFS)', 'One letter at a time — shortest transformation sequence.', '🪜',
 'Hard', ['algorithm', 'bfs', 'strings'],
 '"hit" → "cog" via [hot, dot, dog, lot, log, cog].',
 [
  "var START='hit',END='cog',DICT=['hot','dot','dog','lot','log','cog'];",
  "function compute(){",
  "  var set={};DICT.forEach(function(w){set[w]=1;});",
  "  var q=[[START]],seen={};seen[START]=1;",
  "  while(q.length){",
  "    var path=q.shift(),last=path[path.length-1];",
  "    if(last===END)return 'Shortest ladder ('+path.length+' steps):\\n'+path.join(' -> ');",
  "    for(var i=0;i<last.length;i++)for(var c=97;c<=122;c++){",
  "      var nb=last.slice(0,i)+String.fromCharCode(c)+last.slice(i+1);",
  "      if(set[nb]&&!seen[nb]){seen[nb]=1;q.push(path.concat(nb));}",
  "    }",
  "  }",
  "  return 'No ladder found';",
  "}",
 ])

add_run('algo-radix-sort', 'Radix Sort (LSD)', 'Counting sort per digit — linear time for fixed-width keys.', '🔢',
 'Advanced', ['algorithm', 'sorting', 'radix-sort'],
 '[170,45,75,90,802,24,2,66] — after each digit pass.',
 [
  "var ARR=[170,45,75,90,802,24,2,66];",
  "function byDigit(a,exp){var cnt=new Array(10).fill(0);a.forEach(function(x){cnt[Math.floor(x/exp)%10]++;});for(var i=1;i<10;i++)cnt[i]+=cnt[i-1];var out=new Array(a.length);for(var i=a.length-1;i>=0;i--){var d=Math.floor(a[i]/exp)%10;out[--cnt[d]]=a[i];}return out;}",
  "function compute(){",
  "  var a=ARR.slice(),max=Math.max.apply(null,a),lines=['Start: ['+a.join(', ')+']'];",
  "  for(var exp=1;Math.floor(max/exp)>0;exp*=10){a=byDigit(a,exp);lines.push('After '+(exp===1?'ones':exp===10?'tens':'hundreds')+': ['+a.join(', ')+']');}",
  "  return lines.join('\\n');",
  "}",
 ])

# ---------- systems ----------
add_run('hard-signals-engine', 'Reactive Signals Engine', 'signal / computed / effect — tiny push-based reactivity.', '📡',
 'Hard', ['signals', 'reactivity', 'frontend'],
 'A computed value + effect log reacting to signal changes.',
 [
  "function signal(v){var subs=[],s={get:function(){return s._v;},set:function(nv){if(nv!==s._v){s._v=nv;subs.slice().forEach(function(f){f(nv);});}},subscribe:function(f){subs.push(f);return function(){var i=subs.indexOf(f);if(i>=0)subs.splice(i,1);};},_v:v};return s;}",
  "function compute(){",
  "  var log=[],count=signal(2);",
  "  var doubled={get:function(){return count.get()*2;}};",
  "  count.subscribe(function(nv){log.push('effect: count='+nv+' doubled='+doubled.get());});",
  "  log.push('effect: count=2 doubled=4 (initial run)');",
  "  count.set(5);count.set(5);count.set(7);",
  "  return log.join('\\n');",
  "}",
 ], cat='Developer Tools')

add_run('hard-virtual-dom-diff', 'Virtual DOM Diff', 'Compare two vnode trees — emit minimal patch ops.', '🌳',
 'Hard', ['vdom', 'diff', 'frontend'],
 'Old vs new tree below — text change, prop change, node added.',
 [
  "function h(tag,props,text,kids){return {tag:tag,props:props||{},text:text||'',kids:kids||[]};}",
  "function diff(a,b,path,ops){",
  "  if(a.tag!==b.tag){ops.push('replace at '+path+': <'+a.tag+'> -> <'+b.tag+'>');return;}",
  "  if(a.text!==b.text)ops.push('text at '+path+': \"'+a.text+'\" -> \"'+b.text+'\"');",
  "  var keys={};Object.keys(a.props).forEach(function(k){keys[k]=1;});Object.keys(b.props).forEach(function(k){keys[k]=1;});",
  "  Object.keys(keys).forEach(function(k){if(a.props[k]!==b.props[k])ops.push('prop '+k+' at '+path+': '+a.props[k]+' -> '+b.props[k]);});",
  "  var len=Math.max(a.kids.length,b.kids.length);",
  "  for(var i=0;i<len;i++){",
  "    if(!a.kids[i])ops.push('add <'+b.kids[i].tag+'> at '+path+'.'+i);",
  "    else if(!b.kids[i])ops.push('remove <'+a.kids[i].tag+'> at '+path+'.'+i);",
  "    else diff(a.kids[i],b.kids[i],path+'.'+i,ops);",
  "  }",
  "}",
  "function compute(){",
  "  var oldT=h('div',{class:'card'},'', [h('h1',{},'Hello'),h('p',{},'Old text')]);",
  "  var newT=h('div',{class:'card active'},'', [h('h1',{},'Hello'),h('p',{},'New text'),h('button',{id:'go'},'Go')]);",
  "  var ops=[];diff(oldT,newT,'root',ops);",
  "  return ops.join('\\n');",
  "}",
 ], cat='Developer Tools')

add_run('hard-promise-pool-sim', 'Promise Pool Simulator', 'Concurrency-limited scheduling on a simulated clock.', '🏊',
 'Hard', ['async', 'concurrency', 'scheduler'],
 '5 tasks, at most 2 running — simulated start/finish timeline.',
 [
  "var TASKS=[{name:'A',dur:30},{name:'B',dur:10},{name:'C',dur:50},{name:'D',dur:20},{name:'E',dur:40}],LIMIT=2;",
  "function compute(){",
  "  var lines=[],time=0,pending=TASKS.slice(),running=[];",
  "  function startNext(){if(pending.length&&running.length<LIMIT){var t=pending.shift();running.push({name:t.name,end:time+t.dur});lines.push('t='+time+' start '+t.name+' (ends t='+(time+t.dur)+')');}}",
  "  startNext();startNext();",
  "  while(running.length){",
  "    running.sort(function(a,b){return a.end-b.end;});",
  "    var done=running.shift();time=done.end;",
  "    lines.push('t='+time+' finish '+done.name);",
  "    startNext();",
  "  }",
  "  lines.push('All done at t='+time+' (limit '+LIMIT+')');",
  "  return lines.join('\\n');",
  "}",
 ], cat='Developer Tools')

add_run('hard-token-bucket', 'Token Bucket Rate Limiter', 'Refills over time — burst now, steady later.', '🪣',
 'Hard', ['rate-limit', 'token-bucket', 'systems'],
 'Capacity 5, refill 1 token/sec — requests at t=0,0,1,2,2,5,9.',
 [
  "var EVENTS=[0,0,1,2,2,5,9],CAP=5,RATE=1;",
  "function compute(){",
  "  var tokens=CAP,last=0,lines=[];",
  "  EVENTS.forEach(function(t,i){",
  "    tokens=Math.min(CAP,tokens+(t-last)*RATE);last=t;",
  "    if(tokens>=1){tokens--;lines.push('t='+t+' req'+(i+1)+': ALLOWED (tokens left '+tokens+')');}",
  "    else lines.push('t='+t+' req'+(i+1)+': DENIED (tokens '+tokens+')');",
  "  });",
  "  return lines.join('\\n');",
  "}",
 ], cat='Developer Tools')

add_run('hard-circuit-breaker', 'Circuit Breaker', 'Closed → open on failures, half-open probe after cooldown.', '🔌',
 'Hard', ['circuit-breaker', 'resilience', 'systems'],
 'Failure threshold 3, cooldown to next minute — watch the states flip.',
 [
  "var CALLS=['F','F','S','F','F','F','S','S','F'];",
  "function compute(){",
  "  var state='closed',fails=0,lines=[],openUntil=-1;",
  "  CALLS.forEach(function(r,i){",
  "    var t=i*10;",
  "    if(state==='open'&&t>=openUntil){state='half-open';lines.push('t='+t+': cooldown over -> HALF-OPEN');}",
  "    if(state==='open'){lines.push('t='+t+': call '+(i+1)+' REJECTED (circuit open)');return;}",
  "    if(r==='F'){fails++;lines.push('t='+t+': call fails ('+fails+'/3)');if(fails>=3){state='open';openUntil=t+30;lines.push('t='+t+': threshold hit -> OPEN until t='+openUntil);fails=0;}}",
  "    else{lines.push('t='+t+': call succeeds');fails=0;if(state==='half-open'){state='closed';lines.push('t='+t+': probe OK -> CLOSED');}}",
  "  });",
  "  lines.push('Final state: '+state);",
  "  return lines.join('\\n');",
  "}",
 ], cat='Developer Tools')

add_run('hard-bloom-filter', 'Bloom Filter', 'Three hashes into 64 bits — maybe yes, definitely no.', '🌸',
 'Hard', ['bloom-filter', 'hashing', 'systems'],
 'Adds apple/banana/cherry, then checks membership (incl. an absent word).',
 [
  "function hashes(s){var h1=0,h2=0,h3=7;for(var i=0;i<s.length;i++){var c=s.charCodeAt(i);h1=(h1+c)%64;h2=(h2*31+c)%64;h3=(h3*131+c)%64;}return [h1,h2,h3];}",
  "function compute(){",
  "  var bits=new Array(64).fill(0);",
  "  function add(s){hashes(s).forEach(function(i){bits[i]=1;});}",
  "  function has(s){return hashes(s).every(function(i){return bits[i]===1;});}",
  "  ['apple','banana','cherry'].forEach(add);",
  "  var lines=['Bits set: '+bits.filter(Boolean).length+' / 64 (fill '+(bits.filter(Boolean).length/64*100).toFixed(1)+'%)'];",
  "  ['apple','cherry','grape','melon'].forEach(function(w){lines.push('  has('+w+') = '+has(w)+(has(w)&&['grape','melon'].indexOf(w)>=0?'  <- false positive?':''));});",
  "  return lines.join('\\n');",
  "}",
 ], cat='Developer Tools')

add_run('hard-lru-cache', 'LRU Cache', 'Map order = recency — evict the least recently used.', '🗄️',
 'Hard', ['lru', 'cache', 'data-structures'],
 'Capacity 3 — puts and gets show hits, misses and evictions.',
 [
  "function compute(){",
  "  var cap=3,cache=new Map(),lines=[];",
  "  function put(k,v){if(cache.has(k))cache.delete(k);else if(cache.size>=cap){var lru=cache.keys().next().value;cache.delete(lru);lines.push('evict '+lru+' (LRU)');}cache.set(k,v);lines.push('put '+k+'='+v+' -> ['+Array.from(cache.keys()).join(', ')+']');}",
  "  function get(k){if(!cache.has(k)){lines.push('get '+k+': MISS');return;}var v=cache.get(k);cache.delete(k);cache.set(k,v);lines.push('get '+k+': HIT '+v+' -> ['+Array.from(cache.keys()).join(', ')+']');}",
  "  put('a',1);put('b',2);put('c',3);get('a');put('d',4);get('b');get('d');",
  "  return lines.join('\\n');",
  "}",
 ], cat='Developer Tools')

add_run('algo-csv-parser', 'CSV Parser (state machine)', 'Quotes, escaped quotes and embedded commas handled.', '📄',
 'Advanced', ['csv', 'parser', 'strings'],
 'Parses a 3-row CSV with a quoted field containing a comma and doubled quotes.',
 [
  "var CSV='name,note,age\\n\"Ada, A.\",\"She said \"\"hi\"\"\",36\\nBob,plain,41';",
  "function parse(text){",
  "  var rows=[],row=[],field='',inq=false;",
  "  for(var i=0;i<text.length;i++){var c=text[i];",
  "    if(inq){if(c==='\"'){if(text[i+1]==='\"'){field+='\"';i++;}else inq=false;}else field+=c;}",
  "    else if(c==='\"')inq=true;",
  "    else if(c===','){row.push(field);field='';}",
  "    else if(c==='\\n'){row.push(field);rows.push(row);row=[];field='';}",
  "    else if(c!=='\\r')field+=c;",
  "  }",
  "  row.push(field);if(field!==''||row.length>1)rows.push(row);",
  "  return rows;",
  "}",
  "function compute(){var r=parse(CSV);return r.map(function(row){return JSON.stringify(row);}).join('\\n');}",
 ], cat='Developer Tools')

add_run('hard-shunting-yard', 'Shunting-Yard Evaluator', 'Infix → postfix with operator precedence, then evaluate.', '🧮',
 'Hard', ['parser', 'shunting-yard', 'expression'],
 '3 + 4 * 2 - 10 / 4 evaluated via RPN.',
 [
  "var EXPR='3 + 4 * 2 - 10 / 4';",
  "function evalRpn(tokens){var st=[];tokens.forEach(function(t){if(/[0-9.]/.test(t[0]))st.push(parseFloat(t));else{var b=st.pop(),a=st.pop();st.push(t==='+'?a+b:t==='-'?a-b:t==='*'?a*b:a/b);}});return st[0];}",
  "function compute(){",
  "  var prec={'+':1,'-':1,'*':2,'/':2},out=[],ops=[];",
  "  EXPR.split(' ').forEach(function(t){",
  "    if(/[0-9]/.test(t))out.push(t);",
  "    else{while(ops.length&&prec[ops[ops.length-1]]>=prec[t])out.push(ops.pop());ops.push(t);}",
  "  });",
  "  while(ops.length)out.push(ops.pop());",
  "  return 'Postfix: '+out.join(' ')+'\\nResult: '+evalRpn(out);",
  "}",
 ], cat='Developer Tools')

add_run('hard-regex-matcher', 'Backtracking Regex Engine', '., *, +, ? and [classes] matched by recursive backtracking.', '🧬',
 'Hard', ['regex', 'parser', 'backtracking'],
 'Full-match tests: a*ab, a.c, [a-z]+, colou?r and more.',
 [
  "function matchHere(p,pi,t,ti){",
  "  if(pi===p.length)return ti===t.length;",
  "  var c=p[pi],nx=pi+1;",
  "  if(c==='[')nx=p.indexOf(']',pi)+1;",
  "  var quant=null;",
  "  if(nx<p.length&&'*+?'.indexOf(p[nx])>=0){quant=p[nx];nx++;}",
  "  function one(ch){",
  "    if(c==='.')return true;",
  "    if(c==='['){var body=p.slice(pi+1,p.indexOf(']',pi));for(var k=0;k<body.length;){if(body[k+1]==='-'&&k+2<body.length){if(ch>=body[k]&&ch<=body[k+2])return true;k+=3;}else{if(ch===body[k])return true;k++;}}return false;}",
  "    return ch===c;",
  "  }",
  "  if(quant==='*'){for(var k=ti;;k++){if(matchHere(p,nx,t,k))return true;if(k>=t.length||!one(t[k]))return false;}}",
  "  else if(quant==='+'){if(ti>=t.length||!one(t[ti]))return false;for(var k2=ti+1;;k2++){if(matchHere(p,nx,t,k2))return true;if(k2>=t.length||!one(t[k2]))return false;}}",
  "  else if(quant==='?'){return matchHere(p,nx,t,ti)||(ti<t.length&&one(t[ti])&&matchHere(p,nx,t,ti+1));}",
  "  else return ti<t.length&&one(t[ti])&&matchHere(p,nx,t,ti+1);",
  "}",
  "function fullMatch(pat,text){var wrapped=pat;return matchHere(wrapped,0,text,0);}",
  "function compute(){",
  "  var tests=[['a*ab','aaab'],['a.c','abc'],['[a-z]+','hello'],['colou?r','color'],['ab*c','ac'],['[0-9]+','123']];",
  "  return tests.map(function(t){return '/'+t[0]+'/ vs \"'+t[1]+'\" -> '+fullMatch(t[0],t[1]);}).join('\\n');",
  "}",
 ], cat='Developer Tools')

add_run('algo-json-diff', 'JSON Deep Diff', 'Walk both trees — report changed, added and removed paths.', '🔀',
 'Advanced', ['json', 'diff', 'objects'],
 'Diffs two config objects and lists every changed path.',
 [
  "var A={name:'app',db:{host:'localhost',port:5432},debug:true,old:1};",
  "var B={name:'app',db:{host:'example.com',port:5432,ssl:true},debug:false};",
  "function diff(a,b,path,out){",
  "  if(typeof a!=='object'||typeof b!=='object'||a===null||b===null){if(a!==b)out.push(path+': '+JSON.stringify(a)+' -> '+JSON.stringify(b));return;}",
  "  Object.keys(a).forEach(function(k){if(!(k in b))out.push(path+'.'+k+': removed ('+JSON.stringify(a[k])+')');else diff(a[k],b[k],path+'.'+k,out);});",
  "  Object.keys(b).forEach(function(k){if(!(k in a))out.push(path+'.'+k+': added ('+JSON.stringify(b[k])+')');});",
  "}",
  "function compute(){var out=[];diff(A,B,'root',out);return out.join('\\n');}",
 ], cat='Developer Tools')

add_run('algo-fsm-turnstile', 'Finite State Machine', 'Turnstile: locked/unlocked with guarded transitions.', '🚦',
 'Advanced', ['fsm', 'state-machine', 'systems'],
 'Events coin,push,push,coin,push,reset run through locked/unlocked states.',
 [
  "var EVENTS=['push','coin','push','push','coin','reset','push'];",
  "function compute(){",
  "  var state='locked',lines=['start: locked (locked)'];",
  "  EVENTS.forEach(function(ev){",
  "    var next=null;",
  "    if(state==='locked'&&ev==='coin')next='unlocked';",
  "    else if(state==='unlocked'&&ev==='push')next='locked';",
  "    else if(ev==='reset')next='locked';",
  "    lines.push(ev+' -> '+(next?state+' => '+next+' (passage)':state+' (ignored)'));",
  "    if(next)state=next;",
  "  });",
  "  lines.push('final: '+state);",
  "  return lines.join('\\n');",
  "}",
 ], cat='Developer Tools')

# ---------- backend code-only ----------
add_code('algo-node-cursor-pagination', 'Cursor Pagination API', 'Stable paging with (createdAt,id) cursors — no skipped rows.', '📄',
 'Advanced', ['node', 'pagination', 'api'],
 'GET /items?limit=3&cursor=... — encode the last row as base64url JSON, query gt(cursor), return nextCursor.',
 [{'name': 'server.js', 'lang': 'js', 'code': '\n'.join([
   "const express = require('express');",
   "const app = express();",
   "// items sorted by (createdAt, _id) — stable even while rows are inserted",
   "app.get('/items', async (req, res) => {",
   "  const limit = Math.min(parseInt(req.query.limit || '20', 10), 100);",
   "  let filter = {};",
   "  if (req.query.cursor) {",
   "    const c = JSON.parse(Buffer.from(req.query.cursor, 'base64url').toString());",
   "    filter = { $or: [",
   "      { createdAt: { $gt: new Date(c.ca) } },",
   "      { createdAt: new Date(c.ca), _id: { $gt: c.id } },",
   "    ]};",
   "  }",
   "  const rows = await Item.find(filter).sort({ createdAt: 1, _id: 1 }).limit(limit + 1);",
   "  const hasMore = rows.length > limit;",
   "  const page = rows.slice(0, limit);",
   "  const last = page[page.length - 1];",
   "  const nextCursor = hasMore && last",
   "    ? Buffer.from(JSON.stringify({ ca: last.createdAt, id: String(last._id) })).toString('base64url')",
   "    : null;",
   "  res.json({ data: page, nextCursor });",
   "});",
   "app.listen(3000);",
 ])}])

add_code('hard-node-idempotency', 'Idempotency Keys Middleware', 'Same key + same request = stored response, no double charge.', '🔑',
 'Hard', ['node', 'idempotency', 'payments', 'express'],
 'Client sends Idempotency-Key on POST /payments — duplicates replay the first result.',
 [{'name': 'idempotency.js', 'lang': 'js', 'code': '\n'.join([
   "const crypto = require('crypto');",
   "// store: { key, userId, bodyHash, status, responseBody, createdAt } (unique index on key)",
   "async function idempotency(req, res, next) {",
   "  if (req.method !== 'POST') return next();",
   "  const key = req.get('Idempotency-Key');",
   "  if (!key) return next(); // or reject: res.status(400).json({error:'Idempotency-Key required'});",
   "  const bodyHash = crypto.createHash('sha256').update(JSON.stringify(req.body || {})).digest('hex');",
   "  const existing = await Idem.findOne({ key });",
   "  if (existing) {",
   "    if (existing.bodyHash !== bodyHash)",
   "      return res.status(409).json({ error: 'key reused with different body' });",
   "    if (existing.status === 'done')",
   "      return res.status(existing.statusCode).json(existing.responseBody);",
   "    return res.status(409).json({ error: 'request in progress' });",
   "  }",
   "  await Idem.create({ key, userId: req.user?.id, bodyHash, status: 'pending' });",
   "  const send = res.send.bind(res);",
   "  res.send = async (body) => {",
   "    await Idem.updateOne({ key }, { status: 'done', statusCode: res.statusCode, responseBody: parseBody(body) });",
   "    return send(body);",
   "  };",
   "  next();",
   "}",
   "module.exports = idempotency;",
 ])}])

add_code('algo-node-cache-stampede', 'Cache Stampede Guard (single-flight)', 'One DB hit per key while 100 requests wait.', '🐘',
 'Advanced', ['node', 'redis', 'cache'],
 'In-flight promise map dedupes concurrent cache misses per key.',
 [{'name': 'cache.js', 'lang': 'js', 'code': '\n'.join([
   "const inflight = new Map(); // key -> Promise",
   "async function getCached(key, loader, ttlSec = 60) {",
   "  const hit = await redis.get(key);",
   "  if (hit) return JSON.parse(hit);",
   "  if (inflight.has(key)) return inflight.get(key); // wait for the leader",
   "  const p = (async () => {",
   "    const value = await loader();",
   "    await redis.set(key, JSON.stringify(value), 'EX', ttlSec);",
   "    return value;",
   "  })().finally(() => inflight.delete(key));",
   "  inflight.set(key, p);",
   "  return p;",
   "}",
   "// usage: app.get('/product/:id', async (req,res) =>",
   "//   res.json(await getCached('p:'+req.params.id, () => Product.findById(req.params.id))));",
 ])}])

add_code('hard-node-socket-rooms', 'Socket.io Rooms + Redis Adapter', 'Scale chat rooms across instances without losing emits.', '💬',
 'Hard', ['node', 'socket.io', 'redis', 'realtime'],
 'room = chat id, presence via adapter — emits reach users on any server instance.',
 [{'name': 'server.js', 'lang': 'js', 'code': '\n'.join([
   "const { createAdapter } = require('@socket.io/redis-adapter');",
   "const { createClient } = require('redis');",
   "const io = new Server(httpServer, { cors: { origin: process.env.CLIENT_URL } });",
   "(async () => {",
   "  const pub = createClient({ url: process.env.REDIS_URL });",
   "  const sub = pub.duplicate();",
   "  await pub.connect(); await sub.connect();",
   "  io.adapter(createAdapter(pub, sub)); // emits now fan out to every instance",
   "})();",
   "io.use(async (socket, next) => {",
   "  try { socket.user = await verifyJwt(socket.handshake.auth.token); next(); }",
   "  catch { next(new Error('unauthorized')); }",
   "});",
   "io.on('connection', (socket) => {",
   "  socket.on('join', async ({ room }) => {",
   "    await socket.join(room);",
   "    const peers = await io.in(room).fetchSockets();",
   "    socket.emit('presence', peers.map((s) => s.user.id));",
   "  });",
   "  socket.on('message', async ({ room, text }) => {",
   "    const msg = await saveMessage(room, socket.user.id, text);",
   "    io.to(room).emit('message', msg);",
   "  });",
   "});",
 ])}])

add_code('hard-node-job-queue', 'Job Queue with Backoff + DLQ', 'BullMQ-style retries — failed jobs land in a dead-letter queue.', '📬',
 'Hard', ['node', 'queue', 'bullmq', 'jobs'],
 'attempts 3, exponential backoff 1s→2s→4s, DLQ inspection endpoint.',
 [{'name': 'queue.js', 'lang': 'js', 'code': '\n'.join([
   "const { Queue, Worker } = require('bullmq');",
   "const connection = { url: process.env.REDIS_URL };",
   "const jobs = new Queue('emails', { connection });",
   "const dlq = new Queue('emails-dlq', { connection });",
   "async function enqueueEmail(to, subject) {",
   "  return jobs.add('send', { to, subject }, {",
   "    attempts: 3,",
   "    backoff: { type: 'exponential', delay: 1000 }, // 1s, 2s, 4s",
   "    removeOnComplete: true,",
   "  });",
   "}",
   "new Worker('emails', async (job) => {",
   "  await sendMail(job.data); // throws => retry with backoff",
   "}, { connection });",
   "// move exhausted jobs to the DLQ for inspection/replay",
   "jobs.on('failed', async (job, err) => {",
   "  if (job.attemptsMade >= (job.opts.attempts || 1)) {",
   "    await dlq.add('dead', { ...job.data, error: String(err) });",
   "    console.error('DLQ:', job.id, err.message);",
   "  }",
   "});",
 ])}])

add_code('algo-node-sliding-window-limit', 'Sliding-Window Rate Limit (Redis)', 'Precise window — smoother than fixed counters, no boundary bursts.', '⏱️',
 'Advanced', ['node', 'redis', 'rate-limit'],
 'ZSET of timestamps per user — trim old entries, count, 429 past the limit.',
 [{'name': 'ratelimit.js', 'lang': 'js', 'code': '\n'.join([
   "async function rateLimit(req, res, next) {",
   "  const key = 'rl:' + (req.user?.id || req.ip);",
   "  const now = Date.now(), windowMs = 60_000, max = 100;",
   "  const multi = redis.multi();",
   "  multi.zremrangebyscore(key, 0, now - windowMs); // drop stale hits",
   "  multi.zadd(key, now, `${now}:${Math.random()}`);",
   "  multi.zcard(key);",
   "  multi.expire(key, Math.ceil(windowMs / 1000));",
   "  const [, , count] = await multi.exec();",
   "  res.set('X-RateLimit-Limit', String(max));",
   "  res.set('X-RateLimit-Remaining', String(Math.max(0, max - count)));",
   "  if (count > max) return res.status(429).json({ error: 'too many requests' });",
   "  next();",
   "}",
   "module.exports = rateLimit;",
 ])}])

out = 'window.CODEKHAZANA_SNIPPETS = ' + json.dumps(items, ensure_ascii=False, indent=1) + ';\n'
with open(P, 'w', encoding='utf-8') as f:
    f.write(out)
ids = [s['id'] for s in items]
assert len(ids) == len(set(ids)), 'duplicate ids'
from collections import Counter
print('total:', len(items), Counter(s['difficulty'] for s in items))
