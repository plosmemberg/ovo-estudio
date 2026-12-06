/* OVO · Estudio — app de estudio sin conexión, gótica y en pixel art.
   Cada mundo es una red conceptual: idea central → zonas → conceptos. Medallas por concepto,
   cartas por autor, reliquias por jefe. Contenido en content/*.js; el progreso queda en este dispositivo. */
(function () {
  'use strict';

  var OVO = window.OVO, PIX = window.PIX, ART = window.ART;
  var KEY = 'ovo-estudio-v1';
  var DAY = 86400000;
  var SES_GAP = 30 * 60 * 1000;
  var app = document.getElementById('app');
  var layer = document.getElementById('layer');
  var MEDAL_N = ['Sin medalla', 'Bronce', 'Plata', 'Oro'];
  var MEDAL_C = ['none', 'bronze', 'silver', 'gold'];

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
  function now() { return Date.now(); }
  function days(t) { return t ? (now() - t) / DAY : 999; }
  function $(s, el) { return (el || document).querySelector(s); }
  function norm(s) { return String(s).toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, ''); }
  function nf(x) { return String(Math.round(x * 10) / 10).replace('.', ','); }
  function pic(n, c) { return PIX.icon(n, c); }
  function gt(s) { return esc(s); }
  /* En la letra gótica la O parece una D y la I una J: esas mayúsculas, los números romanos
     y las siglas se componen con la romana (EB Garamond), como iniciales. */
  var GOTH_SEL = '.goth, .sheet-h h3, .tc-name:not(.small):not(.hid), .bname, .wmb-t b, .zli b, .lt-opt b';
  var GOTH_RE = /\b(OVO|OV|IV|V?I{1,3}|V)\b|\b([OI])(?=[a-záéíóúñ])/g;
  function goth(root) {
    if (!root) return;
    root.querySelectorAll(GOTH_SEL).forEach(function (el) {
      var w = document.createTreeWalker(el, NodeFilter.SHOW_TEXT), nodes = [], n;
      while ((n = w.nextNode())) if (!(n.parentNode.classList && n.parentNode.classList.contains('acr'))) nodes.push(n);
      nodes.forEach(function (t) {
        var txt = t.nodeValue;
        GOTH_RE.lastIndex = 0;
        if (!GOTH_RE.test(txt)) return;
        var span = document.createElement('span');
        span.innerHTML = esc(txt).replace(GOTH_RE, function (m) { return '<span class="acr">' + m + '</span>'; });
        var frag = document.createDocumentFragment();
        while (span.firstChild) frag.appendChild(span.firstChild);
        t.parentNode.replaceChild(frag, t);
      });
    });
  }
  function dayKey(t) { var d = new Date(t || now()); return d.getFullYear() + '-' + (d.getMonth() + 1) + '-' + d.getDate(); }
  function plural(n, a, b) { return n + ' ' + (n === 1 ? a : b); }
  // «El Oráculo…» en medio de una frase: «el Oráculo…», «al Oráculo…»
  function elName(n) { return n.replace(/^El /, 'el ').replace(/^La /, 'la '); }
  function aName(n) { return /^El /.test(n) ? 'al ' + n.slice(3) : 'a ' + elName(n); }

  /* ───────────────────────── progreso guardado ───────────────────────── */
  function fresh() {
    return {
      v: 1, created: now(), ses: { n: 0, last: 0 }, pos: null,
      seen: {}, bd: {}, ud: {}, zc: {}, boss: {}, rel: {}, med: {}, cr: {}, cg: {}, q: {}, pre: {}, warm: -1,
      lt: { best: 0, plays: 0 }, set: { size: 'm', snd: false }, tips: {}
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
    Object.keys(f.set).forEach(function (k) { if (s.set[k] == null) s.set[k] = f.set[k]; });
    // progreso de versiones anteriores: días de acierto y reliquias de jefes ya vencidos
    Object.keys(s.q).forEach(function (id) {
      var e = s.q[id];
      if (!e || e.okd) return;
      var n = e.ok ? e.ok.length : 0;
      e.okd = (e.res === 'ok' || e.res === 'doubt') ? (n >= 2 ? ['antes', dayKey(e.last)] : [dayKey(e.last)]) : [];
    });
    Object.keys(s.boss).forEach(function (u) { if (s.boss[u] && s.boss[u].beaten && !s.rel[u]) s.rel[u] = s.boss[u].at || now(); });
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
    IDX = { units: [], unit: {}, author: {}, authors: [], block: {}, card: {}, q: {}, qs: [], terms: {}, seq: [], seqAt: {},
      zones: [], zone: {}, concepts: [], concept: {}, cards: [], cardById: {} };
    OVO.units.forEach(function (meta) {
      var d = OVO.data[meta.id];
      var mp = OVO.map && OVO.map[meta.id];
      var u = { id: meta.id, num: meta.num, meta: meta, intro: !!meta.intro, ok: !!d, authors: [], blocks: [], qs: [], boss: null, zones: [],
        roman: mp ? mp.roman : '', idea: mp ? mp.idea : meta.short };
      IDX.units.push(u); IDX.unit[u.id] = u;
      if (!d) return;
      var terms = d.terms || {};
      for (var k in terms) IDX.terms[k] = terms[k];
      var addBlock = function (b, a) {
        var bl = { id: b.id, title: b.title, star: !!b.star, p: b.p, unit: u, author: a, cards: [], qs: [], concept: null };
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
        a.blocks = []; a.unit = u;
        u.authors.push(a); IDX.author[a.id] = a; IDX.authors.push(a);
        a0.blocks.forEach(function (b) { addBlock(b, a); });
      });
      if (mp) {
        mp.zones.forEach(function (z0, zi) {
          var z = { id: z0.id, name: z0.name, emb: z0.emb, color: z0.color, idea: z0.idea, unit: u, i: zi, concepts: [] };
          z0.concepts.forEach(function (c0) {
            var c = { id: c0.id, name: c0.name, short: c0.short, zone: z, unit: u, blocks: [], qs: [], cards: [] };
            c0.blocks.forEach(function (bid) { var b = IDX.block[bid]; if (!b) return; b.concept = c; c.blocks.push(b); c.qs = c.qs.concat(b.qs); });
            z.concepts.push(c); IDX.concepts.push(c); IDX.concept[c.id] = c;
          });
          u.zones.push(z); IDX.zones.push(z); IDX.zone[z.id] = z;
        });
      }
      if (d.boss) {
        u.boss = {
          id: u.id, name: d.boss.name, taunt: d.boss.taunt, defeat: d.boss.defeat, box: d.boss.box, art: OVO.bossArt[u.id],
          qs: d.boss.qs.map(function (q0) {
            var q = Object.assign({}, q0, { boss: true, unit: u, block: null, author: null, star: q0.star !== false });
            IDX.q[q.id] = q; u.qs.push(q);
            return q;
          })
        };
      }
    });
    (OVO.cards || []).forEach(function (c0) {
      var cd = { id: c0.id, name: c0.name, art: c0.art, concepts: [], author: IDX.author[c0.id] || null };
      cd.short = cd.author && cd.author.short ? cd.author.short : c0.name.split(' ').pop();
      c0.concepts.forEach(function (cid) { var c = IDX.concept[cid]; if (c) { cd.concepts.push(c); c.cards.push(cd); } });
      IDX.cards.push(cd); IDX.cardById[cd.id] = cd;
    });
    IDX.final = { id: 'final', name: OVO.finalBoss.name, taunt: OVO.finalBoss.taunt, defeat: OVO.finalBoss.defeat, art: OVO.bossArt.final, qs: [], box: null };
    // secuencia lineal de la primera pasada: mundo → zonas → conceptos → jefe
    var push = function (key, stp) { stp.key = key; IDX.seqAt[key] = IDX.seq.length; IDX.seq.push(stp); };
    var addB = function (b) { b.cards.forEach(function (c) { push('C:' + c.id, { t: 'C', c: c }); }); push('K:' + b.id, { t: 'K', b: b }); };
    var firstSeen = {};
    IDX.units.forEach(function (u) {
      if (!u.ok) return;
      push('U:' + u.id, { t: 'U', u: u });
      if (!u.zones.length) { u.blocks.forEach(addB); push('E:' + u.id, { t: 'E', u: u }); return; }
      u.zones.forEach(function (z) {
        z.pre = [];
        z.concepts.forEach(function (c) { c.blocks.forEach(function (b) { if (b.author && !firstSeen[b.author.id]) { firstSeen[b.author.id] = 1; z.pre.push(b.author); } }); });
        push('ZI:' + z.id, { t: 'ZI', z: z });
        z.concepts.forEach(function (c) { c.blocks.forEach(addB); });
        push('ZC:' + z.id, { t: 'ZC', z: z });
      });
      if (u.boss) push('B:' + u.id, { t: 'B', u: u });
      push('E:' + u.id, { t: 'E', u: u });
    });
    push('F:final', { t: 'F' });
  }

  /* ───────────────────────── medallas ───────────────────────── */
  function st(q) { return S.q[q.id]; }
  function isRight(q) { var s = st(q); return !!s && (s.res === 'ok' || s.res === 'doubt'); }
  function dayCount(q) { var s = st(q); return s && s.okd ? s.okd.length : 0; }
  function rightToday(q) { var s = st(q); return !!s && !!s.okd && s.okd.indexOf(dayKey()) >= 0; }
  function cExplored(c) { return c.blocks.length > 0 && c.blocks.every(function (b) { return S.bd[b.id]; }); }
  function cStarted(c) { return c.blocks.some(function (b) { return S.bd[b.id] || b.cards.some(function (cd) { return S.seen[cd.id]; }); }); }
  function liveMedal(c) {
    if (!cExplored(c)) return 0;
    if (!c.qs.every(isRight)) return 1;
    if (!c.qs.every(function (q) { return dayCount(q) >= 2; })) return 2;
    return 3;
  }
  function medal(c) { return Math.max(S.med[c.id] || 0, liveMedal(c)); }
  function toSilver(c) { return c.qs.filter(function (q) { return !isRight(q); }).length; }
  function toGold(c) { return c.qs.filter(function (q) { return dayCount(q) < 2; }); }
  function zoneMedal(z) { return z.concepts.reduce(function (m, c) { return Math.min(m, medal(c)); }, 3); }
  function zoneCounts(z) {
    var n = [0, 0, 0, 0];
    z.concepts.forEach(function (c) { var m = medal(c); for (var k = 1; k <= m; k++) n[k]++; });
    return n;
  }
  function unitCounts(u) {
    var n = [0, 0, 0, 0], t = 0;
    u.zones.forEach(function (z) { var k = zoneCounts(z); n[1] += k[1]; n[2] += k[2]; n[3] += k[3]; t += z.concepts.length; });
    n[0] = t;
    return n;
  }
  function allCounts() {
    var n = [0, 0, 0, 0];
    IDX.units.forEach(function (u) { if (!u.zones.length) return; var k = unitCounts(u); for (var i = 0; i < 4; i++) n[i] += k[i]; });
    return n;
  }
  function zoneExplored(z) { return z.concepts.every(cExplored); }
  function unitExplored(u) { return u.zones.length && u.zones.every(zoneExplored); }
  function cardState(cd) {
    var ms = cd.concepts.map(medal);
    return { ms: ms, n: ms.filter(function (m) { return m >= 2; }).length, revealed: ms.every(function (m) { return m >= 2; }), gold: ms.every(function (m) { return m >= 3; }) };
  }
  function relicsOwned() { return ['u1', 'u2', 'u3', 'u4'].filter(function (u) { return S.rel[u]; }).length; }
  // Revisa si un concepto subió de medalla y si eso revela una carta. Devuelve los avisos.
  function checkMedal(c) {
    var ev = [];
    if (!c) return ev;
    var before = S.med[c.id] || 0, m = liveMedal(c);
    if (m > before) {
      S.med[c.id] = m;
      ev.push({ medal: m, c: c });
      c.cards.forEach(function (cd) {
        var cs = cardState(cd);
        if (cs.revealed && !S.cr[cd.id]) { S.cr[cd.id] = now(); ev.push({ card: cd }); }
        if (cs.gold && !S.cg[cd.id]) { S.cg[cd.id] = now(); ev.push({ card: cd, gold: true }); }
      });
    }
    return ev;
  }
  function evHtml(evs) {
    return (evs || []).map(function (e) {
      if (e.card) return '<div class="ev ev-card">' + pic('cards') + '<span>' + (e.gold ? 'La carta de <b>' + esc(e.card.name) + '</b> se doró.' : 'Se reveló la carta de <b>' + esc(e.card.name) + '</b>. Está en la Colección.') + '</span></div>';
      return '<div class="ev ev-m' + e.medal + '">' + ART.gem(e.c.zone.color, e.medal, '', 2) + '<span><b>' + MEDAL_N[e.medal] + '</b> en «' + esc(e.c.name) + '»</span></div>';
    }).join('');
  }

  /* ───────────────────────── respuestas y repaso ───────────────────────── */
  function record(q, res) {
    var s = S.q[q.id] || (S.q[q.id] = { n: 0, ok: [], okd: [], last: 0, ls: 0, res: null });
    if (!s.okd) s.okd = [];
    s.n++; s.last = now(); s.ls = S.ses.n; s.res = res;
    if (res === 'ok' || res === 'doubt') {
      var dk = dayKey();
      if (s.okd.indexOf(dk) < 0) s.okd.push(dk);
      if (s.okd.length > 6) s.okd = s.okd.slice(-6);
    }
    if (res === 'ok') {
      if (s.ok.indexOf(S.ses.n) < 0) s.ok.push(S.ses.n);
      if (s.ok.length > 3) s.ok = s.ok.slice(-3);
      if (s.trap) s.fixed = 1;
    } else if (res === 'wrong' || res === 'trap') {
      s.ok = [];
      if (res === 'trap') { s.trap = 1; s.fixed = 0; }
    }
  }
  function isRead(q) { return q.block && !!S.bd[q.block.id]; }
  function prio(q) {
    var s = st(q);
    if (!s || !s.n) return 2.2 + (q.star ? 0.4 : 0);
    var p = 0;
    if (s.res === 'trap') p += 4; else if (s.res === 'wrong') p += 3; else if (s.res === 'almost') p += 2.5; else if (s.res === 'doubt') p += 1.5;
    if (dayCount(q) < 2 && !rightToday(q)) p += 1.2;
    p += Math.min(days(s.last), 10) * 0.25;
    if (q.star) p += 0.4;
    if (s.trap && !s.fixed) p += 1;
    return p + Math.random() * 0.3;
  }
  function byPrio(a, b) { return prio(b) - prio(a); }
  // Lo que mueve medallas: errores, dudas y lo que espera su segundo día de acierto.
  function dueAnswered() {
    return IDX.qs.filter(function (q) {
      var s = st(q);
      if (!s || !s.n || !isRead(q) || s.ls === S.ses.n) return false;
      if (!isRight(q)) return true;
      return dayCount(q) < 2 && !rightToday(q);
    });
  }
  function interleave(qs) {
    var a = shuffle(qs);
    for (var i = 1; i < a.length; i++) {
      var ca = a[i].block && a[i].block.concept, cb = a[i - 1].block && a[i - 1].block.concept;
      if (ca && cb && ca === cb) {
        for (var j = i + 1; j < a.length; j++) {
          if (!a[j].block || a[j].block.concept !== cb) { var t = a[i]; a[i] = a[j]; a[j] = t; break; }
        }
      }
    }
    return a;
  }
  function bossQs() { var r = []; IDX.units.forEach(function (u) { if (u.boss) r = r.concat(u.boss.qs); }); return r; }
  function trapsOpen() { return IDX.qs.concat(bossQs()).filter(function (q) { var s = st(q); return s && s.trap && !s.fixed; }); }
  // Preguntas para subir de medalla en un conjunto de conceptos: primero las que faltan para plata, después las del oro.
  function medalQs(cs, cap) {
    var silver = [], gold = [], rest = [];
    cs.forEach(function (c) {
      if (!cExplored(c)) return;
      c.qs.forEach(function (q) {
        if (!isRight(q)) silver.push(q);
        else if (dayCount(q) < 2 && !rightToday(q)) gold.push(q);
        else rest.push(q);
      });
    });
    var pick = interleave(silver).concat(interleave(gold));
    if (pick.length < cap) pick = pick.concat(shuffle(rest).sort(byPrio).slice(0, cap - pick.length));
    return pick.slice(0, cap);
  }

  /* ───────────────────────── sonidos (opcionales) ───────────────────────── */
  var AC = null;
  function sfx(type) {
    if (!S.set.snd) return;
    var seq = {
      ok: [[660, 0.06], [880, 0.1]], bad: [[220, 0.12], [150, 0.16]], hit: [[200, 0.05], [130, 0.08]],
      crit: [[523, 0.05], [784, 0.05], [1046, 0.1]], win: [[523, 0.09], [659, 0.09], [784, 0.09], [1046, 0.25]],
      lose: [[392, 0.12], [311, 0.12], [233, 0.3]], medal: [[784, 0.07], [988, 0.07], [1175, 0.14]], pick: [[880, 0.03]]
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
  var INTRO = { U: 1, ZI: 1 };

  function stepDone(s) {
    switch (s.t) {
      case 'C': return !!S.seen[s.c.id];
      case 'K': return !!S.bd[s.b.id];
      case 'ZC': return !!S.zc[s.z.id];
      case 'B': return !!S.boss[s.u.id];
      case 'E': return !!S.ud[s.u.id];
      case 'F': return !!S.boss.final;
    }
    return false;
  }
  function skipDone(i, allowed) {
    var ok = function (k) { return !allowed || allowed.indexOf(k) >= 0; };
    while (i < IDX.seq.length && ok(i)) {
      var s = IDX.seq[i];
      if (INTRO[s.t]) {
        var j = i;
        while (j < IDX.seq.length && INTRO[IDX.seq[j].t] && ok(j)) j++;
        if (j < IDX.seq.length && ok(j) && stepDone(IDX.seq[j])) { i = j; continue; }
        return i;
      }
      if (!stepDone(s)) return i;
      i++;
    }
    return allowed ? -1 : i;
  }
  function seqIndex() {
    if (S.pos && S.pos !== 'END' && IDX.seqAt[S.pos] != null) return skipDone(IDX.seqAt[S.pos]);
    for (var i = 0; i < IDX.seq.length; i++) {
      var s = IDX.seq[i];
      if (INTRO[s.t]) continue;
      if (!stepDone(s)) {
        var j = i;
        while (j > 0 && INTRO[IDX.seq[j - 1].t]) j--;
        return j;
      }
    }
    return IDX.seq.length;
  }
  function zoneSteps(z) {
    var a = IDX.seqAt['ZI:' + z.id], b = IDX.seqAt['ZC:' + z.id];
    return range(b - a + 1).map(function (k) { return a + k; });
  }
  function takeRetries() {
    var r = R.retry.map(function (id) { return { t: 'q', q: id, ctx: 'retry' }; });
    R.retry = [];
    return r;
  }
  function ideaQs(z) {
    var r = [];
    z.concepts.forEach(function (c) { c.qs.forEach(function (q) { if (q.k === 'idea') r.push(q); }); });
    return r;
  }
  function bossOf(uid) { return uid === 'final' ? IDX.final : IDX.unit[uid].boss; }
  function finalPick() {
    var per = OVO.finalBoss.perUnit || 3, r = [];
    IDX.units.forEach(function (u) {
      if (!u.boss) return;
      r = r.concat(shuffle(u.boss.qs).slice(0, per));
      var idea = shuffle(u.qs.filter(function (q) { return q.k === 'idea'; }))[0];
      if (idea) r.push(idea);
    });
    return shuffle(r);
  }
  function bossItems(uid) {
    var b = bossOf(uid), qs = uid === 'final' ? finalPick() : shuffle(b.qs), n = qs.length;
    R.boss = { u: uid, hp: 100, max: 100, hearts: 3, n: 0, total: n, full: Math.ceil(100 / Math.ceil(n * 0.7)), fx: null };
    return [{ t: 'bossIntro', u: uid }]
      .concat(qs.map(function (q) { return { t: 'q', q: q.id, ctx: 'boss', bu: uid }; }))
      .concat([{ t: 'bossEnd', u: uid }]);
  }
  function expand(s) {
    switch (s.t) {
      case 'U': return [{ t: 'unit', u: s.u.id }];
      case 'ZI': {
        var it = [{ t: 'zoneIntro', z: s.z.id }];
        s.z.pre.forEach(function (a) { if (a.pre && S.pre[a.id] == null) it.push({ t: 'pre', a: a.id }); });
        return it;
      }
      case 'C': return [{ t: 'card', c: s.c.id, fam: true }];
      case 'K': {
        var items = s.b.qs.filter(function (q) { return q.tr === 1; }).slice(0, 3).map(function (q) { return { t: 'q', q: q.id, ctx: 'check' }; });
        items = items.concat(takeRetries());
        return items.length ? items : [{ t: 'noop' }];
      }
      case 'ZC':
        return ideaQs(s.z).map(function (q) { return { t: 'q', q: q.id, ctx: 'closure' }; })
          .concat(takeRetries()).concat([{ t: 'zoneEnd', z: s.z.id }]);
      case 'B': return bossItems(s.u.id);
      case 'E': return [{ t: 'unitEnd', u: s.u.id }];
      case 'F': return relicsOwned() >= 4 ? bossItems('final') : [{ t: 'end' }];
    }
    return [{ t: 'noop' }];
  }
  function famFill() {
    var i;
    if (R.mode === 'zonefam') {
      i = skipDone(R.steps[0], R.steps);
      if (i < 0) { if (!R.queue.length) R.queue.push({ t: 'zoneDone', z: R.o.z }); return; }
    } else {
      i = seqIndex();
      if (i >= IDX.seq.length) { R.queue.push({ t: 'end' }); return; }
      S.pos = IDX.seq[i].key;
    }
    var s = IDX.seq[i];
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
    if (s.t === 'K') {
      S.bd[s.b.id] = now();
      var ev = checkMedal(s.b.concept);
      if (ev.length && R) { R.ev = R.ev.concat(ev); sfx('medal'); }
    }
    if (s.t === 'ZC') S.zc[s.z.id] = now();
    if (s.t === 'E') S.ud[s.u.id] = now();
    if (!R || R.mode === 'fam') { var nx = IDX.seq[i + 1]; S.pos = nx ? nx.key : 'END'; }
    save();
  }
  function qItems(qs, ctx) { return qs.map(function (q) { return { t: 'q', q: q.id, ctx: ctx }; }); }

  function buildMode(mode, o) {
    var read = IDX.qs.filter(isRead);
    switch (mode) {
      case 'rev': {
        var due = dueAnswered().sort(byPrio).slice(0, 15);
        if (due.length < 12) {
          var news = shuffle(read.filter(function (q) { var s = st(q); return !s || !s.n; }));
          due = due.concat(news.slice(0, 12 - due.length));
        }
        if (!due.length) due = shuffle(read).sort(byPrio).slice(0, 12);
        return qItems(interleave(due), 'rev');
      }
      case 'zone': return qItems(medalQs(IDX.zone[o.z].concepts, 12), 'zone');
      case 'concept': return qItems(medalQs([IDX.concept[o.c]], 10), 'zone');
      case 'card': return qItems(medalQs(IDX.cardById[o.card].concepts, 12), 'zone');
      case 'trap': return qItems(interleave(trapsOpen()), 'trap');
      case 'sim': {
        var bq = [];
        IDX.units.forEach(function (u) { if (u.boss && u.zones.some(function (z) { return z.concepts.some(cExplored); })) bq = bq.concat(u.boss.qs); });
        var defs = read.filter(function (q) { return q.def || q.k === 'idea'; });
        return qItems(shuffle(bq.concat(defs)).slice(0, 14), 'sim');
      }
      case 'read': {
        var items = [], cs = o.c ? [IDX.concept[o.c]] : IDX.zone[o.z].concepts;
        cs.forEach(function (c) { c.blocks.forEach(function (b) { if (S.bd[b.id]) b.cards.forEach(function (cd) { items.push({ t: 'card', c: cd.id, rd: true }); }); }); });
        return items;
      }
      case 'boss': return bossItems(o.u);
    }
    return [];
  }

  function newRun(mode, o) {
    return { mode: mode, o: o || {}, queue: [], i: 0, retry: [], again: {}, shown: {}, log: [], ev: [], gained: [], boss: null, cur: null, anim: true };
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
  function startZone(zid) {
    touchSession();
    R = newRun('zonefam', { z: zid });
    R.steps = zoneSteps(IDX.zone[zid]);
    famFill();
    save();
    renderRun();
  }
  function startMode(mode, o) {
    touchSession();
    R = newRun(mode, o);
    var items = buildMode(mode, o || {});
    if (!items.length) { R = null; toast(mode === 'trap' ? 'No tenés trampas abiertas.' : 'Todavía no hay preguntas para esto: primero explorá.'); return; }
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
    if ((R.mode === 'fam' || R.mode === 'zonefam') && R.i >= R.queue.length) famFill();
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
        return '<div class="kase"><div class="kase-name">' + esc(el.kase.name) + '<span>' + esc(el.kase.meta) + '</span></div><p>' + fmt(el.kase.text) + '</p></div>';
      }
      return '';
    }).join('');
  }
  function cardIds(q) {
    if (!q.block) return [];
    var cs = Array.isArray(q.c) ? q.c : [q.c];
    return cs.map(function (i) { return q.block.cards[i] && q.block.cards[i].id; }).filter(Boolean);
  }
  function where(b) { return b.concept ? b.concept.zone.name : b.unit.meta.short; }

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
    var h = '<div class="fb ' + T[2] + '" role="status"><div class="fb-t">' + pic(T[1]) + '<span>' + esc(T[0]) + '</span></div>';
    if (it && it.ctx === 'boss' && R.boss && c.fx) {
      var f = c.fx, bname0 = bossOf(R.boss.u).name, bn = esc(bname0);
      if (f.dmg) h += '<p class="battle-line">' + (f.crit ? 'Golpe crítico: ' : f.dmg < R.boss.full / 2 ? 'Apenas lo rozaste: ' : 'Golpe: ') + 'le sacaste ' + f.dmg + ' de vida ' + esc(aName(bname0)) + '.</p>';
      if (f.lost) h += '<p class="battle-line bad">' + bn + ' te hiere: perdiste ' + plural(f.lost, 'corazón', 'corazones') + '.</p>';
    }
    if (q.ty === 'multi' && c.res !== 'ok' && c.res !== 'doubt') {
      var whys = [];
      opts(q).forEach(function (o, i) { if (!o.ok && c.msel[i] && o.why) whys.push('<b>' + esc(o.t) + ':</b> ' + esc(o.why)); });
      if (whys.length) h += '<p>' + whys.join('<br>') + '</p>';
    }
    if (q.ty === 'order' && c.res !== 'ok' && c.res !== 'doubt') {
      h += '<p><b>Orden correcto:</b> ' + q.items.map(function (t, i) { return (i + 1) + '. ' + esc(t); }).join('; ') + '.</p>';
    }
    if (c.res === 'almost') h += '<p>Mirá lo marcado: todavía no cuenta como acierto.</p>';
    if (c.res === 'trap') h += '<p>Quedó en tus trampas. Un error cometido seguro, una vez corregido, se recuerda mejor.</p>';
    if (q.x) h += '<p class="x">' + esc(q.x) + '</p>';
    h += evHtml(c.ev);
    return h + '</div>';
  }

  /* ───────────────────────── jefes: escenario y batalla ───────────────────────── */
  function hearts(n) {
    var h = '';
    for (var i = 0; i < 3; i++) h += ART.heart(i < n, 3);
    return h;
  }
  function bossView(uid) { var art = bossOf(uid).art; return { art: art, v: (OVO.bossView && OVO.bossView[art]) || { focus: '50% 40%', face: '50% 40%' } }; }
  function arenaHtml(uid, B, mood) {
    var bv = bossView(uid), f = B && B.fx;
    mood = mood || '';
    var ko = mood.indexOf('ko') >= 0;
    var cls = 'arena' + (mood.indexOf('band') >= 0 ? ' band' : '') + (f && f.dmg ? ' hit' : '') + (f && f.lost ? ' hurt' : '') + (ko ? ' ko' : '');
    return '<div class="' + cls + '" style="--focus:' + bv.v.focus + '"><img class="bimg" src="img/jefes/' + bv.art + '.webp" alt="" draggable="false">' +
      (ko ? '<canvas class="kocanvas" data-src="img/jefes/' + bv.art + '.webp" aria-hidden="true"></canvas>' : '') +
      (f && f.dmg ? '<div class="dmg' + (f.crit ? ' crit' : '') + '">−' + f.dmg + '</div>' : '') + '</div>';
  }
  function battleHtml(uid, B) {
    var f = B.fx, to = Math.max(0, B.hp) / B.max * 100, from = f && f.dmg ? Math.min(100, (B.hp + f.dmg) / B.max * 100) : to;
    return arenaHtml(uid, B, 'band') +
      '<div class="hpbox' + (f && f.lost ? ' hurt' : '') + '"><div class="hp-l"><b class="bname">' + esc(bossOf(uid).name) + '</b>' +
      '<div class="hpbar"><i style="width:' + from + '%" data-to="' + to + '"></i></div></div>' +
      '<div class="hearts" aria-label="Te quedan ' + B.hearts + ' corazones">' + hearts(B.hearts) + '</div></div>';
  }
  function freezeKO() {
    var kc = $('.kocanvas', layer);
    if (!kc) return;
    var ar = kc.parentNode, band = ar.classList.contains('band');
    var fy = parseFloat(((ar.style.getPropertyValue('--focus') || '50% 40%').split(' ')[1]) || '40') / 100;
    var im = new Image();
    im.onload = function () {
      try {
        var S = im.naturalWidth, h = band ? Math.round(S * 2 / 3) : S, y0 = band ? Math.round(fy * (S - h)) : 0;
        kc.width = S; kc.height = h;
        kc.getContext('2d').drawImage(im, 0, y0, S, h, 0, 0, S, h);
        kc.classList.add('on');
      } catch (e) { /* queda la imagen apagada */ }
    };
    im.src = kc.getAttribute('data-src');
  }
  function relicImg(rel, scale, cls) {
    return '<span class="relic-art ' + (cls || '') + '" style="--s:' + scale + ';background-position:' + (-rel.art * 36 * scale) + 'px 0;background-size:' + 180 * scale + 'px ' + 48 * scale + 'px"></span>';
  }
  function bossThumb(uid) {
    var bv = bossView(uid);
    return '<span class="bthumb" style="--face:' + bv.v.face + '"><img src="img/jefes/' + bv.art + '.webp" alt="" draggable="false" loading="lazy"></span>';
  }

  /* ───────────────────────── vista de cada paso ───────────────────────── */
  function unitOf(it) {
    if (it.q) return IDX.q[it.q].unit;
    if (it.c) return IDX.card[it.c].block.unit;
    if (it.z) return IDX.zone[it.z].unit;
    if (it.a) return IDX.author[it.a].unit;
    if (it.u && it.u !== 'final') return IDX.unit[it.u];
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
  var MODE_T = { rev: 'Repaso del día', zone: 'Repaso de zona', concept: 'Repaso del concepto', card: 'Repaso del autor', trap: 'Trampas', sim: 'Simulacro', read: 'Relectura', boss: 'Jefe' };
  function btn(label, act, cls, extra) { return '<button type="button" class="btn ' + (cls || 'btn-pri') + ' btn-block" data-act="' + act + '" ' + (extra || '') + '>' + label + '</button>'; }
  function wtitle(u) { return u.intro ? 'Prólogo' : 'Mundo ' + u.roman; }

  function view(it) {
    var v = { tb: '', ts: '', segs: '', body: '', actions: '', cls: '' };
    var u = unitOf(it);
    if (!it.ev && R.ev.length) { it.ev = R.ev; R.ev = []; }
    var evs = it.t === 'q' ? '' : evHtml(it.ev);

    if (it.t === 'warm') {
      v.tb = 'Calentamiento';
      v.body = '<div class="milestone center"><div class="big-ic">' + pic('bolt') + '</div><h2 class="goth">Calentamiento</h2><p>' + plural(it.n, 'pregunta', 'preguntas') +
        ' de lo que ya viste, para fijarlo. Después seguís donde dejaste.</p></div>';
      v.actions = '<div class="btn-row">' + btn('Saltar', 'warm-skip', 'btn-sec') + btn('Empezar', 'next') + '</div>';
    }
    else if (it.t === 'unit') {
      var m = u.meta;
      v.tb = wtitle(u); v.ts = u.intro ? 'Antes de empezar' : 'La idea central';
      if (u.intro) {
        v.body = '<div class="milestone center">' + ART.emblem('book', 4) + '<h1 class="goth hero">Antes de empezar</h1><p class="lead">' + esc(m.text) + '</p></div>';
      } else {
        v.body = '<div class="center">' + ART.rose(u.zones.map(function (z) { return z.color; }), !!S.rel[u.id], 3) + '</div>' +
          '<h1 class="goth hero center">' + wtitle(u) + '</h1><p class="hero-q center">' + esc(m.title) + '</p>' +
          '<div class="idea-box frame"><small>La idea central</small><div>' + esc(u.idea) + '</div></div>' +
          '<p class="lead">' + esc(m.text) + '</p><h4 class="sec-h">Sus zonas</h4><div class="zlist">' +
          u.zones.map(function (z) { return '<div class="zli">' + ART.zone(z.emb, z.color, 0, false, 2) + '<span><b>' + gt(z.name) + '</b><em>' + esc(z.idea) + '</em></span></div>'; }).join('') + '</div>' +
          (u.boss ? '<div class="boss-peek frame">' + bossThumb(u.id) + '<span>Al final del mundo espera <b>' + esc(elName(u.boss.name)) + '</b>.</span></div>' : '');
      }
      v.actions = btn(u.intro ? 'Empezar' : 'Entrar al ' + wtitle(u), 'next');
    }
    else if (it.t === 'zoneIntro' || it.t === 'zoneDone') {
      var z = IDX.zone[it.z];
      v.tb = z.name; v.ts = wtitle(z.unit);
      if (it.t === 'zoneDone') {
        v.body = '<div class="milestone center">' + ART.zone(z.emb, z.color, zoneMedal(z), false, 3) + '<h2 class="goth">' + gt(z.name) + '</h2><p>Ya exploraste toda la zona. Para subir sus medallas, repasala desde el mapa.</p></div>';
        v.actions = btn('Volver al mapa', 'exit');
      } else {
        v.body = '<div class="center">' + ART.zone(z.emb, z.color, zoneMedal(z), true, 4) + '</div><h1 class="goth hero center">' + gt(z.name) + '</h1>' +
          '<div class="idea-box frame"><small>La idea de esta zona</small><div>' + esc(z.idea) + '</div></div>' +
          '<h4 class="sec-h">Sus conceptos</h4><div class="clist">' + z.concepts.map(function (c) {
            return '<div class="cli">' + ART.gem(z.color, medal(c), '', 2) + '<span>' + esc(c.name) + '</span></div>';
          }).join('') + '</div>';
        v.actions = btn('Explorar la zona', 'next');
      }
    }
    else if (it.t === 'pre') {
      var a = IDX.author[it.a], cp = R.cur || (R.cur = { pre: S.pre[a.id] != null ? S.pre[a.id] : -1 });
      v.tb = 'Antes de leer'; v.ts = a.theme;
      var pre = a.pre, picked = cp.pre >= 0;
      var ph = '<div class="opts" role="group">' + pre.o.map(function (o, i) {
        var ok = o.charAt(0) === '*', cls = 'opt', mark = false;
        if (picked) { if (ok) { cls += ' good'; mark = true; } else if (cp.pre === i) { cls += ' bad'; mark = true; } else cls += ' dim'; }
        return '<button type="button" class="' + cls + '" data-act="pre" data-i="' + i + '" ' + (picked ? 'disabled' : '') + '>' + mk(mark) + '<span>' + esc(o.replace(/^\*/, '')) + '</span></button>';
      }).join('') + '</div>';
      v.body = '<div class="kicker"><span class="pill">Apuesta</span></div><p class="q-prompt">' + esc(pre.q) + '</p>' + ph +
        (picked ? '<div class="fb fb-plain"><p class="x">' + esc(pre.x) + '</p></div>' : '<p class="q-sub">No cuenta para las medallas: intentar responder antes de leer ayuda a retener.</p>');
      v.actions = btn('Seguir', 'next', picked ? 'btn-pri' : 'btn-sec');
    }
    else if (it.t === 'card') {
      var cd = IDX.card[it.c], b = cd.block, n = b.cards.length;
      v.tb = b.concept ? b.concept.name : b.title; v.ts = b.concept ? b.concept.zone.name : where(b);
      if (it.fam) v.segs = segs(n, cd.i + 1, false);
      var last = cd.i === n - 1;
      v.body = evs + '<div class="kicker">' + (b.star ? '<span class="pill star">' + pic('star') + 'Prioridad</span>' : '') +
        (it.reread ? '<span class="pill neutral">' + (it.first ? 'Releé antes de responder' : 'Releé esta tarjeta') + '</span>' : '') +
        (b.concept && b.title !== b.concept.name ? '<span class="pill neutral">' + esc(b.title) + '</span>' : '') + '</div>' +
        '<article class="read">' + renderEls(cd.els) + '</article>' +
        '<div class="card-meta"><span>Resumen, pág. ' + b.p + '</span><span>' + (it.fam && last ? 'Después: preguntas' : 'Tarjeta ' + (cd.i + 1) + ' de ' + n) + '</span></div>';
      v.actions = btn(it.fam ? 'Siguiente' : 'Seguir', 'next');
    }
    else if (it.t === 'q') {
      var q = IDX.q[it.q];
      if (!R.cur || R.cur.qid !== q.id) R.cur = initCur(q);
      var cc = R.cur;
      var ctxT = { check: 'Control', retry: 'Otra vez', warm: 'Calentamiento', closure: 'La idea de la unidad', boss: bossOf(it.bu || (q.boss ? q.unit.id : 'final')).name };
      v.tb = ctxT[it.ctx] || MODE_T[R.mode] || 'Pregunta';
      v.ts = it.ctx === 'boss' ? 'Pregunta ' + qPos(it) : q.block && q.block.concept ? q.block.concept.name + (it.ctx === 'check' || it.ctx === 'retry' ? '' : ' · ' + qPos(it)) : qPos(it);
      if ((it.ctx === 'check' || it.ctx === 'retry') && q.block) v.segs = segs(q.block.cards.length, q.block.cards.length, true);
      v.body = (it.ctx === 'boss' && R.boss ? battleHtml(R.boss.u, R.boss) : '') +
        '<div class="kicker"><span class="pill">' + esc(kindLabel(q)) + '</span>' + (q.star && !q.boss ? '<span class="pill star">' + pic('star') + '</span>' : '') +
        (it.again ? '<span class="pill neutral">Otra vez</span>' : '') + '</div>' +
        '<p class="q-prompt">' + esc(q.q) + '</p>' + qBody(q, cc) + (cc.done ? fbHtml(q, cc, it) : '');
      if (!cc.done) {
        var okc = complete(q, cc);
        v.actions = '<p class="hint">' + (it.ctx === 'boss' ? 'Con «Seguro» pegás más fuerte; un error seguro cuesta 2 corazones.' : '¿Qué tan seguro estás?') + '</p><div class="btn-row">' +
          '<button type="button" class="btn btn-sec" data-act="conf" data-v="doubt" ' + (okc ? '' : 'disabled') + '>Dudando</button>' +
          '<button type="button" class="btn btn-pri" data-act="conf" data-v="sure" ' + (okc ? '' : 'disabled') + '>Seguro</button></div>';
      } else {
        v.actions = '<div class="btn-row">' + (q.block ? '<button type="button" class="btn btn-sec" data-act="see-card">Ver tarjeta</button>' : '') + btn('Seguir', 'next') + '</div>';
      }
    }
    else if (it.t === 'zoneEnd') {
      var ze = IDX.zone[it.z], zm = zoneMedal(ze);
      if (!it.saved) { it.saved = true; sfx('medal'); }
      v.tb = ze.name; v.ts = 'Zona explorada';
      v.body = evs + '<div class="milestone center">' + ART.zone(ze.emb, ze.color, zm, false, 4) + '<h2 class="goth">' + gt(ze.name) + '</h2>' +
        '<p>Exploraste la zona: sus conceptos ya tienen bronce.</p></div><div class="clist">' + ze.concepts.map(function (c) {
          var mm = medal(c);
          return '<div class="cli">' + ART.gem(ze.color, mm, '', 2) + '<span>' + esc(c.name) + '</span><em class="m' + mm + '">' + MEDAL_N[mm] + '</em></div>';
        }).join('') + '</div>' + zoneCardsHtml(ze) +
        '<p class="rule">Para la plata, acertá todas las preguntas de cada concepto (están en «Repasar zona»). Para el oro, volvé a acertarlas otro día.</p>';
      v.actions = btn('Seguir', 'next');
    }
    else if (it.t === 'bossIntro') {
      var bi = bossOf(it.u);
      v.tb = bi.name; v.ts = it.u === 'final' ? 'Jefe final' : 'Jefe del ' + wtitle(IDX.unit[it.u]);
      v.body = arenaHtml(it.u, null) + '<div class="center"><h2 class="goth battle-intro-name">' + esc(bi.name) + '</h2></div>' +
        '<div class="speech frame">“' + esc(bi.taunt) + '”</div>' +
        '<div class="rules"><div class="hearts">' + hearts(3) + '</div><p>' + (it.u === 'final' ? 'Preguntas de las cuatro unidades, mezcladas.' : plural(bi.qs.length, 'pregunta', 'preguntas') + ' de examen.') +
        ' Cada acierto le saca vida: con «Seguro», golpe crítico; con «Dudando», la mitad.</p><p>Si fallás con «Dudando» perdés 1 corazón; si fallás con «Seguro», 2. Sin corazones, gana el jefe.</p></div>';
      v.actions = (R.mode === 'fam' ? '<div class="btn-row">' + btn('Más tarde', 'boss-skip', 'btn-sec') + btn('A pelear', 'next') + '</div>' : btn('A pelear', 'next'));
    }
    else if (it.t === 'bossEnd') {
      var be = bossOf(it.u), B = R.boss || { hp: 100, hearts: 0 };
      var out = B.hp <= 0 ? 'win' : B.hearts <= 0 ? 'lose' : 'escape';
      var rel = OVO.relics[it.u];
      if (!it.saved) {
        it.saved = true;
        var prev = S.boss[it.u] || { best: 0, beaten: 0, tries: 0 };
        S.boss[it.u] = { best: Math.max(prev.best || 0, 100 - Math.max(0, B.hp)), beaten: prev.beaten || (out === 'win' ? 1 : 0), tries: (prev.tries || 0) + 1, hearts: out === 'win' ? Math.max(prev.hearts || 0, B.hearts) : (prev.hearts || 0), at: prev.at || (out === 'win' ? now() : 0) };
        it.newRelic = out === 'win' && !S.rel[it.u];
        if (it.newRelic) S.rel[it.u] = now();
        save();
        sfx(out === 'win' ? 'win' : 'lose');
      }
      v.tb = be.name;
      if (out === 'win') {
        v.body = arenaHtml(it.u, null, 'ko band') + '<h2 class="goth center battle-intro-name">' + esc(be.name) + ' cayó</h2>' +
          '<div class="relic-drop' + (it.newRelic ? ' new' : '') + '"><div class="relic-glow">' + relicImg(rel, 4) + '</div>' +
          '<small>' + (it.newRelic ? 'Reliquia obtenida' : 'Su reliquia ya es tuya') + '</small><h3 class="goth">' + esc(rel.name) + '</h3>' +
          '<p>' + esc(rel.text) + '</p><p class="relic-key">' + esc(rel.key) + '</p></div>' +
          '<div class="speech frame">“' + esc(be.defeat) + '”</div>' +
          (be.box ? '<details class="box"><summary>Recuadro «Para el examen»</summary><article class="read">' + renderEls(be.box) + '</article></details>' : '');
      } else {
        v.body = arenaHtml(it.u, null) + '<h2 class="goth center battle-intro-name">' + (out === 'lose' ? 'Esta vez ganó ' + esc(elName(be.name)) : 'Se escapó ' + esc(elName(be.name))) + '</h2>' +
          '<div class="speech frame">“' + esc(be.taunt) + '”</div><p class="lead">' + (out === 'lose' ? 'Le sacaste ' + (100 - Math.max(0, B.hp)) + ' de vida. Repasá el recuadro y volvé cuando quieras: espera en el mapa.' :
            'Le quedaron ' + B.hp + ' de vida. Se gana con más aciertos marcados «Seguro».') + '</p>' +
          (be.box ? '<details class="box" open><summary>Recuadro «Para el examen»</summary><article class="read">' + renderEls(be.box) + '</article></details>' : '');
      }
      v.actions = R.mode === 'boss' && out !== 'win' ? '<div class="btn-row">' + btn('Salir', 'exit', 'btn-sec') + btn('Revancha', 'boss-again', 'btn-pri', 'data-u="' + it.u + '"') + '</div>' : btn('Seguir', 'next');
    }
    else if (it.t === 'unitEnd') {
      var uu = IDX.unit[it.u];
      v.tb = wtitle(uu);
      v.body = '<div class="milestone center">' + (uu.intro ? ART.emblem('book', 4) + '<h2 class="goth">Prólogo terminado</h2><p>Ya sabés qué priorizar. Sigue el Mundo I.</p>'
        : ART.rose(uu.zones.map(function (z) { return z.color; }), !!S.rel[uu.id], 3) + '<h2 class="goth">' + wtitle(uu) + ' explorado</h2><p>Desde el mapa podés repasar cada zona para llevar sus conceptos a plata y a oro.</p>') + '</div>';
      v.actions = '<div class="btn-row">' + btn('Ir al mapa', 'exit', 'btn-sec') + btn('Seguir', 'next') + '</div>';
    }
    else if (it.t === 'end') {
      var nr = relicsOwned();
      v.tb = 'Primera pasada';
      v.body = '<div class="milestone center"><div class="big-ic gold">' + pic('trophy') + '</div><h2 class="goth">Recorriste toda la materia</h2><p>' +
        (nr < 4 ? 'Te faltan ' + plural(4 - nr, 'reliquia', 'reliquias') + ' para abrir la torre del jefe final: vencé a los jefes que esperan en el mapa.' : 'Ahora toca llevar los conceptos a plata y a oro, zona por zona.') + '</p></div>';
      v.actions = btn('Ir al mapa', 'exit');
    }
    else if (it.t === 'summary') {
      var L = R.log, right = 0, newTraps = 0, sc = 0;
      L.forEach(function (e) {
        if (e.res === 'ok' || e.res === 'doubt') right++;
        if (e.res === 'trap') newTraps++;
        sc += e.res === 'ok' || e.res === 'doubt' ? 1 : e.res === 'almost' ? 0.5 : 0;
      });
      v.tb = MODE_T[R.mode] || 'Listo';
      if (!L.length) {
        v.body = '<div class="milestone center"><div class="big-ic">' + pic('open') + '</div><h2 class="goth">Relectura terminada</h2><p>Para subir medallas, después pasá por «Repasar zona».</p></div>';
      } else {
        v.body = '<div class="milestone center"><div class="big-ic gold">' + pic(R.mode === 'sim' ? 'target' : 'trophy') + '</div><h2 class="goth">' + (R.mode === 'sim' ? 'Simulacro terminado' : 'Ronda terminada') + '</h2>' +
          (R.mode === 'sim' ? '<div class="score">' + nf(sc) + ' <small>de ' + L.length + '</small></div>' : '') +
          '<div class="stats"><div class="stat frame-s"><b>' + right + '/' + L.length + '</b><span>correctas</span></div><div class="stat frame-s"><b>' + R.gained.filter(function (e) { return e.medal; }).length + '</b><span>medallas</span></div><div class="stat frame-s"><b>' + newTraps + '</b><span>trampas nuevas</span></div></div></div>' +
          evHtml(R.gained) +
          '<p class="rule">Lo que acertaste hoy vuelve a contar otro día: así se gana el oro.</p>';
      }
      v.actions = btn('Volver', 'exit');
    }
    var zc = null;
    if (it.c) { var cb = IDX.card[it.c].block; zc = cb.concept && cb.concept.zone.color; }
    else if (it.q) { var qb = IDX.q[it.q].block; zc = qb && qb.concept && qb.concept.zone.color; }
    else if (it.z) zc = IDX.zone[it.z].color;
    v.cls = zc ? 'zc-' + zc : '';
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
    freezeKO();
    goth(layer);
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
    touchSession();
    record(q, res);
    c.done = true; c.res = res;
    c.ev = q.block ? checkMedal(q.block.concept) : [];
    if (c.ev.length) { R.gained = R.gained.concat(c.ev); sfx('medal'); }
    R.log.push({ q: q.id, res: res });
    if (it.ctx === 'boss' && R.boss) {
      var B = R.boss, dmg = 0, lost = 0;
      if (res === 'ok') dmg = B.full; else if (res === 'doubt') dmg = Math.round(B.full / 2); else if (res === 'almost') dmg = Math.round(B.full / 4);
      else lost = res === 'trap' ? 2 : 1;
      B.hp = Math.max(0, B.hp - dmg); B.hearts = Math.max(0, B.hearts - lost); B.n++;
      B.fx = { dmg: dmg, lost: lost, crit: res === 'ok' };
      c.fx = B.fx;
      sfx(lost ? 'bad' : res === 'ok' ? 'crit' : 'hit');
    } else if (!c.ev.length) sfx(res === 'ok' || res === 'doubt' ? 'ok' : res === 'almost' ? 'hit' : 'bad');
    if (res !== 'ok') {
      if (it.ctx === 'check' && R.retry.indexOf(q.id) < 0 && !R.again[q.id]) { R.retry.push(q.id); R.again[q.id] = 1; }
      var rereadCtx = { rev: 1, zone: 1, trap: 1 };
      if (rereadCtx[it.ctx] && q.block) {
        var ins = [];
        if (!R.shown[q.block.id]) { ins = cardIds(q).map(function (id) { return { t: 'card', c: id, reread: true }; }); R.shown[q.block.id] = 1; }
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

  /* ───────────────────────── cartas y reliquias ───────────────────────── */
  function cardHtml(cd, scale, interactive) {
    var cs = cardState(cd), state = cs.gold ? 'gold' : cs.revealed ? 'open' : cs.n ? 'partial' : 'sealed';
    var k = scale, row = cs.revealed ? 0 : 1;
    var tag = interactive ? 'button type="button" data-act="card" data-id="' + cd.id + '"' : 'div';
    var end = interactive ? 'button' : 'div';
    var px = function (v) { return v * k + 'px'; };
    var art = state === 'sealed' ? '' : '<span class="tc-art" style="left:' + px(6) + ';top:' + px(4) + ';width:' + px(52) + ';height:' + px(48) + ';' +
      'background-position:' + (-cd.art * 52 * k) + 'px ' + (-row * 48 * k) + 'px;background-size:' + 728 * k + 'px ' + 96 * k + 'px"></span>';
    var name = '';
    if (k >= 2) {
      var full = k >= 3, label = cs.revealed ? (full ? cd.name : cd.short) : '? ? ?';
      var fs = full ? (label.length > 17 ? 26 : 30) * k / 4 : (label.length > 12 ? 10.5 : 12);
      name = '<span class="tc-name' + (cs.revealed ? '' : ' hid') + (full ? '' : ' small') + '" style="left:' + px(6) + ';width:' + px(52) + ';top:' + px(54) + ';height:' + px(9) + ';font-size:' + fs + 'px">' + esc(label) + '</span>';
    }
    var list = '';
    if (k >= 3) {
      list = '<span class="tc-list" style="left:' + px(8) + ';width:' + px(48) + ';top:' + px(66) + '">' + cd.concepts.map(function (c, i) {
        var m = cs.ms[i];
        return '<span class="tc-c' + (m >= 2 ? '' : ' hid') + '">' + ART.gem(c.zone.color, m, m >= 2 ? '' : 'lock', 2) + '<span>' + (m >= 2 ? esc(c.short) : '? ? ? ?') + '</span></span>';
      }).join('') + '</span>';
    } else {
      list = '<span class="tc-dots" style="left:' + px(6) + ';width:' + px(52) + ';top:' + px(k >= 2 ? 76 : 74) + '">' + cs.ms.map(function (m) { return '<i class="m' + (m >= 2 ? m : 0) + '"></i>'; }).join('') + '</span>';
    }
    return '<' + tag + ' class="tcard ' + state + '" style="width:' + px(64) + ';height:' + px(100) + '" aria-label="' + (cs.revealed ? 'Carta de ' + esc(cd.name) : 'Carta sin revelar') + '">' +
      '<span class="tc-frame" style="background-image:url(' + ART.frame(state === 'sealed' ? 'sealed' : cs.gold ? 'gold' : 'open') + ')"></span>' + art + name + list + '</' + end + '>';
  }
  function zoneCardsHtml(z) {
    var cds = IDX.cards.filter(function (cd) { return cd.concepts.some(function (c) { return c.zone === z; }); });
    if (!cds.length) return '';
    return '<div class="zcards"><h4 class="sec-h">' + (cds.length === 1 ? 'Su carta' : 'Sus cartas') + '</h4><div class="zcards-row">' + cds.map(function (cd) {
      var cs = cardState(cd);
      return '<div class="zcard">' + cardHtml(cd, 1, true) + '<span><b>' + (cs.revealed ? esc(cd.name) : 'Carta sin revelar') + '</b><em>' + cs.n + ' de ' + cd.concepts.length + ' conceptos en plata</em></span></div>';
    }).join('') + '</div></div>';
  }

  /* ───────────────────────── pantallas principales ───────────────────────── */
  var TAB = 'map';
  var NAV = { world: null, zone: null };
  var deferredInstall = null;
  var glQuery = '';

  function posInfo() {
    var i = seqIndex();
    if (i >= IDX.seq.length) return { end: true };
    var s = IDX.seq[i];
    if (s.t === 'F' && relicsOwned() < 4) return { end: true };
    var info = { s: s };
    if (s.t === 'C' || s.t === 'K') {
      var b = s.c ? s.c.block : s.b;
      info.unit = b.unit; info.concept = b.concept;
      info.t = b.concept ? b.concept.name : b.title; info.sub = b.concept ? b.concept.zone.name + ' · ' + wtitle(b.unit) : wtitle(b.unit);
    }
    else if (s.t === 'ZI' || s.t === 'ZC') { info.unit = s.z.unit; info.t = s.z.name; info.sub = (s.t === 'ZI' ? 'Nueva zona · ' : 'Cierre de zona · ') + wtitle(s.z.unit); }
    else if (s.t === 'U') { info.unit = s.u; info.t = wtitle(s.u); info.sub = s.u.intro ? 'Antes de empezar' : s.u.idea; }
    else if (s.t === 'B') { info.unit = s.u; info.t = s.u.boss.name; info.sub = 'Jefe del ' + wtitle(s.u); }
    else if (s.t === 'E') { info.unit = s.u; info.t = wtitle(s.u); info.sub = 'Fin del mundo'; }
    else if (s.t === 'F') { info.t = IDX.final.name; info.sub = relicsOwned() >= 4 ? 'Jefe final' : 'Primera pasada completa'; }
    return info;
  }
  function isStandalone() { return (window.matchMedia && matchMedia('(display-mode: standalone)').matches) || window.navigator.standalone === true; }
  function isIOS() { return /iphone|ipad|ipod/i.test(navigator.userAgent) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1); }
  function isTouch() { return window.matchMedia && matchMedia('(pointer: coarse)').matches; }

  function medalBar(n, total) {
    var w = function (k) { return total ? (n[k] - (n[k + 1] || 0)) / total * 100 : 0; };
    return '<div class="mbar"><i class="m3" style="width:' + (total ? n[3] / total * 100 : 0) + '%"></i><i class="m2" style="width:' + w(2) + '%"></i><i class="m1" style="width:' + w(1) + '%"></i></div>';
  }
  function medalCount(n, total, z) {
    var col = z || 'fog';
    return '<span class="mcount">' + [1, 2, 3].map(function (k) { return '<span>' + ART.gem(col, k, '', 1) + n[k] + '</span>'; }).join('') + '<span class="of">de ' + total + '</span></span>';
  }

  function homeHtml() {
    var info = posInfo(), started = !!S.pos, all = allCounts();
    var h = '<div class="home-head" style="background-image:url(' + ART.sky(130, 64) + ')"><div class="wordmark goth">OVO</div><div class="wordmark-sub">Orientación Vocacional y Ocupacional</div></div>';
    h += '<section class="dominio frame-s"><div class="dom-t"><span>Tus medallas</span>' + medalCount(all, all[0]) + '</div>' + medalBar(all, all[0]) +
      '<p class="hud-note">Bronce: lo exploraste. Plata: acertaste todas sus preguntas. Oro: las volviste a acertar otro día.</p>' +
      '<button type="button" class="icon-btn set-btn" data-act="settings" aria-label="Ajustes">' + pic('sliders') + '</button></section>';
    if (info.end) {
      h += '<button type="button" class="go" data-act="tab" data-tab="review"><span class="go-l">Primera pasada completa</span><span class="go-t">A ganar plata y oro</span><span class="go-s">Elegí qué repasar</span><span class="go-ic">' + pic('arrow') + '</span></button>';
    } else {
      h += '<button type="button" class="go" data-act="go-fam"><span class="go-l">' + (started ? 'Seguir donde dejaste' : 'Empezar') + '</span><span class="go-t">' + esc(info.t) + '</span>' +
        '<span class="go-s">' + esc(info.sub) + '</span><span class="go-ic">' + pic('arrow') + '</span></button>';
    }
    var due = dueAnswered().length, readAny = IDX.qs.some(isRead);
    if (readAny) {
      h += '<button type="button" class="go2 frame-s" data-act="mode" data-mode="rev"><span class="go2-ic">' + pic('sword') + '</span><span><b>Repaso del día</b><br><span>' +
        (due ? 'Errores, dudas y lo que espera su segundo día para el oro' : 'Estás al día: práctica libre') + '</span></span><span class="n">' + (due > 99 ? '99+' : due || '') + '</span></button>';
    }
    if (!isStandalone() && isTouch() && !S.tips.inst) {
      h += '<div class="install frame-s"><b>Instalala en tu celu.</b> ' + (deferredInstall ? 'Queda como una app más y funciona sin internet.' :
        isIOS() ? 'En Safari, tocá Compartir y después «Agregar a inicio». Funciona sin internet.' :
          'En Chrome, abrí el menú ⋮ y tocá «Instalar app» o «Agregar a la pantalla principal».') +
        '<div class="btn-row">' + (deferredInstall ? '<button type="button" class="btn btn-pri" data-act="install">Instalar</button>' : '') +
        '<button type="button" class="btn btn-sec" data-act="install-ok">Entendido</button></div></div>';
    }
    h += '<h2 class="sec-h goth">El mapa</h2>';
    IDX.units.forEach(function (u) { h += worldCardHtml(u, info); });
    h += finalCardHtml();
    return h;
  }
  function worldCardHtml(u, info) {
    var m = u.meta;
    if (u.intro) {
      var done = !!S.ud[u.id], cur = !info.end && info.unit === u;
      return '<div class="wcard frame-s mini"><div class="wc-row">' + ART.emblem('book', 3) +
        '<div class="wc-t"><span class="wc-n">Prólogo</span><b>' + esc(m.title) + '</b></div><span class="wc-st">' + (done ? pic('check') + 'Hecho' : cur ? 'Acá estás' : '') + '</span></div></div>';
    }
    if (!u.ok) return '<div class="wcard frame-s soon"><span class="wc-n">' + wtitle(u) + '</span><b>' + esc(m.title) + '</b><span class="soon-tag">Próximamente</span></div>';
    var n = unitCounts(u), isCur = !info.end && info.unit === u, rel = OVO.relics[u.id], has = !!S.rel[u.id];
    return '<button type="button" class="wcard frame' + (isCur ? ' cur' : '') + '" data-act="world" data-u="' + u.id + '">' +
      '<span class="wc-rose">' + ART.rose(u.zones.map(function (z) { return z.color; }), has, 2) + '</span>' +
      '<span class="wc-body"><span class="wc-n goth">' + wtitle(u) + (isCur ? '<em class="here">Acá estás</em>' : '') + '</span><span class="wc-q">' + esc(m.title) + '</span>' +
      '<span class="wc-a">' + esc(u.idea) + '</span>' + medalBar(n, n[0]) + '<span class="wc-foot">' + medalCount(n, n[0], u.zones[0].color) +
      '<span class="wc-rel' + (has ? ' got' : '') + '">' + (has ? relicImg(rel, 1) : pic('lock')) + '</span></span></span></button>';
  }
  function finalCardHtml() {
    var nr = relicsOwned(), open = nr >= 4, beaten = S.boss.final && S.boss.final.beaten;
    var slots = ['u1', 'u2', 'u3', 'u4'].map(function (u) { return '<span class="fslot' + (S.rel[u] ? ' got' : '') + '">' + (S.rel[u] ? relicImg(OVO.relics[u], 1) : pic('lock')) + '</span>'; }).join('');
    return '<div class="wcard frame final' + (open ? ' open' : '') + '"><div class="fc-top">' + (open ? bossThumb('final') : '<span class="fc-lock">' + pic('lock') + '</span>') +
      '<div class="wc-body"><span class="wc-n goth">La torre final</span><span class="wc-q">' + esc(IDX.final.name) + '</span>' +
      '<span class="wc-a">' + (beaten ? 'Vencido. Su reliquia: ' + esc(OVO.relics.final.name) + '.' : open ? 'Mezcla las cuatro unidades, como un simulacro de examen.' : 'Se abre con las cuatro reliquias.') + '</span>' +
      '<span class="fslots">' + slots + '</span></div></div>' +
      (open ? btn(beaten ? 'Volver a enfrentarlo' : 'Enfrentarlo', 'boss', 'btn-pri', 'data-u="final"') : '') + '</div>';
  }

  /* el mundo como red: idea central → zonas → conceptos */
  function worldMapHtml(u) {
    var info = posInfo(), nz = u.zones.length, cols = nz > 3 ? 2 : nz, colors = u.zones.map(function (z) { return z.color; });
    var h = '<div class="wmap"><div class="wm-head"><button type="button" class="back" data-act="nav-home">' + pic('arrow', 'flip') + 'Mapa</button>' +
      '<h1 class="goth">' + wtitle(u) + '</h1><p class="wm-q">' + esc(u.meta.title) + '</p></div>' +
      '<button type="button" class="wm-rose" data-act="unit-sheet" data-u="' + u.id + '" aria-label="La idea central del ' + wtitle(u) + '">' + ART.rose(colors, !!S.rel[u.id], 3) + '</button>' +
      '<div class="wm-idea frame">' + esc(u.idea) + '</div>';
    var rows = [];
    for (var i = 0; i < nz; i += cols) rows.push(u.zones.slice(i, i + cols));
    rows.forEach(function (row, ri) {
      h += '<svg class="wm-lines" viewBox="0 0 100 20" preserveAspectRatio="none" aria-hidden="true">' + row.map(function (z, k) {
        var x = (k + 0.5) * 100 / row.length, lit = z.concepts.some(cStarted) || zoneMedal(z) > 0;
        return '<line x1="50" y1="0" x2="' + x + '" y2="20" class="ln-s"/><line x1="50" y1="0" x2="' + x + '" y2="20" class="ln' + (lit ? '' : ' fog') + '"/>';
      }).join('') + '</svg><div class="wm-zones c' + cols + (ri < rows.length - 1 ? ' trunk' : '') + '">';
      row.forEach(function (z) {
        var zm = zoneMedal(z), explored = z.concepts.some(cStarted) || zm > 0;
        var cur = (info.concept && info.concept.zone === z) || (info.s && info.s.z === z);
        var zc = zoneCounts(z), st = zm ? MEDAL_N[zm] : explored ? zc[1] + ' de ' + z.concepts.length + ' explorados' : 'En la niebla';
        h += '<div class="wz' + (explored ? '' : ' fog') + '"><button type="button" class="wz-med" data-act="zone" data-z="' + z.id + '" aria-label="Zona: ' + esc(z.name) + '">' +
          ART.zone(z.emb, explored ? z.color : 'fog', zm, !!cur, 3) + '</button>' +
          '<b class="wz-name goth">' + gt(z.name) + '</b><span class="wz-st m' + zm + '">' + st + '</span><div class="wz-list z-' + (explored ? z.color : 'fog') + '">';
        z.concepts.forEach(function (c) {
          var m = medal(c), isCur = info.concept === c, started = cStarted(c);
          var kind = isCur ? 'cur' : (!m && !started ? 'lock' : '');
          h += '<button type="button" class="wc' + (m || isCur || started ? '' : ' dim') + '" data-act="concept" data-c="' + c.id + '">' + ART.gem(z.color, m, kind, 2) + '<span>' + esc(c.short) + '</span></button>';
        });
        h += '</div></div>';
      });
      h += '</div>';
    });
    if (u.boss) {
      var B = S.boss[u.id], beaten = B && B.beaten, ready = unitExplored(u);
      h += '<div class="wm-boss frame"><div class="wmb-art' + (ready || B ? '' : ' shadow') + '">' + bossThumb(u.id) + '</div><div class="wmb-t"><b class="goth">' + esc(u.boss.name) + '</b><span>' +
        (beaten ? 'Vencido. Su reliquia: ' + esc(OVO.relics[u.id].name) + '.' : B ? 'Le sacaste ' + B.best + ' de vida. Espera la revancha.' : ready ? 'Te espera.' : 'Aparece cuando explores todas las zonas.') + '</span>' +
        (ready || B ? '<button type="button" class="btn btn-pri" data-act="boss" data-u="' + u.id + '">' + (beaten ? 'Volver a pelear' : B ? 'Revancha' : 'Pelear') + '</button>' : '') + '</div></div>';
    }
    return h + '</div>';
  }

  function conceptStatus(c, info) {
    var m = medal(c), isCur = info && info.concept === c;
    if (!m) {
      if (isCur) { var sc = info.s && info.s.c; return { cls: 'cur', t: sc ? 'Explorando · tarjeta ' + (sc.i + 1) + ' de ' + sc.block.cards.length : 'Explorando · control' }; }
      return { cls: 'none', t: cStarted(c) ? 'Empezado' : 'Sin explorar' };
    }
    if (m === 1) { var k = toSilver(c); return { cls: 'm1', t: 'Bronce · para la plata: ' + plural(k, 'pregunta', 'preguntas') }; }
    if (m === 2) {
      var g = toGold(c), today = g.length && g.every(rightToday);
      return { cls: 'm2', t: 'Plata · ' + (today ? 'el oro se juega otro día' : 'para el oro: ' + plural(g.length, 'pregunta', 'preguntas') + ' otro día') };
    }
    return { cls: 'm3', t: 'Oro' };
  }
  function zoneHtml(z) {
    var info = posInfo(), zm = zoneMedal(z), zc = zoneCounts(z), N = z.concepts.length;
    var pending = z.concepts.some(function (c) { return !cExplored(c); }), any = z.concepts.some(cExplored);
    var cur = info.concept && info.concept.zone === z;
    var h = '<div class="zv"><div class="zv-head"><button type="button" class="back" data-act="nav-world" data-u="' + z.unit.id + '">' + pic('arrow', 'flip') + wtitle(z.unit) + '</button>' +
      '<h1 class="goth">' + gt(z.name) + '</h1><p class="zv-idea">' + esc(z.idea) + '</p></div>' +
      '<div class="zv-top">' + ART.zone(z.emb, any || cur ? z.color : 'fog', zm, !!cur, 4) + '<div class="zv-bars">' +
      [1, 2, 3].map(function (k) {
        var segsH = ''; for (var i = 0; i < N; i++) segsH += '<i class="' + (i < zc[k] ? 'm' + k : '') + '"></i>';
        return '<div class="zb">' + ART.gem(z.color, k, '', 2) + '<span class="zb-n m' + k + '">' + MEDAL_N[k] + '</span><span class="zb-segs">' + segsH + '</span><span class="zb-c">' + zc[k] + '/' + N + '</span></div>';
      }).join('') + '<p class="rule">Plata: acertá todas sus preguntas. Oro: volvé a acertarlas otro día.</p></div></div>' +
      '<div class="zv-tree z-' + z.color + '">';
    z.concepts.forEach(function (c) {
      var s = conceptStatus(c, info), m = medal(c);
      h += '<button type="button" class="zt" data-act="concept" data-c="' + c.id + '">' + ART.gem(z.color, m, s.cls === 'cur' ? 'cur' : (!m && !cStarted(c) ? 'lock' : ''), 3) +
        '<span><b class="' + (m || s.cls === 'cur' ? '' : 'dim') + '">' + esc(c.name) + '</b><em class="' + s.cls + '">' + esc(s.t) + '</em></span></button>';
    });
    h += '</div>' + zoneCardsHtml(z) + '<div class="zv-actions">';
    if (pending) h += btn(any ? 'Seguir explorando' : 'Explorar la zona', 'zone-fam', 'btn-pri', 'data-z="' + z.id + '"');
    if (any) h += btn('Repasar zona', 'mode', pending ? 'btn-sec' : 'btn-pri', 'data-mode="zone" data-z="' + z.id + '"');
    if (any) h += btn('Releer sus tarjetas', 'mode', 'btn-sec', 'data-mode="read" data-z="' + z.id + '"');
    return h + '</div></div>';
  }

  function reviewHtml() {
    var due = dueAnswered().length, traps = trapsOpen().length, readAny = IDX.qs.some(isRead);
    var mode = function (act, icn, t, d, n, dis, extra) {
      return '<button type="button" class="mode frame-s" data-act="' + act + '" ' + (extra || '') + ' ' + (dis ? 'disabled' : '') + '><span class="mode-ic">' + icn + '</span>' +
        '<span class="mode-b"><span class="mode-t">' + t + '</span><br><span class="mode-d">' + d + '</span></span>' + (n != null && n !== '' ? '<span class="mode-n">' + n + '</span>' : '') + '</button>';
    };
    var h = '<div class="page-h"><h1 class="goth">Repaso</h1></div><p class="page-lead">Nada se vence: usalo cuando puedas, el tiempo que tengas.</p>';
    if (!readAny) h += '<p class="empty">Cuando termines de explorar tu primer concepto, acá vas a poder repasar.</p>';
    h += mode('mode', pic('sword'), 'Repaso del día', 'Errores, dudas y lo que espera su segundo día para el oro.', due || '', !readAny, 'data-mode="rev"');
    var zs = IDX.zones.filter(function (z) { return z.concepts.some(cExplored); });
    if (zs.length) {
      h += '<h2 class="sec-h goth">Por zona</h2>';
      zs.forEach(function (z) {
        var zc = zoneCounts(z), toS = z.concepts.reduce(function (a, c) { return a + (cExplored(c) ? toSilver(c) : 0); }, 0);
        h += mode('mode', ART.zone(z.emb, z.color, zoneMedal(z), false, 1), esc(z.name), wtitle(z.unit) + ' · ' + (toS ? plural(toS, 'pregunta', 'preguntas') + ' para la plata' : zc[3] === z.concepts.length ? 'Todo en oro' : 'Lista para el oro otro día'), zc[2] + '/' + z.concepts.length, false, 'data-mode="zone" data-z="' + z.id + '"');
      });
    }
    h += '<h2 class="sec-h goth">Más</h2>';
    h += mode('mode', pic('skull'), 'Trampas', 'Errores que cometiste estando seguro.', traps || '', !traps, 'data-mode="trap"');
    var simOk = IDX.units.some(function (u) { return u.boss && u.zones.some(function (z) { return z.concepts.some(cExplored); }); });
    h += mode('mode', pic('target'), 'Simulacro de examen', simOk ? 'Preguntas de examen, definiciones e ideas de cada unidad.' : 'Se habilita cuando explores algo de un mundo.', '', !simOk, 'data-mode="sim"');
    var lm = ltMode();
    h += mode('lt-open', pic('bolt'), 'Relámpago', lm ? '60 segundos: ¿de qué mundo es esta idea?' : 'Se habilita cuando explores dos mundos.', S.lt.best ? 'Récord ' + S.lt.best : '', !lm);
    var bossy = IDX.units.filter(function (u) { return u.boss && (unitExplored(u) || S.boss[u.id]); });
    if (bossy.length || relicsOwned() >= 4) {
      h += '<h2 class="sec-h goth">Jefes</h2>';
      bossy.forEach(function (u) {
        var B = S.boss[u.id];
        h += mode('boss', bossThumb(u.id), esc(u.boss.name), (B && B.beaten ? 'Vencido. Podés volver a pelear para practicar.' : B ? 'Tu mejor golpe: ' + B.best + '%. Revancha.' : wtitle(u) + ': te espera.'), '', false, 'data-u="' + u.id + '"');
      });
      if (relicsOwned() >= 4) h += mode('boss', bossThumb('final'), esc(IDX.final.name), 'Jefe final: las cuatro unidades mezcladas.', '', false, 'data-u="final"');
    }
    h += '<details class="how"><summary>Cómo funcionan las medallas</summary>' +
      '<p><b>Bronce:</b> exploraste el concepto: leíste sus tarjetas y pasaste su control.</p>' +
      '<p><b>Plata:</b> acertaste todas sus preguntas. Las que faltan aparecen en «Repasar zona».</p>' +
      '<p><b>Oro:</b> las volviste a acertar otro día. Acertar después de dormir es lo que más fija la memoria.</p>' +
      '<p>Una medalla ganada no se pierde. Cada carta de autor se revela cuando todos sus conceptos llegan a plata y se dora cuando llegan a oro. Cada jefe vencido deja una reliquia; con las cuatro se abre el jefe final.</p>' +
      '<p>Tu progreso se guarda en este dispositivo. Hacé una copia de seguridad desde Ajustes de vez en cuando.</p></details>';
    return h;
  }

  function collHtml() {
    var rev = IDX.cards.filter(function (cd) { return cardState(cd).revealed; }).length;
    var h = '<div class="page-h"><h1 class="goth">Colección</h1></div><p class="page-lead">' + rev + ' de ' + IDX.cards.length + ' cartas reveladas. Cada carta se revela cuando todos los conceptos de su autor llegan a plata.</p>';
    h += '<div class="cgrid">' + IDX.cards.map(function (cd) { return cardHtml(cd, 2, true); }).join('') + '</div>';
    h += '<h2 class="sec-h goth">Reliquias</h2><div class="rgrid">' + ['u1', 'u2', 'u3', 'u4', 'final'].map(function (k) {
      var r = OVO.relics[k], got = !!S.rel[k];
      return '<button type="button" class="rslot frame-s' + (got ? ' got' : '') + '" data-act="relic" data-k="' + k + '">' + (got ? relicImg(r, 2) : '<span class="rlock">' + pic('lock') + '</span>') +
        '<b>' + (got ? esc(r.name) : '???') + '</b><span>' + (k === 'final' ? 'Jefe final' : wtitle(IDX.unit[k])) + '</span></button>';
    }).join('') + '</div>';
    return h;
  }

  function glossList() {
    var q = norm(glQuery.trim());
    var items = Object.keys(IDX.terms).map(function (k) { return IDX.terms[k]; })
      .sort(function (a, b) { return a.w.localeCompare(b.w, 'es'); })
      .filter(function (t) { return !q || norm(t.w + ' ' + t.a + ' ' + t.d).indexOf(q) >= 0; });
    if (!items.length) return '<p class="empty">No hay conceptos con «' + esc(glQuery) + '».</p>';
    return items.map(function (t) {
      return '<div class="term-item"><div class="term-w">' + esc(t.w) + '</div><div class="term-a">' + esc(t.a) + ', pág. ' + t.p + '</div><div class="term-d">' + esc(t.d) + '</div></div>';
    }).join('');
  }
  function glossHtml() {
    return '<div class="page-h"><h1 class="goth">Grimorio</h1></div><p class="page-lead">Los conceptos del resumen. En las tarjetas, tocá un término subrayado para verlo.</p>' +
      '<div class="gl-search-w">' + pic('search') + '<input class="gl-search" type="search" placeholder="Buscá un concepto" value="' + esc(glQuery) + '" aria-label="Buscar en el grimorio"></div>' +
      '<div id="gl-list" class="frame-s gl-box">' + glossList() + '</div>';
  }

  function renderTab() {
    var body;
    if (TAB === 'map') body = NAV.zone ? zoneHtml(IDX.zone[NAV.zone]) : NAV.world ? worldMapHtml(IDX.unit[NAV.world]) : homeHtml();
    else body = TAB === 'review' ? reviewHtml() : TAB === 'coll' ? collHtml() : glossHtml();
    var tabs = [['map', 'flag', 'Mapa'], ['review', 'sword', 'Repaso'], ['coll', 'cards', 'Colección'], ['gloss', 'book', 'Grimorio']];
    app.innerHTML = '<main class="shell' + (TAB === 'map' && (NAV.world || NAV.zone) ? ' wide' : '') + '">' + body + '</main><nav class="tabbar" aria-label="Secciones"><div class="tabbar-in">' +
      tabs.map(function (t) {
        return '<button type="button" class="tab" data-act="tab" data-tab="' + t[0] + '" ' + (TAB === t[0] ? 'aria-current="page"' : '') + '>' + pic(t[1]) + '<span>' + t[2] + '</span></button>';
      }).join('') + '</div></nav>';
    goth(app);
    var wm = $('.wmap', app);
    if (wm) {
      var hh = Math.max(200, Math.round(130 * wm.offsetHeight / Math.max(1, wm.offsetWidth)));
      wm.style.backgroundImage = 'url(' + ART.sky(130, hh, IDX.unit[NAV.world].num * 11) + ')';
    }
  }

  /* ───────────────────────── hojas ───────────────────────── */
  var sheetEl = null;
  function openSheet(html, cls) {
    closeSheet();
    sheetEl = document.createElement('div');
    sheetEl.innerHTML = '<div class="backdrop" data-act="sheet-close"></div><div class="sheet ' + (cls || '') + '" role="dialog" aria-modal="true"><div class="sheet-in"><div class="grab"></div>' + html + '</div></div>';
    document.body.appendChild(sheetEl);
    goth(sheetEl);
    var b = sheetEl.querySelector('.icon-btn[data-act="sheet-close"]');
    if (b) b.focus({ preventScroll: true });
  }
  function closeSheet() { if (sheetEl) { sheetEl.remove(); sheetEl = null; } }
  function sheetHead(t) { return '<div class="sheet-h"><h3 class="goth">' + t + '</h3><button type="button" class="icon-btn" data-act="sheet-close" aria-label="Cerrar">' + pic('x') + '</button></div>'; }

  function termSheet(id) {
    var t = IDX.terms[id];
    if (!t) return;
    openSheet(sheetHead(esc(t.w)) + '<p class="term-a" style="margin-top:-4px">' + esc(t.a) + ', pág. ' + t.p + '</p><p class="term-d big">' + esc(t.d) + '</p>');
  }
  function cardSheet(q) {
    var b = q.block, ids = cardIds(q);
    openSheet(sheetHead(esc(b.concept ? b.concept.name : b.title)) + '<p class="term-a" style="margin:-4px 0 12px">' + esc(where(b)) + ', resumen pág. ' + b.p + '</p>' +
      ids.map(function (id) { return '<article class="read" style="margin-bottom:14px">' + renderEls(IDX.card[id].els) + '</article>'; }).join(''));
  }
  function conceptSheet(c) {
    var s = conceptStatus(c, posInfo()), m = medal(c), exp = cExplored(c);
    var right = c.qs.filter(isRight).length;
    var h = sheetHead(esc(c.name)) + '<p class="term-a" style="margin:-4px 0 12px">' + esc(c.zone.name) + ' · ' + wtitle(c.unit) + '</p>' +
      '<div class="cs-top">' + ART.gem(c.zone.color, m, s.cls === 'cur' ? 'cur' : (!m ? 'lock' : ''), 4) + '<div><b class="m' + m + '">' + MEDAL_N[m] + '</b><p>' + esc(s.t) + '</p>' +
      (exp ? '<p class="hud-note">' + right + ' de ' + c.qs.length + ' preguntas acertadas en su último intento.</p>' : '') + '</div></div>';
    if (c.cards.length) h += '<p class="hud-note">Suma a la carta de ' + c.cards.map(function (cd) { return cardState(cd).revealed ? esc(cd.name) : 'un autor sin revelar'; }).join(' y ') + '.</p>';
    h += '<h4 class="sec-h">Bloques</h4><div class="blocks-list">' + c.blocks.map(function (b) {
      return '<div class="bl-it">' + (b.star ? '<span class="st">★</span>' : '') + '<span>' + esc(b.title) + '</span><b>' + (S.bd[b.id] ? 'Leído' : 'Sin leer') + '</b></div>';
    }).join('') + '</div>';
    if (exp) h += '<div class="btn-row" style="margin-top:14px"><button type="button" class="btn btn-sec" data-act="mode" data-mode="read" data-c="' + c.id + '">' + pic('open') + 'Releer</button>' +
      '<button type="button" class="btn btn-pri" data-act="mode" data-mode="concept" data-c="' + c.id + '">' + pic('sword') + 'Repasar</button></div>';
    else h += '<div class="btn-row" style="margin-top:14px">' + btn('Explorar su zona', 'zone-fam', 'btn-pri', 'data-z="' + c.zone.id + '"') + '</div>';
    openSheet(h);
  }
  function authorCardSheet(cd) {
    var cs = cardState(cd), a = cd.author;
    var h = sheetHead(cs.revealed ? esc(cd.name) : 'Carta sin revelar') + '<div class="center">' + cardHtml(cd, 4, false) + '</div>';
    h += '<p class="lead center" style="margin-top:14px">' + (cs.gold ? 'Carta dorada: todos sus conceptos en oro.' : cs.revealed ? 'Para dorarla, llevá sus conceptos a oro.' :
      cs.n + ' de ' + cd.concepts.length + ' conceptos en plata. Con todos en plata se revela.') + '</p>';
    if (cs.revealed && a && a.figu) {
      h += '<h4 class="sec-h">Ideas clave</h4><ul class="ideas">' + a.figu.ideas.map(function (x) { return '<li>' + esc(x) + '</li>'; }).join('') + '</ul>' +
        '<p class="quote">' + esc(a.figu.frase) + '</p><p class="ojo frame-s"><b>No lo confundas.</b> ' + esc(a.figu.ojo) + '</p>';
    }
    if (cd.concepts.some(cExplored)) h += '<div class="btn-row" style="margin-top:14px">' + btn('Repasar sus conceptos', 'mode', 'btn-pri', 'data-mode="card" data-card="' + cd.id + '"') + '</div>';
    openSheet(h);
  }
  function relicSheet(k) {
    var r = OVO.relics[k], got = !!S.rel[k], u = k === 'final' ? null : IDX.unit[k];
    var h = sheetHead(got ? esc(r.name) : 'Reliquia sin obtener');
    if (!got) {
      h += '<p class="lead">' + (k === 'final' ? 'La deja el jefe final, que se abre con las cuatro reliquias.' : 'La deja ' + esc(elName(u.boss.name)) + ', el jefe del ' + wtitle(u) + '.') + '</p>';
    } else {
      h += '<div class="center relic-glow">' + relicImg(r, 5) + '</div><p class="lead">' + esc(r.text) + '</p><p class="relic-key">' + esc(r.key) + '</p>';
      if (u) h += '<h4 class="sec-h">' + wtitle(u) + ': sus zonas</h4><div class="zlist">' + u.zones.map(function (z) {
        return '<div class="zli">' + ART.zone(z.emb, z.color, zoneMedal(z), false, 2) + '<span><b>' + gt(z.name) + '</b><em>' + esc(z.idea) + '</em></span></div>';
      }).join('') + '</div>';
    }
    openSheet(h);
  }
  function unitSheet(u) {
    var r = OVO.relics[u.id], got = !!S.rel[u.id];
    var h = sheetHead(wtitle(u)) + '<p class="hero-q">' + esc(u.meta.title) + '</p><div class="idea-box frame"><small>La idea central</small><div>' + esc(u.idea) + '</div></div>' +
      '<p class="lead">' + esc(u.meta.text) + '</p>' +
      '<div class="cs-top">' + (got ? relicImg(r, 2) : '<span class="rlock">' + pic('lock') + '</span>') + '<div><b>' + (got ? esc(r.name) : 'Reliquia del jefe') + '</b><p>' + (got ? esc(r.key) : 'Se obtiene al vencer ' + esc(aName(u.boss.name)) + '.') + '</p></div></div>';
    openSheet(h);
  }
  var resetArm = false;
  function settingsSheet() {
    var segBtn = function (act, val, cur, label) { return '<button type="button" class="' + (String(val) === String(cur) ? 'sel' : '') + '" data-act="' + act + '" data-v="' + val + '">' + label + '</button>'; };
    var h = sheetHead('Ajustes') +
      '<div class="set-row"><div class="set-l">Tamaño de letra</div><div class="segc wide">' + segBtn('set-size', 's', S.set.size, 'Chica') + segBtn('set-size', 'm', S.set.size, 'Normal') + segBtn('set-size', 'l', S.set.size, 'Grande') + '</div></div>' +
      '<div class="set-row"><div class="set-l">Sonidos</div><div class="segc wide">' + segBtn('set-snd', 'false', S.set.snd, 'Apagados') + segBtn('set-snd', 'true', S.set.snd, 'Prendidos') + '</div></div>' +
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
  function ltPool() {
    var as = IDX.authors.filter(function (a) { return a.flash && a.flash.length && a.blocks.some(function (b) { return S.bd[b.id]; }); });
    var us = []; as.forEach(function (a) { if (us.indexOf(a.unit) < 0) us.push(a.unit); });
    return { as: as, us: us };
  }
  function ltMode() { return ltPool().us.length >= 2 ? 'unit' : null; }
  function ltOpen() {
    if (!ltMode()) { toast('Se habilita cuando explores dos mundos.'); return; }
    var p = ltPool();
    LT = { as: p.as, us: p.us, score: 0, end: now() + 60000, cur: null, lock: false, miss: [], recent: [], done: false, timer: null };
    ltNext();
    LT.timer = setInterval(ltTick, 250);
  }
  function ltNext() {
    var pool = [];
    LT.as.forEach(function (a) { a.flash.forEach(function (f) { pool.push({ a: a, t: f }); }); });
    var cand = pool.filter(function (x) { return LT.recent.indexOf(x.t) < 0; });
    var src = cand.length ? cand : pool;
    var pick = src[Math.floor(Math.random() * src.length)];
    LT.recent.push(pick.t); if (LT.recent.length > 10) LT.recent.shift();
    LT.cur = { t: pick.t, answer: pick.a.unit, options: LT.us.slice().sort(function (x, y) { return x.num - y.num; }), chosen: null };
    LT.lock = false;
    ltRender();
  }
  function ltTick() {
    if (!LT) return;
    if (now() >= LT.end) { clearInterval(LT.timer); LT.done = true; if (LT.score > S.lt.best) S.lt.best = LT.score; S.lt.plays++; save(); sfx('win'); ltRender(); return; }
    var bar = $('.lt-bar i', layer);
    if (bar) bar.style.width = Math.max(0, (LT.end - now()) / 600) + '%';
  }
  function ltRender() {
    var h;
    if (LT.done) {
      h = '<div class="milestone center"><div class="big-ic gold">' + pic('bolt') + '</div><div class="score">' + LT.score + '</div><h2 class="goth">' + (LT.score >= S.lt.best && LT.score > 0 ? 'Récord' : 'Tiempo') + '</h2>' +
        '<p>Tu récord: ' + S.lt.best + '.</p>' +
        (LT.miss.length ? '<div class="lt-miss"><h4 class="sec-h">Para repasar</h4><ul>' + LT.miss.slice(0, 6).map(function (m) { return '<li>' + esc(m.t) + ' <span>Es del ' + esc(m.a) + '.</span></li>'; }).join('') + '</ul></div>' : '') + '</div>';
      layer.innerHTML = runShell('Relámpago', '', h, '<div class="btn-row"><button type="button" class="btn btn-sec" data-act="lt-exit">Salir</button><button type="button" class="btn btn-pri" data-act="lt-again">Otra vez</button></div>');
      return;
    }
    var c = LT.cur;
    h = '<div class="lt-top"><div class="lt-bar"><i style="width:' + Math.max(0, (LT.end - now()) / 600) + '%"></i></div><div class="lt-score" aria-label="Puntaje">' + LT.score + '</div></div>' +
      '<div class="lt-card frame ' + (c.chosen ? (c.chosen === c.answer ? 'ok' : 'no') : '') + '">' + esc(c.t) + '</div><p class="lt-q">¿De qué mundo es?</p><div class="lt-opts">' +
      c.options.map(function (o, i) {
        var cls = 'lt-opt frame-s';
        if (c.chosen) { if (o === c.answer) cls += ' good'; else if (o === c.chosen) cls += ' bad'; }
        return '<button type="button" class="' + cls + '" data-act="lt-pick" data-i="' + i + '">' + ART.rose(o.zones.map(function (z) { return z.color; }), !!S.rel[o.id], 1) + '<b class="goth">' + wtitle(o) + '</b><em>' + esc(o.idea) + '</em></button>';
      }).join('') + '</div>';
    layer.innerHTML = runShell('Relámpago', '60 segundos', h, '<button type="button" class="btn btn-sec btn-block" data-act="lt-exit">Terminar</button>');
    document.body.classList.add('run-open');
    goth(layer);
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
    if (o === c.answer) { LT.score++; sfx('ok'); } else { LT.miss.push({ t: c.t, a: wtitle(c.answer) }); sfx('bad'); }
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
    if (S.set.size === 'm') r.removeAttribute('data-size'); else r.setAttribute('data-size', S.set.size);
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
      case 'tab': TAB = d.tab; if (TAB === 'map' && el.closest('.tabbar')) { NAV.world = null; NAV.zone = null; } closeSheet(); renderTab(); window.scrollTo(0, 0); break;
      case 'nav-home': NAV.world = null; NAV.zone = null; renderTab(); window.scrollTo(0, 0); break;
      case 'nav-world': NAV.zone = null; NAV.world = d.u; renderTab(); window.scrollTo(0, 0); break;
      case 'world': NAV.world = d.u; NAV.zone = null; renderTab(); window.scrollTo(0, 0); break;
      case 'zone': closeSheet(); NAV.zone = d.z; NAV.world = IDX.zone[d.z].unit.id; renderTab(); window.scrollTo(0, 0); break;
      case 'concept': conceptSheet(IDX.concept[d.c]); break;
      case 'unit-sheet': unitSheet(IDX.unit[d.u]); break;
      case 'card': authorCardSheet(IDX.cardById[d.id]); break;
      case 'relic': relicSheet(d.k); break;
      case 'go-fam': startFam(); break;
      case 'zone-fam': closeSheet(); startZone(d.z); break;
      case 'mode': closeSheet(); startMode(d.mode, { u: d.u, z: d.z, c: d.c, card: d.card }); break;
      case 'boss': {
        if (d.u === 'final') { if (relicsOwned() < 4) { toast('Se abre con las cuatro reliquias.'); break; } closeSheet(); startMode('boss', { u: 'final' }); break; }
        var ub = IDX.unit[d.u];
        if (!unitExplored(ub) && !S.boss[ub.id]) { toast('El jefe aparece cuando explores todas las zonas del ' + wtitle(ub) + '.'); break; }
        closeSheet(); startMode('boss', { u: ub.id }); break;
      }
      case 'boss-again': startMode('boss', { u: d.u }); break;
      case 'settings': settingsSheet(); break;
      case 'sheet-close': closeSheet(); break;
      case 'term': e.preventDefault(); termSheet(d.id); break;
      case 'exit': {
        if (R && it && it.last && (it.t === 'unitEnd' || it.t === 'zoneEnd' || it.t === 'bossEnd')) completeSeq(it.seq);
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
      case 'set-size': S.set.size = d.v; save(); applySettings(); settingsSheet(); break;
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
        S = fresh(); touchSession(); save(); applySettings(); closeSheet(); TAB = 'map'; NAV.world = null; NAV.zone = null; renderTab(); toast('Progreso borrado.');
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
    if (!R && TAB === 'map' && !NAV.world) renderTab();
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
  function migrate() {
    // zonas ya leídas con versiones anteriores: su cierre cuenta como hecho, y sus medallas se calculan
    IDX.zones.forEach(function (z) { if (!S.zc[z.id] && zoneExplored(z)) S.zc[z.id] = now(); });
    IDX.concepts.forEach(function (c) { var m = liveMedal(c); if (m > (S.med[c.id] || 0)) S.med[c.id] = m; });
    IDX.cards.forEach(function (cd) { var cs = cardState(cd); if (cs.revealed && !S.cr[cd.id]) S.cr[cd.id] = now(); if (cs.gold && !S.cg[cd.id]) S.cg[cd.id] = now(); });
  }
  applySettings();
  loadUnits().then(function () {
    build();
    migrate();
    touchSession();
    save();
    renderTab();
  });
  if ('serviceWorker' in navigator && location.protocol !== 'file:') {
    var reg = function () { navigator.serviceWorker.register('sw.js').catch(function () { /* se reintenta en la próxima visita */ }); };
    if (document.readyState === 'complete') reg(); else window.addEventListener('load', reg);
  }
  window.__ovo = { state: function () { return S; }, idx: function () { return IDX; }, run: function () { return R; }, medal: function (id) { return medal(IDX.concept[id]); } };
})();
