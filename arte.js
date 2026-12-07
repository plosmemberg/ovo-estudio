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
    var zones = ['z1', 'z2', 'z3', 'z4'].map(function (z) { return '.zc-' + z + '{--zc:' + ZONE[z][3] + ';--zd:' + ZONE[z][1] + ';--zt:' + ZONE[z][0] + '}'; }).join('');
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
    sello: function (lit, size) { return ILU ? suave('sello:' + (lit ? 1 : 0) + ':' + (size || 256), function () { return selloSuave(lit, size); }) : sized('sello:' + (lit ? 1 : 0), function () { return sello(lit); }); }
  };
})();
