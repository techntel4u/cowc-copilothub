/* Copilot Hub - single-page app (no build step). Content lives in data.js. */
(function () {
  'use strict';
  var H = window.HUB;
  var main = document.getElementById('main');
  var CARD = {}; H.cards.forEach(function (c) { CARD[c.id] = c; });
  var APP = {}; H.apps.forEach(function (a) { APP[a.slug] = a; });
  var PROB = {}; H.problems.forEach(function (p) { PROB[p.slug] = p; });
  var TOTAL = H.cards.length;
  var M = H.meta;
  var TOOL_URL = M.url;
  var PLANS = M.plans || null;

  /* ---------- icons (original line icons) */
  var P = {
    chat: '<path d="M4 5h16v11h-9l-5 4v-4H4z"/><path d="M15 8.5l.6 1.4 1.4.6-1.4.6-.6 1.4-.6-1.4-1.4-.6 1.4-.6z" fill="currentColor" stroke="none"/>',
    mail: '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3.5 7l8.5 6 8.5-6"/>',
    teams: '<circle cx="9" cy="8" r="3"/><circle cx="17" cy="9" r="2.3"/><path d="M3.5 19c.6-3.3 2.8-5 5.5-5s4.9 1.7 5.5 5"/><path d="M15 14.2c2.6-.4 4.7.9 5.4 3.8"/>',
    doc: '<path d="M6 3h8l4 4v14H6z"/><path d="M14 3v4h4M9 11h6M9 14h6M9 17h4"/>',
    grid: '<rect x="3.5" y="3.5" width="17" height="17" rx="2"/><path d="M3.5 9.5h17M3.5 15h17M9.5 3.5v17M15 3.5v17"/>',
    slides: '<rect x="3" y="4" width="18" height="12" rx="1.5"/><path d="M12 16v4M8 21l4-2 4 2"/><path d="M8 12V9M12 12V7.5M16 12v-2"/>',
    note: '<rect x="6" y="3" width="13" height="18" rx="2"/><path d="M3.5 7h4M3.5 12h4M3.5 17h4M10 8h6M10 12h6"/>',
    bot: '<rect x="4.5" y="8" width="15" height="11" rx="3"/><path d="M12 8V5"/><circle cx="12" cy="4" r="1.2" fill="currentColor"/><circle cx="9.3" cy="13" r="1.3" fill="currentColor" stroke="none"/><circle cx="14.7" cy="13" r="1.3" fill="currentColor" stroke="none"/><path d="M9.5 16.3h5"/>',
    globe: '<circle cx="12" cy="12" r="8.5"/><ellipse cx="12" cy="12" rx="3.8" ry="8.5"/><path d="M3.5 12h17M5 7.5h14M5 16.5h14"/>',
    clock: '<circle cx="12" cy="13" r="8"/><path d="M12 13V8.5M12 13l3.5 2"/><path d="M6 3.5L3.5 6M18 3.5L20.5 6"/>',
    search: '<circle cx="10.5" cy="10.5" r="6.5"/><path d="M15.5 15.5L21 21"/>',
    chev: '<path d="M9 5l7 7-7 7"/>',
    ext: '<path d="M14 4h6v6M20 4l-9 9"/><path d="M18 14v5a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h5"/>',
    copy: '<rect x="8" y="8" width="12" height="12" rx="2"/><path d="M16 8V5a1 1 0 0 0-1-1H5a1 1 0 0 0-1 1v10a1 1 0 0 0 1 1h3"/>',
    check: '<path d="M5 12.5l4.5 4.5L19 7.5"/>',
    reset: '<path d="M4 12a8 8 0 1 0 2.5-5.8"/><path d="M4 4v4.5h4.5"/>',
    play: '<rect x="3" y="5" width="18" height="14" rx="3"/><path d="M10 9l5 3-5 3z" fill="currentColor"/>',
    cap: '<path d="M2.5 9L12 4.5 21.5 9 12 13.5z"/><path d="M6.5 11v4.5c0 1.6 2.5 3 5.5 3s5.5-1.4 5.5-3V11"/><path d="M21.5 9v5"/>',
    folder: '<path d="M3 6.5A1.5 1.5 0 0 1 4.5 5H9l2 2.5h8.5A1.5 1.5 0 0 1 21 9v9.5a1.5 1.5 0 0 1-1.5 1.5h-15A1.5 1.5 0 0 1 3 18.5z"/>',
    plug: '<path d="M9 3v5M15 3v5"/><path d="M6.5 8h11v3a5.5 5.5 0 0 1-11 0z"/><path d="M12 16.5V21"/>',
    video: '<rect x="3" y="6" width="13" height="12" rx="2"/><path d="M16 10.5l5-3v9l-5-3z"/>',
    form: '<rect x="5" y="3" width="14" height="18" rx="2"/><path d="M8.5 8h7M8.5 12h7M8.5 16h4"/><circle cx="16" cy="16" r="0.8" fill="currentColor"/>',
    lock: '<rect x="5" y="10.5" width="14" height="10" rx="2"/><path d="M8 10.5V7.5a4 4 0 0 1 8 0v3"/>',
    home: '<path d="M4 11l8-6.5 8 6.5"/><path d="M6.5 9.5V20h11V9.5"/>',
    code: '<path d="M8.5 7L3.5 12l5 5M15.5 7l5 5-5 5M13.5 4.5l-3 15"/>',
    mailto: '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3.5 7l8.5 6 8.5-6"/>'
  };
  function icon(n) { return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + (P[n] || '') + '</svg>'; }

  /* ---------- helpers */
  function esc(s) { return String(s == null ? '' : s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;'); }
  function rich(s) {
    var out = esc(s);
    out = out.replace(/\[\[([^|\]]+)\|([^\]]+)\]\]/g, function (m, t, u) { return '<a href="' + u + '" target="_blank" rel="noopener">' + t + '</a>'; });
    out = out.replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>');
    return out;
  }
  function plural(n, w) { return n + ' ' + w + (n === 1 ? '' : 's'); }
  function cardHref(id) { return '#/card/' + id; }
  var store = {
    get: function (k, d) { try { var v = localStorage.getItem('cowcHub.' + M.key + '.' + k); return v ? JSON.parse(v) : d; } catch (e) { return d; } },
    set: function (k, v) { try { localStorage.setItem('cowcHub.' + M.key + '.' + k, JSON.stringify(v)); } catch (e) { /* storage unavailable: keep going */ } }
  };
  function tried() { return store.get('tried', []); }
  function isTried(id) { return tried().indexOf(id) > -1; }
  function setTried(id, on) {
    var t = tried().filter(function (x) { return x !== id; });
    if (on) t.push(id);
    store.set('tried', t); updateProgress();
  }
  function myPlan() { return PLANS ? store.get('plan', '') : ''; }
  function planBadge(c, big) {
    if (!PLANS || !c.plan) return '';
    var d = PLANS.defs[c.plan];
    return '<span class="tag tag--plan tag--' + c.plan + (big ? ' tag--big' : '') + '" title="' + esc(d[1]) + '">' + icon(c.plan === 'premium' ? 'lock' : 'check') + esc(d[0]) + '</span>';
  }
  function planWorks(c) { return !PLANS || myPlan() !== 'free' || c.plan !== 'premium'; }
  function renderPlanSwitch() {
    var box = document.getElementById('planSwitch'); if (!box) return;
    if (!PLANS) { box.hidden = true; return; }
    var p = myPlan();
    box.hidden = false;
    box.innerHTML = '<span class="plan-switch__label" id="planLbl">My plan</span><div class="plan-switch__btns" role="group" aria-labelledby="planLbl">' +
      [['free', 'Free'], ['premium', 'Premium']].map(function (o) { return '<button type="button" data-plan="' + o[0] + '" aria-pressed="' + (p === o[0]) + '">' + o[1] + '</button>'; }).join('') + '</div>';
  }
  document.addEventListener('click', function (e) {
    var b = e.target.closest('[data-plan]'); if (!b || !PLANS) return;
    var v = b.getAttribute('data-plan'); store.set('plan', myPlan() === v ? '' : v);
    renderPlanSwitch(); route(); toast(myPlan() ? 'Plan set to ' + (myPlan() === 'free' ? 'Free' : 'Premium') + '. Tasks are now marked for your plan.' : 'Plan cleared.');
  });
  function updateProgress() {
    var n = tried().filter(function (id) { return CARD[id]; }).length;
    document.getElementById('progressText').textContent = n + ' of ' + TOTAL + ' tried';
    document.getElementById('ringFg').style.strokeDashoffset = 94.25 * (1 - n / TOTAL);
  }
  var toastT;
  function toast(msg) {
    var t = document.getElementById('toast'); t.textContent = msg; t.classList.add('show');
    clearTimeout(toastT); toastT = setTimeout(function () { t.classList.remove('show'); }, 2600);
  }
  function copyText(text) {
    if (navigator.clipboard && window.isSecureContext) return navigator.clipboard.writeText(text);
    return new Promise(function (res, rej) {
      var ta = document.createElement('textarea'); ta.value = text; ta.style.position = 'fixed'; ta.style.opacity = '0';
      document.body.appendChild(ta); ta.select();
      try { document.execCommand('copy') ? res() : rej(); } catch (e) { rej(e); }
      document.body.removeChild(ta);
    });
  }

  /* ---------- prompt slip */
  function slipHTML(prompt, opts) {
    opts = opts || {};
    var parts = String(prompt).split(/(\[[^\]]+\])/);
    var hasSlots = parts.length > 1;
    var body = parts.map(function (p) {
      if (/^\[[^\]]+\]$/.test(p)) return '<span class="slot" contenteditable="true" spellcheck="true" role="textbox" aria-label="Fill in ' + esc(p.slice(1, -1)) + '" data-ph="' + esc(p) + '">' + esc(p) + '</span>';
      return esc(p);
    }).join('');
    var title = opts.title || 'Prompt to Copy';
    var openBtn = opts.open ? '<a class="btn btn--ghost btn--small" href="' + TOOL_URL + '" target="_blank" rel="noopener">' + icon('ext') + 'Open ' + esc(M.name) + '</a>' : '';
    return '<div class="slip' + (opts.compact ? ' slip--compact' : '') + '" data-slip>' +
      '<div class="slip__head"><h3>' + (opts.titleHTML || esc(title)) + '</h3></div>' +
      (hasSlots ? '<p class="slip__hint">Select the highlighted parts and type your own details, then copy.</p>' : '') +
      '<div class="slip__text">' + body + '</div>' +
      '<div class="slip__foot"><button type="button" class="btn btn--gold btn--copy" data-copy>' + icon('copy') + 'Copy Prompt</button>' +
      (hasSlots ? '<button type="button" class="btn btn--ghost btn--small" data-reset>' + icon('reset') + 'Reset</button>' : '') + openBtn + '</div></div>';
  }
  function slipText(slip) {
    var t = '';
    slip.querySelector('.slip__text').childNodes.forEach(function (n) {
      if (n.nodeType === 3) t += n.textContent;
      else if (n.classList && n.classList.contains('slot')) { var v = n.textContent.trim(); t += v || n.getAttribute('data-ph'); }
      else t += n.textContent;
    });
    return t.replace(/\s+\n/g, '\n').trim();
  }
  document.addEventListener('click', function (e) {
    var c = e.target.closest('[data-copy]');
    if (c) {
      var slip = c.closest('[data-slip]');
      var txt = slip ? slipText(slip) : c.getAttribute('data-copy');
      copyText(txt).then(function () {
        c.classList.add('copied'); c.innerHTML = icon('check') + 'Copied';
        toast(/\[[^\]]+\]/.test(txt) ? 'Copied. Remember to replace anything still in [square brackets].' : 'Copied. Paste it into Copilot.');
        setTimeout(function () { c.classList.remove('copied'); c.innerHTML = icon('copy') + 'Copy Prompt'; }, 2200);
      }, function () { toast('Copy did not work in this browser. Select the text and press Ctrl+C.'); });
      return;
    }
    var r = e.target.closest('[data-reset]');
    if (r) {
      r.closest('[data-slip]').querySelectorAll('.slot').forEach(function (s) { s.textContent = s.getAttribute('data-ph'); s.classList.remove('filled'); });
      toast('Prompt reset.');
    }
  });
  document.addEventListener('focusin', function (e) {
    var s = e.target.closest && e.target.closest('.slot');
    if (s && s.textContent === s.getAttribute('data-ph')) {
      setTimeout(function () { var r = document.createRange(); r.selectNodeContents(s); var sel = window.getSelection(); sel.removeAllRanges(); sel.addRange(r); }, 0);
    }
  });
  document.addEventListener('focusout', function (e) {
    var s = e.target.closest && e.target.closest('.slot');
    if (!s) return;
    var v = s.textContent.replace(/\s+/g, ' ').trim();
    if (!v) { s.textContent = s.getAttribute('data-ph'); s.classList.remove('filled'); }
    else { s.textContent = v; s.classList.toggle('filled', v !== s.getAttribute('data-ph')); }
  });
  document.addEventListener('keydown', function (e) {
    var s = e.target.closest && e.target.closest('.slot');
    if (s && e.key === 'Enter') { e.preventDefault(); s.blur(); }
  });
  document.addEventListener('paste', function (e) {
    var s = e.target.closest && e.target.closest('.slot');
    if (!s) return;
    e.preventDefault();
    var t = (e.clipboardData || window.clipboardData).getData('text');
    document.execCommand('insertText', false, t.replace(/\s+/g, ' '));
  });

  /* ---------- shared blocks */
  function tasklist(ids, showApp) {
    return '<ul class="tasklist">' + ids.map(function (id) {
      var c = CARD[id];
      var tags = planBadge(c) + (showApp ? '<span class="tag tag--app">' + esc(APP[c.app].name) + '</span>' : '') +
        (c.check ? '<span class="tag tag--it">Check with IT</span>' : '') +
        (isTried(id) ? '<span class="tag tag--done">Tried</span>' : '');
      return '<li' + (planWorks(c) ? '' : ' class="dim"') + '><a href="' + cardHref(id) + '"><span class="num">' + esc(id) + '</span><span><h3>' + esc(c.title) + '</h3><p>' + esc(c.task) + '</p></span><span class="meta">' + tags + '</span></a></li>';
    }).join('') + '</ul>';
  }
  function planCount(a) {
    var n = a.cards.filter(function (id) { return CARD[id].plan !== 'premium'; }).length;
    return n === a.cards.length ? ', all work on Free' : n === 0 ? ', Premium only' : ', ' + n + ' work on Free';
  }
  function toolTiles() {
    return '<div class="tools">' + H.apps.map(function (a) {
      var done = a.cards.filter(isTried).length;
      return '<a class="tool' + (a.slug === M.band.slug ? ' tool--feature' : '') + (a.slug === 'teachers' ? ' tool--teach' : '') + '" href="#/tool/' + a.slug + '">' +
        '<span class="tool__icon">' + icon(a.icon) + '</span><h3>' + esc(a.name) + '</h3><p>' + esc(a.short) + '</p>' +
        '<span class="count">' + plural(a.cards.length, 'task') + (PLANS ? planCount(a) : '') + '</span>' +
        (done ? '<span class="done-badge">' + done + ' tried</span>' : '') + '</a>';
    }).join('') + '</div>';
  }
  function problemList(list) {
    return '<div class="problems">' + list.map(function (p) {
      return '<a class="problem" href="#/problem/' + p.slug + '"><h3>' + esc(p.title) + '</h3><p>' + esc(p.desc) + '</p><span class="go">' + plural(p.cards.length, 'task') + icon('chev') + '</span></a>';
    }).join('') + '</div>';
  }
  function pagehead(title, lede, crumbs, iconName, extra) {
    return '<section class="pagehead"><div class="wrap">' + (crumbs ? '<p class="crumbs">' + crumbs + '</p>' : '') +
      '<div class="pagehead__row">' + (iconName ? '<span class="pagehead__icon">' + icon(iconName) + '</span>' : '') +
      '<div><h1>' + esc(title) + '</h1>' + (lede ? '<p>' + rich(lede) + '</p>' : '') + (extra || '') + '</div></div></div></section>';
  }

  /* ---------- search */
  var INDEX = H.cards.map(function (c) {
    return { type: 'card', id: c.id, title: c.title, sub: APP[c.app].name + ': ' + c.task, href: cardHref(c.id),
      hay: (c.title + ' ' + c.task + ' ' + c.purpose + ' ' + c.tool + ' ' + c.prompt + ' ' + APP[c.app].name).toLowerCase() };
  }).concat(H.problems.map(function (p) {
    return { type: 'problem', title: p.title, sub: 'Problem: ' + p.desc, href: '#/problem/' + p.slug, hay: (p.title + ' ' + p.desc).toLowerCase() + ' problem' };
  }));
  function search(q) {
    var words = q.toLowerCase().replace(/[^a-z0-9\s'-]/g, ' ').split(/\s+/).filter(function (w) { return w.length > 1; });
    if (!words.length) return [];
    return INDEX.map(function (it) {
      var score = 0, t = it.title.toLowerCase();
      for (var i = 0; i < words.length; i++) {
        var w = words[i].replace(/s$/, '');
        if (it.hay.indexOf(w) === -1) return null;
        score += (t.indexOf(w) > -1 ? 5 : 1) + (it.type === 'problem' ? 1 : 0);
      }
      return { it: it, score: score };
    }).filter(Boolean).sort(function (a, b) { return b.score - a.score; }).slice(0, 12).map(function (x) { return x.it; });
  }
  function bindSearch(input, box) {
    function run() {
      var q = input.value.trim();
      if (q.length < 2) { box.hidden = true; return; }
      var r = search(q);
      box.innerHTML = r.length ? r.map(function (it) { return '<a href="' + it.href + '"><strong>' + esc(it.title) + '</strong><span>' + esc(it.sub) + '</span></a>'; }).join('')
        : '<p class="empty">No matches for "' + esc(q) + '". Try a simpler word such as email, meeting, report or data, or browse by problem below.</p>';
      box.hidden = false;
    }
    input.addEventListener('input', run);
    input.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') { box.hidden = true; }
      if (e.key === 'ArrowDown') { var f = box.querySelector('a'); if (f) { e.preventDefault(); f.focus(); } }
      if (e.key === 'Enter') { var g = box.querySelector('a'); if (g) { location.hash = g.getAttribute('href'); } }
    });
    box.addEventListener('keydown', function (e) {
      var links = Array.prototype.slice.call(box.querySelectorAll('a')); var i = links.indexOf(document.activeElement);
      if (e.key === 'ArrowDown' && i < links.length - 1) { e.preventDefault(); links[i + 1].focus(); }
      if (e.key === 'ArrowUp') { e.preventDefault(); (i > 0 ? links[i - 1] : input).focus(); }
      if (e.key === 'Escape') { box.hidden = true; input.focus(); }
    });
    document.addEventListener('click', function (e) { if (!e.target.closest('.search')) box.hidden = true; });
  }

  /* ---------- views */
  function viewHome() {
    var featured = M.featured.filter(function (s) { return PROB[s]; });
    var html = '<section class="hero"><div class="hero__inner">' +
      '<p class="hero__tool">' + esc(M.fullName) + '</p>' +
      '<h1>What do you need to get done today?</h1>' +
      '<p class="hero__lede">' + esc(M.heroLede) + '</p>' +
      '<div class="search" role="search"><label for="q">Describe a task or problem</label><div class="search__field">' + icon('search') +
      '<input id="q" type="search" autocomplete="off" placeholder="' + esc(M.examples[0]) + '" aria-controls="qres"></div>' +
      '<div class="results" id="qres" hidden></div></div>' +
      '<div class="chips" aria-label="Common problems">' + featured.map(function (s) { return '<a class="chip" href="#/problem/' + s + '">' + esc(PROB[s].title) + '</a>'; }).join('') + '</div>' +
      '</div></section>';

    if (PLANS) {
      html += '<section class="planbar"><div class="wrap planbar__inner"><div><h2>Free or Premium?</h2><p>Every task is marked so you know whether it works on your plan. Choose your plan in the top bar to highlight what will work for you.</p></div>' +
        '<ul class="planbar__keys">' + ['free', 'limited', 'premium'].map(function (k) { return '<li>' + planBadge({ plan: k }, true) + '<span>' + esc(PLANS.defs[k][1]) + '</span></li>'; }).join('') + '</ul>' +
        '<a class="btn btn--ghost btn--small" href="#/start#plan">How to check your plan</a></div></section>';
    }

    html += '<section class="section"><div class="wrap">' +
      '<div class="section__head"><div><h2>Find Help Your Way</h2><p>Start with the app you are using, or with the problem you want to solve.</p></div></div>' +
      '<div class="switch" role="tablist" aria-label="Browse by"><button role="tab" id="tab-tools" aria-selected="true" aria-controls="panel-tools">By Tool</button><button role="tab" id="tab-problems" aria-selected="false" aria-controls="panel-problems">By Problem</button></div>' +
      '<div id="panel-tools" role="tabpanel" aria-labelledby="tab-tools">' + toolTiles() + '</div>' +
      '<div id="panel-problems" role="tabpanel" aria-labelledby="tab-problems" hidden>' + problemList(H.problems) + '</div>' +
      '</div></section>';

    html += '<section class="section section--tint"><div class="wrap"><div class="section__head"><div><h2>New to ' + esc(M.name) + '? Start Here</h2><p>Four steps, spread across your first week.</p></div></div>' +
      '<div class="steps4">' + M.steps4.map(function (s) { return '<a href="' + s[2] + '"><h3>' + esc(s[0]) + '</h3><p>' + esc(s[1]) + '</p></a>'; }).join('') + '</div></div></section>';

    if (APP.teachers) {
      var t = APP.teachers;
      html += '<section class="section"><div class="wrap teachband"><div><span class="teachband__icon">' + icon('cap') + '</span><h2>Support for Teachers</h2><p>' + rich(t.intro) + '</p>' +
        '<a class="btn" href="#/tool/teachers">Explore Teaching Tasks</a></div><ul class="teachband__list">' +
        t.cards.slice(0, 6).map(function (id) { return '<li><a href="' + cardHref(id) + '"><strong>' + esc(CARD[id].title) + '</strong><span>' + esc(CARD[id].task) + '</span></a></li>'; }).join('') + '</ul></div></section>';
    }

    var b = M.band;
    html += '<section class="band"><div class="wrap"><div><h2>' + esc(b.title) + '</h2><p>' + esc(b.text) + '</p>' +
      '<a class="btn btn--gold" href="#/tool/' + b.slug + '">' + esc(b.cta) + '</a></div>' +
      '<ol class="timeline" aria-label="Examples of automated tasks">' + b.timeline.map(function (x) { return '<li><time>' + esc(x[0]) + '</time><span>' + esc(x[1]) + '</span></li>'; }).join('') +
      '</ol></div></section>';
    main.innerHTML = html;

    bindSearch(document.getElementById('q'), document.getElementById('qres'));
    var tabs = main.querySelectorAll('[role=tab]');
    tabs.forEach(function (t) {
      t.addEventListener('click', function () {
        tabs.forEach(function (x) { var on = x === t; x.setAttribute('aria-selected', on); document.getElementById(x.getAttribute('aria-controls')).hidden = !on; });
      });
      t.addEventListener('keydown', function (e) { if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') { var o = t === tabs[0] ? tabs[1] : tabs[0]; o.focus(); o.click(); } });
    });
    var ex = M.examples, i = 0, inp = document.getElementById('q');
    if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      var iv = setInterval(function () { if (!document.body.contains(inp)) return clearInterval(iv); if (document.activeElement !== inp && !inp.value) { i = (i + 1) % ex.length; inp.placeholder = ex[i]; } }, 3200);
    }
  }

  function viewTools() {
    main.innerHTML = pagehead('Tools', 'Choose the area you are working in. Each one has task cards with steps and prompts ready to copy.') +
      '<section class="section"><div class="wrap">' + toolTiles() + '</div></section>';
  }

  function viewTool(slug) {
    var a = APP[slug]; if (!a) return notFound();
    var training = a.training ? '<p class="training">Free training: <a href="' + a.training[1] + '" target="_blank" rel="noopener">' + esc(a.training[0]) + '</a></p>' : '';
    main.innerHTML = pagehead(a.name, a.short, '<a href="#/tools">Tools</a> / ' + esc(a.name), a.icon, training) +
      '<section class="section"><div class="wrap"><p class="intro">' + rich(a.intro) + '</p>' + planHint() + tasklist(a.cards) + '</div></section>';
  }
  function planHint() {
    if (!PLANS) return '';
    var p = myPlan();
    if (!p) return '<p class="planhint">' + icon('lock') + '<span>Set <strong>My plan</strong> in the top bar to see which of these tasks will work for you. Not sure? <a href="#/start#plan">Check your plan</a>.</span></p>';
    if (p === 'free') return '<p class="planhint">' + icon('lock') + '<span>You are on the <strong>free plan</strong>. Tasks marked Premium Only are faded because they will not work for you.</span></p>';
    return '';
  }

  function viewProblems() {
    main.innerHTML = pagehead('Problems', 'Start with what is getting in the way. Each problem links to the task cards that help, across all the apps.') +
      '<section class="section"><div class="wrap">' + problemList(H.problems) + '</div></section>';
  }

  function viewProblem(slug) {
    var p = PROB[slug]; if (!p) return notFound();
    var others = H.problems.filter(function (x) { return x.slug !== slug; }).slice(0, 4);
    main.innerHTML = pagehead(p.title, p.desc, '<a href="#/problems">Problems</a> / ' + esc(p.title)) +
      '<section class="section"><div class="wrap"><p class="intro">Work through these in order, or jump to the one that fits. Each card has steps and a prompt to copy.</p>' + planHint() + tasklist(p.cards, true) +
      '<h2 style="margin-top:56px">Other Problems Staff Often Have</h2>' + problemList(others) + '</div></section>';
  }

  function viewCard(id) {
    var c = CARD[id]; if (!c) return notFound();
    var a = APP[c.app]; var list = a.cards; var i = list.indexOf(id);
    var prev = i > 0 ? CARD[list[i - 1]] : null, next = i < list.length - 1 ? CARD[list[i + 1]] : null;
    var stepsDone = store.get('steps.' + id, []);
    var steps = '<ol class="checklist">' + c.steps.map(function (s, k) {
      return '<li><label><input type="checkbox" data-step="' + k + '"' + (stepsDone.indexOf(k) > -1 ? ' checked' : '') + '><span class="box" aria-hidden="true"></span><span class="txt">' + rich(s) + '</span></label></li>';
    }).join('') + '</ol>';
    var learn = c.links && c.links.length ? '<div class="learn"><h3>Learn More</h3><ul>' + c.links.map(function (l) { return '<li><a href="' + l[1] + '" target="_blank" rel="noopener">' + icon('ext') + '<span>' + esc(l[0]) + '</span></a></li>'; }).join('') + '</ul></div>' : '';
    var open = M.openApps.indexOf(c.app) > -1;
    var done = isTried(id);
    var crumbs = '<a href="#/tools">Tools</a> / <a href="#/tool/' + a.slug + '">' + esc(a.name) + '</a> / Card ' + esc(id);
    var planBox = '';
    if (PLANS && c.plan) {
      var p = myPlan(), d = PLANS.defs[c.plan];
      var warn = p === 'free' && c.plan === 'premium';
      planBox = '<div class="planbox planbox--' + c.plan + (warn ? ' planbox--warn' : '') + '">' + planBadge(c, true) +
        '<p>' + (warn ? '<strong>This task will not work on the free plan.</strong> ' : '') + rich(c.planNote || d[1]) + '</p></div>';
    }
    main.innerHTML = pagehead(c.title, c.task, crumbs, a.icon) +
      (planBox ? '<div class="wrap planwrap">' + planBox + '</div>' : '') +
      '<div class="wrap card' + (planBox ? ' card--afterplan' : '') + '"><div class="card__main">' +
      '<h2>About This Task</h2><dl class="facts"><dt>Tool</dt><dd><strong>' + esc(c.tool) + '</strong></dd><dt>Purpose</dt><dd>' + rich(c.purpose) + '</dd><dt>Why use this</dt><dd>' + rich(c.why) + '</dd></dl>' +
      '<h2>What to Do</h2><p class="muted">Tick each step as you go. Your ticks are saved in this browser.</p>' + steps +
      '<div class="tip"><strong>Tip</strong><p>' + rich(c.tip) + '</p></div>' +
      (c.check ? '<div class="it"><strong>Check With IT</strong><p>' + rich(c.check) + '</p></div>' : '') +
      '<nav class="pager" aria-label="More ' + esc(a.name) + ' tasks">' +
      (prev ? '<a class="prev" href="' + cardHref(prev.id) + '"><small>Previous: ' + esc(prev.id) + '</small><strong>' + esc(prev.title) + '</strong></a>' : '') +
      (next ? '<a class="next" href="' + cardHref(next.id) + '"><small>Next: ' + esc(next.id) + '</small><strong>' + esc(next.title) + '</strong></a>' : '<a class="next" href="#/tool/' + a.slug + '"><small>All tasks</small><strong>Back to ' + esc(a.name) + '</strong></a>') +
      '</nav></div>' +
      '<aside class="card__side">' + slipHTML(c.prompt, { open: open }) +
      '<div class="tried"><button type="button" class="btn ' + (done ? 'btn--gold' : 'btn--ghost') + '" id="triedBtn" aria-pressed="' + done + '">' + icon('check') + (done ? 'Tried It' : 'Mark as Tried') + '</button>' +
      '<a href="mailto:blt@wolvcoll.ac.uk?subject=' + encodeURIComponent('AI Learning Hub (' + M.name + '): help with card ' + id + ' ' + c.title) + '">Stuck? Email the BLT team</a></div>' + learn + '</aside></div>';

    main.querySelectorAll('[data-step]').forEach(function (cb) {
      cb.addEventListener('change', function () {
        var s = Array.prototype.slice.call(main.querySelectorAll('[data-step]')).filter(function (x) { return x.checked; }).map(function (x) { return +x.getAttribute('data-step'); });
        store.set('steps.' + id, s);
        if (s.length === c.steps.length && !isTried(id)) { setTried(id, true); syncTried(); toast('All steps done. Card marked as tried.'); }
      });
    });
    function syncTried() { var on = isTried(id), b = document.getElementById('triedBtn'); b.setAttribute('aria-pressed', on); b.className = 'btn ' + (on ? 'btn--gold' : 'btn--ghost'); b.innerHTML = icon('check') + (on ? 'Tried It' : 'Mark as Tried'); }
    document.getElementById('triedBtn').addEventListener('click', function () { var on = !isTried(id); setTried(id, on); syncTried(); toast(on ? 'Marked as tried. Nice work.' : 'Removed from your tried list.'); });
  }

  function viewStart() {
    var qw = H.quickwins.map(function (q) { return q[0]; });
    var F = M.formula, CMP = M.compare;
    var html = pagehead('Start Here', 'Everything you need before your first task: how this space works, how to write a good prompt, what your plan includes and how to use ' + M.name + ' safely.');
    html += '<section class="section" id="setup"><div class="wrap two"><div class="prose"><h2>How This Space Works</h2>' +
      '<p>This space is designed for you to use on your own, at your own pace. Every task follows the same pattern:</p>' +
      '<ol><li>Find a task by tool, by problem, or with the search box on the home page.</li><li>Read why it helps and follow the steps, ticking each one off.</li><li>Fill in the highlighted parts of the prompt, copy it, and paste it into ' + esc(M.name) + '.</li><li>Mark the card as tried. Your progress is saved in this browser.</li></ol>' +
      '<p>If anything does not match what you see on screen, the tool may have changed since this was written, or the feature may be switched off for the college. Contact the Business Learning Technologies Team at <a href="mailto:blt@wolvcoll.ac.uk">blt@wolvcoll.ac.uk</a>.</p></div>' +
      '<div><h2>Set Up ' + esc(M.name) + '</h2>' + tasklist(M.setup) +
      '<p class="muted" style="margin-top:14px">' + esc(M.setupNote) + ' <a href="' + TOOL_URL + '" target="_blank" rel="noopener">Open ' + esc(M.urlLabel) + '</a></p></div></div></section>';

    if (PLANS) {
      html += '<section class="section section--tint" id="plan"><div class="wrap two"><div><h2>Which Plan Am I On?</h2>' +
        '<p>All staff have the free <strong>Copilot Chat</strong> with their college Microsoft 365 account. Some staff also have the paid <strong>Microsoft 365 Copilot (Premium)</strong> licence. Quick ways to tell:</p>' +
        '<ul><li>If you can see the <strong>Researcher</strong> and <strong>Analyst</strong> agents in the Copilot app, you are likely on Premium.</li><li>If Copilot can answer questions about your files and Teams chats without you uploading them, you are on Premium.</li><li>If you are not sure, Microsoft explains how to check: <a href="' + PLANS.checkLink[1] + '" target="_blank" rel="noopener">' + esc(PLANS.checkLink[0]) + '</a>, or ask the BLT team.</li></ul>' +
        '<p>Then set <strong>My plan</strong> in the top bar. Tasks that need Premium will be faded if you choose Free.</p></div>' +
        '<div><h3>What the Labels Mean</h3><ul class="planbar__keys planbar__keys--stack">' + ['free', 'limited', 'premium'].map(function (k) { return '<li>' + planBadge({ plan: k }, true) + '<span>' + esc(PLANS.defs[k][1]) + '</span></li>'; }).join('') + '</ul></div></div></section>';
    }

    html += '<section class="section' + (PLANS ? '' : ' section--tint') + '" id="prompting"><div class="wrap"><h2>The Four-Part Prompt Formula</h2><p>' + esc(F.intro) + '</p>' +
      '<div class="formula">' + F.parts.map(function (p) { return '<div><b>' + esc(p[0]) + '</b>' + esc(p[1]) + '</div>'; }).join('') + '</div>' +
      '<div class="two"><div><h3>Build Your Own Prompt</h3><div class="builder">' +
      F.parts.map(function (p, k) { return '<label for="b' + k + '">' + esc(p[0]) + ' <span>' + esc(p[1]) + '</span></label><textarea id="b' + k + '" rows="2">' + esc(F.defaults[k]) + '</textarea>'; }).join('') +
      '</div></div><div id="builderOut"></div></div>' +
      '<p style="margin-top:26px"><a href="' + F.link[1] + '" target="_blank" rel="noopener">' + esc(F.link[0]) + '</a></p></div></section>';

    html += '<section class="section' + (PLANS ? ' section--tint' : '') + '"><div class="wrap"><h2>' + esc(CMP.title) + '</h2><p>' + esc(CMP.intro) + '</p><div class="tablewrap"><table class="cmp"><thead><tr>' +
      CMP.head.map(function (h) { return '<th>' + esc(h) + '</th>'; }).join('') + '</tr></thead><tbody>' +
      CMP.rows.map(function (r) { return '<tr><td>' + r.map(esc).join('</td><td>') + '</td></tr>'; }).join('') +
      '</tbody></table></div><p class="muted" style="margin-top:10px">Source: <a href="' + CMP.source[1] + '" target="_blank" rel="noopener">' + esc(CMP.source[0]) + '</a>. What you see may depend on college settings.</p></div></section>';

    html += '<section class="section' + (PLANS ? '' : ' section--tint') + '" id="safe"><div class="wrap"><h2>Use ' + esc(M.name) + ' Safely</h2>' +
      '<p>Use your college account, not a personal one. ' + esc(M.name) + ' only sees content your account can access, and you are responsible for what you do with its output.</p>' +
      '<div class="traffic">' +
      '<section class="t-go"><h3><span class="badge-ico">&#10003;</span>Go Ahead</h3><ul><li>Drafting emails, letters and reports</li><li>Summarising meetings and documents</li><li>Analysing data you already hold</li><li>Planning, agendas and presentations</li></ul></section>' +
      '<section class="t-check"><h3><span class="badge-ico">!</span>Check First</h3><ul><li>Anything with student or staff names</li><li>Figures for governors or Ofsted</li><li>Statements about policy or law</li><li>Anything sent outside the college</li></ul></section>' +
      '<section class="t-stop"><h3><span class="badge-ico">&#10005;</span>Stop</h3><ul><li>Pasting college data into personal AI tools</li><li>Final decisions on safeguarding, HR or discipline</li><li>Sending AI drafts without reading them</li><li>Treating AI output as fact without checking it</li></ul></section>' +
      '</div></div></section>';

    html += '<section class="section' + (PLANS ? ' section--tint' : '') + '" id="quickwins"><div class="wrap two"><div><h2>Top 10 Quick Wins</h2><p>If you only try ten things in your first week, make it these.</p>' + tasklist(qw, true) + '</div>' +
      '<div><h2>Your First Week</h2><ol class="setup">' +
      M.firstWeek.map(function (d) { return '<li style="padding:14px 0"><strong style="font-family:var(--display);font-size:1.3rem">' + esc(d[0]) + '</strong><br>' + esc(d[1]) + ' ' + d[2].map(function (x) { return '<a href="' + cardHref(x) + '">Card ' + x + '</a>'; }).join(', ') + '</li>'; }).join('') +
      '</ol><p style="margin-top:18px"><a class="btn btn--ghost" href="#/week">See a Full Week of Workflows</a></p></div></div></section>';

    html += '<section class="section' + (PLANS ? '' : ' section--tint') + '" id="progress"><div class="wrap"><h2>Your Progress</h2><div id="progBox"></div></div></section>';
    main.innerHTML = html;

    var ids = F.parts.map(function (p, k) { return 'b' + k; });
    function build() {
      var v = ids.map(function (k) { return document.getElementById(k).value.trim().replace(/[.\s]+$/, ''); });
      var last = v[v.length - 1];
      var first = v.slice(0, -1).filter(Boolean).join(' ');
      var txt = [first, last].filter(Boolean).map(function (x) { return x.charAt(0).toUpperCase() + x.slice(1) + '.'; }).join(' ');
      document.getElementById('builderOut').innerHTML = slipHTML(txt || 'Start typing in the boxes to build your prompt.', { title: 'Your Prompt', open: true });
    }
    ids.forEach(function (k) { document.getElementById(k).addEventListener('input', build); }); build();
    renderProgress();
  }
  function renderProgress() {
    var box = document.getElementById('progBox'); if (!box) return;
    var n = tried().filter(function (id) { return CARD[id]; }).length;
    box.innerHTML = '<div class="progress-big"><strong>' + n + ' of ' + TOTAL + '</strong><div class="bar-track" role="progressbar" aria-valuemin="0" aria-valuemax="' + TOTAL + '" aria-valuenow="' + n + '" aria-label="Task cards tried"><div class="bar-fill" style="width:' + (100 * n / TOTAL) + '%"></div></div>' +
      '<button class="btn btn--ghost btn--small" id="resetProg" type="button">Clear My Progress</button></div>' +
      '<div class="ptable">' + H.apps.map(function (a) { var d = a.cards.filter(isTried).length; return '<a href="#/tool/' + a.slug + '">' + esc(a.name) + '<span>' + d + '/' + a.cards.length + '</span></a>'; }).join('') + '</div>' +
      '<p class="muted" style="margin-top:14px">Progress is stored only in this browser on this device. Nothing is sent anywhere.</p>';
    document.getElementById('resetProg').addEventListener('click', function () {
      if (window.confirm('Clear your tried cards and ticked steps in this browser?')) {
        store.set('tried', []); H.cards.forEach(function (c) { store.set('steps.' + c.id, []); }); updateProgress(); renderProgress(); toast('Progress cleared.');
      }
    });
  }

  function viewPrompts() {
    main.innerHTML = pagehead('Prompt Bank', 'Every prompt in one place. Filter by tool or search, fill in the highlighted parts, then copy.') +
      '<section class="section"><div class="wrap"><div class="filters"><input type="search" id="pf" placeholder="Search prompts, eg. governors" aria-label="Search prompts">' +
      '<button class="fbtn" data-app="" aria-pressed="true">All</button>' + H.apps.map(function (a) { return '<button class="fbtn" data-app="' + a.slug + '" aria-pressed="false">' + esc(a.name) + '</button>'; }).join('') +
      '</div>' + (PLANS ? '<div class="filters"><span class="muted">Plan:</span><button class="fbtn pbtn" data-pf="" aria-pressed="true">Any</button><button class="fbtn pbtn" data-pf="nofree" aria-pressed="false">Works on Free</button><button class="fbtn pbtn" data-pf="premium" aria-pressed="false">Premium only</button></div>' : '') +
      '<p class="count-line" id="pcount" aria-live="polite"></p><div class="bank" id="bank"></div></div></section>';
    var appF = '', q = '', pf = PLANS && myPlan() === 'free' ? 'nofree' : '';
    function render() {
      var list = H.cards.filter(function (c) { return (!appF || c.app === appF) && (!q || (c.title + ' ' + c.prompt + ' ' + c.task).toLowerCase().indexOf(q) > -1) && (!pf || (pf === 'nofree' ? c.plan !== 'premium' : c.plan === 'premium')); });
      document.getElementById('pcount').textContent = plural(list.length, 'prompt');
      document.getElementById('bank').innerHTML = list.map(function (c) {
        return '<div class="bank__item"><span class="tag tag--app">' + esc(APP[c.app].name) + '</span> ' + planBadge(c) +
          slipHTML(c.prompt, { compact: true, titleHTML: '<a href="' + cardHref(c.id) + '">' + esc(c.id + ' ' + c.title) + '</a>' }) + '</div>';
      }).join('') || '<p>No prompts match. Clear the search or choose All.</p>';
    }
    main.querySelectorAll('.fbtn:not(.pbtn)').forEach(function (b) { b.addEventListener('click', function () { appF = b.getAttribute('data-app'); main.querySelectorAll('.fbtn:not(.pbtn)').forEach(function (x) { x.setAttribute('aria-pressed', x === b); }); render(); }); });
    main.querySelectorAll('.pbtn').forEach(function (b) { if (b.getAttribute('data-pf') === pf) { main.querySelectorAll('.pbtn').forEach(function (x) { x.setAttribute('aria-pressed', x === b); }); } b.addEventListener('click', function () { pf = b.getAttribute('data-pf'); main.querySelectorAll('.pbtn').forEach(function (x) { x.setAttribute('aria-pressed', x === b); }); render(); }); });
    document.getElementById('pf').addEventListener('input', function (e) { q = e.target.value.trim().toLowerCase(); render(); });
    render();
  }

  function viewWeek() {
    main.innerHTML = pagehead('A Week With Copilot', 'Five worked workflows that show how the task cards join up across the apps.') +
      '<section class="section"><div class="wrap"><div class="week">' + H.workflows.map(function (w) {
        return '<article><header>' + esc(w.day) + '</header><div class="body"><h3>' + esc(w.title) + '</h3><div class="chain">' + w.apps.map(function (x) { return '<span class="tag tag--app">' + esc(x) + '</span>'; }).join('') + '</div>' +
          '<ol>' + w.steps.map(function (s) { return '<li>' + esc(s).replace(/Cards? (\d+\.\d+)/g, function (m, id) { return '<a href="' + cardHref(id) + '">' + m + '</a>'; }) + '</li>'; }).join('') + '</ol></div></article>';
      }).join('') + '</div>' +
      '<h2 style="margin-top:56px">Extra Prompts for Each Day</h2><div class="bank">' + H.workflows.map(function (w) { return '<div class="bank__item">' + slipHTML(w.prompt, { compact: true, title: w.day + ': ' + w.title, open: true }) + '</div>'; }).join('') + '</div></div></section>';
  }

  function viewExperts() {
    main.innerHTML = pagehead('Ideas From the Experts', 'Leading YouTube channels that teach ' + M.name + ' for creativity, productivity and efficiency, and the ideas from them we built into this space.') +
      '<section class="section"><div class="wrap"><h2>Channels Worth Following</h2><p>Copilot changes every month, so these channels are a good way to keep up. Several creators work for Microsoft but describe their channels as personal projects.</p>' +
      '<ul class="experts">' + H.experts.map(function (e) { return '<li><h3><a href="' + e[1] + '" target="_blank" rel="noopener">' + esc(e[0]) + '</a></h3><p>' + esc(e[2]) + '</p></li>'; }).join('') + '</ul>' +
      '<h2 style="margin-top:56px">Ideas We Built In</h2><div class="tablewrap"><table class="cmp"><thead><tr><th>Idea</th><th>What it means for you</th><th>Where to find it</th></tr></thead><tbody>' +
      H.ideas.map(function (r) { var where = esc(r[2]).replace(/Cards? (\d+\.\d+)/g, function (m, id) { return '<a href="' + cardHref(id) + '">' + m + '</a>'; }).replace('Section 10', '<a href="#/tool/scheduling">Scheduling</a>').replace('Writing a good prompt', '<a href="#/start#prompting">Prompt formula</a>').replace('Where to get help', '<a href="#/help">Help</a>'); return '<tr><td><strong>' + esc(r[0]) + '</strong></td><td>' + esc(r[1]) + '</td><td>' + where + '</td></tr>'; }).join('') +
      '</tbody></table></div><div class="it" style="margin-top:26px"><strong>A Note on Online Videos</strong><p>Some features shown in videos may be in preview, need a different licence, or be switched off by the college. If something does not appear for you, contact the BLT team.</p></div></div></section>';
  }

  function viewHelp() {
    main.innerHTML = pagehead('Help', 'Answers to common problems, a glossary of Copilot terms, and who to contact.') +
      '<section class="section"><div class="wrap"><div class="contact"><span class="pagehead__icon" style="background:var(--purple);color:var(--gold)">' + icon('mailto') + '</span>' +
      '<div><p class="big">Business Learning Technologies Team</p><p>For help with anything on this site or with ' + esc(M.name) + ', email <a href="mailto:blt@wolvcoll.ac.uk"><strong>blt@wolvcoll.ac.uk</strong></a>. Include the card number if your question is about a specific task.</p></div></div></div></section>' +
      '<section class="section section--tint"><div class="wrap two"><div><h2>Troubleshooting</h2><div class="faq">' + H.trouble.map(function (t) { return '<details><summary>' + esc(t[0]) + '</summary><p>' + rich(t[1]) + '</p></details>'; }).join('') + '</div></div>' +
      '<div><h2>Keep Learning</h2><ul class="setup">' +
      [['Ideas from the experts: YouTube channels', '#/experts', false], ['A week with Copilot: worked workflows', '#/week', false], ['Microsoft Copilot video tutorials', 'https://support.microsoft.com/en-gb/topic/25a1b328-79be-4e8a-af96-1f894e52bcf6', true], ['Microsoft Copilot Academy', 'https://aka.ms/copilotacademy', true], ['Back to the AI Learning Hub (all tools)', '../', false]].concat(M.download ? [['Download the full guide (Word)', M.download, false]] : [])
        .map(function (l) { return '<li style="padding:12px 0"><a href="' + l[1] + '"' + (l[2] ? ' target="_blank" rel="noopener"' : '') + '>' + esc(l[0]) + '</a></li>'; }).join('') + '</ul></div></div></section>' +
      '<section class="section"><div class="wrap"><h2>Glossary</h2><dl class="gloss">' + H.glossary.map(function (g) { return '<dt>' + esc(g[0]) + '</dt><dd>' + esc(g[1]) + '</dd>'; }).join('') + '</dl>' +
      '<h2 id="sources" style="margin-top:56px">Sources</h2><p class="muted">Features, limits and steps on this site were checked against Microsoft documentation in December 2026.</p><ul>' +
      H.sources.map(function (s) { return '<li><a href="' + s[1] + '" target="_blank" rel="noopener">' + esc(s[0]) + '</a></li>'; }).join('') + '</ul></div></section>';
  }

  function notFound() {
    main.innerHTML = pagehead('Page Not Found', 'That page does not exist. It may have moved.') +
      '<section class="section"><div class="wrap"><p><a class="btn" href="#/">Go to the home page</a></p></div></section>';
  }

  /* ---------- router */
  var ROUTES = { '': viewHome, start: viewStart, tools: viewTools, tool: viewTool, problems: viewProblems, problem: viewProblem, card: viewCard, prompts: viewPrompts, week: viewWeek, experts: viewExperts, help: viewHelp };
  var NAVMAP = { start: 'start', tools: 'tools', tool: 'tools', card: 'tools', problems: 'problems', problem: 'problems', prompts: 'prompts', help: 'help', experts: 'help', week: 'start' };
  function buildNav() {
    var n = document.getElementById('nav');
    n.innerHTML = [['start', 'Start Here', '#/start'], ['tools', 'Tools', '#/tools'], ['problems', 'Problems', '#/problems'], ['scheduling', APP[M.band.slug].name.split(' ')[0] === 'Scheduled' ? 'Scheduling' : 'Scheduling', '#/tool/' + M.band.slug]]
      .concat(APP.teachers ? [['teachers', 'Teachers', '#/tool/teachers']] : []).concat([['prompts', 'Prompt Bank', '#/prompts'], ['help', 'Help', '#/help']])
      .map(function (x) { return '<a href="' + x[2] + '" data-nav="' + x[0] + '">' + x[1] + '</a>'; }).join('');
    document.getElementById('toolName').textContent = M.name;
    document.querySelectorAll('[data-tool-name]').forEach(function (e) { e.textContent = M.name; });
    var dl = document.getElementById('dlLink'); if (dl) { if (M.download) dl.href = M.download; else dl.parentNode.remove(); }
  }
  var TITLES = { start: 'Start Here', tools: 'Tools', problems: 'Problems', prompts: 'Prompt Bank', week: 'A Week With Copilot', experts: 'Ideas From the Experts', help: 'Help' };
  function route() {
    var raw = location.hash.replace(/^#/, '');
    var bits = raw.split('#'); var path = (bits[0] || '/').replace(/^\//, ''); var anchor = bits[1];
    var seg = path.split('/'); var name = seg[0] || ''; var arg = seg.slice(1).join('/');
    (ROUTES[name] || notFound)(decodeURIComponent(arg));
    var navKey = NAVMAP[name];
    if (name === 'tool' && arg === M.band.slug) navKey = 'scheduling';
    if (name === 'card' && CARD[arg] && CARD[arg].app === M.band.slug) navKey = 'scheduling';
    if (name === 'tool' && arg === 'teachers') navKey = 'teachers';
    if (name === 'card' && CARD[arg] && CARD[arg].app === 'teachers') navKey = 'teachers';
    document.querySelectorAll('.nav a').forEach(function (a) { if (a.getAttribute('data-nav') === navKey) a.setAttribute('aria-current', 'page'); else a.removeAttribute('aria-current'); });
    var t = TITLES[name] || (name === 'tool' && APP[arg] ? APP[arg].name : name === 'card' && CARD[arg] ? CARD[arg].title : name === 'problem' && PROB[arg] ? PROB[arg].title : '');
    document.title = (t ? t + ' | ' : '') + M.name + ' | AI Learning Hub | City of Wolverhampton College';
    document.getElementById('nav').classList.remove('open'); document.getElementById('menuBtn').setAttribute('aria-expanded', 'false');
    if (anchor) { var el = document.getElementById(anchor); if (el) { setTimeout(function () { el.scrollIntoView(); }, 30); return; } }
    window.scrollTo(0, 0);
    if (name) main.focus({ preventScroll: true });
  }
  document.getElementById('menuBtn').addEventListener('click', function () {
    var n = document.getElementById('nav'); var open = n.classList.toggle('open'); this.setAttribute('aria-expanded', open);
  });
  window.addEventListener('hashchange', route);
  buildNav();
  renderPlanSwitch();
  updateProgress();
  route();
})();
