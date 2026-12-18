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

def add_code(sid,title,category,desc,icon,difficulty,tags,files,howto,featured=False,stacks=None):
    if sid in seen:
        print('skip duplicate', sid); return
    seen.add(sid)
    items.append({'id':sid,'title':title,'category':category,'desc':desc,'icon':icon,'difficulty':difficulty,'tags':tags,'stacks':stacks or ['html'],'preview':None,'previewHeight':0,'files':files,'howto':howto,'featured':featured})

def comp(title, sub, inner, css, js='', bg='#f8fafc', ink='#0f172a'):
    body = f'<main><h1>{title}</h1><p class="sub2">{sub}</p><div class="stage">{inner}</div></main>'
    full = f"body{{margin:0;min-height:100vh;display:grid;place-items:center;background:{bg};color:{ink};font-family:Inter,system-ui,sans-serif;padding:26px 18px;text-align:center}}main{{width:min(760px,100%)}}h1{{margin:0 0 8px;font-size:clamp(1.7rem,5vw,2.5rem)}}.sub2{{opacity:.72;margin:0 0 8px;line-height:1.6}}.stage{{margin-top:28px;display:grid;gap:16px;justify-items:center}}" + css
    return page(body, full, js)

# ---------------- BACKEND INTEGRATED (8, code-only) ----------------
add_code('backend-auth-fullstack','Full Auth Backend (MERN-ready)','Backend Starters','Express + Mongoose + bcrypt + JWT: register, login, protected /me.','🔐','Advanced',['auth','jwt','mongoose','express','fullstack'],[
 {'name':'models.js','lang':'js','code':'''const mongoose = require('mongoose');

const userSchema = new mongoose.Schema({
  name: { type: String, required: true, trim: true },
  email: { type: String, required: true, unique: true, lowercase: true },
  passwordHash: { type: String, required: true },
  role: { type: String, enum: ['student', 'admin'], default: 'student' },
}, { timestamps: true });

module.exports = mongoose.model('User', userSchema);''' },
 {'name':'server.js','lang':'js','code':'''// npm i express mongoose bcrypt jsonwebtoken dotenv cors
const express = require('express');
const mongoose = require('mongoose');
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');
const cors = require('cors');
require('dotenv').config();

const User = require('./models');
const app = express();
app.use(cors());
app.use(express.json());

mongoose.connect(process.env.MONGO_URI).then(() => console.log('Mongo connected'));

const sign = (user) => jwt.sign({ id: user._id, role: user.role }, process.env.JWT_SECRET, { expiresIn: '7d' });

app.post('/api/register', async (req, res) => {
  const { name, email, password } = req.body;
  if (!name || !email || !password || password.length < 8)
    return res.status(400).json({ message: 'Name, email and 8+ char password required' });
  if (await User.findOne({ email })) return res.status(409).json({ message: 'Email exists' });
  const user = await User.create({ name, email, passwordHash: await bcrypt.hash(password, 10) });
  res.status(201).json({ token: sign(user), user: { id: user._id, name, email, role: user.role } });
});

app.post('/api/login', async (req, res) => {
  const { email, password } = req.body;
  const user = await User.findOne({ email });
  if (!user || !(await bcrypt.compare(password || '', user.passwordHash)))
    return res.status(401).json({ message: 'Invalid credentials' });
  res.json({ token: sign(user), user: { id: user._id, name: user.name, email, role: user.role } });
});

function requireAuth(req, res, next) {
  const token = (req.headers.authorization || '').replace('Bearer ', '');
  try { req.user = jwt.verify(token, process.env.JWT_SECRET); next(); }
  catch { res.status(401).json({ message: 'Login required' }); }
}

app.get('/api/me', requireAuth, async (req, res) => {
  const user = await User.findById(req.user.id).select('-passwordHash');
  res.json({ user });
});

app.listen(process.env.PORT || 5000, () => console.log('auth backend on :5000'));''' },
 {'name':'.env.example','lang':'text','code':'''MONGO_URI=mongodb+srv://<user>:<pass>@cluster.mongodb.net/codekhazana
JWT_SECRET=change-me-to-a-32-char-secret
PORT=5000''' },
],'Set MONGO_URI + JWT_SECRET in .env (never commit .env). Frontend stores token and sends Authorization header.',stacks=['node'])
add_code('backend-refresh-tokens','Refresh Token Rotation','Backend Starters','Short-lived access tokens + rotating refresh tokens with reuse detection.','🔄','Advanced',['jwt','refresh','rotation','security'],[
 {'name':'tokens.js','lang':'js','code':'''// Access token: 15 min. Refresh token: 7 days, hashed at rest, rotated every use.
// Store refresh hashes in DB (userId -> hash). Demo uses an in-memory Map.
const jwt = require('jsonwebtoken');
const crypto = require('crypto');
const store = new Map(); // userId -> sha256(refreshToken)

const sha256 = (v) => crypto.createHash('sha256').update(v).digest('hex');
const signAccess = (user) => jwt.sign({ id: user.id }, process.env.JWT_SECRET, { expiresIn: '15m' });

function issueTokens(user) {
  const refresh = jwt.sign({ id: user.id }, process.env.REFRESH_SECRET, { expiresIn: '7d' });
  store.set(user.id, sha256(refresh));
  return { accessToken: signAccess(user), refreshToken: refresh };
}

function refreshTokens(oldRefresh) {
  let payload;
  try { payload = jwt.verify(oldRefresh, process.env.REFRESH_SECRET); }
  catch { throw new Error('Invalid refresh token'); }
  // Reuse detection: a valid-but-stale token means possible theft -> revoke all.
  if (store.get(payload.id) !== sha256(oldRefresh)) {
    store.delete(payload.id);
    throw new Error('Refresh token reuse detected — sessions revoked');
  }
  return issueTokens({ id: payload.id }); // rotation: old token now dead
}

function logout(userId) { store.delete(userId); }
module.exports = { issueTokens, refreshTokens, logout };''' },
],'If a rotated-out token is ever presented again, treat it as theft and revoke the session.',stacks=['node'])
add_code('backend-rbac','Role-Based Access Middleware','Backend Starters','requireRole() guard for admin-only routes.','🛡️','Intermediate',['rbac','roles','middleware','auth'],[
 {'name':'rbac.js','lang':'js','code':'''// Pair with any auth middleware that sets req.user = { id, role }.
function requireRole(...roles) {
  return function (req, res, next) {
    if (!req.user) return res.status(401).json({ message: 'Login required' });
    if (!roles.includes(req.user.role))
      return res.status(403).json({ message: 'Forbidden: needs role ' + roles.join(' or ') });
    next();
  };
}

// Wiring examples:
// app.get('/api/admin/stats', requireAuth, requireRole('admin'), handler);
// app.patch('/api/products/:id', requireAuth, requireRole('admin', 'editor'), handler);
// app.get('/api/me', requireAuth, handler); // any logged-in role

module.exports = { requireRole };''' },
],'401 = not logged in, 403 = logged in but wrong role. Keep roles in the User model enum.',stacks=['node'])
add_code('backend-razorpay','Razorpay Orders API','Backend Starters','Create orders and verify payment signatures server-side.','💳','Advanced',['razorpay','payments','orders','india'],[
 {'name':'razorpay.js','lang':'js','code':'''// npm i razorpay express crypto — keys ONLY in env, never frontend.
const Razorpay = require('razorpay');
const crypto = require('crypto');
const express = require('express');

const razorpay = new Razorpay({
  key_id: process.env.RAZORPAY_KEY_ID,
  key_secret: process.env.RAZORPAY_KEY_SECRET,
});
const app = express();
app.use(express.json());

// Amount is in paise: ₹499 = 49900
app.post('/api/orders', async (req, res) => {
  const { amountRupees } = req.body;
  if (!amountRupees || amountRupees <= 0) return res.status(400).json({ message: 'amountRupees required' });
  const order = await razorpay.orders.create({
    amount: Math.round(amountRupees * 100),
    currency: 'INR',
    receipt: 'order_' + Date.now(),
  });
  res.json({ order, keyId: process.env.RAZORPAY_KEY_ID });
});

// After checkout JS returns payment_id, verify BEFORE marking paid.
app.post('/api/orders/verify', (req, res) => {
  const { razorpay_order_id, razorpay_payment_id, razorpay_signature } = req.body;
  const expected = crypto
    .createHmac('sha256', process.env.RAZORPAY_KEY_SECRET)
    .update(razorpay_order_id + '|' + razorpay_payment_id)
    .digest('hex');
  const ok = expected === razorpay_signature;
  if (!ok) return res.status(400).json({ message: 'Payment signature mismatch' });
  res.json({ paid: true }); // now update your DB order status
});

app.listen(5000, () => console.log('payments on :5000'));''' },
],'Verify signature withtimingSafeEqual in production. Never trust the frontend success callback alone.',stacks=['node'])
add_code('backend-stripe','Stripe Checkout + Webhook','Backend Starters','Checkout Session creation and signed webhook handling.','💳','Advanced',['stripe','checkout','webhook','payments'],[
 {'name':'stripe.js','lang':'js','code':'''// npm i stripe express
const stripe = require('stripe')(process.env.STRIPE_SECRET_KEY);
const express = require('express');
const app = express();

// Webhook needs the RAW body — register it before express.json()
app.post('/api/stripe/webhook', express.raw({ type: 'application/json' }), (req, res) => {
  const sig = req.headers['stripe-signature'];
  let event;
  try {
    event = stripe.webhooks.constructEvent(req.body, sig, process.env.STRIPE_WEBHOOK_SECRET);
  } catch (e) {
    return res.status(400).send('Invalid signature');
  }
  if (event.type === 'checkout.session.completed') {
    const session = event.data.object;
    // TODO: mark order paid in DB using session.metadata.orderId
    console.log('Paid:', session.metadata && session.metadata.orderId);
  }
  res.json({ received: true });
});

app.use(express.json());

app.post('/api/checkout', async (req, res) => {
  const session = await stripe.checkout.sessions.create({
    mode: 'payment',
    line_items: [{ price_data: { currency: 'inr', product_data: { name: 'Pro Plan' }, unit_amount: 49900 }, quantity: 1 }],
    success_url: process.env.CLIENT_URL + '/success',
    cancel_url: process.env.CLIENT_URL + '/cancel',
    metadata: { orderId: 'order_123' },
  });
  res.json({ url: session.url });
});

app.listen(5000, () => console.log('stripe backend on :5000'));''' },
],'Webhook route must sit BEFORE express.json() and use the raw body for signature checks.',stacks=['node'])
add_code('backend-nodemailer','Nodemailer SMTP Mailer','Backend Starters','Transactional email helper: contact form + reset mails.','✉️','Intermediate',['email','nodemailer','smtp','transactional'],[
 {'name':'mailer.js','lang':'js','code':'''// npm i nodemailer
const nodemailer = require('nodemailer');

const transporter = nodemailer.createTransport({
  host: process.env.SMTP_HOST || 'smtp.gmail.com',
  port: Number(process.env.SMTP_PORT || 587),
  auth: { user: process.env.SMTP_USER, pass: process.env.SMTP_PASS }, // Gmail: use an App Password
});

async function sendMail({ to, subject, text, html }) {
  return transporter.sendMail({
    from: `"CodeKhazana" <${process.env.SMTP_USER}>`,
    to, subject, text, html,
  });
}

async function sendContactMail({ name, email, message }) {
  await sendMail({
    to: process.env.CONTACT_TO,
    subject: 'New contact message from ' + name,
    text: `From: ${name} <${email}>\\n\\n${message}`,
  });
}

async function sendResetMail(email, link) {
  await sendMail({
    to: email,
    subject: 'Reset your password',
    text: 'Reset link (valid 30 minutes): ' + link,
  });
}

module.exports = { sendMail, sendContactMail, sendResetMail };''' },
],'Gmail needs an App Password (not your account password). Rotate SMTP creds like any secret.',stacks=['node'])
add_code('backend-mongoose-models','Mongoose Models Set','Backend Starters','User, Product and Order schemas with refs and a hashing hook.','🍃','Intermediate',['mongoose','mongodb','models','schema'],[
 {'name':'models.js','lang':'js','code':'''const mongoose = require('mongoose');
const bcrypt = require('bcrypt');

const userSchema = new mongoose.Schema({
  name: { type: String, required: true, trim: true },
  email: { type: String, required: true, unique: true, lowercase: true },
  passwordHash: { type: String, required: true },
  role: { type: String, enum: ['student', 'teacher', 'admin'], default: 'student' },
}, { timestamps: true });

// Hash on save when a plain password is provided via a virtual-style field:
// simpler pattern — hash in your register route (before create). Shown here
// as the password setter convention used across CodeKhazana backends.
userSchema.methods.comparePassword = function (candidate) {
  return bcrypt.compare(candidate, this.passwordHash);
};

const productSchema = new mongoose.Schema({
  name: { type: String, required: true },
  price: { type: Number, required: true, min: 0 },
  seller: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  tags: [String],
}, { timestamps: true });

const orderSchema = new mongoose.Schema({
  buyer: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  items: [{
    product: { type: mongoose.Schema.Types.ObjectId, ref: 'Product' },
    qty: { type: Number, default: 1, min: 1 },
    priceAtPurchase: Number,
  }],
  total: { type: Number, required: true },
  status: { type: String, enum: ['pending', 'paid', 'shipped', 'delivered'], default: 'pending' },
}, { timestamps: true });

module.exports = {
  User: mongoose.model('User', userSchema),
  Product: mongoose.model('Product', productSchema),
  Order: mongoose.model('Order', orderSchema),
};''' },
],'priceAtPurchase snapshots price so later edits never rewrite order history.',stacks=['node'])
add_code('backend-redis-rate-limit','Redis Rate Limiter','Backend Starters','Distributed fixed-window limiter when you scale past one instance.','🚦','Advanced',['redis','rate-limit','distributed','security'],[
 {'name':'redisRateLimit.js','lang':'js','code':'''// npm i ioredis
// When one in-memory limiter is not enough (multiple server instances),
// count hits in Redis so every instance shares the same counters.
const Redis = require('ioredis');
const redis = new Redis(process.env.REDIS_URL);

function redisRateLimit({ windowSeconds = 60, max = 60, keyPrefix = 'rl' } = {}) {
  return async function (req, res, next) {
    const key = `${keyPrefix}:${req.ip}`;
    try {
      const count = await redis.incr(key);
      if (count === 1) await redis.expire(key, windowSeconds);
      res.setHeader('X-RateLimit-Limit', String(max));
      res.setHeader('X-RateLimit-Remaining', String(Math.max(0, max - count)));
      if (count > max) return res.status(429).json({ message: 'Too many requests' });
      next();
    } catch (e) {
      next(); // fail open: a Redis outage should not take your API down
    }
  };
}

// app.use('/api/auth', redisRateLimit({ windowSeconds: 900, max: 10, keyPrefix: 'auth' }));
// app.use('/api', redisRateLimit({ windowSeconds: 60, max: 100 }));
module.exports = redisRateLimit;''' },
],'INCR + EXPIRE on first hit = fixed window. Fail open on Redis errors to protect uptime.',stacks=['node'])

# ---------------- DSA VISUALIZERS (12) ----------------
BAR_CSS = '.vizcard{width:min(560px,96vw);background:#fff;border:1px solid #e2e8f0;border-radius:22px;padding:22px}.vizbars{display:flex;gap:8px;align-items:flex-end;height:180px}.vizbars i{flex:1;border-radius:8px 8px 3px 3px;background:linear-gradient(180deg,#38bdf8,#2563eb);display:flex;align-items:flex-start;justify-content:center;padding-top:7px;color:#fff;font-weight:900;font-size:.78rem;transition:height .3s,background .2s}.vizbars i.hl{background:linear-gradient(180deg,#fbbf24,#f59e0b)}.vizbars i.done{background:linear-gradient(180deg,#4ade80,#059669)}.vizmsg{background:#f8fafc;border:1px solid #eef2f7;border-radius:12px;padding:12px 15px;margin-top:16px;font-weight:800;color:#334155;min-height:48px}.vizbtns{display:flex;gap:9px;margin-top:15px}.vizbtns button{border:0;border-radius:999px;padding:12px 20px;font-weight:900;cursor:pointer;background:#0f172a;color:#fff}.vizbtns button.alt{background:#e2e8f0;color:#0f172a}'

PLAYER_JS = """
var frames=[],fi=-1,timer=null;
function paintViz(){
  var f=frames[Math.max(0,fi)];
  var max=Math.max.apply(null,f.a.concat([1]));
  barsEl.innerHTML=f.a.map(function(v,i){
    var cls=f.h.indexOf(i)>=0?'hl':(f.done&&f.done.indexOf(i)>=0?'done':'');
    return '<i class="'+cls+'" style="height:'+Math.max(14,v/max*100)+'%">'+v+'</i>';
  }).join('');
  msgEl.textContent=f.m+'  ·  step '+Math.max(1,fi+1)+'/'+frames.length;
}
function stopPlay(){if(timer){clearInterval(timer);timer=null;playBtn.textContent='▶ Play';}}
stepBtn.onclick=function(){stopPlay();fi=Math.min(frames.length-1,fi+1);paintViz();};
playBtn.onclick=function(){
  if(timer){stopPlay();return;}
  playBtn.textContent='❚❚ Pause';
  timer=setInterval(function(){fi++;if(fi>=frames.length){stopPlay();return;}paintViz();},620);
};
resetBtn.onclick=function(){stopPlay();fi=-1;genFrames();paintViz();};
genFrames();paintViz();
"""

def bars_viz(sid, title, desc, icon, gen_js, base):
    inner = '<div class="vizcard"><div class="vizbars" id="barsEl"></div><div class="vizmsg" id="msgEl"></div><div class="vizbtns"><button id="stepBtn">Step →</button><button id="playBtn" class="alt">▶ Play</button><button id="resetBtn" class="alt">↺ Reset</button></div></div>'
    js = 'var BASE=[' + base + '];\nfunction genFrames(){\n' + gen_js + '\n}\n' + PLAYER_JS
    add(sid, title, 'Developer Tools', desc, icon, 'Intermediate', ['dsa','visualizer','algorithm', sid.replace('dsa-viz-','')], comp(title, desc + ' Step or play through it.', inner, BAR_CSS, js, bg='#f8fafc'), 'Frames are precomputed snapshots {a, h, m} — swap BASE for your array.', height=560)

bars_viz('dsa-viz-bubble-sort','Bubble Sort Visualizer','Adjacency-style bar visualizer for bubble sort swaps.','🫧', """
  var a=BASE.slice();frames.push({a:a.slice(),h:[],m:'Start: '+a.join(', ')});
  for(var i=0;i<a.length;i++)for(var j=0;j<a.length-1-i;j++){
    frames.push({a:a.slice(),h:[j,j+1],m:'Compare '+a[j]+' vs '+a[j+1]});
    if(a[j]>a[j+1]){var t=a[j];a[j]=a[j+1];a[j+1]=t;frames.push({a:a.slice(),h:[j,j+1],m:'Swap -> '+a.join(', ')});
  }}
  frames.push({a:a.slice(),h:[],done:a.map(function(_,k){return k}),m:'Sorted: '+a.join(', ')});
""", '7,3,9,2,8,4,6')
bars_viz('dsa-viz-insertion-sort','Insertion Sort Visualizer','Build the sorted prefix one key at a time.','🃏', """
  var a=BASE.slice();frames.push({a:a.slice(),h:[],m:'Start: '+a.join(', ')});
  for(var i=1;i<a.length;i++){var key=a[i],j=i-1;
    frames.push({a:a.slice(),h:[i],m:'Take key '+key+' (index '+i+')'});
    while(j>=0&&a[j]>key){a[j+1]=a[j];j--;frames.push({a:a.slice(),h:[j+1],m:'Shift '+a[j+1]+' right'});}
    a[j+1]=key;frames.push({a:a.slice(),h:[j+1],m:'Insert '+key+' at index '+(j+1)});
  }
  frames.push({a:a.slice(),h:[],done:a.map(function(_,k){return k}),m:'Sorted: '+a.join(', ')});
""", '9,4,7,2,8,3,6')
bars_viz('dsa-viz-selection-sort','Selection Sort Visualizer','Find the minimum, swap it home — fewest swaps of all.','🎯', """
  var a=BASE.slice();frames.push({a:a.slice(),h:[],m:'Start: '+a.join(', ')});
  for(var i=0;i<a.length;i++){var min=i;
    frames.push({a:a.slice(),h:[i],m:'Round '+(i+1)+': find minimum from index '+i});
    for(var j=i+1;j<a.length;j++){if(a[j]<a[min]){min=j;frames.push({a:a.slice(),h:[i,min],m:'New minimum '+a[min]+' at index '+min});}}
    if(min!==i){var t=a[i];a[i]=a[min];a[min]=t;frames.push({a:a.slice(),h:[i,min],m:'Swap -> '+a.join(', ')});}
  }
  frames.push({a:a.slice(),h:[],done:a.map(function(_,k){return k}),m:'Sorted: '+a.join(', ')});
""", '8,3,9,4,7,2,6')
bars_viz('dsa-viz-merge-sort','Merge Sort Visualizer','Divide, conquer, merge — bottom-up passes.','🧩', """
  var a=BASE.slice();frames.push({a:a.slice(),h:[],m:'Start: '+a.join(', ')});
  for(var w=1;w<a.length;w*=2){
    for(var lo=0;lo<a.length;lo+=w*2){
      var mid=Math.min(lo+w,a.length),hi=Math.min(lo+2*w,a.length);
      var left=a.slice(lo,mid),right=a.slice(mid,hi),merged=[],x=0,y=0,seg=[];
      for(var k=lo;k<hi;k++)seg.push(k);
      frames.push({a:a.slice(),h:seg,m:'Merge ['+left.join(', ')+'] + ['+right.join(', ')+']'});
      while(x<left.length&&y<right.length){merged.push(left[x]<right[y]?left[x++]:right[y++]);}
      var res=merged.concat(left.slice(x),right.slice(y));
      for(var z=0;z<res.length;z++)a[lo+z]=res[z];
      frames.push({a:a.slice(),h:seg,m:'Merged segment: '+res.join(', ')});
    }
  }
  frames.push({a:a.slice(),h:[],done:a.map(function(_,k){return k}),m:'Sorted: '+a.join(', ')});
""", '9,4,7,2,8,3,6,5')
bars_viz('dsa-viz-quick-sort','Quick Sort Visualizer','Lomuto partition with the last element as pivot.','⚡', """
  var a=BASE.slice();frames.push({a:a.slice(),h:[],m:'Start: '+a.join(', ')});
  function qs(lo,hi){
    if(lo>=hi)return;
    var pivot=a[hi],i=lo-1;
    frames.push({a:a.slice(),h:[hi],m:'Partition ['+lo+'..'+hi+'] pivot = '+pivot});
    for(var j=lo;j<hi;j++){
      frames.push({a:a.slice(),h:[j,hi],m:'Compare '+a[j]+' vs pivot '+pivot});
      if(a[j]<pivot){i++;var t=a[i];a[i]=a[j];a[j]=t;frames.push({a:a.slice(),h:[i,hi],m:'Swap smaller element to index '+i});}
    }
    var t2=a[i+1];a[i+1]=a[hi];a[hi]=t2;
    frames.push({a:a.slice(),h:[i+1],m:'Pivot placed at index '+(i+1)});
    qs(lo,i);qs(i+2,hi);
  }
  qs(0,a.length-1);
  frames.push({a:a.slice(),h:[],done:a.map(function(_,k){return k}),m:'Sorted: '+a.join(', ')});
""", '7,3,9,2,8,4,6')

CELL_CSS = '.vizcard{width:min(560px,96vw);background:#fff;border:1px solid #e2e8f0;border-radius:22px;padding:22px}.vizcells{display:flex;gap:8px;flex-wrap:wrap;justify-content:center}.vizcell{min-width:52px;padding:14px 8px;text-align:center;border-radius:13px;border:2px solid #cbd5e1;background:#f8fafc;font-weight:900;font-size:1.05rem}.vizcell.hl{border-color:#f59e0b;background:#fffbeb}.vizcell.done{border-color:#22c55e;background:#dcfce7}.vizcell.dim{opacity:.45}.vizmsg{background:#f8fafc;border:1px solid #eef2f7;border-radius:12px;padding:12px 15px;margin-top:16px;font-weight:800;color:#334155;min-height:48px}.vizbtns{display:flex;gap:9px;margin-top:15px}.vizbtns button{border:0;border-radius:999px;padding:12px 20px;font-weight:900;cursor:pointer;background:#0f172a;color:#fff}.vizbtns button.alt{background:#e2e8f0;color:#0f172a}'

def cell_viz(sid, title, desc, icon, gen_js, render_js):
    inner = '<div class="vizcard"><div class="vizcells" id="barsEl"></div><div class="vizmsg" id="msgEl"></div><div class="vizbtns"><button id="stepBtn">Step →</button><button id="playBtn" class="alt">▶ Play</button><button id="resetBtn" class="alt">↺ Reset</button></div></div>'
    js = render_js + '\n' + PLAYER_JS.replace('barsEl.innerHTML=f.a.map', 'barsEl.innerHTML=f.a.map') 
    # PLAYER_JS paint uses bars (height style) — cell render overrides paintViz below by redefining? Instead gen frames carry cells html via f.html when present.
    add(sid, title, 'Developer Tools', desc, icon, 'Intermediate', ['dsa','visualizer','algorithm', sid.replace('dsa-viz-','')], comp(title, desc + ' Step or play through it.', inner, CELL_CSS, js, bg='#f8fafc'), 'Frames are precomputed snapshots — swap the dataset for your array.', height=560)

# For cell-based viz we use a dedicated player (not the bar player): redefine paintViz via gen_js appended player.
def cell_viz2(sid, title, desc, icon, code):
    inner = '<div class="vizcard"><div class="vizcells" id="barsEl"></div><div class="vizmsg" id="msgEl"></div><div class="vizbtns"><button id="stepBtn">Step →</button><button id="playBtn" class="alt">▶ Play</button><button id="resetBtn" class="alt">↺ Reset</button></div></div>'
    player = """
var frames=[],fi=-1,timer=null;
function paintViz(){var f=frames[Math.max(0,fi)];barsEl.innerHTML=f.cells;msgEl.textContent=f.m+'  ·  step '+Math.max(1,fi+1)+'/'+frames.length;}
function stopPlay(){if(timer){clearInterval(timer);timer=null;playBtn.textContent='▶ Play';}}
stepBtn.onclick=function(){stopPlay();fi=Math.min(frames.length-1,fi+1);paintViz();};
playBtn.onclick=function(){if(timer){stopPlay();return;}playBtn.textContent='❚❚ Pause';timer=setInterval(function(){fi++;if(fi>=frames.length){stopPlay();return;}paintViz();},650);};
resetBtn.onclick=function(){stopPlay();fi=-1;genFrames();paintViz();};
genFrames();paintViz();
"""
    js = code + '\n' + player
    add(sid, title, 'Developer Tools', desc, icon, 'Intermediate', ['dsa','visualizer','algorithm', sid.replace('dsa-viz-','')], comp(title, desc + ' Step or play through it.', inner, CELL_CSS, js, bg='#f8fafc'), 'Frames are precomputed snapshots — swap the dataset for your array.', height=560)

cell_viz2('dsa-viz-binary-search','Binary Search Visualizer','Halve the range until the target (31) is cornered.','🔍', """
function cell(v,cls){return '<span class="vizcell '+(cls||'')+'">'+v+'</span>';}
function genFrames(){
  var a=[3,7,12,19,25,31,42,55,68],target=31,lo=0,hi=a.length-1;
  function snap(mid,msg){return a.map(function(v,i){var c=i===mid?'hl':(i<lo||i>hi?'dim':'');return cell(v,c)}).join('')+'<div class="vizmsg" style="border:0;background:none;padding:0;margin:0">'+msg+'</div>';}
  frames.push({cells:a.map(function(v){return cell(v)}).join(''),m:'Sorted array ready. Find '+target+'.'});
  while(lo<=hi){
    var mid=Math.floor((lo+hi)/2);
    frames.push({cells:snap(mid,''),m:'mid = index '+mid+' -> value '+a[mid]+' (range '+lo+'..'+hi+')'});
    if(a[mid]===target){frames.push({cells:a.map(function(v,i){return cell(v,i===mid?'done':'')}).join(''),m:'Found '+target+' at index '+mid+'!'});break;}
    if(a[mid]<target){lo=mid+1;frames.push({cells:snap(mid,''),m:a[mid]+' < '+target+' — search right half'});}
    else{hi=mid-1;frames.push({cells:snap(mid,''),m:a[mid]+' > '+target+' — search left half'});}
  }
}
""")
cell_viz2('dsa-viz-linear-search','Linear Search Visualizer','Scan left to right until 25 shows up.','👀', """
function cell(v,cls){return '<span class="vizcell '+(cls||'')+'">'+v+'</span>';}
function genFrames(){
  var a=[14,7,22,9,25,4,18],target=25;
  frames.push({cells:a.map(function(v){return cell(v)}).join(''),m:'Find '+target+' — checking each element.'});
  for(var i=0;i<a.length;i++){
    frames.push({cells:a.map(function(v,k){return cell(v,k<i?'dim':k===i?'hl':'')}).join(''),m:'Index '+i+': '+a[i]+(a[i]===target?' — match!':' — no')});
    if(a[i]===target){frames.push({cells:a.map(function(v,k){return cell(v,k===i?'done':'')}).join(''),m:'Found '+target+' at index '+i+'.'});break;}
  }
}
""")
cell_viz2('dsa-viz-two-sum','Two Sum (Hash Map) Visualizer','Complement lookup turns O(n²) into O(n).','🧲', """
function cell(v,cls){return '<span class="vizcell '+(cls||'')+'">'+v+'</span>';}
function genFrames(){
  var a=[2,7,11,15,6,4],target=9,seen={};
  frames.push({cells:a.map(function(v){return cell(v)}).join(''),m:'Target '+target+'. Need pairs summing to '+target+'.'});
  for(var i=0;i<a.length;i++){
    var need=target-a[i];
    var found=seen[need]!==undefined;
    frames.push({cells:a.map(function(v,k){return cell(v,k===i?'hl':seen[a[k]]!==undefined?'done':'')}).join(''),m:'a['+i+']='+a[i]+', need '+need+(found?' — seen at index '+seen[need]+'! FOUND':' — not in map yet')});
    if(found){frames.push({cells:a.map(function(v,k){return cell(v,k===i||k===seen[need]?'done':'')}).join(''),m:'Pair: indices '+seen[need]+' and '+i+' sum to '+target+'.'});break;}
    seen[a[i]]=i;
  }
}
""")
cell_viz2('dsa-viz-linked-list','Linked List Traversal','Walk node → next → next until null.','🔗', """
function nodeCell(v,cls){return '<span class="vizcell '+(cls||'')+'">'+v+' →</span>';}
function genFrames(){
  var vals=[10,20,30,40];
  function snap(cur,msg){return vals.map(function(v,i){return nodeCell(v,i===cur?'hl':i<cur?'done':'')}).join('')+(cur>=vals.length?'<span class="vizcell">null</span>':'');}
  frames.push({cells:vals.map(function(v){return nodeCell(v)}).join('')+'<span class="vizcell">null</span>',m:'Head -> 10 -> 20 -> 30 -> 40 -> null'});
  for(var i=0;i<vals.length;i++)frames.push({cells:snap(i,''),m:'Visiting node '+vals[i]+' (index '+i+')'});
  frames.push({cells:snap(vals.length,''),m:'Reached null — traversal complete.'});
}
""")
cell_viz2('dsa-viz-stack-paren','Stack: Valid Parentheses','Push openers, pop on closers — empty at the end means valid.','🥞', """
function cell(v,cls){return '<span class="vizcell '+(cls||'')+'">'+v+'</span>';}
function genFrames(){
  var s='({[]})',open={'(' : ')','{':'}','[':']'},stack=[],expected=[];
  frames.push({cells:s.split('').map(function(c){return cell(c)}).join(''),m:'Check: '+s+' — stack starts empty.'});
  for(var i=0;i<s.length;i++){
    var ch=s[i];
    if(open[ch]){stack.push(ch);expected.unshift(open[ch]);}
    else{var need=expected.shift();stack.pop();}
    frames.push({cells:s.split('').map(function(c,k){return cell(c,k===i?'hl':'')}).join(''),m:'Char '+ch+' at '+i+' -> stack: ['+(stack.join(' ')||'empty')+']'});
  }
  frames.push({cells:s.split('').map(function(c){return cell(c,'done')}).join(''),m:'Stack empty and all matched — VALID ✓'});
}
""")
for sid, title, desc, icon, mode in [
 ('dsa-viz-bfs-graph','BFS Graph Visualizer','Breadth-first: level by level through the queue.','🌊','bfs'),
 ('dsa-viz-dfs-graph','DFS Graph Visualizer','Depth-first: dive deep, backtrack, repeat.','🤿','dfs'),
]:
    order_code = """
function cell(v,cls){return '<span class="vizcell '+(cls||'')+'">'+v+'</span>';}
function genFrames(){
  var graph={A:['B','C'],B:['D','E'],C:['F'],D:[],E:['F'],F:[]};
  var order=[];
  frames.push({cells:Object.keys(graph).map(function(n){return cell(n)}).join(''),m:'Start at A. Adjacency: A->B,C · B->D,E · C->F · E->F'});
  """ + ("""
  var q=['A'],seen={A:true};
  while(q.length){var n=q.shift();order.push(n);
    frames.push({cells:Object.keys(graph).map(function(v){return cell(v,order.indexOf(v)===order.length-1?'hl':order.indexOf(v)>=0?'done':'')}).join(''),m:'Visit '+n+' · queue: ['+(q.join(', ')||'empty')+']'});
    graph[n].forEach(function(nb){if(!seen[nb]){seen[nb]=true;q.push(nb);}});
  }
  """ if mode=='bfs' else """
  var stack=['A'],seen={};
  while(stack.length){var n=stack.pop();if(seen[n])continue;seen[n]=true;order.push(n);
    frames.push({cells:Object.keys(graph).map(function(v){return cell(v,order.indexOf(v)===order.length-1?'hl':order.indexOf(v)>=0?'done':'')}).join(''),m:'Visit '+n+' · stack: ['+(stack.join(', ')||'empty')+']'});
    for(var i=graph[n].length-1;i>=0;i--)stack.push(graph[n][i]);
  }
  """) + """
  frames.push({cells:Object.keys(graph).map(function(v){return cell(v,'done')}).join(''),m:'Order: '+order.join(' -> ')});
}
"""
    cell_viz2(sid, title, desc, icon, order_code)

# ---------------- ACCESSIBILITY (8) ----------------
add('a11y-focus-trap-modal','Focus Trap Modal','UI Components','Tab cycles inside the modal — keyboard users stay contained.','♿','Advanced',['accessibility','focus','modal','keyboard'], comp('Focus Trap','Tab through the fields — focus never escapes the modal.','<button class="gbtn5" id="ftOpen">Open modal</button><div class="ftback" id="ftBack"><div class="ftbox" role="dialog" aria-modal="true" aria-label="Trap demo"><h3>Trapped (nicely)</h3><label>Name<input id="ft1" placeholder="Your name"></label><label>Email<input id="ft2" placeholder="you@example.com"></label><div class="ftbtns"><button id="ftCancel">Cancel</button><button id="ftOk">Save</button></div></div></div>', '.gbtn5{border:0;background:#2563eb;color:#fff;border-radius:999px;padding:14px 24px;font-weight:900;cursor:pointer}.ftback{position:fixed;inset:0;background:rgba(10,6,24,.55);display:grid;place-items:center;padding:20px;opacity:0;pointer-events:none;transition:.22s;z-index:9}.ftback.show{opacity:1;pointer-events:auto}.ftbox{background:#fff;border-radius:22px;padding:26px;width:min(380px,100%)}.ftbox label{display:block;font-weight:800;font-size:.82rem;margin:12px 0 6px}.ftbox input{width:100%;padding:12px;border:1.5px solid #cbd5e1;border-radius:11px;margin-top:5px}.ftbtns{display:flex;gap:9px;margin-top:18px}.ftbtns button{flex:1;border:0;border-radius:999px;padding:12px;font-weight:900;cursor:pointer;background:#0f172a;color:#fff}.ftbtns button:first-child{background:#e2e8f0;color:#334155}', "var ftEls=[];function openTrap(){ftBack.classList.add('show');ftEls=Array.prototype.slice.call(ftBack.querySelectorAll('input,button'));ftEls[0].focus();}ftOpen.onclick=openTrap;function closeTrap(){ftBack.classList.remove('show');ftOpen.focus();}ftCancel.onclick=closeTrap;ftOk.onclick=closeTrap;document.addEventListener('keydown',function(e){if(!ftBack.classList.contains('show'))return;if(e.key==='Escape')closeTrap();if(e.key!=='Tab')return;var first=ftEls[0],last=ftEls[ftEls.length-1];if(e.shiftKey&&document.activeElement===first){e.preventDefault();last.focus();}else if(!e.shiftKey&&document.activeElement===last){e.preventDefault();first.focus();}});", bg='#f8fafc'), 'Collect focusables on open; wrap Tab at both ends; Escape closes.', height=540)
add('a11y-aria-tabs','ARIA Tabs (Arrow Keys)','UI Components','Proper tablist pattern: roving tabindex and arrow navigation.','♿','Advanced',['accessibility','tabs','aria','keyboard'], comp('ARIA Tabs','Use ← → arrow keys — focus and selection travel together.','<div class="atabs"><div role="tablist" aria-label="Sections" class="atablist" id="atabList"><button role="tab" id="tab1" aria-controls="panel1" aria-selected="true" tabindex="0">Overview</button><button role="tab" id="tab2" aria-controls="panel2" aria-selected="false" tabindex="-1">Specs</button><button role="tab" id="tab3" aria-controls="panel3" aria-selected="false" tabindex="-1">Reviews</button></div><div role="tabpanel" id="panel1" aria-labelledby="tab1" class="apanel">Overview panel — the summary lives here.</div><div role="tabpanel" id="panel2" aria-labelledby="tab2" class="apanel" hidden>Specs panel — measurements and tolerances.</div><div role="tabpanel" id="panel3" aria-labelledby="tab3" class="apanel" hidden>Reviews panel — 4.8 average from 2,310 ratings.</div></div>', '.atabs{width:min(480px,94vw);background:#fff;border:1px solid #e2e8f0;border-radius:20px;overflow:hidden;text-align:left}.atablist{display:flex;border-bottom:1.5px solid #eef2f7}.atablist button{flex:1;border:0;background:none;padding:15px 8px;font-weight:900;cursor:pointer;color:#64748b;border-bottom:3px solid transparent}.atablist button[aria-selected="true"]{color:#2563eb;border-bottom-color:#2563eb}.atablist button:focus-visible{outline:2.5px solid #93c5fd;outline-offset:-2px}.apanel{padding:22px;color:#475569;line-height:1.65}', "var tabs=Array.prototype.slice.call(atabList.querySelectorAll('[role=tab]'));function selectTab(i,focus){tabs.forEach(function(t,j){var on=j===i;t.setAttribute('aria-selected',on);t.tabIndex=on?0:-1;document.getElementById(t.getAttribute('aria-controls')).hidden=!on;});if(focus)tabs[i].focus();}tabs.forEach(function(t,i){t.addEventListener('click',function(){selectTab(i,false)});t.addEventListener('keydown',function(e){var n=null;if(e.key==='ArrowRight')n=(i+1)%tabs.length;if(e.key==='ArrowLeft')n=(i-1+tabs.length)%tabs.length;if(e.key==='Home')n=0;if(e.key==='End')n=tabs.length-1;if(n!==null){e.preventDefault();selectTab(n,true);}});});", bg='#f8fafc'), 'Roving tabindex: only the selected tab is in the tab order.', height=520)
add('a11y-skip-link','Skip to Content Link','UI Components','First tab stop jumps straight past navigation.','⏭️','Beginner',['accessibility','skip-link','navigation','focus'], page('<a class="skiplink" href="#skiptarget">Skip to main content</a><nav class="skipnav"><b>◆ Nova</b><a href="#">Home</a><a href="#">Docs</a><a href="#">Pricing</a></nav><main id="skiptarget" tabindex="-1"><h1>Main content starts here</h1><p>Tab once — the skip link appears — press Enter and focus lands here, skipping the nav entirely. Keyboard and screen-reader users do not tab through the menu on every page.</p><p>Try it: press Tab repeatedly in this preview.</p></main>', 'body{margin:0;font-family:Inter,system-ui,sans-serif;background:#f8fafc;color:#0f172a}.skiplink{position:fixed;top:-60px;left:16px;z-index:20;background:#0f172a;color:#fff;border-radius:0 0 12px 12px;padding:13px 20px;font-weight:900;text-decoration:none;transition:top .2s}.skiplink:focus{top:0}.skipnav{display:flex;gap:20px;align-items:center;background:#fff;border-bottom:1px solid #e2e8f0;padding:16px 24px}.skipnav a{color:#475569;text-decoration:none;font-weight:800}main{max-width:680px;margin:auto;padding:44px 22px}main:focus{outline:none}main h1{margin-top:0}main p{color:#64748b;line-height:1.7}', ''), 'Visible only on :focus — first in DOM, target needs tabindex="-1".', height=480)
add('a11y-accordion-aria','ARIA Accordion','UI Components','Buttons expose aria-expanded and control their panels.','♿','Intermediate',['accessibility','accordion','aria','faq'], comp('ARIA Accordion','Screen readers announce expanded state; buttons do the work.','<div class="aacc" id="aacc"></div>', '.aacc{width:min(480px,94vw);display:grid;gap:10px;text-align:left}.aacc-item{background:#fff;border:1px solid #e2e8f0;border-radius:16px;overflow:hidden}.aacc-btn{width:100%;display:flex;justify-content:space-between;background:none;border:0;padding:17px 19px;font-weight:900;cursor:pointer;font-size:1rem;text-align:left}.aacc-btn:focus-visible{outline:2.5px solid #93c5fd;outline-offset:-2px}.aacc-panel{max-height:0;overflow:hidden;transition:max-height .3s}.aacc-panel p{margin:0;padding:0 19px 17px;color:#64748b;line-height:1.65}', "var items=[['What is accessibility?','Designing so everyone can use your product — keyboard, screen reader, low vision and beyond.'],['Where do I start?','Semantic HTML first: buttons are buttons, labels belong to inputs, headings nest in order.'],['Does ARIA replace HTML?','No — ARIA patches gaps. Native elements remain the foundation.']];aacc.innerHTML=items.map(function(q,i){return '<div class=\"aacc-item\"><button class=\"aacc-btn\" aria-expanded=\"false\" aria-controls=\"ap'+i+'\" id=\"ab'+i+'\"><span>'+q[0]+'</span><span aria-hidden=\"true\">⌄</span></button><div class=\"aacc-panel\" id=\"ap'+i+'\" role=\"region\" aria-labelledby=\"ab'+i+'\" hidden><p>'+q[1]+'</p></div></div>'}).join('');aacc.querySelectorAll('.aacc-btn').forEach(function(b){b.onclick=function(){var panel=document.getElementById(b.getAttribute('aria-controls'));var open=b.getAttribute('aria-expanded')==='true';b.setAttribute('aria-expanded',String(!open));panel.hidden=open;panel.style.maxHeight=open?'0px':panel.scrollHeight+'px';};});", bg='#f8fafc'), 'aria-expanded mirrors state; hidden panels leave the accessibility tree.', height=540)
add('a11y-form-errors','Accessible Form Errors','Forms & Inputs','Errors linked with aria-describedby and announced via role=alert.','♿','Intermediate',['accessibility','form','errors','aria'], comp('Accessible Errors','Submit empty — errors are linked, focused and announced.','<form class="aform" id="aform" novalidate><label for="aeName">Full name</label><input id="aeName" aria-describedby="aeNameErr" placeholder="Your name"><p class="aerr" id="aeNameErr" hidden></p><label for="aeEmail">Email</label><input id="aeEmail" aria-describedby="aeEmailErr" placeholder="you@example.com"><p class="aerr" id="aeEmailErr" hidden></p><div class="aalert" id="aAlert" role="alert" hidden></div><button>Submit</button></form>', '.aform{width:min(420px,94vw);background:#fff;border:1px solid #e2e8f0;border-radius:22px;padding:24px;text-align:left}.aform label{display:block;font-weight:800;font-size:.84rem;margin:13px 0 6px}.aform input{width:100%;padding:13px;border:1.5px solid #cbd5e1;border-radius:12px;font-size:1rem}.aform input[aria-invalid="true"]{border-color:#dc2626}.aerr{color:#b91c1c;font-weight:700;font-size:.88rem;margin:7px 0 0}.aalert{background:#fef2f2;border:1px solid #fecaca;color:#991b1b;border-radius:12px;padding:12px 14px;font-weight:800;margin-top:15px}.aform button{width:100%;margin-top:17px;border:0;background:#2563eb;color:#fff;border-radius:999px;padding:14px;font-weight:900;cursor:pointer}', "function setErr(input,errEl,msg){input.setAttribute('aria-invalid',msg?'true':'false');errEl.hidden=!msg;errEl.textContent=msg||'';}aform.addEventListener('submit',function(e){e.preventDefault();var nameBad=aeName.value.trim().length<2;var emailBad=aeEmail.value.indexOf('@')<1;setErr(aeName,aeNameErr,nameBad?'Please enter your full name.':'');setErr(aeEmail,aeEmailErr,emailBad?'Enter a valid email address.':'');if(nameBad||emailBad){aAlert.hidden=false;aAlert.textContent='Please fix the highlighted fields and resubmit.';(nameBad?aeName:aeEmail).focus();}else{aAlert.hidden=true;aeName.setAttribute('aria-invalid','false');}});", bg='#f8fafc'), 'aria-describedby ties message to field; move focus to first error.', height=560)
add('a11y-keyboard-dropdown','Keyboard Dropdown Menu','UI Components','Arrow keys, Enter, Escape — a menu keyboard users can drive.','⌨️','Advanced',['accessibility','dropdown','keyboard','menu'], comp('Keyboard Menu','Tab to the button, then use ↑ ↓ Enter Esc.','<div class="kbdmenu" style="position:relative"><button class="kdbtn" id="kdBtn" aria-haspopup="menu" aria-expanded="false">Options ▾</button><div class="kdlist" id="kdList" role="menu" hidden><button role="menuitem" tabindex="-1">✏️ Edit</button><button role="menuitem" tabindex="-1">👥 Share</button><button role="menuitem" tabindex="-1">⭐ Favorite</button><button role="menuitem" tabindex="-1">🗑 Delete</button></div></div><p id="kdMsg" style="font-weight:800;color:#475569"></p>', '.kdbtn{border:0;background:#0f172a;color:#fff;border-radius:999px;padding:14px 24px;font-weight:900;cursor:pointer}.kdlist{position:absolute;top:calc(100% + 9px);left:0;width:210px;background:#fff;border:1px solid #e2e8f0;border-radius:15px;box-shadow:0 24px 55px rgba(15,23,42,.16);padding:6px;z-index:5;text-align:left}.kdlist button{display:block;width:100%;border:0;background:none;padding:12px 13px;border-radius:10px;font-weight:800;cursor:pointer;text-align:left;font-size:1rem}.kdlist button.active,.kdlist button:hover{background:#eff6ff;color:#2563eb}', "var items2=kdList.querySelectorAll('[role=menuitem]');var kdi=-1;function openKd(){kdList.hidden=false;kdBtn.setAttribute('aria-expanded','true');}function closeKd(focusBtn){kdList.hidden=true;kdBtn.setAttribute('aria-expanded','false');kdi=-1;paintKd();if(focusBtn)kdBtn.focus();}function paintKd(){items2.forEach(function(b,i){b.classList.toggle('active',i===kdi);});}kdBtn.addEventListener('click',function(){kdList.hidden?openKd():closeKd(false);});kdBtn.addEventListener('keydown',function(e){if(e.key==='ArrowDown'||e.key==='Enter'||e.key===' '){e.preventDefault();openKd();kdi=0;paintKd();items2[0].focus();}});kdList.addEventListener('keydown',function(e){if(e.key==='ArrowDown'){e.preventDefault();kdi=Math.min(items2.length-1,kdi+1);items2[kdi].focus();paintKd();}if(e.key==='ArrowUp'){e.preventDefault();kdi=Math.max(0,kdi-1);items2[kdi].focus();paintKd();}if(e.key==='Escape')closeKd(true);if(e.key==='Home'){kdi=0;items2[0].focus();paintKd();}if(e.key==='End'){kdi=items2.length-1;items2[kdi].focus();paintKd();}});items2.forEach(function(b){b.addEventListener('click',function(){kdMsg.textContent='Chose: '+b.textContent.trim();closeKd(true);});b.addEventListener('focus',function(){kdi=Array.prototype.indexOf.call(items2,b);paintKd();});});", bg='#f8fafc'), 'Menu pattern: focus moves into items, arrows rove, Esc returns focus.', height=520)
add('a11y-landmarks','Semantic Landmarks Page','UI Components','Header/nav/main/article/aside/footer — structure screen readers navigate by.','🧭','Beginner',['accessibility','landmarks','semantic','structure'], page('<header class="lm-head"><b>◆ Daily Post</b><span>Landmarks demo</span></header><nav class="lm-nav" aria-label="Sections"><a href="#">Latest</a><a href="#">Reviews</a><a href="#">Guides</a></nav><div class="lm-wrap"><main><article><h2>Why semantics matter</h2><p>Screen-reader users jump landmark to landmark — header, nav, main, complementary — instead of tabbing through every div. Native elements do this for free.</p></article><article><h2>Div soup vs meaning</h2><p>A div needs ARIA to mean anything. A main element means main, instantly, in every browser.</p></article></main><aside><h3>Related</h3><p>HTML spec, ARIA authoring practices, WebAIM resources.</p></aside></div><footer class="lm-foot">◆ Daily Post — landmark demo footer</footer>', 'body{margin:0;font-family:Inter,system-ui,sans-serif;background:#f8fafc;color:#0f172a}.lm-head{display:flex;justify-content:space-between;background:#0f172a;color:#fff;padding:16px 24px}.lm-nav{display:flex;gap:20px;background:#fff;border-bottom:1px solid #e2e8f0;padding:13px 24px}.lm-nav a{color:#2563eb;font-weight:800;text-decoration:none}.lm-wrap{display:grid;grid-template-columns:1.6fr .8fr;gap:18px;max-width:900px;margin:auto;padding:24px}@media(max-width:700px){.lm-wrap{grid-template-columns:1fr}}article{background:#fff;border:1px solid #e2e8f0;border-radius:18px;padding:22px;margin-bottom:15px}article p{color:#64748b;line-height:1.7}aside{background:#fffbeb;border:1px solid #fde68a;border-radius:18px;padding:20px;height:max-content}.lm-foot{background:#0f172a;color:#94a3b8;text-align:center;padding:20px;font-weight:700}', ''), 'One of each landmark, in order. Landmark navs need aria-labels when repeated.', height=600)
add('a11y-reduced-motion','Reduced Motion Respect','Animations & Effects','Demo that honors prefers-reduced-motion — with a manual toggle.','♿','Intermediate',['accessibility','reduced-motion','animation','media'], comp('Reduced Motion','Toggle motion off — the ball freezes respectfully.','<div class="rmstage"><div class="rmball" id="rmBall">⚽</div><p id="rmState"></p><button class="rmbtn" id="rmToggle">Allow motion</button></div>', '.rmstage{display:grid;justify-items:center;gap:16px}.rmball{font-size:3.6rem;animation:rmbounce 1.1s ease-in-out infinite}@keyframes rmbounce{50%{transform:translateY(-34px)}}.rmstage.still .rmball{animation:none}.rmbtn{border:0;background:#0f172a;color:#fff;border-radius:999px;padding:12px 20px;font-weight:900;cursor:pointer}#rmState{font-weight:800;color:#475569;margin:0}', "var mq=matchMedia('(prefers-reduced-motion: reduce)');var manual=null;function paintRm(){var reduced=manual!==null?manual:mq.matches;document.querySelector('.rmstage').classList.toggle('still',reduced);rmState.textContent=reduced?'Motion is OFF — animation paused (respects your setting).':'Motion is ON — the ball bounces.';rmToggle.textContent=reduced?'Allow motion':'Reduce motion';}rmToggle.onclick=function(){var cur=document.querySelector('.rmstage').classList.contains('still');manual=!cur;paintRm();};mq.addEventListener&&mq.addEventListener('change',paintRm);paintRm();", bg='#f8fafc'), '@media (prefers-reduced-motion) in CSS or matchMedia in JS — respect both.', height=480)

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
