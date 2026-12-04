/* OVO · Estudio — app de estudio sin conexión.
   Contenido en content/*.js. Progreso en localStorage de este dispositivo. */
(function () {
  'use strict';

  var OVO = window.OVO;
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
  function plain(s) {
    return String(s).replace(/\[\[[\w-]+\|([^\]]+)\]\]/g, '$1').replace(/==/g, '').replace(/\*\*/g, '');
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
  function nf(x) { return String(x).replace('.', ','); }

  var IC = {
    map: '<path d="M9 4 3 6.5V20l6-2.5 6 2.5 6-2.5V4l-6 2.5z"/><path d="M9 4v13.5M15 6.5V20"/>',
    repeat: '<path d="M4 11.5A7.5 7.5 0 0 1 17.3 6.8L19.5 9"/><path d="M19.5 4.5V9H15"/><path d="M20 12.5a7.5 7.5 0 0 1-13.3 4.7L4.5 15"/><path d="M4.5 19.5V15H9"/>',
    album: '<rect x="3.5" y="6" width="12" height="15" rx="2"/><path d="M8.5 3h10a2 2 0 0 1 2 2v12"/>',
    book: '<path d="M5 18.5V5a2 2 0 0 1 2-2h12v15H7a2 2 0 0 0-2 2v0a2 2 0 0 0 2 2h12"/>',
    sliders: '<path d="M4 7h9M17 7h3M4 12h3M11 12h9M4 17h11M19 17h1"/><circle cx="15" cy="7" r="2"/><circle cx="9" cy="12" r="2"/><circle cx="17" cy="17" r="2"/>',
    x: '<path d="M6 6l12 12M18 6 6 18"/>',
    check: '<path d="M5 12.5 10 17.5 19 7"/>',
    star: '<path d="m12 3.6 2.55 5.2 5.7.83-4.13 4.02.98 5.68L12 16.65l-5.1 2.68.98-5.68L3.75 9.63l5.7-.83z"/>',
    crown: '<path d="M4 18.5h16M5 18.5 3.6 8.2l4.9 4.1L12 6l3.5 6.3 4.9-4.1L19 18.5"/>',
    arrow: '<path d="M5 12h14M13 6l6 6-6 6"/>',
    bolt: '<path d="M13 3 5 13.5h6L10 21l8-10.5h-6z"/>',
    alert: '<path d="M12 4 2.8 19.5h18.4z"/><path d="M12 10v4M12 17v.01"/>',
    shuffle: '<path d="M4 7h3c4.5 0 5.5 10 10 10h3"/><path d="M4 17h3c1.7 0 2.8-1.4 3.8-3.2M13.2 10.2C14.2 8.4 15.3 7 17 7h3"/><path d="m17.5 4.5 2.5 2.5-2.5 2.5M17.5 14.5l2.5 2.5-2.5 2.5"/>',
    target: '<circle cx="12" cy="12" r="8.5"/><circle cx="12" cy="12" r="4.5"/><circle cx="12" cy="12" r="1"/>',
    layers: '<path d="m12 3.5 8.5 4.5L12 12.5 3.5 8z"/><path d="m3.5 12 8.5 4.5 8.5-4.5"/><path d="m3.5 16 8.5 4.5 8.5-4.5"/>',
    flag: '<path d="M5 21V4M5 4.5h12l-2.5 4 2.5 4H5"/>',
    eye: '<path d="M2.5 12S6 5.5 12 5.5 21.5 12 21.5 12 18 18.5 12 18.5 2.5 12 2.5 12z"/><circle cx="12" cy="12" r="3"/>',
    copy: '<rect x="8.5" y="8.5" width="11.5" height="11.5" rx="2"/><path d="M15.5 8.5v-3A1.5 1.5 0 0 0 14 4H5.5A1.5 1.5 0 0 0 4 5.5V14a1.5 1.5 0 0 0 1.5 1.5h3"/>',
    down: '<path d="M12 4v11M7 10.5l5 5 5-5M5 20h14"/>',
    up: '<path d="M12 20V9M7 13.5l5-5 5 5M5 4h14"/>',
    search: '<circle cx="11" cy="11" r="6.5"/><path d="m16 16 4.5 4.5"/>',
    person: '<circle cx="12" cy="8.5" r="3.5"/><path d="M5 20c.9-3.8 3.7-6 7-6s6.1 2.2 7 6"/>',
    open: '<path d="M3 5.5c3-1.3 6-1 9 1 3-2 6-2.3 9-1V19c-3-1.3-6-1-9 1-3-2-6-2.3-9-1z"/><path d="M12 6.5V20"/>',
    info: '<circle cx="12" cy="12" r="9"/><path d="M12 11v5.5M12 7.8v.01"/>',
    play: '<path d="M8 5.5v13l10.5-6.5z"/>'
  };
  function ic(n, cls) { return '<svg class="ic ' + (cls || '') + '" viewBox="0 0 24 24" aria-hidden="true">' + IC[n] + '</svg>'; }
  function icFill(n) { return '<svg class="ic sm" viewBox="0 0 24 24" aria-hidden="true" style="fill:currentColor">' + IC[n] + '</svg>'; }

  /* ───────────────────────── progreso guardado ───────────────────────── */
  function fresh() {
    return {
      v: 1, created: now(), ses: { n: 0, last: 0 }, pos: null,
      seen: {}, bd: {}, ad: {}, ud: {}, boss: {}, q: {}, pre: {}, warm: -1,
      lt: { best: 0, plays: 0 }, set: { size: 'm', theme: 'auto' }, tips: {}
    };
  }
  function fixState(s) {
    var f = fresh();
    if (!s || typeof s !== 'object') return f;
    Object.keys(f).forEach(function (k) {
      if (k === 'pos') { if (typeof s.pos !== 'string') s.pos = null; return; }
      if (s[k] == null || typeof s[k] !== typeof f[k]) s[k] = f[k];
    });
    if (typeof s.ses.n !== 'number') s.ses = f.ses;
    if (!s.set.size) s.set.size = 'm';
    if (!s.set.theme) s.set.theme = 'auto';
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
          need: d.boss.need, box: d.boss.box,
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

  /* ───────────────────────── dominio y repaso ───────────────────────── */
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
  function trapsOpen() { return IDX.qs.concat(bossQs()).filter(function (q) { var s = st(q); return s && s.trap && !s.fixed; }); }
  function bossQs() { var r = []; IDX.units.forEach(function (u) { if (u.boss) r = r.concat(u.boss.qs); }); return r; }

  /* ───────────────────────── armado de sesiones ───────────────────────── */
  var R = null;

  function seqIndex() {
    if (S.pos && S.pos !== 'END' && IDX.seqAt[S.pos] != null) return IDX.seqAt[S.pos];
    for (var i = 0; i < IDX.seq.length; i++) {
      var s = IDX.seq[i];
      if (s.t === 'E' && !S.ud[s.u.id]) return IDX.seqAt['U:' + s.u.id];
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
    pool.forEach(function (q) { if (pick.length < 3 && !used[q.block.id]) { used[q.block.id] = 1; pick.push(q); } });
    pool.forEach(function (q) { if (pick.length < 3 && pick.indexOf(q) < 0) pick.push(q); });
    return pick;
  }
  function bossItems(u) {
    R.boss = { u: u.id, score: 0, n: 0, need: u.boss.need, total: u.boss.qs.length };
    return [{ t: 'bossIntro', u: u.id }]
      .concat(u.boss.qs.map(function (q) { return { t: 'q', q: q.id, ctx: 'boss' }; }))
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
    if (s.t === 'Z') S.ad[s.a.id] = now();
    if (s.t === 'E') S.ud[s.u.id] = now();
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
      var qs = open.slice(0, 3);
      if (weak) {
        b.cards.forEach(function (c) { items.push({ t: 'card', c: c.id, reread: true, first: true }); });
        R.shown[b.id] = 1;
      }
      items = items.concat(qItems(qs, 'ref'));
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
        var pool = open.filter(function (q) { return q.k === 'who' || q.k === 'link' || q.k === 'case' || q.ty === 'cls' || q.ty === 'match' || q.ty === 'spot'; });
        if (pool.length < 12) pool = pool.concat(shuffle(open.filter(function (q) { return pool.indexOf(q) < 0; })).slice(0, 12 - pool.length));
        return qItems(interleave(shuffle(pool).slice(0, 12)), 'int');
      }
      case 'sim': {
        var bq = [];
        IDX.units.forEach(function (u) { if (u.boss && unitDone(u)) bq = bq.concat(u.boss.qs); });
        var defs = read.filter(function (q) { return q.def; });
        R.sim = true;
        return qItems(shuffle(bq.concat(defs)).slice(0, 12), 'sim');
      }
      case 'ult': {
        var u = read.filter(function (q) { var s = st(q); return lv(q) < 4 && (q.star || q.def || (s && s.trap && !s.fixed)); });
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
  function newRun(mode, o) {
    return { mode: mode, o: o || {}, queue: [], i: 0, retry: [], again: {}, shown: {}, log: [], boss: null, cur: null, prep0: prep(), anim: true };
  }
  function next() {
    var it = R.queue[R.i];
    if (it && it.last) completeSeq(it.seq);
    R.i++;
    R.cur = null; R.anim = true;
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
        return '<div class="kase"><div class="kase-av">' + ic('person') + '</div><div><div class="kase-name">' + esc(el.kase.name) +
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
  function who(b) { return b.author ? b.author.short : b.unit.meta.title; }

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
    if (q.ty === 'order') c.perm = shuffle(range(q.items.length));
    if (q.ty === 'match') { c.perm = shuffle(range(q.pairs.length)); c.assign = q.pairs.map(function () { return -1; }); }
    if (q.ty === 'cloze') { c.cz = q.b.map(function () { return -1; }); c.bperm = q.b.map(function (b) { return shuffle(range(b.length)); }); }
    if (q.ty === 'cls') { c.perm = shuffle(range(q.items.length)); c.cl = q.items.map(function () { return -1; }); }
    if (q.ty === 'order') {
      var p = c.perm, same = true;
      for (var i = 0; i < p.length; i++) if (p[i] !== i) same = false;
      if (same && p.length > 1) { var t = p[0]; p[0] = p[1]; p[1] = t; }
    }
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
  var KIND = {
    mc: 'Concepto', multi: 'Elegí las que van', spot: 'Cazá el error', order: 'Ordená', match: 'Uní', cloze: 'Completá', cls: 'Clasificá'
  };
  function kindLabel(q) {
    if (q.boss) return 'Armá la respuesta';
    if (q.k === 'who') return '¿Quién lo dijo?';
    if (q.k === 'link') return 'Conexión';
    if (q.k === 'case') return 'Caso';
    if (q.def) return 'Definición';
    return KIND[q.ty];
  }

  function qBody(q, c) {
    var h = '', d = c.done;
    if (q.ty === 'mc' || q.ty === 'multi') {
      var os = opts(q);
      h += '<div class="opts ' + (q.ty === 'multi' ? 'multi' : '') + '" role="group">';
      c.perm.forEach(function (i) {
        var o = os[i], cls = 'opt', why = '';
        var on = q.ty === 'mc' ? c.sel === i : !!c.msel[i];
        if (!d) { if (on) cls += ' sel'; }
        else {
          if (o.ok && on) cls += ' good';
          else if (!o.ok && on) { cls += ' bad'; if (o.why) why = '<span class="why">' + esc(o.why) + '</span>'; }
          else if (o.ok && !on) cls += q.ty === 'multi' ? ' miss' : ' good';
          else cls += ' dim';
        }
        h += '<button type="button" class="' + cls + '" data-act="pick" data-i="' + i + '" ' + (d ? 'disabled' : '') + ' aria-pressed="' + on + '">' +
          '<span class="mk">' + ic('check') + '</span><span>' + esc(o.t) + why + '</span></button>';
      });
      h += '</div>';
      if (q.ty === 'multi' && !d) h += '<p class="q-sub">Puede haber varias.</p>';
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

  function fbHtml(q, c) {
    var T = {
      ok: ['Correcta', 'check', 'fb-ok'],
      doubt: ['Correcta, pero dudaste', 'info', 'fb-doubt'],
      almost: ['Casi: un solo error', 'info', 'fb-almost'],
      wrong: ['Incorrecta', 'x', 'fb-wrong'],
      trap: ['Trampa: estabas seguro y no era', 'alert', 'fb-trap']
    }[c.res];
    var h = '<div class="fb ' + T[2] + '" role="status"><div class="fb-t">' + ic(T[1], 'sm') + esc(T[0]) + '</div>';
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
    return h + '</div>';
  }

  /* ───────────────────────── vista de cada paso ───────────────────────── */
  function unitOf(it) {
    if (it.q) { var q = IDX.q[it.q]; return q.unit; }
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
  var MODE_T = {
    rev: 'Repaso', ref: 'Refuerzo', int: 'Integración', sim: 'Simulacro', ult: 'Último repaso', trap: 'Trampas', aut: 'Repaso de autor', read: 'Relectura', boss: 'Jefe'
  };

  function view(it) {
    var v = { tb: '', ts: '', segs: '', body: '', actions: '' };
    var u = unitOf(it);
    var btn = function (label, act, cls, extra) { return '<button type="button" class="btn ' + (cls || 'btn-pri') + ' btn-block" data-act="' + act + '" ' + (extra || '') + '>' + label + '</button>'; };

    if (it.t === 'warm') {
      v.tb = 'Calentamiento';
      v.body = '<div class="milestone center"><div class="big-ic">' + ic('repeat') + '</div><h2>Calentamiento</h2><p>' + it.n +
        ' ' + (it.n === 1 ? 'pregunta' : 'preguntas') + ' de lo que viste antes, para que se fije. Después seguís donde dejaste.</p></div>';
      v.actions = '<div class="btn-row">' + btn('Saltar', 'warm-skip', 'btn-sec') + btn('Empezar', 'next') + '</div>';
    }
    else if (it.t === 'unit') {
      var m = u.meta;
      v.tb = u.intro ? 'Antes de empezar' : 'Unidad ' + u.num;
      v.ts = u.intro ? '' : 'Organizador previo';
      v.body = '<div class="kicker"><span class="pill">' + (u.intro ? 'Antes de empezar' : 'Unidad ' + u.num) + '</span></div>' +
        '<h1 class="hero-q">' + esc(u.intro ? m.short : m.title) + '</h1>' +
        (u.intro ? '' : '<div class="answer"><small>La respuesta corta</small><div>' + esc(m.short) + '</div></div>') +
        '<p class="lead">' + esc(m.text) + '</p>' +
        (u.authors.length ? '<div class="names">' + u.authors.map(function (a) { return '<span class="pill neutral">' + esc(a.short) + '</span>'; }).join('') + '</div>' : '');
      v.actions = btn(u.intro ? 'Empezar' : 'Empezar la unidad', 'next');
    }
    else if (it.t === 'author') {
      var a = IDX.author[it.a], c = R.cur || (R.cur = { pre: S.pre[a.id] != null ? S.pre[a.id] : -1 });
      v.tb = a.short; v.ts = 'Unidad ' + u.num;
      var pre = a.pre, picked = c.pre >= 0;
      var ph = '<div class="opts" role="group">' + pre.o.map(function (o, i) {
        var ok = o.charAt(0) === '*', cls = 'opt';
        if (picked) cls += ok ? ' good' : (c.pre === i ? ' bad' : ' dim');
        return '<button type="button" class="' + cls + '" data-act="pre" data-i="' + i + '" ' + (picked ? 'disabled' : '') + '><span class="mk">' + ic('check') + '</span><span>' + esc(o.replace(/^\*/, '')) + '</span></button>';
      }).join('') + '</div>';
      v.body = '<div class="author-hero"><div class="mono">' + esc(a.ini) + '</div><div><h2>' + esc(a.name) + '</h2></div></div>' +
        '<p class="author-src">' + esc(a.src) + '</p>' +
        (a.note ? '<div class="kicker"><span class="pill star">' + icFill('star') + esc(a.note) + '</span></div>' : '') +
        '<div class="bet"><div class="bet-l">Pregunta disparadora</div><p class="q-prompt">' + esc(pre.q) + '</p>' + ph +
        (picked ? '<div class="fb fb-ok" style="background:var(--surface);border-color:var(--line-2)"><p class="x" style="margin:0">' + esc(pre.x) + '</p></div>' : '<p class="q-sub">No cuenta para el dominio: intentar responder antes de leer ayuda a retener.</p>') + '</div>';
      v.actions = btn('Empezar con ' + esc(a.short), 'next', picked ? 'btn-pri' : 'btn-sec');
    }
    else if (it.t === 'card') {
      var cd = IDX.card[it.c], b = cd.block, n = b.cards.length;
      v.tb = who(b); v.ts = b.title;
      if (it.fam) v.segs = segs(n, cd.i + 1, false);
      var last = cd.i === n - 1;
      v.body = '<div class="kicker">' + (b.star ? '<span class="pill star">' + icFill('star') + 'Prioridad</span>' : '') +
        (it.reread ? '<span class="pill neutral">' + (it.first ? 'Releé antes de responder' : 'Releé esta tarjeta') + '</span>' : '') + '</div>' +
        '<article class="read">' + renderEls(cd.els) + '</article>' +
        '<div class="card-meta"><span>Resumen, pág. ' + b.p + '</span><span>' + (it.fam && last ? 'Después: preguntas' : 'Tarjeta ' + (cd.i + 1) + ' de ' + n) + '</span></div>';
      v.actions = btn(it.fam ? 'Siguiente' : 'Seguir', 'next');
    }
    else if (it.t === 'q') {
      var q = IDX.q[it.q];
      if (!R.cur || R.cur.qid !== q.id) R.cur = initCur(q);
      var cc = R.cur;
      var ctxT = { check: 'Checkpoint', retry: 'Otra vez', warm: 'Calentamiento', closure: 'Cierre de ' + (q.author ? q.author.short : ''), boss: 'Jefe de la Unidad ' + q.unit.num };
      v.tb = ctxT[it.ctx] || MODE_T[R.mode] || 'Pregunta';
      v.ts = q.boss ? 'Pregunta ' + qPos(it) : (it.ctx === 'check' || it.ctx === 'retry' ? who(q.block) + ': ' + q.block.title : who(q.block) + ', ' + qPos(it));
      if ((it.ctx === 'check' || it.ctx === 'retry') && q.block) v.segs = segs(q.block.cards.length, q.block.cards.length, true);
      v.body = '<div class="kicker"><span class="pill">' + esc(kindLabel(q)) + '</span>' + (q.star && !q.boss ? '<span class="pill star">' + icFill('star') + '</span>' : '') +
        (it.again ? '<span class="pill neutral">Otra vez</span>' : '') + '</div>' +
        '<p class="q-prompt">' + esc(q.q) + '</p>' + qBody(q, cc) + (cc.done ? fbHtml(q, cc) : '');
      if (!cc.done) {
        var okc = complete(q, cc);
        v.actions = '<p class="hint">¿Qué tan seguro estás?</p><div class="btn-row">' +
          '<button type="button" class="btn btn-sec" data-act="conf" data-v="doubt" ' + (okc ? '' : 'disabled') + '>Dudando</button>' +
          '<button type="button" class="btn btn-pri" data-act="conf" data-v="sure" ' + (okc ? '' : 'disabled') + '>Seguro</button></div>';
      } else {
        v.actions = '<div class="btn-row">' + (q.block ? '<button type="button" class="btn btn-sec" data-act="see-card">' + ic('eye', 'sm') + 'Ver tarjeta</button>' : '') + btn('Seguir', 'next') + '</div>';
      }
    }
    else if (it.t === 'closure') {
      var ac = IDX.author[it.a];
      v.tb = 'Cierre de ' + ac.short;
      v.body = '<div class="milestone center"><div class="big-ic">' + ic('layers') + '</div><h2>Cierre de ' + esc(ac.short) + '</h2>' +
        '<p>Unas preguntas que mezclan todo el autor, en formatos más exigentes. Después te llevás su figurita.</p></div>';
      v.actions = btn('Empezar', 'next');
    }
    else if (it.t === 'figu') {
      var af = IDX.author[it.a];
      if (!S.ad[af.id]) { S.ad[af.id] = now(); save(); }
      v.tb = 'Figurita nueva';
      v.body = '<div class="milestone center"><h2>Figurita nueva</h2>' + figuHtml(af, true, false) +
        '<p style="margin-top:16px">Se vuelve dorada cuando domines todas las preguntas de ' + esc(af.short) + '. Las encontrás en el Álbum.</p></div>';
      v.actions = btn('Seguir', 'next');
    }
    else if (it.t === 'bossIntro') {
      var ub = IDX.unit[it.u], bs = ub.boss;
      v.tb = 'Jefe de la Unidad ' + ub.num;
      v.body = '<div class="milestone center"><div class="big-ic gold">' + ic('crown') + '</div><h2>Jefe de la Unidad ' + ub.num + '</h2>' +
        '<p>' + bs.qs.length + ' preguntas de examen, las del recuadro “Para el examen”. En cada una, elegí las ideas que van en la respuesta.</p>' +
        '<p>Lo vencés con ' + bs.need + ' de ' + bs.qs.length + '. Un solo error cuenta medio punto.</p></div>';
      v.actions = R.mode === 'fam' ? '<div class="btn-row">' + btn('Más tarde', 'boss-skip', 'btn-sec') + btn('Enfrentarlo', 'next') + '</div>' : btn('Enfrentarlo', 'next');
    }
    else if (it.t === 'bossEnd') {
      var ue = IDX.unit[it.u], B = R.boss || { score: 0, total: ue.boss.qs.length, need: ue.boss.need };
      var won = B.score >= B.need;
      if (!it.saved) {
        it.saved = true;
        var prev = S.boss[ue.id] || { best: 0, beaten: 0, tries: 0 };
        S.boss[ue.id] = { best: Math.max(prev.best, B.score), beaten: prev.beaten || (won ? 1 : 0), tries: prev.tries + 1 };
        save();
      }
      v.tb = 'Jefe de la Unidad ' + ue.num;
      v.body = '<div class="milestone center"><div class="big-ic ' + (won ? 'gold pop' : '') + '">' + ic(won ? 'crown' : 'target') + '</div>' +
        '<div class="score">' + nf(B.score) + ' <small>de ' + B.total + '</small></div>' +
        '<h2>' + (won ? 'Jefe vencido' : 'Esta vez no') + '</h2>' +
        '<p>' + (won ? 'Tenés armadas las respuestas de la unidad. Volvé a practicarlas en el Simulacro.' : 'Te faltaron ' + nf(B.need - B.score) + ' para vencerlo. Repasá el recuadro y volvé a enfrentarlo cuando quieras desde el mapa.') + '</p>' +
        '<details class="box" ' + (won ? '' : 'open') + '><summary>Recuadro “Para el examen”</summary><article class="read">' + renderEls(ue.boss.box) + '</article></details></div>';
      v.actions = btn('Seguir', 'next');
    }
    else if (it.t === 'unitEnd') {
      var uu = IDX.unit[it.u];
      v.tb = uu.intro ? 'Antes de empezar' : 'Unidad ' + uu.num;
      v.body = '<div class="milestone center"><div class="big-ic">' + ic('check') + '</div>' +
        (uu.intro ? '<h2>Listo, ya sabés qué priorizar</h2><p>Seguimos con la Unidad 1.</p>'
          : '<h2>Terminaste la familiarización de la Unidad ' + uu.num + '</h2><p>Ya podés reforzarla desde el mapa: primero la pregunta, y la tarjeta solo si hace falta.</p>') + '</div>';
      v.actions = '<div class="btn-row">' + btn('Ir al inicio', 'exit', 'btn-sec') + btn('Seguir', 'next') + '</div>';
    }
    else if (it.t === 'end') {
      var missing = IDX.units.filter(function (x) { return !x.ok; }).length;
      v.tb = 'Familiarización';
      v.body = '<div class="milestone center"><div class="big-ic">' + ic('flag') + '</div><h2>Terminaste todo lo cargado</h2><p>' +
        (missing ? 'Las unidades que faltan aparecen solas cuando se agreguen a la app. Mientras tanto, reforzá lo que ya leíste.' : 'Leíste toda la materia. Ahora toca reforzar, integrar y simular el examen.') + '</p></div>';
      v.actions = btn('Ir al inicio', 'exit');
    }
    else if (it.t === 'summary') {
      var L = R.log, right = 0, newTraps = 0, mastered = 0, sc = 0;
      L.forEach(function (e) {
        if (e.res === 'ok' || e.res === 'doubt') right++;
        if (e.res === 'trap') newTraps++;
        if (e.mastered) mastered++;
        sc += e.res === 'ok' || e.res === 'doubt' ? 1 : e.res === 'almost' ? 0.5 : 0;
      });
      var d = pct(prep()) - pct(R.prep0);
      v.tb = MODE_T[R.mode] || 'Listo';
      if (!L.length) {
        v.body = '<div class="milestone center"><div class="big-ic">' + ic('open') + '</div><h2>Relectura terminada</h2><p>Para que sume dominio, pasá después por Repasar.</p></div>';
      } else {
        v.body = '<div class="milestone center"><div class="big-ic">' + ic(R.mode === 'sim' ? 'target' : 'check') + '</div><h2>' + (R.mode === 'sim' ? 'Simulacro terminado' : 'Listo') + '</h2>' +
          (R.mode === 'sim' ? '<div class="score">' + nf(sc) + ' <small>de ' + L.length + '</small></div>' : '') +
          '<div class="stats"><div class="stat"><b>' + right + '/' + L.length + '</b><span>correctas</span></div><div class="stat"><b>' + mastered + '</b><span>dominadas</span></div><div class="stat"><b>' + newTraps + '</b><span>trampas nuevas</span></div></div>' +
          '<p>Preparación para el examen: ' + pct(prep()) + '%' + (d > 0 ? ' (sumaste ' + d + ')' : '') + '.</p>' +
          (S.ses.n ? '<p>Lo que acertaste hoy vuelve a contar en otra sesión, dentro de un rato o cuando vuelvas.</p>' : '') + '</div>';
      }
      v.actions = btn('Ir al inicio', 'exit');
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
      '<div class="run-top"><div class="run-top-in"><button type="button" class="icon-btn plain" data-act="exit" aria-label="Salir">' + ic('x') + '</button>' +
      '<div class="run-ttl"><b>' + esc(v.tb) + '</b><span>' + esc(v.ts) + '</span></div><span></span></div>' + v.segs + '</div>' +
      '<div class="run-body"><div class="run-in ' + (R.anim ? 'step-anim' : '') + '">' + v.body + '</div></div>' +
      '<div class="run-actions"><div class="run-actions-in">' + v.actions + '</div></div></div>';
    R.anim = false;
    document.body.classList.add('run-open');
    var nb = $('.run-body', layer);
    if (nb) nb.scrollTop = top;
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
    R.log.push({ q: q.id, res: res, mastered: before < 4 && lv(q) === 4 });
    if (it.ctx === 'boss' && R.boss) { R.boss.n++; R.boss.score += res === 'ok' || res === 'doubt' ? 1 : res === 'almost' ? 0.5 : 0; }
    if (res !== 'ok') {
      if ((it.ctx === 'check') && R.retry.indexOf(q.id) < 0 && !R.again[q.id]) { R.retry.push(q.id); R.again[q.id] = 1; }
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
    if (fb && fb.scrollIntoView) setTimeout(function () { fb.scrollIntoView({ behavior: 'smooth', block: 'nearest' }); }, 40);
  }

  /* ───────────────────────── figuritas ───────────────────────── */
  function figuState(a) { return !S.ad[a.id] ? 'locked' : (authorMast(a) >= 0.999 ? 'gold' : 'common'); }
  function figuHtml(a, big, interactive) {
    var s = figuState(a), num = 'N.º ' + (a.n < 10 ? '0' : '') + a.n;
    var tag = interactive ? 'button type="button" data-act="figu" data-a="' + a.id + '"' : 'div';
    var end = interactive ? 'button' : 'div';
    var cls = 'figu uc-' + a.unit.id + (s === 'locked' ? ' locked' : s === 'gold' ? ' gold' : '') + (big ? ' big pop' : '');
    if (s === 'locked') {
      return '<' + tag + ' class="' + cls + '" aria-label="Figurita sin conseguir: ' + esc(a.short) + '"><div class="figu-in"><div class="figu-top"><span>' + num + '</span><span>U' + a.unit.num + '</span></div>' +
        '<div class="figu-mono">?</div><div class="figu-name">Completá a ' + esc(a.short) + '</div></div></' + end + '>';
    }
    return '<' + tag + ' class="' + cls + '" aria-label="Figurita de ' + esc(a.short) + (s === 'gold' ? ', dorada' : '') + '"><div class="figu-in"><div class="figu-top"><span>' + num + '</span><span>U' + a.unit.num + '</span></div>' +
      (s === 'gold' ? '<span class="figu-star">' + icFill('star') + '</span>' : '') +
      '<div class="figu-mono">' + (a.emb ? '<svg viewBox="0 0 24 24" aria-hidden="true">' + a.emb + '</svg>' : esc(a.ini)) + '</div><div class="figu-name">' + esc(a.short) + '</div></div></' + end + '>';
  }

  /* ───────────────────────── pantallas principales ───────────────────────── */
  var TAB = 'home';
  var deferredInstall = null;
  var glQuery = '';

  function ring(p, cur, check, gold) {
    var r = 13, C = 2 * Math.PI * r, off = C * (1 - Math.max(0, Math.min(1, p)));
    return '<span class="ring ' + (gold ? 'gold' : '') + '"><svg viewBox="0 0 32 32" aria-hidden="true"><circle class="tr" cx="16" cy="16" r="' + r + '" fill="none" stroke-width="3"/>' +
      '<circle class="pr" cx="16" cy="16" r="' + r + '" fill="none" stroke-width="3" stroke-linecap="round" stroke-dasharray="' + C.toFixed(2) + '" stroke-dashoffset="' + off.toFixed(2) + '"/></svg>' +
      (check ? ic('check') : cur ? ic('play') : '') + '</span>';
  }
  function posInfo() {
    var i = seqIndex();
    if (i >= IDX.seq.length) return { end: true };
    var s = IDX.seq[i];
    var info = { s: s, unit: s.u || (s.a && s.a.unit) || (s.c && s.c.block.unit) || (s.b && s.b.unit) };
    if (s.t === 'C' || s.t === 'K') { var b = s.c ? s.c.block : s.b; info.author = b.author; info.t = who(b); info.sub = b.title; }
    else if (s.t === 'A') { info.author = s.a; info.t = s.a.short; info.sub = 'Presentación y pregunta disparadora'; }
    else if (s.t === 'Z') { info.author = s.a; info.t = s.a.short; info.sub = 'Cierre del autor y figurita'; }
    else if (s.t === 'U') { info.t = s.u.intro ? 'Antes de empezar' : 'Unidad ' + s.u.num; info.sub = s.u.intro ? s.u.meta.short : s.u.meta.short; }
    else if (s.t === 'B') { info.t = 'Jefe de la Unidad ' + s.u.num; info.sub = 'Las preguntas de examen'; }
    else if (s.t === 'E') { info.t = 'Unidad ' + s.u.num; info.sub = 'Cierre de la unidad'; }
    return info;
  }
  function isStandalone() { return (window.matchMedia && matchMedia('(display-mode: standalone)').matches) || window.navigator.standalone === true; }
  function isIOS() { return /iphone|ipad|ipod/i.test(navigator.userAgent) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1); }
  function isTouch() { return window.matchMedia && matchMedia('(pointer: coarse)').matches; }

  function homeHtml() {
    var p = prep(), info = posInfo(), started = !!S.pos;
    var loaded = IDX.units.filter(function (u) { return !u.intro && u.ok; }).length;
    var allB = [];
    IDX.units.forEach(function (u) { if (u.ok) allB = allB.concat(u.blocks); });
    var readB = allB.filter(function (b) { return S.bd[b.id]; }).length;
    var h = '<div class="home-head"><div><div class="wordmark">OVO</div><div class="wordmark-sub">Orientación Vocacional y Ocupacional</div></div>' +
      '<button type="button" class="icon-btn" data-act="settings" aria-label="Ajustes">' + ic('sliders') + '</button></div>';
    h += '<section class="prep" aria-label="Preparación"><div class="prep-top"><span class="prep-l">Preparación para el examen</span><span class="prep-n">' + pct(p) + '%</span></div>' +
      '<div class="bar"><i style="width:' + Math.max(pct(p), p > 0 ? 2 : 0) + '%"></i></div>' +
      '<div class="prep-note">Leíste ' + readB + ' de ' + allB.length + ' bloques' + (loaded < 4 ? ' (están cargadas ' + loaded + ' de 4 unidades)' : '') + '. El porcentaje sube solo con preguntas dominadas.</div></section>';
    if (info.end) {
      h += '<button type="button" class="cont" data-act="tab" data-tab="review"><span class="cont-l">Familiarización completa</span><span class="cont-t">Ahora, a reforzar</span><span class="cont-s">Elegí cómo repasar</span><span class="cont-go">' + ic('arrow') + '</span></button>';
    } else {
      h += '<button type="button" class="cont" data-act="go-fam"><span class="cont-l">' + (started ? 'Seguir donde dejé' : 'Empezar') + '</span><span class="cont-t">' + esc(info.t) + '</span>' +
        '<span class="cont-s">' + esc(info.sub) + '</span><span class="cont-go">' + ic('arrow') + '</span></button>';
    }
    var due = dueAnswered().length, readAny = IDX.qs.some(isRead);
    if (readAny) {
      h += '<button type="button" class="qrow" data-act="mode" data-mode="rev"><span class="mode-ic">' + ic('repeat') + '</span><span><span class="qrow-t">Repasar</span><br><span class="qrow-d">' +
        (due ? 'Lo que fallaste, dudaste o hace más que no ves' : 'Estás al día: práctica libre') + '</span></span><span class="n">' + (due > 99 ? '99+' : due || '') + '</span></button>';
    }
    if (!isStandalone() && isTouch() && !S.tips.inst) {
      h += '<div class="install"><b>Instalala en tu celu.</b> ' + (deferredInstall ? 'Queda como una app más y funciona sin internet.' :
        isIOS() ? 'En Safari, tocá Compartir y después “Agregar a inicio”. Queda como una app y funciona sin internet.' :
          'En Chrome, abrí el menú ⋮ y tocá “Instalar app” o “Agregar a la pantalla principal”.') +
        '<div class="btn-row">' + (deferredInstall ? '<button type="button" class="btn btn-pri" data-act="install">Instalar</button>' : '') +
        '<button type="button" class="btn btn-sec" data-act="install-ok">Entendido</button></div></div>';
    }
    h += '<h2 class="sec-h">Unidades</h2>';
    IDX.units.forEach(function (u) { h += unitHtml(u, info); });
    return h;
  }
  function unitHtml(u, info) {
    var m = u.meta;
    if (u.intro) {
      var done = unitDone(u), cur = !info.end && info.unit === u;
      var bs = u.blocks, read = bs.filter(function (b) { return S.bd[b.id]; }).length;
      return '<div class="unit uc-u0"><div class="intro-row">' + ring(done ? 1 : (bs.length ? read / bs.length : 0), cur, done, false) +
        '<div style="flex:1"><div class="unit-title">' + esc(m.title) + '</div><div class="unit-short">' + esc(m.short) + '</div></div>' +
        '<span class="node-st">' + (done ? 'Leído' : cur ? 'En curso' : 'Pendiente') + '</span></div></div>';
    }
    if (!u.ok) {
      return '<div class="unit soon uc-' + u.id + '"><div class="unit-head"><div class="unit-num">' + u.num + '</div><div style="flex:1"><h3 class="unit-title">' + esc(m.title) + '</h3>' +
        '<div class="unit-short">' + esc(m.short) + '</div><span class="soon-tag">Próximamente</span><div class="soon-names">' + esc((m.names || []).join(', ')) + '</div></div></div></div>';
    }
    var h = '<div class="unit uc-' + u.id + '"><div class="unit-head"><div class="unit-num">' + u.num + '</div><div style="flex:1;min-width:0"><h3 class="unit-title">' + esc(m.title) + '</h3>' +
      '<div class="unit-short">' + esc(m.short) + '</div></div><span class="unit-pct">' + pct(unitMast(u)) + '%</span></div><div class="path">';
    u.authors.forEach(function (a) {
      var mast = authorMast(a), done = !!S.ad[a.id], cur = !info.end && info.author === a, gold = done && mast >= 0.999;
      var stt = gold ? 'Dominado' : cur ? 'En curso' : done ? pct(mast) + '%' : a.blocks.some(function (b) { return S.bd[b.id]; }) ? pct(mast) + '%' : 'Pendiente';
      h += '<button type="button" class="node ' + (cur ? 'cur' : '') + '" data-act="author" data-a="' + a.id + '">' + ring(mast, cur, gold, gold) +
        '<span class="node-name">' + esc(a.short) + (a.star ? ' <span style="color:var(--gold)">★</span>' : '') + '</span><span class="node-st">' + stt + '</span></button>';
    });
    if (u.boss) {
      var B = S.boss[u.id], beaten = B && B.beaten;
      var authorsDone = u.authors.every(function (a) { return S.ad[a.id]; });
      h += '<button type="button" class="node boss" data-act="boss" data-u="' + u.id + '"><span class="ring ' + (beaten ? 'gold' : '') + '" style="color:var(--gold)">' + ic('crown') + '</span>' +
        '<span class="node-name">Jefe de la unidad</span><span class="node-st">' + (beaten ? 'Vencido, ' + nf(B.best) + '/' + u.boss.qs.length : B ? 'Mejor: ' + nf(B.best) + '/' + u.boss.qs.length : authorsDone ? 'Listo para enfrentar' : 'Al final de la unidad') + '</span></button>';
    }
    h += '</div>';
    if (unitDone(u)) {
      h += '<div class="unit-actions"><button type="button" class="btn btn-sec" data-act="mode" data-mode="ref" data-u="' + u.id + '">' + ic('layers', 'sm') + 'Reforzar la unidad</button></div>';
    }
    return h + '</div>';
  }

  function reviewHtml() {
    var due = dueAnswered().length, traps = trapsOpen().length, readAny = IDX.qs.some(isRead);
    var authorsDone = IDX.authors.filter(function (a) { return S.ad[a.id]; }).length;
    var mode = function (act, icn, t, d, n, dis, extra) {
      return '<button type="button" class="mode" data-act="' + act + '" ' + (extra || '') + ' ' + (dis ? 'disabled' : '') + '><span class="mode-ic">' + ic(icn) + '</span>' +
        '<span class="mode-b"><span class="mode-t">' + t + '</span><br><span class="mode-d">' + d + '</span></span>' + (n != null && n !== '' ? '<span class="mode-n">' + n + '</span>' : '') + '</button>';
    };
    var h = '<div class="page-h"><h1>Repaso</h1></div><p class="page-lead">Nada se vence: usalo cuando puedas, el tiempo que tengas.</p>';
    if (!readAny) h += '<p class="empty">Cuando termines tu primer bloque de lectura, acá vas a poder repasar.</p>';
    h += mode('mode', 'repeat', 'Repasar lo que conviene', 'Primero lo que fallaste, dudaste o hace más que no ves.', due || '', !readAny, 'data-mode="rev"');
    IDX.units.forEach(function (u) {
      if (u.intro || !u.ok) return;
      h += mode('mode', 'layers', 'Reforzar la Unidad ' + u.num, unitDone(u) ? 'Pregunta primero; la tarjeta aparece si la necesitás.' : 'Se habilita al terminar su familiarización.', pct(unitMast(u)) + '%', !unitDone(u), 'data-mode="ref" data-u="' + u.id + '"');
    });
    h += mode('mode', 'shuffle', 'Integración', authorsDone >= 2 ? 'Autores mezclados: quién dijo qué, casos y conexiones.' : 'Se habilita con dos autores terminados.', '', authorsDone < 2, 'data-mode="int"');
    var simOk = IDX.units.some(function (u) { return u.boss && unitDone(u); });
    h += mode('mode', 'target', 'Simulacro de examen', simOk ? 'Preguntas de los recuadros “Para el examen” y definiciones.' : 'Se habilita al terminar una unidad.', '', !simOk, 'data-mode="sim"');
    h += mode('mode', 'flag', 'Último repaso', 'Solo lo marcado con ★, tus trampas y las definiciones.', '', !readAny, 'data-mode="ult"');
    h += mode('mode', 'alert', 'Trampas', 'Errores que cometiste estando seguro.', traps || '', !traps, 'data-mode="trap"');
    h += mode('lt-open', 'bolt', 'Desafío relámpago', authorsDone >= 2 ? '60 segundos de “¿quién lo dijo?”.' : 'Se habilita con dos autores terminados.', S.lt.best ? 'Récord ' + S.lt.best : '', authorsDone < 2);
    h += '<details class="how"><summary>Cómo funciona</summary>' +
      '<p>Cada pregunta se domina cuando la acertás marcando “Seguro” en tres sesiones distintas, separadas por al menos media hora. Así el repaso queda espaciado sin que tengas que planificar nada.</p>' +
      '<p>“Dudando” no suma dominio aunque aciertes: un acierto por suerte no te engaña. Un error marcado “Seguro” queda en Trampas hasta que lo aciertes.</p>' +
      '<p>Repasar elige primero lo que fallaste, lo que dudaste y lo que hace más tiempo que no ves. Si fallás, te muestra la tarjeta y la pregunta vuelve al final.</p>' +
      '<p>Tu progreso se guarda en este dispositivo. Hacé una copia de seguridad desde Ajustes de vez en cuando.</p></details>';
    return h;
  }

  function albumHtml() {
    var as = IDX.authors, got = as.filter(function (a) { return S.ad[a.id]; }).length, gold = as.filter(function (a) { return figuState(a) === 'gold'; }).length;
    var h = '<div class="page-h"><h1>Álbum</h1></div><p class="page-lead">' + got + ' de ' + as.length + ' figuritas' + (gold ? ', ' + gold + (gold === 1 ? ' dorada' : ' doradas') : '') +
      '. Cada autor que completás suma la suya; se vuelve dorada cuando dominás todas sus preguntas.</p>';
    h += '<div class="album">' + as.map(function (a) { return figuHtml(a, false, true); }).join('') + '</div>';
    if (IDX.units.some(function (u) { return !u.ok; })) h += '<p class="prep-note" style="margin-top:14px">Las figuritas de las unidades que faltan aparecen cuando se carguen.</p>';
    var kases = [];
    Object.keys(IDX.card).forEach(function (id) {
      var c = IDX.card[id];
      if (!S.seen[id]) return;
      c.els.forEach(function (el) { if (el.kase) kases.push({ el: el, b: c.block }); });
    });
    h += '<h2 class="sec-h">Casos</h2>';
    if (!kases.length) h += '<p class="empty">Los casos para ilustrar en el examen aparecen acá a medida que los leés.</p>';
    else h += '<div class="kases">' + kases.map(function (k) {
      return '<article class="read uc-' + k.b.unit.id + '">' + renderEls([k.el]) + '<div class="card-meta" style="margin:0"><span>' + esc(who(k.b)) + '</span><span>pág. ' + k.b.p + '</span></div></article>';
    }).join('') + '</div>';
    return h;
  }

  function glossList() {
    var q = norm(glQuery.trim());
    var items = Object.keys(IDX.terms).map(function (k) { return IDX.terms[k]; })
      .sort(function (a, b) { return a.w.localeCompare(b.w, 'es'); })
      .filter(function (t) { return !q || norm(t.w + ' ' + t.a + ' ' + t.d).indexOf(q) >= 0; });
    if (!items.length) return '<p class="empty">No hay términos con “' + esc(glQuery) + '”.</p>';
    return items.map(function (t) {
      return '<div class="term-item"><div class="term-w">' + esc(t.w) + '</div><div class="term-a">' + esc(t.a) + ', pág. ' + t.p + '</div><div class="term-d">' + esc(t.d) + '</div></div>';
    }).join('');
  }
  function glossHtml() {
    return '<div class="page-h"><h1>Glosario</h1></div><p class="page-lead">Los conceptos del resumen con su autor. En las tarjetas, tocá un término subrayado para verlo.</p>' +
      '<div class="gl-search-w">' + ic('search') + '<input class="gl-search" type="search" placeholder="Buscá un concepto o un autor" value="' + esc(glQuery) + '" aria-label="Buscar en el glosario"></div>' +
      '<div id="gl-list">' + glossList() + '</div>';
  }

  function renderTab() {
    var body = TAB === 'home' ? homeHtml() : TAB === 'review' ? reviewHtml() : TAB === 'album' ? albumHtml() : glossHtml();
    var tabs = [['home', 'map', 'Mapa'], ['review', 'repeat', 'Repaso'], ['album', 'album', 'Álbum'], ['gloss', 'book', 'Glosario']];
    app.innerHTML = '<main class="shell">' + body + '</main><nav class="tabbar" aria-label="Secciones"><div class="tabbar-in">' +
      tabs.map(function (t) {
        return '<button type="button" class="tab" data-act="tab" data-tab="' + t[0] + '" ' + (TAB === t[0] ? 'aria-current="page"' : '') + '>' + ic(t[1]) + t[2] + '</button>';
      }).join('') + '</div></nav>';
  }

  /* ───────────────────────── hojas ───────────────────────── */
  var sheetEl = null;
  function openSheet(html, cls) {
    closeSheet();
    sheetEl = document.createElement('div');
    sheetEl.innerHTML = '<div class="backdrop" data-act="sheet-close"></div><div class="sheet ' + (cls || '') + '" role="dialog" aria-modal="true"><div class="sheet-in"><div class="grab"></div>' + html + '</div></div>';
    document.body.appendChild(sheetEl);
    var b = sheetEl.querySelector('[data-act="sheet-close"].icon-btn');
    if (b) b.focus({ preventScroll: true });
  }
  function closeSheet() { if (sheetEl) { sheetEl.remove(); sheetEl = null; } }
  function sheetHead(t) { return '<div class="sheet-h"><h3>' + t + '</h3><button type="button" class="icon-btn" data-act="sheet-close" aria-label="Cerrar">' + ic('x') + '</button></div>'; }

  function termSheet(id) {
    var t = IDX.terms[id];
    if (!t) return;
    openSheet(sheetHead(esc(t.w)) + '<p class="term-a" style="margin-top:-4px">' + esc(t.a) + ', pág. ' + t.p + '</p><p class="term-d" style="font-size:17px;color:var(--ink)">' + esc(t.d) + '</p>');
  }
  function cardSheet(q) {
    var b = q.block, ids = cardIds(q);
    openSheet('<div class="uc-' + b.unit.id + '">' + sheetHead(esc(b.title)) + '<p class="term-a" style="margin:-4px 0 12px">' + esc(who(b)) + ', resumen pág. ' + b.p + '</p>' +
      ids.map(function (id) { return '<article class="read" style="margin-bottom:12px">' + renderEls(IDX.card[id].els) + '</article>'; }).join('') + '</div>');
  }
  function authorSheet(a) {
    var s = figuState(a), m = authorMast(a), anyRead = a.blocks.some(function (b) { return S.bd[b.id]; });
    var h = '<div class="uc-' + a.unit.id + '">' + sheetHead(esc(a.name)) + '<div class="center">' + figuHtml(a, true, false) + '</div>';
    if (s === 'locked') h += '<p class="lead center" style="margin-top:14px">La conseguís al completar a ' + esc(a.short) + ' en la familiarización.</p>';
    else {
      h += '<p class="center" style="margin:14px 0 4px;color:var(--ink-2)">Dominio: <b>' + pct(m) + '%</b></p>';
      h += '<h4 class="sec-h" style="margin-top:14px">Ideas clave</h4><ul class="ideas">' + a.figu.ideas.map(function (x) { return '<li>' + esc(x) + '</li>'; }).join('') + '</ul>';
      h += '<p class="quote">' + esc(a.figu.frase) + '</p><p class="ojo"><b>No lo confundas.</b> ' + esc(a.figu.ojo) + '</p>';
    }
    h += '<h4 class="sec-h">Bloques</h4><div class="blocks-list">' + a.blocks.map(function (b) {
      return '<div class="bl-it">' + (b.star ? '<span style="flex:none;color:var(--gold)">★</span>' : '') + '<span>' + esc(b.title) + '</span><b>' + (S.bd[b.id] ? pct(wavg(b.qs)) + '%' : 'Sin leer') + '</b></div>';
    }).join('') + '</div>';
    if (anyRead) h += '<div class="btn-row" style="margin-top:14px"><button type="button" class="btn btn-sec" data-act="mode" data-mode="read" data-a="' + a.id + '">' + ic('open', 'sm') + 'Releer</button>' +
      '<button type="button" class="btn btn-pri" data-act="mode" data-mode="aut" data-a="' + a.id + '">' + ic('repeat', 'sm') + 'Repasar</button></div>';
    openSheet(h + '</div>');
  }
  var resetArm = false;
  function settingsSheet() {
    var segBtn = function (act, val, cur, label) { return '<button type="button" class="' + (val === cur ? 'sel' : '') + '" data-act="' + act + '" data-v="' + val + '">' + label + '</button>'; };
    var h = sheetHead('Ajustes') +
      '<div class="set-row"><div class="set-l">Tamaño de letra</div><div class="segc wide">' + segBtn('set-size', 's', S.set.size, 'Chica') + segBtn('set-size', 'm', S.set.size, 'Normal') + segBtn('set-size', 'l', S.set.size, 'Grande') + '</div></div>' +
      '<div class="set-row"><div class="set-l">Tema</div><div class="segc wide">' + segBtn('set-theme', 'auto', S.set.theme, 'Automático') + segBtn('set-theme', 'light', S.set.theme, 'Claro') + segBtn('set-theme', 'dark', S.set.theme, 'Oscuro') + '</div></div>' +
      '<div class="set-row"><div class="set-l">Copia de seguridad</div><p class="set-d">Tu progreso vive en este dispositivo. Guardá una copia para no perderlo o para pasarlo a otro.</p>' +
      '<div class="btn-row"><button type="button" class="btn btn-sec" data-act="bk-copy">' + ic('copy', 'sm') + 'Copiar código</button><button type="button" class="btn btn-sec" data-act="bk-down">' + ic('down', 'sm') + 'Descargar</button></div>' +
      '<div class="btn-row" style="margin-top:8px"><button type="button" class="btn btn-sec" data-act="bk-paste">Pegar código</button><button type="button" class="btn btn-sec" data-act="bk-file">' + ic('up', 'sm') + 'Cargar archivo</button></div>' +
      '<div id="bk-area"></div><input type="file" id="bk-input" accept=".json,application/json,text/plain" hidden></div>' +
      '<div class="set-row"><div class="set-l">Empezar de cero</div><p class="set-d">Borra todo tu progreso de este dispositivo.</p><button type="button" class="btn btn-danger btn-block" data-act="reset">Borrar mi progreso</button></div>' +
      '<p class="prep-note">Versión ' + esc(OVO.version) + '. Contenido: resumen para el examen de OVO.</p>';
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

  /* ───────────────────────── desafío relámpago ───────────────────────── */
  var LT = null;
  function ltAuthors() { return IDX.authors.filter(function (a) { return S.ad[a.id] && a.flash && a.flash.length; }); }
  function ltOpen() {
    var as = ltAuthors();
    if (as.length < 2) { toast('Se habilita con dos autores terminados.'); return; }
    LT = { as: as, score: 0, end: now() + 60000, cur: null, lock: false, miss: [], recent: [], done: false, timer: null };
    ltNext();
    LT.timer = setInterval(ltTick, 250);
  }
  function ltNext() {
    var pool = [];
    LT.as.forEach(function (a) { a.flash.forEach(function (f) { pool.push({ a: a, t: f }); }); });
    var cand = pool.filter(function (x) { return LT.recent.indexOf(x.t) < 0; });
    var pick = (cand.length ? cand : pool)[Math.floor(Math.random() * (cand.length || pool.length))];
    LT.recent.push(pick.t); if (LT.recent.length > 8) LT.recent.shift();
    var others = shuffle(LT.as.filter(function (a) { return a !== pick.a; })).slice(0, 3);
    LT.cur = { a: pick.a, t: pick.t, opts: shuffle(others.concat([pick.a])), chosen: null };
    LT.lock = false;
    ltRender();
  }
  function ltTick() {
    if (!LT) return;
    if (now() >= LT.end) { clearInterval(LT.timer); LT.done = true; if (LT.score > S.lt.best) S.lt.best = LT.score; S.lt.plays++; save(); ltRender(); return; }
    var bar = $('.lt-bar i', layer);
    if (bar) bar.style.width = Math.max(0, (LT.end - now()) / 600) + '%';
  }
  function ltRender() {
    var h;
    if (LT.done) {
      h = '<div class="milestone center"><div class="big-ic gold">' + ic('bolt') + '</div><div class="score">' + LT.score + '</div><h2>' + (LT.score >= S.lt.best && LT.score > 0 ? 'Récord' : 'Tiempo') + '</h2>' +
        '<p>Tu récord: ' + S.lt.best + '.</p>' +
        (LT.miss.length ? '<div class="lt-miss"><h4 class="sec-h">Para repasar</h4><ul>' + LT.miss.slice(0, 6).map(function (m) { return '<li>' + esc(m.t) + ' <span>Es de ' + esc(m.a) + '.</span></li>'; }).join('') + '</ul></div>' : '') + '</div>';
      layer.innerHTML = runShell('Desafío relámpago', '', h, '<div class="btn-row"><button type="button" class="btn btn-sec" data-act="lt-exit">Salir</button><button type="button" class="btn btn-pri" data-act="lt-again">Otra vez</button></div>');
      return;
    }
    var c = LT.cur;
    h = '<div class="lt-top"><div class="lt-bar"><i style="width:' + Math.max(0, (LT.end - now()) / 600) + '%"></i></div><div class="lt-score" aria-label="Puntaje">' + LT.score + '</div></div>' +
      '<div class="lt-card ' + (c.chosen ? (c.chosen === c.a ? 'ok' : 'no') : '') + '">' + esc(c.t) + '</div><p class="lt-q">¿Quién lo dijo?</p><div class="lt-opts">' +
      c.opts.map(function (a) {
        var cls = 'lt-opt uc-' + a.unit.id;
        if (c.chosen) { if (a === c.a) cls += ' good'; else if (a === c.chosen) cls += ' bad'; }
        return '<button type="button" class="' + cls + '" data-act="lt-pick" data-a="' + a.id + '"><span class="mono">' + esc(a.ini) + '</span><b>' + esc(a.short) + '</b></button>';
      }).join('') + '</div>';
    layer.innerHTML = runShell('Desafío relámpago', '60 segundos', h, '<button type="button" class="btn btn-sec btn-block" data-act="lt-exit">Terminar</button>');
    document.body.classList.add('run-open');
  }
  function runShell(tb, ts, body, actions) {
    return '<div class="run" role="dialog" aria-modal="true" aria-label="' + esc(tb) + '"><div class="run-top"><div class="run-top-in"><button type="button" class="icon-btn plain" data-act="lt-exit" aria-label="Salir">' + ic('x') + '</button>' +
      '<div class="run-ttl"><b>' + esc(tb) + '</b><span>' + esc(ts) + '</span></div><span></span></div></div><div class="run-body"><div class="run-in">' + body + '</div></div>' +
      '<div class="run-actions"><div class="run-actions-in">' + actions + '</div></div></div>';
  }
  function ltPick(id) {
    if (!LT || LT.lock || LT.done) return;
    var a = IDX.author[id], c = LT.cur;
    LT.lock = true; c.chosen = a;
    if (a === c.a) LT.score++; else LT.miss.push({ t: c.t, a: c.a.short });
    ltRender();
    setTimeout(function () { if (LT && !LT.done) ltNext(); }, a === c.a ? 350 : 900);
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
      if (S.set.theme === 'auto') { m.content = m.media.indexOf('dark') >= 0 ? '#10141D' : '#F4F5F8'; } else m.content = bg || m.content;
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
      case 'author': authorSheet(IDX.author[d.a]); break;
      case 'boss': {
        var u = IDX.unit[d.u];
        if (!u.authors.every(function (a) { return S.ad[a.id]; })) { toast('El jefe aparece al terminar todos los autores de la unidad.'); break; }
        startMode('boss', { u: u.id }); break;
      }
      case 'figu': authorSheet(IDX.author[d.a]); break;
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
        next(); break;
      }
      case 'pre': {
        var a = IDX.author[it.a];
        c.pre = +d.i; S.pre[a.id] = c.pre; save(); renderRun(true); break;
      }
      case 'pick':
        if (!q || c.done) break;
        if (q.ty === 'mc') c.sel = +d.i; else c.msel[d.i] = !c.msel[d.i];
        renderRun(true); break;
      case 'seg': if (!q || c.done) break; c.sel = +d.i; renderRun(true); break;
      case 'ord-add': if (c.done) break; c.seq.push(+d.i); renderRun(true); break;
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
        renderRun(true); break;
      }
      case 'cz-b': if (c.done) break; c.czA = +d.i; renderRun(true); break;
      case 'cz-o': {
        if (c.done) break;
        c.cz[c.czA] = +d.j;
        var nb = -1;
        for (var k = 1; k <= c.cz.length; k++) { var t = (c.czA + k) % c.cz.length; if (c.cz[t] < 0) { nb = t; break; } }
        if (nb >= 0) c.czA = nb;
        renderRun(true); break;
      }
      case 'cls': if (c.done) break; c.cl[+d.i] = +d.c; renderRun(true); break;
      case 'conf': confirmAnswer(d.v === 'sure'); break;
      case 'see-card': if (q) cardSheet(q); break;
      case 'set-size': S.set.size = d.v; save(); applySettings(); settingsSheet(); break;
      case 'set-theme': S.set.theme = d.v; save(); applySettings(); settingsSheet(); break;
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
      case 'lt-pick': ltPick(d.a); break;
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
