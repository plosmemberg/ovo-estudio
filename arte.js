/* Pixel art de la interfaz, dibujado en el navegador: el fondo de la escena, el mostrador, la fila de espera,
   los viajeros provisorios (si todavía no hay imágenes) y el sello del ícono. Cada dibujo se cachea como imagen.
   Los colores, las tipografías y el fondo salen del tema (content/tema.js). */
(function () {
  'use strict';
  var T = (window.CURSO && window.CURSO.tema) || {};
  // estilo del puesto: 'pixel' (por defecto) o 'ilustrado' (sin pixel: formas suaves, bordes redondeados)
  var ILU = T.estilo === 'ilustrado';
  // el fondo de la escena puede ser una imagen subida (img/escena/…)
  var IMG = typeof T.fondo === 'string' && /\.(png|jpe?g|webp|gif|avif)$/i.test(T.fondo);

  /* ---------- colores del tema (con los de la aduana nocturna por defecto) ---------- */
  function hx(c) { c = String(c || '#000').replace('#', ''); if (c.length === 3) c = c.replace(/(.)/g, '$1$1'); return [parseInt(c.slice(0, 2), 16), parseInt(c.slice(2, 4), 16), parseInt(c.slice(4, 6), 16)]; }
  function mix(a, b, t) {
    var A = hx(a), B = hx(b);
    return '#' + [0, 1, 2].map(function (i) { var v = Math.round(A[i] + (B[i] - A[i]) * t); return (v < 16 ? '0' : '') + v.toString(16); }).join('');
  }
  var K = T.colores || {};
  var P = {
    fondo: K.fondo || '#0a0a0c', panel: K.panel || '#141316', relieve: K.relieve || '#1c1a1e',
    piedra: K.piedra || ['#141210', '#2b261f', '#3d362b', '#4e4739', '#645c4c'],
    texto: K.texto || ['#e6ddc7', '#cbc1a7', '#a39982', '#7d7462'],
    acento: K.acento || ['#3a2d15', '#6c552b', '#a58a4b', '#c9ab66', '#efdcab'],
    peligro: K.peligro || ['#240a0c', '#4f1619', '#9e3539', '#d0605d', '#e8948b'],
    fuego: K.fuego || ['#c27236', '#ecba74', '#fff1d6'],
    bien: K.bien || ['#0f1f1c', '#3f6e66', '#a3cbbe'],
    duda: K.duda || ['#22190c', '#887039', '#ecba74'],
    cielo: K.cielo || ['#07070a', '#0c0c11', '#111620', '#18202c', '#222c3a']
  };
  var ZT = T.zonas || {};
  var ZONE = {
    z1: ZT.z1 || ['#240a0c', '#4f1619', '#9e3539', '#d0605d'],
    z2: ZT.z2 || ['#15131f', '#2c2843', '#5d5585', '#ada6cf'],
    z3: ZT.z3 || ['#0d1b1a', '#1d3735', '#456d69', '#9fc0b5'],
    z4: ZT.z4 || ['#0e131b', '#1e2938', '#43566b', '#8d9fb2']
  };
  var C = {
    void: P.fondo, ink: P.panel, raise: P.relieve,
    stone0: P.piedra[0], stone1: P.piedra[1], stone2: P.piedra[2], stone3: P.piedra[3], stone4: P.piedra[4],
    bone: P.texto[0], bone2: P.texto[1], bone3: P.texto[2], bone4: P.texto[3],
    gold0: P.acento[0], gold1: P.acento[1], gold2: P.acento[2], gold3: P.acento[3], gold4: P.acento[4],
    blood0: P.peligro[0], blood1: P.peligro[1], blood2: P.peligro[2], blood3: P.peligro[3],
    ember: P.fuego[0], flame: P.fuego[1], flame2: P.fuego[2],
    sky: P.cielo
  };
  var rgbFondo = hx(P.fondo);
  var CLARO = (0.299 * rgbFondo[0] + 0.587 * rgbFondo[1] + 0.114 * rgbFondo[2]) / 255 > 0.5;
  var BAY = [[0, 8, 2, 10], [12, 4, 14, 6], [3, 11, 1, 9], [15, 7, 13, 5]];

  /* ---------- el tema en la hoja de estilos: variables y tipografías ---------- */
  (function applyTheme() {
    var css = {
      '--bg': P.fondo, '--panel': P.panel, '--raise': P.relieve, '--well': mix(P.fondo, P.panel, 0.5),
      '--l0': P.piedra[0], '--l1': P.piedra[1], '--l2': P.piedra[2], '--l3': P.piedra[3], '--l4': P.piedra[4],
      '--t1': P.texto[0], '--t2': P.texto[1], '--t3': P.texto[2], '--t4': P.texto[3],
      '--a0': mix(P.fondo, P.acento[1], 0.25), '--a1': P.acento[1], '--a2': P.acento[2], '--a3': P.acento[3], '--a4': P.acento[4],
      '--d0': P.peligro[0], '--d1': P.peligro[1], '--d2': P.peligro[2], '--d3': P.peligro[3], '--d4': P.peligro[4],
      '--f0': P.fuego[0], '--f1': P.fuego[1], '--f2': P.fuego[2],
      '--ok-bg': P.bien[0], '--ok-bd': P.bien[1], '--ok': P.bien[2],
      '--wa-bg': P.duda[0], '--wa-bd': P.duda[1], '--wa': P.duda[2],
      '--bad-bg': mix(P.fondo, P.peligro[0], 0.85), '--bad-bd': mix(P.peligro[1], P.peligro[2], 0.55), '--bad': CLARO ? P.peligro[2] : P.peligro[4],
      '--sky1': P.cielo[1], '--sky2': P.cielo[Math.min(2, P.cielo.length - 1)], '--sky3': P.cielo[P.cielo.length - 1],
      '--paper': CLARO ? mix(P.panel, '#ffffff', 0.35) : mix(P.texto[0], P.acento[4], 0.35),
      '--paper-ink': CLARO ? P.texto[0] : mix(P.fondo, P.panel, 0.4),
      '--paper-line': CLARO ? P.piedra[2] : mix(P.texto[2], P.acento[2], 0.5),
      '--strong': mix(P.texto[0], CLARO ? '#000000' : '#ffffff', 0.35)
    };
    var F = T.fuentes || {};
    var fonts = [
      ['--f-title', F.titulo || (ILU ? { familia: 'EB Garamond', archivo: 'eb-garamond', pesos: [600] } : { familia: 'Jacquard 12', archivo: 'jacquard-12', pesos: [400] }), '"EB Garamond", Georgia, serif'],
      ['--f-ui', F.interfaz || (ILU ? { familia: 'Atkinson Hyperlegible', archivo: 'atkinson-hyperlegible', pesos: [400, 700] } : { familia: 'Pixelify Sans', archivo: 'pixelify-sans', pesos: [400, 600] }), ILU ? 'system-ui, -apple-system, "Segoe UI", sans-serif' : 'ui-monospace, Menlo, monospace'],
      ['--f-read', F.lectura || { familia: 'EB Garamond', archivo: 'eb-garamond', pesos: [400, 600], cursiva: true }, 'Georgia, "Times New Roman", serif']
    ];
    if (F.sello) fonts.push(['--f-sello', F.sello, 'Impact, "Arial Black", sans-serif']);   // opcional: la letra de los sellos
    var faces = '', seen = {};
    fonts.forEach(function (f) {
      var d = f[1];
      css[f[0]] = '"' + d.familia + '", ' + f[2];
      (d.pesos || [400]).forEach(function (w) {
        var key = d.archivo + w + 'n';
        if (seen[key]) return; seen[key] = 1;
        faces += '@font-face{font-family:"' + d.familia + '";font-style:normal;font-weight:' + w + ';font-display:swap;src:url("fonts/' + d.archivo + '-latin-' + w + '-normal.woff2") format("woff2")}';
      });
      if (d.cursiva && !seen[d.archivo + '400i']) {
        seen[d.archivo + '400i'] = 1;
        faces += '@font-face{font-family:"' + d.familia + '";font-style:italic;font-weight:400;font-display:swap;src:url("fonts/' + d.archivo + '-latin-400-italic.woff2") format("woff2")}';
      }
    });
    if (!F.sello) css['--f-sello'] = css['--f-title'];
    if (F.titulo && F.titulo.gotica && !F.sello) document.documentElement.classList.add('gotica');
    if (CLARO) document.documentElement.classList.add('claro');
    document.documentElement.classList.add(ILU ? 'ilustrado' : 'pixel');
    var root = document.documentElement;
    Object.keys(css).forEach(function (k) { root.style.setProperty(k, css[k]); });
    var zones = ['z1', 'z2', 'z3', 'z4'].map(function (z) { return '.zc-' + z + '{--zc:' + ZONE[z][3] + ';--zm:' + ZONE[z][2] + ';--zd:' + ZONE[z][1] + ';--zt:' + ZONE[z][0] + '}'; }).join('');
    var st = document.createElement('style');
    st.id = 'tema';
    st.textContent = faces + zones;
    document.head.appendChild(st);
  })();

  /* ---------- lienzo de pixel art ---------- */
  function PB(w, h) { this.w = w; this.h = h; this.d = new Array(w * h); }
  PB.prototype.set = function (x, y, c) { x = Math.floor(x); y = Math.floor(y); if (x < 0 || y < 0 || x >= this.w || y >= this.h || !c) return; this.d[y * this.w + x] = c; };
  PB.prototype.get = function (x, y) { x = Math.floor(x); y = Math.floor(y); if (x < 0 || y < 0 || x >= this.w || y >= this.h) return null; return this.d[y * this.w + x] || null; };
  PB.prototype.inside = function (fn, c) { for (var y = 0; y < this.h; y++) for (var x = 0; x < this.w; x++) if (fn(x + 0.5, y + 0.5, x, y)) this.set(x, y, typeof c === 'function' ? c(x, y) : c); return this; };
  PB.prototype.disc = function (cx, cy, r, c) { return this.inside(function (x, y) { return (x - cx) * (x - cx) + (y - cy) * (y - cy) <= r * r; }, c); };
  PB.prototype.ring = function (cx, cy, r0, r1, c) { return this.inside(function (x, y) { var d = (x - cx) * (x - cx) + (y - cy) * (y - cy); return d <= r1 * r1 && d > r0 * r0; }, c); };
  PB.prototype.rect = function (x, y, w, h, c) { for (var j = 0; j < h; j++) for (var i = 0; i < w; i++) this.set(x + i, y + j, c); return this; };
  PB.prototype.grid = function (x, y, rows, key) { var self = this; rows.forEach(function (row, j) { for (var i = 0; i < row.length; i++) if (key[row[i]]) self.set(x + i, y + j, key[row[i]]); }); return this; };
  PB.prototype.dith = function (fn, c) { for (var y = 0; y < this.h; y++) for (var x = 0; x < this.w; x++) { var t = fn(x, y); if (t > 0 && (BAY[y & 3][x & 3] + 0.5) / 16 < t) this.set(x, y, c); } return this; };
  PB.prototype.each = function (fn) { for (var y = 0; y < this.h; y++) for (var x = 0; x < this.w; x++) { var c = this.get(x, y); if (c) { var n = fn(x, y, c); if (n !== undefined) this.d[y * this.w + x] = n; } } return this; };
  PB.prototype.outline = function (c) {
    var add = [], self = this;
    for (var y = 0; y < this.h; y++) for (var x = 0; x < this.w; x++) {
      if (this.get(x, y)) continue;
      if ([[1, 0], [-1, 0], [0, 1], [0, -1]].some(function (d) { var v = self.get(x + d[0], y + d[1]); return v && v !== c; })) add.push([x, y]);
    }
    add.forEach(function (p) { self.set(p[0], p[1], c); });
    return this;
  };
  PB.prototype.url = function () {
    var cv = document.createElement('canvas'); cv.width = this.w; cv.height = this.h;
    var ctx = cv.getContext('2d');
    for (var y = 0; y < this.h; y++) for (var x = 0; x < this.w; x++) { var c = this.d[y * this.w + x]; if (c) { ctx.fillStyle = c; ctx.fillRect(x, y, 1, 1); } }
    return cv.toDataURL('image/png');
  };
  function rng(seed) { var s = (seed >>> 0) || 1; return function () { s = (s * 1664525 + 1013904223) >>> 0; return s / 4294967296; }; }

  /* ---------- fondos de la escena: el tema elige uno o trae el suyo ---------- */
  function bands(p, w, h, k) {
    var B = C.sky, H = h * (k || 1);
    for (var y = 0; y < h; y++) {
      var t = Math.min(0.999, Math.max(0, y / H)) * (B.length - 1), i = Math.floor(t), f = t - i;
      for (var x = 0; x < w; x++) p.set(x, y, (BAY[y & 3][x & 3] + 0.5) / 16 < f ? B[Math.min(i + 1, B.length - 1)] : B[i]);
    }
  }
  // noche: estrellas, luna y una ciudad de torres recortada abajo
  function fondoNoche(p, w, h, R) {
    bands(p, w, h, 0.95);
    for (var k = 0; k < w * h / 260; k++) {
      var sx = Math.floor(R() * w), sy = Math.floor(R() * h * 0.8), b = R();
      p.set(sx, sy, b > 0.85 ? C.bone : b > 0.5 ? C.bone3 : C.stone3);
    }
    var mx = w * 0.84, my = 14, mr = 7;
    p.dith(function (x, y) { var d = Math.hypot(x + 0.5 - mx, y + 0.5 - my); return d > mr && d < mr + 6 ? 0.5 * (1 - (d - mr) / 6) : 0; }, mix(C.sky[Math.min(3, C.sky.length - 1)], C.bone, 0.12));
    p.disc(mx, my, mr, C.bone);
    p.inside(function (x, y) { return (x - mx) * (x - mx) + (y - my) * (y - my) <= mr * mr && (x - mx - mr * 0.55) * (x - mx - mr * 0.55) + (y - my + mr * 0.25) * (y - my + mr * 0.25) <= mr * mr * 0.9; }, C.bone2);
    var base = h - 14;
    p.rect(0, base, w, h - base, C.void);
    for (var tx = 0; tx < w; tx += 6 + Math.floor(R() * 10)) {
      var tw = 4 + Math.floor(R() * 8), th = 6 + Math.floor(R() * 18), top = base - th;
      p.rect(tx, top, tw, th + 1, C.void);
      if (R() > 0.4) for (var yy = 0; yy < tw; yy++) p.rect(tx + Math.floor(yy / 2), top - yy, Math.max(1, tw - yy), 1, C.void);
      if (R() > 0.4) p.set(tx + 1 + Math.floor(R() * (tw - 2)), top + 3 + Math.floor(R() * Math.max(1, th - 6)), R() > 0.5 ? C.ember : C.flame);
    }
  }
  // abismo: agua profunda, rayos de luz desde arriba, partículas y un lecho de algas
  function fondoAbismo(p, w, h, R) {
    bands(p, w, h, 0.95);
    for (var k = 0; k < 4; k++) {
      var x0 = R() * w, wid = 6 + R() * 10, sl = 0.35 + R() * 0.25;
      p.dith(function (x, y) { var d = Math.abs(x - (x0 + y * sl)); return d < wid ? 0.22 * (1 - d / wid) * (1 - y / h) : 0; }, C.sky[Math.min(4, C.sky.length - 1)]);
    }
    for (var n = 0; n < w * h / 220; n++) p.set(R() * w, R() * h * 0.85, R() > 0.8 ? C.bone3 : C.stone3);
    var base = h - 12;
    for (var x = 0; x < w; x++) {
      var top = base - Math.round(3 + 4 * Math.sin(x * 0.11) + 3 * Math.sin(x * 0.037 + 1.3));
      p.rect(x, top, 1, h - top, C.void);
    }
    for (var a = 0; a < w; a += 7 + Math.floor(R() * 12)) {
      var hh = 8 + Math.floor(R() * 16), sw = R() * 6;
      for (var j = 0; j < hh; j++) p.set(a + Math.round(Math.sin(j * 0.45 + sw) * 1.5), base - 4 - j, C.void);
    }
  }
  // pergamino: papel viejo con manchas, líneas de un mapa y bordes oscurecidos
  function fondoPergamino(p, w, h, R) {
    bands(p, w, h, 1);
    for (var n = 0; n < w * h / 90; n++) p.set(R() * w, R() * h, R() > 0.5 ? C.sky[1] : C.sky[Math.max(0, C.sky.length - 2)]);
    for (var gy = 14; gy < h; gy += 22) for (var x = 0; x < w; x++) if ((x + gy) % 3 === 0) p.set(x, gy + Math.round(2 * Math.sin(x * 0.05 + gy)), C.sky[0]);
    for (var gx = 18; gx < w; gx += 26) for (var y = 0; y < h; y++) if ((y + gx) % 3 === 0) p.set(gx + Math.round(2 * Math.sin(y * 0.05 + gx)), y, C.sky[0]);
    p.dith(function (x, y) { var d = Math.min(x, y, w - 1 - x, h - 1 - y); return d < 10 ? 0.6 * (1 - d / 10) : 0; }, C.sky[0]);
  }
  // bruma: cielo con pocas estrellas y cordilleras que se pierden en la niebla
  function fondoBruma(p, w, h, R) {
    bands(p, w, h, 0.9);
    for (var n = 0; n < w * h / 400; n++) p.set(R() * w, R() * h * 0.5, R() > 0.7 ? C.bone : C.bone3);
    var layers = [[0.55, C.sky[Math.max(0, C.sky.length - 2)]], [0.7, C.sky[1]], [0.84, C.void]];
    layers.forEach(function (L, li) {
      var ph = R() * 9, amp = h * (0.06 + li * 0.02);
      for (var x = 0; x < w; x++) {
        var top = Math.round(h * L[0] - amp * (0.6 * Math.sin(x * 0.05 + ph) + 0.4 * Math.sin(x * 0.13 + ph * 2)) - Math.abs(((x * 7 + li * 13) % 23) - 11) * 0.4);
        p.rect(x, top, 1, h - top, L[1]);
      }
      p.dith(function (x, y) { var d = Math.abs(y - h * L[0]); return d < 6 ? 0.3 * (1 - d / 6) : 0; }, C.sky[Math.min(3, C.sky.length - 1)]);
    });
  }
  // galpón: pared de tablas, un farol y una puerta al fondo (interior de un puesto)
  function fondoGalpon(p, w, h, R) {
    bands(p, w, h, 1.1);
    for (var x = 0; x < w; x += 9) {
      p.rect(x, 0, 1, h, C.stone0);
      for (var y = 0; y < h; y++) if (R() > 0.93) p.set(x + 2 + Math.floor(R() * 6), y, C.stone1);
    }
    var dx = Math.round(w * 0.16), dw = 18, dh = Math.round(h * 0.62), dy = h - 10 - dh;
    p.rect(dx - 2, dy - 2, dw + 4, dh + 2, C.stone1);
    p.rect(dx, dy, dw, dh, C.void);
    p.dith(function (x, y) { return x >= dx && x < dx + dw && y >= dy && y < dy + dh ? 0.25 * (1 - (y - dy) / dh) : 0; }, C.sky[Math.min(2, C.sky.length - 1)]);
    var lx = Math.round(w * 0.78), ly = 12;
    p.dith(function (x, y) { var d = Math.hypot(x + 0.5 - lx, y + 0.5 - ly - 4); return d < 22 ? 0.42 * (1 - d / 22) : 0; }, mix(C.sky[C.sky.length - 1], C.flame, 0.35));
    p.rect(lx, 2, 1, 6, C.stone2);
    p.rect(lx - 2, 8, 5, 6, C.stone2);
    p.rect(lx - 1, 9, 3, 4, C.flame);
    p.set(lx, 10, C.flame2);
    p.rect(0, h - 10, w, 10, C.stone0);
    for (var k = 0; k < w; k += 5) p.set(k + Math.floor(R() * 4), h - 9 + Math.floor(R() * 8), C.stone1);
  }
  var FONDOS = { noche: fondoNoche, abismo: fondoAbismo, pergamino: fondoPergamino, bruma: fondoBruma, galpon: fondoGalpon };
  function escena(w, h, seed) {
    var p = new PB(w, h), R = rng(seed || 7);
    var f = typeof T.fondo === 'function' ? T.fondo : FONDOS[T.fondo] || fondoGalpon;
    f(p, w, h, R, C, BAY);
    return p;
  }

  /* ---------- el mostrador (franja de abajo de la escena) ---------- */
  function mostrador(w, h) {
    var p = new PB(w, h);
    p.rect(0, 0, w, 2, C.gold2);
    p.rect(0, 2, w, 1, C.gold3);
    p.rect(0, 3, w, h - 3, C.stone2);
    for (var x = 0; x < w; x += 23) p.rect(x, 3, 1, h - 3, C.stone1);
    p.dith(function (x, y) { return y > 3 ? 0.5 * (y - 3) / (h - 3) : 0; }, C.stone1);
    p.rect(0, h - 1, w, 1, C.void);
    return p;
  }

  /* ---------- la fila: siluetas que esperan atrás (la fila no se termina) ---------- */
  function fila(w, h, seed) {
    var p = new PB(w, h), R = rng(seed || 3), n = 7;
    var col = mix(C.sky[Math.min(1, C.sky.length - 1)], C.void, 0.55);
    var col2 = mix(C.sky[Math.min(2, C.sky.length - 1)], C.void, 0.4);
    for (var i = 0; i < n; i++) {
      var s = 0.55 + R() * 0.25, x = 4 + i * (w - 8) / n + R() * 4, base = h - 1;
      var hr = 3.2 * s * 2, bw = 7 * s * 2, bh = 14 * s * 2, c = i % 2 ? col : col2;
      p.inside(function (X, Y) { var t = (base - Y) / bh; return Y <= base && Y >= base - bh && Math.abs(X - x) <= bw * (0.55 + 0.45 * (1 - t)) / 2 + 0.5; }, c);
      p.disc(x, base - bh - hr * 0.7, hr, c);
      if (R() > 0.55) p.rect(x - hr - 1, base - bh - hr * 1.3, hr * 2 + 2, 1, c);
    }
    return p;
  }

  /* ---------- viajero provisorio (mientras no hay imágenes): una figura de 32 x 40 ---------- */
  var PIELES = ['#c9a27e', '#a77b57', '#7d5a3f', '#e0bf9c', '#8f7a6a', '#b8b0a2'];
  function silueta(seed, rol) {
    var p = new PB(32, 40), R = rng(seed * 7919 + 13);
    var zs = ['z1', 'z2', 'z3', 'z4'], z = ZONE[zs[Math.floor(R() * 4)]];
    var ropa = z[2], ropaOsc = z[1], ropaLuz = z[3];
    var piel = PIELES[Math.floor(R() * PIELES.length)];
    var cx = 16, base = 40, top = 22 + Math.floor(R() * 3), anch = 9 + R() * 3;
    // cuerpo
    p.inside(function (x, y) { if (y < top || y > base) return false; var t = (y - top) / (base - top); return Math.abs(x - cx) <= anch * (0.55 + 0.45 * t) + 0.3; }, function (x) { return x < cx - 3 ? ropaOsc : x > cx + 4 ? ropaLuz : ropa; });
    // cabeza
    var hy = top - 6, hr = 5.2 + R() * 0.8;
    p.disc(cx, hy, hr, piel);
    p.inside(function (x, y) { return Math.hypot(x - cx, y - hy) <= hr && x > cx + 1.5; }, mix(piel, '#000000', 0.18));
    var estilo = R();
    if (estilo < 0.45) { // capucha
      p.ring(cx, hy + 0.5, hr - 0.2, hr + 2.4, ropaOsc);
      p.inside(function (x, y) { return y > hy + 2 && y < top + 1 && Math.abs(x - cx) < hr + 2.4 && Math.hypot(x - cx, y - hy) > hr - 0.5; }, ropaOsc);
    } else if (estilo < 0.8) { // sombrero
      var hc = R() > 0.5 ? C.stone1 : ropaOsc;
      p.rect(cx - hr - 3, hy - hr + 1, hr * 2 + 6, 2, hc);
      p.rect(cx - hr + 1, hy - hr - 4, hr * 2 - 2, 5, hc);
      p.rect(cx - hr + 1, hy - hr - 1, hr * 2 - 2, 1, C.gold2);
    } else { // pelo
      var pc = ['#2a1d14', '#4a3423', '#8a8070', '#1b1b1f'][Math.floor(R() * 4)];
      p.inside(function (x, y) { return Math.hypot(x - cx, y - hy) <= hr + 0.6 && y < hy - 1.2; }, pc);
    }
    // ojos
    var ojo = R() > 0.82 ? C.flame : '#16120f';
    p.set(cx - 2, hy, ojo); p.set(cx + 2, hy, ojo);
    // lo que trae, según el papel
    if (rol === 'pasan') { p.rect(cx - 4, top + 6, 8, 7, C.bone); p.rect(cx - 3, top + 8, 6, 1, C.stone3); p.rect(cx - 3, top + 10, 4, 1, C.stone3); }
    else if (rol === 'consultan') { p.rect(cx + 6, top + 4, 3, 4, C.gold2); p.rect(cx + 6, top + 5, 3, 2, C.flame); p.set(cx + 7, top + 3, C.stone3); }
    else { p.rect(cx - 7, top + 7, 6, 5, mix(C.bone, C.gold1, 0.4)); p.set(cx - 5, top + 9, C.blood2); p.set(cx - 4, top + 8, C.stone3); }
    p.outline(C.void);
    return p;
  }

  /* ---------- el sello (ícono de la app) ---------- */
  function sello(lit) {
    var p = new PB(41, 41), c = 20.5;
    if (lit) p.dith(function (x, y) { var d = Math.hypot(x + 0.5 - c, y + 0.5 - c); return d > 17 && d < 20.5 ? 0.6 * (1 - (d - 17) / 3.5) : 0; }, C.gold1);
    p.inside(function (x, y) { return Math.hypot(x - c, y - c) <= 17; }, function (x, y) { return x + y < 2 * c - 6 ? C.gold3 : x + y > 2 * c + 8 ? C.gold1 : C.gold2; });
    p.ring(c, c, 13.2, 14.6, C.gold0);
    p.inside(function (x, y) { return Math.hypot(x - c, y - c) <= 13.2; }, C.blood2);
    p.inside(function (x, y) { return Math.hypot(x - c, y - c) <= 13.2 && x + y < 2 * c - 4; }, C.blood3);
    // una puerta con arco, en el centro del sello
    p.inside(function (x, y) { return Math.abs(x - c) <= 5 && y >= c - 3 && y <= c + 8; }, C.gold4);
    p.inside(function (x, y) { return Math.hypot(x - c, y - (c - 3)) <= 5; }, C.gold4);
    p.inside(function (x, y) { return Math.abs(x - c) <= 3 && y >= c - 3 && y <= c + 8; }, C.blood1);
    p.inside(function (x, y) { return Math.hypot(x - c, y - (c - 3)) <= 3 && y < c - 3 + 0.5; }, C.blood1);
    p.rect(c - 7, c + 8, 15, 2, C.gold4);
    p.outline(C.void);
    return p;
  }


  /* ---------- género mazmorra, mientras no hay imágenes: la sala y las criaturas, dibujadas ---------- */
  // La sala: 240 x 150 en perspectiva, con dos antorchas en las paredes y una puerta al fondo, que es por donde llega
  // la criatura (en el tema, como escena.ventana). Prendida: antorchas encendidas, reja arriba. Apagada: a oscuras,
  // reja baja. El motor las usa como las dos imágenes del puesto, así la reja sube y baja como la persiana.
  var SW = 240, SH = 150, VX = 120, VY = 66;
  var FONDO = [60, 16, 180, 118], HUECO = [99, 38, 141, 118], ANTORCHAS = [[31, 58], [209, 58]];
  function salaMazmorra(prendida) {
    var p = new PB(SW, SH), R = rng(91);
    var rampa = [C.void, C.stone0, C.stone1, C.stone2, C.stone3, C.stone4];
    var frio = C.sky[Math.min(2, C.sky.length - 1)];
    var vari = {};   // variación de cada bloque de piedra
    function v(k) { if (vari[k] === undefined) vari[k] = R() * 0.9 - 0.45; return vari[k]; }
    function luz(x, y) {
      if (!prendida) return 0.2 + 0.08 * (1 - y / SH);
      var l = 0.2;
      ANTORCHAS.forEach(function (a) { var d = Math.hypot(x - a[0], (y - a[1]) * 1.1); l += 1.05 / (1 + Math.pow(d / 40, 2)); });
      return Math.min(1.3, l);
    }
    function tinta(nivel, x, y) {
      var L = luz(x, y), val = nivel * (0.3 + 0.78 * L), b = (BAY[y & 3][x & 3] + 0.5) / 16 - 0.5;
      var i = Math.max(0, Math.min(5, Math.round(val + b * 0.95)));
      var c = rampa[i];
      if (!prendida) return mix(c, frio, 0.3);
      return L > 0.5 ? mix(c, C.flame, Math.min(0.3, (L - 0.5) * 0.42)) : c;
    }
    // piedra en bloques: u a lo largo, w a lo alto (en píxeles de la pared del fondo)
    function bloque(u, w, largo, alto, semilla) {
      var fila = Math.floor(w / alto), du = (fila % 2) * largo / 2, col = Math.floor((u + du) / largo);
      var fu = ((u + du) % largo + largo) % largo, fw = ((w % alto) + alto) % alto;
      if (fu < 1 || fw < 1) return 1;                               // junta
      var n = 3.1 + v(semilla + ':' + fila + ':' + col);
      if (fw < 2) n += 0.7; else if (fw >= alto - 1) n -= 0.6;      // canto de arriba con luz, de abajo en sombra
      return n;
    }
    for (var y = 0; y < SH; y++) for (var x = 0; x < SW; x++) {
      var dx = x + 0.5 - VX, dy = y + 0.5 - VY, n, s;
      if (x >= FONDO[0] && x < FONDO[2] && y >= FONDO[1] && y < FONDO[3]) {
        n = bloque(x, y - FONDO[1], 16, 8, 'f');
      } else if (dx < 0 && Math.abs(dy * (FONDO[0] - VX) / dx) <= (dy < 0 ? VY - FONDO[1] : FONDO[3] - VY) && x < FONDO[0]) {
        s = (FONDO[0] - VX) / dx;                                   // pared izquierda
        n = bloque(1 / s * 60, dy * s + VY - FONDO[1], 14, 8, 'i') - (1 - s) * 0.9;
      } else if (dx > 0 && Math.abs(dy * (FONDO[2] - VX) / dx) <= (dy < 0 ? VY - FONDO[1] : FONDO[3] - VY) && x >= FONDO[2]) {
        s = (FONDO[2] - VX) / dx;                                   // pared derecha
        n = bloque(1 / s * 60, dy * s + VY - FONDO[1], 14, 8, 'd') - (1 - s) * 0.9;
      } else if (dy < 0) {
        s = (FONDO[1] - VY) / dy;                                   // techo: vigas
        var z = 1 / s;
        n = ((z * 4) % 1) < 0.28 ? 1.6 : 0.9;
      } else {
        s = (FONDO[3] - VY) / dy;                                   // piso: losas
        var u = dx * s + VX, zz = 1 / s;
        n = bloque(u, zz * 40, 24, 9, 'p') - 0.4;
      }
      p.set(x, y, tinta(n, x, y));
    }
    // el marco de la puerta: jambas, dintel y clave, de piedra más clara
    var mx0 = HUECO[0] - 5, mx1 = HUECO[2] + 5, my0 = HUECO[1] - 7;
    for (y = my0; y < HUECO[3]; y++) for (x = mx0; x < mx1; x++) {
      if (x >= HUECO[0] && x < HUECO[2] && y >= HUECO[1]) continue;
      var nb = y < HUECO[1] ? bloque(x - mx0 + 3, y - my0, 11, 7, 'm') + 0.6 : bloque(y - my0, x < HUECO[0] ? x - mx0 : mx1 - x, 9, 5, 'j') + 0.5;
      if (x === mx0 || x === mx1 - 1) nb -= 1.2;
      p.set(x, y, tinta(nb, x, y));
    }
    for (y = my0 - 3; y < HUECO[1]; y++) for (x = VX - 5; x < VX + 5; x++) p.set(x, y, tinta(4.2 - (x === VX - 5 || x === VX + 4 ? 1 : 0) - (y === my0 - 3 ? -0.6 : 0), x, y));
    // adentro de la puerta: oscuro, con escalones que bajan
    for (y = HUECO[1]; y < HUECO[3]; y++) for (x = HUECO[0]; x < HUECO[2]; x++) {
      var prof = (HUECO[3] - y) / (HUECO[3] - HUECO[1]);
      var esc = y > HUECO[3] - 22 && ((HUECO[3] - y) % 6 === 0) ? 0.5 * (1 - prof) : 0;
      var cc = esc && prendida ? mix(C.void, C.stone1, esc) : C.void;
      p.set(x, y, cc);
    }
    // telarañas en los rincones de arriba
    [[FONDO[0] + 1, 1], [FONDO[2] - 2, -1]].forEach(function (t) {
      for (var k = 0; k < 9; k++) { p.set(t[0] + t[1] * k, FONDO[1] + 1 + Math.floor(k * 0.4), mix(C.stone3, C.bone3, 0.3)); p.set(t[0] + t[1] * Math.floor(k * 0.5), FONDO[1] + 1 + k, mix(C.stone3, C.bone3, 0.3)); }
      for (var j = 3; j < 9; j += 3) for (var i = 0; i <= j; i++) p.set(t[0] + t[1] * (j - i), FONDO[1] + 1 + Math.round(i * 0.9), mix(C.stone2, C.bone3, 0.25));
    });
    // huesos en el piso
    [[72, 131], [168, 136]].forEach(function (h, k) {
      var hc = prendida ? mix(C.bone2, C.flame, 0.15) : mix(C.bone4, frio, 0.4);
      p.rect(h[0], h[1], 7, 1, hc); p.set(h[0] - 1, h[1] - 1, hc); p.set(h[0] - 1, h[1] + 1, hc); p.set(h[0] + 7, h[1] - 1, hc); p.set(h[0] + 7, h[1] + 1, hc);
      if (k === 0) { p.disc(h[0] + 12, h[1] - 1, 2.6, hc); p.set(h[0] + 11, h[1] - 1, C.void); p.set(h[0] + 13, h[1] - 1, C.void); }
    });
    // las antorchas: soporte de hierro, mango y llama (apagadas, solo la punta quemada)
    ANTORCHAS.forEach(function (a) {
      var ax = a[0], ay = a[1], hierro = prendida ? C.stone1 : C.stone0;
      p.rect(ax - 2, ay + 6, 5, 2, hierro); p.rect(ax - 1, ay + 8, 3, 3, hierro);
      p.rect(ax, ay - 1, 2, 9, prendida ? mix(C.ember, C.void, 0.45) : mix(C.ember, C.void, 0.75));
      if (prendida) {
        p.inside(function (X, Y) { var t = (ay - Y) / 9; return t >= 0 && t <= 1 && Math.abs(X - ax - 1) <= 3.2 * Math.sin(Math.PI * Math.min(1, t * 1.15 + 0.08)) * (1 - t * 0.35); }, C.ember);
        p.inside(function (X, Y) { var t = (ay - Y) / 7; return t >= 0 && t <= 1 && Math.abs(X - ax - 1) <= 2.1 * Math.sin(Math.PI * Math.min(1, t * 1.1 + 0.1)) * (1 - t * 0.3); }, C.flame);
        p.inside(function (X, Y) { var t = (ay - 1 - Y) / 4; return t >= 0 && t <= 1 && Math.abs(X - ax - 1) <= 1.1 * Math.sin(Math.PI * Math.min(1, t + 0.15)); }, C.flame2);
      } else { p.rect(ax, ay - 2, 2, 2, C.void); }
    });
    // la reja (solo abajo): barrotes de hierro con puntas
    if (!prendida) {
      var hie = mix(C.stone3, frio, 0.2), hie2 = mix(C.stone4, frio, 0.15);
      for (x = HUECO[0] + 2; x < HUECO[2] - 1; x += 6) {
        p.rect(x, HUECO[1], 2, HUECO[3] - HUECO[1] - 2, hie); p.rect(x, HUECO[1], 1, HUECO[3] - HUECO[1] - 2, hie2);
        p.set(x, HUECO[3] - 2, hie2); p.set(x + 1, HUECO[3] - 2, hie);
      }
      for (y = HUECO[1] + 8; y < HUECO[3] - 6; y += 16) { p.rect(HUECO[0], y, HUECO[2] - HUECO[0], 2, hie); p.rect(HUECO[0], y, HUECO[2] - HUECO[0], 1, hie2); }
    }
    // viñeta: los bordes se pierden en lo oscuro
    p.each(function (x, y, c) { var d = Math.hypot((x - VX) / VX, (y - VY) / (SH * 0.62)); return d > 0.82 && ((BAY[y & 3][x & 3] + 0.5) / 16) < (d - 0.82) * 1.6 ? mix(c, C.void, 0.55) : c; });
    return p;
  }

  // Una criatura por concepto (la semilla sale del id): bestia, espectro, ojo, gólem o sombra, con su paleta.
  // 70 x 80, de frente y simétrica; los ojos brillan y un borde de luz la separa de lo oscuro de la puerta.
  function criatura(seed) {
    var h = ((seed >>> 0) ^ 0x9e3779b9) >>> 0;
    h = Math.imul(h ^ (h >>> 16), 0x85ebca6b); h = Math.imul(h ^ (h >>> 13), 0xc2b2ae35); h = (h ^ (h >>> 16)) >>> 0;
    var R = rng(h), K = 1.25, W = 56, H = 64, cx = W / 2;
    R(); R();
    var p = new PB(Math.round(W * K), Math.round(H * K));
    var tipos = ['bestia', 'espectro', 'ojo', 'golem', 'sombra'], tipo = tipos[Math.floor(R() * tipos.length)];
    var pals = [ZONE.z1, ZONE.z2, ZONE.z3, ZONE.z4, [C.stone0, C.stone1, C.stone2, C.stone3], [C.blood0, C.blood1, C.blood2, C.blood3], [C.gold0, C.gold1, C.gold2, C.gold3]];
    var zz = [ZONE.z1, ZONE.z2, ZONE.z3, ZONE.z4][Math.floor(R() * 4)];
    var pal = tipo === 'sombra' ? [C.void, mix(C.stone0, zz[1], 0.5), mix(C.stone1, zz[2], 0.5), mix(C.stone3, zz[3], 0.55)] : pals[Math.floor(R() * pals.length)];
    var ojos = [C.flame2, C.flame, C.blood3, '#d6ecff', ZONE.z3[3], C.gold4][Math.floor(R() * 6)];
    var hueso = mix(C.bone, pal[3], 0.25);
    function seg(x, y, x0, y0, x1, y1) { var vx = x1 - x0, vy = y1 - y0, t = Math.max(0, Math.min(1, ((x - x0) * vx + (y - y0) * vy) / (vx * vx + vy * vy))); return [Math.hypot(x - x0 - vx * t, y - y0 - vy * t), t]; }
    function caja(x, y, x0, y0, x1, y1, r) { var qx = Math.max(x0 + r - x, 0, x - (x1 - r)), qy = Math.max(y0 + r - y, 0, y - (y1 - r)); return Math.hypot(qx, qy) <= r; }
    // forma(x, y) → 0 nada, 1 cuerpo, 2 hueco oscuro, 3 brillo de ojos, 4 hueso o cuerno, 5 blanco del ojo, 6 pupila, 7 dientes
    var f;
    if (tipo === 'bestia') {
      var rx = 11 + R() * 4, ry = 11 + R() * 3, ty = 37, hy = 19 + R() * 2, hr = 7 + R() * 2, cuernos = R() < 0.8, cl = 5 + R() * 5;
      f = function (x, y) {
        var X = Math.abs(x - cx);
        if (Math.hypot(X - 2.2, y - (hy - 0.5)) <= 1.3 && y < hy) return 3;
        if (y > hy + 3 && y < hy + 5.2 && X < 4) return (Math.floor(x) % 2 && y < hy + 4.2) ? 7 : 2;
        if (cuernos) { var c = seg(X, y, hr * 0.55, hy - hr * 0.55, hr + cl * 0.7, hy - hr - cl); if (c[0] <= 2.6 - c[1] * 1.8) return 4; }
        if (Math.hypot(X, y - hy) <= hr || Math.hypot(X / rx, (y - ty) / ry) <= 1 || (X < hr * 0.7 && y > hy && y < ty)) return 1;
        var b = seg(X, y, rx * 0.8, ty - ry * 0.55, rx + 6, ty + 9); if (b[0] <= 3.6) return 1;
        if (seg(X, y, rx + 6, ty + 9, rx + 7.5, ty + 13)[0] <= 1) return 4;
        if (seg(X, y, 6, ty + ry * 0.6, 7.5, 61)[0] <= 4.2) return 1;
        return 0;
      };
    } else if (tipo === 'espectro') {
      var fase = R() * 6, ancho = 14 + R() * 4;
      f = function (x, y) {
        var X = Math.abs(x - cx), hw = y < 22 ? Math.sqrt(Math.max(0, 81 - (y - 15) * (y - 15))) + 0.5 : 9.5 + (ancho - 9.5) * Math.min(1, (y - 22) / 28);
        var borde = 51 + 3.5 * Math.sin(x * 0.8 + fase) + 2 * Math.sin(x * 1.9);
        if (Math.hypot((X) / 5.5, (y - 16) / 5) <= 1) return Math.hypot(X - 2.1, y - 16.5) <= 1.2 ? 3 : 2;
        var m = seg(X, y, 9, 26, 15.5, 41); if (m[0] <= 3.4) return 1;
        if (seg(X, y, 15.5, 41, 17, 45)[0] <= 0.9 || seg(X, y, 15, 41.5, 15, 46)[0] <= 0.8) return 4;
        if (y >= 6 && y <= borde && X <= hw) return ((BAY[Math.floor(y) & 3][Math.floor(x) & 3] + 0.5) / 16) < (y - 40) / 18 ? 0 : 1;
        return 0;
      };
    } else if (tipo === 'ojo') {
      var r0 = 13 + R() * 3, cy = 25, pupR = R() < 0.5, nt = 4 + Math.floor(R() * 3), puas = 5 + Math.floor(R() * 3);
      f = function (x, y) {
        var X = Math.abs(x - cx), d = Math.hypot(x - cx, y - cy), ang = Math.atan2(y - cy, x - cx);
        if (Math.hypot(x - cx, y - (cy - 2)) <= 7.5) { var di = Math.hypot(x - cx, y - (cy - 2)); return di <= 1.6 || (pupR && Math.abs(x - cx) < 0.8 && di < 3.6) ? 6 : di <= 4 ? 3 : 5; }
        if (y > cy + 6 && y < cy + 8.5 && X < 6) return y < cy + 7.4 && Math.floor(x) % 2 ? 7 : 2;
        if (d <= r0) return 1;
        if (y < cy) { var a = (ang + Math.PI) / Math.PI * puas, fa = Math.abs((a % 1) - 0.5); if (d <= r0 + 5 * (1 - fa * 2.4) && fa < 0.38) return 4; }
        for (var k = 0; k < nt; k++) {
          var tx = cx + (k - (nt - 1) / 2) * (r0 * 1.5 / nt);
          if (y > cy + r0 * 0.6 && y < 61) { var t = (y - cy - r0 * 0.6) / (61 - cy - r0 * 0.6), w = 2.8 * (1 - t) + 0.6; if (Math.abs(x - tx - 2.6 * Math.sin(t * 7 + k * 1.7) * t) <= w / 1.4) return 1; }
        }
        return 0;
      };
    } else if (tipo === 'golem') {
      var grietas = []; for (var g = 0, gy = 24; g < 3; g++, gy += 6) grietas.push([gy + R() * 2, 2 + R() * 8]);
      f = function (x, y) {
        var X = Math.abs(x - cx);
        if (y >= 13 && y < 14.5 && X >= 1.5 && X < 4.5) return 3;
        if (caja(x, y, cx - 6.5, 7, cx + 6.5, 20, 2.5)) return 1;
        if (caja(x, y, cx - 13.5, 20, cx + 13.5, 44, 4)) {
          for (var q = 0; q < grietas.length; q++) if (Math.abs(y - grietas[q][0] - Math.abs(X - grietas[q][1]) * 0.45) < 0.6 && X < grietas[q][1] + 6) return 3;
          return (Math.abs(y - 32) < 0.5 || Math.abs(X - 6.5) < 0.5) ? 2 : 1;
        }
        if (caja(X, y, 14, 19, 21, 42, 3) || caja(X, y, 13.5, 40, 22.5, 50, 3.5)) return 1;
        if (caja(X, y, 3.5, 43, 11.5, 62, 2)) return 1;
        return 0;
      };
    } else {
      // sombra: alta y flaca, de brazos larguísimos, con una sonrisa que brilla
      var brazo = 49 + R() * 7, capucha = R() < 0.55;
      f = function (x, y) {
        var X = Math.abs(x - cx);
        if (Math.hypot(X - 2, y - 10) <= 0.9) return 3;
        if (y > 12.6 && y < 13.8 && X < 3.6) return 7;
        if (capucha && y < 13 && Math.hypot(X, y - 9.5) <= 7.4 && Math.hypot(X, y - 10) > 5.3) return 1;
        if (Math.hypot(X, y - 10) <= 5.4) return 1;
        var hw = 3.6 + (y - 15) / 45 * 4.8 + (y > 54 ? Math.abs(Math.sin(x * 1.7)) * 1.6 : 0);
        if (y >= 15 && y <= 61 && X <= hw) return 1;
        if (seg(X, y, 3.5, 17.5, 9.5, 21)[0] <= 2.3) return 1;
        if (seg(X, y, 9.5, 21, 15.5, brazo)[0] <= 1.7) return 1;
        for (var k = -1; k <= 1; k++) if (seg(X, y, 15.5, brazo, 15.5 + k * 2.1, brazo + 6)[0] <= 0.7) return 4;
        return 0;
      };
    }
    // color por pixel, con luz de arriba a la izquierda y trama
    var M = [];
    for (var py = 0; py < p.h; py++) for (var px = 0; px < p.w; px++) M[py * p.w + px] = f((px + 0.5) / K, (py + 0.5) / K);
    var at = function (px, py) { return px < 0 || py < 0 || px >= p.w || py >= p.h ? 0 : M[py * p.w + px]; };
    for (py = 0; py < p.h; py++) for (px = 0; px < p.w; px++) {
      var m = at(px, py); if (!m) continue;
      var c;
      if (m === 1 || m === 4) {
        var l = 0.62 - py / p.h * 0.55 + (cx * K - px) / p.w * 0.35 + ((BAY[py & 3][px & 3] + 0.5) / 16 - 0.5) * 0.3;
        var ramp = m === 4 ? [mix(hueso, C.void, 0.55), mix(hueso, C.void, 0.3), hueso, mix(hueso, '#ffffff', 0.25)] : pal;
        c = ramp[Math.max(1, Math.min(3, Math.round(1 + l * 2.4)))];
        if (!at(px, py - 1) || !at(px - 1, py)) c = mix(ramp[3], '#ffffff', m === 4 ? 0.3 : 0.12);   // borde de luz
      } else if (m === 2) c = C.void;
      else if (m === 3) c = ojos;
      else if (m === 5) c = mix(C.bone, '#ffffff', 0.4);
      else if (m === 6) c = C.void;
      else c = mix(C.bone, pal[3], 0.15);
      p.set(px, py, c);
    }
    p.outline(mix(pal[0], C.void, 0.5));
    return p;
  }

  /* ---------- estilo ilustrado: los mismos dibujos, con formas suaves (lienzo común, sin pixel) ---------- */
  function rgba(c, a) { var h = hx(c); return 'rgba(' + h[0] + ',' + h[1] + ',' + h[2] + ',' + a + ')'; }
  function lienzo(w, h) { var cv = document.createElement('canvas'); cv.width = w; cv.height = h; return cv; }
  function escenaSuave(w, h, seed) {
    var cv = lienzo(w, h), x = cv.getContext('2d'), R = rng(seed || 7);
    if (typeof T.fondo === 'function') { T.fondo(x, w, h, R, C); return cv; }
    var g = x.createLinearGradient(0, 0, 0, h);
    C.sky.forEach(function (c, i) { g.addColorStop(i / Math.max(1, C.sky.length - 1), c); });
    x.fillStyle = g; x.fillRect(0, 0, w, h);
    var lx = w * 0.78, ly = h * 0.24;
    var rg = x.createRadialGradient(lx, ly, 2, lx, ly, h * 0.95);
    rg.addColorStop(0, rgba(C.flame, 0.32)); rg.addColorStop(1, rgba(C.flame, 0));
    x.fillStyle = rg; x.fillRect(0, 0, w, h);
    // planos que se pierden (colinas, techos, estantes: formas vagas que no compiten con el viajero)
    [[0.58, C.sky[Math.max(0, C.sky.length - 2)], 0.55], [0.7, C.sky[1], 0.75], [0.82, C.void, 0.9]].forEach(function (L, k) {
      var ph = R() * 9, amp = h * (0.05 + k * 0.02);
      x.beginPath(); x.moveTo(0, h);
      for (var X = 0; X <= w; X += w / 40) x.lineTo(X, h * L[0] - amp * (0.6 * Math.sin(X / w * 7 + ph) + 0.4 * Math.sin(X / w * 17 + ph * 2)));
      x.lineTo(w, h); x.closePath(); x.globalAlpha = L[2]; x.fillStyle = L[1]; x.fill(); x.globalAlpha = 1;
    });
    var vg = x.createRadialGradient(w / 2, h * 0.45, h * 0.25, w / 2, h * 0.45, w * 0.7);
    vg.addColorStop(0, 'rgba(0,0,0,0)'); vg.addColorStop(1, 'rgba(0,0,0,0.32)');
    x.fillStyle = vg; x.fillRect(0, 0, w, h);
    return cv;
  }
  function mostradorSuave(w, h) {
    var cv = lienzo(w, h), x = cv.getContext('2d');
    var g = x.createLinearGradient(0, 0, 0, h);
    g.addColorStop(0, C.gold3); g.addColorStop(0.12, C.gold2); g.addColorStop(0.2, C.stone3); g.addColorStop(1, C.stone1);
    x.fillStyle = g; x.fillRect(0, 0, w, h);
    x.fillStyle = rgba(C.bone, 0.25); x.fillRect(0, 1, w, 1.5);
    x.strokeStyle = rgba(C.void, 0.18); x.lineWidth = 1;
    for (var k = 0; k < 6; k++) { x.beginPath(); var y = h * (0.35 + k * 0.1); x.moveTo(0, y); x.bezierCurveTo(w * 0.3, y + 2, w * 0.6, y - 2, w, y + 1); x.stroke(); }
    return cv;
  }
  function filaSuave(w, h, seed) {
    var cv = lienzo(w, h), x = cv.getContext('2d'), R = rng(seed || 3), n = 7;
    for (var i = 0; i < n; i++) {
      var s = 0.6 + R() * 0.3, cx = w * (0.04 + i / n) + R() * w * 0.03, base = h, bh = h * 0.62 * s, bw = h * 0.42 * s, hr = h * 0.13 * s;
      x.fillStyle = rgba(i % 2 ? C.sky[Math.min(1, C.sky.length - 1)] : C.void, 0.85);
      x.beginPath(); x.moveTo(cx - bw / 2, base); x.quadraticCurveTo(cx - bw / 2.2, base - bh, cx, base - bh); x.quadraticCurveTo(cx + bw / 2.2, base - bh, cx + bw / 2, base); x.fill();
      x.beginPath(); x.arc(cx, base - bh - hr * 0.8, hr, 0, Math.PI * 2); x.fill();
    }
    return cv;
  }
  function siluetaSuave(seed, rol) {
    var W = 160, H = 200, cv = lienzo(W, H), x = cv.getContext('2d'), R = rng(seed * 7919 + 13);
    var zs = ['z1', 'z2', 'z3', 'z4'], z = ZONE[zs[Math.floor(R() * 4)]];
    var piel = PIELES[Math.floor(R() * PIELES.length)], cx = W / 2, top = 112 + R() * 8, hy = top - 34, hr = 27 + R() * 4;
    x.shadowColor = 'rgba(0,0,0,0.35)'; x.shadowBlur = 8; x.shadowOffsetY = 3;
    var g = x.createLinearGradient(cx - 50, 0, cx + 50, 0); g.addColorStop(0, z[1]); g.addColorStop(0.55, z[2]); g.addColorStop(1, z[3]);
    x.fillStyle = g;
    x.beginPath(); x.moveTo(cx - 62, H); x.bezierCurveTo(cx - 60, top + 20, cx - 48, top, cx, top - 2); x.bezierCurveTo(cx + 48, top, cx + 60, top + 20, cx + 62, H); x.closePath(); x.fill();
    x.shadowColor = 'transparent';
    x.fillStyle = mix(piel, '#000000', 0.12); x.fillRect(cx - 9, hy + hr - 6, 18, 16);
    var hg = x.createRadialGradient(cx - 8, hy - 8, 4, cx, hy, hr); hg.addColorStop(0, mix(piel, '#ffffff', 0.15)); hg.addColorStop(1, mix(piel, '#000000', 0.12));
    x.fillStyle = hg; x.beginPath(); x.ellipse(cx, hy, hr * 0.92, hr, 0, 0, Math.PI * 2); x.fill();
    var estilo = R();
    if (estilo < 0.4) { x.strokeStyle = z[1]; x.lineWidth = 13; x.beginPath(); x.arc(cx, hy + 4, hr + 5, Math.PI * 1.02, Math.PI * 1.98 + 0.9); x.stroke(); x.beginPath(); x.arc(cx, hy + 4, hr + 5, Math.PI * 0.98, Math.PI * 1.1); x.stroke(); }
    else if (estilo < 0.75) { x.fillStyle = R() > 0.5 ? C.stone1 : z[0]; x.beginPath(); x.ellipse(cx, hy - hr * 0.62, hr * 1.45, 7, 0, 0, Math.PI * 2); x.fill(); x.beginPath(); x.moveTo(cx - hr * 0.75, hy - hr * 0.6); x.lineTo(cx - hr * 0.62, hy - hr * 1.5); x.lineTo(cx + hr * 0.62, hy - hr * 1.5); x.lineTo(cx + hr * 0.75, hy - hr * 0.6); x.fill(); x.fillStyle = C.gold2; x.fillRect(cx - hr * 0.7, hy - hr * 0.82, hr * 1.4, 4); }
    else { x.fillStyle = ['#2a1d14', '#4a3423', '#8a8070', '#1b1b1f'][Math.floor(R() * 4)]; x.beginPath(); x.ellipse(cx, hy - hr * 0.35, hr * 0.98, hr * 0.72, 0, Math.PI, Math.PI * 2); x.fill(); }
    x.fillStyle = '#1b1612'; x.beginPath(); x.ellipse(cx - hr * 0.36, hy + 2, 2.6, 3.4, 0, 0, Math.PI * 2); x.ellipse(cx + hr * 0.36, hy + 2, 2.6, 3.4, 0, 0, Math.PI * 2); x.fill();
    if (rol === 'pasan') { x.fillStyle = C.bone; x.save(); x.translate(cx, top + 42); x.rotate(-0.08); x.fillRect(-20, -14, 40, 30); x.fillStyle = C.stone3; x.fillRect(-14, -6, 28, 2.5); x.fillRect(-14, 1, 20, 2.5); x.restore(); }
    else if (rol === 'consultan') { var lg = x.createRadialGradient(cx + 40, top + 30, 2, cx + 40, top + 30, 26); lg.addColorStop(0, rgba(C.flame, 0.8)); lg.addColorStop(1, rgba(C.flame, 0)); x.fillStyle = lg; x.fillRect(cx + 10, top, 60, 60); x.fillStyle = C.gold2; x.fillRect(cx + 33, top + 20, 14, 18); x.fillStyle = C.flame2; x.fillRect(cx + 36, top + 24, 8, 10); }
    else { x.fillStyle = mix(C.bone, C.gold1, 0.35); x.save(); x.translate(cx - 28, top + 44); x.rotate(0.25); x.fillRect(-18, -12, 36, 26); x.strokeStyle = C.blood2; x.lineWidth = 2; x.beginPath(); x.moveTo(-10, 4); x.lineTo(-2, -4); x.lineTo(6, 2); x.lineTo(12, -6); x.stroke(); x.restore(); }
    return cv;
  }
  function selloSuave(lit, S) {
    S = S || 256; var cv = lienzo(S, S), x = cv.getContext('2d'), c = S / 2, r = S * 0.42;
    if (lit) { var gl = x.createRadialGradient(c, c, r * 0.8, c, c, r * 1.18); gl.addColorStop(0, rgba(C.gold3, 0.5)); gl.addColorStop(1, rgba(C.gold3, 0)); x.fillStyle = gl; x.fillRect(0, 0, S, S); }
    var g = x.createLinearGradient(0, 0, S, S); g.addColorStop(0, C.gold4); g.addColorStop(0.5, C.gold2); g.addColorStop(1, C.gold1);
    x.fillStyle = g; x.beginPath(); x.arc(c, c, r, 0, Math.PI * 2); x.fill();
    x.fillStyle = C.blood2; x.beginPath(); x.arc(c, c, r * 0.8, 0, Math.PI * 2); x.fill();
    x.strokeStyle = C.gold0; x.lineWidth = S * 0.012; x.beginPath(); x.arc(c, c, r * 0.86, 0, Math.PI * 2); x.stroke();
    var dw = r * 0.62, dt = c - r * 0.42, db = c + r * 0.5;
    x.fillStyle = C.gold4; x.beginPath(); x.moveTo(c - dw / 2, db); x.lineTo(c - dw / 2, dt + dw / 2); x.arc(c, dt + dw / 2, dw / 2, Math.PI, 0); x.lineTo(c + dw / 2, db); x.closePath(); x.fill();
    x.fillStyle = C.blood1; var iw = dw * 0.6; x.beginPath(); x.moveTo(c - iw / 2, db); x.lineTo(c - iw / 2, dt + dw / 2 + 4); x.arc(c, dt + dw / 2 + 4, iw / 2, Math.PI, 0); x.lineTo(c + iw / 2, db); x.closePath(); x.fill();
    x.fillStyle = C.gold4; x.fillRect(c - r * 0.5, db, r, S * 0.03);
    return cv;
  }
  var cacheS = {};
  function suave(key, maker) { if (!cacheS[key]) { var cv = maker(); cacheS[key] = { src: cv.toDataURL('image/png'), w: cv.width, h: cv.height }; } return cacheS[key]; }

  var cache = {}, SIZES = {};
  function sized(key, maker) {
    if (!cache[key]) { var pb = maker(); cache[key] = pb.url(); SIZES[key] = [pb.w, pb.h]; }
    return { src: cache[key], w: SIZES[key][0], h: SIZES[key][1] };
  }

  window.ART = {
    C: C, ZONE: ZONE, PB: PB, mix: mix, claro: CLARO, fondos: Object.keys(FONDOS), ilustrado: ILU, fondoImagen: IMG,
    escena: function (w, h, seed) {
      if (IMG) return T.fondo;
      if (ILU) return suave('esc:' + w + 'x' + h + ':' + (seed || 7), function () { return escenaSuave(w * 4, h * 4, seed); }).src;
      return sized('esc:' + w + 'x' + h + ':' + (seed || 7), function () { return escena(w, h, seed); }).src;
    },
    mostrador: function (w, h) { return ILU ? suave('mos:' + w, function () { return mostradorSuave(w * 4, h * 4); }).src : sized('mos:' + w + 'x' + h, function () { return mostrador(w, h); }).src; },
    fila: function (w, h, seed) { return ILU ? suave('fila:' + (seed || 3), function () { return filaSuave(w * 4, h * 4, seed); }).src : sized('fila:' + w + 'x' + h + ':' + (seed || 3), function () { return fila(w, h, seed); }).src; },
    silueta: function (seed, rol) { return ILU ? suave('sil:' + seed + ':' + rol, function () { return siluetaSuave(seed, rol); }).src : sized('sil:' + seed + ':' + rol, function () { return silueta(seed, rol); }).src; },
    // género mazmorra sin imágenes: la sala (prendida o apagada), dónde está la puerta y una criatura por semilla
    mazmorra: function (prendida) { return sized('maz:' + (prendida ? 1 : 0), function () { return salaMazmorra(prendida); }).src; },
    puertaMazmorra: [HUECO[0] / SW, HUECO[1] / SH, HUECO[2] / SW, HUECO[3] / SH],
    antorchasMazmorra: ANTORCHAS.map(function (a) { return [a[0] / SW, a[1] / SH]; }),
    criatura: function (seed) { return sized('cri:' + seed, function () { return criatura(seed); }).src; },
    sello: function (lit, size) { return ILU ? suave('sello:' + (lit ? 1 : 0) + ':' + (size || 256), function () { return selloSuave(lit, size); }) : sized('sello:' + (lit ? 1 : 0), function () { return sello(lit); }); }
  };
})();
