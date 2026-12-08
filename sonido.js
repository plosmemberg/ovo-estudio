/* Sonido del puesto: música generativa y efectos, sintetizados en el navegador con Web Audio (sin archivos de audio:
   no pesa y funciona sin conexión).
   tema.sonido = { musica: 'neon' | 'calma' | 'cripta' | 'ninguna', volumen: 0.8, lluvia: true, zumbido: true, fuego: true, efectos: true }
   (todo opcional; tema.sonido = false lo apaga). Quien juega prende y apaga la música y los efectos en Ajustes o con
   el parlante de la cabecera (queda guardado en el dispositivo).
   app.js avisa la pantalla (SONIDO.escena) y lo que pasa (SONIDO.efecto); el audio arranca con el primer toque, como
   piden los navegadores, y se pausa cuando la app queda en segundo plano. */
(function () {
  'use strict';
  var AC = window.AudioContext || window.webkitAudioContext, OAC = window.OfflineAudioContext || window.webkitOfflineAudioContext;
  var CURSO = window.CURSO || {}, T = CURSO.tema || {};
  var CFG = T.sonido === false ? { musica: 'ninguna', efectos: false } : (T.sonido || {});
  var KEY = ((CURSO.app || {}).id || 'aduana') + '-sonido';

  /* ───────── la música: cada estilo es una red de acordes (bajo, notas, a cuáles puede seguir) y una mezcla ───────── */
  var ESTILOS = {
    // la ciudad de noche: colchones de sintetizador, bronces que se abren despacio, campanas lejanas y lluvia
    neon: {
      acordes: {
        dm: [38, [53, 57, 62, 64], ['bb', 'gm', 'f', 'a']],
        bb: [34, [50, 53, 57, 62], ['gm', 'c', 'dm']],
        gm: [31, [46, 50, 53, 57], ['a', 'dm', 'f']],
        f: [29, [45, 52, 55, 60], ['dm', 'gm', 'a']],
        a: [33, [50, 52, 57, 64], ['dm', 'dm', 'bb']],
        c: [36, [52, 55, 62, 67], ['f', 'dm', 'a']]
      },
      inicio: 'dm', dur: [13, 19],
      pad: { tipo: 'sawtooth', voces: 3, desafino: 9, corte: 1150, vol: 0.05 },
      bajo: 0.13, bronce: [15, 32], campanas: [6, 13], lluvia: 0.04, zumbido: 0.0095, reverb: 5.5, brillo: 3600
    },
    // la cripta (género mazmorra): colchones graves en menor, campanas lejanas, gotas que caen y el fuego de las antorchas
    cripta: {
      acordes: {
        am: [33, [45, 52, 57, 60], ['f', 'dm', 'e']],
        f: [29, [45, 48, 53, 57], ['am', 'dm', 'e']],
        dm: [26, [45, 50, 53, 57], ['am', 'e', 'bb']],
        e: [28, [44, 47, 52, 56], ['am', 'f']],
        bb: [34, [46, 50, 53, 58], ['am', 'dm']]
      },
      inicio: 'am', dur: [14, 22],
      pad: { tipo: 'sawtooth', voces: 2, desafino: 7, corte: 760, vol: 0.06 },
      bajo: 0.15, bronce: null, campanas: [9, 18], campanaOct: 12, lluvia: 0, goteo: 0.05, fuego: 0.03, zumbido: 0, reverb: 7, brillo: 2400
    },
    // más tibia: colchones suaves y campanas, sin bronces ni lluvia
    calma: {
      acordes: {
        f: [41, [57, 60, 64, 67], ['dm', 'bb', 'c']],
        dm: [38, [57, 60, 62, 65], ['bb', 'gm', 'c']],
        bb: [34, [53, 57, 60, 62], ['f', 'c', 'gm']],
        gm: [31, [53, 58, 62, 65], ['c', 'f']],
        c: [36, [55, 60, 62, 64], ['f', 'dm', 'am']],
        am: [33, [55, 60, 64, 67], ['dm', 'f']]
      },
      inicio: 'f', dur: [12, 17],
      pad: { tipo: 'triangle', voces: 2, desafino: 6, corte: 1700, vol: 0.12 },
      bajo: 0.15, bronce: null, campanas: [5, 11], lluvia: 0, zumbido: 0, reverb: 4, brillo: 5200
    }
  };
  var E = ESTILOS[CFG.musica || 'calma'] || null;   // sin estilo elegido, la tibia
  // cuánto suena cada capa según la pantalla: leer pide menos; el turno, todo (con el zumbido del tubo prendido)
  var MEZCLA = {
    menu: { pad: 0.85, bronce: 0.6, campana: 0.9, lluvia: 0.7, zumbido: 0, goteo: 0.8, fuego: 0 },
    lectura: { pad: 0.6, bronce: 0.3, campana: 0.55, lluvia: 0.6, zumbido: 0, goteo: 0.6, fuego: 0 },
    turno: { pad: 1, bronce: 1, campana: 1, lluvia: 1, zumbido: 1, goteo: 1, fuego: 1 },
    parte: { pad: 0.9, bronce: 0.8, campana: 0.9, lluvia: 0.8, zumbido: 0, goteo: 0.8, fuego: 0 }
  };

  /* ───────── piezas ───────── */
  function hz(m) { return 440 * Math.pow(2, (m - 69) / 12); }
  function rnd(a, b) { return a + Math.random() * (b - a); }
  function pick(a) { return a[Math.floor(Math.random() * a.length)]; }
  function osc(c, tipo, f) { var o = c.createOscillator(); o.type = tipo; o.frequency.value = f; return o; }
  function gan(c, v) { var g = c.createGain(); g.gain.value = v; return g; }
  function filtro(c, tipo, f, q) { var b = c.createBiquadFilter(); b.type = tipo; b.frequency.value = f; if (q != null) b.Q.value = q; return b; }
  function panear(c, out, p) { if (!c.createStereoPanner) return out; var s = c.createStereoPanner(); s.pan.value = p; s.connect(out); return s; }
  function ruido(c) {
    if (!c.__ruido) { var n = c.sampleRate * 3, b = c.createBuffer(1, n, c.sampleRate), d = b.getChannelData(0); for (var i = 0; i < n; i++) d[i] = Math.random() * 2 - 1; c.__ruido = b; }
    return c.__ruido;
  }
  // gotas: chasquidos sueltos, al azar, que se repiten cada 4 s sin que se note
  function gotas(c) {
    var n = c.sampleRate * 4, b = c.createBuffer(2, n, c.sampleRate);
    for (var ch = 0; ch < 2; ch++) { var d = b.getChannelData(ch), y = 0; for (var i = 0; i < n; i++) { y = y * 0.82 + (Math.random() < 0.0016 ? (Math.random() * 2 - 1) : 0); d[i] = y; } }
    return b;
  }
  // chispas: chasquidos más seguidos y más secos que las gotas (el fuego de una antorcha)
  function chispas(c) {
    var n = c.sampleRate * 3, b = c.createBuffer(2, n, c.sampleRate);
    for (var ch = 0; ch < 2; ch++) { var d = b.getChannelData(ch), y = 0; for (var i = 0; i < n; i++) { y = y * 0.55 + (Math.random() < 0.0045 ? (Math.random() * 2 - 1) * (0.4 + Math.random()) : 0); d[i] = y; } }
    return b;
  }
  function impulso(c, seg, caida) {
    var n = Math.floor(c.sampleRate * seg), b = c.createBuffer(2, n, c.sampleRate);
    for (var ch = 0; ch < 2; ch++) { var d = b.getChannelData(ch); for (var i = 0; i < n; i++) d[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / n, caida); }
    return b;
  }
  function fuenteRuido(c, t, dur) { var s = c.createBufferSource(); s.buffer = ruido(c); s.loop = true; s.start(t, Math.random() * 2); s.stop(t + dur + 0.05); return s; }
  // un golpe: sube enseguida y cae exponencial
  function golpe(g, t, pico, ataque, caida) { g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(pico, t + ataque); g.gain.exponentialRampToValueAtTime(0.0001, t + ataque + caida); }
  function tono(c, out, tipo, f0, f1, t, dur, vol) {
    var o = osc(c, tipo, f0), g = gan(c, 0);
    if (f1 && f1 !== f0) { o.frequency.setValueAtTime(f0, t); o.frequency.exponentialRampToValueAtTime(f1, t + dur * 0.8); }
    golpe(g, t, vol, 0.004, dur); o.connect(g); g.connect(out); o.start(t); o.stop(t + dur + 0.05);
  }
  function soplo(c, out, t, dur, tipo, f0, f1, q, vol, ataque) {
    var s = fuenteRuido(c, t, dur), b = filtro(c, tipo, f0, q), g = gan(c, 0);
    if (f1) { b.frequency.setValueAtTime(f0, t); b.frequency.exponentialRampToValueAtTime(f1, t + dur); }
    golpe(g, t, vol, ataque || 0.004, dur); s.connect(b); b.connect(g); g.connect(out);
  }

  /* ───────── voces de la música ───────── */
  // colchón: varias ondas apenas desafinadas, con un filtro que se abre y se cierra despacio
  function colchon(c, out, m, t, dur, P, pan, corte) {
    var f = filtro(c, 'lowpass', corte * 0.6, 0.5), g = gan(c, 0);
    f.frequency.setValueAtTime(corte * 0.6, t); f.frequency.linearRampToValueAtTime(corte * 1.1, t + dur * 0.55); f.frequency.linearRampToValueAtTime(corte * 0.7, t + dur + 4);
    g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(P.vol, t + 4); g.gain.setValueAtTime(P.vol, t + dur); g.gain.setTargetAtTime(0, t + dur, 1.6);
    for (var v = 0; v < P.voces; v++) {
      var o = osc(c, P.tipo, hz(m)); o.detune.value = (v - (P.voces - 1) / 2) * P.desafino + rnd(-2, 2);
      o.connect(f); o.start(t); o.stop(t + dur + 8);
    }
    f.connect(g); g.connect(panear(c, out, pan));
  }
  // bronce de sintetizador: el filtro se abre despacio, entra con la nota un poco baja y después vibra
  function bronce(c, out, notas, t, dur, vol, pico) {
    pico = pico || 2400;
    var f = filtro(c, 'lowpass', 320, 2.2), g = gan(c, 0), lfo = osc(c, 'sine', 5.3), prof = gan(c, 0);
    f.frequency.setValueAtTime(320, t); f.frequency.exponentialRampToValueAtTime(pico, t + 1.5); f.frequency.exponentialRampToValueAtTime(pico * 0.55, t + dur); f.frequency.exponentialRampToValueAtTime(300, t + dur + 3.5);
    g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(vol, t + 0.9); g.gain.setValueAtTime(vol, t + dur); g.gain.setTargetAtTime(0, t + dur, 1.1);
    prof.gain.setValueAtTime(0, t); prof.gain.linearRampToValueAtTime(0, t + 1.2); prof.gain.linearRampToValueAtTime(9, t + 2.4);
    lfo.connect(prof);
    notas.forEach(function (m) {
      [-6, 6].forEach(function (d) {
        var o = osc(c, 'sawtooth', hz(m)); o.detune.setValueAtTime(d - 35, t); o.detune.linearRampToValueAtTime(d, t + 0.35);
        prof.connect(o.detune); o.connect(f); o.start(t); o.stop(t + dur + 6);
      });
    });
    lfo.start(t); lfo.stop(t + dur + 6);
    f.connect(g); g.connect(out);
  }
  // campana: una parcial grave larga y dos agudas que se apagan rápido
  function campana(c, out, m, t, vol) {
    var f = hz(m);
    [[1, 1, 2.6], [2.76, 0.32, 1.1], [5.4, 0.1, 0.5]].forEach(function (p) { tono(c, out, 'sine', f * p[0], f * p[0], t, p[2], vol * p[1]); });
  }
  function nuevaMusica(t) { return { t: t, ac: E ? E.inicio : null, bronce: t + rnd(7, 12), campana: t + rnd(3, 6) }; }
  // agenda la música hasta «hasta» (en vivo, unos segundos adelante; para grabar, toda de una vez)
  function programar(c, G, M, hasta) {
    while (M.t < hasta) {
      var A = E.acordes[M.ac], dur = rnd(E.dur[0], E.dur[1]), notas = A[1];
      notas.forEach(function (m, i) { colchon(c, G.pad, m, M.t, dur, E.pad, (i / (notas.length - 1) - 0.5) * 0.9, E.pad.corte); });
      colchon(c, G.pad, A[0] + 12, M.t, dur, { tipo: 'triangle', voces: 1, desafino: 0, vol: E.bajo }, 0, 500);
      if (E.bronce) while (M.bronce < M.t + dur) {
        var altas = notas.map(function (m) { return m < 60 ? m + 12 : m; });
        var b = Math.random() < 0.4 ? [pick(altas), pick(altas)] : [pick(altas)];
        if (b.length === 2 && b[0] === b[1]) b.pop();
        bronce(c, G.bronce, b, M.bronce, rnd(3.5, 6), 0.066 / Math.sqrt(b.length));
        M.bronce += rnd(E.bronce[0], E.bronce[1]);
      }
      if (E.campanas) while (M.campana < M.t + dur) {
        var k = 1 + Math.floor(Math.random() * 3);
        for (var j = 0; j < k; j++) campana(c, G.campana, pick(notas) + (E.campanaOct || 24), M.campana + j * 0.38, 0.055);
        M.campana += rnd(E.campanas[0], E.campanas[1]);
      }
      M.t += dur; M.ac = pick(A[2]);
    }
  }

  /* ───────── el grafo: música (con su reverberación larga, lluvia y zumbido) y efectos (con una sala corta) ───────── */
  function armar(c) {
    var G = {};
    G.master = gan(c, 0.9);
    var comp = c.createDynamicsCompressor();
    comp.threshold.value = -16; comp.knee.value = 12; comp.ratio.value = 3.5; comp.attack.value = 0.01; comp.release.value = 0.3;
    G.master.connect(comp); comp.connect(c.destination);
    G.musica = gan(c, 0); G.musica.connect(G.master);
    G.efectos = gan(c, 0); G.efectos.connect(G.master);
    ['pad', 'bronce', 'campana', 'lluvia', 'zumbido', 'goteo', 'fuego'].forEach(function (k) { G[k] = gan(c, 0); });
    if (E) {
      var verb = c.createConvolver(), vlp = filtro(c, 'lowpass', E.brillo, 0.3), vout = gan(c, 0.9);
      verb.buffer = impulso(c, E.reverb, 2.8); verb.connect(vlp); vlp.connect(vout); vout.connect(G.musica);
      var mix = gan(c, 1), seco = gan(c, 0.55), envio = gan(c, 0.75);
      mix.connect(seco); seco.connect(G.musica); mix.connect(envio); envio.connect(verb);
      G.pad.connect(mix); G.bronce.connect(mix); G.campana.connect(mix);
      // eco de las campanas, cada vez más opaco
      var del = c.createDelay(1.5), fb = gan(c, 0.34), dlp = filtro(c, 'lowpass', 2600, 0.5);
      del.delayTime.value = 0.42; G.campana.connect(del); del.connect(dlp); dlp.connect(fb); fb.connect(del); dlp.connect(envio);
      // lluvia: un siseo que va y viene, gotas y un retumbe lejano
      if (E.lluvia) {
        var ll = c.createBufferSource(), hp = filtro(c, 'highpass', 400, 0.5), lp = filtro(c, 'lowpass', 3200, 0.4), lg = gan(c, 1);
        ll.buffer = ruido(c); ll.loop = true; ll.connect(hp); hp.connect(lp); lp.connect(lg); lg.connect(G.lluvia);
        var rafaga = osc(c, 'sine', 0.07), rg = gan(c, 0.3); rafaga.connect(rg); rg.connect(lg.gain);
        var go = c.createBufferSource(), gbp = filtro(c, 'bandpass', 2800, 0.8), gg = gan(c, 0.9);
        go.buffer = gotas(c); go.loop = true; go.connect(gbp); gbp.connect(gg); gg.connect(G.lluvia);
        var rt = c.createBufferSource(), rlp = filtro(c, 'lowpass', 160, 0.5), rtg = gan(c, 0.8);
        rt.buffer = ruido(c); rt.loop = true; rt.connect(rlp); rlp.connect(rtg); rtg.connect(G.lluvia);
        ll.start(0); go.start(0); rt.start(0, 1.3); rafaga.start(0);
      }
      G.lluvia.connect(G.musica);
      // el tubo prendido: un zumbido de 100 Hz (la línea de 50 Hz, rectificada)
      if (E.zumbido) {
        var zb = osc(c, 'sawtooth', 100), zf = filtro(c, 'bandpass', 260, 0.9), zs = osc(c, 'sine', 50), zsg = gan(c, 0.5);
        zb.connect(zf); zf.connect(G.zumbido); zs.connect(zsg); zsg.connect(G.zumbido); zb.start(0); zs.start(0);
      }
      G.zumbido.connect(G.musica);
      // la cripta: gotas que caen lejos (con mucha reverberación) y el fuego de las antorchas
      if (E.goteo) {
        var gt = c.createBufferSource(), gtb = filtro(c, 'bandpass', 2100, 1.1), gtg = gan(c, 1.2);
        gt.buffer = gotas(c); gt.loop = true; gt.playbackRate.value = 0.55; gt.connect(gtb); gtb.connect(gtg); gtg.connect(G.goteo); gtg.connect(envio);
        var vi = c.createBufferSource(), vlp2 = filtro(c, 'lowpass', 240, 0.6), vg = gan(c, 0.5), vlfo = osc(c, 'sine', 0.05), vlg = gan(c, 0.3);
        vi.buffer = ruido(c); vi.loop = true; vi.connect(vlp2); vlp2.connect(vg); vg.connect(G.goteo); vlfo.connect(vlg); vlg.connect(vg.gain);
        gt.start(0); vi.start(0, 0.7); vlfo.start(0);
      }
      G.goteo.connect(G.musica);
      if (E.fuego) {
        var fc = c.createBufferSource(), fhp = filtro(c, 'highpass', 1300, 0.6), fcg = gan(c, 0.9);
        fc.buffer = chispas(c); fc.loop = true; fc.connect(fhp); fhp.connect(fcg); fcg.connect(G.fuego);
        var fb = c.createBufferSource(), flp = filtro(c, 'lowpass', 380, 0.5), fbg = gan(c, 0.7), flfo = osc(c, 'sine', 0.31), flg = gan(c, 0.35);
        fb.buffer = ruido(c); fb.loop = true; fb.connect(flp); flp.connect(fbg); fbg.connect(G.fuego); flfo.connect(flg); flg.connect(fbg.gain);
        fc.start(0); fb.start(0, 1.9); flfo.start(0);
      }
      G.fuego.connect(G.musica);
    }
    G.fx = gan(c, 1); G.fx.connect(G.efectos);
    var sala = c.createConvolver(), salaOut = gan(c, 0.45);
    sala.buffer = impulso(c, 1.5, 3.5); G.fxVerb = gan(c, 1); G.fxVerb.connect(sala); sala.connect(salaOut); salaOut.connect(G.efectos);
    return G;
  }
  function aplicarEscena(c, G, nombre, t) {
    var m = MEZCLA[nombre] || MEZCLA.menu, base = { pad: 1, bronce: 1, campana: 1, lluvia: E && CFG.lluvia !== false ? E.lluvia : 0, zumbido: E && CFG.zumbido !== false ? E.zumbido : 0,
      goteo: E && E.goteo ? E.goteo : 0, fuego: E && E.fuego && CFG.fuego !== false ? E.fuego : 0 };
    Object.keys(base).forEach(function (k) { G[k].gain.setTargetAtTime(m[k] * base[k] * (G.solo ? (G.solo[k] || 0) : 1), t, 0.8); });
  }

  /* ───────── efectos ───────── */
  function zumbar(c, G, t, curva, dur) {
    var b = filtro(c, 'bandpass', 900, 0.6), g = gan(c, 0);
    b.connect(g); g.connect(G.fx);
    [100, 200.7, 300.3].forEach(function (f, i) { var o = osc(c, 'sawtooth', f), gi = gan(c, 0.5 / (i + 1)); o.connect(gi); gi.connect(b); o.start(t); o.stop(t + dur + 0.05); });
    g.gain.setValueAtTime(0, t); curva.forEach(function (p) { g.gain.linearRampToValueAtTime(p[1] * 0.06, t + p[0]); });
  }
  // la persiana: tablillas metálicas (ruido cortado por una onda cuadrada que se acelera o se frena), retumbe y golpe final
  function persiana(c, G, t, dur, f0, f1, cae) {
    var s = fuenteRuido(c, t, dur), b = filtro(c, 'bandpass', 2600, 1.4), am = gan(c, 0.5), g = gan(c, 0), lfo = osc(c, 'square', f0), prof = gan(c, 0.5);
    lfo.frequency.setValueAtTime(f0, t); lfo.frequency.linearRampToValueAtTime(f1, t + dur);
    lfo.connect(prof); prof.connect(am.gain);
    s.connect(b); b.connect(am); am.connect(g); g.connect(G.fx);
    g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(0.3, t + 0.08); g.gain.setValueAtTime(0.3, t + dur - 0.15); g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    lfo.start(t); lfo.stop(t + dur + 0.05);
    soplo(c, G.fx, t, dur, 'lowpass', 260, 180, 0.7, 0.2, 0.1);
    tono(c, G.fx, 'sine', cae ? 95 : 120, cae ? 38 : 55, t + dur - 0.04, cae ? 0.35 : 0.22, cae ? 0.5 : 0.32);
    soplo(c, G.fx, t + dur - 0.04, 0.09, 'bandpass', 700, 400, 0.9, cae ? 0.25 : 0.15);
  }
  // la reja: eslabones de cadena (tintineos metálicos al azar), el retumbe y el golpe de hierro al final
  function reja(c, G, t, dur, cae) {
    var n = Math.round(dur * (cae ? 26 : 18));
    for (var k = 0; k < n; k++) { var tk = t + (k / n) * dur + Math.random() * 0.02, f = 2300 + Math.random() * 1800; tono(c, G.fx, 'triangle', f, f * 0.93, tk, 0.05, 0.045); }
    soplo(c, G.fx, t, dur, 'lowpass', 220, 150, 0.7, 0.18, 0.1);
    tono(c, G.fx, 'sine', cae ? 105 : 140, cae ? 36 : 60, t + dur - 0.02, cae ? 0.45 : 0.25, cae ? 0.6 : 0.3);
    tono(c, G.fxVerb, 'triangle', 620, 540, t + dur - 0.02, 0.5, cae ? 0.12 : 0.06);
  }
  var FX = {
    tic: function (c, G, t) { tono(c, G.fx, 'sine', 2400, 1900, t, 0.035, 0.05); },
    papel: function (c, G, t) { soplo(c, G.fx, t, 0.26, 'bandpass', 700, 2600, 0.8, 0.14, 0.07); },
    pagina: function (c, G, t) { soplo(c, G.fx, t, 0.16, 'bandpass', 1400, 3000, 0.9, 0.11, 0.03); soplo(c, G.fx, t + 0.07, 0.12, 'bandpass', 2200, 1500, 0.9, 0.07, 0.02); },
    // el portero eléctrico: pasa el siguiente
    timbre: function (c, G, t) {
      var b = filtro(c, 'bandpass', 1300, 1.2); b.connect(G.fx); b.connect(G.fxVerb);
      tono(c, b, 'square', 880, 880, t, 0.09, 0.07); tono(c, b, 'square', 660, 660, t + 0.14, 0.12, 0.07);
    },
    sello: function (c, G, t, v) {
      var hondo = v === 'no' || v === 'puerta';
      tono(c, G.fx, 'sine', hondo ? 130 : 160, hondo ? 40 : 52, t, hondo ? 0.3 : 0.24, 0.45);
      soplo(c, G.fx, t, 0.07, 'bandpass', 1700, 900, 0.8, 0.3);
      tono(c, G.fxVerb, 'triangle', 340, 260, t + 0.005, 0.07, 0.07);
    },
    bien: function (c, G, t) { [[1318.5, 0], [1975.5, 0.09]].forEach(function (n) { tono(c, G.fx, 'sine', n[0], n[0], t + n[1], 1.1, 0.08); tono(c, G.fxVerb, 'sine', n[0], n[0], t + n[1], 1.1, 0.06); }); },
    mal: function (c, G, t) {
      var b = filtro(c, 'lowpass', 650, 0.7); b.connect(G.fx);
      [110, 116.5].forEach(function (f) { var o = osc(c, 'square', f), g = gan(c, 0); g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(0.07, t + 0.02); g.gain.setValueAtTime(0.07, t + 0.25); g.gain.exponentialRampToValueAtTime(0.0001, t + 0.42); o.connect(g); g.connect(b); o.start(t); o.stop(t + 0.45); });
    },
    // una estrella que se enciende en el mapa (formato Estudio): un arpegio corto hacia arriba
    estrella: function (c, G, t) { [1568, 2093, 2637, 3136].forEach(function (f, i) { tono(c, G.fx, 'sine', f, f, t + i * 0.07, 0.6, 0.03); tono(c, G.fxVerb, 'sine', f, f, t + i * 0.07, 0.9, 0.028); }); },
    memo: function (c, G, t) { FX.papel(c, G, t); [2093, 3136].forEach(function (f, i) { tono(c, G.fx, 'sine', f, f, t + 0.16, 0.9 - i * 0.3, 0.06 / (i + 1)); tono(c, G.fxVerb, 'sine', f, f, t + 0.16, 0.9, 0.04 / (i + 1)); }); },
    // el tubo que se prende titilando (la misma curva que la animación «enciende») y el que se apaga
    enciende: function (c, G, t) {
      zumbar(c, G, t, [[0, 0], [0.12, 0.7], [0.18, 0.08], [0.30, 0.9], [0.37, 0.3], [0.55, 1], [1.0, 1], [1.4, 0.15]], 1.45);
      soplo(c, G.fx, t, 0.012, 'highpass', 3000, null, 0.7, 0.1); soplo(c, G.fx, t + 0.12, 0.01, 'highpass', 4000, null, 0.7, 0.06);
    },
    apaga: function (c, G, t) { zumbar(c, G, t, [[0, 0.15], [0.05, 1], [0.15, 0.3], [0.25, 0.9], [0.40, 0.15], [0.55, 0.6], [0.7, 0]], 0.72); },
    'persiana-sube': function (c, G, t) { persiana(c, G, t, 1.1, 13, 24, false); },
    'persiana-baja': function (c, G, t) { persiana(c, G, t, 1.0, 22, 12, true); },
    // la mazmorra: las antorchas que se prenden y se apagan, la reja de hierro, las criaturas y los golpes
    antorcha: function (c, G, t) {
      [0, 0.35].forEach(function (d, i) { soplo(c, G.fx, t + d, 0.55, 'bandpass', 380, 1900, 0.9, 0.22 - i * 0.05, 0.05); soplo(c, G.fxVerb, t + d + 0.1, 0.4, 'highpass', 2600, null, 0.7, 0.05); });
      for (var k = 0; k < 7; k++) tono(c, G.fx, 'square', 2600 + Math.random() * 2400, 1400, t + 0.2 + Math.random() * 0.9, 0.02, 0.02);
    },
    apagon: function (c, G, t) { soplo(c, G.fx, t, 0.7, 'lowpass', 1600, 160, 0.7, 0.2, 0.02); tono(c, G.fx, 'sine', 110, 45, t + 0.1, 0.5, 0.18); },
    'reja-sube': function (c, G, t) { reja(c, G, t, 1.1, false); },
    'reja-baja': function (c, G, t) { reja(c, G, t, 0.9, true); },
    grunido: function (c, G, t) {
      var b = filtro(c, 'bandpass', 420, 2.4), g = gan(c, 0), am = osc(c, 'sine', 11), amg = gan(c, 0.35), o = osc(c, 'sawtooth', 78);
      o.frequency.setValueAtTime(70, t); o.frequency.linearRampToValueAtTime(92, t + 0.35); o.frequency.linearRampToValueAtTime(62, t + 0.9);
      am.connect(amg); amg.connect(g.gain); o.connect(b); b.connect(g); g.connect(G.fx); g.connect(G.fxVerb);
      g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(0.22, t + 0.12); g.gain.setValueAtTime(0.22, t + 0.6); g.gain.exponentialRampToValueAtTime(0.0001, t + 0.95);
      o.start(t); o.stop(t + 1); am.start(t); am.stop(t + 1);
    },
    golpe: function (c, G, t) {
      soplo(c, G.fx, t, 0.09, 'highpass', 2200, null, 0.8, 0.24);
      tono(c, G.fx, 'triangle', 1850, 1500, t + 0.01, 0.3, 0.08); tono(c, G.fxVerb, 'triangle', 2780, 2300, t + 0.01, 0.4, 0.04);
      tono(c, G.fx, 'sine', 150, 55, t, 0.18, 0.34);
    },
    zarpazo: function (c, G, t) {
      soplo(c, G.fx, t, 0.28, 'bandpass', 900, 220, 1.1, 0.3, 0.06);
      tono(c, G.fx, 'sine', 95, 38, t + 0.14, 0.35, 0.55);
      FX.grunido(c, G, t + 0.05);
    },
    cae: function (c, G, t) {
      soplo(c, G.fx, t, 0.95, 'bandpass', 1400, 140, 1.2, 0.24, 0.04); tono(c, G.fx, 'sine', 85, 32, t + 0.55, 0.6, 0.4);
      [76, 83, 88].forEach(function (m, i) { campana(c, G.fxVerb, m, t + 0.35 + i * 0.12, 0.06); });
    },
    huye: function (c, G, t) { soplo(c, G.fx, t, 0.85, 'bandpass', 820, 260, 1.0, 0.16, 0.1); tono(c, G.fx, 'sawtooth', 70, 50, t, 0.6, 0.03); },
    // el parte del día
    aprobado: function (c, G, t) { bronce(c, G.fxVerb, [62, 69], t, 2.6, 0.095, 1800); bronce(c, G.fx, [62, 69], t, 2.6, 0.04, 1800); FX.bien(c, G, t + 0.6); },
    medio: function (c, G, t) { bronce(c, G.fxVerb, [57, 62], t, 2.2, 0.08, 1300); },
    degradado: function (c, G, t) { bronce(c, G.fxVerb, [50, 51], t, 2.8, 0.08, 900); tono(c, G.fx, 'sine', 70, 32, t, 1.6, 0.3); }
  };

  /* ───────── en vivo ───────── */
  var PREF = (function () { try { return JSON.parse(localStorage.getItem(KEY)) || {}; } catch (e) { return {}; } })();
  if (PREF.musica === undefined) PREF.musica = !!E;
  if (PREF.efectos === undefined) PREF.efectos = CFG.efectos !== false;
  var ctx = null, G = null, M = null, escenaActual = 'menu', reloj = null, REG = null;
  function guardarPref() { try { localStorage.setItem(KEY, JSON.stringify(PREF)); } catch (e) { /* sin lugar */ } }
  function niveles() {
    if (!ctx) return;
    var t = ctx.currentTime;
    G.musica.gain.setTargetAtTime(PREF.musica && E ? (CFG.volumen || 0.8) : 0, t, 0.4);
    G.efectos.gain.setTargetAtTime(PREF.efectos ? 0.9 : 0, t, 0.05);
  }
  function tick() {
    if (!ctx || ctx.state !== 'running' || !E || !PREF.musica) return;
    var ahora = ctx.currentTime;
    if (M.t < ahora) M = nuevaMusica(ahora + 0.1);   // volvió después de un rato apagada: arranca de nuevo, suave
    programar(ctx, G, M, ahora + 6);
  }
  function iniciar() {
    if (!AC || (!PREF.musica && !PREF.efectos)) return;
    if (!ctx) {
      try { ctx = new AC(); } catch (e) { AC = null; return; }
      G = armar(ctx); niveles(); aplicarEscena(ctx, G, escenaActual, ctx.currentTime);
      M = nuevaMusica(ctx.currentTime + 0.3); reloj = setInterval(tick, 1000);
      document.addEventListener('visibilitychange', function () { if (document.hidden) ctx.suspend(); else if (PREF.musica || PREF.efectos) ctx.resume().then(tick); });
    }
    if (ctx.state === 'suspended' && !document.hidden) ctx.resume().then(tick);
    else tick();
  }

  window.SONIDO = {
    disponible: !!AC && (!!E || CFG.efectos !== false),
    estilos: Object.keys(ESTILOS),
    iniciar: iniciar,
    estado: function () { return { musica: !!(PREF.musica && E), efectos: !!PREF.efectos, hayMusica: !!E, contexto: ctx ? ctx.state : null }; },
    musica: function (on) { PREF.musica = !!on; guardarPref(); if (ctx) niveles(); if (on) iniciar(); },
    efectos: function (on) { PREF.efectos = !!on; guardarPref(); if (ctx) niveles(); if (on) iniciar(); },
    escena: function (nombre) {
      if (nombre === escenaActual) return;
      escenaActual = nombre;
      if (REG) REG.push({ n: 'escena', v: nombre, t: Date.now() / 1000 });
      if (ctx) aplicarEscena(ctx, G, nombre, ctx.currentTime);
    },
    efecto: function (n, v, d) {
      if (REG) REG.push({ n: n, v: v || null, t: Date.now() / 1000 + (d || 0) });
      if (!ctx || !PREF.efectos || ctx.state !== 'running' || !FX[n]) return;
      FX[n](ctx, G, ctx.currentTime + 0.01 + (d || 0), v);
    },
    // para las pruebas y el video: anota lo que suena (con la hora) y lo graba después, sin tiempo real
    grabar: function () { REG = []; return REG; },
    registro: function () { return REG || []; },
    // solo: para medir una capa sola ({ pad: 1 }, { lluvia: 1 }, { efectos: 1 }…)
    renderizar: function (seg, eventos, escena0, solo) {
      if (!OAC) return Promise.reject(new Error('sin OfflineAudioContext'));
      var rate = 44100, c = new OAC(2, Math.ceil(seg * rate), rate), g = armar(c);
      g.solo = solo || null;
      g.musica.gain.value = E ? (CFG.volumen || 0.8) : 0; g.efectos.gain.value = solo && !solo.efectos ? 0 : 0.9;
      aplicarEscena(c, g, escena0 || 'menu', 0);
      if (E) programar(c, g, nuevaMusica(0.1), seg);
      (eventos || []).forEach(function (e) {
        if (e.n === 'escena') aplicarEscena(c, g, e.v, Math.max(0, e.t));
        else if (FX[e.n] && e.t < seg) FX[e.n](c, g, Math.max(0, e.t), e.v);
      });
      return c.startRendering().then(function (b) { return { rate: rate, canales: [b.getChannelData(0), b.getChannelData(1)] }; });
    }
  };
})();
