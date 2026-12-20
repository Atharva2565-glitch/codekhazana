/*
 * CodeKhazana — frontend app.
 * Renders the snippet library from snippets.js, with search,
 * category/tech filters, sorting, live previews in a sandboxed
 * iframe, per-file copy, full ZIP download (JSZip via CDN, loaded on
 * demand), favorites + copy counts in localStorage, a Ctrl+K search
 * palette, and a shareable ?snippet=<id> deep link.
 */
(function () {
  'use strict';

  var SNIPPETS = (window.CODEKHAZANA_SNIPPETS || []).slice();
  var STORE_KEY = 'codekhazanaV1';

  function $(id) { return document.getElementById(id); }
  function escHtml(s) {
    return String(s == null ? '' : s)
      .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  /* ---------------- store ---------------- */

  function loadStore() {
    try {
      var raw = localStorage.getItem(STORE_KEY);
      var p = raw ? JSON.parse(raw) : {};
      return {
        favorites: Array.isArray(p.favorites) ? p.favorites : [],
        myCopies: (p.myCopies && typeof p.myCopies === 'object') ? p.myCopies : {},
        recent: Array.isArray(p.recent) ? p.recent : [],
        notes: (p.notes && typeof p.notes === 'object') ? p.notes : {},
        requests: Array.isArray(p.requests) ? p.requests : [],
        requestVotes: Array.isArray(p.requestVotes) ? p.requestVotes : [],
        pathDone: (p.pathDone && typeof p.pathDone === 'object') ? p.pathDone : {},
        quizBest: (typeof p.quizBest === 'number') ? p.quizBest : 0
      };
    } catch (e) {
      return { favorites: [], myCopies: {}, recent: [], notes: {}, requests: [], requestVotes: [], pathDone: {}, quizBest: 0 };
    }
  }
  var store = loadStore();
  function saveStore() {
    try { localStorage.setItem(STORE_KEY, JSON.stringify(store)); } catch (e) { /* private mode */ }
  }

  var BASE_COPIES = {
    'login-glass': 1284, 'login-minimal': 862,
    'dashboard': 1975, 'navbar': 1640, 'hero': 930, 'pricing': 618,
    'faq': 845, 'modal-toast': 1093, 'contact-form': 977,
    'buttons-loaders': 704, 'counter': 512, 'live-search': 689,
    'debounce': 2331, 'express-api': 1834, 'jwt-auth': 2217,
    'mongo-crud': 1476, 'tailwind-login': 1208, 'react-login': 964,
    'otp-verification': 1731, 'signup-strength': 1104, 'shop-grid-cart': 864,
    'analytics-chart': 1297, 'memory-game': 1511, 'snake-game': 2048,
    'todo-app': 1689, 'json-formatter': 1420, 'color-palette': 987,
    'typing-speed-test': 1188, 'pomodoro-timer': 1764, 'emi-calculator': 1043,
    'bmi-calculator': 876, 'cgpa-calculator': 1932, 'qr-generator': 1230,
    'markdown-preview': 1115, 'image-compressor': 1348, 'password-generator': 1586,
    'file-dropzone': 921, 'infinite-scroll': 764, 'toast-system': 1098,
    'theme-toggle': 693, 'api-tester': 1012, 'file-upload-api': 1257,
    'email-api': 968, 'tailwind-navbar': 845, 'react-product-card': 736,
    'portfolio-hero': 889, 'testimonials': 654, 'donut-chart': 587,
    'forgot-password': 1443, 'collapsible-sidebar': 812, 'tabs-component': 701,
    'gallery-lightbox': 934, 'voice-tools': 1076, 'habit-tracker': 1194,
    'expense-tracker': 1638, 'weather-widget': 1521, 'quiz-app': 1419,
    'drawing-canvas': 986, 'portfolio-projects': 803, 'stopwatch-laps': 642
  };

  function copiesOf(s) {
    var base = Object.prototype.hasOwnProperty.call(BASE_COPIES, s.id)
      ? BASE_COPIES[s.id]
      : 240 + (FNV_SEED(s.id) % 1800);
    return base + (Number(store.myCopies[s.id]) || 0);
  }

  /* ---------------- toast + clipboard ---------------- */

  var toastTimer = null;
  function showToast(message) {
    var toast = $('toast');
    toast.textContent = message;
    toast.hidden = false;
    if (toastTimer) clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { toast.hidden = true; }, 3200);
  }

  function copyText(text, message) {
    function done() { showToast(message || 'Copied to clipboard.'); }
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(done).catch(function () { fallbackCopy(text); done(); });
    } else {
      fallbackCopy(text);
      done();
    }
  }

  function fallbackCopy(text) {
    var ta = document.createElement('textarea');
    ta.value = text;
    ta.style.position = 'fixed';
    ta.style.opacity = '0';
    document.body.appendChild(ta);
    ta.select();
    try { document.execCommand('copy'); } catch (e) { /* ignore */ }
    ta.remove();
  }

  /* ---------------- filters + rendering ---------------- */

  var activeCategory = 'All';
  var query = '';
  var viewMode = 'all';
  var PAGE_SIZE = 48;
  var renderLimit = PAGE_SIZE;
  var lastFilteredTotal = 0;

  /* Curated packs: filter by predicate, downloadable as one ZIP. */
  var COLLECTIONS = [
    { id: 'login-pack', title: '🔐 Login Pack', match: function (s) { return s.category === 'Login & Auth'; } },
    { id: 'loader-pack', title: '⏳ Loader Pack', match: function (s) { return s.category === 'Loading Animations'; } },
    { id: 'dashboard-pack', title: '📊 Dashboard Pack', match: function (s) { return s.category === 'Dashboards & Layouts'; } },
    { id: 'games-pack', title: '🎮 Games Pack', match: function (s) { return s.category === 'Games & Fun'; } },
    { id: 'animation-pack', title: '✨ Animation Pack', match: function (s) { return s.category === 'Animations & Effects'; } },
    { id: 'beginner-kit', title: '🌱 Beginner Kit', match: function (s) { return String(s.difficulty || '').toLowerCase() === 'beginner'; } },
    { id: 'full-apps', title: '🌐 Full Apps & Pages', match: function (s) { return s.category === 'Full Mini Apps' || s.id.indexOf('full-') === 0 || s.id.indexOf('app-') === 0; } },
    { id: 'commerce-pack', title: '🛒 Commerce Pack', match: function (s) { return s.category === 'Commerce UI'; } },
    { id: 'advanced-lab', title: '⚡ Advanced Lab', match: function (s) { var d = String(s.difficulty || '').toLowerCase(); return d === 'advanced' || d === 'hard'; } }
  ];
  var activeCollection = null;

  function collectionById(id) {
    for (var i = 0; i < COLLECTIONS.length; i++) if (COLLECTIONS[i].id === id) return COLLECTIONS[i];
    return null;
  }
  function collectionCount(coll) {
    return SNIPPETS.filter(coll.match).length;
  }
  var FNV_SEED = function (s) {
    var h = 2166136261;
    for (var i = 0; i < String(s).length; i++) { h ^= String(s).charCodeAt(i); h = Math.imul(h, 16777619); }
    return (h >>> 0) % 100000;
  };

  function categories() {
    var seen = {}, out = ['All'];
    SNIPPETS.forEach(function (s) {
      if (!seen[s.category]) { seen[s.category] = 1; out.push(s.category); }
    });
    return out;
  }

  function matchesTech(s, tech) {
    if (tech === 'all') return true;
    return (s.stacks || []).indexOf(tech) >= 0;
  }

  function queryText(s) {
    return (s.title + ' ' + s.desc + ' ' + s.category + ' ' + (s.tags || []).join(' ') + ' ' + s.id)
      .toLowerCase();
  }

  function hasPreview(s) {
    return !!(s && (s.preview || s.hasPreview));
  }

  /* Lazy full-data loading: snippets.js is a light index; the heavy
     files/preview payloads live in data/<id>.json and are fetched on
     demand (open, quick-copy, download). */
  function ensureFull(s) {
    if (!s) return Promise.resolve(null);
    if (s.files) return Promise.resolve(s);
    if (s._fullPromise) return s._fullPromise;
    s._fullPromise = fetch('data/' + encodeURIComponent(s.id) + '.json')
      .then(function (r) {
        if (!r.ok) throw new Error('data load failed');
        return r.json();
      })
      .then(function (full) {
        s.files = full.files || [];
        s.preview = full.preview || null;
        s.howto = full.howto || '';
        return s;
      })
      .catch(function () {
        s.files = s.files || [];
        return s;
      });
    return s._fullPromise;
  }

  /* Smarter search: synonyms + small-edit-distance typo tolerance. */
  var SYNONYMS = {
    login: ['auth', 'signin', 'sign-in'],
    signin: ['login', 'auth'],
    signup: ['register', 'sign-up'],
    register: ['signup'],
    auth: ['login'],
    loader: ['spinner', 'loading', 'load'],
    spinner: ['loader'],
    js: ['javascript'],
    javascript: ['js'],
    ui: ['interface', 'component', 'components'],
    app: ['application', 'mini'],
    pic: ['image', 'photo', 'picture'],
    photo: ['image'],
    card: ['cards'],
    cards: ['card'],
    game: ['games', 'play'],
    games: ['game']
  };

  function editDistance(a, b) {
    var m = a.length, n = b.length;
    if (Math.abs(m - n) > 1) return 99;
    var prev = [];
    for (var j = 0; j <= n; j++) prev[j] = j;
    for (var i = 1; i <= m; i++) {
      var cur = [i];
      for (var k = 1; k <= n; k++) {
        cur[k] = Math.min(prev[k] + 1, cur[k - 1] + 1, prev[k - 1] + (a[i - 1] === b[k - 1] ? 0 : 1));
      }
      prev = cur;
    }
    return prev[n];
  }

  function tokenMatches(haystack, token) {
    if (haystack.indexOf(token) >= 0) return true;
    var syns = SYNONYMS[token] || [];
    for (var i = 0; i < syns.length; i++) {
      if (haystack.indexOf(syns[i]) >= 0) return true;
    }
    if (token.length >= 5) {
      var words = haystack.split(/[^a-z0-9]+/);
      for (var w = 0; w < words.length; w++) {
        if (words[w] && editDistance(token, words[w]) <= 1) return true;
      }
    }
    return false;
  }

  function matchesQuery(s, q) {
    if (!q) return true;
    var hay = queryText(s);
    return q.split(/\s+/).every(function (tok) { return tokenMatches(hay, tok); });
  }

  function searchScore(s, q) {
    if (!q) return 0;
    var title = String(s.title || '').toLowerCase();
    var tags = (s.tags || []).join(' ').toLowerCase();
    var cat = String(s.category || '').toLowerCase();
    var desc = String(s.desc || '').toLowerCase();
    var score = 0;
    if (title.indexOf(q) === 0) score += 40;
    if (title.indexOf(q) >= 0) score += 25;
    if (tags.indexOf(q) >= 0) score += 12;
    if (cat.indexOf(q) >= 0) score += 6;
    if (desc.indexOf(q) >= 0) score += 4;
    q.split(/\s+/).forEach(function (tok) {
      (SYNONYMS[tok] || []).forEach(function (syn) {
        if (title.indexOf(syn) >= 0) score += 15;
        else if (tags.indexOf(syn) >= 0) score += 8;
      });
    });
    return score;
  }

  function filteredSnippets() {
    var tech = $('techFilter').value;
    var diffEl = $('diffFilter');
    var diff = diffEl ? diffEl.value : 'all';
    var coll = activeCollection ? collectionById(activeCollection) : null;
    var list = SNIPPETS.filter(function (s) {
      if (activeCategory !== 'All' && s.category !== activeCategory) return false;
      if (!matchesTech(s, tech)) return false;
      if (diff !== 'all' && String(s.difficulty || '').toLowerCase() !== diff) return false;
      if (coll && !coll.match(s)) return false;
      if (viewMode === 'favorites' && !isFav(s.id)) return false;
      if (viewMode === 'recent' && store.recent.indexOf(s.id) < 0) return false;
      if (viewMode === 'beginner' && String(s.difficulty || '').toLowerCase() !== 'beginner') return false;
      if (viewMode === 'advanced') { var dd = String(s.difficulty || '').toLowerCase(); if (dd !== 'advanced' && dd !== 'hard') return false; }
      if (viewMode === 'previewable' && !hasPreview(s)) return false;
      if (query && !matchesQuery(s, query)) return false;
      return true;
    });
    if (viewMode === 'recent') {
      list.sort(function (a, b) { return store.recent.indexOf(a.id) - store.recent.indexOf(b.id); });
      return list;
    }
    var sort = $('sortSelect').value;
    list.sort(function (a, b) {
      if (query) {
        var sa = searchScore(a, query), sb = searchScore(b, query);
        if (sa !== sb) return sb - sa;
      }
      if (sort === 'popular') return copiesOf(b) - copiesOf(a);
      if (sort === 'az') return a.title.localeCompare(b.title);
      if (sort === 'newest') return SNIPPETS.indexOf(b) - SNIPPETS.indexOf(a);
      if (sort === 'favorites') {
        var fa2 = isFav(a.id) ? 0 : 1, fb2 = isFav(b.id) ? 0 : 1;
        if (fa2 !== fb2) return fa2 - fb2;
      }
      var fa = a.featured ? 0 : 1, fb = b.featured ? 0 : 1;
      if (fa !== fb) return fa - fb;
      return copiesOf(b) - copiesOf(a);
    });
    if (viewMode === 'trending') {
      list.sort(function (a, b) { return copiesOf(b) - copiesOf(a); });
      list = list.slice(0, 12);
    }
    return list;
  }

  function diffClass(d) {
    return 'diff-' + String(d || '').toLowerCase();
  }

  function renderChips() {
    var row = $('categoryChips');
    row.innerHTML = '';
    categories().forEach(function (cat) {
      var b = document.createElement('button');
      b.type = 'button';
      b.className = 'chip' + (activeCategory === cat ? ' active' : '');
      var count = cat === 'All' ? SNIPPETS.length
        : SNIPPETS.filter(function (s) { return s.category === cat; }).length;
      b.textContent = cat === 'All' ? 'All (' + count + ')' : cat + ' (' + count + ')';
      b.addEventListener('click', function () {
        activeCategory = cat;
        renderChips();
        renderGrid();
      });
      row.appendChild(b);
    });
  }

  function renderGrid(keepLimit) {
    if (!keepLimit) renderLimit = PAGE_SIZE;
    var grid = $('snippetGrid');
    var list = filteredSnippets();
    lastFilteredTotal = list.length;
    var shownList = list.slice(0, renderLimit);
    grid.innerHTML = '';
    $('emptyState').hidden = list.length > 0;
    var modeLabel = viewMode === 'trending' ? ' · Trending top 12' :
      viewMode === 'beginner' ? ' · Beginner Picks' :
      viewMode === 'advanced' ? ' · Advanced & Hard' :
      viewMode === 'favorites' ? ' · Your favorites' :
      viewMode === 'recent' ? ' · Recently viewed' :
      viewMode === 'previewable' ? ' · With live preview' : '';
    var collObj = activeCollection ? collectionById(activeCollection) : null;
    var collLabel = collObj ? ' · ' + collObj.title : '';
    $('resultNote').textContent = list.length
      ? 'Showing ' + shownList.length + ' of ' + list.length + ' snippet' + (list.length === 1 ? '' : 's') +
        (activeCategory !== 'All' ? ' in ' + activeCategory : '') +
        (query ? ' matching "' + query + '"' : '') + modeLabel + collLabel
      : '';
    var lmBtn = $('loadMoreBtn');
    if (lmBtn) {
      lmBtn.hidden = shownList.length >= list.length;
      lmBtn.textContent = 'Show more (' + shownList.length + ' / ' + list.length + ')';
    }
    var lmInfo = $('loadMoreInfo');
    if (lmInfo) lmInfo.textContent = list.length ? 'Showing ' + shownList.length + ' of ' + list.length + ' — filters load the rest instantly.' : '';

    shownList.forEach(function (s, idx) {
      var card = document.createElement('article');
      card.className = 'snip-card reveal-card';
      card.style.transitionDelay = Math.min(idx * 45, 360) + 'ms';

      var top = document.createElement('div');
      top.className = 'snip-top';
      var icon = document.createElement('div');
      icon.className = 'snip-icon';
      icon.textContent = s.icon || '💎';
      var titleWrap = document.createElement('div');
      var cat = document.createElement('div');
      cat.className = 'snip-cat';
      cat.textContent = s.category;
      var h = document.createElement('h3');
      h.className = 'snip-title';
      h.textContent = s.title;
      titleWrap.appendChild(cat);
      titleWrap.appendChild(h);
      top.appendChild(icon);
      top.appendChild(titleWrap);
      card.appendChild(top);

      var desc = document.createElement('p');
      desc.className = 'snip-desc';
      desc.textContent = s.desc;
      card.appendChild(desc);

      var tags = document.createElement('div');
      tags.className = 'snip-tags';
      var d = document.createElement('span');
      d.className = 'tag ' + diffClass(s.difficulty);
      d.textContent = s.difficulty;
      tags.appendChild(d);
      (s.tags || []).slice(0, 3).forEach(function (t) {
        var sp = document.createElement('span');
        sp.className = 'tag';
        sp.textContent = t;
        tags.appendChild(sp);
      });
      card.appendChild(tags);

      var foot = document.createElement('div');
      foot.className = 'snip-foot';
      var copies = document.createElement('span');
      copies.className = 'snip-copies';
      var b = document.createElement('b');
      b.textContent = copiesOf(s).toLocaleString('en-IN');
      copies.appendChild(document.createTextNode('📋 '));
      copies.appendChild(b);
      copies.appendChild(document.createTextNode(' copies'));

      var star = document.createElement('button');
      star.type = 'button';
      star.className = 'btn star-btn' + (isFav(s.id) ? ' on' : '');
      star.textContent = isFav(s.id) ? '★' : '☆';
      star.setAttribute('aria-label', 'Toggle favorite for ' + s.title);
      star.addEventListener('click', function () { toggleFav(s.id); });

      var quick = document.createElement('button');
      quick.type = 'button';
      quick.className = 'btn ghost quick-copy';
      quick.textContent = '📋 Copy';
      quick.setAttribute('aria-label', 'Quick copy all files for ' + s.title);
      quick.addEventListener('click', function () { quickCopySnippet(s, quick); });

      var open = document.createElement('button');
      open.type = 'button';
      open.className = 'btn primary';
      open.textContent = hasPreview(s) ? 'Preview & copy' : 'View code';
      open.addEventListener('click', function () { openDetail(s.id); });

      foot.appendChild(copies);
      foot.appendChild(star);
      foot.appendChild(quick);
      foot.appendChild(open);
      card.appendChild(foot);

      card.addEventListener('click', function (e) {
        if (e.target === card || e.target === desc || e.target === icon) openDetail(s.id);
      });

      grid.appendChild(card);
    });

    observeCards(grid);
  }

  var cardObserver = ('IntersectionObserver' in window) ? new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        cardObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.08, rootMargin: '0px 0px -30px 0px' }) : null;

  function observeCards(grid) {
    var cards = grid.querySelectorAll('.reveal-card');
    if (!cardObserver) {
      cards.forEach(function (c) { c.classList.add('visible'); });
      return;
    }
    cards.forEach(function (c) { cardObserver.observe(c); });
  }

  function quickCopySnippet(s, btn) {
    ensureFull(s).then(function (full) {
    var all = full.files.map(function (f) {
      return '===== ' + f.name + ' =====\n' + f.code;
    }).join('\n\n');
    copyText(all, '📋 Copied all files for “' + s.title + '”.');
    bumpCopies(s.id, 1);
    // Update just this card's count in place (re-rendering the whole
    // grid would destroy the button we want to flash feedback on).
    if (btn) {
      var card = btn.closest ? btn.closest('.snip-card') : null;
      var countEl = card ? card.querySelector('.snip-copies b') : null;
      if (countEl) countEl.textContent = copiesOf(s).toLocaleString('en-IN');
      btn.classList.add('copied');
      var old = btn.textContent;
      btn.textContent = '✓ Copied';
      setTimeout(function () {
        btn.classList.remove('copied');
        btn.textContent = old;
      }, 1400);
    }
    renderStats();
    });
  }

  function dailySnippet() {
    if (!SNIPPETS.length) return null;
    var now = new Date();
    var seed = now.getFullYear() * 372 + (now.getMonth() + 1) * 31 + now.getDate();
    return SNIPPETS[seed % SNIPPETS.length];
  }

  function renderDaily() {
    var s = dailySnippet();
    if (!s) return;
    $('dailyIcon').textContent = s.icon || '💎';
    $('dailyTitle').textContent = s.title;
    $('dailyDesc').textContent = s.desc;
    $('dailyOpen').onclick = function () { openDetail(s.id); };
  }

  function renderStats() {
    $('statSnippets').textContent = SNIPPETS.length;
    $('statCategories').textContent = categories().length - 1;
    var mine = 0;
    Object.keys(store.myCopies).forEach(function (k) { mine += Number(store.myCopies[k]) || 0; });
    $('statCopies').textContent = mine;
    $('statFavs').textContent = store.favorites.length;
    var navCount = $('navFavCount');
    if (navCount) navCount.textContent = store.favorites.length;
  }

  function isFav(id) { return store.favorites.indexOf(id) >= 0; }

  function recordRecent(id) {
    store.recent = [id].concat(store.recent.filter(function (r) { return r !== id; })).slice(0, 24);
    saveStore();
  }

  function toggleFav(id) {
    if (isFav(id)) {
      store.favorites = store.favorites.filter(function (f) { return f !== id; });
      showToast('Removed from favorites.');
    } else {
      store.favorites.push(id);
      showToast('⭐ Saved to your treasure chest.');
    }
    saveStore();
    renderGrid();
    renderFavs();
    renderStats();
    if (currentSnippet && currentSnippet.id === id) paintDetailStar();
  }

  function renderFavs() {
    var row = $('favRow');
    row.innerHTML = '';
    var favs = SNIPPETS.filter(function (s) { return isFav(s.id); });
    $('favEmpty').hidden = favs.length > 0;
    favs.forEach(function (s) {
      var chip = document.createElement('button');
      chip.type = 'button';
      chip.className = 'fav-chip';
      chip.innerHTML = '<span aria-hidden="true">' + escHtml(s.icon || '💎') + '</span><span></span><span class="x" aria-hidden="true">✕</span>';
      chip.children[1].textContent = s.title;
      chip.addEventListener('click', function (e) {
        if (e.target.classList.contains('x')) {
          toggleFav(s.id);
        } else {
          openDetail(s.id);
        }
      });
      row.appendChild(chip);
    });
  }

  /* ---------------- snippet request board ---------------- */

  var SEED_REQUESTS = [
    { id: 'seed-otp-timer', title: 'OTP login with resend timer', cat: 'Login & Auth', detail: '6-box OTP inputs, 30s countdown, resend button that disables until the timer ends.', votes: 214, ts: 1718000000000 },
    { id: 'seed-three-globe', title: 'Interactive 3D globe with clickable markers', cat: 'Animations & Effects', detail: 'Three.js globe, hover markers pop info cards, smooth drag rotation.', votes: 187, ts: 1719000000000 },
    { id: 'seed-saas-dashboard', title: 'Dark SaaS analytics dashboard with live charts', cat: 'UI Components', detail: 'Sidebar, KPI cards, animated line chart and a searchable customers table.', votes: 171, ts: 1720000000000 },
    { id: 'seed-razorpay-ui', title: 'Razorpay-style checkout page (UPI + cards)', cat: 'Commerce UI', detail: 'Payment method tabs, amount summary, processing state and success screen.', votes: 158, ts: 1721000000000 },
    { id: 'seed-racing-game', title: 'Top-down racing game with laps and rivals', cat: 'Games & Fun', detail: 'Canvas racer: steering physics, rival cars, lap timer and minimap.', votes: 143, ts: 1722000000000 },
    { id: 'seed-notion-editor', title: 'Notion-style block editor basics', cat: 'Developer Tools', detail: 'Slash menu, heading/bullet blocks, drag handles and localStorage saving.', votes: 121, ts: 1723000000000 }
  ];

  function allRequests() {
    var list = SEED_REQUESTS.map(function (r) {
      var voted = store.requestVotes.indexOf(r.id) >= 0;
      return { id: r.id, title: r.title, cat: r.cat, detail: r.detail, votes: r.votes + (voted ? 1 : 0), ts: r.ts, mine: false, voted: voted };
    });
    store.requests.forEach(function (r) {
      list.push({ id: r.id, title: r.title, cat: r.cat, detail: r.detail || '', votes: r.votes, ts: r.ts, mine: true, voted: store.requestVotes.indexOf(r.id) >= 0 });
    });
    list.sort(function (a, b) { return (b.votes - a.votes) || (b.ts - a.ts); });
    return list;
  }

  function voteRequest(id) {
    var idx = store.requestVotes.indexOf(id);
    var mine = null;
    store.requests.forEach(function (r) { if (r.id === id) mine = r; });
    if (idx >= 0) {
      store.requestVotes.splice(idx, 1);
      if (mine) mine.votes = Math.max(0, mine.votes - 1);
    } else {
      store.requestVotes.push(id);
      if (mine) mine.votes += 1;
    }
    saveStore();
    renderRequests();
  }

  function renderRequests() {
    var listEl = $('requestList');
    if (!listEl) return;
    var all = allRequests();
    listEl.innerHTML = '';
    var emptyEl = $('reqEmpty');
    if (emptyEl) emptyEl.hidden = all.length > 0;
    all.forEach(function (r) {
      var row = document.createElement('div');
      row.className = 'request-row';

      var voteBtn = document.createElement('button');
      voteBtn.type = 'button';
      voteBtn.className = 'req-vote' + (r.voted ? ' voted' : '');
      voteBtn.innerHTML = '<span aria-hidden="true">▲</span><b></b>';
      voteBtn.children[1].textContent = r.votes;
      voteBtn.title = r.voted ? 'Remove your vote' : 'Vote for this request';
      voteBtn.addEventListener('click', function () { voteRequest(r.id); });

      var main = document.createElement('div');
      main.className = 'req-main';
      var title = document.createElement('div');
      title.className = 'req-title';
      title.textContent = r.title;
      var meta = document.createElement('div');
      meta.className = 'req-meta';
      var catTag = document.createElement('span');
      catTag.className = 'tag';
      catTag.textContent = r.cat;
      meta.appendChild(catTag);
      if (r.mine) {
        var mineTag = document.createElement('span');
        mineTag.className = 'tag req-mine';
        mineTag.textContent = 'Yours';
        meta.appendChild(mineTag);
      }
      main.appendChild(title);
      main.appendChild(meta);
      if (r.detail) {
        var det = document.createElement('p');
        det.className = 'req-detail';
        det.textContent = r.detail;
        main.appendChild(det);
      }

      var issueBtn = document.createElement('button');
      issueBtn.type = 'button';
      issueBtn.className = 'btn ghost small req-issue';
      issueBtn.textContent = 'GitHub issue text';
      issueBtn.title = 'Copy this request as a GitHub issue';
      issueBtn.addEventListener('click', function () {
        var md = '### Snippet request: ' + r.title + '\n\n**Category:** ' + r.cat + '\n\n' + (r.detail || '—') + '\n\n_Requested via the CodeKhazana board (' + r.votes + ' votes)._';
        copyText(md, 'Issue text copied — paste it into a GitHub issue.');
      });

      row.appendChild(voteBtn);
      row.appendChild(main);
      row.appendChild(issueBtn);
      listEl.appendChild(row);
    });
  }

  (function initRequestBoard() {
    var form = $('requestForm');
    if (!form) return;
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var titleEl = $('reqTitle');
      var title = titleEl.value.trim();
      if (title.length < 3) { showToast('Give your request a short title first.'); titleEl.focus(); return; }
      var id = 'mine-' + Date.now();
      store.requests.push({
        id: id,
        title: title,
        cat: $('reqCat').value,
        detail: $('reqDetail').value.trim(),
        votes: 1,
        ts: Date.now()
      });
      if (store.requestVotes.indexOf(id) < 0) store.requestVotes.push(id);
      saveStore();
      $('reqDetail').value = '';
      titleEl.value = '';
      renderRequests();
      showToast('Request added — thanks! It now appears on the board.');
    });
  })();

  /* ---------------- learning paths ---------------- */

  var PATHS = [
    { id: 'js-essentials', icon: '⚡', title: 'JavaScript Essentials', desc: 'Core interactive patterns every frontend dev reaches for daily.', steps: ['counter', 'debounce', 'live-search', 'infinite-scroll', 'countdown-timer'] },
    { id: 'ui-design', icon: '🎨', title: 'UI & Web Design', desc: 'From first login page to a full dashboard — layout fundamentals.', steps: ['login-glass', 'navbar', 'hero', 'dashboard', 'pricing'] },
    { id: 'backend-apis', icon: '🛠️', title: 'Backend & APIs', desc: 'Pagination, CRUD, MongoDB and JWT auth — a real API, step by step.', steps: ['pagination-api', 'express-api', 'mongo-crud', 'jwt-auth', 'backend-auth-fullstack'] },
    { id: 'build-apps', icon: '📦', title: 'Build Games & Apps', desc: 'Ship five complete mini-apps, from todo lists to canvas games.', steps: ['todo-app', 'pomodoro-timer', 'kanban-board', 'snake-game', 'memory-game'] },
    { id: 'advanced-algorithms', icon: '🧠', title: 'Advanced Algorithms', desc: 'Hard-mode CS: partitioning, graphs, DP and balanced trees.', steps: ['adv-quickselect', 'algo-dijkstra', 'algo-knapsack-01', 'hard-bellman-ford', 'hard-avl-insert', 'hard-miller-rabin'] }
  ];
  var expandedPath = null;

  function pathDoneList(pid) {
    return (store.pathDone && Array.isArray(store.pathDone[pid])) ? store.pathDone[pid] : [];
  }

  function togglePathStep(pid, sid) {
    if (!store.pathDone) store.pathDone = {};
    var list = pathDoneList(pid).slice();
    var idx = list.indexOf(sid);
    if (idx >= 0) list.splice(idx, 1); else list.push(sid);
    store.pathDone[pid] = list;
    saveStore();
    renderPaths();
  }

  function renderPaths() {
    var grid = $('pathGrid');
    if (!grid) return;
    grid.innerHTML = '';
    PATHS.forEach(function (p) {
      var done = pathDoneList(p.id);
      var card = document.createElement('div');
      card.className = 'path-card';

      var head = document.createElement('div');
      head.className = 'path-head';
      var icon = document.createElement('span');
      icon.className = 'path-icon';
      icon.textContent = p.icon;
      var headMain = document.createElement('div');
      var h3 = document.createElement('h3');
      h3.textContent = p.title;
      var desc = document.createElement('p');
      desc.textContent = p.desc;
      headMain.appendChild(h3);
      headMain.appendChild(desc);
      head.appendChild(icon);
      head.appendChild(headMain);
      card.appendChild(head);

      var prog = document.createElement('div');
      prog.className = 'path-progress';
      var bar = document.createElement('div');
      bar.className = 'path-progress-bar';
      var fill = document.createElement('div');
      fill.className = 'path-progress-fill';
      fill.style.width = (p.steps.length ? (done.length / p.steps.length) * 100 : 0) + '%';
      bar.appendChild(fill);
      var progText = document.createElement('span');
      progText.textContent = done.length + ' / ' + p.steps.length + ' done';
      prog.appendChild(bar);
      prog.appendChild(progText);
      card.appendChild(prog);

      var isOpen = expandedPath === p.id;
      var stepsWrap = document.createElement('div');
      stepsWrap.className = 'path-steps';
      if (!isOpen) stepsWrap.hidden = true;
      p.steps.forEach(function (sid, i) {
        var snip = findSnippet(sid);
        if (!snip) return;
        var row = document.createElement('div');
        row.className = 'path-step' + (done.indexOf(sid) >= 0 ? ' done' : '');
        var check = document.createElement('button');
        check.type = 'button';
        check.className = 'path-check' + (done.indexOf(sid) >= 0 ? ' on' : '');
        check.textContent = done.indexOf(sid) >= 0 ? '✓' : '○';
        check.title = 'Mark step done';
        check.addEventListener('click', function () { togglePathStep(p.id, sid); });
        var openBtn = document.createElement('button');
        openBtn.type = 'button';
        openBtn.className = 'path-open';
        openBtn.innerHTML = '<span class="path-num">' + (i + 1) + '</span><span class="path-step-title"></span><span class="tag ' + diffClass(snip.difficulty) + '"></span>';
        openBtn.children[1].textContent = snip.title;
        openBtn.children[2].textContent = snip.difficulty;
        openBtn.addEventListener('click', function () { openDetail(sid); });
        row.appendChild(check);
        row.appendChild(openBtn);
        stepsWrap.appendChild(row);
      });
      card.appendChild(stepsWrap);

      var toggle = document.createElement('button');
      toggle.type = 'button';
      toggle.className = 'btn ghost small path-toggle';
      toggle.textContent = isOpen ? 'Hide steps' : 'View steps';
      toggle.addEventListener('click', function () {
        expandedPath = expandedPath === p.id ? null : p.id;
        renderPaths();
      });
      card.appendChild(toggle);
      grid.appendChild(card);
    });
  }

  /* ---------------- quiz mode ---------------- */

  var QUIZ_TIME = 20;
  var quiz = { active: false, qs: [], idx: 0, score: 0, timer: null, timeLeft: QUIZ_TIME, answered: false, missed: [], correctIndex: -1 };

  function shuffleArr(arr) {
    var a = arr.slice();
    for (var i = a.length - 1; i > 0; i--) {
      var j = Math.floor(Math.random() * (i + 1));
      var t = a[i]; a[i] = a[j]; a[j] = t;
    }
    return a;
  }

  function sampleOthers(pool, self, keyFn, count) {
    var seen = {}, out = [];
    var others = shuffleArr(pool.filter(function (s) { return s.id !== self.id; }));
    for (var i = 0; i < others.length && out.length < count; i++) {
      var v = keyFn(others[i]);
      if (v && !seen[v]) { seen[v] = 1; out.push(v); }
    }
    return out;
  }

  function buildQuiz(cat, count) {
    var pool = SNIPPETS.filter(function (s) { return !cat || cat === 'All' || s.category === cat; });
    if (pool.length < 4) pool = SNIPPETS.slice();
    var chosen = shuffleArr(pool).slice(0, Math.min(count, pool.length));
    return chosen.map(function (snip) {
      var type = Math.floor(Math.random() * 3);
      var question, options, correctText;
      if (type === 1) {
        question = '“' + snip.title + '” lives in which category?';
        correctText = snip.category;
        options = [correctText].concat(sampleOthers(SNIPPETS, snip, function (s) { return s.category; }, 3));
      } else if (type === 2 && snip.tags && snip.tags.length) {
        var tag = snip.tags[Math.floor(Math.random() * snip.tags.length)];
        question = 'Which tag belongs to “' + snip.title + '”?';
        correctText = tag;
        options = [correctText].concat(sampleOthers(SNIPPETS, snip, function (s) {
          if (!s.tags || !s.tags.length) return null;
          var t2 = s.tags[Math.floor(Math.random() * s.tags.length)];
          return snip.tags.indexOf(t2) >= 0 ? null : t2;
        }, 3));
      } else {
        question = 'Which snippet is this?';
        correctText = snip.title;
        question = 'Which snippet matches this description?\n“' + snip.desc + '”';
        options = [correctText].concat(sampleOthers(SNIPPETS, snip, function (s) { return s.title; }, 3));
      }
      options = shuffleArr(options);
      return {
        snippetId: snip.id,
        question: question,
        options: options,
        correctIndex: options.indexOf(correctText),
        explain: '“' + snip.title + '” (' + snip.category + ') — ' + snip.desc
      };
    });
  }

  function quizStopTimer() {
    if (quiz.timer) { clearInterval(quiz.timer); quiz.timer = null; }
  }

  function quizStartTimer() {
    quizStopTimer();
    quiz.timeLeft = QUIZ_TIME;
    var bar = $('quizTimerBar');
    if (bar) bar.style.width = '100%';
    quiz.timer = setInterval(function () {
      quiz.timeLeft -= 0.1;
      if (bar) bar.style.width = Math.max(0, (quiz.timeLeft / QUIZ_TIME) * 100) + '%';
      if (quiz.timeLeft <= 0) quizTimeout();
    }, 100);
  }

  function quizRenderQuestion() {
    var q = quiz.qs[quiz.idx];
    if (!q) return;
    quiz.answered = false;
    quiz.correctIndex = q.correctIndex;
    $('quizProgress').textContent = 'Question ' + (quiz.idx + 1) + ' of ' + quiz.qs.length;
    $('quizScore').textContent = 'Score ' + quiz.score;
    $('quizQuestion').textContent = q.question;
    var box = $('quizOptions');
    box.innerHTML = '';
    q.options.forEach(function (opt, i) {
      var b = document.createElement('button');
      b.type = 'button';
      b.className = 'quiz-opt';
      b.textContent = opt;
      b.addEventListener('click', function () { quizAnswer(i); });
      box.appendChild(b);
    });
    $('quizExplain').hidden = true;
    $('quizNextBtn').hidden = true;
    quizStartTimer();
  }

  function quizReveal(chosenIdx, timedOut) {
    quiz.answered = true;
    quizStopTimer();
    var q = quiz.qs[quiz.idx];
    var btns = $('quizOptions').children;
    for (var i = 0; i < btns.length; i++) {
      btns[i].disabled = true;
      if (i === q.correctIndex) btns[i].classList.add('correct');
      else if (i === chosenIdx) btns[i].classList.add('wrong');
    }
    var isCorrect = chosenIdx === q.correctIndex;
    if (isCorrect) quiz.score += 1;
    else quiz.missed.push(q);
    $('quizScore').textContent = 'Score ' + quiz.score;
    var ex = $('quizExplain');
    ex.hidden = false;
    ex.textContent = (timedOut ? 'Time up! ' : isCorrect ? 'Correct! ' : 'Not quite. ') + q.explain;
    ex.className = 'quiz-explain ' + (isCorrect ? 'ok' : 'bad');
    $('quizNextBtn').hidden = false;
    $('quizNextBtn').textContent = quiz.idx >= quiz.qs.length - 1 ? 'See results →' : 'Next →';
  }

  function quizAnswer(i) {
    if (quiz.answered || !quiz.active) return;
    quizReveal(i, false);
  }

  function quizTimeout() {
    if (quiz.answered || !quiz.active) return;
    quizReveal(-1, true);
  }

  function quizFinish() {
    quiz.active = false;
    quizStopTimer();
    $('quizPlay').hidden = true;
    $('quizEnd').hidden = false;
    var total = quiz.qs.length;
    var pct = total ? Math.round((quiz.score / total) * 100) : 0;
    var isBest = quiz.score > (store.quizBest || 0);
    if (isBest) { store.quizBest = quiz.score; saveStore(); }
    $('quizFinal').textContent = 'You scored ' + quiz.score + ' / ' + total + ' (' + pct + '%)' + (isBest && total > 0 ? ' — new best!' : '');
    $('quizFinalSub').textContent = 'Best score: ' + store.quizBest + (quiz.missed.length ? ' · Review the ones you missed below — open them to learn.' : ' · Perfect — every answer right!');
    var rev = $('quizReview');
    rev.innerHTML = '';
    quiz.missed.forEach(function (q) {
      var row = document.createElement('div');
      row.className = 'quiz-review-row';
      var txt = document.createElement('span');
      txt.textContent = q.question.replace(/\n/g, ' ') + ' → ' + q.options[q.correctIndex];
      var openBtn = document.createElement('button');
      openBtn.type = 'button';
      openBtn.className = 'btn ghost small';
      openBtn.textContent = 'Open snippet';
      openBtn.addEventListener('click', function () { openDetail(q.snippetId); });
      row.appendChild(txt);
      row.appendChild(openBtn);
      rev.appendChild(row);
    });
    quizRenderBest();
  }

  function quizRenderBest() {
    var el = $('quizBest');
    if (el) el.textContent = store.quizBest ? 'Best: ' + store.quizBest : '';
  }

  function initQuiz() {
    var catSel = $('quizCat');
    if (!catSel) return;
    categories().forEach(function (c) {
      var o = document.createElement('option');
      o.value = c;
      o.textContent = c === 'All' ? 'All categories' : c;
      catSel.appendChild(o);
    });
    quizRenderBest();
    $('quizStartBtn').addEventListener('click', function () { quizStart(); });
    $('quizAgainBtn').addEventListener('click', function () {
      $('quizEnd').hidden = true;
      $('quizSetup').hidden = false;
    });
    $('quizNextBtn').addEventListener('click', function () {
      quiz.idx += 1;
      if (quiz.idx >= quiz.qs.length) quizFinish();
      else quizRenderQuestion();
    });
  }

  function quizStart() {
    var cat = $('quizCat').value;
    var count = parseInt($('quizCount').value, 10) || 10;
    quiz.qs = buildQuiz(cat, count);
    if (!quiz.qs.length) return;
    quiz.idx = 0;
    quiz.score = 0;
    quiz.missed = [];
    quiz.active = true;
    $('quizSetup').hidden = true;
    $('quizEnd').hidden = true;
    $('quizPlay').hidden = false;
    quizRenderQuestion();
  }

  /* ---------------- collections (packs) ---------------- */

  function renderCollections() {
    var row = $('collectionChips');
    if (!row) return;
    row.innerHTML = '';
    COLLECTIONS.forEach(function (coll) {
      var b = document.createElement('button');
      b.type = 'button';
      b.className = 'chip' + (activeCollection === coll.id ? ' active' : '');
      b.textContent = coll.title + ' (' + collectionCount(coll) + ')';
      b.addEventListener('click', function () {
        setCollection(activeCollection === coll.id ? null : coll.id);
      });
      row.appendChild(b);
    });
    var btn = $('packDownloadBtn');
    if (btn) {
      var active = collectionById(activeCollection);
      btn.hidden = !active;
      if (active) btn.textContent = '⬇ Download ' + active.title.replace(/^\S+\s/, '') + ' ZIP (' + collectionCount(active) + ')';
    }
  }

  function setCollection(id) {
    activeCollection = id || null;
    renderCollections();
    renderGrid();
  }

  function downloadPack() {
    var coll = collectionById(activeCollection);
    if (!coll) return;
    var list = SNIPPETS.filter(coll.match);
    showToast('Preparing ' + coll.title + ' (' + list.length + ' snippets)…');
    Promise.all(list.map(function (s) { return ensureFull(s); })).then(function () {
      return loadJsZip().then(function (JSZipLib) {
        var zip = new JSZipLib();
        var root = zip.folder(coll.id);
        var lines = [coll.title, '', 'Snippets in this pack:'];
        list.forEach(function (s) {
          var folder = root.folder(s.id);
          (s.files || []).forEach(function (f) { folder.file(f.name, f.code); });
          folder.file('HOW-TO-USE.txt', s.title + '\n' + (s.howto || '') + '\n');
          lines.push('- ' + s.title + ' (' + s.category + ')');
        });
        root.file('PACK-README.txt', lines.join('\n') + '\n\nFree to use in any project.\n');
        return zip.generateAsync({ type: 'blob' });
      });
    }).then(function (blob) {
      downloadBlob(blob, coll.id + '.zip');
      showToast('Downloaded ' + coll.title + ' ✓');
    }).catch(function () {
      showToast('Pack download failed — check connection and retry.');
    });
  }

  var packBtnEl = $('packDownloadBtn');
  if (packBtnEl) packBtnEl.addEventListener('click', downloadPack);

  /* Favorites export / import (JSON) */
  var favExportBtn = $('favExportBtn');
  if (favExportBtn) {
    favExportBtn.addEventListener('click', function () {
      var data = JSON.stringify({ app: 'CodeKhazana', version: 1, favorites: store.favorites }, null, 2);
      downloadBlob(new Blob([data], { type: 'application/json' }), 'codekhazana-favorites.json');
      showToast('Exported ' + store.favorites.length + ' favorite(s).');
    });
  }
  var favImportInput = $('favImportInput');
  if (favImportInput) {
    favImportInput.addEventListener('change', function () {
      var file = this.files && this.files[0];
      if (!file) return;
      var reader = new FileReader();
      reader.onload = function () {
        try {
          var parsed = JSON.parse(reader.result);
          var ids = Array.isArray(parsed) ? parsed : (parsed.favorites || []);
          var valid = ids.filter(function (id) { return !!findSnippet(id); });
          valid.forEach(function (id) {
            if (store.favorites.indexOf(id) < 0) store.favorites.push(id);
          });
          saveStore();
          renderGrid();
          renderFavs();
          renderStats();
          showToast('Imported favorites ✓ (' + store.favorites.length + ' total)');
        } catch (e) {
          showToast('That file is not a valid favorites export.');
        }
      };
      reader.readAsText(file);
      this.value = '';
    });
  }

  /* ---------------- detail modal ---------------- */

  var currentSnippet = null;
  var currentFileIdx = 0;
  var currentView = 'preview';
  var currentDevice = 'desktop';
  var editing = false;

  function findSnippet(id) {
    for (var i = 0; i < SNIPPETS.length; i++) if (SNIPPETS[i].id === id) return SNIPPETS[i];
    return null;
  }

  function paintDetailStar() {
    if (!currentSnippet) return;
    var on = isFav(currentSnippet.id);
    var btn = $('detailStar');
    btn.textContent = on ? '★ Starred' : '☆ Star';
    btn.classList.toggle('on', on);
  }

  function renderRelated() {
    var box = $('relatedBox');
    var row = $('relatedRow');
    if (!box || !row || !currentSnippet) {
      if (box) box.hidden = true;
      return;
    }
    var related = SNIPPETS.filter(function (s) {
      return s.id !== currentSnippet.id &&
        (s.category === currentSnippet.category ||
          (s.tags || []).some(function (t) {
            return (currentSnippet.tags || []).indexOf(t) >= 0;
          }));
    });
    related.sort(function (a, b) {
      var at = a.category === currentSnippet.category ? 0 : 1;
      var bt = b.category === currentSnippet.category ? 0 : 1;
      if (at !== bt) return at - bt;
      return copiesOf(b) - copiesOf(a);
    });
    related = related.slice(0, 4);
    box.hidden = related.length === 0;
    row.innerHTML = '';
    related.forEach(function (s) {
      var b = document.createElement('button');
      b.type = 'button';
      b.className = 'related-chip';
      b.textContent = (s.icon || '💎') + ' ' + s.title;
      b.addEventListener('click', function () { openDetail(s.id); });
      row.appendChild(b);
    });
  }

  function setDevice(device) {
    currentDevice = device;
    document.querySelectorAll('.device-btn').forEach(function (b) {
      b.classList.toggle('active', b.getAttribute('data-device') === device);
    });
    var wrap = $('previewWrap');
    if (wrap) wrap.classList.toggle('mobile-mode', device === 'mobile');
  }

  function setView(view) {
    currentView = view;
    document.querySelectorAll('.dtab').forEach(function (t) {
      t.classList.toggle('active', t.getAttribute('data-view') === view);
    });
    var hasPrev = hasPreview(currentSnippet);
    $('previewPane').hidden = !(view === 'preview' && hasPrev);
    $('codePane').hidden = !(view === 'code' || !hasPrev);
  }

  function paintFileTabs() {
    var tabs = $('fileTabs');
    tabs.innerHTML = '';
    if (!currentSnippet) return;
    currentSnippet.files.forEach(function (f, idx) {
      var b = document.createElement('button');
      b.type = 'button';
      b.className = 'ftab' + (idx === currentFileIdx ? ' active' : '');
      b.textContent = f.name;
      b.addEventListener('click', function () {
        syncEditor();
        currentFileIdx = idx;
        paintFileTabs();
        paintCode();
      });
      tabs.appendChild(b);
    });
  }

  function syncEditor() {
    if (editing && currentSnippet && currentSnippet.files && currentSnippet.files[currentFileIdx]) {
      currentSnippet.files[currentFileIdx].code = $('codeEditor').value;
    }
  }

  function buildDoc(s) {
    if (!s || !s.files) return s ? s.preview : null;
    var html = '', css = '', js = '';
    s.files.forEach(function (f) {
      if (f.lang === 'css' || f.name === 'style.css') css = f.code;
      else if (f.lang === 'js' || f.name === 'script.js') js = f.code;
      else if (f.lang === 'html' || f.name === 'index.html') html = f.code;
    });
    if (!html) return s.preview || null;
    return '<!DOCTYPE html><html lang="en"><head><meta charset="UTF-8"><style>' + css + '</style></head><body>' + html +
      (js ? '<script>' + js + '</' + 'script>' : '') + '</body></html>';
  }

  function paintCode() {
    if (!currentSnippet || !currentSnippet.files.length) return;
    var f = currentSnippet.files[currentFileIdx];
    $('codeFilename').textContent = f.name;
    var pre = document.querySelector('.code-block');
    var ed = $('codeEditor');
    var rb = $('rerunBtn');
    var eb = $('editToggleBtn');
    if (editing) {
      if (ed) { ed.value = f.code; ed.hidden = false; }
      if (pre) pre.hidden = true;
      if (rb) rb.hidden = !hasPreview(currentSnippet);
      if (eb) eb.textContent = '✎ Done editing';
    } else {
      $('codeBlock').textContent = f.code;
      if (ed) ed.hidden = true;
      if (pre) pre.hidden = false;
      if (rb) rb.hidden = true;
      if (eb) eb.textContent = '✎ Edit';
    }
  }

  function openDetail(id) {
    var s = findSnippet(id);
    if (!s) return;
    currentSnippet = s;
    currentFileIdx = 0;
    editing = false;
    recordRecent(s.id);

    $('detailKicker').textContent = s.category + ' · ' + s.difficulty;
    $('detailTitle').textContent = s.title;
    $('detailDesc').textContent = s.desc;

    var meta = $('detailMeta');
    meta.innerHTML = '';
    var copies = document.createElement('span');
    copies.className = 'tag';
    copies.textContent = '📋 ' + copiesOf(s).toLocaleString('en-IN') + ' copies';
    meta.appendChild(copies);
    (s.tags || []).forEach(function (t) {
      var sp = document.createElement('span');
      sp.className = 'tag';
      sp.textContent = t;
      meta.appendChild(sp);
    });
    (s.stacks || []).forEach(function (st) {
      var sp = document.createElement('span');
      sp.className = 'tag';
      sp.textContent = st.toUpperCase();
      meta.appendChild(sp);
    });

    paintDetailStar();
    var noteEl = $('noteInput');
    if (noteEl) noteEl.value = store.notes[s.id] || '';

    ensureFull(s).then(function () {
      if (currentSnippet !== s) return;
      $('detailHowto').textContent = s.howto || '';
      paintFileTabs();
      paintCode();
      renderRelated();
      var frame = $('previewFrame');
      if (s.preview) {
        frame.style.height = (s.previewHeight || 520) + 'px';
        frame.srcdoc = s.preview;
      } else {
        frame.removeAttribute('srcdoc');
      }
      setView(hasPreview(s) ? 'preview' : 'code');
      $('detailBackdrop').hidden = false;
      document.body.style.overflow = 'hidden';
      try { history.replaceState(null, '', '?snippet=' + encodeURIComponent(s.id)); } catch (e) { /* ignore */ }
      $('detailClose').focus();
    });
  }

  function closeDetail() {
    $('detailBackdrop').hidden = true;
    document.body.style.overflow = '';
    var frame = $('previewFrame');
    frame.removeAttribute('srcdoc');
    try { history.replaceState(null, '', window.location.pathname); } catch (e) { /* ignore */ }
    currentSnippet = null;
  }

  $('detailClose').addEventListener('click', closeDetail);
  $('detailBackdrop').addEventListener('click', function (e) {
    if (e.target === $('detailBackdrop')) closeDetail();
  });

  document.querySelectorAll('.dtab').forEach(function (t) {
    t.addEventListener('click', function () { setView(t.getAttribute('data-view')); });
  });

  document.querySelectorAll('.device-btn').forEach(function (b) {
    b.addEventListener('click', function () { setDevice(b.getAttribute('data-device')); });
  });

  $('detailStar').addEventListener('click', function () {
    if (currentSnippet) toggleFav(currentSnippet.id);
  });

  var noteInputEl = $('noteInput');
  if (noteInputEl) {
    noteInputEl.addEventListener('input', function () {
      if (!currentSnippet) return;
      store.notes[currentSnippet.id] = noteInputEl.value;
      saveStore();
    });
  }

  var editToggleBtn = $('editToggleBtn');
  if (editToggleBtn) {
    editToggleBtn.addEventListener('click', function () {
      if (editing) syncEditor();
      editing = !editing;
      paintCode();
    });
  }
  var rerunBtn = $('rerunBtn');
  if (rerunBtn) {
    rerunBtn.addEventListener('click', function () {
      if (!currentSnippet) return;
      syncEditor();
      var doc = buildDoc(currentSnippet);
      if (!doc) { showToast('Nothing to rerun for this snippet.'); return; }
      var frame = $('previewFrame');
      frame.style.height = (currentSnippet.previewHeight || 520) + 'px';
      frame.srcdoc = doc;
      setView('preview');
      showToast('▶ Preview rerun with your edits.');
    });
  }

  function bumpCopies(id, n) {
    store.myCopies[id] = (Number(store.myCopies[id]) || 0) + (n || 1);
    saveStore();
    renderStats();
  }

  $('copyFileBtn').addEventListener('click', function () {
    var btn = $('copyFileBtn');
    if (!currentSnippet) return;
    syncEditor();
    var f = currentSnippet.files[currentFileIdx];
    copyText(f.code, 'Copied ' + f.name + ' — paste it into your project.');
    bumpCopies(currentSnippet.id, 1);
    renderGrid();
    if (btn) {
      btn.classList.add('copied');
      var old = btn.textContent;
      btn.textContent = '✓ Copied!';
      setTimeout(function () { btn.classList.remove('copied'); btn.textContent = old; }, 1400);
    }
    launchConfetti();
  });

  $('copyAllBtn').addEventListener('click', function () {
    if (!currentSnippet) return;
    syncEditor();
    var all = currentSnippet.files.map(function (f) {
      return '===== ' + f.name + ' =====\n' + f.code;
    }).join('\n\n');
    copyText(all, 'Copied all ' + currentSnippet.files.length + ' files.');
    bumpCopies(currentSnippet.id, 1);
    renderGrid();
    launchConfetti();
  });

  /* ---------------- download (files + ZIP via JSZip CDN) ---------------- */

  var jszipPromise = null;
  function loadJsZip() {

    if (window.JSZip) return Promise.resolve(window.JSZip);
    if (!jszipPromise) {
      jszipPromise = new Promise(function (resolve, reject) {
        var s = document.createElement('script');
        s.src = 'https://cdn.jsdelivr.net/npm/jszip@3.10.1/dist/jszip.min.js';
        s.onload = function () { resolve(window.JSZip); };
        s.onerror = function () { reject(new Error('Could not load the ZIP library.')); };
        document.head.appendChild(s);
      });
    }
    return jszipPromise;
  }

  function downloadBlob(blob, filename) {
    var url = URL.createObjectURL(blob);
    var a = document.createElement('a');
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(function () { URL.revokeObjectURL(url); }, 4000);
  }

  function downloadSnippet(s) {
    ensureFull(s).then(function () {
    loadJsZip().then(function (JSZipLib) {
      var zip = new JSZipLib();
      s.files.forEach(function (f) { zip.file(f.name, f.code); });
      zip.file('HOW-TO-USE.txt', s.title + '\n' + (s.howto || '') + '\n\nFrom CodeKhazana — free to use in any project.\n');
      return zip.generateAsync({ type: 'blob' });
    }).then(function (blob) {
      downloadBlob(blob, s.id + '.zip');
      bumpCopies(s.id, 1);
      renderGrid();
      showToast('Downloaded ' + s.id + '.zip — unzip and go. 💎');
    }).catch(function () {
      // Fallback: download files one by one.
      s.files.forEach(function (f) {
        downloadBlob(new Blob([f.code], { type: 'text/plain' }), f.name);
      });
      bumpCopies(s.id, 1);
      showToast('ZIP library unavailable — downloaded files individually.');
    });
    });
  }

  $('detailDownload').addEventListener('click', function () {
    if (currentSnippet) downloadSnippet(currentSnippet);
  });

  /* ---------------- search palette (Ctrl+K) ---------------- */

  function paletteSearch(q) {
    q = (q || '').trim().toLowerCase();
    return SNIPPETS.filter(function (s) {
      return !q || matchesQuery(s, q);
    }).slice(0, 8);
  }

  function renderPalette() {
    paletteActiveIdx = 0;
    var box = $('paletteResults');
    var results = paletteSearch($('paletteInput').value);
    box.innerHTML = '';
    if (!results.length) {
      var p = document.createElement('p');
      p.className = 'palette-empty';
      p.textContent = 'No snippets match that search.';
      box.appendChild(p);
      return;
    }
    results.forEach(function (s) {
      var b = document.createElement('button');
      b.type = 'button';
      b.className = 'palette-item';
      b.innerHTML = '<span class="pi-icon" aria-hidden="true"></span><span class="pi-main"><span class="pi-title"></span><span class="pi-sub"></span></span><span aria-hidden="true">↵</span>';
      b.children[0].textContent = s.icon || '💎';
      b.querySelector('.pi-title').textContent = s.title;
      b.querySelector('.pi-sub').textContent = s.category + ' · ' + s.difficulty + ' · 📋 ' + copiesOf(s).toLocaleString('en-IN');
      b.addEventListener('click', function () {
        closePalette();
        openDetail(s.id);
      });
      if (box.children.length === 0) b.classList.add('active');
      box.appendChild(b);
    });
  }

  function openPalette() {
    $('paletteBackdrop').hidden = false;
    renderPalette();
    var input = $('paletteInput');
    input.value = '';
    renderPalette();
    input.focus();
  }

  function closePalette() {
    $('paletteBackdrop').hidden = true;
  }

  $('searchLaunch').addEventListener('click', openPalette);
  $('paletteBackdrop').addEventListener('click', function (e) {
    if (e.target === $('paletteBackdrop')) closePalette();
  });
  $('paletteInput').addEventListener('input', renderPalette);

  var paletteActiveIdx = 0;
  function paletteButtons() {
    return Array.prototype.slice.call(document.querySelectorAll('#paletteResults .palette-item'));
  }
  function paintPaletteActive() {
    paletteButtons().forEach(function (b, i) {
      b.classList.toggle('active', i === paletteActiveIdx);
    });
  }
  $('paletteInput').addEventListener('keydown', function (e) {
    var btns = paletteButtons();
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      paletteActiveIdx = Math.min(btns.length - 1, paletteActiveIdx + 1);
      paintPaletteActive();
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      paletteActiveIdx = Math.max(0, paletteActiveIdx - 1);
      paintPaletteActive();
    } else if (e.key === 'Enter' && btns[paletteActiveIdx]) {
      e.preventDefault();
      btns[paletteActiveIdx].click();
    }
  });

  document.addEventListener('keydown', function (e) {
    if ((e.ctrlKey || e.metaKey) && (e.key === 'k' || e.key === 'K')) {
      e.preventDefault();
      if ($('paletteBackdrop').hidden) openPalette();
      else closePalette();
      return;
    }
    if (e.key === 'Escape') {
      if (!$('paletteBackdrop').hidden) closePalette();
      else if (!$('detailBackdrop').hidden) closeDetail();
    }
  });

  /* ---------------- hero search + filters wiring ---------------- */

  function applyHeroSearch() {
    query = $('heroSearch').value.trim().toLowerCase();
    renderGrid();
    document.getElementById('library').scrollIntoView({ behavior: 'smooth' });
  }
  $('heroSearchBtn').addEventListener('click', applyHeroSearch);
  $('heroSearch').addEventListener('keydown', function (e) {
    if (e.key === 'Enter') applyHeroSearch();
  });
  $('heroSearch').addEventListener('input', function () {
    query = this.value.trim().toLowerCase();
    renderGrid();
  });

  $('techFilter').addEventListener('change', renderGrid);
  $('sortSelect').addEventListener('change', renderGrid);
  var diffFilterEl = $('diffFilter');
  if (diffFilterEl) diffFilterEl.addEventListener('change', renderGrid);
  var loadMoreBtnEl = $('loadMoreBtn');
  if (loadMoreBtnEl) {
    loadMoreBtnEl.addEventListener('click', function () {
      renderLimit += PAGE_SIZE;
      renderGrid(true);
    });
  }

  document.querySelectorAll('.view-btn').forEach(function (b) {
    b.addEventListener('click', function () {
      viewMode = b.getAttribute('data-view-mode');
      document.querySelectorAll('.view-btn').forEach(function (x) {
        x.classList.toggle('active', x === b);
      });
      renderGrid();
    });
  });

  document.querySelectorAll('.quick-tags button').forEach(function (b) {
    b.addEventListener('click', function () {
      var q = b.getAttribute('data-q') || '';
      $('heroSearch').value = q;
      query = q.toLowerCase();
      renderGrid();
      $('library').scrollIntoView({ behavior: 'smooth' });
    });
  });

  var surpriseBtn = $('surpriseBtn');
  if (surpriseBtn) {
    surpriseBtn.addEventListener('click', function () {
      if (!SNIPPETS.length) return;
      var s = SNIPPETS[Math.floor(Math.random() * SNIPPETS.length)];
      openDetail(s.id);
      showToast('🎲 Surprise pick: ' + s.title);
    });
  }
  $('resetFiltersBtn').addEventListener('click', function () {
    activeCategory = 'All';
    query = '';
    viewMode = 'all';
    document.querySelectorAll('.view-btn').forEach(function (x) {
      x.classList.toggle('active', x.getAttribute('data-view-mode') === 'all');
    });
    $('heroSearch').value = '';
    $('techFilter').value = 'all';
    $('sortSelect').value = 'featured';
    var dfReset = $('diffFilter');
    if (dfReset) dfReset.value = 'all';
    activeCollection = null;
    renderCollections();
    renderChips();
    renderGrid();
  });

  $('brandHome').addEventListener('click', function (e) {
    e.preventDefault();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });

  /* ---------------- interactive layer: glow + confetti ---------------- */

  (function initCursorGlow() {
    var glow = $('cursorGlow');
    if (!glow) return;
    var gx = window.innerWidth / 2, gy = window.innerHeight * 0.4;
    var tx = gx, ty = gy;
    document.addEventListener('pointermove', function (e) {
      tx = e.clientX; ty = e.clientY;
    }, { passive: true });
    (function loop() {
      gx += (tx - gx) * 0.1;
      gy += (ty - gy) * 0.1;
      glow.style.left = gx + 'px';
      glow.style.top = gy + 'px';
      requestAnimationFrame(loop);
    })();
  })();

  var confettiParts = [];
  var confettiRunning = false;
  function launchConfetti() {
    var canvas = $('confettiCanvas');
    if (!canvas) return;
    var ctxC = canvas.getContext('2d');
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
    var cols = ['#f59e0b', '#ec4899', '#8b5cf6', '#06b6d4', '#22c55e', '#3b82f6'];
    for (var i = 0; i < 90; i++) {
      confettiParts.push({
        x: window.innerWidth / 2 + (Math.random() - 0.5) * 320,
        y: window.innerHeight * 0.55,
        vx: (Math.random() - 0.5) * 11,
        vy: -Math.random() * 10 - 4,
        g: 0.26,
        w: 5 + Math.random() * 7,
        h: 6 + Math.random() * 8,
        r: Math.random() * 7,
        vr: (Math.random() - 0.5) * 0.3,
        c: cols[i % cols.length]
      });
    }
    if (confettiRunning) return;
    confettiRunning = true;
    (function loop() {
      ctxC.clearRect(0, 0, canvas.width, canvas.height);
      confettiParts = confettiParts.filter(function (p) { return p.y < canvas.height + 30; });
      confettiParts.forEach(function (p) {
        p.x += p.vx; p.y += p.vy; p.vy += p.g; p.r += p.vr;
        ctxC.save();
        ctxC.translate(p.x, p.y);
        ctxC.rotate(p.r);
        ctxC.fillStyle = p.c;
        ctxC.fillRect(-p.w / 2, -p.h / 2, p.w, p.h);
        ctxC.restore();
      });
      if (confettiParts.length) {
        requestAnimationFrame(loop);
      } else {
        confettiRunning = false;
        ctxC.clearRect(0, 0, canvas.width, canvas.height);
      }
    })();
  }

  /* ---------------- offline (PWA) ---------------- */

  if ('serviceWorker' in navigator && /^https?:$/.test(window.location.protocol)) {
    window.addEventListener('load', function () {
      navigator.serviceWorker.register('sw.js').catch(function () { /* offline is a bonus, never fatal */ });
    });
  }

  /* ---------------- init ---------------- */

  renderChips();
  renderCollections();
  renderGrid();
  renderFavs();
  renderRequests();
  renderPaths();
  initQuiz();
  renderStats();
  renderDaily();
  setDevice('desktop');

  (function initFromUrl() {
    var m = window.location.search.match(/[?&]snippet=([^&]+)/);
    if (m) { openDetail(decodeURIComponent(m[1])); return; }
    var c = window.location.search.match(/[?&]collection=([^&]+)/);
    if (c) {
      var cid = decodeURIComponent(c[1]);
      if (collectionById(cid)) {
        setCollection(cid);
        var lib = document.getElementById('library');
        if (lib) lib.scrollIntoView({ behavior: 'smooth' });
      }
    }
  })();

  /* Test/automation hook */
  window.CodeKhazana = {
    getState: function () {
      return {
        total: SNIPPETS.length,
        favorites: store.favorites.slice(),
        myCopies: Object.assign({}, store.myCopies),
        activeCategory: activeCategory,
        query: query,
        currentSnippetId: currentSnippet ? currentSnippet.id : null,
        currentView: currentView,
        currentDevice: currentDevice,
        viewMode: viewMode,
        categories: categories().length - 1,
        previewable: SNIPPETS.filter(function (s) { return hasPreview(s); }).length,
        dailySnippetId: (function () { var s = dailySnippet(); return s ? s.id : null; })(),
        gridCards: document.querySelectorAll('.snip-card').length,
        filteredTotal: lastFilteredTotal,
        renderedCards: document.querySelectorAll('.snip-card').length,
        activeCollection: activeCollection,
        collections: COLLECTIONS.length,
        recent: store.recent.slice(),
        notesCount: Object.keys(store.notes).length,
        editing: editing,
        requests: allRequests().length,
        myRequests: store.requests.length,
        requestVotes: store.requestVotes.slice(),
        paths: PATHS.length,
        pathDoneCount: Object.keys(store.pathDone || {}).reduce(function (acc, k) { return acc + (store.pathDone[k] || []).length; }, 0),
        quizBest: store.quizBest || 0,
        quizState: function () {
          return {
            active: quiz.active,
            index: quiz.idx,
            total: quiz.qs.length,
            score: quiz.score,
            correctIndex: quiz.correctIndex,
            answered: quiz.answered
          };
        }
      };
    },
    openDetail: openDetail,
    closeDetail: closeDetail,
    toggleFav: toggleFav,
    setViewMode: function (mode) {
      viewMode = mode;
      document.querySelectorAll('.view-btn').forEach(function (x) {
        x.classList.toggle('active', x.getAttribute('data-view-mode') === mode);
      });
      renderGrid();
    },
    setCollection: setCollection,
    downloadPack: downloadPack
  };
})();
