/* OVO · Estudio — v4: el mapa es la pantalla.
   Arriba está siempre el mundo: el mapa de unidades o la red de una unidad (idea central → zonas → conceptos).
   Abajo, un cuadro de diálogo con la lectura y las preguntas. La profundidad se elige tocando:
   el centro (lo general), una zona (lo intermedio) o un concepto (lo particular). Explorar y repasar es lo mismo. */
(function () {
  'use strict';

  var OVO = window.OVO, PIX = window.PIX, ART = window.ART;
  var KEY = 'ovo-estudio-v1';
  var DAY = 86400000;
  var SES_GAP = 30 * 60 * 1000;
  var app = document.getElementById('app');
  var MEDAL_N = ['Sin medalla', 'Bronce', 'Plata', 'Oro'];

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


  /* ───────────────────────── progreso guardado ───────────────────────── */
  function fresh() {
    return {
      v: 1, created: now(), ses: { n: 0, last: 0 },
      seen: {}, bd: {}, ud: {}, nv: {}, boss: {}, rel: {}, med: {}, cr: {}, cg: {}, q: {}, pre: {},
      at: null, lt: { best: 0, plays: 0 }, set: { size: 'm', snd: false }, tips: {}
    };
  }
  function fixState(s) {
    var f = fresh();
    if (!s || typeof s !== 'object') return f;
    Object.keys(f).forEach(function (k) {
      if (k === 'at') { if (!s.at || typeof s.at !== 'object') s.at = null; return; }
      if (s[k] == null || typeof s[k] !== typeof f[k]) s[k] = f[k];
    });
    if (typeof s.ses.n !== 'number') s.ses = f.ses;
    Object.keys(f.set).forEach(function (k) { if (s.set[k] == null) s.set[k] = f.set[k]; });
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
  function wtitle(u) { return u.intro ? 'Prólogo' : 'Mundo ' + u.roman; }

  /* ───────────────────────── índice del contenido y red ───────────────────────── */
  var IDX;
  // ángulos de las zonas alrededor de la idea central (en grados; 0 = derecha, 90 = abajo)
  var ANG = { 1: [90], 2: [180, 0], 3: [-150, -30, 90], 4: [-135, -45, 45, 135] };
  function build() {
    IDX = { units: [], unit: {}, author: {}, authors: [], block: {}, card: {}, q: {}, qs: [], terms: {},
      zones: [], zone: {}, concepts: [], concept: {}, cards: [], cardById: {}, node: {} };
    OVO.units.forEach(function (meta) {
      var d = OVO.data[meta.id], mp = OVO.map && OVO.map[meta.id];
      var u = { id: meta.id, num: meta.num, meta: meta, intro: !!meta.intro, ok: !!d, authors: [], blocks: [], qs: [], boss: null, zones: [],
        roman: mp ? mp.roman : '', idea: mp ? mp.idea : meta.short, center: null };
      IDX.units.push(u); IDX.unit[u.id] = u;
      if (!d) return;
      var terms = d.terms || {};
      for (var k in terms) IDX.terms[k] = terms[k];
      var addBlock = function (b, a) {
        var bl = { id: b.id, title: b.title, star: !!b.star, p: b.p, unit: u, author: a, cards: [], qs: [], concept: null };
        b.cards.forEach(function (els, i) { var c = { id: b.id + '#' + i, i: i, els: els, block: bl }; bl.cards.push(c); IDX.card[c.id] = c; });
        (b.qs || []).forEach(function (q0) {
          var q = Object.assign({}, q0, { block: bl, unit: u, author: a, star: !!b.star, node: null });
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
        var ctr = { id: 'U:' + u.id, kind: 'center', unit: u, name: 'La idea central', qs: [], x: 0, y: 0, cards: [] };
        u.center = ctr; IDX.node[ctr.id] = ctr;
        var angs = ANG[mp.zones.length] || mp.zones.map(function (z, i) { return -90 + i * 360 / mp.zones.length; });
        mp.zones.forEach(function (z0, zi) {
          var a = angs[zi] * Math.PI / 180, R1 = 212;
          var z = { id: z0.id, kind: 'zone', name: z0.name, emb: z0.emb, color: z0.color, idea: z0.idea, unit: u, i: zi, concepts: [], qs: [], links: [],
            x: R1 * Math.cos(a), y: R1 * Math.sin(a), a: a, cards: [] };
          var n = z0.concepts.length, spread = Math.min(156, 26 * (n - 1)) * Math.PI / 180, R2 = 124 + Math.max(0, n - 5) * 9;
          z0.concepts.forEach(function (c0, k) {
            var t = n > 1 ? k / (n - 1) - 0.5 : 0, ca = a + t * spread;
            var c = { id: c0.id, kind: 'concept', name: c0.name, short: c0.short, zone: z, unit: u, blocks: [], qs: [], cards: [],
              x: z.x + R2 * Math.cos(ca), y: z.y + R2 * Math.sin(ca), a: ca };
            c0.blocks.forEach(function (bid) {
              var b = IDX.block[bid]; if (!b) return;
              b.concept = c; c.blocks.push(b);
              b.qs.forEach(function (q) { if (q.k === 'idea') { q.node = ctr; ctr.qs.push(q); } else { q.node = c; c.qs.push(q); } });
            });
            z.concepts.push(c); IDX.concepts.push(c); IDX.concept[c.id] = c; IDX.node[c.id] = c;
          });
          u.zones.push(z); IDX.zones.push(z); IDX.zone[z.id] = z; IDX.node[z.id] = z;
        });
      }
      if (d.boss) {
        u.boss = {
          id: u.id, name: d.boss.name, taunt: d.boss.taunt, defeat: d.boss.defeat, box: d.boss.box, art: OVO.bossArt[u.id],
          qs: d.boss.qs.map(function (q0) {
            var q = Object.assign({}, q0, { boss: true, unit: u, block: null, author: null, node: null, star: q0.star !== false });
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
    genQuestions();
  }

  /* Preguntas que salen de la red: la idea de cada zona, ubicar conceptos, las conexiones,
     la idea central de la unidad y unir cada zona con su idea. */
  function addQ(q) { IDX.q[q.id] = q; IDX.qs.push(q); q.unit.qs.push(q); return q; }
  function listNames(arr) {
    var a = arr.map(function (c) { return '«' + c.short + '»'; });
    return a.length > 1 ? a.slice(0, -1).join(', ') + ' y ' + a[a.length - 1] : a[0];
  }
  function genQuestions() {
    IDX.units.forEach(function (u) {
      if (!u.zones.length) return;
      u.zones.forEach(function (z) {
        var others = u.zones.filter(function (o) { return o !== z; }).concat(IDX.zones.filter(function (o) { return o.unit !== u; }));
        z.qs.push(addQ({ id: 'zi-' + z.id, ty: 'mc', q: '¿Qué idea une a ' + listNames(z.concepts.slice(0, 3)) + '?',
          o: ['*' + z.idea].concat(others.slice(0, 3).map(function (o) { return o.idea; })),
          x: 'Son conceptos de «' + z.name + '»: ' + z.idea, node: z, unit: u, block: null, gen: 'zi', star: true }));
        var sib = [];
        u.zones.forEach(function (o) { if (o !== z) sib = sib.concat(o.concepts.slice(0, 2)); });
        var theirs = sib.filter(function (c, i) { return i % 2 === 0; }).slice(0, 2);
        z.qs.push(addQ({ id: 'zc-' + z.id, ty: 'cls', q: '¿Cuáles de estos conceptos son de «' + z.name + '»?', cats: ['De esta zona', 'De otra'],
          items: z.concepts.slice(0, 4).map(function (c) { return [c.name, 0]; }).concat(theirs.map(function (c) { return [c.name, 1]; })),
          x: 'En «' + z.name + '» están: ' + z.concepts.map(function (c) { return c.name; }).join(', ') + '.', node: z, unit: u, block: null, gen: 'zc' }));
      });
      (OVO.links || []).forEach(function (l) {
        var z = IDX.zone[l.z];
        if (!z || z.unit !== u || !IDX.concept[l.a] || !IDX.concept[l.b]) return;
        var q = addQ(Object.assign({}, l, { ty: 'mc', node: z, unit: u, block: null, link: true, ca: IDX.concept[l.a], cb: IDX.concept[l.b] }));
        z.qs.push(q); z.links.push(q);
      });
      var c = u.center, ou = IDX.units.filter(function (o) { return o !== u && o.zones.length; });
      c.qs.unshift(addQ({ id: 'um-' + u.id, ty: 'match', q: 'Uní cada zona con su idea.', pairs: u.zones.map(function (z) { return [z.name, z.idea]; }),
        x: u.zones.map(function (z) { return z.name + ': ' + z.idea; }).join(' '), node: c, unit: u, block: null, gen: 'um' }));
      c.qs.unshift(addQ({ id: 'ui-' + u.id, ty: 'mc', q: '¿Cuál es la idea central del ' + wtitle(u) + '?',
        o: ['*' + u.idea].concat(ou.slice(0, 3).map(function (o) { return o.idea; })), x: u.meta.text, node: c, unit: u, block: null, gen: 'ui', star: true }));
    });
  }

  /* ───────────────────────── medallas por nodo ───────────────────────── */
  function st(q) { return S.q[q.id]; }
  function isRight(q) { var s = st(q); return !!s && (s.res === 'ok' || s.res === 'doubt'); }
  function dayCount(q) { var s = st(q); return s && s.okd ? s.okd.length : 0; }
  function rightToday(q) { var s = st(q); return !!s && !!s.okd && s.okd.indexOf(dayKey()) >= 0; }
  function cExplored(c) { return c.blocks.length > 0 && c.blocks.every(function (b) { return S.bd[b.id]; }); }
  function cStarted(c) { return c.blocks.some(function (b) { return S.bd[b.id] || b.cards.some(function (cd) { return S.seen[cd.id]; }); }); }
  // un nodo está abierto (bronce) cuando se exploró: un concepto, al leer sus tarjetas; una zona o el centro, al leer su idea
  function nodeOpen(n) { return n.kind === 'concept' ? cExplored(n) : !!S.nv[n.id]; }
  function nodeLit(n) {
    if (n.kind === 'concept') return cStarted(n) || medal(n) > 0;
    if (n.kind === 'zone') return !!S.nv[n.id] || n.concepts.some(cStarted);
    return true;
  }
  // la pregunta ya se puede hacer: su lectura está hecha (y, si es una conexión, sus dos conceptos)
  function avail(q) {
    if (q.boss) return true;
    if (q.link) return !!S.nv[q.node.id] && cExplored(q.ca) && cExplored(q.cb);
    if (q.block) return !!S.bd[q.block.id];
    return !!(q.node && S.nv[q.node.id]);
  }
  function liveMedal(n) {
    if (!nodeOpen(n)) return 0;
    if (!n.qs.length || !n.qs.every(isRight)) return 1;
    if (!n.qs.every(function (q) { return dayCount(q) >= 2; })) return 2;
    return 3;
  }
  function medal(n) { return Math.max(S.med[n.id] || 0, liveMedal(n)); }
  function toSilver(n) { return n.qs.filter(function (q) { return !isRight(q); }).length; }
  function toGold(n) { return n.qs.filter(function (q) { return dayCount(q) < 2; }); }
  function unitCounts(u) {
    var n = [0, 0, 0, 0];
    u.zones.forEach(function (z) { z.concepts.forEach(function (c) { n[0]++; var m = medal(c); for (var k = 1; k <= m; k++) n[k]++; }); });
    return n;
  }
  function allCounts() {
    var n = [0, 0, 0, 0];
    IDX.units.forEach(function (u) { if (!u.zones.length) return; var k = unitCounts(u); for (var i = 0; i < 4; i++) n[i] += k[i]; });
    return n;
  }
  function unitExplored(u) { return u.zones.length > 0 && u.zones.every(function (z) { return z.concepts.every(cExplored); }); }
  function cardState(cd) {
    var ms = cd.concepts.map(medal);
    return { ms: ms, n: ms.filter(function (m) { return m >= 2; }).length, revealed: ms.every(function (m) { return m >= 2; }), gold: ms.every(function (m) { return m >= 3; }) };
  }
  function relicsOwned() { return ['u1', 'u2', 'u3', 'u4'].filter(function (u) { return S.rel[u]; }).length; }
  function checkMedal(n) {
    var ev = [];
    if (!n) return ev;
    var before = S.med[n.id] || 0, m = liveMedal(n);
    if (m > before) {
      S.med[n.id] = m;
      ev.push({ medal: m, n: n });
      (n.cards || []).forEach(function (cd) {
        var cs = cardState(cd);
        if (cs.revealed && !S.cr[cd.id]) { S.cr[cd.id] = now(); ev.push({ card: cd }); }
        if (cs.gold && !S.cg[cd.id]) { S.cg[cd.id] = now(); ev.push({ card: cd, gold: true }); }
      });
    }
    return ev;
  }
  function nodeIcon(n, scale, kind) {
    if (!n) return ART.emblem('book', scale || 1);
    if (n.kind === 'concept') return ART.gem(n.zone.color, medal(n), kind || '', scale || 2);
    if (n.kind === 'zone') return ART.zone(n.emb, n.color, medal(n), false, scale || 1);
    return ART.rose(n.unit.zones.map(function (z) { return z.color; }), !!S.rel[n.unit.id], scale || 1);
  }
  function evHtml(evs) {
    return (evs || []).map(function (e) {
      if (e.card) return '<div class="ev ev-card">' + pic('cards') + '<span>' + (e.gold ? 'La carta de <b>' + esc(e.card.name) + '</b> se doró.' : 'Se reveló la carta de <b>' + esc(e.card.name) + '</b>. Está en la Colección.') + '</span></div>';
      var n = e.n, label = n.kind === 'center' ? 'lo general del ' + wtitle(n.unit) : '«' + n.name + '»';
      return '<div class="ev ev-m' + e.medal + '">' + (n.kind === 'concept' ? ART.gem(n.zone.color, e.medal, '', 2) : nodeIcon(n, 1)) + '<span><b>' + MEDAL_N[e.medal] + '</b> en ' + esc(label) + '</span></div>';
    }).join('');
  }

  /* ───────────────────────── respuestas, repaso y camino sugerido ───────────────────────── */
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
  // lo que te espera: errores y lo que espera su segundo día de acierto para el oro
  function isDue(q) {
    var s = st(q);
    if (!s || !s.n || !avail(q) || s.ls === S.ses.n) return false;
    if (!isRight(q)) return true;
    return dayCount(q) < 2 && !rightToday(q);
  }
  function nodeDue(n) { return n.qs.filter(isDue).length; }
  function dueAll() { return IDX.qs.filter(isDue); }
  function interleave(qs) {
    var a = shuffle(qs);
    for (var i = 1; i < a.length; i++) {
      if (a[i].node && a[i].node === a[i - 1].node) {
        for (var j = i + 1; j < a.length; j++) if (a[j].node !== a[i - 1].node) { var t = a[i]; a[i] = a[j]; a[j] = t; break; }
      }
    }
    return a;
  }
  function bossQs() { var r = []; IDX.units.forEach(function (u) { if (u.boss) r = r.concat(u.boss.qs); }); return r; }
  function trapsOpen() { return IDX.qs.concat(bossQs()).filter(function (q) { var s = st(q); return s && s.trap && !s.fixed; }); }
  // preguntas para una visita: primero las que faltan para la plata, después las del oro
  function pickQs(n, cap) {
    var silver = [], gold = [], rest = [];
    n.qs.forEach(function (q) {
      if (!avail(q)) return;
      if (!isRight(q)) silver.push(q);
      else if (dayCount(q) < 2 && !rightToday(q)) gold.push(q);
      else rest.push(q);
    });
    var pick = silver.sort(byPrio).concat(gold.sort(byPrio));
    if (pick.length < cap) pick = pick.concat(shuffle(rest).slice(0, cap - pick.length));
    return pick.slice(0, cap);
  }
  function hasOpenQs(n) { return n.qs.some(function (q) { return avail(q) && !isRight(q); }); }
  // el siguiente paso sugerido dentro de una unidad: explorar (lo general, cada zona y sus conceptos),
  // el jefe, después lo que falta para la plata, la revancha y lo que espera su repaso
  function mostDue(u) {
    var best = null, bn = 0;
    [u.center].concat(u.zones).concat(IDX.concepts.filter(function (c) { return c.unit === u; })).forEach(function (n) {
      var k = nodeDue(n); if (k > bn) { bn = k; best = n; }
    });
    return best;
  }
  function nextFor(u, exploreOnly) {
    if (!u || !u.zones.length) return null;
    if (!S.nv[u.center.id]) return { u: u, n: u.center, type: 'new', why: 'Empezá por la idea central' };
    var i, k, z;
    for (i = 0; i < u.zones.length; i++) {
      z = u.zones[i];
      if (!S.nv[z.id]) return { u: u, n: z, type: 'new', why: 'Una zona nueva' };
      for (k = 0; k < z.concepts.length; k++) if (!cExplored(z.concepts[k])) return { u: u, n: z.concepts[k], type: 'new', why: 'Un concepto sin explorar' };
      if (hasOpenQs(z)) return { u: u, n: z, type: 'new', why: 'Lo que une a la zona' };
    }
    if (hasOpenQs(u.center)) return { u: u, n: u.center, type: 'new', why: 'Lo general de la unidad' };
    var B = S.boss[u.id];
    if (u.boss && !B) return { u: u, boss: true, type: 'boss', why: 'El jefe te espera' };
    if (exploreOnly) return null;
    for (i = 0; i < u.zones.length; i++) {
      z = u.zones[i];
      for (k = 0; k < z.concepts.length; k++) if (hasOpenQs(z.concepts[k])) return { u: u, n: z.concepts[k], type: 'silver', why: 'Lo que falta para la plata' };
    }
    if (u.boss && !B.beaten) return { u: u, boss: true, type: 'boss', why: 'La revancha' };
    var best = mostDue(u);
    if (best) return { u: u, n: best, type: 'due', why: plural(nodeDue(best), 'pregunta te espera', 'preguntas te esperan') };
    return null;
  }
  function globalNext() {
    var u0 = IDX.unit.u0;
    if (u0 && u0.ok && !S.ud.u0) return { prologue: true, type: 'new', why: 'Antes de empezar' };
    var units = IDX.units.filter(function (u) { return u.zones.length; });
    var cur = S.at && IDX.unit[S.at.u];
    if (cur && cur.zones.length) units = [cur].concat(units.filter(function (u) { return u !== cur; }));
    var r = null, i;
    for (i = 0; !r && i < units.length; i++) r = nextFor(units[i], true);
    if (!r && relicsOwned() >= 4 && !(S.boss.final && S.boss.final.beaten)) r = { final: true, type: 'boss', why: 'La torre final está abierta' };
    for (i = 0; !r && i < units.length; i++) r = nextFor(units[i]);
    return r;
  }
  function nextLabel(r) {
    if (!r) return '';
    if (r.prologue) return 'Prólogo';
    if (r.final) return IDX.final.name;
    if (r.boss) return r.u.boss.name;
    return r.n.kind === 'center' ? 'La idea central del ' + wtitle(r.u) : r.n.name;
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
    if (q.link) return 'Conexión';
    if (q.gen === 'zi') return 'La idea de la zona';
    if (q.gen === 'zc') return 'Ubicá los conceptos';
    if (q.gen === 'ui') return 'La idea central';
    if (q.gen === 'um') return 'Zonas e ideas';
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


  function fbHtml(q, c, step) {
    var T = {
      ok: ['Correcta', 'check', 'fb-ok'],
      doubt: ['Correcta, pero dudaste', 'q', 'fb-doubt'],
      almost: ['Casi: un solo error', 'q', 'fb-almost'],
      wrong: ['Incorrecta', 'x', 'fb-wrong'],
      trap: ['Trampa: estabas seguro y no era', 'skull', 'fb-trap']
    }[c.res];
    var h = '<div class="fb ' + T[2] + '" role="status"><div class="fb-t">' + pic(T[1]) + '<span>' + esc(T[0]) + '</span></div>';
    if (step && step.ctx === 'boss' && V && V.boss && c.fx) {
      var f = c.fx, bn = V.boss.b.name;
      if (f.dmg) h += '<p class="battle-line">' + (f.crit ? 'Golpe crítico: ' : f.dmg < V.boss.full / 2 ? 'Apenas lo rozaste: ' : 'Golpe: ') + 'le sacaste ' + f.dmg + ' de vida ' + esc(aName(bn)) + '.</p>';
      if (f.lost) h += '<p class="battle-line bad">' + esc(bn) + ' te ataca: perdiste ' + plural(f.lost, 'corazón', 'corazones') + '.</p>';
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
  function hearts(n, size) {
    var h = '';
    for (var i = 0; i < 3; i++) h += ART.heart(i < n, size || 3);
    return h;
  }
  function relicImg(rel, scale, cls) {
    return '<span class="relic-art ' + (cls || '') + '" style="--s:' + scale + ';background-position:' + (-rel.art * 36 * scale) + 'px 0;background-size:' + 180 * scale + 'px ' + 48 * scale + 'px"></span>';
  }
  function bossArtView(art) { return (OVO.bossView && OVO.bossView[art]) || { focus: '50% 40%', face: '50% 40%' }; }
  function bossThumb(art, cls) {
    return '<span class="bthumb ' + (cls || '') + '" style="--face:' + bossArtView(art).face + '"><img src="img/jefes/' + art + '.webp" alt="" draggable="false" loading="lazy"></span>';
  }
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

  /* ───────────────────────── estado de la pantalla ───────────────────────── */
  var MODE = 'units';      // units: mapa de unidades · unit: red de una unidad · boss: batalla · page: colección o grimorio
  var TAB = 'coll';
  var CUR_U = null;        // unidad abierta
  var SEL = null;          // nodo elegido
  var LV = 1;              // 1 general · 2 intermedio · 3 particular
  var CAM = { x: 0, y: 0, s: 0.6 };
  var CAM_T = null;
  var V = null;            // visita o batalla en el cuadro de diálogo
  var HOT = null;          // conexión encendida: { a, b }
  var glQuery = '';
  var deferredInstall = null;
  var reduceMotion = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;

  function stageEl() { return document.getElementById('stage'); }
  function fitSky(el, seed) {
    if (!el) return;
    var w = el.clientWidth || 390, h = el.clientHeight || 400;
    var hh = Math.max(60, Math.round(130 * h / w / 8) * 8);
    var sky = el.querySelector('.sky');
    if (sky) sky.style.backgroundImage = 'url(' + ART.sky(130, hh, seed || 7) + ')';
  }
  function scrSize() { var s = document.getElementById('scr'); return s ? s.getAttribute('data-size') : 'compact'; }

  /* ───────────────────────── mapa de unidades: un camino de mundos ───────────────────────── */
  function unitsStageHtml() {
    var el = stageEl(), W = el ? el.clientWidth : 390;
    var tight = scrSize() === 'full';
    var list = [], u0 = IDX.unit.u0;
    if (u0 && u0.ok) list.push({ kind: 'pro', u: u0 });
    IDX.units.forEach(function (u) { if (u.zones.length) list.push({ kind: 'unit', u: u }); });
    list.push({ kind: 'final' });
    var n = list.length, gap = tight ? 50 : 88, top = tight ? 30 : 50, Hc = top * 2 + (n - 1) * gap - (tight ? 4 : 10);
    var X = tight ? [40, 62] : [58, 92], hotU = null;
    if (V && V.mode === 'mix') { var s0 = curStep(); if (s0 && s0.t === 'q') hotU = IDX.q[s0.q].unit; }
    var nxt = globalNext(), path = '', nodes = '', labels = '';
    var reached = function (it) {
      if (it.kind === 'pro') return true;
      if (it.kind === 'final') return relicsOwned() >= 4;
      return !!S.nv[it.u.center.id] || it.u.zones.some(function (z) { return S.nv[z.id] || z.concepts.some(cStarted); });
    };
    var pts = list.map(function (it, i) { return [X[i % 2], top + i * gap]; });
    for (var i = 0; i < n - 1; i++) {
      var a = pts[i], b = pts[i + 1], my = (a[1] + b[1]) / 2;
      var d = 'M' + a[0] + ' ' + a[1] + ' C' + a[0] + ' ' + my + ' ' + b[0] + ' ' + my + ' ' + b[0] + ' ' + b[1];
      path += '<path class="up-s" d="' + d + '"/><path class="up ' + (reached(list[i + 1]) ? '' : 'fog') + '" d="' + d + '"/>';
    }
    list.forEach(function (it, i) {
      var x = pts[i][0], y = pts[i][1], html, title, sub, note = '', cls = '', act;
      if (it.kind === 'pro') {
        html = ART.emblem('book', tight ? 2 : 3); title = 'Prólogo'; sub = 'Antes de empezar'; act = 'data-act="prologue"';
        note = S.ud.u0 ? 'Hecho' : 'Empezá acá';
        if (nxt && nxt.prologue) cls = ' cur';
      } else if (it.kind === 'unit') {
        var u = it.u, k = unitCounts(u);
        html = ART.rose(u.zones.map(function (z) { return z.color; }), !!S.rel[u.id], tight ? 1 : 2);
        title = wtitle(u); sub = u.idea; act = 'data-act="unit" data-u="' + u.id + '"';
        note = k[1] ? k[1] + '/' + k[0] + (S.rel[u.id] ? ' · reliquia' : ' con medalla') : (reached(it) ? 'Empezado' : 'Sin explorar');
        if (!reached(it)) cls = ' fogn';
        if ((nxt && nxt.u === u && !hotU) || hotU === u) cls += ' cur';
      } else {
        var open = relicsOwned() >= 4;
        html = bossThumb(OVO.bossArt.final, open ? '' : 'dark'); title = 'La torre final'; act = 'data-act="final"';
        sub = open ? IDX.final.name : 'Se abre con las cuatro reliquias';
        note = S.boss.final && S.boss.final.beaten ? 'Vencido' : open ? 'Abierta' : relicsOwned() + ' de 4 reliquias';
        if (!open) cls = ' fogn'; else if (nxt && nxt.final) cls += ' cur';
      }
      if (LT) cls = cls.replace(' cur', '');
      nodes += '<button type="button" class="un' + cls + '" ' + act + ' style="left:' + x + 'px;top:' + y + 'px" aria-label="' + esc(title) + '">' + html + '</button>';
      labels += '<div class="unl' + (cls.indexOf('fogn') >= 0 ? ' fog' : '') + '" style="left:' + (x + (tight ? 34 : 54)) + 'px;top:' + (y - (tight ? 11 : 24)) + 'px">' +
        '<b class="goth">' + esc(title) + '<em>' + esc(note) + '</em></b>' + (tight ? '' : '<i>' + esc(sub) + '</i>') + '</div>';
    });
    return '<div class="sky"></div><div class="wscroll"><div class="wmap' + (tight ? ' tight' : '') + '" style="height:' + Hc + 'px">' +
      '<svg class="upath" width="' + W + '" height="' + Hc + '" aria-hidden="true">' + path + '</svg>' + nodes + labels + '</div></div>';
  }

  /* ───────────────────────── la red de una unidad ───────────────────────── */
  // tres tamaños de dibujo según el zoom de la cámara: lejos, medio y cerca
  var TIER_SZ = { center: [41, 82, 123], zone: [29, 58, 87], concept: [11, 11, 22] };
  function tierFor(s) { return s < 0.45 ? 0 : s < 0.9 ? 1 : 2; }
  function suggested() { var r = CUR_U && nextFor(CUR_U); return r && r.n ? r.n : null; }
  function nodeEl(n, sprites) {
    var cls = 'nd nd-' + n.kind + (SEL === n ? ' sel' : '') + (HOT && (HOT.a === n.id || HOT.b === n.id) ? ' hot' : '');
    return '<button type="button" class="' + cls + '" data-act="node" data-id="' + n.id + '" aria-label="' + esc(n.kind === 'center' ? 'La idea central' : n.name) + '">' +
      sprites + (nodeDue(n) ? '<i class="due" aria-hidden="true"></i>' : '') + '</button>';
  }
  function netStageHtml(u) {
    var colors = u.zones.map(function (z) { return z.color; }), lit = !!S.rel[u.id], sug = suggested();
    var c = u.center, nodes = '', labels = '', edges = '', links = '', dueN = 0;
    nodes += nodeEl(c, ART.rose(colors, lit, 1, 't0') + ART.rose(colors, lit, 2, 't1') + ART.rose(colors, lit, 3, 't2'));
    labels += '<div class="nl nl-u' + (S.nv[c.id] ? '' : ' dim') + '" data-for="' + c.id + '">' + (S.nv[c.id] ? esc(u.idea) : 'La idea central') + '</div>';
    dueN += nodeDue(c);
    u.zones.forEach(function (z) {
      var zl = nodeLit(z), zm = medal(z), path = SEL && (SEL === z || SEL.zone === z), zc = zl ? z.color : 'fog';
      dueN += nodeDue(z);
      edges += '<line class="ed-s" data-a="' + c.id + '" data-b="' + z.id + '"/><line class="ed ' + (path ? 'hot' : zl ? 'c0' : 'fog') + '" data-a="' + c.id + '" data-b="' + z.id + '"/>';
      nodes += nodeEl(z, ART.zone(z.emb, zc, zm, sug === z, 1, 't0') + ART.zone(z.emb, zc, zm, sug === z, 2, 't1') + ART.zone(z.emb, zc, zm, sug === z, 3, 't2'));
      labels += '<div class="nl nl-z goth' + (zl ? '' : ' fog') + '" data-for="' + z.id + '">' + gt(z.name) + '</div>';
      z.concepts.forEach(function (cc) {
        var m = medal(cc), started = cStarted(cc), kind = sug === cc ? 'cur' : (!m && !started ? 'lock' : '');
        var a0 = cc.blocks[0] && cc.blocks[0].author;
        dueN += nodeDue(cc);
        edges += '<line class="ed-s" data-a="' + z.id + '" data-b="' + cc.id + '"/><line class="ed ' + (SEL === cc ? 'hot' : zl ? 'c1' : 'fog') + '" data-a="' + z.id + '" data-b="' + cc.id + '"/>';
        nodes += nodeEl(cc, ART.gem(zc, m, kind, 1, 't0 t1') + ART.gem(zc, m, kind, 2, 't2'));
        labels += '<div class="nl nl-c' + (m || started || sug === cc ? '' : ' dim') + (sug === cc ? ' cur' : '') + '" data-for="' + cc.id + '"><span class="s">' + esc(cc.short) + '</span>' +
          '<span class="f">' + esc(cc.name) + '<small>' + (a0 ? esc(a0.short || a0.name) + ' · ' : '') + MEDAL_N[m].toLowerCase() + '</small></span></div>';
      });
      z.links.forEach(function (q) { if (isRight(q)) links += '<path class="lk" data-a="' + q.ca.id + '" data-b="' + q.cb.id + '"/>'; });
    });
    if (HOT) links += '<path class="lk-s" data-a="' + HOT.a + '" data-b="' + HOT.b + '"/><path class="lk hot" data-a="' + HOT.a + '" data-b="' + HOT.b + '"/>';
    var chips = '<div class="depth" role="group" aria-label="Profundidad">' + [[1, 'General'], [2, 'Intermedio'], [3, 'Particular']].map(function (x) {
      return '<button type="button" data-act="lvl" data-l="' + x[0] + '" class="' + (LV === x[0] ? 'on' : '') + '" aria-pressed="' + (LV === x[0]) + '">' + x[1] + '</button>';
    }).join('') + '</div>';
    var corner = '';
    if (LV === 3 && SEL && SEL.kind === 'concept' && SEL.cards.length) {
      var cd = SEL.cards[0], cs = cardState(cd);
      corner = '<button type="button" class="cardbadge" data-act="card" data-id="' + cd.id + '">' + cardHtml(cd, 1, false) + '<span>' + (cs.revealed ? esc(cd.name) : 'Carta de autor') + '<br><b>' + cs.n + ' de ' + cd.concepts.length + '</b> en plata</span></button>';
    } else if (u.boss) {
      var B = S.boss[u.id], ready = unitExplored(u) || !!B, beaten = B && B.beaten;
      corner = '<button type="button" class="bossbadge' + (ready ? ' on' : '') + (beaten ? ' done' : '') + '" data-act="boss" data-u="' + u.id + '" aria-label="Jefe: ' + esc(u.boss.name) + '">' +
        bossThumb(u.boss.art, ready ? '' : 'dark') + '<span>' + (beaten ? 'Vencido' : ready ? 'Te espera' : 'Jefe') + '</span></button>';
    }
    var hud = dueN ? '<button type="button" class="hud" data-act="go-due"><i></i>' + plural(dueN, 'pregunta te espera', 'preguntas te esperan') + '</button>' : '';
    return '<div class="sky"></div><svg class="edges" aria-hidden="true">' + edges + links + '</svg><div class="nodes">' + nodes + '</div><div class="labels">' + labels + '</div>' + chips + hud + corner;
  }
  function estW(t) { return Math.min(122, t.length * 6.9); }
  function labelSide(c) {
    var s = Math.sin(c.a), co = Math.cos(c.a);
    if (s < -0.8 && co > -0.1) return 'up';
    if (s > 0.8 && co < 0.1) return 'down';
    return co > 0.25 ? 'right' : 'left';
  }
  var TOP_RES = 52, BOT_RES = 12;
  function camFor(lv, n, W, H) {
    var u = CUR_U, top = TOP_RES, bot = BOT_RES + (lv === 1 && u.boss && scrSize() !== 'full' ? 56 : 0), Ha = H - top - bot, cyOff = (top - bot) / 2;
    var pts;
    if (lv === 1 || !n) {
      pts = [u.center].concat(u.zones);
      u.zones.forEach(function (z) { pts = pts.concat(z.concepts); });
      var x0 = Infinity, x1 = -Infinity, y0 = Infinity, y1 = -Infinity;
      pts.forEach(function (p) { x0 = Math.min(x0, p.x); x1 = Math.max(x1, p.x); y0 = Math.min(y0, p.y); y1 = Math.max(y1, p.y); });
      var s1 = Math.min((W - 36) / (x1 - x0 + 24), (Ha - 30) / (y1 - y0 + 24), 0.95);
      return { x: (x0 + x1) / 2, y: (y0 + y1) / 2 - cyOff / s1, s: s1 };
    }
    if (lv === 2) {
      var z = n.kind === 'zone' ? n : n.zone;
      pts = [z].concat(z.concepts);
      var ax0 = Infinity, ax1 = -Infinity, ay0 = Infinity, ay1 = -Infinity;
      pts.forEach(function (p) { ax0 = Math.min(ax0, p.x); ax1 = Math.max(ax1, p.x); ay0 = Math.min(ay0, p.y); ay1 = Math.max(ay1, p.y); });
      var cx = (ax0 + ax1) / 2, cy = (ay0 + ay1) / 2, s = 1.35;
      for (var it = 0; it < 3; it++) {
        var lo = Infinity, hi = -Infinity;
        pts.forEach(function (p) {
          var sx = (p.x - cx) * s, half = p.kind === 'zone' ? 46 : 14, l = sx - half, r = sx + half;
          if (p.kind === 'concept') {
            var side = labelSide(p), w = estW(p.short) + 16;
            if (side === 'left') l = sx - w; else if (side === 'right') r = sx + w; else { l = Math.min(l, sx - w / 2); r = Math.max(r, sx + w / 2); }
          }
          lo = Math.min(lo, l); hi = Math.max(hi, r);
        });
        var span = hi - lo, need = W - 16;
        if (span > need) s *= need / span * 0.98;
        cx += ((lo + hi) / 2) / s;
      }
      var vs = (Ha - 56) / Math.max(1, (ay1 - ay0));
      s = Math.min(s, vs);
      return { x: cx, y: cy - cyOff / s, s: s };
    }
    var ss = 1.6;
    return { x: n.x - (W * 0.27 - W / 2) / ss, y: n.y - ((top + Ha * 0.4) - H / 2) / ss, s: ss };
  }

  var FIXED_OBS = null;   // las cajas fijas del escenario (profundidad, avisos), para no taparlas
  /* arrastrar el mapa para recorrerlo */
  var DRAG = null, JUST_DRAGGED = false;
  function netBounds() {
    var u = CUR_U, x0 = Infinity, x1 = -Infinity, y0 = Infinity, y1 = -Infinity;
    [u.center].concat(u.zones).concat(IDX.concepts.filter(function (c) { return c.unit === u; })).forEach(function (p) {
      x0 = Math.min(x0, p.x); x1 = Math.max(x1, p.x); y0 = Math.min(y0, p.y); y1 = Math.max(y1, p.y);
    });
    return [x0, y0, x1, y1];
  }
  function dragStart(e) {
    if (MODE !== 'unit' || (e.button != null && e.button > 0)) return;
    if (e.target.closest && e.target.closest('.depth, .hud, .bossbadge, .cardbadge')) return;
    DRAG = { id: e.pointerId, x: e.clientX, y: e.clientY, cam: { x: CAM.x, y: CAM.y, s: CAM.s }, moved: false, b: netBounds() };
  }
  function dragMove(e) {
    if (!DRAG || e.pointerId !== DRAG.id) return;
    var dx = e.clientX - DRAG.x, dy = e.clientY - DRAG.y;
    if (!DRAG.moved && Math.abs(dx) + Math.abs(dy) < 9) return;
    if (!DRAG.moved) { DRAG.moved = true; if (CAM_T) { cancelAnimationFrame(CAM_T); CAM_T = null; } var st = stageEl(); if (st) st.classList.add('dragging'); }
    var b = DRAG.b, m = 40;
    CAM = { x: Math.min(b[2] + m, Math.max(b[0] - m, DRAG.cam.x - dx / CAM.s)), y: Math.min(b[3] + m, Math.max(b[1] - m, DRAG.cam.y - dy / CAM.s)), s: CAM.s };
    layoutNet();
  }
  function dragEnd(e) {
    if (!DRAG || (e && e.pointerId !== DRAG.id)) return;
    var moved = DRAG.moved;
    DRAG = null;
    var st = stageEl();
    if (st) st.classList.remove('dragging');
    if (moved) { JUST_DRAGGED = true; setTimeout(function () { JUST_DRAGGED = false; }, 60); layoutNet(); }
  }
  document.addEventListener('pointerdown', function (e) { if (e.target.closest && e.target.closest('#stage.net')) dragStart(e); });
  document.addEventListener('pointermove', dragMove);
  document.addEventListener('pointerup', dragEnd);
  document.addEventListener('pointercancel', dragEnd);
  document.addEventListener('click', function (e) { if (JUST_DRAGGED) { e.stopPropagation(); e.preventDefault(); JUST_DRAGGED = false; } }, true);

  /* ubicar las etiquetas sin que se pisen: para cada una se prueban cuatro lados */
  function ovl(a, b) {
    var w = Math.min(a[2], b[2]) - Math.max(a[0], b[0]), h = Math.min(a[3], b[3]) - Math.max(a[1], b[1]);
    return w > 0 && h > 0 ? w * h : 0;
  }
  function outside(r, W, H) {
    var area = (r[2] - r[0]) * (r[3] - r[1]);
    var vw = Math.max(0, Math.min(r[2], W) - Math.max(r[0], 0)), vh = Math.max(0, Math.min(r[3], H) - Math.max(r[1], 0));
    return area - vw * vh;
  }
  function boxOf(el, stage) {
    if (!el) return null;
    var a = el.getBoundingClientRect(), s = stage.getBoundingClientRect();
    if (!a.width) return null;
    return [a.left - s.left - 4, a.top - s.top - 4, a.right - s.left + 4, a.bottom - s.top + 4];
  }
  function layoutNet() {
    var el = stageEl();
    if (!el || MODE !== 'unit') return;
    var W = el.clientWidth, H = el.clientHeight, tier = tierFor(CAM.s), moving = !!CAM_T || !!(DRAG && DRAG.moved);
    var P = function (x, y) { return [(x - CAM.x) * CAM.s + W / 2, (y - CAM.y) * CAM.s + H / 2]; };
    el.setAttribute('data-lv', LV);
    el.setAttribute('data-tier', tier);
    var pos = {}, obs = [];
    el.querySelectorAll('.nd').forEach(function (nd) {
      var n = IDX.node[nd.dataset.id], p = P(n.x, n.y), r = TIER_SZ[n.kind][tier] / 2 + (n.kind === 'concept' ? 2 : -2);
      pos[n.id] = p;
      nd.style.transform = 'translate(' + Math.round(p[0]) + 'px,' + Math.round(p[1]) + 'px)';
      obs.push({ id: n.id, r: [p[0] - r, p[1] - r, p[0] + r, p[1] + r] });
    });
    el.querySelectorAll('.edges line').forEach(function (ln) {
      var a = pos[ln.dataset.a], b = pos[ln.dataset.b];
      ln.setAttribute('x1', a[0]); ln.setAttribute('y1', a[1]); ln.setAttribute('x2', b[0]); ln.setAttribute('y2', b[1]);
    });
    el.querySelectorAll('.edges path').forEach(function (pt) {
      var a = pos[pt.dataset.a], b = pos[pt.dataset.b];
      var mx = (a[0] + b[0]) / 2, my = (a[1] + b[1]) / 2, dx = b[0] - a[0], dy = b[1] - a[1];
      pt.setAttribute('d', 'M' + a[0] + ' ' + a[1] + ' Q' + (mx - dy * 0.32) + ' ' + (my + dx * 0.32) + ' ' + b[0] + ' ' + b[1]);
    });
    if (!FIXED_OBS) {
      FIXED_OBS = [];
      ['.depth', '.hud', '.bossbadge', '.cardbadge'].forEach(function (sel) { var b = boxOf(el.querySelector(sel), el); if (b) FIXED_OBS.push({ id: sel, r: b }); });
    }
    obs = obs.concat(FIXED_OBS);
    var zf = zoneOf(SEL), items = [];
    el.querySelectorAll('.nl').forEach(function (lb) {
      var n = IDX.node[lb.dataset.for], show, focus = false;
      if (n.kind === 'center') show = LV === 1 && tier >= 1;
      else if (n.kind === 'zone') { show = true; lb.classList.toggle('dimz', LV > 1 && !!zf && n !== zf); }
      else { show = LV > 1 && zf === n.zone; focus = LV === 3 && SEL === n; lb.classList.toggle('focus', focus); }
      var pp = pos[n.id];
      if (show && (pp[0] < -8 || pp[0] > W + 8 || pp[1] < -8 || pp[1] > H + 8)) show = false;
      lb.style.display = show ? '' : 'none';
      if (!show) return;
      var key = tier + (focus ? 'f' : '');
      if (!lb._sz || lb._sz.k !== key) { lb.style.transform = 'translate(-9999px,0)'; lb._sz = { k: key, w: lb.offsetWidth, h: lb.offsetHeight }; }
      var pr = n.kind === 'center' ? 0 : focus ? 1 : n.kind === 'zone' ? 2 : 3;
      items.push({ lb: lb, n: n, w: lb._sz.w, h: lb._sz.h, pr: pr, focus: focus });
    });
    items.sort(function (a, b) { return a.pr - b.pr; });
    var placed = [];
    items.forEach(function (it) {
      var n = it.n, p = pos[n.id], r = TIER_SZ[n.kind][tier] / 2, w = it.w, h = it.h, g = n.kind === 'concept' ? 7 : 3;
      var C = {
        below: [p[0] - w / 2, p[1] + r + g], above: [p[0] - w / 2, p[1] - r - g - h],
        right: [p[0] + r + g + 2, p[1] - h / 2], left: [p[0] - r - g - 2 - w, p[1] - h / 2]
      };
      var order;
      if (n.kind === 'center') order = ['below', 'above'];
      else if (it.focus) order = ['right', 'left', 'below', 'above'];
      else if (n.kind === 'zone') order = Math.sin(n.a) > 0.3 ? ['below', 'above', 'right', 'left'] : ['above', 'below', 'right', 'left'];
      else {
        var sd = labelSide(n);
        order = sd === 'up' ? ['above', 'right', 'left', 'below'] : sd === 'down' ? ['below', 'right', 'left', 'above'] : sd === 'right' ? ['right', 'above', 'below', 'left'] : ['left', 'above', 'below', 'right'];
      }
      if (moving && it.lb._side && order.indexOf(it.lb._side) >= 0) order = [it.lb._side];
      var best = null, bs = Infinity;
      order.forEach(function (side, k) {
        var x = C[side][0], y = C[side][1], rc = [x, y, x + w, y + h], sc = k * 40 + outside(rc, W, H) * 3;
        obs.forEach(function (o) { if (o.id !== n.id) sc += ovl(rc, o.r); });
        var pad = [rc[0] - 7, rc[1] - 2, rc[2] + 7, rc[3] + 2];
        placed.forEach(function (q) { sc += ovl(pad, q) * 2; });
        if (sc < bs) { bs = sc; best = { side: side, rc: rc }; }
      });
      it.lb._side = best.side;
      placed.push(best.rc);
      it.lb.style.transform = 'translate(' + Math.round(best.rc[0]) + 'px,' + Math.round(best.rc[1]) + 'px)';
    });
  }
  function camTo(t, ms) {
    if (CAM_T) cancelAnimationFrame(CAM_T);
    CAM_T = null;
    var dur = ms == null ? 560 : ms;
    if (!dur || reduceMotion) { CAM = t; layoutNet(); return; }
    var from = { x: CAM.x, y: CAM.y, s: CAM.s }, t0 = performance.now();
    var step = function (tt) {
      var k = Math.min(1, (tt - t0) / dur), e = k < 0.5 ? 4 * k * k * k : 1 - Math.pow(-2 * k + 2, 3) / 2;
      var el = stageEl(), tg = el ? camFor(LV, SEL, el.clientWidth, el.clientHeight) : t;
      CAM = { x: from.x + (tg.x - from.x) * e, y: from.y + (tg.y - from.y) * e, s: from.s * Math.pow(tg.s / from.s, e) };
      CAM_T = k < 1 ? requestAnimationFrame(step) : null;
      layoutNet();
    };
    CAM_T = requestAnimationFrame(step);
  }
  function refit(anim) {
    var el = stageEl();
    if (!el || MODE !== 'unit') return;
    var t = camFor(LV, SEL, el.clientWidth, el.clientHeight);
    if (anim) camTo(t); else { CAM = t; layoutNet(); }
  }
  // elegir un nodo: la cámara baja al nivel que le corresponde
  function selectNode(n, keepVisit) {
    if (!keepVisit && V && !V.boss) endVisit(true);
    SEL = n;
    LV = !n ? 1 : n.kind === 'center' ? 1 : n.kind === 'zone' ? 2 : 3;
    if (n) S.at = { u: n.unit.id, n: n.id };
    renderDialog();
    renderStage();
    refit(true);
    sfx('pick');
  }

  /* ───────────────────────── visitas: lo que pasa en el cuadro de diálogo ───────────────────────── */
  // Explorar y repasar son lo mismo: ir a un nodo. Si tiene algo sin leer, se lee; después, preguntas.
  function kindFor(n) {
    if (n.kind === 'concept') return cExplored(n) ? 'practice' : 'explore';
    return S.nv[n.id] ? 'practice' : 'explore';
  }
  function qStep(q, ctx) { return { t: 'q', q: q.id, ctx: ctx }; }
  function pageSteps(b, mark) {
    return b.cards.map(function (cd, i) { return { t: 'page', c: cd.id, k: i + 1, n: b.cards.length, mark: mark && i === b.cards.length - 1 ? b.id : null }; });
  }
  function conceptSteps(c, kind) {
    var st = [];
    if (kind === 'read') { c.blocks.forEach(function (b) { st = st.concat(pageSteps(b, false)); }); return st; }
    if (kind === 'explore') {
      c.blocks.forEach(function (b) {
        if (S.bd[b.id]) return;
        var a = b.author;
        if (a && a.pre && S.pre[a.id] == null && !st.some(function (s) { return s.t === 'pre' && s.a === a.id; })) st.push({ t: 'pre', a: a.id });
        st = st.concat(pageSteps(b, true));
        b.qs.filter(function (q) { return q.tr === 1 && q.node === c; }).slice(0, 3).forEach(function (q) { st.push(qStep(q, 'check')); });
      });
      if (st.length) return st;
    }
    return pickQs(c, 5).map(function (q) { return qStep(q, 'node'); });
  }
  function newVisit(o) {
    return Object.assign({ node: null, kind: '', mode: 'node', steps: [], i: 0, cur: null, log: [], ev: [], pend: [], again: {}, anim: true }, o);
  }
  function startVisit(n, kind, via) {
    if (LT) ltStop();
    touchSession();
    kind = kind || kindFor(n);
    var v = newVisit({ node: n, kind: kind, via: via || '' });
    if (n.kind === 'concept') v.steps = conceptSteps(n, kind);
    else {
      if (!S.nv[n.id]) {
        S.nv[n.id] = now();
        v.pend = checkMedal(n);
        v.steps.push({ t: n.kind === 'zone' ? 'zintro' : 'uintro' });
        v.kind = 'explore';
      }
      v.steps = v.steps.concat(pickQs(n, 4).map(function (q) { return qStep(q, 'node'); }));
    }
    v.steps.push({ t: 'end' });
    V = v;
    S.at = { u: n.unit.id, n: n.id };
    save();
    if (SEL !== n) { SEL = n; LV = n.kind === 'center' ? 1 : n.kind === 'zone' ? 2 : 3; }
    stepEnter();
    renderStage(); refit(true);
    renderDialog();
  }
  function startPrologue() {
    var u0 = IDX.unit.u0;
    if (!u0 || !u0.ok) return;
    touchSession();
    var st = [], left = u0.blocks.filter(function (b) { return !S.bd[b.id]; });
    (left.length ? left : u0.blocks).forEach(function (b) {
      st = st.concat(pageSteps(b, true));
      b.qs.filter(function (q) { return q.tr === 1; }).slice(0, 2).forEach(function (q) { st.push(qStep(q, 'check')); });
    });
    V = newVisit({ mode: 'prologue', steps: st.concat([{ t: 'end' }]) });
    renderDialog();
  }
  var MIX_T = { rev: 'Repaso mezclado', trap: 'Trampas', sim: 'Simulacro' };
  function startMix(mode) {
    var qs = [];
    if (mode === 'rev') {
      qs = dueAll().sort(byPrio).slice(0, 12);
      if (qs.length < 8) {
        var more = IDX.qs.filter(function (q) { return avail(q) && qs.indexOf(q) < 0 && q.unit && q.unit.zones.length; }).sort(byPrio);
        qs = qs.concat(more.slice(0, 10 - qs.length));
      }
      qs = interleave(qs);
    } else if (mode === 'trap') qs = interleave(trapsOpen());
    else if (mode === 'sim') {
      var bq = [];
      IDX.units.forEach(function (u) { if (u.boss && u.zones.some(function (z) { return z.concepts.some(cExplored); })) bq = bq.concat(u.boss.qs); });
      var gq = IDX.qs.filter(function (q) { return avail(q) && (q.def || q.k === 'idea' || q.gen === 'zi' || q.gen === 'ui'); });
      qs = shuffle(bq.concat(gq)).slice(0, 14);
    }
    if (!qs.length) { toast(mode === 'trap' ? 'No tenés trampas abiertas.' : 'Todavía no hay preguntas para esto: primero explorá.'); return; }
    if (LT) ltStop();
    closeSheet();
    touchSession();
    V = newVisit({ mode: 'mix', kind: mode, steps: qs.map(function (q) { return qStep(q, 'mix'); }).concat([{ t: 'end' }]) });
    if (MODE !== 'units') { MODE = 'units'; render(); } else { renderStage(); renderDialog(); }
  }
  function curStep() { return V && V.steps[V.i]; }
  // al entrar en un paso: la conexión de la pregunta se enciende en el mapa
  function stepEnter() {
    var s = curStep();
    var q = s && s.t === 'q' ? IDX.q[s.q] : null;
    HOT = q && q.link ? { a: q.ca.id, b: q.cb.id } : null;
  }
  function vNext() {
    if (!V) return;
    var s = curStep();
    if (s && s.t === 'page' && s.mark && !S.bd[s.mark]) {
      S.bd[s.mark] = now();
      var b = IDX.block[s.mark];
      var ev = b.concept ? checkMedal(b.concept) : [];
      if (ev.length) { V.pend = V.pend.concat(ev); V.ev = V.ev.concat(ev); sfx('medal'); }
      save();
    }
    if (s && s.t === 'pre' && S.pre[s.a] == null) S.pre[s.a] = -1;
    if (V.boss && s && s.t === 'q' && (V.boss.hp <= 0 || V.boss.hearts <= 0)) {
      for (var j = V.i + 1; j < V.steps.length; j++) if (V.steps[j].t === 'bend') { V.i = j - 1; break; }
    }
    V.i++; V.cur = null; V.anim = true;
    if (V.boss) V.boss.fx = null;
    if (V.i >= V.steps.length) { endVisit(); return; }
    var nx = curStep();
    if (nx.t === 'end' && V.mode === 'prologue' && !S.ud.u0) { S.ud.u0 = now(); save(); if (MODE === 'units') renderStage(); }
    stepEnter();
    if (MODE === 'unit') { renderStage(); layoutNet(); }
    if (MODE === 'units' && V.mode === 'mix') renderStage();
    renderDialog();
  }
  function endVisit(quiet) {
    var was = V;
    V = null; HOT = null;
    if (quiet) return;
    if (was && was.boss) { MODE = was.boss.u === 'final' ? 'units' : 'unit'; render(); return; }
    if (MODE === 'unit') { renderStage(); layoutNet(); }
    else if (MODE === 'units') renderStage();
    renderDialog();
  }

  /* respuesta confirmada */
  function confirmAnswer(sure) {
    var s = curStep(), q = s && IDX.q[s.q], c = V && V.cur;
    if (!q || !c || c.done || !complete(q, c)) return;
    var g = grade(q, c);
    var res = g === 'right' ? (sure ? 'ok' : 'doubt') : g === 'almost' ? 'almost' : (sure ? 'trap' : 'wrong');
    touchSession();
    record(q, res);
    c.done = true; c.res = res;
    c.ev = q.node ? checkMedal(q.node) : [];
    if (c.ev.length) { V.ev = V.ev.concat(c.ev); sfx('medal'); }
    V.log.push({ q: q.id, res: res });
    if (V.boss) {
      var B = V.boss, dmg = 0, lost = 0;
      if (res === 'ok') dmg = B.full; else if (res === 'doubt') dmg = Math.round(B.full / 2); else if (res === 'almost') dmg = Math.round(B.full / 4);
      else lost = res === 'trap' ? 2 : 1;
      B.hp = Math.max(0, B.hp - dmg); B.hearts = Math.max(0, B.hearts - lost); B.n++;
      B.fx = { dmg: dmg, lost: lost, crit: res === 'ok' };
      c.fx = B.fx;
      sfx(lost ? 'bad' : res === 'ok' ? 'crit' : 'hit');
    } else if (!c.ev.length) sfx(res === 'ok' || res === 'doubt' ? 'ok' : res === 'almost' ? 'hit' : 'bad');
    // lo que no salió vuelve una vez antes de terminar
    if (!V.boss && res !== 'ok' && res !== 'doubt' && !V.again[q.id]) {
      V.again[q.id] = 1;
      var endAt = V.steps.length - 1;
      V.steps.splice(endAt, 0, { t: 'q', q: q.id, ctx: s.ctx, again: true });
    }
    save();
    if (V.boss) { bossHitFx(c.fx); }
    if (MODE === 'unit') { renderStage(); layoutNet(); }
    renderDialog(true);
    var fb = $('#dlg .fb');
    if (fb && fb.scrollIntoView) setTimeout(function () { fb.scrollIntoView({ behavior: reduceMotion ? 'auto' : 'smooth', block: 'nearest' }); }, 60);
  }

  /* ───────────────────────── vistas del cuadro de diálogo ───────────────────────── */
  function dh(icon, title, sub, tag, tagCls, gothic, close) {
    return '<div class="dh"><span class="dh-ic">' + icon + '</span><div class="tt"><b class="' + (gothic ? 'goth g' : '') + '">' + title + '</b>' + (sub ? '<small>' + sub + '</small>' : '') + '</div>' +
      (tag ? '<span class="tag ' + (tagCls || '') + '">' + tag + '</span>' : '') +
      (close ? '<button type="button" class="dh-x" data-act="' + close + '" aria-label="Cerrar">' + pic('x') + '</button>' : '') + '</div>';
  }
  var LV_TAG = { center: ['General', ''], zone: ['Intermedio', 'k2'], concept: ['Particular', 'k3'] };
  function nodeTitle(n) { return n.kind === 'center' ? 'La idea central' : esc(n.name); }
  function nodeSub(n) {
    if (n.kind === 'center') return wtitle(n.unit) + ' · lo general';
    if (n.kind === 'zone') return 'Zona del ' + wtitle(n.unit) + ' · lo intermedio';
    var a = n.blocks[0] && n.blocks[0].author;
    return esc(n.zone.name) + (a ? ' · ' + esc(a.short || a.name) : '');
  }
  function nodeHead(n, sub, close) {
    var t = LV_TAG[n.kind];
    return dh(nodeIcon(n, n.kind === 'concept' ? 2 : 1, ''), nodeTitle(n), sub != null ? sub : nodeSub(n), t[0], t[1], n.kind === 'zone', close);
  }
  function zoneOf(n) { return !n ? null : n.kind === 'zone' ? n : n.kind === 'concept' ? n.zone : null; }
  function medalLine(n) {
    var m = medal(n);
    if (!m) return n.kind === 'concept' ? (cStarted(n) ? 'Empezado: te falta leer una parte.' : 'Sin explorar.') : 'Sin explorar.';
    if (m === 1) { var k = toSilver(n); return k ? 'Bronce. Para la plata: ' + plural(k, 'pregunta', 'preguntas') + ' por acertar.' : 'Bronce.'; }
    if (m === 2) { var g = toGold(n); return 'Plata. ' + (g.length && g.every(rightToday) ? 'El oro se juega otro día.' : 'Para el oro: ' + plural(g.length, 'pregunta', 'preguntas') + ' otro día.'); }
    return 'Oro.';
  }
  function mChip(m) { return '<em class="mch m' + m + '">' + MEDAL_N[m] + '</em>'; }

  // tarjeta del mapa de unidades
  var SHOWN_NEXT = null;   // la sugerencia que muestra el botón «Seguir» en pantalla
  function unitsCardView() {
    var all = allCounts(), r = globalNext(), due = dueAll().length;
    SHOWN_NEXT = r;
    var body = '<div class="tally">' + [1, 2, 3].map(function (k) { return '<span class="m' + k + '">' + ART.gem('fog', k, '', 2) + '<b>' + all[k] + '</b><i>' + MEDAL_N[k] + '</i></span>'; }).join('') +
      '<span class="of">de ' + all[0] + ' conceptos</span></div>';
    if (r) body += '<p class="dt">' + (r.prologue ? 'Empezá por el prólogo: cuatro tarjetas para ubicarte.' : r.final ? 'Tenés las cuatro reliquias: la torre final está abierta.' :
      r.boss ? esc(r.u.boss.name) + ' te espera en el ' + wtitle(r.u) + '.' : r.type === 'due' ? 'Lo que te espera: ' + plural(nodeDue(r.n), 'pregunta', 'preguntas') + ' en «' + esc(nextLabel(r)) + '».' :
        'Seguís en el ' + wtitle(r.u) + ': ' + esc(nextLabel(r)) + '.') + '</p>';
    else body += '<p class="dt">Todo al día. Tocá un mundo para recorrer su red.</p>';
    if (due) body += '<p class="dnote"><i class="dot"></i>' + plural(due, 'pregunta te espera', 'preguntas te esperan') + ' en el mapa.</p>';
    if (!isStandalone() && isTouch() && !S.tips.inst) {
      body += '<div class="install">' + '<b>Instalala en tu celu.</b> ' + (deferredInstall ? 'Queda como una app más y funciona sin internet.' :
        isIOS() ? 'En Safari: Compartir y después «Agregar a inicio».' : 'En Chrome: menú ⋮ y «Instalar app».') +
        '<span class="install-b">' + (deferredInstall ? '<button type="button" class="lnk" data-act="install">Instalar</button>' : '') + '<button type="button" class="lnk" data-act="install-ok">Entendido</button></span></div>';
    }
    return {
      head: dh(ART.emblem('book', 2), 'Tu recorrido', 'Bronce: explorado · plata: todo acertado · oro: acertado otro día', '', '', false),
      body: body,
      foot: '<button type="button" class="b" data-act="more">Más práctica</button>' + (r ? '<button type="button" class="b p" data-act="go-next">' + (r.prologue ? 'Empezar' : 'Seguir') + '</button>' : ''),
      size: 'compact'
    };
  }
  // tarjeta de la unidad abierta, sin nodo elegido
  function unitCardView(u) {
    var k = unitCounts(u), r = nextFor(u), B = S.boss[u.id];
    SHOWN_NEXT = r;
    var body = '<p class="dq">' + esc(u.meta.title) + '</p>';
    if (S.nv[u.center.id]) body += '<p class="dt idea">' + esc(u.idea) + '</p>';
    body += '<div class="tally">' + [1, 2, 3].map(function (m) { return '<span class="m' + m + '">' + ART.gem(u.zones[0].color, m, '', 2) + '<b>' + k[m] + '</b><i>' + MEDAL_N[m] + '</i></span>'; }).join('') +
      '<span class="of">de ' + k[0] + '</span></div>';
    var cnt = 0; [u.center].concat(u.zones).concat(IDX.concepts.filter(function (c) { return c.unit === u; })).forEach(function (n) { cnt += nodeDue(n); });
    if (cnt) body += '<p class="dnote"><i class="dot"></i>' + plural(cnt, 'pregunta te espera', 'preguntas te esperan') + ' en esta red.</p>';
    if (u.boss) body += '<p class="dnote">' + (B && B.beaten ? 'Venciste ' + esc(aName(u.boss.name)) + '. Su reliquia: ' + esc(OVO.relics[u.id].name) + '.' :
      B ? 'Le sacaste ' + B.best + ' de vida ' + esc(aName(u.boss.name)) + '. Espera la revancha.' : unitExplored(u) ? esc(u.boss.name) + ' te espera.' : 'El jefe aparece cuando explores todos los conceptos.') + '</p>';
    var foot = r ? '<button type="button" class="b p" data-act="go-next">' + (r.boss ? 'Al jefe' : 'Seguir: ' + esc(nextLabel(r))) + '</button>' :
      '<button type="button" class="b" data-act="home">Volver al mapa</button>';
    return { head: dh(ART.rose(u.zones.map(function (z) { return z.color; }), !!S.rel[u.id], 1), wtitle(u), esc(u.idea), 'General', '', true), body: body, foot: foot, size: 'compact' };
  }
  // tarjeta de un nodo elegido
  function nodeCardView(n) {
    var body = '', foot = '', explored = nodeOpen(n);
    if (n.kind === 'center') {
      var u = n.unit;
      body += '<p class="dq">' + esc(u.meta.title) + '</p>' + (S.nv[n.id] ? '<p class="dt idea">' + esc(u.idea) + '</p>' : '<p class="dt dim">Lo general de la unidad: su idea central y cómo se conectan sus zonas.</p>');
      body += '<div class="nlist">' + u.zones.map(function (z) {
        return '<button type="button" class="nrow" data-act="node" data-id="' + z.id + '">' + nodeIcon(z, 1) + '<span><b class="goth">' + gt(z.name) + '</b><i>' + (S.nv[z.id] ? esc(z.idea) : 'Sin explorar') + '</i></span>' + mChip(medal(z)) + '</button>';
      }).join('') + '</div>';
    } else if (n.kind === 'zone') {
      body += S.nv[n.id] ? '<p class="dt idea">' + esc(n.idea) + '</p>' : '<p class="dt dim">Una zona nueva: al explorarla vas a ver la idea que une a sus conceptos.</p>';
      var lk = n.links.filter(isRight).length;
      body += '<div class="nlist">' + n.concepts.map(function (c) {
        var m = medal(c);
        return '<button type="button" class="nrow" data-act="node" data-id="' + c.id + '">' + ART.gem(n.color, m, m || cStarted(c) ? '' : 'lock', 2) + '<span><b>' + esc(c.name) + '</b></span>' + mChip(m) + '</button>';
      }).join('') + '</div>';
      if (n.links.length) body += '<p class="dnote">' + pic('links') + ' Conexiones dibujadas: ' + lk + ' de ' + n.links.length + '. Aparecen cuando explorás los dos conceptos que unen.</p>';
    } else {
      var right = n.qs.filter(isRight).length;
      body += '<div class="nblocks">' + n.blocks.map(function (b) {
        return '<div class="nb">' + (b.star ? '<span class="st">★</span>' : '') + '<span>' + esc(b.title) + '</span><b>' + (S.bd[b.id] ? 'Leído' : 'Sin leer') + '</b></div>';
      }).join('') + '</div>';
      if (explored) body += '<p class="dnote">' + right + ' de ' + n.qs.length + ' preguntas acertadas en su último intento.</p>';
      n.cards.forEach(function (cd) {
        var cs = cardState(cd);
        body += '<button type="button" class="ncard" data-act="card" data-id="' + cd.id + '">' + cardHtml(cd, 1, false) + '<span><b>' + (cs.revealed ? 'Carta de ' + esc(cd.name) : 'Carta de autor sin revelar') + '</b><i>' +
          cs.n + ' de ' + cd.concepts.length + ' conceptos en plata' + (cs.revealed ? '' : ': con todos en plata se revela') + '.</i></span></button>';
      });
    }
    body = '<p class="mline m' + medal(n) + '">' + esc(medalLine(n)) + '</p>' + body;
    var due = nodeDue(n);
    if (due) body += '<p class="dnote"><i class="dot"></i>' + plural(due, 'pregunta te espera', 'preguntas te esperan') + ' acá.</p>';
    if (n.kind === 'concept') {
      foot = explored ? '<button type="button" class="b" data-act="visit" data-k="read">Releer</button><button type="button" class="b p" data-act="visit" data-k="practice">Practicar</button>' :
        '<button type="button" class="b p" data-act="visit" data-k="explore">' + (cStarted(n) ? 'Seguir leyendo' : 'Explorar') + '</button>';
    } else {
      foot = '<button type="button" class="b p" data-act="visit">' + (S.nv[n.id] ? 'Practicar' : 'Explorar') + '</button>';
    }
    return { head: nodeHead(n), body: body, foot: foot, size: 'compact' };
  }

  function preView(s) {
    var a = IDX.author[s.a], pre = a.pre, cp = V.cur || (V.cur = { pre: S.pre[a.id] != null && S.pre[a.id] >= 0 ? S.pre[a.id] : -1 }), picked = cp.pre >= 0;
    var h = '<div class="kicker"><span class="pill">Apuesta</span><span class="pill neutral">Antes de leer a ' + esc(a.short || a.name) + '</span></div><p class="q-prompt">' + esc(pre.q) + '</p>' +
      '<div class="opts" role="group">' + pre.o.map(function (o, i) {
        var ok = o.charAt(0) === '*', cls = 'opt', mark = false;
        if (picked) { if (ok) { cls += ' good'; mark = true; } else if (cp.pre === i) { cls += ' bad'; mark = true; } else cls += ' dim'; }
        return '<button type="button" class="' + cls + '" data-act="pre" data-i="' + i + '" ' + (picked ? 'disabled' : '') + '>' + mk(mark) + '<span>' + esc(o.replace(/^\*/, '')) + '</span></button>';
      }).join('') + '</div>' +
      (picked ? '<div class="fb fb-plain"><p class="x">' + esc(pre.x) + '</p></div>' : '<p class="q-sub">No cuenta para las medallas: intentar responder antes de leer ayuda a retener.</p>');
    return { body: h, foot: '<button type="button" class="b' + (picked ? ' p' : '') + '" data-act="next">' + (picked ? 'A leer' : 'Saltar') + '</button>' };
  }
  function pageView(s) {
    var cd = IDX.card[s.c], b = cd.block;
    var h = '<div class="kicker">' + (b.star ? '<span class="pill star">' + pic('star') + 'Prioridad</span>' : '') +
      (b.concept && b.title !== b.concept.name ? '<span class="pill neutral">' + esc(b.title) + '</span>' : '') + '</div>' +
      '<article class="read">' + renderEls(cd.els) + '</article>';
    var nx = V.steps[V.i + 1], toQ = nx && nx.t === 'q';
    return { body: h, foot: '<span class="pg">' + s.k + ' / ' + s.n + '</span><button type="button" class="b p" data-act="next">' + (toQ && s.k === s.n ? 'A las preguntas' : 'Seguir') + '</button>',
      sub: (b.author ? esc(b.author.short || b.author.name) + ' · ' : '') + 'resumen, pág. ' + b.p };
  }
  function qView(s) {
    var q = IDX.q[s.q];
    if (!V.cur || V.cur.qid !== q.id) V.cur = initCur(q);
    var c = V.cur;
    var h = '<div class="kicker"><span class="pill">' + esc(kindLabel(q)) + '</span>' + (q.star && !q.boss ? '<span class="pill star">' + pic('star') + '</span>' : '') +
      (s.again ? '<span class="pill neutral">Otra vez</span>' : '') + (s.ctx === 'check' ? '<span class="pill neutral">Control</span>' : '') + '</div>' +
      '<p class="q-prompt">' + esc(q.q) + '</p>' + qBody(q, c) + (c.done ? fbHtml(q, c, s) : '');
    var foot;
    if (!c.done) {
      var okc = complete(q, c);
      foot = '<button type="button" class="b" data-act="conf" data-v="doubt" ' + (okc ? '' : 'disabled') + '>Dudando</button>' +
        '<button type="button" class="b p" data-act="conf" data-v="sure" ' + (okc ? '' : 'disabled') + '>Seguro</button>';
    } else {
      foot = (q.block ? '<button type="button" class="b" data-act="see-card">Ver tarjeta</button>' : '') + '<button type="button" class="b p" data-act="next">Seguir</button>';
    }
    return { body: h, foot: foot };
  }
  function introView(s) {
    var n = V.node, u = n.unit, h = evHtml(V.pend);
    if (s.t === 'zintro') {
      h += '<div class="idea-box"><small>La idea de esta zona</small><div>' + esc(n.idea) + '</div></div>' +
        '<p class="dsec">Sus conceptos</p><div class="nlist">' + n.concepts.map(function (c) {
          return '<div class="nrow static">' + ART.gem(n.color, medal(c), '', 2) + '<span><b>' + esc(c.name) + '</b></span></div>';
        }).join('') + '</div><p class="dnote">Ahora, unas preguntas sobre lo que une a la zona. Después, tocá un concepto para leerlo.</p>';
    } else {
      h += '<p class="dq">' + esc(u.meta.title) + '</p><div class="idea-box"><small>La idea central</small><div>' + esc(u.idea) + '</div></div>' +
        '<p class="dt">' + esc(u.meta.text) + '</p><p class="dsec">Sus zonas</p><div class="nlist">' + u.zones.map(function (z) {
          return '<div class="nrow static">' + nodeIcon(z, 1) + '<span><b class="goth">' + gt(z.name) + '</b></span></div>';
        }).join('') + '</div>';
    }
    V.pend = [];
    return { body: h, foot: '<button type="button" class="b p" data-act="next">Seguir</button>' };
  }
  function endView() {
    var L = V.log, right = 0, traps = 0;
    L.forEach(function (e) { if (e.res === 'ok' || e.res === 'doubt') right++; if (e.res === 'trap') traps++; });
    var h = evHtml(V.pend);
    V.pend = [];
    if (L.length) h += '<p class="dt"><b>' + right + ' de ' + L.length + '</b> correctas' + (traps ? ', ' + plural(traps, 'trampa nueva', 'trampas nuevas') : '') + '.</p>';
    else if (V.mode === 'prologue') h += '<p class="dt">Listo el prólogo. Ya sabés qué priorizar: sigue el Mundo I.</p>';
    else h += '<p class="dt">Lectura terminada.</p>';
    var gained = V.ev.filter(function (e) { return e.medal || e.card; });
    if (gained.length) h += '<p class="dsec">Lo que ganaste</p>' + evHtml(gained);
    if (V.node) h += '<p class="mline m' + medal(V.node) + '">' + esc(medalLine(V.node)) + '</p>';
    h += '<p class="rule">Lo que acertaste hoy vuelve a contar otro día: así se gana el oro.</p>';
    var deep = V.kind === 'practice' || V.via === 'silver' || V.via === 'due';
    var r = V.mode === 'node' && CUR_U ? (nextFor(CUR_U, !deep) || globalNext()) : globalNext();
    SHOWN_NEXT = r;
    var nxt = r ? '<button type="button" class="b p" data-act="go-next">' + (r.boss ? 'Al jefe' : r.final ? 'A la torre' : 'Seguir: ' + esc(nextLabel(r))) + '</button>' : '';
    return { body: h, foot: '<button type="button" class="b" data-act="close-visit">' + (V.mode === 'node' ? 'Ver la red' : 'Cerrar') + '</button>' + nxt };
  }
  function visitView() {
    var s = curStep(), v;
    if (s.t === 'pre') v = preView(s);
    else if (s.t === 'page') v = pageView(s);
    else if (s.t === 'q') v = qView(s);
    else if (s.t === 'zintro' || s.t === 'uintro') v = introView(s);
    else v = endView();
    var head;
    var x = s.t === 'end' ? '' : 'close-visit';
    if (V.mode === 'node') head = nodeHead(V.node, s.t === 'page' ? v.sub : s.t === 'end' ? 'Listo' : null, x);
    else if (V.mode === 'prologue') {
      var b = s.t === 'page' ? IDX.card[s.c].block : s.t === 'q' ? IDX.q[s.q].block : null;
      head = dh(ART.emblem('book', 2), 'Prólogo', b ? esc(b.title) : 'Antes de empezar', '', '', false, x);
    } else {
      var q = s.t === 'q' ? IDX.q[s.q] : null, n = q && q.node;
      head = dh(n ? nodeIcon(n, n.kind === 'concept' ? 2 : 1) : pic('sword'), esc(MIX_T[V.kind] || 'Repaso'), q ? (n ? (n.kind === 'center' ? 'La idea central' : esc(n.name)) + ' · ' : '') + wtitle(q.unit) : 'Listo', '', '', false, x);
    }
    if (s.t !== 'end' && s.t !== 'zintro' && s.t !== 'uintro' && V.pend.length) { v.body = evHtml(V.pend) + v.body; V.pend = []; }
    v.head = head; v.size = 'full';
    return v;
  }
  function dialogView() {
    if (LT) return ltView();
    if (V && V.boss) return bossView();
    if (V) return visitView();
    if (MODE === 'units') return unitsCardView();
    if (MODE === 'unit') return SEL ? nodeCardView(SEL) : unitCardView(CUR_U);
    return { head: '', body: '', foot: '' };
  }
  function renderDialog(keep) {
    var el = document.getElementById('dlg');
    if (!el) return;
    var db = el.querySelector('.db'), top = keep && db ? db.scrollTop : 0;
    var v = dialogView(), anim = V ? V.anim : true;
    if (V) V.anim = false;
    el.innerHTML = (v.head || '') + '<div class="db"><div class="db-in' + (anim && !keep ? ' step-anim' : '') + '">' + v.body + '</div></div>' + (v.foot ? '<div class="df">' + v.foot + '</div>' : '');
    var scr = document.getElementById('scr');
    if (scr && v.size) {
      var prev = scr.getAttribute('data-size');
      scr.setAttribute('data-size', v.size);
      if (prev !== v.size && MODE === 'units') renderStage();
    }
    goth(el);
    var nb = el.querySelector('.db');
    if (nb) nb.scrollTop = top;
    syncHistory();
  }

  /* ───────────────────────── jefes: la batalla ocupa el mismo escenario ───────────────────────── */
  function bossOf(uid) { return uid === 'final' ? IDX.final : IDX.unit[uid].boss; }
  function bossReady(uid) {
    if (uid === 'final') return relicsOwned() >= 4;
    var u = IDX.unit[uid];
    return !!u.boss && (unitExplored(u) || !!S.boss[uid]);
  }
  function finalPick() {
    var per = OVO.finalBoss.perUnit || 3, r = [];
    IDX.units.forEach(function (u) {
      if (!u.boss) return;
      r = r.concat(shuffle(u.boss.qs).slice(0, per));
      var idea = shuffle(u.qs.filter(function (q) { return q.k === 'idea' || q.gen === 'ui' || q.gen === 'zi'; }))[0];
      if (idea) r.push(idea);
    });
    return shuffle(r);
  }
  function startBoss(uid) {
    if (!bossReady(uid)) {
      toast(uid === 'final' ? 'La torre se abre con las cuatro reliquias.' : 'El jefe aparece cuando explores todos los conceptos del ' + wtitle(IDX.unit[uid]) + '.');
      return;
    }
    if (LT) ltStop();
    closeSheet();
    touchSession();
    var b = bossOf(uid), qs = uid === 'final' ? finalPick() : shuffle(b.qs), n = qs.length;
    V = newVisit({ mode: 'boss', boss: { u: uid, b: b, hp: 100, max: 100, hearts: 3, n: 0, total: n, full: Math.ceil(100 / Math.ceil(n * 0.7)), fx: null, out: null, ko: false },
      steps: [{ t: 'bintro' }].concat(qs.map(function (q) { return qStep(q, 'boss'); })).concat([{ t: 'bend' }]) });
    if (uid !== 'final') CUR_U = IDX.unit[uid];
    MODE = 'boss';
    render();
  }
  function bossExit() {
    var u = V && V.boss ? V.boss.u : null;
    V = null; HOT = null;
    MODE = !u || u === 'final' ? 'units' : 'unit';
    render();
  }
  function bossStageHtml() {
    var B = V.boss, b = B.b, bv = bossArtView(b.art), rel = OVO.relics[B.u];
    var to = Math.max(0, B.hp) / B.max * 100;
    if (B.ko) {
      return '<div class="arena dead" style="--focus:' + bv.focus + '"><div class="relic-rise on">' + relicImg(rel, 3) + '</div></div>' +
        '<div class="bhp"><div class="hp-l"><b class="bname">' + esc(b.name) + '</b><div class="hpbar"><i style="width:0%"></i></div></div><div class="hearts">' + hearts(B.hearts) + '</div></div>';
    }
    return '<div class="arena enter' + (B.out === 'lose' ? ' won' : '') + '" style="--focus:' + bv.focus + '">' +
      '<div class="bwrap"><img class="bimg" src="img/jefes/' + b.art + '.webp" alt="" draggable="false"></div>' +
      '<canvas class="kocanvas" aria-hidden="true"></canvas><div class="fxl" aria-hidden="true"></div></div>' +
      '<div class="bhp"><div class="hp-l"><b class="bname">' + esc(b.name) + '</b><div class="hpbar"><i style="width:' + to + '%"></i></div></div>' +
      '<div class="hearts" aria-label="Te quedan ' + B.hearts + ' corazones">' + hearts(B.hearts) + '</div></div>';
  }
  function bossHud(lostNow) {
    var B = V && V.boss;
    if (!B) return;
    var bar = $('#stage .hpbar i'), hs = $('#stage .hearts');
    if (bar) bar.style.width = Math.max(0, B.hp) / B.max * 100 + '%';
    if (hs) {
      hs.innerHTML = hearts(B.hearts + (lostNow || 0));
      hs.setAttribute('aria-label', 'Te quedan ' + B.hearts + ' corazones');
      if (lostNow) setTimeout(function () {
        var imgs = hs.querySelectorAll('img');
        for (var i = B.hearts; i < B.hearts + lostNow && i < imgs.length; i++) imgs[i].classList.add('lose');
        setTimeout(function () { hs.innerHTML = hearts(B.hearts); }, 650);
      }, 380);
    }
  }
  // una vez que la animación termina, la capa de efectos se limpia sola
  function fxAdd(html, ms) {
    var fx = $('#stage .fxl');
    if (!fx) return;
    var w = document.createElement('div');
    w.className = 'fxg';
    w.innerHTML = html;
    fx.appendChild(w);
    setTimeout(function () { w.remove(); }, ms || 1400);
  }
  function retrigger(el, cls) { if (!el) return; el.classList.remove(cls); void el.offsetWidth; el.classList.add(cls); }
  function focusXY() {
    var ar = $('#stage .arena');
    var f = ((ar && ar.style.getPropertyValue('--focus')) || '50% 40%').trim().split(/\s+/).map(parseFloat);
    return { x: f[0], y: Math.min(70, Math.max(30, f[1] + 18)) };
  }
  function sparks(n, x, y) {
    var h = '';
    for (var i = 0; i < n; i++) {
      var a = Math.random() * Math.PI * 2, d = 40 + Math.random() * 70;
      h += '<i class="spark" style="left:' + x + '%;top:' + y + '%;--dx:' + Math.round(Math.cos(a) * d) + 'px;--dy:' + Math.round(Math.sin(a) * d) + 'px;animation-delay:' + Math.round(Math.random() * 90) + 'ms"></i>';
    }
    return h;
  }
  // golpe al jefe: destello, retroceso, tajo, chispas y el daño
  function fxHit(dmg, crit) {
    var ar = $('#stage .arena');
    if (!ar) return;
    ar.classList.remove('enter');
    retrigger(ar, 'hit');
    var p = focusXY();
    fxAdd('<i class="slash' + (crit ? ' crit' : '') + '"></i>' + sparks(crit ? 14 : 8, p.x, p.y) +
      '<b class="dmg' + (crit ? ' crit' : '') + '" style="left:' + Math.min(72, p.x + 12) + '%;top:' + Math.max(14, p.y - 22) + '%">−' + dmg + '</b>', 1300);
    bossHud(0);
  }
  // ataque del jefe: se agazapa, embiste hacia vos, zarpazo y destello rojo
  function fxAtk(lost) {
    var ar = $('#stage .arena'), stg = stageEl();
    if (!ar) return;
    ar.classList.remove('enter');
    retrigger(ar, 'atk');
    fxAdd('<i class="claws"><s></s><s></s><s></s></i><i class="redflash"></i>', 1200);
    setTimeout(function () { retrigger(stg, 'shake'); }, 330);
    bossHud(lost);
  }
  // la caída: la imagen se congela, se apaga y se deshace en ceniza; queda la reliquia
  function fxKO(done) {
    var ar = $('#stage .arena'), img = ar && $('.bimg', ar), cv = ar && $('.kocanvas', ar);
    if (!ar || !img || !cv) { if (done) done(); return; }
    var W = ar.clientWidth, H = ar.clientHeight, dpr = Math.min(2, window.devicePixelRatio || 1);
    cv.width = Math.round(W * dpr); cv.height = Math.round(H * dpr);
    var ctx = cv.getContext('2d');
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    var iw = img.naturalWidth || 768, ih = img.naturalHeight || 768, sc = Math.max(W / iw, H / ih), dw = iw * sc, dhh = ih * sc;
    var f = ((ar.style.getPropertyValue('--focus')) || '50% 40%').trim().split(/\s+/).map(parseFloat);
    try { ctx.drawImage(img, (W - dw) * f[0] / 100, (H - dhh) * f[1] / 100, dw, dhh); } catch (e) { /* sin lienzo: igual se apaga */ }
    ar.classList.add('ko');
    var B = 6, cols = Math.ceil(W / B), rows = Math.ceil(H / B), cells = [];
    for (var y = 0; y < rows; y++) for (var x = 0; x < cols; x++) cells.push({ x: x, y: y, t: (rows - y) / rows * 0.65 + Math.random() * 0.35 });
    cells.sort(function (a, b) { return a.t - b.t; });
    var t0 = performance.now(), hold = 650, dur = reduceMotion ? 1 : 1500, k0 = 0, fxl = $('.fxl', ar), ash = '';
    var frame = function (t) {
      var k = Math.min(1, (t - t0 - hold) / dur);
      if (k > 0) {
        var upto = Math.floor(cells.length * k);
        ash = '';
        for (; k0 < upto; k0++) {
          var c = cells[k0];
          ctx.clearRect(c.x * B, c.y * B, B, B);
          if (k0 % 55 === 0) ash += '<i class="ash" style="left:' + c.x * B + 'px;top:' + c.y * B + 'px;--dx:' + Math.round((Math.random() - 0.5) * 40) + 'px"></i>';
        }
        if (ash && fxl) { var g = document.createElement('div'); g.className = 'fxg'; g.innerHTML = ash; fxl.appendChild(g); setTimeout(function () { g.remove(); }, 1500); }
      }
      if (k < 1) requestAnimationFrame(frame);
      else {
        ar.classList.add('dead');
        var rel = OVO.relics[V && V.boss ? V.boss.u : 'u1'];
        if (rel) ar.insertAdjacentHTML('beforeend', '<div class="relic-rise">' + relicImg(rel, 3) + '</div>');
        requestAnimationFrame(function () { var rr = $('.relic-rise', ar); if (rr) rr.classList.add('on'); });
        if (V && V.boss) V.boss.ko = true;
        if (done) done();
      }
    };
    requestAnimationFrame(frame);
  }
  // si perdés: el jefe se agranda y el escenario se oscurece
  function fxWin() { var ar = $('#stage .arena'); if (ar) { ar.classList.remove('enter'); ar.classList.add('won'); } }
  function bossHitFx(f) {
    if (!f) return;
    var B = V.boss;
    if (f.dmg) {
      fxHit(f.dmg, f.crit);
      if (B.hp <= 0) { B.out = 'win'; setTimeout(function () { fxKO(); sfx('win'); }, 520); }
    } else if (f.lost) {
      fxAtk(f.lost);
      if (B.hearts <= 0) { B.out = 'lose'; setTimeout(function () { fxWin(); sfx('lose'); }, 900); }
    }
  }
  function bossFinish(s) {
    if (s.saved) return;
    s.saved = true;
    var B = V.boss, u = B.u, out = B.hp <= 0 ? 'win' : B.hearts <= 0 ? 'lose' : 'escape';
    B.out = out;
    var prev = S.boss[u] || { best: 0, beaten: 0, tries: 0 };
    S.boss[u] = { best: Math.max(prev.best || 0, 100 - Math.max(0, B.hp)), beaten: prev.beaten || (out === 'win' ? 1 : 0), tries: (prev.tries || 0) + 1,
      hearts: out === 'win' ? Math.max(prev.hearts || 0, B.hearts) : (prev.hearts || 0), at: prev.at || (out === 'win' ? now() : 0) };
    s.newRelic = out === 'win' && !S.rel[u];
    if (s.newRelic) S.rel[u] = now();
    save();
  }
  function bossView() {
    var B = V.boss, b = B.b, s = curStep(), uid = B.u;
    var sub = uid === 'final' ? 'Jefe final' : 'Jefe del ' + wtitle(IDX.unit[uid]);
    var head = dh(bossThumb(b.art, 'mini'), esc(b.name), sub, 'Jefe', 'boss', true);
    if (s.t === 'bintro') {
      return { head: head, size: 'full',
        body: '<div class="speech">“' + esc(b.taunt) + '”</div><div class="rules"><div class="hearts">' + hearts(3, 2) + '</div>' +
          '<p>' + (uid === 'final' ? 'Preguntas de las cuatro unidades, mezcladas.' : plural(b.qs.length, 'pregunta', 'preguntas') + ' de examen.') +
          ' Cada acierto le saca vida: con «Seguro», golpe crítico; con «Dudando», la mitad.</p><p>Si fallás con «Dudando» perdés 1 corazón; si fallás con «Seguro», 2. Sin corazones, gana el jefe.</p></div>',
        foot: '<button type="button" class="b" data-act="boss-exit">Más tarde</button><button type="button" class="b p" data-act="next">A pelear</button>' };
    }
    if (s.t === 'q') {
      var v = qView(s), k = 0, n = 0;
      V.steps.forEach(function (x, i) { if (x.t === 'q') { n++; if (i <= V.i) k = n; } });
      v.head = dh(bossThumb(b.art, 'mini'), esc(b.name), 'Pregunta ' + k + ' de ' + n, 'Jefe', 'boss', true);
      v.size = 'full';
      return v;
    }
    bossFinish(s);
    var rel = OVO.relics[uid], out = B.out, h;
    if (out === 'win') {
      h = '<div class="relic-drop' + (s.newRelic ? ' new' : '') + '"><small>' + (s.newRelic ? 'Reliquia obtenida' : 'Su reliquia ya es tuya') + '</small><h3 class="goth">' + esc(rel.name) + '</h3>' +
        '<p>' + esc(rel.text) + '</p><p class="relic-key">' + esc(rel.key) + '</p></div><div class="speech">“' + esc(b.defeat) + '”</div>' +
        (b.box ? '<details class="box"><summary>Recuadro «Para el examen»</summary><article class="read">' + renderEls(b.box) + '</article></details>' : '');
      if (uid !== 'final' && relicsOwned() >= 4 && !(S.boss.final && S.boss.final.beaten)) h += '<p class="dnote">Tenés las cuatro reliquias: se abrió la torre final.</p>';
    } else {
      h = '<p class="dq">' + (out === 'lose' ? 'Esta vez ganó ' + esc(elName(b.name)) + '.' : 'Se escapó ' + esc(elName(b.name)) + '.') + '</p>' +
        '<div class="speech">“' + esc(b.taunt) + '”</div><p class="dt">' + (out === 'lose' ? 'Le sacaste ' + (100 - Math.max(0, B.hp)) + ' de vida. Repasá el recuadro y volvé cuando quieras.' :
          'Le quedaron ' + B.hp + ' de vida. Se gana con más aciertos marcados «Seguro».') + '</p>' +
        (b.box ? '<details class="box" open><summary>Recuadro «Para el examen»</summary><article class="read">' + renderEls(b.box) + '</article></details>' : '');
    }
    return { head: dh(bossThumb(b.art, 'mini'), esc(b.name), out === 'win' ? 'Vencido' : out === 'lose' ? 'Ganó el jefe' : 'Se escapó', 'Jefe', 'boss', true), size: 'full', body: h,
      foot: out === 'win' ? '<button type="button" class="b p" data-act="boss-exit">' + (uid === 'final' ? 'Volver al mapa' : 'Volver a la red') + '</button>' :
        '<button type="button" class="b" data-act="boss-exit">Salir</button><button type="button" class="b p" data-act="boss-again" data-u="' + uid + '">Revancha</button>' };
  }

  /* ───────────────────────── pantallas ───────────────────────── */
  function isStandalone() { return (window.matchMedia && matchMedia('(display-mode: standalone)').matches) || window.navigator.standalone === true; }
  function isIOS() { return /iphone|ipad|ipod/i.test(navigator.userAgent) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1); }
  function isTouch() { return window.matchMedia && matchMedia('(pointer: coarse)').matches; }

  function headerHtml() {
    var gear = '<button type="button" class="tb-r icon-btn plain" data-act="settings" aria-label="Ajustes">' + pic('sliders') + '</button>';
    if (MODE === 'unit') {
      return '<header class="tb"><button type="button" class="bk" data-act="home">' + pic('arrow', 'flip') + '<span>Mapa</span></button><h1 class="goth">' + wtitle(CUR_U) + '</h1>' + gear + '</header>';
    }
    if (MODE === 'boss') {
      return '<header class="tb"><button type="button" class="bk" data-act="boss-exit">' + pic('arrow', 'flip') + '<span>Huir</span></button><h1 class="goth">' +
        (V.boss.u === 'final' ? 'La torre' : wtitle(IDX.unit[V.boss.u])) + '</h1><span class="tb-r"></span></header>';
    }
    if (MODE === 'page') return '<header class="tb"><span class="tb-l"></span><h1 class="goth">' + (TAB === 'coll' ? 'Colección' : 'Grimorio') + '</h1>' + gear + '</header>';
    return '<header class="tb"><span class="tb-l"></span><h1 class="goth">El mapa</h1>' + gear + '</header>';
  }
  function tabbarHtml() {
    var tabs = [['map', 'flag', 'Mapa'], ['coll', 'cards', 'Colección'], ['gloss', 'book', 'Grimorio']];
    var cur = MODE === 'page' ? TAB : 'map';
    return '<nav class="tabbar" aria-label="Secciones"><div class="tabbar-in">' + tabs.map(function (t) {
      return '<button type="button" class="tab" data-act="tab" data-tab="' + t[0] + '" ' + (cur === t[0] ? 'aria-current="page"' : '') + '>' + pic(t[1]) + '<span>' + t[2] + '</span></button>';
    }).join('') + '</div></nav>';
  }
  // el botón «atrás» del celular: cierra la hoja, la visita o la batalla, o vuelve al mapa general
  function syncHistory() {
    var deep = MODE !== 'units' || !!V || !!LT || !!sheetEl;
    try { if (deep && !(history.state && history.state.ovo)) history.pushState({ ovo: 1 }, ''); } catch (e) { /* sin historial */ }
  }
  window.addEventListener('popstate', function () {
    if (sheetEl) closeSheet();
    else if (LT) ltClose();
    else if (V && V.boss) bossExit();
    else if (V) { endVisit(); if (MODE === 'unit') refit(true); }
    else if (MODE !== 'units') goHome();
    syncHistory();
  });
  var RO = null;
  function render() {
    if (CAM_T) { cancelAnimationFrame(CAM_T); CAM_T = null; }
    var withTabs = MODE === 'units' || MODE === 'page';
    if (MODE === 'page') {
      app.innerHTML = '<div id="scr" class="scr scr-page">' + headerHtml() + '<main class="page">' + (TAB === 'coll' ? collHtml() : glossHtml()) + '</main>' + tabbarHtml() + '</div>';
      goth(app);
      syncHistory();
      return;
    }
    app.innerHTML = '<div id="scr" class="scr scr-' + MODE + '" data-size="compact">' + headerHtml() +
      '<section id="stage" class="stage' + (MODE === 'unit' ? ' net' : MODE === 'units' ? ' world' : ' boss') + '" aria-label="Mapa"></section>' +
      '<section id="dlg" class="dlg" aria-live="polite"></section>' + (withTabs ? tabbarHtml() : '') + '</div>';
    goth(app);
    renderDialog();
    renderStage();
    if (MODE === 'unit') refit(false);
    if (RO) RO.disconnect();
    if (window.ResizeObserver) {
      RO = new ResizeObserver(function () { onStageResize(); });
      RO.observe(stageEl());
    }
    syncHistory();
  }
  var lastStage = { w: 0, h: 0 };
  function onStageResize() {
    var el = stageEl();
    if (!el) return;
    var w = el.clientWidth, h = el.clientHeight;
    if (w === lastStage.w && h === lastStage.h) return;
    lastStage = { w: w, h: h };
    FIXED_OBS = null;
    if (MODE !== 'boss') fitSky(el, MODE === 'unit' ? CUR_U.num * 11 : 9);
    if (MODE === 'unit' && !CAM_T) { CAM = camFor(LV, SEL, w, h); layoutNet(); }
    if (MODE === 'units' && w !== unitsW) { clearTimeout(unitsT); unitsT = setTimeout(function () { if (MODE === 'units') renderStage(); }, 120); }
  }
  var unitsW = 0, unitsT = null;
  function renderStage() {
    var el = stageEl();
    if (!el) return;
    if (MODE === 'units') el.innerHTML = unitsStageHtml();
    else if (MODE === 'unit') el.innerHTML = netStageHtml(CUR_U);
    else if (MODE === 'boss') el.innerHTML = bossStageHtml();
    goth(el);
    lastStage = { w: 0, h: 0 };
    FIXED_OBS = null;
    if (MODE !== 'boss') fitSky(el, MODE === 'unit' ? CUR_U.num * 11 : 9);
    if (MODE === 'unit') layoutNet();
    if (MODE === 'units') {
      unitsW = el.clientWidth;
      var sc = el.querySelector('.wscroll'), cur = el.querySelector('.un.cur');
      if (sc && cur && sc.scrollHeight > sc.clientHeight) sc.scrollTop = Math.max(0, cur.offsetTop - sc.clientHeight / 2);
    }
  }
  function enterUnit(u, n) {
    if (LT) ltStop();
    if (V) endVisit(true);
    MODE = 'unit'; CUR_U = u; SEL = n || null; HOT = null;
    LV = !n ? 1 : n.kind === 'center' ? 1 : n.kind === 'zone' ? 2 : 3;
    S.at = { u: u.id, n: n ? n.id : null };
    save();
    render();
  }
  function goHome() {
    if (LT) ltStop();
    if (V && !V.boss) endVisit(true);
    MODE = 'units'; SEL = null; HOT = null;
    render();
  }
  function goNext() {
    var r = SHOWN_NEXT || (MODE === 'unit' && CUR_U ? nextFor(CUR_U) : null) || globalNext();
    SHOWN_NEXT = null;
    if (V) endVisit(true);
    if (!r) { if (MODE === 'unit') { SEL = null; LV = 1; renderStage(); refit(true); } renderDialog(); return; }
    if (r.prologue) { if (MODE !== 'units') { MODE = 'units'; render(); } startPrologue(); return; }
    if (r.final) { startBoss('final'); return; }
    if (r.boss) { startBoss(r.u.id); return; }
    if (MODE !== 'unit' || CUR_U !== r.u) { MODE = 'unit'; CUR_U = r.u; SEL = r.n; LV = r.n.kind === 'center' ? 1 : r.n.kind === 'zone' ? 2 : 3; render(); }
    startVisit(r.n, null, r.type);
  }
  function goDue() {
    var n = CUR_U && mostDue(CUR_U);
    if (!n) return;
    if (V) endVisit(true);
    startVisit(n, n.kind === 'concept' ? 'practice' : null, 'due');
  }
  // los niveles de profundidad: General, Intermedio, Particular
  function goLevel(l) {
    var u = CUR_U;
    if (V && !V.boss) { LV = l; renderStage(); refit(true); return; }
    if (l === 1) { selectNode(null); return; }
    var z = zoneOf(SEL), sug = nextFor(u);
    if (l === 2) {
      if (!z) z = sug && sug.n ? zoneOf(sug.n) : null;
      selectNode(z || u.zones[0]);
      return;
    }
    if (SEL && SEL.kind === 'concept') { selectNode(SEL); return; }
    if (!z) z = sug && sug.n ? (zoneOf(sug.n) || u.zones[0]) : u.zones[0];
    var c = z.concepts.filter(function (x) { return !cExplored(x); })[0] || z.concepts[0];
    selectNode(c);
  }

  /* colección y grimorio */
  function collHtml() {
    var rev = IDX.cards.filter(function (cd) { return cardState(cd).revealed; }).length;
    var h = '<p class="page-lead">' + rev + ' de ' + IDX.cards.length + ' cartas reveladas. Cada carta se revela cuando todos los conceptos de su autor llegan a plata, y se dora cuando llegan a oro.</p>';
    h += '<div class="cgrid">' + IDX.cards.map(function (cd) { return cardHtml(cd, 2, true); }).join('') + '</div>';
    h += '<h2 class="sec-h goth">Reliquias</h2><div class="rgrid">' + ['u1', 'u2', 'u3', 'u4', 'final'].map(function (k) {
      var r = OVO.relics[k], got = !!S.rel[k];
      return '<button type="button" class="rslot frame-s' + (got ? ' got' : '') + '" data-act="relic" data-k="' + k + '">' + (got ? relicImg(r, 2) : '<span class="rlock">' + pic('lock') + '</span>') +
        '<b>' + (got ? esc(r.name) : '???') + '</b><span>' + (k === 'final' ? 'Jefe final' : wtitle(IDX.unit[k])) + '</span></button>';
    }).join('') + '</div>';
    h += '<details class="how"><summary>Cómo funcionan las medallas</summary>' +
      '<p><b>Bronce:</b> exploraste el nodo. Un concepto, leyendo sus tarjetas; una zona o la idea central, abriéndolas.</p>' +
      '<p><b>Plata:</b> acertaste todas sus preguntas.</p>' +
      '<p><b>Oro:</b> las volviste a acertar otro día. Acertar después de dormir es lo que más fija la memoria.</p>' +
      '<p>Una medalla ganada no se pierde. Los puntos naranjas del mapa son preguntas que te esperan: errores y lo que espera su segundo día. Cada jefe vencido deja una reliquia; con las cuatro se abre la torre final.</p>' +
      '<p>Tu progreso se guarda en este dispositivo. Hacé una copia de seguridad desde Ajustes de vez en cuando.</p></details>';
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
    return '<p class="page-lead">Los conceptos del resumen. En las tarjetas, tocá un término subrayado para verlo.</p>' +
      '<div class="gl-search-w">' + pic('search') + '<input class="gl-search" type="search" placeholder="Buscá un concepto" value="' + esc(glQuery) + '" aria-label="Buscar en el grimorio"></div>' +
      '<div id="gl-list" class="frame-s gl-box">' + glossList() + '</div>';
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
    syncHistory();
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
    if (!ids.length) ids = b.cards.map(function (c) { return c.id; });
    openSheet(sheetHead(esc(b.concept ? b.concept.name : b.title)) + '<p class="term-a" style="margin:-4px 0 12px">' + esc(where(b)) + ', resumen pág. ' + b.p + '</p>' +
      ids.map(function (id) { return '<article class="read" style="margin-bottom:14px">' + renderEls(IDX.card[id].els) + '</article>'; }).join(''));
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
    h += '<h4 class="sec-h">Sus conceptos</h4><div class="nlist">' + cd.concepts.map(function (c, i) {
      return '<button type="button" class="nrow" data-act="goto" data-id="' + c.id + '">' + ART.gem(c.zone.color, cs.ms[i], cs.ms[i] || cStarted(c) ? '' : 'lock', 2) + '<span><b>' + esc(c.name) + '</b><i>' + esc(c.zone.name) + ' · ' + wtitle(c.unit) + '</i></span>' + mChip(cs.ms[i]) + '</button>';
    }).join('') + '</div>';
    openSheet(h);
  }
  function relicSheet(k) {
    var r = OVO.relics[k], got = !!S.rel[k], u = k === 'final' ? null : IDX.unit[k];
    var h = sheetHead(got ? esc(r.name) : 'Reliquia sin obtener');
    if (!got) {
      h += '<p class="lead">' + (k === 'final' ? 'La deja el jefe final, que se abre con las cuatro reliquias.' : 'La deja ' + esc(elName(u.boss.name)) + ', el jefe del ' + wtitle(u) + '.') + '</p>';
    } else {
      h += '<div class="center relic-glow">' + relicImg(r, 5) + '</div><p class="lead">' + esc(r.text) + '</p><p class="relic-key">' + esc(r.key) + '</p>';
      if (u) h += '<h4 class="sec-h">' + wtitle(u) + ': sus zonas</h4><div class="nlist">' + u.zones.map(function (z) {
        return '<div class="nrow static">' + ART.zone(z.emb, z.color, medal(z), false, 1) + '<span><b class="goth">' + gt(z.name) + '</b><i>' + esc(z.idea) + '</i></span></div>';
      }).join('') + '</div>';
    }
    openSheet(h);
  }
  function moreSheet() {
    var due = dueAll().length, traps = trapsOpen().length, readAny = IDX.qs.some(avail);
    var simOk = IDX.units.some(function (u) { return u.boss && u.zones.some(function (z) { return z.concepts.some(cExplored); }); });
    var lm = ltMode();
    var mode = function (act, icn, t, d, n, dis, extra) {
      return '<button type="button" class="mode frame-s" data-act="' + act + '" ' + (extra || '') + ' ' + (dis ? 'disabled' : '') + '><span class="mode-ic">' + icn + '</span>' +
        '<span class="mode-b"><span class="mode-t">' + t + '</span><br><span class="mode-d">' + d + '</span></span>' + (n ? '<span class="mode-n">' + n + '</span>' : '') + '</button>';
    };
    var h = sheetHead('Más práctica') + '<p class="lead" style="margin-top:0">Lo principal es recorrer el mapa. Esto es para mezclar.</p>' +
      mode('mix', pic('sword'), 'Repaso mezclado', due ? 'Lo que te espera en todos los mundos, mezclado.' : 'Estás al día: práctica libre.', due > 99 ? '99+' : due, !readAny, 'data-m="rev"') +
      mode('mix', pic('skull'), 'Trampas', 'Errores que cometiste estando seguro.', traps, !traps, 'data-m="trap"') +
      mode('mix', pic('target'), 'Simulacro de examen', simOk ? 'Preguntas de examen e ideas generales de cada unidad.' : 'Se habilita cuando explores algo de un mundo.', '', !simOk, 'data-m="sim"') +
      mode('lt-open', pic('bolt'), 'Relámpago', lm ? '60 segundos: ¿de qué mundo es esta idea? También podés tocar el mundo en el mapa.' : 'Se habilita cuando explores dos mundos.', S.lt.best ? 'Récord ' + S.lt.best : '', !lm);
    var bossy = IDX.units.filter(function (u) { return u.boss && S.boss[u.id]; });
    if (bossy.length) {
      h += '<h4 class="sec-h">Jefes</h4>';
      bossy.forEach(function (u) {
        var B = S.boss[u.id];
        h += mode('boss', bossThumb(u.boss.art), esc(u.boss.name), B.beaten ? 'Vencido. Podés volver a pelear para practicar.' : 'Tu mejor golpe: ' + B.best + '%. Revancha.', '', false, 'data-u="' + u.id + '"');
      });
    }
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
      migrate();
      save(); applySettings(); closeSheet();
      if (LT) ltStop();
      V = null; HOT = null; MODE = 'units'; SEL = null; render();
      toast('Progreso cargado.');
    } catch (e) { toast('Ese código no es una copia válida de esta app.'); }
  }

  /* ───────────────────────── relámpago: ¿de qué mundo es? ───────────────────────── */
  var LT = null;
  function ltPool() {
    var as = IDX.authors.filter(function (a) { return a.flash && a.flash.length && a.blocks.some(function (b) { return S.bd[b.id]; }); });
    var us = []; as.forEach(function (a) { if (us.indexOf(a.unit) < 0) us.push(a.unit); });
    return { as: as, us: us };
  }
  function ltMode() { return ltPool().us.length >= 2 ? 'unit' : null; }
  function ltOpen() {
    if (!ltMode()) { toast('Se habilita cuando explores dos mundos.'); return; }
    if (LT) ltStop();
    if (V) endVisit(true);
    closeSheet();
    var p = ltPool();
    LT = { as: p.as, us: p.us, score: 0, end: now() + 60000, cur: null, lock: false, miss: [], recent: [], done: false, timer: null };
    if (MODE !== 'units') { MODE = 'units'; SEL = null; render(); }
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
    document.querySelectorAll('#stage .un').forEach(function (b) { b.classList.remove('good', 'bad'); });
    renderDialog();
  }
  function ltTick() {
    if (!LT) return;
    if (now() >= LT.end) {
      clearInterval(LT.timer); LT.timer = null; LT.done = true;
      if (LT.score > S.lt.best) S.lt.best = LT.score;
      S.lt.plays++; save(); sfx('win'); renderDialog(); return;
    }
    var bar = $('#dlg .lt-bar i');
    if (bar) bar.style.width = Math.max(0, (LT.end - now()) / 600) + '%';
  }
  function ltView() {
    var head = dh(pic('bolt'), 'Relámpago', LT.done ? 'Tiempo' : '¿De qué mundo es? Tocalo abajo o en el mapa.', '', '', false);
    if (LT.done) {
      return { head: head, size: 'full',
        body: '<div class="center"><div class="score">' + LT.score + '</div><p class="dq">' + (LT.score >= S.lt.best && LT.score > 0 ? 'Récord.' : 'Tu récord: ' + S.lt.best + '.') + '</p></div>' +
          (LT.miss.length ? '<p class="dsec">Para repasar</p><ul class="lt-miss">' + LT.miss.slice(0, 6).map(function (m) { return '<li>' + esc(m.t) + ' <span>Es del ' + esc(m.a) + '.</span></li>'; }).join('') + '</ul>' : ''),
        foot: '<button type="button" class="b" data-act="lt-exit">Salir</button><button type="button" class="b p" data-act="lt-open">Otra vez</button>' };
    }
    var c = LT.cur;
    return { head: head, size: 'full',
      body: '<div class="lt-top"><div class="lt-bar"><i style="width:' + Math.max(0, (LT.end - now()) / 600) + '%"></i></div><div class="lt-score" aria-label="Puntaje">' + LT.score + '</div></div>' +
        '<div class="lt-card ' + (c.chosen ? (c.chosen === c.answer ? 'ok' : 'no') : '') + '">' + esc(c.t) + '</div><div class="lt-opts">' +
        c.options.map(function (o, i) {
          var cls = 'lt-opt';
          if (c.chosen) { if (o === c.answer) cls += ' good'; else if (o === c.chosen) cls += ' bad'; }
          return '<button type="button" class="' + cls + '" data-act="lt-pick" data-i="' + i + '">' + ART.rose(o.zones.map(function (z) { return z.color; }), !!S.rel[o.id], 1) + '<b class="goth">' + wtitle(o) + '</b></button>';
        }).join('') + '</div>',
      foot: '<button type="button" class="b" data-act="lt-exit">Terminar</button>' };
  }
  function ltPick(i) {
    if (!LT || LT.lock || LT.done) return;
    var c = LT.cur, o = c.options[i];
    if (!o) return;
    LT.lock = true; c.chosen = o;
    if (o === c.answer) { LT.score++; sfx('ok'); } else { LT.miss.push({ t: c.t, a: wtitle(c.answer) }); sfx('bad'); }
    var nodeOf = function (u) { return $('#stage .un[data-u="' + u.id + '"]'); };
    var a = nodeOf(c.answer), b = nodeOf(o);
    if (a) a.classList.add('good');
    if (b && o !== c.answer) b.classList.add('bad');
    renderDialog();
    setTimeout(function () { if (LT && !LT.done) ltNext(); }, o === c.answer ? 380 : 1100);
  }
  function ltPickUnit(u) {
    if (!LT || LT.done) return false;
    var i = LT.cur.options.indexOf(u);
    if (i < 0) { toast('Ese mundo todavía no entra en el relámpago.'); return true; }
    ltPick(i);
    return true;
  }
  function ltStop() { if (LT && LT.timer) clearInterval(LT.timer); LT = null; }
  function ltClose() {
    ltStop();
    document.querySelectorAll('#stage .un').forEach(function (b) { b.classList.remove('good', 'bad'); });
    renderDialog();
  }
  /* ───────────────────────── ajustes visuales ───────────────────────── */
  function applySettings() {
    var r = document.documentElement;
    if (S.set.size === 'm') r.removeAttribute('data-size'); else r.setAttribute('data-size', S.set.size);
  }
  var toastT = null;
  function toast(msg) {
    var old = document.querySelector('.toast'); if (old) old.remove();
    var t = document.createElement('div'); t.className = 'toast'; t.setAttribute('role', 'status'); t.textContent = msg;
    document.body.appendChild(t);
    clearTimeout(toastT); toastT = setTimeout(function () { t.remove(); }, 2800);
  }


  /* ───────────────────────── eventos ───────────────────────── */
  function rq() { var s = curStep(); return s && s.t === 'q' ? IDX.q[s.q] : null; }
  function redraw() { renderDialog(true); }
  document.addEventListener('click', function (e) {
    var el = e.target.closest('[data-act]');
    if (!el || el.disabled) return;
    var act = el.getAttribute('data-act'), d = el.dataset;
    var c = V && V.cur, q = rq();
    switch (act) {
      case 'tab':
        closeSheet();
        if (LT) ltStop();
        if (d.tab === 'map') { if (V && !V.boss && V.mode !== 'node') endVisit(true); MODE = 'units'; SEL = null; }
        else { if (V && !V.boss) endVisit(true); MODE = 'page'; TAB = d.tab; }
        render(); window.scrollTo(0, 0); break;
      case 'home': goHome(); break;
      case 'unit': {
        if (LT && ltPickUnit(IDX.unit[d.u])) break;
        if (V && V.mode !== 'node') endVisit(true);
        enterUnit(IDX.unit[d.u]); break;
      }
      case 'prologue': if (LT) break; if (V) endVisit(true); startPrologue(); break;
      case 'final': if (LT) break; startBoss('final'); break;
      case 'node': {
        if (V && V.boss) break;
        var n = IDX.node[d.id];
        if (!n) break;
        closeSheet();
        if (MODE !== 'unit' || CUR_U !== n.unit) { enterUnit(n.unit, n); break; }
        if (V && V.node === n) { refit(true); break; }
        selectNode(n); break;
      }
      case 'goto': { var g = IDX.node[d.id]; closeSheet(); if (g) enterUnit(g.unit, g); break; }
      case 'lvl': goLevel(+d.l); break;
      case 'boss': closeSheet(); startBoss(d.u); break;
      case 'boss-exit': bossExit(); break;
      case 'boss-again': startBoss(d.u); break;
      case 'visit': if (SEL) startVisit(SEL, d.k); break;
      case 'go-next': goNext(); break;
      case 'go-due': goDue(); break;
      case 'close-visit': endVisit(); if (MODE === 'unit') refit(true); break;
      case 'next': vNext(); break;
      case 'more': moreSheet(); break;
      case 'mix': startMix(d.m); break;
      case 'settings': settingsSheet(); break;
      case 'sheet-close': closeSheet(); break;
      case 'term': e.preventDefault(); termSheet(d.id); break;
      case 'card': authorCardSheet(IDX.cardById[d.id]); break;
      case 'relic': relicSheet(d.k); break;
      case 'pre': {
        var s0 = curStep();
        if (!s0 || s0.t !== 'pre') break;
        V.cur.pre = +d.i; S.pre[s0.a] = V.cur.pre; save(); sfx('pick'); redraw(); break;
      }
      case 'pick':
        if (!q || c.done) break;
        if (q.ty === 'mc') c.sel = +d.i; else c.msel[d.i] = !c.msel[d.i];
        sfx('pick'); redraw(); break;
      case 'seg': if (!q || c.done) break; c.sel = +d.i; sfx('pick'); redraw(); break;
      case 'ord-add': if (!q || c.done) break; c.seq.push(+d.i); sfx('pick'); redraw(); break;
      case 'ord-del': if (!q || c.done) break; c.seq.splice(+d.k, 1); redraw(); break;
      case 'mrow': {
        if (!q || c.done) break;
        var i = +d.i;
        if (c.assign[i] >= 0 && (c.active === i || c.assign.indexOf(-1) < 0)) c.assign[i] = -1;
        c.active = i; redraw(); break;
      }
      case 'mopt': {
        if (!q || c.done) break;
        var jj = +d.j, prevAt = c.assign.indexOf(jj);
        if (prevAt >= 0) c.assign[prevAt] = -1;
        c.assign[c.active] = jj;
        var nx = c.assign.indexOf(-1);
        if (nx >= 0) c.active = nx;
        sfx('pick'); redraw(); break;
      }
      case 'cz-b': if (!q || c.done) break; c.czA = +d.i; redraw(); break;
      case 'cz-o': {
        if (!q || c.done) break;
        c.cz[c.czA] = +d.j;
        var nb = -1;
        for (var k = 1; k <= c.cz.length; k++) { var t = (c.czA + k) % c.cz.length; if (c.cz[t] < 0) { nb = t; break; } }
        if (nb >= 0) c.czA = nb;
        sfx('pick'); redraw(); break;
      }
      case 'cls': if (!q || c.done) break; c.cl[+d.i] = +d.c; sfx('pick'); redraw(); break;
      case 'conf': confirmAnswer(d.v === 'sure'); break;
      case 'see-card': if (q && q.block) cardSheet(q); break;
      case 'lt-open': ltOpen(); break;
      case 'lt-pick': ltPick(+d.i); break;
      case 'lt-exit': ltClose(); break;
      case 'set-size': S.set.size = d.v; save(); applySettings(); settingsSheet(); if (MODE === 'unit') refit(false); break;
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
        if (LT) ltStop();
        S = fresh(); touchSession(); save(); applySettings(); closeSheet();
        V = null; HOT = null; MODE = 'units'; SEL = null; CUR_U = null; render(); toast('Progreso borrado.');
        break;
      case 'install':
        if (deferredInstall) { deferredInstall.prompt(); deferredInstall.userChoice.then(function () { deferredInstall = null; if (MODE === 'units' && !V && !LT) renderDialog(); }); }
        break;
      case 'install-ok': S.tips.inst = 1; save(); renderDialog(); break;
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
    if (MODE === 'units' && !V && !LT) renderDialog();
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
  // progreso de versiones anteriores: las zonas con conceptos leídos cuentan como visitadas
  function migrate() {
    IDX.zones.forEach(function (z) { if (!S.nv[z.id] && ((S.zc && S.zc[z.id]) || z.concepts.some(cExplored))) S.nv[z.id] = now(); });
    IDX.units.forEach(function (u) { if (u.center && !S.nv[u.center.id] && u.zones.some(function (z) { return S.nv[z.id]; })) S.nv[u.center.id] = now(); });
    Object.keys(IDX.node).forEach(function (id) { var m = liveMedal(IDX.node[id]); if (m > (S.med[id] || 0)) S.med[id] = m; });
    IDX.cards.forEach(function (cd) { var cs = cardState(cd); if (cs.revealed && !S.cr[cd.id]) S.cr[cd.id] = now(); if (cs.gold && !S.cg[cd.id]) S.cg[cd.id] = now(); });
  }
  applySettings();
  loadUnits().then(function () {
    build();
    migrate();
    touchSession();
    save();
    render();
  });
  if ('serviceWorker' in navigator && location.protocol !== 'file:') {
    var reg = function () { navigator.serviceWorker.register('sw.js').catch(function () { /* se reintenta en la próxima visita */ }); };
    if (document.readyState === 'complete') reg(); else window.addEventListener('load', reg);
  }
  window.__ovo = {
    state: function () { return S; }, idx: function () { return IDX; }, visit: function () { return V; }, mode: function () { return MODE; },
    sel: function () { return SEL; }, cam: function () { return CAM; }, lv: function () { return LV; }, lt: function () { return LT; },
    medal: function (id) { return medal(IDX.node[id]); }, next: function () { return globalNext(); }
  };
})();
