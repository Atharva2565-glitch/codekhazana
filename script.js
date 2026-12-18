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
        myCopies: (p.myCopies && typeof p.myCopies === 'object') ? p.myCopies : {}
      };
    } catch (e) {
      return { favorites: [], myCopies: {} };
    }
  }
  var store = loadStore();
  function saveStore() {
    try { localStorage.setItem(STORE_KEY, JSON.stringify(store)); } catch (e) { /* private mode */ }
  }

  var BASE_COPIES = {
    'login-glass': 1284, 'login-minimal': 862, 'login-split': 731,
    'dashboard': 1975, 'navbar': 1640, 'hero': 930, 'pricing': 618,
    'faq': 845, 'modal-toast': 1093, 'contact-form': 977,
    'buttons-loaders': 704, 'counter': 512, 'live-search': 689,
    'debounce': 2331, 'express-api': 1834, 'jwt-auth': 2217,
    'mongo-crud': 1476, 'tailwind-login': 1208, 'react-login': 964
  };

  function copiesOf(s) {
    return (BASE_COPIES[s.id] || 0) + (Number(store.myCopies[s.id]) || 0);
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

  function filteredSnippets() {
    var tech = $('techFilter').value;
    var list = SNIPPETS.filter(function (s) {
      if (activeCategory !== 'All' && s.category !== activeCategory) return false;
      if (!matchesTech(s, tech)) return false;
      if (query && queryText(s).indexOf(query) < 0) return false;
      return true;
    });
    var sort = $('sortSelect').value;
    list.sort(function (a, b) {
      if (sort === 'popular') return copiesOf(b) - copiesOf(a);
      if (sort === 'az') return a.title.localeCompare(b.title);
      if (sort === 'newest') return SNIPPETS.indexOf(b) - SNIPPETS.indexOf(a);
      var fa = a.featured ? 0 : 1, fb = b.featured ? 0 : 1;
      if (fa !== fb) return fa - fb;
      return copiesOf(b) - copiesOf(a);
    });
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

  function renderGrid() {
    var grid = $('snippetGrid');
    var list = filteredSnippets();
    grid.innerHTML = '';
    $('emptyState').hidden = list.length > 0;
    $('resultNote').textContent = list.length
      ? 'Showing ' + list.length + ' snippet' + (list.length === 1 ? '' : 's') +
        (activeCategory !== 'All' ? ' in ' + activeCategory : '') +
        (query ? ' matching "' + query + '"' : '')
      : '';

    list.forEach(function (s) {
      var card = document.createElement('article');
      card.className = 'snip-card';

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

      var open = document.createElement('button');
      open.type = 'button';
      open.className = 'btn primary';
      open.textContent = s.preview ? 'Preview & copy' : 'View code';
      open.addEventListener('click', function () { openDetail(s.id); });

      foot.appendChild(copies);
      foot.appendChild(star);
      foot.appendChild(open);
      card.appendChild(foot);

      card.addEventListener('click', function (e) {
        if (e.target === card || e.target === desc || e.target === icon) openDetail(s.id);
      });

      grid.appendChild(card);
    });
  }

  function renderStats() {
    $('statSnippets').textContent = SNIPPETS.length;
    $('statCategories').textContent = categories().length - 1;
    var mine = 0;
    Object.keys(store.myCopies).forEach(function (k) { mine += Number(store.myCopies[k]) || 0; });
    $('statCopies').textContent = mine;
    $('statFavs').textContent = store.favorites.length;
  }

  function isFav(id) { return store.favorites.indexOf(id) >= 0; }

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

  /* ---------------- detail modal ---------------- */

  var currentSnippet = null;
  var currentFileIdx = 0;
  var currentView = 'preview';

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

  function setView(view) {
    currentView = view;
    document.querySelectorAll('.dtab').forEach(function (t) {
      t.classList.toggle('active', t.getAttribute('data-view') === view);
    });
    var hasPreview = !!(currentSnippet && currentSnippet.preview);
    $('previewPane').hidden = !(view === 'preview' && hasPreview);
    $('codePane').hidden = !(view === 'code' || !hasPreview);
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
        currentFileIdx = idx;
        paintFileTabs();
        paintCode();
      });
      tabs.appendChild(b);
    });
  }

  function paintCode() {
    if (!currentSnippet || !currentSnippet.files.length) return;
    var f = currentSnippet.files[currentFileIdx];
    $('codeFilename').textContent = f.name;
    $('codeBlock').textContent = f.code;
  }

  function openDetail(id) {
    var s = findSnippet(id);
    if (!s) return;
    currentSnippet = s;
    currentFileIdx = 0;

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

    $('detailHowto').textContent = s.howto || '';
    paintDetailStar();
    paintFileTabs();
    paintCode();

    var frame = $('previewFrame');
    if (s.preview) {
      frame.style.height = (s.previewHeight || 520) + 'px';
      frame.srcdoc = s.preview;
    } else {
      frame.removeAttribute('srcdoc');
    }
    setView(s.preview ? 'preview' : 'code');

    $('detailBackdrop').hidden = false;
    document.body.style.overflow = 'hidden';
    try { history.replaceState(null, '', '?snippet=' + encodeURIComponent(s.id)); } catch (e) { /* ignore */ }
    $('detailClose').focus();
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

  $('detailStar').addEventListener('click', function () {
    if (currentSnippet) toggleFav(currentSnippet.id);
  });

  function bumpCopies(id, n) {
    store.myCopies[id] = (Number(store.myCopies[id]) || 0) + (n || 1);
    saveStore();
    renderStats();
  }

  $('copyFileBtn').addEventListener('click', function () {
    if (!currentSnippet) return;
    var f = currentSnippet.files[currentFileIdx];
    copyText(f.code, 'Copied ' + f.name + ' — paste it into your project.');
    bumpCopies(currentSnippet.id, 1);
    renderGrid();
  });

  $('copyAllBtn').addEventListener('click', function () {
    if (!currentSnippet) return;
    var all = currentSnippet.files.map(function (f) {
      return '===== ' + f.name + ' =====\n' + f.code;
    }).join('\n\n');
    copyText(all, 'Copied all ' + currentSnippet.files.length + ' files.');
    bumpCopies(currentSnippet.id, 1);
    renderGrid();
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
  }

  $('detailDownload').addEventListener('click', function () {
    if (currentSnippet) downloadSnippet(currentSnippet);
  });

  /* ---------------- search palette (Ctrl+K) ---------------- */

  function paletteSearch(q) {
    q = (q || '').trim().toLowerCase();
    return SNIPPETS.filter(function (s) {
      return !q || queryText(s).indexOf(q) >= 0;
    }).slice(0, 8);
  }

  function renderPalette() {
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
  $('resetFiltersBtn').addEventListener('click', function () {
    activeCategory = 'All';
    query = '';
    $('heroSearch').value = '';
    $('techFilter').value = 'all';
    $('sortSelect').value = 'featured';
    renderChips();
    renderGrid();
  });

  $('brandHome').addEventListener('click', function (e) {
    e.preventDefault();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });

  /* ---------------- offline (PWA) ---------------- */

  if ('serviceWorker' in navigator && /^https?:$/.test(window.location.protocol)) {
    window.addEventListener('load', function () {
      navigator.serviceWorker.register('sw.js').catch(function () { /* offline is a bonus, never fatal */ });
    });
  }

  /* ---------------- init ---------------- */

  renderChips();
  renderGrid();
  renderFavs();
  renderStats();

  (function initFromUrl() {
    var m = window.location.search.match(/[?&]snippet=([^&]+)/);
    if (m) openDetail(decodeURIComponent(m[1]));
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
        gridCards: document.querySelectorAll('.snip-card').length
      };
    },
    openDetail: openDetail,
    closeDetail: closeDetail,
    toggleFav: toggleFav
  };
})();
