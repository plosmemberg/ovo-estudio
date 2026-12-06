/* Pixel art de la interfaz, dibujado en el navegador: rosetón de cada mundo, medallones de zona,
   gemas de concepto, corazones y marco de carta. Cada dibujo se cachea como imagen. */
(function () {
  'use strict';
  /* Paleta tomada de las ilustraciones de los jefes: piedra y pergamino, bronce viejo,
     carmesí de vela, verdín, pizarra y vidrio violeta. */
  var C = {
    void: '#08080a', ink: '#111013', shadow: '#19171a', plum: '#201e22', plum2: '#2b282c', plum3: '#3d3a40',
    stone0: '#141210', stone1: '#2b261f', stone2: '#4e4739', stone3: '#7b7260', stone4: '#ada38c',
    bone: '#e3dac4', bone2: '#c8bea4', bone3: '#948b77', bone4: '#645c4c',
    blood0: '#240a0c', blood1: '#4f1619', blood2: '#9e3539', blood3: '#d0605d',
    ember: '#c27236', flame: '#ecba74', flame2: '#fff1d6',
    gold0: '#3a2d15', gold1: '#6c552b', gold2: '#a58a4b', gold3: '#d8c084',
    bronze0: '#3a2014', bronze1: '#6e3d22', bronze2: '#a35f36', bronze3: '#d08a5a',
    silver0: '#2a2d35', silver1: '#585e69', silver2: '#9298a2', silver3: '#dde0e4',
    sky: ['#060608', '#0b0b0e', '#0e131b', '#151d29', '#1e2938']
  };
  var BAY = [[0, 8, 2, 10], [12, 4, 14, 6], [3, 11, 1, 9], [15, 7, 13, 5]];
  var ZONE = {
    red: ['#240a0c', '#4f1619', '#9e3539', '#d0605d'],
    ame: ['#15131f', '#2c2843', '#5d5585', '#ada6cf'],
    ver: ['#0d1b1a', '#1d3735', '#456d69', '#9fc0b5'],
    azu: ['#0e131b', '#1e2938', '#43566b', '#8d9fb2'],
    fog: ['#0b0b0e', '#18191f', '#2a2d35', '#363a44']
  };
  var MEDAL = {
    0: ['#2a2d35', '#363a44', '#454a55'],
    1: ['#6e3d22', '#a35f36', '#d08a5a'],
    2: ['#585e69', '#9298a2', '#dde0e4'],
    3: ['#6c552b', '#a58a4b', '#d8c084']
  };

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
  PB.prototype.blit = function (o, ox, oy, mask) { for (var y = 0; y < o.h; y++) for (var x = 0; x < o.w; x++) { var c = o.get(x, y); if (c && (!mask || mask(ox + x, oy + y))) this.set(ox + x, oy + y, c); } return this; };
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

  /* ---------- emblemas de zona (11 x 11) ---------- */
  var EMB = {
    tree: ['..XXX.XX...', '.XXXXXXXXX.', 'XXXX.XXXXXX', '.XXXXXXXXX.', '..XX.X.XX..', '....XXX....', '.....X.....', '.....X.....', '....XXX....', '..XX.X.XX..', '.X...X...X.'],
    hourglass: ['XXXXXXXXXXX', '.X.......X.', '.X.ooooo.X.', '..X.ooo.X..', '...X.o.X...', '....XoX....', '...X.o.X...', '..X..o..X..', '.X..ooo..X.', '.X.ooooo.X.', 'XXXXXXXXXXX'],
    sprout: ['.....s.....', '...ssSs....', '..s..S.ss..', '.....S.....', '.....S.....', '...XXXXX...', '..XX.X.XX..', '..X.XXX.X..', '..XXXXXXX..', '.XXXXXXXXX.', 'XX.X...X.XX'],
    signpost: ['.....X.....', '..XXXXXXXX.', '..XXXXXXXXX', '.....X.....', '.XXXXXXXX..', 'XXXXXXXXX..', '.....X.....', '.....X.....', '.....X.....', '....XXX....', '...XXXXX...'],
    stairs: ['........XXX', '........X..', '.....XXXX..', '.....X.....', '..XXXX.....', '..X........', 'XXXX.......', 'X..........', 'X..........', 'XXXXXXXXXXX', '...........'],
    horizon: ['.....o.....', '..o..o..o..', '...o...o...', '....ooo....', 'o..ooooo..o', '..ooooooo..', 'XXXXXXXXXXX', '...........', '.XXXXXXXXX.', '...........', '..XXXXXXX..'],
    candles: ['.o...o...o.', '.o...o...o.', '.X...X...X.', '.X...X..XXX', 'XXX..X..XXX', 'XXX.XXX.XXX', 'XXX.XXX.XXX', 'XXX.XXX.XXX', 'XXX.XXX.XXX', 'XXXXXXXXXXX', '.XXXXXXXXX.'],
    mask: ['.XXXXXXXXX.', 'XXXXXXXXXXX', 'XX..XXX..XX', 'XX..XXX..XX', 'XXXXXXXXXXX', 'XXXXXXXXXXX', '.XXX...XXX.', '.XXXX.XXXX.', '..XXXXXXX..', '...XXXXX...', '....XXX....'],
    eye: ['...........', '...XXXXX...', '.XX.....XX.', 'X...XXX...X', 'X..XXoXX..X', 'X..XoooX..X', 'X...XXX...X', '.XX.....XX.', '...XXXXX...', '...........', '...........'],
    scale: ['.....X.....', '.XXXXXXXXX.', '.X...X...X.', 'X.X..X..X.X', 'X.X..X..X.X', 'XXXX.X.XXXX', '.....X.....', '.....X.....', '.....X.....', '...XXXXX...', '..XXXXXXX..'],
    talk: ['.XXXXXXXXX.', 'XXXXXXXXXXX', 'XX.......XX', 'XX.X.X.X.XX', 'XX.......XX', 'XXXXXXXXXXX', '.XXXXXXXXX.', '..XXX......', '..XX.......', '..X........', '...........'],
    tools: ['XXX......XX', 'XXX.....XX.', '.XXX...XX..', '...XX.XX...', '....XXX....', '....XXX....', '...XX.XX...', '..XX...XX..', '.XX.....XXX', 'XX......XXX', 'X........X.'],
    scroll: ['.XXXXXXXXX.', 'X.XXXXXXX.X', '.X.......X.', '.X.XXXXX.X.', '.X.......X.', '.X.XXXX..X.', '.X.......X.', '.X.XXXXX.X.', '.X.......X.', 'X.XXXXXXX.X', '.XXXXXXXXX.'],
    book: ['...........', 'XXXXX.XXXXX', 'X...XXX...X', 'X.X.XXX.X.X', 'X...XXX...X', 'X.X.XXX.X.X', 'X...XXX...X', 'X.X.XXX.X.X', 'XXXXXXXXXXX', '.....X.....', '...........']
  };

  function emblem(name, col) {
    var p = new PB(11, 11);
    p.grid(0, 0, EMB[name] || EMB.book, { X: col || C.bone, o: col === C.stone2 ? C.stone2 : C.flame, s: '#9fc0b5', S: '#456d69' });
    return p;
  }

  /* ---------- rosetón: la idea central del mundo ---------- */
  function rose(colors, lit) {
    var S = 41, c = S / 2, p = new PB(S, S);
    p.dith(function (x, y) { var d = Math.hypot(x + 0.5 - c, y + 0.5 - c); return d > 17 && d < 20.5 ? 0.6 * (1 - (d - 17) / 3.5) : 0; }, lit ? C.gold1 : C.gold0);
    p.inside(function (x, y) { return Math.hypot(x - c, y - c) <= 17; }, function (x, y) { return x + y < 2 * c - 6 ? C.gold3 : x + y > 2 * c + 8 ? C.gold1 : C.gold2; });
    p.ring(c, c, 14.2, 15.4, C.void);
    var cols = [], n = colors.length * 2;
    for (var k = 0; k < n; k++) cols.push(ZONE[colors[k % colors.length]]);
    var sector = Math.PI * 2 / n;
    p.inside(function (x, y) { return Math.hypot(x - c, y - c) <= 14.2; }, function (x, y) {
      var dx = x + 0.5 - c, dy = y + 0.5 - c, d = Math.hypot(dx, dy);
      var a = Math.atan2(dy, dx) + Math.PI / 2; if (a < 0) a += Math.PI * 2;
      var s = Math.floor(a / sector) % n, fa = (a % sector) / sector;
      if (Math.abs(fa - 0.5) > 0.46 && d > 5) return C.void;
      if (Math.abs(d - 9.5) < 0.6) return C.void;
      var z = cols[s];
      if (d < 9.5) return d < 7.5 ? z[3] : z[2];
      return fa < 0.5 ? z[2] : z[1];
    });
    p.disc(c, c, 5.2, C.void);
    p.ring(c, c, 3.9, 5.2, C.gold1);
    p.disc(c, c, 3.9, lit ? C.gold2 : C.ink);
    if (lit) { p.disc(c, c, 2.2, C.flame); p.disc(c - 0.5, c - 0.5, 1, C.flame2); }
    else p.grid(Math.round(c) - 1, Math.round(c) - 2, ['XX.', '..X', '.X.', '...', '.X.'], { X: C.gold2 });
    return p;
  }

  /* ---------- medallón de zona ---------- */
  function zoneMedal(emb, zone, medal, glow) {
    var S = 29, c = S / 2, p = new PB(S, S), m = MEDAL[medal || 0], z = ZONE[zone] || ZONE.fog;
    if (glow) p.dith(function (x, y) { var d = Math.hypot(x + 0.5 - c, y + 0.5 - c); return d > 12 && d < 14.5 ? 0.55 : 0; }, C.ember);
    p.inside(function (x, y) { return Math.hypot(x - c, y - c) <= 12.4; }, function (x, y) { return x + y < 2 * c - 5 ? m[2] : x + y > 2 * c + 6 ? m[0] : m[1]; });
    p.ring(c, c, 9.6, 10.5, C.void);
    p.inside(function (x, y) { return Math.hypot(x - c, y - c) <= 9.6; }, function (x, y) {
      var t = ((x - c) + (y - c)) / 19 + 0.5 + ((BAY[y & 3][x & 3] + 0.5) / 16 - 0.5) * 0.35;
      return t < 0.35 ? z[2] : t < 0.75 ? z[1] : z[0];
    });
    var fog = zone === 'fog';
    if (!fog) p.blit(emblem(emb, C.void), Math.round(c - 5.5) + 1, Math.round(c - 5.5) + 1, function (x, y) { return Math.hypot(x + 0.5 - c, y + 0.5 - c) <= 9.6; });
    p.blit(emblem(emb, fog ? C.stone2 : C.bone), Math.round(c - 5.5), Math.round(c - 5.5));
    p.outline(C.void);
    return p;
  }

  /* ---------- gema de concepto ---------- */
  function gem(zone, medal, kind) {
    var glow = kind === 'cur', S = glow ? 15 : 11, o = glow ? 2 : 0, p = new PB(S, S);
    if (glow) p.dith(function (x, y) { var d = Math.abs(x - 7) + Math.abs(y - 7); return d >= 6 && d <= 8 ? 0.6 : 0; }, C.ember);
    var m = MEDAL[medal || 0], z = ZONE[zone] || ZONE.fog, lock = kind === 'lock';
    var inn = function (x, y) { var dx = Math.abs(x - 5), dy = Math.abs(y - 5); return dx + dy <= 6 && dx <= 4 && dy <= 4; };
    for (var y = 0; y < 11; y++) for (var x = 0; x < 11; x++) {
      if (!inn(x, y)) continue;
      var edge = !inn(x - 1, y) || !inn(x + 1, y) || !inn(x, y - 1) || !inn(x, y + 1), col;
      if (lock) col = (x + y) % 2 ? C.stone1 : C.stone2;
      else if (edge) col = x + y < 10 ? m[2] : m[0];
      else if (!inn(x - 2, y) || !inn(x, y - 2)) col = x + y < 9 ? m[2] : m[1];
      else col = x + y < 9 ? z[3] : x + y < 11 ? z[2] : z[1];
      p.set(x + o, y + o, col);
    }
    if (medal === 3 && !lock) p.set(3 + o, 3 + o, C.flame2);
    p.outline(C.void);
    return p;
  }

  function heart(full) {
    var p = new PB(9, 8);
    p.grid(0, 0, ['.XX...XX.', 'XHHX.XHXX', 'XHXXXXXXX', 'XXXXXXXXX', '.XXXXXXX.', '..XXXXX..', '...XXX...', '....X....'], full ? { X: C.blood2, H: C.blood3 } : { X: C.stone1, H: C.stone2 });
    if (!full) { p.set(4, 2, C.void); p.set(4, 3, C.void); p.set(5, 4, C.void); p.set(4, 5, C.void); }
    p.outline(C.void);
    return p;
  }

  /* ---------- marco de carta (64 x 100) ---------- */
  function cardMask(x, y) {
    if (x < 6 || x > 57 || y > 51) return false;
    var u = Math.abs(x + 0.5 - 32) / 26;
    if (u > 1) return false;
    return y + 0.5 >= 20 - 15 * Math.sqrt(Math.max(0, 1 - u));
  }
  function cardFrame(state) {
    var p = new PB(64, 100), gold = state === 'gold';
    p.rect(0, 0, 64, 100, C.void);
    p.inside(function (x, y) { return x >= 1 && x <= 62 && y >= 1 && y <= 98; }, function (x, y) { return x <= 2 || y <= 2 ? C.stone3 : x >= 61 || y >= 97 ? C.stone0 : C.stone1; });
    p.inside(function (x, y) { return x >= 3 && x <= 60 && y >= 3 && y <= 96; }, C.shadow);
    var trim = gold ? [C.gold3, C.gold2] : state === 'sealed' ? [C.stone3, C.stone2] : [C.gold2, C.gold1];
    for (var x = 4; x <= 59; x++) { p.set(x, 4, trim[0]); p.set(x, 95, trim[1]); }
    for (var y = 4; y <= 95; y++) { p.set(4, y, trim[0]); p.set(59, y, trim[1]); }
    [[2, 2], [59, 2], [2, 95], [59, 95]].forEach(function (q) { p.grid(q[0], q[1], ['GG', 'Gg'], { G: gold ? C.gold3 : trim[0], g: trim[1] }); });
    p.inside(function (x, y, ix, iy) { return cardMask(ix, iy); }, C.ink);
    p.each(function (x, y) { if (!cardMask(x, y) && (cardMask(x - 1, y) || cardMask(x + 1, y) || cardMask(x, y + 1) || cardMask(x, y - 1)) && x > 4 && x < 59 && y > 4 && y < 95) return trim[1]; });
    p.rect(6, 54, 52, 9, C.ink);
    for (x = 6; x <= 57; x++) { p.set(x, 54, trim[1]); p.set(x, 62, trim[1]); }
    p.rect(7, 65, 50, 29, C.void);
    if (gold) [[10, 4], [33, 4], [52, 95], [4, 30], [59, 70], [21, 95]].forEach(function (q) { p.set(q[0], q[1], C.flame2); });
    if (state === 'sealed') {
      p.inside(function (x, y, ix, iy) { return cardMask(ix, iy); }, function (x, y) { return (BAY[y & 3][x & 3] + 0.5) / 16 < 0.35 + y / 140 ? C.ink : C.shadow; });
      var chain = function (x0, y0, x1, y1) { var n = Math.hypot(x1 - x0, y1 - y0); for (var i = 0; i <= n; i++) { var xx = x0 + (x1 - x0) * i / n, yy = y0 + (y1 - y0) * i / n; if (cardMask(Math.floor(xx), Math.floor(yy))) p.set(xx, yy, i % 3 === 0 ? C.stone2 : C.stone3); } };
      chain(6, 10, 57, 50); chain(57, 10, 6, 50);
      p.disc(32, 30, 7.2, C.blood1); p.disc(32, 30, 6, C.blood2);
      p.inside(function (x, y) { return (x - 32) * (x - 32) + (y - 30) * (y - 30) <= 36 && x + y < 58; }, C.blood3);
      p.grid(29, 27, ['.XX.', 'X..X', '..X.', '.X..', '....', '.X..'], { X: C.blood0 });
    }
    return p;
  }

  /* ---------- cielo nocturno con castillo, para el fondo del mapa ---------- */
  function rng(seed) { var s = seed >>> 0; return function () { s = (s * 1664525 + 1013904223) >>> 0; return s / 4294967296; }; }
  function sky(w, h, seed) {
    var p = new PB(w, h), R = rng(seed || 7), bands = C.sky, H = h * 0.95;
    for (var y = 0; y < h; y++) {
      var t = Math.min(0.999, Math.max(0, y / H)) * (bands.length - 1), i = Math.floor(t), f = t - i;
      for (var x = 0; x < w; x++) p.set(x, y, (BAY[y & 3][x & 3] + 0.5) / 16 < f ? bands[Math.min(i + 1, bands.length - 1)] : bands[i]);
    }
    for (var k = 0; k < w * h / 260; k++) {
      var sx = Math.floor(R() * w), sy = Math.floor(R() * H * 0.9), b = R();
      p.set(sx, sy, b > 0.85 ? C.bone : b > 0.5 ? C.silver2 : C.silver1);
    }
    var mx = w * 0.84, my = 16, mr = 8;
    p.dith(function (x, y) { var d = Math.hypot(x + 0.5 - mx, y + 0.5 - my); return d > mr && d < mr + 6 ? 0.5 * (1 - (d - mr) / 6) : 0; }, '#2a313d');
    p.disc(mx, my, mr, C.bone);
    p.inside(function (x, y) { return (x - mx) * (x - mx) + (y - my) * (y - my) <= mr * mr && (x - mx - mr * 0.55) * (x - mx - mr * 0.55) + (y - my + mr * 0.25) * (y - my + mr * 0.25) <= mr * mr * 0.9; }, C.bone2);
    [[-3, -2, 1.6], [2, 3, 1.2], [-1, 4, 0.9]].forEach(function (q) { p.disc(mx + q[0], my + q[1], q[2], C.bone3); });
    var base = h - 14;
    p.rect(0, base, w, h - base, C.void);
    for (var tx = 0; tx < w; tx += 6 + Math.floor(R() * 10)) {
      var tw = 4 + Math.floor(R() * 8), th = 6 + Math.floor(R() * 18), top = base - th;
      p.rect(tx, top, tw, th + 1, C.void);
      if (R() > 0.4) for (var yy = 0; yy < tw; yy++) p.rect(tx + Math.floor(yy / 2), top - yy, Math.max(1, tw - yy), 1, C.void);
      if (R() > 0.4) { p.set(tx + 1 + Math.floor(R() * (tw - 2)), top + 3 + Math.floor(R() * Math.max(1, th - 6)), R() > 0.5 ? C.ember : C.flame); }
    }
    return p;
  }

  var cache = {}, SIZES = {};
  function sized(key, pbMaker) {
    if (!cache[key]) { var pb = pbMaker(); cache[key] = pb.url(); SIZES[key] = [pb.w, pb.h]; }
    return { src: cache[key], w: SIZES[key][0], h: SIZES[key][1] };
  }
  function tag(o, scale, cls, alt) {
    return '<img class="px ' + (cls || '') + '" src="' + o.src + '" width="' + o.w * scale + '" height="' + o.h * scale + '" alt="' + (alt || '') + '" draggable="false">';
  }

  window.ART = {
    C: C, ZONE: ZONE,
    rose: function (colors, lit, scale, cls) { return tag(sized('rose:' + colors.join(',') + ':' + (lit ? 1 : 0), function () { return rose(colors, lit); }), scale || 3, cls); },
    zone: function (emb, zone, medal, glow, scale, cls) { return tag(sized('zone:' + emb + ':' + zone + ':' + medal + ':' + (glow ? 1 : 0), function () { return zoneMedal(emb, zone, medal, glow); }), scale || 3, cls); },
    gem: function (zone, medal, kind, scale, cls) {
      var sc = scale || 3, t = tag(sized('gem:' + zone + ':' + medal + ':' + (kind || ''), function () { return gem(zone, medal, kind); }), sc, 'gem' + (kind ? ' gem-' + kind : '') + (cls ? ' ' + cls : ''));
      return kind === 'cur' ? t.replace('<img ', '<img style="margin:' + (-2 * sc) + 'px" ') : t;
    },
    heart: function (full, scale) { return tag(sized('heart:' + (full ? 1 : 0), function () { return heart(full); }), scale || 3, 'heart'); },
    emblem: function (name, scale, cls) { return tag(sized('emb:' + name, function () { return emblem(name, C.bone); }), scale || 2, cls); },
    frame: function (state) { return sized('frame:' + state, function () { return cardFrame(state); }).src; },
    sky: function (w, h, seed) { return sized('sky:' + w + 'x' + h + ':' + (seed || 7), function () { return sky(w, h, seed); }).src; }
  };
})();
