/* OVO · Estudio — app de estudio sin conexión, en pixel art.
   Contenido en content/*.js; dibujos en pixel.js. El progreso queda en este dispositivo. */
(function () {
  'use strict';

  var OVO = window.OVO, PIX = window.PIX;
  var KEY = 'ovo-estudio-v1';
  var DAY = 86400000;
  var SES_GAP = 30 * 60 * 1000;
  var app = document.getElementById('app');
  var layer = document.getElementById('layer');

  /* ───────────────────────── utilidades ───────────────────────── */
  function esc(s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }
  function fmt(s) {
    var h = esc(s);
    h = h.replace(/\[\[([\w-]+)\|([^\]]+)\]\]/g, function (m, id, t) {
      return '<button type="button" class="term" data-act="term" data-id="' + id + '">' + t + '</button>';
    });
    h = h.replace(/==([\s\S]+?)==/g, '<mark>$1</mark>');
    h = h.replace(/\*\*([\s\S]+?)\*\*/g, '<strong>$1</strong>');
    return h;
  }
  function shuffle(a) {
    a = a.slice();
    for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)); var t = a[i]; a[i] = a[j]; a[j] = t; }
    return a;
  }
  function range(n) { var a = []; for (var i = 0; i < n; i++) a.push(i); return a; }
  function pct(x) { return Math.round(x * 100); }
  function now() { return Date.now(); }
  function days(t) { return t ? (now() - t) / DAY : 999; }
  function $(s, el) { return (el || document).querySelector(s); }
  function norm(s) { return String(s).toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, ''); }
  function nf(x) { return String(Math.round(x * 10) / 10).replace('.', ','); }
  function pic(n, c) { return PIX.icon(n, c); }

  /* ───────────────────────── progreso guardado ───────────────────────── */
  function fresh() {
    return {
      v: 1, created: now(), ses: { n: 0, last: 0 }, pos: null,
      seen: {}, bd: {}, ad: {}, ud: {}, boss: {}, q: {}, pre: {}, warm: -1, xp: 0,
      lt: { best: 0, plays: 0 }, set: { size: 'm', theme: 'auto', av: 0, snd: false }, tips: {}
    };
  }
  function fixState(s) {
    var f = fresh();
    if (!s || typeof s !== 'object') return f;
    var hadXp = typeof s.xp === 'number';
    Object.keys(f).forEach(function (k) {
      if (k === 'pos') { if (typeof s.pos !== 'string') s.pos = null; return; }
      if (s[k] == null || typeof s[k] !== typeof f[k]) s[k] = f[k];
    });
    if (typeof s.ses.n !== 'number') s.ses = f.ses;
    Object.keys(f.set).forEach(function (k) { if (s.set[k] == null) s.set[k] = f.set[k]; });
    if (!hadXp) {
      // progreso de la versión anterior: XP por lo que ya habías hecho
      var xp = 0;
      Object.keys(s.q).forEach(function (id) { var e = s.q[id]; xp += ((e && e.ok) ? e.ok.length : 0) * 10; });
      xp += Object.keys(s.ad).length * 30;
      Object.keys(s.boss).forEach(function (u) { if (s.boss[u] && s.boss[u].beaten) xp += 100; });
      s.xp = xp;
    }
    return s;
  }
  var S = (function () {
    try { var raw = localStorage.getItem(KEY); if (raw) return fixState(JSON.parse(raw)); } catch (e) { /* sin acceso */ }
    return fresh();
  })();
  var saveFailed = false;
  function save() {
    try { localStorage.setItem(KEY, JSON.stringify(S)); saveFailed = false; }
    catch (e) { if (!saveFailed) toast('No se pudo guardar el progreso en este dispositivo.'); saveFailed = true; }
  }
  function touchSession() {
    var t = now();
    if (!S.ses.last || t - S.ses.last > SES_GAP) S.ses.n++;
    S.ses.last = t;
  }

  /* ───────────────────────── índice del contenido ───────────────────────── */
  var IDX;
  function build() {
    IDX = { units: [], unit: {}, author: {}, authors: [], block: {}, card: {}, q: {}, qs: [], terms: {}, seq: [], seqAt: {} };
    var figN = 0;
    OVO.units.forEach(function (meta) {
      var d = OVO.data[meta.id];
      var u = { id: meta.id, num: meta.num, meta: meta, intro: !!meta.intro, ok: !!d, authors: [], blocks: [], qs: [], boss: null };
      IDX.units.push(u); IDX.unit[u.id] = u;
      if (!d) return;
      var terms = d.terms || {};
      for (var k in terms) IDX.terms[k] = terms[k];
      var addBlock = function (b, a) {
        var bl = { id: b.id, title: b.title, star: !!b.star, p: b.p, unit: u, author: a, cards: [], qs: [] };
        b.cards.forEach(function (els, i) {
          var c = { id: b.id + '#' + i, i: i, els: els, block: bl };
          bl.cards.push(c); IDX.card[c.id] = c;
        });
        (b.qs || []).forEach(function (q0) {
          var q = Object.assign({}, q0, { block: bl, unit: u, author: a, star: !!b.star });
          bl.qs.push(q); u.qs.push(q); IDX.q[q.id] = q; IDX.qs.push(q);
        });
        u.blocks.push(bl); if (a) a.blocks.push(bl);
        IDX.block[bl.id] = bl;
      };
      (d.blocks || []).forEach(function (b) { addBlock(b, null); });
      (d.authors || []).forEach(function (a0) {
        var a = Object.assign({}, a0);
        a.blocks = []; a.unit = u; a.n = ++figN;
        u.authors.push(a); IDX.author[a.id] = a; IDX.authors.push(a);
        a0.blocks.forEach(function (b) { addBlock(b, a); });
      });
      if (d.boss) {
        u.boss = {
          name: d.boss.name, taunt: d.boss.taunt, defeat: d.boss.defeat, box: d.boss.box,
          qs: d.boss.qs.map(function (q0) {
            var q = Object.assign({}, q0, { boss: true, unit: u, block: null, author: null, star: q0.star !== false });
            IDX.q[q.id] = q; u.qs.push(q);
            return q;
          })
        };
      }
    });
    var push = function (key, st) { st.key = key; IDX.seqAt[key] = IDX.seq.length; IDX.seq.push(st); };
    IDX.units.forEach(function (u) {
      if (!u.ok) return;
      push('U:' + u.id, { t: 'U', u: u });
      var addBlocks = function (bs) {
        bs.forEach(function (b) {
          b.cards.forEach(function (c) { push('C:' + c.id, { t: 'C', c: c }); });
          push('K:' + b.id, { t: 'K', b: b });
        });
      };
      if (u.authors.length) {
        u.authors.forEach(function (a) { push('A:' + a.id, { t: 'A', a: a }); addBlocks(a.blocks); push('Z:' + a.id, { t: 'Z', a: a }); });
      } else addBlocks(u.blocks);
      if (u.boss) push('B:' + u.id, { t: 'B', u: u });
      push('E:' + u.id, { t: 'E', u: u });
    });
  }

  /* ───────────────────────── dominio, XP y repaso ───────────────────────── */
  function st(q) { return S.q[q.id]; }
  function okCount(q) { var s = st(q); return s && s.ok ? s.ok.length : 0; }
  function lv(q) { var s = st(q); if (!s || !s.n) return 0; var k = okCount(q); return k >= 3 ? 4 : k + 1; }
  function qm(q) { return Math.min(okCount(q), 3) / 3; }
  function wavg(qs) {
    var w = 0, t = 0;
    qs.forEach(function (q) { var k = q.star ? 2 : 1; w += k; t += k * qm(q); });
    return w ? t / w : 0;
  }
  function blockQs(bs) { var r = []; bs.forEach(function (b) { r = r.concat(b.qs); }); return r; }
  function authorMast(a) { return wavg(blockQs(a.blocks)); }
  function unitMast(u) { return u.ok ? wavg(u.qs) : 0; }
  function prep() {
    var us = IDX.units.filter(function (u) { return !u.intro; });
    var t = 0; us.forEach(function (u) { t += unitMast(u); });
    return us.length ? t / us.length : 0;
  }
  function isRead(q) { return q.block && !!S.bd[q.block.id]; }
  function unitDone(u) { return !!S.ud[u.id]; }

  function levelOf(xp) { var L = 1; while (xp >= 50 * L * (L + 1)) L++; return L; }
  function levelInfo(xp) {
    var L = levelOf(xp), lo = 50 * (L - 1) * L, hi = 50 * L * (L + 1);
    return { level: L, into: xp - lo, need: hi - lo, pct: Math.round((xp - lo) / (hi - lo) * 100) };
  }
  var pendingLevel = 0;
  function addXP(n) {
    if (!n) return;
    var before = levelOf(S.xp);
    S.xp += n;
    var after = levelOf(S.xp);
    if (after > before) { pendingLevel = after; sfx('lvl'); }
  }

  function record(q, res) {
    var s = S.q[q.id] || (S.q[q.id] = { n: 0, ok: [], last: 0, ls: 0, res: null });
    s.n++; s.last = now(); s.ls = S.ses.n; s.res = res;
    if (res === 'ok') {
      if (s.ok.indexOf(S.ses.n) < 0) s.ok.push(S.ses.n);
      if (s.ok.length > 3) s.ok = s.ok.slice(-3);
      if (s.trap) s.fixed = 1;
    } else if (res === 'wrong' || res === 'trap') {
      s.ok = [];
      if (res === 'trap') { s.trap = 1; s.fixed = 0; }
    }
  }
  function prio(q) {
    var s = st(q);
    if (!s || !s.n) return 2.2 + (q.star ? 0.4 : 0);
    var p = 0;
    if (s.res === 'trap') p += 4; else if (s.res === 'wrong') p += 3; else if (s.res === 'doubt' || s.res === 'almost') p += 2;
    p += (4 - lv(q)) * 0.8;
    p += Math.min(days(s.last), 10) * 0.25;
    if (q.star) p += 0.4;
    if (s.trap && !s.fixed) p += 1;
    return p + Math.random() * 0.3;
  }
  function dueAnswered() {
    return IDX.qs.filter(function (q) {
      var s = st(q);
      if (!s || !s.n || !isRead(q) || s.ls === S.ses.n) return false;
      return lv(q) < 4 || days(s.last) >= 7;
    });
  }
  function byPrio(a, b) { return prio(b) - prio(a); }
  function interleave(qs) {
    var a = shuffle(qs);
    for (var i = 1; i < a.length; i++) {
      if (a[i].author && a[i - 1].author && a[i].author === a[i - 1].author) {
        for (var j = i + 1; j < a.length; j++) {
          if (a[j].author !== a[i - 1].author) { var t = a[i]; a[i] = a[j]; a[j] = t; break; }
        }
      }
    }
    return a;
  }
  function bossQs() { var r = []; IDX.units.forEach(function (u) { if (u.boss) r = r.concat(u.boss.qs); }); return r; }
  function trapsOpen() { return IDX.qs.concat(bossQs()).filter(function (q) { var s = st(q); return s && s.trap && !s.fixed; }); }

  /* ───────────────────────── sonidos 8 bits (opcionales) ───────────────────────── */
  var AC = null;
  function sfx(type) {
    if (!S.set.snd) return;
    var seq = {
      ok: [[660, 0.06], [880, 0.1]], bad: [[220, 0.12], [150, 0.16]], hit: [[200, 0.05], [130, 0.08]],
      crit: [[523, 0.05], [784, 0.05], [1046, 0.1]], win: [[523, 0.09], [659, 0.09], [784, 0.09], [1046, 0.25]],
      lose: [[392, 0.12], [311, 0.12], [233, 0.3]], lvl: [[784, 0.07], [988, 0.07], [1175, 0.14]], pick: [[880, 0.03]]
    }[type];
    if (!seq) return;
    try {
      AC = AC || new (window.AudioContext || window.webkitAudioContext)();
      var t = AC.currentTime;
      seq.forEach(function (n) {
        var o = AC.createOscillator(), g = AC.createGain();
        o.type = 'square'; o.frequency.value = n[0];
        g.gain.setValueAtTime(0.05, t); g.gain.exponentialRampToValueAtTime(0.0001, t + n[1]);
        o.connect(g); g.connect(AC.destination); o.start(t); o.stop(t + n[1]);
        t += n[1];
      });
    } catch (e) { /* sin audio */ }
  }

  /* ───────────────────────── armado de sesiones ───────────────────────── */
  var R = null;

  function stepDone(s) {
    switch (s.t) {
      case 'C': return !!S.seen[s.c.id];
      case 'K': return !!S.bd[s.b.id];
      case 'Z': return !!S.ad[s.a.id];
      case 'B': return !!S.boss[s.u.id];
      case 'E': return !!S.ud[s.u.id];
    }
    return false;
  }
  // Saltea lo ya hecho (por ejemplo, al actualizar la app con progreso guardado de una versión anterior).
  function skipDone(i) {
    while (i < IDX.seq.length) {
      var s = IDX.seq[i];
      if (s.t === 'U' || s.t === 'A') {
        var j = i;
        while (j < IDX.seq.length && (IDX.seq[j].t === 'U' || IDX.seq[j].t === 'A')) j++;
        if (j < IDX.seq.length && stepDone(IDX.seq[j])) { i = j; continue; }
        return i;
      }
      if (!stepDone(s)) return i;
      i++;
    }
    return i;
  }
  function seqIndex() {
    if (S.pos && S.pos !== 'END' && IDX.seqAt[S.pos] != null) return skipDone(IDX.seqAt[S.pos]);
    // sin posición válida: primer paso sin hacer, empezando por su presentación si no hay nada hecho antes
    for (var i = 0; i < IDX.seq.length; i++) {
      var s = IDX.seq[i];
      if (s.t === 'U' || s.t === 'A') continue;
      if (!stepDone(s)) {
        var j = i;
        while (j > 0 && (IDX.seq[j - 1].t === 'A' || IDX.seq[j - 1].t === 'U')) j--;
        return j;
      }
    }
    return IDX.seq.length;
  }
  function takeRetries() {
    var r = R.retry.map(function (id) { return { t: 'q', q: id, ctx: 'retry' }; });
    R.retry = [];
    return r;
  }
  function closureQs(a) {
    var pool = shuffle(blockQs(a.blocks).filter(function (q) { return q.tr === 2; }));
    pool.sort(function (x, y) { return (lv(x) > 0) - (lv(y) > 0); });
    var used = {}, pick = [];
    var idea = pool.filter(function (q) { return q.k === 'idea'; })[0];
    if (idea) { pick.push(idea); used[idea.block.id] = 1; }
    pool.forEach(function (q) { if (pick.length < 3 && !used[q.block.id] && pick.indexOf(q) < 0) { used[q.block.id] = 1; pick.push(q); } });
    pool.forEach(function (q) { if (pick.length < 3 && pick.indexOf(q) < 0) pick.push(q); });
    return pick;
  }
  function bossItems(u) {
    var n = u.boss.qs.length;
    R.boss = { u: u.id, hp: 100, max: 100, hearts: 3, n: 0, total: n, full: Math.ceil(100 / Math.ceil(n * 0.7)), fx: null };
    return [{ t: 'bossIntro', u: u.id }]
      .concat(shuffle(u.boss.qs).map(function (q) { return { t: 'q', q: q.id, ctx: 'boss' }; }))
      .concat([{ t: 'bossEnd', u: u.id }]);
  }
  function expand(s) {
    switch (s.t) {
      case 'U': return [{ t: 'unit', u: s.u.id }];
      case 'A': return [{ t: 'author', a: s.a.id }];
      case 'C': return [{ t: 'card', c: s.c.id, fam: true }];
      case 'K': {
        var items = s.b.qs.filter(function (q) { return q.tr === 1; }).slice(0, 3)
          .map(function (q) { return { t: 'q', q: q.id, ctx: 'check' }; });
        items = items.concat(takeRetries());
        return items.length ? items : [{ t: 'noop' }];
      }
      case 'Z':
        return [{ t: 'closure', a: s.a.id }]
          .concat(closureQs(s.a).map(function (q) { return { t: 'q', q: q.id, ctx: 'closure' }; }))
          .concat(takeRetries())
          .concat([{ t: 'figu', a: s.a.id }]);
      case 'B': return bossItems(s.u);
      case 'E': return [{ t: 'unitEnd', u: s.u.id }];
    }
    return [{ t: 'noop' }];
  }
  function famFill() {
    var i = seqIndex();
    if (i >= IDX.seq.length) { R.queue.push({ t: 'end' }); return; }
    var s = IDX.seq[i];
    S.pos = s.key;
    var items = expand(s);
    items.forEach(function (x) { x.seq = s.key; });
    items[items.length - 1].last = true;
    R.queue = R.queue.concat(items);
  }
  function completeSeq(key) {
    var i = IDX.seqAt[key];
    var s = IDX.seq[i];
    if (!s) return;
    if (s.t === 'C') S.seen[s.c.id] = 1;
    if (s.t === 'K') S.bd[s.b.id] = now();
    if (s.t === 'Z' && !S.ad[s.a.id]) { S.ad[s.a.id] = now(); addXP(30); }
    if (s.t === 'E' && !S.ud[s.u.id]) { S.ud[s.u.id] = now(); addXP(50); }
    var nx = IDX.seq[i + 1];
    S.pos = nx ? nx.key : 'END';
    save();
  }
  function qItems(qs, ctx) { return qs.map(function (q) { return { t: 'q', q: q.id, ctx: ctx }; }); }

  function refItems(u) {
    var items = [];
    u.blocks.forEach(function (b) {
      var open = b.qs.filter(function (q) { return lv(q) < 4; });
      if (!open.length) return;
      var weak = b.qs.some(function (q) { var s = st(q); return s && (s.res === 'wrong' || s.res === 'trap' || s.res === 'doubt' || s.res === 'almost'); }) ||
        b.qs.some(function (q) { return q.tr === 1 && lv(q) <= 1; });
      open.sort(function (x, y) { return lv(x) - lv(y) || x.tr - y.tr; });
      if (weak) {
        b.cards.forEach(function (c) { items.push({ t: 'card', c: c.id, reread: true, first: true }); });
        R.shown[b.id] = 1;
      }
      items = items.concat(qItems(open.slice(0, 3), 'ref'));
    });
    return items;
  }
  function buildMode(mode, o) {
    var read = IDX.qs.filter(isRead);
    var open = read.filter(function (q) { return lv(q) < 4; });
    switch (mode) {
      case 'rev': {
        var due = dueAnswered().sort(byPrio).slice(0, 15);
        if (due.length < 15) {
          var news = shuffle(read.filter(function (q) { return !lv(q); }));
          due = due.concat(news.slice(0, 15 - due.length));
        }
        if (!due.length) due = shuffle(open.length ? open : read).sort(function (x, y) { return qm(x) - qm(y); }).slice(0, 12);
        return qItems(interleave(due), 'rev');
      }
      case 'ref': return refItems(IDX.unit[o.u]);
      case 'int': {
        var pool = open.filter(function (q) { return q.k === 'case' || q.k === 'idea' || q.ty === 'cls' || q.ty === 'match' || q.ty === 'spot' || q.ty === 'cloze'; });
        if (pool.length < 12) pool = pool.concat(shuffle(open.filter(function (q) { return pool.indexOf(q) < 0; })).slice(0, 12 - pool.length));
        return qItems(interleave(shuffle(pool).slice(0, 12)), 'int');
      }
      case 'sim': {
        var bq = [];
        IDX.units.forEach(function (u) { if (u.boss && unitDone(u)) bq = bq.concat(u.boss.qs); });
        var defs = read.filter(function (q) { return q.def; });
        return qItems(shuffle(bq.concat(defs)).slice(0, 12), 'sim');
      }
      case 'ult': {
        var u = read.filter(function (q) { var s = st(q); return lv(q) < 4 && (q.star || q.def || q.k === 'idea' || (s && s.trap && !s.fixed)); });
        return qItems(interleave(u.sort(byPrio).slice(0, 20)), 'ult');
      }
      case 'trap': return qItems(interleave(trapsOpen()), 'trap');
      case 'aut': {
        var a = IDX.author[o.a];
        var aq = blockQs(a.blocks).filter(isRead);
        var ao = aq.filter(function (q) { return lv(q) < 4; });
        return qItems((ao.length ? ao : aq).sort(byPrio).slice(0, 12), 'aut');
      }
      case 'read': {
        var ar = IDX.author[o.a], items = [];
        ar.blocks.forEach(function (b) { if (S.bd[b.id]) b.cards.forEach(function (c) { items.push({ t: 'card', c: c.id, rd: true }); }); });
        return items;
      }
      case 'boss': return bossItems(IDX.unit[o.u]);
    }
    return [];
  }

  function newRun(mode, o) {
    return { mode: mode, o: o || {}, queue: [], i: 0, retry: [], again: {}, shown: {}, log: [], boss: null, cur: null, prep0: prep(), xp0: S.xp, anim: true };
  }
  function startFam() {
    touchSession();
    R = newRun('fam');
    var due = dueAnswered().sort(byPrio).slice(0, 4);
    if (S.warm !== S.ses.n && due.length) {
      S.warm = S.ses.n;
      R.queue.push({ t: 'warm', n: due.length });
      R.queue = R.queue.concat(qItems(due, 'warm').map(function (x) { x.seq = 'warm'; return x; }));
    }
    famFill();
    save();
    renderRun();
  }
  function startMode(mode, o) {
    touchSession();
    R = newRun(mode, o);
    var items = buildMode(mode, o || {});
    if (!items.length) { R = null; toast(mode === 'trap' ? 'No tenés trampas abiertas.' : 'Todavía no hay preguntas para esto.'); return; }
    R.queue = items;
    if (mode !== 'boss') R.queue.push({ t: 'summary' });
    renderRun();
  }
  function next() {
    var it = R.queue[R.i];
    if (it && it.ctx === 'boss' && R.boss && (R.boss.hp <= 0 || R.boss.hearts <= 0)) {
      for (var j = R.i + 1; j < R.queue.length; j++) if (R.queue[j].t === 'bossEnd') { R.i = j - 1; break; }
    }
    if (it && it.last) completeSeq(it.seq);
    R.i++;
    R.cur = null; R.anim = true;
    if (R.boss) R.boss.fx = null;
    if (R.mode === 'fam' && R.i >= R.queue.length) famFill();
    if (R.i >= R.queue.length) { closeRun(); return; }
    renderRun();
  }
  function closeRun(msg) {
    R = null;
    layer.innerHTML = '';
    document.body.classList.remove('run-open');
    renderTab();
    if (msg) toast(msg);
  }

  /* ───────────────────────── tarjetas ───────────────────────── */
  function renderEls(els) {
    return els.map(function (el) {
      if (typeof el === 'string') return '<p>' + fmt(el) + '</p>';
      if (el.h) return '<h4 class="r-h">' + fmt(el.h) + '</h4>';
      if (el.quote) return '<blockquote>' + fmt(el.quote) + '</blockquote>';
      if (el.ul) return '<ul>' + el.ul.map(function (x) { return '<li>' + fmt(x) + '</li>'; }).join('') + '</ul>';
      if (el.ol) return '<ol start="' + (el.start || 1) + '">' + el.ol.map(function (x) { return '<li>' + fmt(x) + '</li>'; }).join('') + '</ol>';
      if (el.rows) {
        return '<div class="rows">' + el.rows.map(function (r) {
          return '<div class="row"><div class="row-a">' + fmt(r.a) + (r.b ? '<span class="row-b">' + fmt(r.b) + '</span>' : '') + '</div>' +
            (r.c ? '<div class="row-c">' + fmt(r.c) + '</div>' : '') + (r.d ? '<div class="row-d">' + fmt(r.d) + '</div>' : '') + '</div>';
        }).join('') + '</div>';
      }
      if (el.cmp) {
        return '<div class="cmp"><div class="cmp-head"><span>' + esc(el.cmp.cols[0]) + '</span><span>' + esc(el.cmp.cols[1]) + '</span></div>' +
          el.cmp.rows.map(function (r) {
            return '<div class="cmp-row"><div class="cmp-label">' + fmt(r[0]) + '</div><div class="cmp-cells"><div>' + fmt(r[1]) + '</div><div>' + fmt(r[2]) + '</div></div></div>';
          }).join('') + '</div>';
      }
      if (el.kase) {
        return '<div class="kase"><div class="kase-av">' + pic('person') + '</div><div><div class="kase-name">' + esc(el.kase.name) +
          '</div><div class="kase-meta">' + esc(el.kase.meta) + '</div><p>' + fmt(el.kase.text) + '</p></div></div>';
      }
      return '';
    }).join('');
  }
  function cardIds(q) {
    if (!q.block) return [];
    var cs = Array.isArray(q.c) ? q.c : [q.c];
    return cs.map(function (i) { return q.block.cards[i] && q.block.cards[i].id; }).filter(Boolean);
  }
  function who(b) { return b.author ? b.author.theme : b.unit.meta.title; }

  /* ───────────────────────── preguntas ───────────────────────── */
  function opts(q) {
    return q.o.map(function (o) {
      var t = Array.isArray(o) ? o[0] : o;
      return { ok: t.charAt(0) === '*', t: t.replace(/^\*/, ''), why: Array.isArray(o) ? o[1] : null };
    });
  }
  function clozeOk(q, i) { for (var j = 0; j < q.b[i].length; j++) if (q.b[i][j].charAt(0) === '*') return j; return -1; }
  function initCur(q) {
    var c = { qid: q.id, done: false, res: null, sel: -1, msel: {}, seq: [], assign: [], active: 0, cz: [], czA: 0, cl: [], perm: [], bperm: [] };
    if (q.ty === 'mc' || q.ty === 'multi') c.perm = shuffle(range(q.o.length));
    if (q.ty === 'order') {
      c.perm = shuffle(range(q.items.length));
      var same = c.perm.every(function (x, i) { return x === i; });
      if (same && c.perm.length > 1) { var t = c.perm[0]; c.perm[0] = c.perm[1]; c.perm[1] = t; }
    }
    if (q.ty === 'match') { c.perm = shuffle(range(q.pairs.length)); c.assign = q.pairs.map(function () { return -1; }); }
    if (q.ty === 'cloze') { c.cz = q.b.map(function () { return -1; }); c.bperm = q.b.map(function (b) { return shuffle(range(b.length)); }); }
    if (q.ty === 'cls') { c.perm = shuffle(range(q.items.length)); c.cl = q.items.map(function () { return -1; }); }
    return c;
  }
  function complete(q, c) {
    switch (q.ty) {
      case 'mc': case 'spot': return c.sel >= 0;
      case 'multi': return Object.keys(c.msel).some(function (k) { return c.msel[k]; });
      case 'order': return c.seq.length === q.items.length;
      case 'match': return c.assign.every(function (x) { return x >= 0; });
      case 'cloze': return c.cz.every(function (x) { return x >= 0; });
      case 'cls': return c.cl.every(function (x) { return x >= 0; });
    }
    return false;
  }
  function grade(q, c) {
    var errors = 0, total = 1;
    switch (q.ty) {
      case 'mc': errors = opts(q)[c.sel].ok ? 0 : 1; break;
      case 'spot': errors = q.s[c.sel].charAt(0) === '*' ? 0 : 1; break;
      case 'multi': total = q.o.length; opts(q).forEach(function (o, i) { if (!!c.msel[i] !== o.ok) errors++; }); break;
      case 'order': total = q.items.length; c.seq.forEach(function (x, k) { if (x !== k) errors++; }); break;
      case 'match': total = q.pairs.length; c.assign.forEach(function (x, i) { if (x !== i) errors++; }); break;
      case 'cloze': total = q.b.length; c.cz.forEach(function (x, i) { if (x !== clozeOk(q, i)) errors++; }); break;
      case 'cls': total = q.items.length; c.cl.forEach(function (x, i) { if (x !== q.items[i][1]) errors++; }); break;
    }
    if (!errors) return 'right';
    if (q.ty === 'order') return (errors === 2 && total >= 4) ? 'almost' : 'wrong';
    if (errors === 1 && total >= 3 && q.ty !== 'mc' && q.ty !== 'spot') return 'almost';
    return 'wrong';
  }
  var KIND = { mc: 'Concepto', multi: 'Elegí las que van', spot: 'Cazá el error', order: 'Ordená', match: 'Uní', cloze: 'Completá', cls: 'Clasificá' };
  function kindLabel(q) {
    if (q.boss) return 'Pregunta de examen';
    if (q.k === 'idea') return 'La idea de la unidad';
    if (q.k === 'case') return 'Caso';
    if (q.def) return 'Definición';
    return KIND[q.ty];
  }
  function mk(on, multi) { return '<span class="mk ' + (multi ? 'sq' : '') + '">' + (on ? pic('check') : '') + '</span>'; }

  function qBody(q, c) {
    var h = '', d = c.done;
    if (q.ty === 'mc' || q.ty === 'multi') {
      var os = opts(q), multi = q.ty === 'multi';
      h += '<div class="opts" role="group">';
      c.perm.forEach(function (i) {
        var o = os[i], cls = 'opt', why = '', mark = false;
        var on = multi ? !!c.msel[i] : c.sel === i;
        if (!d) { if (on) { cls += ' sel'; mark = true; } }
        else if (o.ok && on) { cls += ' good'; mark = true; }
        else if (!o.ok && on) { cls += ' bad'; mark = true; if (o.why) why = '<span class="why">' + esc(o.why) + '</span>'; }
        else if (o.ok) { cls += multi ? ' miss' : ' good'; mark = !multi; }
        else cls += ' dim';
        h += '<button type="button" class="' + cls + '" data-act="pick" data-i="' + i + '" ' + (d ? 'disabled' : '') + ' aria-pressed="' + on + '">' +
          mk(mark, multi) + '<span>' + esc(o.t) + why + '</span></button>';
      });
      h += '</div>';
      if (multi && !d) h += '<p class="q-sub">Puede haber varias.</p>';
    } else if (q.ty === 'spot') {
      h += '<div class="spot-list" role="group">';
      q.s.forEach(function (s, i) {
        var bad = s.charAt(0) === '*', cls = 'spot-seg';
        if (!d) { if (c.sel === i) cls += ' sel'; }
        else if (bad) cls += c.sel === i ? ' found' : ' bad';
        else if (c.sel === i) cls += ' picked';
        h += '<button type="button" class="' + cls + '" data-act="seg" data-i="' + i + '" ' + (d ? 'disabled' : '') + ' aria-pressed="' + (c.sel === i) + '">' + esc(s.replace(/^\*/, '')) + '</button>';
      });
      h += '</div>';
      if (d) h += '<p class="fix"><strong>Corrección:</strong> ' + esc(q.fix) + '</p>';
    } else if (q.ty === 'order') {
      h += '<div class="ord-ans">';
      if (!c.seq.length) h += '<div class="ph">Tocá los ítems en orden.</div>';
      c.seq.forEach(function (x, k) {
        var cls = 'ord-it';
        if (d) cls += x === k ? ' good' : ' bad';
        h += '<button type="button" class="' + cls + '" data-act="ord-del" data-k="' + k + '" ' + (d ? 'disabled' : '') + '><span class="num">' + (k + 1) + '</span><span>' + esc(q.items[x]) + '</span></button>';
      });
      h += '</div>';
      if (!d) {
        h += '<div class="ord-pool">';
        c.perm.forEach(function (x) {
          if (c.seq.indexOf(x) < 0) h += '<button type="button" class="ord-it" data-act="ord-add" data-i="' + x + '"><span>' + esc(q.items[x]) + '</span></button>';
        });
        h += '</div>';
      }
    } else if (q.ty === 'match') {
      h += '<div class="mt">';
      q.pairs.forEach(function (p, i) {
        var a = c.assign[i], cls = 'mt-row';
        if (!d && c.active === i) cls += ' active';
        if (d) cls += a === i ? ' good' : ' bad';
        h += '<button type="button" class="' + cls + '" data-act="mrow" data-i="' + i + '" ' + (d ? 'disabled' : '') + '><div class="mt-l">' + esc(p[0]) + '</div>' +
          '<div class="mt-slot ' + (a >= 0 ? 'filled' : '') + '">' + (a >= 0 ? esc(q.pairs[a][1]) : (c.active === i ? 'Elegí abajo…' : 'Sin elegir')) + '</div>' +
          (d && a !== i ? '<div class="mt-right">Correcta: ' + esc(p[1]) + '</div>' : '') + '</button>';
      });
      h += '</div>';
      if (!d && c.assign.indexOf(-1) < 0) {
        h += '<p class="pool-l">Listo. Para cambiar una, tocá su fila.</p>';
      } else if (!d) {
        h += '<p class="pool-l">Opciones para “' + esc(q.pairs[c.active][0]) + '”</p><div class="pool">';
        c.perm.forEach(function (j) {
          var used = c.assign.indexOf(j) >= 0;
          h += '<button type="button" class="chip-opt ' + (used ? 'used' : '') + '" data-act="mopt" data-j="' + j + '">' + esc(q.pairs[j][1]) + '</button>';
        });
        h += '</div>';
      }
    } else if (q.ty === 'cloze') {
      var parts = q.text.split(/\{(\d)\}/);
      h += '<p class="cz">';
      parts.forEach(function (p, k) {
        if (k % 2 === 0) { h += esc(p); return; }
        var i = +p, v = c.cz[i], cls = 'blank';
        if (v >= 0) cls += ' filled';
        if (!d && c.czA === i) cls += ' active';
        var txt = v >= 0 ? q.b[i][v].replace(/^\*/, '') : '(' + (i + 1) + ')';
        if (d) {
          var okj = clozeOk(q, i);
          cls += v === okj ? ' good' : ' bad';
          h += '<span class="' + cls + '">' + esc(txt) + '</span>' + (v !== okj ? ' <span class="blank good">' + esc(q.b[i][okj].replace(/^\*/, '')) + '</span>' : '');
        } else {
          h += '<span role="button" tabindex="0" class="' + cls + '" data-act="cz-b" data-i="' + i + '">' + esc(txt) + '</span>';
        }
      });
      h += '</p>';
      if (!d) {
        h += '<p class="pool-l">Opciones para el espacio ' + (c.czA + 1) + '</p><div class="pool">';
        c.bperm[c.czA].forEach(function (j) {
          h += '<button type="button" class="chip-opt" data-act="cz-o" data-j="' + j + '">' + esc(q.b[c.czA][j].replace(/^\*/, '')) + '</button>';
        });
        h += '</div>';
      }
    } else if (q.ty === 'cls') {
      h += '<div class="cl">';
      c.perm.forEach(function (i) {
        var it = q.items[i], v = c.cl[i];
        h += '<div class="cl-row"><div class="cl-t">' + esc(it[0]) + '</div><div class="segc">';
        q.cats.forEach(function (cat, k) {
          var cls = '';
          if (!d) { if (v === k) cls = 'sel'; }
          else if (v === k) cls = k === it[1] ? 'good' : 'bad';
          else if (k === it[1]) cls = 'should';
          h += '<button type="button" class="' + cls + '" data-act="cls" data-i="' + i + '" data-c="' + k + '" ' + (d ? 'disabled' : '') + '>' + esc(cat) + '</button>';
        });
        h += '</div></div>';
      });
      h += '</div>';
    }
    return h;
  }

  function fbHtml(q, c, it) {
    var T = {
      ok: ['Correcta', 'check', 'fb-ok'],
      doubt: ['Correcta, pero dudaste', 'q', 'fb-doubt'],
      almost: ['Casi: un solo error', 'q', 'fb-almost'],
      wrong: ['Incorrecta', 'x', 'fb-wrong'],
      trap: ['Trampa: estabas seguro y no era', 'skull', 'fb-trap']
    }[c.res];
    var h = '<div class="fb ' + T[2] + '" role="status"><div class="fb-t">' + pic(T[1]) + '<span>' + esc(T[0]) + '</span>' +
      (c.xp ? '<span class="xp-chip">' + pic('star') + '+' + c.xp + ' XP</span>' : '') + '</div>';
    if (it && it.ctx === 'boss' && R.boss && c.fx) {
      var f = c.fx, bn = esc(q.unit.boss.name);
      if (f.dmg) h += '<p class="battle-line">' + (f.crit ? '¡Golpe crítico! ' : f.dmg < R.boss.full / 2 ? 'Rozaste: ' : 'Golpe: ') + 'le sacaste ' + f.dmg + ' de vida a ' + bn + '.</p>';
      if (f.lost) h += '<p class="battle-line">' + bn + ' te golpea: perdiste ' + f.lost + (f.lost === 1 ? ' corazón.' : ' corazones.') + '</p>';
    }
    if (q.ty === 'multi' && c.res !== 'ok' && c.res !== 'doubt') {
      var whys = [];
      opts(q).forEach(function (o, i) { if (!o.ok && c.msel[i] && o.why) whys.push('<b>' + esc(o.t) + ':</b> ' + esc(o.why)); });
      if (whys.length) h += '<p>' + whys.join('<br>') + '</p>';
    }
    if (q.ty === 'order' && c.res !== 'ok' && c.res !== 'doubt') {
      h += '<p><b>Orden correcto:</b> ' + q.items.map(function (t, i) { return (i + 1) + '. ' + esc(t); }).join('; ') + '.</p>';
    }
    if (c.res === 'doubt') h += '<p>Un acierto con duda no suma dominio: vuelve antes.</p>';
    if (c.res === 'almost') h += '<p>Mirá lo marcado. Todavía no suma dominio.</p>';
    if (c.res === 'trap') h += '<p>Quedó en tu lista de trampas. Un error que cometiste seguro, una vez corregido, se recuerda mejor.</p>';
    if (q.x) h += '<p class="x">' + esc(q.x) + '</p>';
    if (c.res === 'ok') {
      var k = okCount(q);
      var dots = '<span class="dots">' + [0, 1, 2].map(function (i) { return '<i class="' + (i < k ? 'on' : '') + '"></i>'; }).join('') + '</span>';
      h += '<div class="fb-meta">' + (k >= 3 ? 'Pregunta dominada' : 'Dominio: ' + k + ' de 3 sesiones') + dots + '</div>';
    }
    if (c.lvUp) h += '<div class="lvup">' + pic('star') + '¡Subiste a nivel ' + c.lvUp + '!</div>';
    return h + '</div>';
  }

  /* ───────────────────────── jefe: pantalla de batalla ───────────────────────── */
  function hearts(n) {
    var h = '';
    for (var i = 0; i < 3; i++) h += pic(i < n ? 'heart' : 'heartE', i < n ? 'full' : 'empty');
    return h;
  }
  function battleHtml(u, B) {
    var f = B.fx, to = Math.max(0, B.hp) / B.max * 100, from = f && f.dmg ? Math.min(100, (B.hp + f.dmg) / B.max * 100) : to;
    return '<div class="battle uc-' + u.id + (f && f.lost ? ' hurt' : '') + '">' +
      '<div class="arena"><div class="bsprite' + (f && f.dmg ? ' hit' : '') + (B.hp <= 0 ? ' ko' : '') + '">' + PIX.boss(u.id, '', u.boss.name) + '</div>' +
      (f && f.dmg ? '<div class="dmg' + (f.crit ? ' crit' : '') + '">−' + f.dmg + '</div>' : '') + '</div>' +
      '<div class="binfo"><div class="bname">' + esc(u.boss.name) + '</div>' +
      '<div class="hp"><span>Vida</span><div class="pbar hpbar"><i style="width:' + from + '%" data-to="' + to + '"></i></div><b>' + Math.max(0, B.hp) + '</b></div>' +
      '<div class="hearts" aria-label="Te quedan ' + B.hearts + ' corazones">' + hearts(B.hearts) + '</div></div></div>';
  }

  /* ───────────────────────── vista de cada paso ───────────────────────── */
  function unitOf(it) {
    if (it.q) return IDX.q[it.q].unit;
    if (it.c) return IDX.card[it.c].block.unit;
    if (it.a) return IDX.author[it.a].unit;
    if (it.u) return IDX.unit[it.u];
    return null;
  }
  function segs(n, on, qon) {
    var h = '<div class="segs" aria-hidden="true">';
    for (var i = 0; i < n; i++) h += '<i class="' + (i < on ? 'on' : '') + '"></i>';
    return h + '<i class="q ' + (qon ? 'on' : '') + '">?</i></div>';
  }
  function qPos(it) {
    var n = 0, k = 0;
    R.queue.forEach(function (x, i) {
      if (x.t !== 'q' || (it.seq && x.seq !== it.seq)) return;
      n++; if (i <= R.i) k = n;
    });
    return k + ' de ' + n;
  }
  var MODE_T = { rev: 'Repaso', ref: 'Refuerzo', int: 'Mezcla de unidades', sim: 'Simulacro', ult: 'Último repaso', trap: 'Trampas', aut: 'Repaso del tema', read: 'Relectura', boss: 'Jefe' };
  function btn(label, act, cls, extra) { return '<button type="button" class="btn ' + (cls || 'btn-pri') + ' btn-block" data-act="' + act + '" ' + (extra || '') + '>' + label + '</button>'; }
  function tile(a, cls) {
    return '<span class="tile uc-' + a.unit.id + ' ' + (cls || '') + '">' + PIX.emblem(a.emb) + '</span>';
  }

  function view(it) {
    var v = { tb: '', ts: '', segs: '', body: '', actions: '', cls: '' };
    var u = unitOf(it);

    if (it.t === 'warm') {
      v.tb = 'Calentamiento';
      v.body = '<div class="milestone center"><div class="big-ic">' + pic('bolt') + '</div><h2>Calentamiento</h2><p>' + it.n +
        ' ' + (it.n === 1 ? 'pregunta' : 'preguntas') + ' de lo que viste antes, para que se fije. Después seguís donde dejaste.</p></div>';
      v.actions = '<div class="btn-row">' + btn('Saltar', 'warm-skip', 'btn-sec') + btn('Empezar', 'next') + '</div>';
    }
    else if (it.t === 'unit') {
      var m = u.meta;
      v.tb = u.intro ? 'Antes de empezar' : 'Mundo ' + u.num;
      v.ts = u.intro ? '' : 'La idea de la unidad';
      v.body = '<div class="world-banner"><span>' + (u.intro ? 'Tutorial' : 'Mundo ' + u.num) + '</span></div>' +
        '<h1 class="hero-q">' + esc(u.intro ? m.short : m.title) + '</h1>' +
        (u.intro ? '' : '<div class="answer px-box"><small>La respuesta corta</small><div>' + esc(m.short) + '</div></div>') +
        '<p class="lead">' + esc(m.text) + '</p>' +
        (u.authors.length ? '<h4 class="sec-h">Temas</h4><div class="topics">' + u.authors.map(function (a) {
          return '<div class="topic-li">' + tile(a, 'sm') + '<span><b>' + esc(a.theme) + '</b><em>' + esc(a.name) + '</em></span></div>';
        }).join('') + '</div>' : '') +
        (u.boss ? '<div class="boss-peek px-box">' + PIX.boss(u.id, 'sm') + '<span>Al final del mundo te espera <b>' + esc(u.boss.name) + '</b>.</span></div>' : '');
      v.actions = btn(u.intro ? 'Empezar' : 'Entrar al mundo ' + u.num, 'next');
    }
    else if (it.t === 'author') {
      var a = IDX.author[it.a], c = R.cur || (R.cur = { pre: S.pre[a.id] != null ? S.pre[a.id] : -1 });
      v.tb = a.theme; v.ts = 'Mundo ' + u.num;
      var pre = a.pre, picked = c.pre >= 0;
      var ph = '<div class="opts" role="group">' + pre.o.map(function (o, i) {
        var ok = o.charAt(0) === '*', cls = 'opt', mark = false;
        if (picked) { if (ok) { cls += ' good'; mark = true; } else if (c.pre === i) { cls += ' bad'; mark = true; } else cls += ' dim'; }
        return '<button type="button" class="' + cls + '" data-act="pre" data-i="' + i + '" ' + (picked ? 'disabled' : '') + '>' + mk(mark) + '<span>' + esc(o.replace(/^\*/, '')) + '</span></button>';
      }).join('') + '</div>';
      v.body = '<div class="topic-hero">' + tile(a, 'lg') + '<div><h2>' + esc(a.theme) + '</h2><p class="author-src">' + esc(a.name) + '. ' + esc(a.src) + '</p></div></div>' +
        (a.note ? '<div class="kicker"><span class="pill star">' + pic('star') + esc(a.note) + '</span></div>' : '') +
        '<div class="bet"><div class="bet-l">Pregunta disparadora</div><p class="q-prompt">' + esc(pre.q) + '</p>' + ph +
        (picked ? '<div class="fb fb-plain"><p class="x">' + esc(pre.x) + '</p></div>' : '<p class="q-sub">No cuenta para el dominio: intentar responder antes de leer ayuda a retener.</p>') + '</div>';
      v.actions = btn('Empezar el tema', 'next', picked ? 'btn-pri' : 'btn-sec');
    }
    else if (it.t === 'card') {
      var cd = IDX.card[it.c], b = cd.block, n = b.cards.length;
      v.tb = who(b); v.ts = b.title;
      if (it.fam) v.segs = segs(n, cd.i + 1, false);
      var last = cd.i === n - 1;
      v.body = '<div class="kicker">' + (b.star ? '<span class="pill star">' + pic('star') + 'Prioridad</span>' : '') +
        (it.reread ? '<span class="pill neutral">' + (it.first ? 'Releé antes de responder' : 'Releé esta tarjeta') + '</span>' : '') + '</div>' +
        '<article class="read px-box">' + renderEls(cd.els) + (it.fam ? '<span class="nextmark" aria-hidden="true"></span>' : '') + '</article>' +
        '<div class="card-meta"><span>Resumen, pág. ' + b.p + '</span><span>' + (it.fam && last ? 'Después: preguntas' : 'Tarjeta ' + (cd.i + 1) + ' de ' + n) + '</span></div>';
      v.actions = btn(it.fam ? 'Siguiente' : 'Seguir', 'next');
    }
    else if (it.t === 'q') {
      var q = IDX.q[it.q];
      if (!R.cur || R.cur.qid !== q.id) R.cur = initCur(q);
      var cc = R.cur;
      var ctxT = { check: 'Checkpoint', retry: 'Otra vez', warm: 'Calentamiento', closure: 'Cierre del tema', boss: q.boss ? q.unit.boss.name : 'Jefe' };
      v.tb = ctxT[it.ctx] || MODE_T[R.mode] || 'Pregunta';
      v.ts = q.boss ? 'Pregunta ' + qPos(it) : (it.ctx === 'check' || it.ctx === 'retry' ? q.block.title : who(q.block) + ', ' + qPos(it));
      if ((it.ctx === 'check' || it.ctx === 'retry') && q.block) v.segs = segs(q.block.cards.length, q.block.cards.length, true);
      v.body = (it.ctx === 'boss' && R.boss ? battleHtml(q.unit, R.boss) : '') +
        '<div class="kicker"><span class="pill">' + esc(kindLabel(q)) + '</span>' + (q.star && !q.boss ? '<span class="pill star">' + pic('star') + '</span>' : '') +
        (it.again ? '<span class="pill neutral">Otra vez</span>' : '') + '</div>' +
        '<p class="q-prompt">' + esc(q.q) + '</p>' + qBody(q, cc) + (cc.done ? fbHtml(q, cc, it) : '');
      if (!cc.done) {
        var okc = complete(q, cc);
        v.actions = '<p class="hint">' + (it.ctx === 'boss' ? 'Seguro pega más fuerte; un error seguro cuesta 2 corazones.' : '¿Qué tan seguro estás?') + '</p><div class="btn-row">' +
          '<button type="button" class="btn btn-sec" data-act="conf" data-v="doubt" ' + (okc ? '' : 'disabled') + '>Dudando</button>' +
          '<button type="button" class="btn btn-pri" data-act="conf" data-v="sure" ' + (okc ? '' : 'disabled') + '>Seguro</button></div>';
      } else {
        v.actions = '<div class="btn-row">' + (q.block ? '<button type="button" class="btn btn-sec" data-act="see-card">' + pic('eye') + 'Ver tarjeta</button>' : '') + btn('Seguir', 'next') + '</div>';
      }
    }
    else if (it.t === 'closure') {
      var ac = IDX.author[it.a];
      v.tb = 'Cierre del tema';
      v.body = '<div class="milestone center">' + tile(ac, 'lg') + '<h2>' + esc(ac.theme) + '</h2>' +
        '<p>Unas preguntas que mezclan todo el tema y lo conectan con la idea de la unidad. Después te llevás su figurita.</p></div>';
      v.actions = btn('Empezar', 'next');
    }
    else if (it.t === 'figu') {
      var af = IDX.author[it.a];
      if (!S.ad[af.id]) { S.ad[af.id] = now(); addXP(30); save(); sfx('win'); }
      v.tb = 'Figurita nueva';
      v.body = '<div class="milestone center"><h2>Figurita nueva</h2>' + figuHtml(af, true, false) +
        '<p style="margin-top:16px">Se vuelve dorada cuando domines todas las preguntas del tema. Está en el Álbum.</p><span class="xp-chip big">' + pic('star') + '+30 XP</span></div>';
      v.actions = btn('Seguir', 'next');
    }
    else if (it.t === 'bossIntro') {
      var ub = IDX.unit[it.u], bs = ub.boss;
      v.tb = 'Jefe del mundo ' + ub.num;
      v.body = '<div class="boss-intro center"><div class="arena big"><div class="bsprite idle">' + PIX.boss(ub.id, '', bs.name) + '</div></div>' +
        '<h2>' + esc(bs.name) + '</h2><div class="speech px-box">“' + esc(bs.taunt) + '”</div>' +
        '<div class="rules"><div>' + hearts(3) + '</div><p>' + bs.qs.length + ' preguntas de examen. Cada acierto le saca vida: con “Seguro”, golpe crítico; con “Dudando”, la mitad.</p>' +
        '<p>Si fallás con “Dudando” perdés 1 corazón; si fallás con “Seguro”, 2. Con 3 corazones perdidos, gana el jefe.</p></div></div>';
      v.actions = R.mode === 'fam' ? '<div class="btn-row">' + btn('Más tarde', 'boss-skip', 'btn-sec') + btn('¡A pelear!', 'next') + '</div>' : btn('¡A pelear!', 'next');
    }
    else if (it.t === 'bossEnd') {
      var ue = IDX.unit[it.u], B = R.boss || { hp: 100, hearts: 0 };
      var out = B.hp <= 0 ? 'win' : B.hearts <= 0 ? 'lose' : 'escape';
      if (!it.saved) {
        it.saved = true;
        var prev = S.boss[ue.id] || { best: 0, beaten: 0, tries: 0 };
        it.xpWin = out === 'win' ? (prev.beaten ? 25 : 100) : 0;
        addXP(it.xpWin);
        S.boss[ue.id] = { best: Math.max(prev.best || 0, 100 - Math.max(0, B.hp)), beaten: prev.beaten || (out === 'win' ? 1 : 0), tries: (prev.tries || 0) + 1, hearts: out === 'win' ? Math.max(prev.hearts || 0, B.hearts) : (prev.hearts || 0) };
        save();
        sfx(out === 'win' ? 'win' : 'lose');
      }
      v.tb = ue.boss.name;
      v.body = '<div class="boss-intro center"><div class="arena big"><div class="bsprite ' + (out === 'win' ? 'ko' : 'idle') + '">' + PIX.boss(ue.id, '', ue.boss.name) + '</div>' +
        (out === 'win' ? '<div class="crown-pop">' + pic('crown') + '</div>' : '') + '</div>' +
        '<h2>' + (out === 'win' ? '¡Venciste a ' + esc(ue.boss.name) + '!' : out === 'lose' ? 'Esta vez ganó ' + esc(ue.boss.name) : 'Se escapó ' + esc(ue.boss.name)) + '</h2>' +
        '<div class="speech px-box">“' + esc(out === 'win' ? ue.boss.defeat : ue.boss.taunt) + '”</div>' +
        '<p class="lead">' + (out === 'win' ? 'Te quedaron ' + B.hearts + (B.hearts === 1 ? ' corazón' : ' corazones') + '. Su trofeo ya está en el Álbum.' :
          out === 'lose' ? 'Le sacaste ' + (100 - Math.max(0, B.hp)) + ' de vida. Repasá el recuadro y volvé cuando quieras: el jefe espera en el mapa.' :
            'Le quedaron ' + B.hp + ' de vida. Se gana con más aciertos marcados “Seguro”. Volvé a enfrentarlo desde el mapa.') + '</p>' +
        (it.xpWin ? '<span class="xp-chip big">' + pic('star') + '+' + it.xpWin + ' XP</span>' : '') +
        '<details class="box" ' + (out === 'win' ? '' : 'open') + '><summary>Recuadro “Para el examen”</summary><article class="read px-box">' + renderEls(ue.boss.box) + '</article></details></div>';
      v.actions = R.mode === 'boss' && out !== 'win' ? '<div class="btn-row">' + btn('Salir', 'exit', 'btn-sec') + btn('Revancha', 'boss-again', 'btn-pri', 'data-u="' + ue.id + '"') + '</div>' : btn('Seguir', 'next');
    }
    else if (it.t === 'unitEnd') {
      var uu = IDX.unit[it.u];
      v.tb = uu.intro ? 'Antes de empezar' : 'Mundo ' + uu.num;
      v.body = '<div class="milestone center"><div class="big-ic gold">' + pic('flag') + '</div>' +
        (uu.intro ? '<h2>Tutorial completo</h2><p>Ya sabés qué priorizar. Seguimos con el Mundo 1.</p>'
          : '<h2>Mundo ' + uu.num + ' completo</h2><p>Ya podés reforzarlo desde el mapa: primero la pregunta, y la tarjeta solo si hace falta.</p><span class="xp-chip big">' + pic('star') + '+50 XP</span>') + '</div>';
      v.actions = '<div class="btn-row">' + btn('Ir al mapa', 'exit', 'btn-sec') + btn('Seguir', 'next') + '</div>';
    }
    else if (it.t === 'end') {
      var missing = IDX.units.filter(function (x) { return !x.ok; }).length;
      v.tb = 'Familiarización';
      v.body = '<div class="milestone center"><div class="big-ic gold">' + pic('trophy') + '</div><h2>Recorriste todo lo cargado</h2><p>' +
        (missing ? 'Las unidades que faltan aparecen solas cuando se agreguen. Mientras tanto, reforzá lo que leíste.' : 'Leíste toda la materia. Ahora toca reforzar, mezclar unidades y simular el examen.') + '</p></div>';
      v.actions = btn('Ir al mapa', 'exit');
    }
    else if (it.t === 'summary') {
      var L = R.log, right = 0, newTraps = 0, mastered = 0, sc = 0;
      L.forEach(function (e) {
        if (e.res === 'ok' || e.res === 'doubt') right++;
        if (e.res === 'trap') newTraps++;
        if (e.mastered) mastered++;
        sc += e.res === 'ok' || e.res === 'doubt' ? 1 : e.res === 'almost' ? 0.5 : 0;
      });
      var dp = pct(prep()) - pct(R.prep0), dx = S.xp - R.xp0;
      v.tb = MODE_T[R.mode] || 'Listo';
      if (!L.length) {
        v.body = '<div class="milestone center"><div class="big-ic">' + pic('open') + '</div><h2>Relectura terminada</h2><p>Para que sume dominio, pasá después por Repasar.</p></div>';
      } else {
        v.body = '<div class="milestone center"><div class="big-ic gold">' + pic(R.mode === 'sim' ? 'target' : 'trophy') + '</div><h2>' + (R.mode === 'sim' ? 'Simulacro terminado' : 'Ronda terminada') + '</h2>' +
          (R.mode === 'sim' ? '<div class="score">' + nf(sc) + ' <small>de ' + L.length + '</small></div>' : '') +
          '<div class="stats"><div class="stat px-box"><b>' + right + '/' + L.length + '</b><span>correctas</span></div><div class="stat px-box"><b>' + mastered + '</b><span>dominadas</span></div><div class="stat px-box"><b>' + newTraps + '</b><span>trampas nuevas</span></div></div>' +
          (dx > 0 ? '<span class="xp-chip big">' + pic('star') + '+' + dx + ' XP</span>' : '') +
          '<p>Preparación para el examen: ' + pct(prep()) + '%' + (dp > 0 ? ' (sumaste ' + dp + ')' : '') + '.</p>' +
          '<p>Lo que acertaste vuelve a contar en otra sesión, dentro de un rato o cuando vuelvas.</p></div>';
      }
      v.actions = btn('Ir al mapa', 'exit');
    }
    v.cls = u ? 'uc-' + u.id : '';
    return v;
  }

  function renderRun(keep) {
    if (!R) return;
    var it = R.queue[R.i];
    if (!it) { closeRun(); return; }
    if (it.t === 'noop') { next(); return; }
    var body = $('.run-body', layer);
    var top = keep && body ? body.scrollTop : 0;
    var v = view(it);
    layer.innerHTML = '<div class="run ' + v.cls + '" role="dialog" aria-modal="true" aria-label="Estudio">' +
      '<div class="run-top"><div class="run-top-in"><button type="button" class="icon-btn plain" data-act="exit" aria-label="Salir">' + pic('x') + '</button>' +
      '<div class="run-ttl"><b>' + esc(v.tb) + '</b><span>' + esc(v.ts) + '</span></div><span></span></div>' + v.segs + '</div>' +
      '<div class="run-body"><div class="run-in ' + (R.anim ? 'step-anim' : '') + '">' + v.body + '</div></div>' +
      '<div class="run-actions"><div class="run-actions-in">' + v.actions + '</div></div></div>';
    R.anim = false;
    document.body.classList.add('run-open');
    var nb = $('.run-body', layer);
    if (nb) nb.scrollTop = top;
    var hb = $('.hpbar i', layer);
    if (hb && hb.getAttribute('data-to') !== null) {
      var to = hb.getAttribute('data-to');
      requestAnimationFrame(function () { requestAnimationFrame(function () { hb.style.width = to + '%'; }); });
    }
  }

  /* respuesta confirmada */
  function confirmAnswer(sure) {
    var it = R.queue[R.i], q = IDX.q[it.q], c = R.cur;
    if (!c || c.done || !complete(q, c)) return;
    var g = grade(q, c);
    var res = g === 'right' ? (sure ? 'ok' : 'doubt') : g === 'almost' ? 'almost' : (sure ? 'trap' : 'wrong');
    var before = lv(q);
    touchSession();
    record(q, res);
    c.done = true; c.res = res;
    c.xp = { ok: 10, doubt: 5, almost: 3 }[res] || 0;
    pendingLevel = 0;
    addXP(c.xp);
    if (pendingLevel) c.lvUp = pendingLevel;
    R.log.push({ q: q.id, res: res, mastered: before < 4 && lv(q) === 4 });
    if (it.ctx === 'boss' && R.boss) {
      var B = R.boss, dmg = 0, lost = 0;
      if (res === 'ok') dmg = B.full; else if (res === 'doubt') dmg = Math.round(B.full / 2); else if (res === 'almost') dmg = Math.round(B.full / 4);
      else lost = res === 'trap' ? 2 : 1;
      B.hp = Math.max(0, B.hp - dmg); B.hearts = Math.max(0, B.hearts - lost); B.n++;
      B.fx = { dmg: dmg, lost: lost, crit: res === 'ok' };
      c.fx = B.fx;
      sfx(lost ? 'bad' : res === 'ok' ? 'crit' : 'hit');
    } else sfx(res === 'ok' || res === 'doubt' ? 'ok' : res === 'almost' ? 'hit' : 'bad');
    if (res !== 'ok') {
      if (it.ctx === 'check' && R.retry.indexOf(q.id) < 0 && !R.again[q.id]) { R.retry.push(q.id); R.again[q.id] = 1; }
      var rereadCtx = { rev: 1, ref: 1, int: 1, ult: 1, trap: 1, aut: 1 };
      if (rereadCtx[it.ctx] && q.block) {
        var ins = [];
        if (!R.shown[q.block.id]) ins = cardIds(q).map(function (id) { return { t: 'card', c: id, reread: true }; });
        R.queue.splice.apply(R.queue, [R.i + 1, 0].concat(ins));
        if (!R.again[q.id]) {
          R.again[q.id] = 1;
          var endAt = R.queue.length && R.queue[R.queue.length - 1].t === 'summary' ? R.queue.length - 1 : R.queue.length;
          R.queue.splice(endAt, 0, { t: 'q', q: q.id, ctx: it.ctx, again: true });
        }
      }
    }
    save();
    renderRun(true);
    var fb = $('.fb', layer);
    if (fb && fb.scrollIntoView) setTimeout(function () { fb.scrollIntoView({ behavior: 'smooth', block: 'nearest' }); }, 60);
  }

  /* ───────────────────────── figuritas y trofeos ───────────────────────── */
  function figuState(a) { return !S.ad[a.id] ? 'locked' : (authorMast(a) >= 0.999 ? 'gold' : 'common'); }
  function figuHtml(a, big, interactive) {
    var s = figuState(a), num = 'N.º ' + (a.n < 10 ? '0' : '') + a.n;
    var tag = interactive ? 'button type="button" data-act="topic" data-a="' + a.id + '"' : 'div';
    var end = interactive ? 'button' : 'div';
    var cls = 'figu uc-' + a.unit.id + (s === 'locked' ? ' locked' : s === 'gold' ? ' gold' : '') + (big ? ' big pop' : '');
    if (s === 'locked') {
      return '<' + tag + ' class="' + cls + '" aria-label="Figurita sin conseguir: ' + esc(a.theme) + '"><span class="figu-top"><span>' + num + '</span><span>M' + a.unit.num + '</span></span>' +
        '<span class="figu-art">' + pic('lock') + '</span><span class="figu-name">' + esc(a.theme) + '</span></' + end + '>';
    }
    return '<' + tag + ' class="' + cls + '" aria-label="Figurita: ' + esc(a.theme) + (s === 'gold' ? ', dorada' : '') + '"><span class="figu-top"><span>' + num + '</span><span>M' + a.unit.num + '</span></span>' +
      '<span class="figu-art">' + PIX.emblem(a.emb) + (s === 'gold' ? '<span class="figu-star">' + pic('star') + '</span>' : '') + '</span>' +
      '<span class="figu-name">' + esc(a.theme) + '</span><span class="figu-sub">' + esc(a.short) + '</span></' + end + '>';
  }
  function trophyHtml(u) {
    var B = S.boss[u.id], won = B && B.beaten;
    return '<div class="trophy px-box uc-' + u.id + (won ? ' won' : '') + '"><div class="trophy-art ' + (won ? '' : 'shadow') + '">' + PIX.boss(u.id) + '</div>' +
      '<b>' + (won ? esc(u.boss.name) : '???') + '</b><span>' + (won ? 'Vencido' + (B.hearts ? ' con ' + B.hearts + ' ♥' : '') : B ? 'Mejor golpe: ' + B.best + '%' : 'Mundo ' + u.num) + '</span></div>';
  }

  /* ───────────────────────── pantallas principales ───────────────────────── */
  var TAB = 'home';
  var OPEN = {};
  var deferredInstall = null;
  var glQuery = '';

  function posInfo() {
    var i = seqIndex();
    if (i >= IDX.seq.length) return { end: true };
    var s = IDX.seq[i];
    var info = { s: s, unit: s.u || (s.a && s.a.unit) || (s.c && s.c.block.unit) || (s.b && s.b.unit) };
    if (s.t === 'C' || s.t === 'K') { var b = s.c ? s.c.block : s.b; info.author = b.author; info.t = who(b); info.sub = b.title; }
    else if (s.t === 'A') { info.author = s.a; info.t = s.a.theme; info.sub = 'Presentación del tema'; }
    else if (s.t === 'Z') { info.author = s.a; info.t = s.a.theme; info.sub = 'Cierre del tema y figurita'; }
    else if (s.t === 'U') { info.t = s.u.intro ? 'Antes de empezar' : 'Mundo ' + s.u.num; info.sub = s.u.meta.short; }
    else if (s.t === 'B') { info.t = s.u.boss.name; info.sub = 'Jefe del mundo ' + s.u.num; }
    else if (s.t === 'E') { info.t = 'Mundo ' + s.u.num; info.sub = 'Fin del mundo'; }
    return info;
  }
  function isStandalone() { return (window.matchMedia && matchMedia('(display-mode: standalone)').matches) || window.navigator.standalone === true; }
  function isIOS() { return /iphone|ipad|ipod/i.test(navigator.userAgent) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1); }
  function isTouch() { return window.matchMedia && matchMedia('(pointer: coarse)').matches; }

  function hudHtml() {
    var L = levelInfo(S.xp), p = prep();
    var loaded = IDX.units.filter(function (u) { return !u.intro && u.ok; }).length;
    var allB = []; IDX.units.forEach(function (u) { if (u.ok) allB = allB.concat(u.blocks); });
    var readB = allB.filter(function (b) { return S.bd[b.id]; }).length;
    return '<section class="hud px-box" aria-label="Tu progreso"><div class="hud-top">' +
      '<button type="button" class="hud-av" data-act="settings" aria-label="Cambiar personaje y ajustes">' + PIX.avatar(S.set.av) + '</button>' +
      '<div class="hud-main"><div class="hud-lv"><b>Nivel ' + L.level + '</b><span>' + L.into + ' / ' + L.need + ' XP</span></div>' +
      '<div class="pbar xpbar"><i style="width:' + L.pct + '%"></i></div></div>' +
      '<button type="button" class="icon-btn" data-act="settings" aria-label="Ajustes">' + pic('sliders') + '</button></div>' +
      '<div class="hud-prep"><div class="hud-prep-t"><span>Preparación para el examen</span><b>' + pct(p) + '%</b></div>' +
      '<div class="pbar prepbar"><i style="width:' + Math.max(pct(p), p > 0 ? 2 : 0) + '%"></i></div>' +
      '<div class="hud-note">Leíste ' + readB + ' de ' + allB.length + ' bloques' + (loaded < 4 ? ' (cargadas: ' + loaded + ' de 4 unidades)' : '') + '. El porcentaje sube solo con preguntas dominadas.</div></div></section>';
  }
  function homeHtml() {
    var info = posInfo(), started = !!S.pos;
    var h = '<div class="home-head"><div class="wordmark">OVO</div><div class="wordmark-sub">Orientación Vocacional y Ocupacional</div></div>' + hudHtml();
    if (info.end) {
      h += '<button type="button" class="go" data-act="tab" data-tab="review"><span class="go-l">Familiarización completa</span><span class="go-t">Ahora, a reforzar</span><span class="go-s">Elegí cómo repasar</span><span class="go-ic">' + pic('arrow') + '</span></button>';
    } else {
      h += '<button type="button" class="go" data-act="go-fam"><span class="go-l">' + (started ? 'Seguir donde dejé' : 'Empezar') + '</span><span class="go-t">' + esc(info.t) + '</span>' +
        '<span class="go-s">' + esc(info.sub) + '</span><span class="go-ic">' + pic('arrow') + '</span></button>';
    }
    var due = dueAnswered().length, readAny = IDX.qs.some(isRead);
    if (readAny) {
      h += '<button type="button" class="go2 px-box" data-act="mode" data-mode="rev"><span class="go2-ic">' + pic('sword') + '</span><span><b>Repasar</b><br><span>' +
        (due ? 'Lo que fallaste, dudaste o hace más que no ves' : 'Estás al día: práctica libre') + '</span></span><span class="n">' + (due > 99 ? '99+' : due || '') + '</span></button>';
    }
    if (!isStandalone() && isTouch() && !S.tips.inst) {
      h += '<div class="install px-box"><b>Instalala en tu celu.</b> ' + (deferredInstall ? 'Queda como una app más y funciona sin internet.' :
        isIOS() ? 'En Safari, tocá Compartir y después “Agregar a inicio”. Funciona sin internet.' :
          'En Chrome, abrí el menú ⋮ y tocá “Instalar app” o “Agregar a la pantalla principal”.') +
        '<div class="btn-row">' + (deferredInstall ? '<button type="button" class="btn btn-pri" data-act="install">Instalar</button>' : '') +
        '<button type="button" class="btn btn-sec" data-act="install-ok">Entendido</button></div></div>';
    }
    h += '<h2 class="sec-h">Mapa</h2>';
    IDX.units.forEach(function (u) { h += worldHtml(u, info); });
    return h;
  }
  function topicStatus(a, info) {
    var mast = authorMast(a), done = !!S.ad[a.id], cur = !info.end && info.author === a, gold = done && mast >= 0.999;
    var started = a.blocks.some(function (b) { return S.bd[b.id]; });
    return { mast: mast, done: done, cur: cur, gold: gold, started: started, label: gold ? 'Dominado' : cur ? 'Acá estás' : (done || started) ? pct(mast) + '% dominado' : 'Sin empezar' };
  }
  function worldHtml(u, info) {
    var m = u.meta;
    if (u.intro) {
      var done = unitDone(u), cur = !info.end && info.unit === u;
      return '<div class="world px-box uc-u0 mini"><div class="world-row"><span class="tile uc-u0 ' + (done ? 'done' : cur ? 'cur' : '') + '">' + PIX.emblem('flag') + '</span>' +
        '<div class="world-t"><span class="world-n">Tutorial</span><b>' + esc(m.title) + '</b></div><span class="world-st">' + (done ? pic('check') + 'Hecho' : cur ? 'Acá estás' : '') + '</span></div></div>';
    }
    if (!u.ok) {
      return '<div class="world px-box soon uc-' + u.id + '"><div class="world-head"><span class="world-n">Mundo ' + u.num + '</span><span class="soon-tag">Próximamente</span></div>' +
        '<h3 class="world-q">' + esc(m.title) + '</h3><div class="world-a">' + esc(m.short) + '</div></div>';
    }
    var isCur = !info.end && info.unit === u;
    var open = OPEN[u.id] != null ? OPEN[u.id] : isCur;
    var B = S.boss[u.id], beaten = B && B.beaten;
    var h = '<div class="world px-box uc-' + u.id + (open ? ' open' : '') + '">' +
      '<button type="button" class="world-btn" data-act="world" data-u="' + u.id + '" aria-expanded="' + open + '">' +
      '<span class="world-head"><span class="world-n">Mundo ' + u.num + '</span>' + (beaten ? '<span class="won-tag">' + pic('crown') + 'Jefe vencido</span>' : '') +
      '<span class="world-pct">' + pct(unitMast(u)) + '%</span><span class="chev">' + pic('arrow') + '</span></span>' +
      '<span class="world-q">' + esc(m.title) + '</span><span class="world-a">' + esc(m.short) + '</span>' +
      '<span class="pbar mini"><i style="width:' + pct(unitMast(u)) + '%"></i></span></button>';
    if (open) {
      h += '<div class="lvl">';
      u.authors.forEach(function (a, i) {
        var s = topicStatus(a, info), side = i % 2 ? 'r' : 'l';
        var tcls = s.gold ? 'gold' : s.cur ? 'cur' : s.done ? 'done' : s.started ? 'started' : 'locked';
        h += '<div class="lvl-row ' + side + '"><button type="button" class="lvl-tile" data-act="topic" data-a="' + a.id + '" aria-label="' + esc(a.theme) + '">' +
          '<span class="tile uc-' + u.id + ' ' + tcls + '">' + PIX.emblem(a.emb) + (s.gold ? '<i class="badge gold">' + pic('star') + '</i>' : s.done ? '<i class="badge">' + pic('check') + '</i>' : '') + '</span></button>' +
          '<div class="lvl-lab"><b>' + esc(a.theme) + (a.star ? ' <span class="st">★</span>' : '') + '</b><em>' + esc(a.short) + '</em><span>' + s.label + '</span></div>' +
          '<div class="lvl-pl">' + (s.cur ? PIX.avatar(S.set.av, 'walk') : '') + '</div></div>';
      });
      if (u.boss) {
        var allDone = u.authors.every(function (a) { return S.ad[a.id]; });
        h += '<div class="lvl-boss"><button type="button" class="boss-btn ' + (beaten ? 'beaten' : allDone ? 'ready' : 'wait') + '" data-act="boss" data-u="' + u.id + '" aria-label="Jefe: ' + esc(u.boss.name) + '">' +
          PIX.boss(u.id) + (beaten ? '<i class="badge gold">' + pic('crown') + '</i>' : '') + '</button>' +
          '<b>' + esc(u.boss.name) + '</b><span>' + (beaten ? 'Vencido' : B ? 'Revancha: tu mejor golpe fue ' + B.best + '%' : allDone ? 'Te espera: tocalo para pelear' : 'Aparece al terminar los temas') + '</span></div>';
      }
      h += '</div>';
      if (unitDone(u)) h += '<div class="world-actions"><button type="button" class="btn btn-sec btn-block" data-act="mode" data-mode="ref" data-u="' + u.id + '">' + pic('shield') + 'Reforzar el mundo ' + u.num + '</button></div>';
    }
    return h + '</div>';
  }

  function topicsDone() { return IDX.authors.filter(function (a) { return S.ad[a.id]; }); }
  function reviewHtml() {
    var due = dueAnswered().length, traps = trapsOpen().length, readAny = IDX.qs.some(isRead);
    var done = topicsDone().length;
    var mode = function (act, icn, t, d, n, dis, extra) {
      return '<button type="button" class="mode px-box" data-act="' + act + '" ' + (extra || '') + ' ' + (dis ? 'disabled' : '') + '><span class="mode-ic">' + pic(icn) + '</span>' +
        '<span class="mode-b"><span class="mode-t">' + t + '</span><br><span class="mode-d">' + d + '</span></span>' + (n != null && n !== '' ? '<span class="mode-n">' + n + '</span>' : '') + '</button>';
    };
    var h = '<div class="page-h"><h1>Repaso</h1></div><p class="page-lead">Nada se vence: usalo cuando puedas, el tiempo que tengas.</p>';
    if (!readAny) h += '<p class="empty">Cuando termines tu primer bloque de lectura, acá vas a poder repasar.</p>';
    h += mode('mode', 'sword', 'Repasar lo que conviene', 'Primero lo que fallaste, dudaste o hace más que no ves.', due || '', !readAny, 'data-mode="rev"');
    IDX.units.forEach(function (u) {
      if (u.intro || !u.ok) return;
      h += mode('mode', 'shield', 'Reforzar el mundo ' + u.num, unitDone(u) ? 'Pregunta primero; la tarjeta aparece si la necesitás.' : 'Se habilita al terminar su familiarización.', pct(unitMast(u)) + '%', !unitDone(u), 'data-mode="ref" data-u="' + u.id + '"');
    });
    h += mode('mode', 'dice', 'Mezcla de unidades', done >= 2 ? 'Conceptos, casos e ideas de toda la materia, mezclados.' : 'Se habilita con dos temas terminados.', '', done < 2, 'data-mode="int"');
    var simOk = IDX.units.some(function (u) { return u.boss && unitDone(u); });
    h += mode('mode', 'target', 'Simulacro de examen', simOk ? 'Las preguntas de examen de cada jefe y las definiciones.' : 'Se habilita al terminar un mundo.', '', !simOk, 'data-mode="sim"');
    h += mode('mode', 'hourglass', 'Último repaso', 'Lo marcado con ★, las ideas de cada unidad, tus trampas y las definiciones.', '', !readAny, 'data-mode="ult"');
    h += mode('mode', 'skull', 'Trampas', 'Errores que cometiste estando seguro.', traps || '', !traps, 'data-mode="trap"');
    var lm = ltMode();
    h += mode('lt-open', 'bolt', 'Relámpago', lm ? '60 segundos: ¿de qué ' + (lm === 'unit' ? 'unidad' : 'tema') + ' es esta idea?' : 'Se habilita con dos temas terminados.', S.lt.best ? 'Récord ' + S.lt.best : '', !lm);
    var bossy = IDX.units.filter(function (u) { return u.boss && u.authors.every(function (a) { return S.ad[a.id]; }); });
    if (bossy.length) {
      h += '<h2 class="sec-h">Jefes</h2>';
      bossy.forEach(function (u) {
        var B = S.boss[u.id];
        h += '<button type="button" class="mode px-box" data-act="boss" data-u="' + u.id + '"><span class="mode-ic boss-ic">' + PIX.boss(u.id) + '</span><span class="mode-b"><span class="mode-t">' + esc(u.boss.name) + '</span><br><span class="mode-d">' +
          (B && B.beaten ? 'Vencido. Podés volver a pelear para practicar.' : B ? 'Tu mejor golpe: ' + B.best + '%. ¡Revancha!' : 'Mundo ' + u.num + ': te espera.') + '</span></span></button>';
      });
    }
    h += '<details class="how"><summary>Cómo funciona</summary>' +
      '<p>Cada pregunta se domina cuando la acertás marcando “Seguro” en tres sesiones distintas, separadas por al menos media hora. Así el repaso queda espaciado sin que tengas que planificar nada.</p>' +
      '<p>“Dudando” no suma dominio aunque aciertes: un acierto por suerte no te engaña. Un error marcado “Seguro” queda en Trampas hasta que lo aciertes.</p>' +
      '<p>Repasar elige primero lo que fallaste, lo que dudaste y lo que hace más tiempo que no ves. Si fallás, te muestra la tarjeta y la pregunta vuelve al final.</p>' +
      '<p>La XP sube con cada acierto, figurita y jefe; la preparación para el examen, solo con preguntas dominadas.</p>' +
      '<p>Tu progreso se guarda en este dispositivo. Hacé una copia de seguridad desde Ajustes de vez en cuando.</p></details>';
    return h;
  }

  function albumHtml() {
    var as = IDX.authors, got = as.filter(function (a) { return S.ad[a.id]; }).length, gold = as.filter(function (a) { return figuState(a) === 'gold'; }).length;
    var h = '<div class="page-h"><h1>Álbum</h1></div><p class="page-lead">' + got + ' de ' + as.length + ' figuritas' + (gold ? ', ' + gold + (gold === 1 ? ' dorada' : ' doradas') : '') +
      '. Cada tema que terminás suma la suya; se vuelve dorada cuando dominás todas sus preguntas.</p>';
    h += '<div class="album">' + as.map(function (a) { return figuHtml(a, false, true); }).join('') + '</div>';
    if (IDX.units.some(function (u) { return !u.ok; })) h += '<p class="hud-note" style="margin-top:14px">Las figuritas de las unidades que faltan aparecen cuando se carguen.</p>';
    var bosses = IDX.units.filter(function (u) { return u.boss; });
    if (bosses.length) h += '<h2 class="sec-h">Trofeos</h2><div class="trophies">' + bosses.map(trophyHtml).join('') + '</div>';
    var kases = [];
    Object.keys(IDX.card).forEach(function (id) {
      var c = IDX.card[id];
      if (!S.seen[id]) return;
      c.els.forEach(function (el) { if (el.kase) kases.push({ el: el, b: c.block }); });
    });
    h += '<h2 class="sec-h">Casos</h2>';
    if (!kases.length) h += '<p class="empty">Los casos para ilustrar en el examen aparecen acá a medida que los leés.</p>';
    else h += '<div class="kases">' + kases.map(function (k) {
      return '<article class="read px-box uc-' + k.b.unit.id + '">' + renderEls([k.el]) + '<div class="card-meta" style="margin:0"><span>' + esc(who(k.b)) + '</span><span>pág. ' + k.b.p + '</span></div></article>';
    }).join('') + '</div>';
    return h;
  }

  function glossList() {
    var q = norm(glQuery.trim());
    var items = Object.keys(IDX.terms).map(function (k) { return IDX.terms[k]; })
      .sort(function (a, b) { return a.w.localeCompare(b.w, 'es'); })
      .filter(function (t) { return !q || norm(t.w + ' ' + t.a + ' ' + t.d).indexOf(q) >= 0; });
    if (!items.length) return '<p class="empty">No hay conceptos con “' + esc(glQuery) + '”.</p>';
    return items.map(function (t) {
      return '<div class="term-item"><div class="term-w">' + esc(t.w) + '</div><div class="term-a">' + esc(t.a) + ', pág. ' + t.p + '</div><div class="term-d">' + esc(t.d) + '</div></div>';
    }).join('');
  }
  function glossHtml() {
    return '<div class="page-h"><h1>Glosario</h1></div><p class="page-lead">Los conceptos del resumen. En las tarjetas, tocá un término subrayado para verlo.</p>' +
      '<div class="gl-search-w">' + pic('search') + '<input class="gl-search" type="search" placeholder="Buscá un concepto" value="' + esc(glQuery) + '" aria-label="Buscar en el glosario"></div>' +
      '<div id="gl-list" class="px-box gl-box">' + glossList() + '</div>';
  }

  function renderTab() {
    var body = TAB === 'home' ? homeHtml() : TAB === 'review' ? reviewHtml() : TAB === 'album' ? albumHtml() : glossHtml();
    var tabs = [['home', 'flag', 'Mapa'], ['review', 'sword', 'Repaso'], ['album', 'cards', 'Álbum'], ['gloss', 'book', 'Glosario']];
    app.innerHTML = '<main class="shell">' + body + '</main><nav class="tabbar" aria-label="Secciones"><div class="tabbar-in">' +
      tabs.map(function (t) {
        return '<button type="button" class="tab" data-act="tab" data-tab="' + t[0] + '" ' + (TAB === t[0] ? 'aria-current="page"' : '') + '>' + pic(t[1]) + '<span>' + t[2] + '</span></button>';
      }).join('') + '</div></nav>';
  }

  /* ───────────────────────── hojas ───────────────────────── */
  var sheetEl = null;
  function openSheet(html, cls) {
    closeSheet();
    sheetEl = document.createElement('div');
    sheetEl.innerHTML = '<div class="backdrop" data-act="sheet-close"></div><div class="sheet ' + (cls || '') + '" role="dialog" aria-modal="true"><div class="sheet-in"><div class="grab"></div>' + html + '</div></div>';
    document.body.appendChild(sheetEl);
    var b = sheetEl.querySelector('.icon-btn[data-act="sheet-close"]');
    if (b) b.focus({ preventScroll: true });
  }
  function closeSheet() { if (sheetEl) { sheetEl.remove(); sheetEl = null; } }
  function sheetHead(t) { return '<div class="sheet-h"><h3>' + t + '</h3><button type="button" class="icon-btn" data-act="sheet-close" aria-label="Cerrar">' + pic('x') + '</button></div>'; }

  function termSheet(id) {
    var t = IDX.terms[id];
    if (!t) return;
    openSheet(sheetHead(esc(t.w)) + '<p class="term-a" style="margin-top:-4px">' + esc(t.a) + ', pág. ' + t.p + '</p><p class="term-d big">' + esc(t.d) + '</p>');
  }
  function cardSheet(q) {
    var b = q.block, ids = cardIds(q);
    openSheet('<div class="uc-' + b.unit.id + '">' + sheetHead(esc(b.title)) + '<p class="term-a" style="margin:-4px 0 12px">' + esc(who(b)) + ', resumen pág. ' + b.p + '</p>' +
      ids.map(function (id) { return '<article class="read px-box" style="margin-bottom:14px">' + renderEls(IDX.card[id].els) + '</article>'; }).join('') + '</div>');
  }
  function topicSheet(a) {
    var s = figuState(a), m = authorMast(a), anyRead = a.blocks.some(function (b) { return S.bd[b.id]; });
    var h = '<div class="uc-' + a.unit.id + '">' + sheetHead(esc(a.theme)) + '<p class="term-a" style="margin:-4px 0 10px">' + esc(a.name) + '. ' + esc(a.src) + '</p><div class="center">' + figuHtml(a, true, false) + '</div>';
    if (s === 'locked') h += '<p class="lead center" style="margin-top:14px">La conseguís al terminar este tema en la familiarización.</p>';
    else {
      h += '<p class="center" style="margin:14px 0 4px;color:var(--ink-2)">Dominio: <b>' + pct(m) + '%</b></p>';
      h += '<h4 class="sec-h">Ideas clave</h4><ul class="ideas">' + a.figu.ideas.map(function (x) { return '<li>' + esc(x) + '</li>'; }).join('') + '</ul>';
      h += '<p class="quote">' + esc(a.figu.frase) + '</p><p class="ojo px-box"><b>No lo confundas.</b> ' + esc(a.figu.ojo) + '</p>';
    }
    h += '<h4 class="sec-h">Bloques</h4><div class="blocks-list">' + a.blocks.map(function (b) {
      return '<div class="bl-it">' + (b.star ? '<span class="st">★</span>' : '') + '<span>' + esc(b.title) + '</span><b>' + (S.bd[b.id] ? pct(wavg(b.qs)) + '%' : 'Sin leer') + '</b></div>';
    }).join('') + '</div>';
    if (anyRead) h += '<div class="btn-row" style="margin-top:14px"><button type="button" class="btn btn-sec" data-act="mode" data-mode="read" data-a="' + a.id + '">' + pic('open') + 'Releer</button>' +
      '<button type="button" class="btn btn-pri" data-act="mode" data-mode="aut" data-a="' + a.id + '">' + pic('sword') + 'Repasar</button></div>';
    openSheet(h + '</div>');
  }
  var resetArm = false;
  function settingsSheet() {
    var segBtn = function (act, val, cur, label) { return '<button type="button" class="' + (String(val) === String(cur) ? 'sel' : '') + '" data-act="' + act + '" data-v="' + val + '">' + label + '</button>'; };
    var avs = '';
    for (var i = 0; i < PIX.avatars; i++) avs += '<button type="button" class="av-pick ' + (S.set.av === i ? 'sel' : '') + '" data-act="set-av" data-v="' + i + '" aria-label="Personaje ' + (i + 1) + '">' + PIX.avatar(i) + '</button>';
    var h = sheetHead('Ajustes') +
      '<div class="set-row"><div class="set-l">Tu personaje</div><div class="av-row">' + avs + '</div></div>' +
      '<div class="set-row"><div class="set-l">Tamaño de letra</div><div class="segc wide">' + segBtn('set-size', 's', S.set.size, 'Chica') + segBtn('set-size', 'm', S.set.size, 'Normal') + segBtn('set-size', 'l', S.set.size, 'Grande') + '</div></div>' +
      '<div class="set-row"><div class="set-l">Tema</div><div class="segc wide">' + segBtn('set-theme', 'auto', S.set.theme, 'Automático') + segBtn('set-theme', 'light', S.set.theme, 'Día') + segBtn('set-theme', 'dark', S.set.theme, 'Noche') + '</div></div>' +
      '<div class="set-row"><div class="set-l">Sonidos 8 bits</div><div class="segc wide">' + segBtn('set-snd', 'false', S.set.snd, 'Apagados') + segBtn('set-snd', 'true', S.set.snd, 'Prendidos') + '</div></div>' +
      '<div class="set-row"><div class="set-l">Copia de seguridad</div><p class="set-d">Tu progreso vive en este dispositivo. Guardá una copia para no perderlo o para pasarlo a otro.</p>' +
      '<div class="btn-row"><button type="button" class="btn btn-sec" data-act="bk-copy">Copiar código</button><button type="button" class="btn btn-sec" data-act="bk-down">Descargar</button></div>' +
      '<div class="btn-row" style="margin-top:10px"><button type="button" class="btn btn-sec" data-act="bk-paste">Pegar código</button><button type="button" class="btn btn-sec" data-act="bk-file">Cargar archivo</button></div>' +
      '<div id="bk-area"></div><input type="file" id="bk-input" accept=".json,application/json,text/plain" hidden></div>' +
      '<div class="set-row"><div class="set-l">Empezar de cero</div><p class="set-d">Borra todo tu progreso de este dispositivo.</p><button type="button" class="btn btn-danger btn-block" data-act="reset">Borrar mi progreso</button></div>' +
      '<p class="hud-note">Versión ' + esc(OVO.version) + '. Contenido: resumen para el examen de OVO.</p>';
    resetArm = false;
    openSheet(h);
  }

  /* copia de seguridad */
  function exportText() { return JSON.stringify({ app: 'ovo-estudio', v: 1, at: new Date().toISOString(), state: S }); }
  function importText(txt) {
    try {
      var d = JSON.parse(String(txt).trim());
      if (!d || d.app !== 'ovo-estudio' || !d.state || d.state.v !== 1) throw new Error('formato');
      S = fixState(d.state);
      save(); applySettings(); closeSheet(); renderTab();
      toast('Progreso cargado.');
    } catch (e) { toast('Ese código no es una copia válida de esta app.'); }
  }

  /* ───────────────────────── relámpago ───────────────────────── */
  var LT = null;
  function ltMode() {
    var ts = topicsDone().filter(function (a) { return a.flash && a.flash.length; });
    var us = [];
    ts.forEach(function (a) { if (us.indexOf(a.unit) < 0) us.push(a.unit); });
    if (us.length >= 2) return 'unit';
    if (ts.length >= 2) return 'topic';
    return null;
  }
  function ltOpen() {
    var mode = ltMode();
    if (!mode) { toast('Se habilita con dos temas terminados.'); return; }
    var ts = topicsDone().filter(function (a) { return a.flash && a.flash.length; });
    var us = []; ts.forEach(function (a) { if (us.indexOf(a.unit) < 0) us.push(a.unit); });
    LT = { mode: mode, ts: ts, us: us, score: 0, end: now() + 60000, cur: null, lock: false, miss: [], recent: [], done: false, timer: null };
    ltNext();
    LT.timer = setInterval(ltTick, 250);
  }
  function ltNext() {
    var pool = [];
    LT.ts.forEach(function (a) { a.flash.forEach(function (f) { pool.push({ a: a, t: f }); }); });
    var cand = pool.filter(function (x) { return LT.recent.indexOf(x.t) < 0; });
    var src = cand.length ? cand : pool;
    var pick = src[Math.floor(Math.random() * src.length)];
    LT.recent.push(pick.t); if (LT.recent.length > 10) LT.recent.shift();
    var options, answer;
    if (LT.mode === 'unit') { options = LT.us.slice().sort(function (x, y) { return x.num - y.num; }); answer = pick.a.unit; }
    else {
      var same = LT.ts.filter(function (a) { return a !== pick.a; });
      options = shuffle(shuffle(same).slice(0, 3).concat([pick.a]));
      answer = pick.a;
    }
    LT.cur = { t: pick.t, answer: answer, options: options, chosen: null };
    LT.lock = false;
    ltRender();
  }
  function ltTick() {
    if (!LT) return;
    if (now() >= LT.end) { clearInterval(LT.timer); LT.done = true; if (LT.score > S.lt.best) S.lt.best = LT.score; S.lt.plays++; addXP(LT.score * 2); save(); sfx('win'); ltRender(); return; }
    var bar = $('.lt-bar i', layer);
    if (bar) bar.style.width = Math.max(0, (LT.end - now()) / 600) + '%';
  }
  function ltLabel(o) { return LT.mode === 'unit' ? 'Mundo ' + o.num : o.theme; }
  function ltRender() {
    var h;
    if (LT.done) {
      h = '<div class="milestone center"><div class="big-ic gold">' + pic('bolt') + '</div><div class="score">' + LT.score + '</div><h2>' + (LT.score >= S.lt.best && LT.score > 0 ? '¡Récord!' : 'Tiempo') + '</h2>' +
        '<p>Tu récord: ' + S.lt.best + '.</p>' + (LT.score ? '<span class="xp-chip big">' + pic('star') + '+' + LT.score * 2 + ' XP</span>' : '') +
        (LT.miss.length ? '<div class="lt-miss"><h4 class="sec-h">Para repasar</h4><ul>' + LT.miss.slice(0, 6).map(function (m) { return '<li>' + esc(m.t) + ' <span>Es de ' + esc(m.a) + '.</span></li>'; }).join('') + '</ul></div>' : '') + '</div>';
      layer.innerHTML = runShell('Relámpago', '', h, '<div class="btn-row"><button type="button" class="btn btn-sec" data-act="lt-exit">Salir</button><button type="button" class="btn btn-pri" data-act="lt-again">Otra vez</button></div>');
      return;
    }
    var c = LT.cur;
    h = '<div class="lt-top"><div class="pbar lt-bar"><i style="width:' + Math.max(0, (LT.end - now()) / 600) + '%"></i></div><div class="lt-score" aria-label="Puntaje">' + LT.score + '</div></div>' +
      '<div class="lt-card px-box ' + (c.chosen ? (c.chosen === c.answer ? 'ok' : 'no') : '') + '">' + esc(c.t) + '</div><p class="lt-q">¿De qué ' + (LT.mode === 'unit' ? 'unidad' : 'tema') + ' es?</p><div class="lt-opts">' +
      c.options.map(function (o, i) {
        var cls = 'lt-opt px-box uc-' + (LT.mode === 'unit' ? o.id : o.unit.id);
        if (c.chosen) { if (o === c.answer) cls += ' good'; else if (o === c.chosen) cls += ' bad'; }
        var art = LT.mode === 'unit' ? '<span class="tile uc-' + o.id + ' sm num">' + o.num + '</span>' : '<span class="tile uc-' + o.unit.id + ' sm">' + PIX.emblem(o.emb) + '</span>';
        return '<button type="button" class="' + cls + '" data-act="lt-pick" data-i="' + i + '">' + art + '<b>' + esc(ltLabel(o)) + '</b>' +
          (LT.mode === 'unit' ? '<em>' + esc(o.meta.short) + '</em>' : '') + '</button>';
      }).join('') + '</div>';
    layer.innerHTML = runShell('Relámpago', '60 segundos', h, '<button type="button" class="btn btn-sec btn-block" data-act="lt-exit">Terminar</button>');
    document.body.classList.add('run-open');
  }
  function runShell(tb, ts, body, actions) {
    return '<div class="run" role="dialog" aria-modal="true" aria-label="' + esc(tb) + '"><div class="run-top"><div class="run-top-in"><button type="button" class="icon-btn plain" data-act="lt-exit" aria-label="Salir">' + pic('x') + '</button>' +
      '<div class="run-ttl"><b>' + esc(tb) + '</b><span>' + esc(ts) + '</span></div><span></span></div></div><div class="run-body"><div class="run-in">' + body + '</div></div>' +
      '<div class="run-actions"><div class="run-actions-in">' + actions + '</div></div></div>';
  }
  function ltPick(i) {
    if (!LT || LT.lock || LT.done) return;
    var c = LT.cur, o = c.options[i];
    LT.lock = true; c.chosen = o;
    if (o === c.answer) { LT.score++; sfx('ok'); } else { LT.miss.push({ t: c.t, a: ltLabel(c.answer) }); sfx('bad'); }
    ltRender();
    setTimeout(function () { if (LT && !LT.done) ltNext(); }, o === c.answer ? 350 : 1000);
  }
  function ltClose() {
    if (LT && LT.timer) clearInterval(LT.timer);
    LT = null; layer.innerHTML = ''; document.body.classList.remove('run-open'); renderTab();
  }

  /* ───────────────────────── ajustes visuales ───────────────────────── */
  function applySettings() {
    var r = document.documentElement;
    if (S.set.theme === 'auto') r.removeAttribute('data-theme'); else r.setAttribute('data-theme', S.set.theme);
    if (S.set.size === 'm') r.removeAttribute('data-size'); else r.setAttribute('data-size', S.set.size);
    var bg = getComputedStyle(r).getPropertyValue('--bg').trim();
    document.querySelectorAll('meta[name="theme-color"]').forEach(function (m) {
      if (S.set.theme === 'auto') { m.content = m.media.indexOf('dark') >= 0 ? '#11132A' : '#DCE6F7'; } else m.content = bg || m.content;
    });
  }
  var toastT = null;
  var savedToastShown = false;
  function toast(msg) {
    var old = document.querySelector('.toast'); if (old) old.remove();
    var t = document.createElement('div'); t.className = 'toast'; t.setAttribute('role', 'status'); t.textContent = msg;
    document.body.appendChild(t);
    clearTimeout(toastT); toastT = setTimeout(function () { t.remove(); }, 2800);
  }

  /* ───────────────────────── eventos ───────────────────────── */
  document.addEventListener('click', function (e) {
    var el = e.target.closest('[data-act]');
    if (!el || el.disabled) return;
    var act = el.getAttribute('data-act'), d = el.dataset;
    var it = R && R.queue[R.i], c = R && R.cur, q = it && it.q ? IDX.q[it.q] : null;
    switch (act) {
      case 'tab': TAB = d.tab; closeSheet(); renderTab(); window.scrollTo(0, 0); break;
      case 'go-fam': startFam(); break;
      case 'mode': closeSheet(); startMode(d.mode, { u: d.u, a: d.a }); break;
      case 'world': {
        var info = posInfo(), u0 = IDX.unit[d.u];
        var cur = OPEN[d.u] != null ? OPEN[d.u] : (!info.end && info.unit === u0);
        OPEN[d.u] = !cur; renderTab(); break;
      }
      case 'topic': topicSheet(IDX.author[d.a]); break;
      case 'boss': {
        var ub = IDX.unit[d.u];
        if (!ub.authors.every(function (a) { return S.ad[a.id]; })) { toast('El jefe aparece cuando termines todos los temas del mundo ' + ub.num + '.'); break; }
        closeSheet(); startMode('boss', { u: ub.id }); break;
      }
      case 'boss-again': startMode('boss', { u: d.u }); break;
      case 'settings': settingsSheet(); break;
      case 'sheet-close': closeSheet(); break;
      case 'term': e.preventDefault(); termSheet(d.id); break;
      case 'exit': {
        if (R && it && it.last && (it.t === 'unitEnd' || it.t === 'figu' || it.t === 'bossEnd')) completeSeq(it.seq);
        var did = R && (R.log.length || R.i > 0) && !savedToastShown;
        if (did) savedToastShown = true;
        closeRun(did ? 'Tu progreso quedó guardado.' : '');
        break;
      }
      case 'next': next(); break;
      case 'warm-skip': {
        var j = R.i + 1;
        while (j < R.queue.length && R.queue[j].ctx === 'warm') j++;
        R.queue.splice(R.i + 1, j - R.i - 1);
        next(); break;
      }
      case 'boss-skip': {
        R.queue = R.queue.slice(0, R.i + 1);
        it.last = true; it.seq = 'B:' + it.u;
        R.boss = null;
        next(); break;
      }
      case 'pre': {
        var a = IDX.author[it.a];
        c.pre = +d.i; S.pre[a.id] = c.pre; save(); sfx('pick'); renderRun(true); break;
      }
      case 'pick':
        if (!q || c.done) break;
        if (q.ty === 'mc') c.sel = +d.i; else c.msel[d.i] = !c.msel[d.i];
        sfx('pick'); renderRun(true); break;
      case 'seg': if (!q || c.done) break; c.sel = +d.i; sfx('pick'); renderRun(true); break;
      case 'ord-add': if (c.done) break; c.seq.push(+d.i); sfx('pick'); renderRun(true); break;
      case 'ord-del': if (c.done) break; c.seq.splice(+d.k, 1); renderRun(true); break;
      case 'mrow': {
        if (c.done) break;
        var i = +d.i;
        if (c.assign[i] >= 0 && (c.active === i || c.assign.indexOf(-1) < 0)) c.assign[i] = -1;
        c.active = i; renderRun(true); break;
      }
      case 'mopt': {
        if (c.done) break;
        var jj = +d.j, prevAt = c.assign.indexOf(jj);
        if (prevAt >= 0) c.assign[prevAt] = -1;
        c.assign[c.active] = jj;
        var nxt = c.assign.indexOf(-1);
        if (nxt >= 0) c.active = nxt;
        sfx('pick'); renderRun(true); break;
      }
      case 'cz-b': if (c.done) break; c.czA = +d.i; renderRun(true); break;
      case 'cz-o': {
        if (c.done) break;
        c.cz[c.czA] = +d.j;
        var nb = -1;
        for (var k = 1; k <= c.cz.length; k++) { var t = (c.czA + k) % c.cz.length; if (c.cz[t] < 0) { nb = t; break; } }
        if (nb >= 0) c.czA = nb;
        sfx('pick'); renderRun(true); break;
      }
      case 'cls': if (c.done) break; c.cl[+d.i] = +d.c; sfx('pick'); renderRun(true); break;
      case 'conf': confirmAnswer(d.v === 'sure'); break;
      case 'see-card': if (q) cardSheet(q); break;
      case 'set-av': S.set.av = +d.v; save(); settingsSheet(); if (!R) renderTab(); break;
      case 'set-size': S.set.size = d.v; save(); applySettings(); settingsSheet(); break;
      case 'set-theme': S.set.theme = d.v; save(); applySettings(); settingsSheet(); break;
      case 'set-snd': S.set.snd = d.v === 'true'; save(); sfx('ok'); settingsSheet(); break;
      case 'bk-copy': {
        var txt = exportText();
        if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(txt).then(function () { toast('Código copiado. Guardalo en tus notas o mandátelo.'); }, function () { showCode(txt); });
        else showCode(txt);
        break;
      }
      case 'bk-down': {
        var blob = new Blob([exportText()], { type: 'application/json' });
        var aEl = document.createElement('a');
        aEl.href = URL.createObjectURL(blob);
        aEl.download = 'ovo-progreso-' + new Date().toISOString().slice(0, 10) + '.json';
        document.body.appendChild(aEl); aEl.click(); aEl.remove();
        setTimeout(function () { URL.revokeObjectURL(aEl.href); }, 2000);
        break;
      }
      case 'bk-paste': {
        var area = document.getElementById('bk-area');
        area.innerHTML = '<textarea class="paste" id="bk-text" placeholder="Pegá acá el código de tu copia"></textarea><button type="button" class="btn btn-pri btn-block" data-act="bk-load">Cargar este progreso</button>';
        document.getElementById('bk-text').focus();
        break;
      }
      case 'bk-load': importText(document.getElementById('bk-text').value); break;
      case 'bk-file': document.getElementById('bk-input').click(); break;
      case 'reset':
        if (!resetArm) { resetArm = true; el.textContent = 'Tocá otra vez para borrar todo'; break; }
        S = fresh(); touchSession(); save(); applySettings(); closeSheet(); TAB = 'home'; renderTab(); toast('Progreso borrado.');
        break;
      case 'install':
        if (deferredInstall) { deferredInstall.prompt(); deferredInstall.userChoice.then(function () { deferredInstall = null; renderTab(); }); }
        break;
      case 'install-ok': S.tips.inst = 1; save(); renderTab(); break;
      case 'lt-open': ltOpen(); break;
      case 'lt-pick': ltPick(+d.i); break;
      case 'lt-exit': ltClose(); break;
      case 'lt-again': if (LT && LT.timer) clearInterval(LT.timer); ltOpen(); break;
    }
  });
  function showCode(txt) {
    var area = document.getElementById('bk-area');
    if (!area) return;
    area.innerHTML = '<textarea class="paste" readonly>' + esc(txt) + '</textarea><p class="set-d">Copiá este código y guardalo.</p>';
    area.querySelector('textarea').select();
  }
  document.addEventListener('change', function (e) {
    if (e.target && e.target.id === 'bk-input' && e.target.files && e.target.files[0]) {
      var fr = new FileReader();
      fr.onload = function () { importText(fr.result); };
      fr.readAsText(e.target.files[0]);
    }
  });
  document.addEventListener('input', function (e) {
    if (e.target && e.target.classList.contains('gl-search')) {
      glQuery = e.target.value;
      var l = document.getElementById('gl-list');
      if (l) l.innerHTML = glossList();
    }
  });
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') { if (sheetEl) closeSheet(); return; }
    if ((e.key === 'Enter' || e.key === ' ') && e.target.getAttribute && e.target.getAttribute('role') === 'button') {
      e.preventDefault(); e.target.click();
    }
  });
  window.addEventListener('beforeinstallprompt', function (e) {
    e.preventDefault(); deferredInstall = e;
    if (!R && TAB === 'home') renderTab();
  });

  /* ───────────────────────── arranque ───────────────────────── */
  function loadUnits() {
    return Promise.all(OVO.units.filter(function (u) { return u.file; }).map(function (u) {
      return new Promise(function (res) {
        var s = document.createElement('script');
        s.src = u.file;
        s.onload = function () { res(true); };
        s.onerror = function () { res(false); };
        document.head.appendChild(s);
      });
    }));
  }
  applySettings();
  loadUnits().then(function () {
    build();
    touchSession();
    save();
    renderTab();
  });
  if ('serviceWorker' in navigator && location.protocol !== 'file:') {
    var reg = function () { navigator.serviceWorker.register('sw.js').catch(function () { /* se reintenta en la próxima visita */ }); };
    if (document.readyState === 'complete') reg(); else window.addEventListener('load', reg);
  }
  window.__ovo = { state: function () { return S; }, idx: function () { return IDX; }, run: function () { return R; } };
})();
