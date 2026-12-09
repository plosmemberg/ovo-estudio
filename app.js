/* Motor de la aduana: jugás de inspector en un puesto de control y el apunte es el reglamento.
   Cada zona es una unidad; cada jornada, un tema. La jornada empieza con el boletín (la lectura del tema)
   y sigue con el turno en la ventanilla: reloj de 9 a 15 que avanza por acciones, barra de confianza y
   cinco tipos de encuentro (preguntas, afirmaciones, formularios, casos y dos papeles).
   Todo el contenido está en content/ (ver referencias/contenido.md) y la estética en content/tema.js. */
(function () {
  'use strict';
  var CURSO = window.CURSO || {};
  var T = CURSO.tema || {}, L = T.lore || {};
  var APP = assign({}, CURSO.app || {}, T.app || {}); APP.id = (CURSO.app || {}).id;   // el tema puede completar el nombre
  var KEY = (APP.id || 'aduana') + '-aduana-v1';

  /* ───────────── reglas (se pueden ajustar en CURSO.reglas) ───────────── */
  // golpes: la vida más alta de una criatura (género mazmorra)
  // escribirDesde: desde qué atención del turno las preguntas con glosario se escriben (en integradoras y repasos, siempre)
  // el formato: 'estudio' (la base: el mapa conceptual a la vista y la lectura con preguntas, sin escena ni lore),
  // 'aduana' o 'mazmorra' (el mismo contenido, con una escena encima)
  var ES = T.genero === 'estudio';
  var R = assign({ slots: 12, inicio: 9, max: 20, arranque: 10, linea: 15, sube: 1, baja: 2, deAntes: 3, glosarioDesde: 1, escribirDesde: 4, golpes: 3 },
    // en Estudio la ronda de un tema es corta y solo de ese tema: 10 preguntas, nada de temas anteriores
    ES ? { slots: 10, deAntes: 0 } : {}, CURSO.reglas || {},
    // y la barra son los errores que quedan: dos «vidas», y al segundo error se repite la ronda (reglas.errores)
    ES ? { max: (CURSO.reglas || {}).errores || 2, arranque: (CURSO.reglas || {}).errores || 2, linea: 1, sube: 0, baja: 1 } : {});
  // en Estudio, la ronda de un tema va de `slots` a `rondaMax` preguntas (por defecto, 10 y 10: todas iguales; con un
  // `rondaMax` mayor crece con el tema, dos por concepto); las de la unidad y la materia son de `cierre` (15);
  // y el error que la corta crece con ella (el tercero de 12, el cuarto de 16, el quinto de 20). Las de la unidad y la materia, las más largas.
  // reglas.abierto (Estudio): todo destrabado desde el arranque (temas, integradoras, repaso final y los cinco tipos de pregunta)
  var ABIERTO = ES && !!(CURSO.reglas || {}).abierto;
  R.ronda = R.slots; R.errores = R.max; R.rondaMax = Math.max(R.slots, (CURSO.reglas || {}).rondaMax || (ES ? R.slots : 20));
  var CIERRE = ES ? ((CURSO.reglas || {}).cierre || 15) : 0;
  function medirRonda(modo, tid) {
    if (!ES) return;
    var nc = modo === 'tema' && I.tema[tid] ? I.tema[tid].conceptos.length : 99;
    // reglas.cierre: largo de las rondas de cierre (la de la unidad y la de la materia), aparte del de los temas
    R.slots = modo !== 'tema' && CIERRE ? CIERRE : Math.max(R.ronda, Math.min(R.rondaMax, 2 * nc));
    R.max = R.arranque = Math.max(1, Math.round(R.errores * R.slots / R.ronda));
  }
  var TIPOS = ['pregunta', 'afirmacion', 'formulario', 'caso', 'papeles'];

  /* ───────────── el género: aduana (una ventanilla) o mazmorra (un dungeon crawler) ─────────────
     El contenido es el mismo. En la mazmorra cada criatura es un concepto, con una barra de vida de 2 o 3 golpes:
     cada acierto es un golpe y cada error, un zarpazo; si sobrevive, se escapa y vuelve. El reloj es una antorcha
     y abajo a la derecha está el plano del piso, que es el mapa conceptual de la unidad. */
  var MZ = T.genero === 'mazmorra';

  /* ───────────── vocabulario (lo pone el tema; esto es lo de una aduana o una mazmorra neutras) ───────────── */
  var N = assign(MZ ? { zona: 'Piso', jornada: 'Incursión', confianza: 'Coraje', integradora: 'Cámara del guardián', permiso: 'Llave',
    manual: 'Grimorio', boletin: 'Pergamino', puerta: 'Puerta', aprobar: 'Cierto', rechazar: 'Falso', glosario: 'Glosario',
    repasoFinal: 'Descenso final', ventanilla: 'puerta' } : { zona: 'Zona', jornada: 'Jornada', confianza: 'Confianza', integradora: 'Jornada integradora', permiso: 'Permiso',
    manual: 'Manual', boletin: 'Boletín', puerta: 'Puerta', aprobar: 'Aprobado', rechazar: 'Rechazado', glosario: 'Glosario',
    repasoFinal: 'Repaso final', ventanilla: 'ventanilla' }, L.nombres || {});
  var G = assign(MZ ? { zona: 'm', jornada: 'f', confianza: 'm', integradora: 'f', permiso: 'f', manual: 'm', boletin: 'm', puerta: 'f', ventanilla: 'f', repasoFinal: 'm' }
    : { zona: 'f', jornada: 'f', confianza: 'f', integradora: 'f', permiso: 'm', manual: 'm', boletin: 'm', puerta: 'f', ventanilla: 'f', repasoFinal: 'm' }, L.generos || {});
  var PL = assign(MZ ? { jornada: 'incursiones', integradora: 'cámaras del guardián', permiso: 'llaves', repasoFinal: 'descensos finales' } : {}, L.plurales || {});
  if (ES) {   // sin lore: las cosas se llaman por su nombre
    N = assign({ zona: 'Unidad', jornada: 'Tema', confianza: 'Margen', integradora: 'Unidad entera', permiso: 'Pase', manual: 'Apunte', boletin: 'Lectura',
      puerta: 'Opción', aprobar: 'Verdadero', rechazar: 'Falso', glosario: 'Glosario', repasoFinal: 'Materia entera', ventanilla: 'ronda' }, L.nombres || {});
    G = assign({ zona: 'f', jornada: 'm', confianza: 'm', integradora: 'f', permiso: 'm', manual: 'm', boletin: 'f', puerta: 'f', ventanilla: 'f', repasoFinal: 'f' }, L.generos || {});
    PL = assign({ integradora: 'unidades enteras', permiso: 'pases', repasoFinal: 'materias enteras' }, L.plurales || {});
  }
  var PUESTO = L.puesto || (ES ? (APP.materia || APP.nombre || 'Estudio') : MZ ? 'La mazmorra' : 'La aduana');
  // «de la Estación…», «del Paso…»: el nombre del puesto en medio de una oración
  function dePuesto() { return /^El /.test(PUESTO) ? 'del ' + PUESTO.slice(3) : /^La /.test(PUESTO) ? 'de la ' + PUESTO.slice(3) : /^Los /.test(PUESTO) ? 'de los ' + PUESTO.slice(4) : /^Las /.test(PUESTO) ? 'de las ' + PUESTO.slice(4) : 'de ' + PUESTO; }
  function unMent(t) { var m = MENT[t] || 'mentiroso'; return /^(un|una) /.test(m) ? m : 'un ' + m; }
  function sinArt(m) { return m.replace(/^(un|una) /, ''); }
  var CARGO = L.cargo || (MZ ? 'Expedición' : 'Inspección');
  var AUTORIDAD = L.autoridad || (MZ ? 'El Gremio de Cartógrafos' : 'La Dirección de Pasos');
  var ROL = MZ ? (function () {
    // en la mazmorra todos los que llegan son criaturas (el tema las nombra en roles.criaturas)
    var cr = assign({ nombre: 'Criaturas', uno: 'una criatura', saludo: ['Nadie pasa sin responderme.', '¿Cuánto sabés, en realidad?', 'Esta sala es mía.', 'Te estaba esperando.'] }, (L.roles || {}).criaturas || (L.roles || {}).pasan || {});
    return { pasan: cr, consultan: cr, casos: cr, criaturas: cr };
  })() : {
    pasan: assign({ nombre: 'Viajeros', uno: 'un viajero', saludo: ['Buenas. Traigo mi declaración.', 'Acá tiene mis papeles.', 'Vengo a cruzar. Revise, por favor.', 'Me dijeron que pase por acá.'] }, (L.roles || {}).pasan || {}),
    consultan: assign({ nombre: 'Consultantes', uno: 'alguien que consulta', saludo: ['Disculpe, ¿me aclara una cosa?', 'Tengo una duda sobre el reglamento.', 'Antes de seguir, necesito saber algo.'] }, (L.roles || {}).consultan || {}),
    casos: assign({ nombre: 'Extraviados', uno: 'alguien que no sabe adónde ir', saludo: ['No sé por dónde seguir.', 'Me perdí. ¿Adónde me corresponde ir?', 'Le cuento lo que me pasa.'] }, (L.roles || {}).casos || {})
  };
  // en la compu: la inicial de cada sello (A y R si chocan entre sí o con la M del manual)
  var TECLA = (function () {
    var a = norm(N.aprobar).charAt(0), r = norm(N.rechazar).charAt(0);
    return (!/^[a-z]{2}$/.test(a + r) || a === r || a === 'm' || r === 'm') ? { aprobar: 'a', rechazar: 'r' } : { aprobar: a, rechazar: r };
  })();
  // el sonido (sonido.js): música según la pantalla y efectos de lo que pasa (en la mazmorra, la antorcha, la reja
  // y las criaturas en vez del tubo, la persiana y el portero)
  var SFX_MZ = { enciende: 'antorcha', apaga: 'apagon', 'persiana-sube': 'reja-sube', 'persiana-baja': 'reja-baja', timbre: 'grunido' };
  // en Estudio no hay puesto: sin tubo, persiana ni portero, y los sellos son un toque
  var SFX_ES = { enciende: '', apaga: '', 'persiana-sube': '', 'persiana-baja': '', timbre: '', sello: 'tic', papel: 'pagina' };
  function sfx(n, v, d) { if (ES && SFX_ES[n] !== undefined) n = SFX_ES[n]; if (n && window.SONIDO) SONIDO.efecto(MZ ? SFX_MZ[n] || n : n, v, d); }
  function botonSonido() {
    if (!window.SONIDO || !SONIDO.disponible) return '';
    var e = SONIDO.estado(), on = e.musica || e.efectos;
    return '<button class="ib son" data-act="sonido" aria-label="' + (on ? 'Silenciar' : 'Prender el sonido') + '" aria-pressed="' + on + '">' + icon(on ? 'sound' : 'mute') + '</button>';
  }
  function botonesSonido() {
    var e = SONIDO.estado();
    return (e.hayMusica ? '<button class="btn" data-act="son-musica" aria-pressed="' + e.musica + '">' + icon(e.musica ? 'sound' : 'mute') + ' Música: ' + (e.musica ? 'sí' : 'no') + '</button>' : '') +
      '<button class="btn" data-act="son-efectos" aria-pressed="' + e.efectos + '">' + icon(e.efectos ? 'sound' : 'mute') + ' Efectos: ' + (e.efectos ? 'sí' : 'no') + '</button>';
  }
  var MENT = assign(MZ ? { firma: 'suplantador', concepto: 'cambiaformas', dato: 'mímico' } : { firma: 'falsificador de firmas', concepto: 'confundido', dato: 'contrabandista' }, L.mentirosos || {});
  var MENTP = assign(MZ ? { firma: 'suplantadores', concepto: 'cambiaformas', dato: 'mímicos' } : { firma: 'falsificadores de firmas', concepto: 'confundidos', dato: 'contrabandistas' }, L.mentirososPlural || {});
  if (ES) {
    MENT = assign({ firma: 'una atribución cambiada', concepto: 'un concepto cambiado', dato: 'un dato cambiado' }, L.mentirosos || {});
    MENTP = assign({ firma: 'atribuciones cambiadas', concepto: 'conceptos cambiados', dato: 'datos cambiados' }, L.mentirososPlural || {});
  }
  function lo(k) { return (G[k] === 'm' ? 'el ' : 'la ') + min1(N[k]); }
  function al(k) { return (G[k] === 'm' ? 'al ' : 'a la ') + min1(N[k]); }
  function del(k) { return (G[k] === 'm' ? 'del ' : 'de la ') + min1(N[k]); }
  function ao(k) { return G[k] === 'm' ? 'o' : 'a'; }
  function pron(k) { return G[k] === 'm' ? 'lo' : 'la'; }
  function plural(k) { if (PL[k]) return PL[k]; var w = min1(N[k]); return /[aeiouáéó]$/.test(w) ? w + 's' : w + 'es'; }
  function todos(k) { return (G[k] === 'm' ? 'todos los ' : 'todas las ') + plural(k); }
  function sig(k) { return G[k] === 'm' ? 'el siguiente' : 'la siguiente'; }
  function aSig(k) { return G[k] === 'm' ? 'al siguiente' : 'a la siguiente'; }
  function prox(k) { return (G[k] === 'm' ? 'el próximo ' : 'la próxima ') + min1(N[k]); }
  function min1(s) { return s.charAt(0).toLowerCase() + s.slice(1); }
  function may1(s) { return s.charAt(0).toUpperCase() + s.slice(1); }
  // lo que cambia de palabras entre los dos géneros
  var VB = MZ ? { imp: 'Superá', part: 'superad', pas: 'Superaste', sin: 'Sin superar' } : { imp: 'Aprobá', part: 'aprobad', pas: 'Aprobaste', sin: 'Sin aprobar' };
  var TX = MZ ? {
    bien: 'Le diste', mal: 'Zarpazo', sigue: 'Otro golpe', avanza: 'Avanzar', escapo: 'Seguir', cierra: 'Salir de la mazmorra',
    abrir: 'Entrar', irTurno: 'Entrar', salir: '¿Salís de la mazmorra? Esta ' + 'incursión no cuenta.', quedarse: 'Seguir adentro',
    costo: 'un tramo de antorcha', costoCorto: '1 tramo', parte: 'Crónica', manualTab: 'Pergaminos', sellarForm: 'Completar', huecoForm: 'Inscripción'
  } : {
    bien: 'Correcto', mal: 'Multa', sigue: 'Que pase el siguiente', avanza: 'Que pase el siguiente', escapo: 'Que pase el siguiente', cierra: 'Cerrar ' + lo('ventanilla'),
    abrir: 'Abrir ' + lo('ventanilla'), irTurno: 'Ir al turno', salir: '¿Dejás ' + lo('ventanilla') + '? Lo de hoy no cuenta.', quedarse: 'Seguir atendiendo',
    costo: 'media hora', costoCorto: '30 min', parte: 'Parte del día', manualTab: 'Reglamento', sellarForm: 'Sellar el formulario', huecoForm: 'Formulario'
  };
  if (MZ) TX.salir = '¿Salís de la mazmorra? Esta ' + min1(N.jornada) + ' no cuenta.';
  if (ES) TX = {
    bien: 'Correcto', mal: 'Error', sigue: 'Siguiente', avanza: 'Siguiente', escapo: 'Siguiente', cierra: 'Ver el resultado',
    abrir: 'Empezar ' + lo('ventanilla'), irTurno: 'Ir a ' + lo('ventanilla'), salir: '¿Salís de ' + lo('ventanilla') + '? Esta vuelta no cuenta.', quedarse: 'Seguir',
    costo: 'la única consulta', costoCorto: '1 vez', parte: 'Resultado', manualTab: 'Lecturas', sellarForm: 'Completar', huecoForm: 'Para completar'
  };

  /* ───────────── utilidades ───────────── */
  function assign(a) { for (var i = 1; i < arguments.length; i++) { var b = arguments[i] || {}; for (var k in b) if (Object.prototype.hasOwnProperty.call(b, k)) a[k] = b[k]; } return a; }
  function esc(s) { return String(s == null ? '' : s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;'); }
  // la compu y la tablet (apaisadas y con alto): el puesto en el medio y el costado a la derecha; si no, el armado
  // del celular (vertical, o acostado: poco alto), donde lo del costado se abre desde un rincón de la escena
  var MQ_COSTADO = '(min-aspect-ratio: 5/4) and (min-width: 600px) and (min-height: 521px)';
  function conCostado() { return !!(window.matchMedia && matchMedia(MQ_COSTADO).matches); }
  function sinMovimiento() { return !!(window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches); }
  function star(t) { return String(Array.isArray(t) ? t[0] : t).charAt(0) === '*'; }
  function clean(t) { t = String(Array.isArray(t) ? t[0] : t); return t.charAt(0) === '*' || t.charAt(0) === '=' ? t.slice(1) : t; }
  function fijo(t) { return String(t).charAt(0) === '='; }
  function norm(s) { return String(s || '').toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/[^a-z0-9ñ ]+/g, ' ').replace(/\s+/g, ' ').trim(); }
  function shuffle(a) { a = a.slice(); for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)); var t = a[i]; a[i] = a[j]; a[j] = t; } return a; }
  function pick(a) { return a[Math.floor(Math.random() * a.length)]; }
  function roman(n) { var r = '', m = [[10, 'X'], [9, 'IX'], [5, 'V'], [4, 'IV'], [1, 'I']]; m.forEach(function (p) { while (n >= p[0]) { r += p[1]; n -= p[0]; } }); return r; }
  function hora(slot) { var m = R.inicio * 60 + slot * 30; return (m / 60 < 10 ? '0' : '') + Math.floor(m / 60) + ':' + (m % 60 ? '30' : '00'); }
  function icon(n, cls) { return window.PIX ? PIX.icon(n, cls) : ''; }
  function fmt(s) {
    return esc(s)
      .replace(/==(.+?)==/g, '<mark>$1</mark>')
      .replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>')
      .replace(/\[\[([^\]|]+)\|([^\]]+)\]\]/g, function (_, k, t) { return '<button class="term" data-act="term" data-k="' + esc(k) + '">' + t + '</button>'; })
      .replace(/\[\[([^\]]+)\]\]/g, function (_, k) { var g = I.glos[k]; return '<button class="term" data-act="term" data-k="' + esc(k) + '">' + esc(g ? g.w : k) + '</button>'; });
  }
  function bloque(el) {
    if (typeof el === 'string') return '<p>' + fmt(el) + '</p>';
    if (!el || el.pregunta) return '';   // { pregunta: {…} }: la pregunta de la página (la muestra la lectura, aparte)
    if (el.h) return '<h4>' + fmt(el.h) + '</h4>';
    if (el.quote) return '<blockquote>' + fmt(el.quote) + '</blockquote>';
    if (el.ul) return '<ul>' + el.ul.map(function (x) { return '<li>' + fmt(x) + '</li>'; }).join('') + '</ul>';
    if (el.ol) return '<ol' + (el.start ? ' start="' + el.start + '"' : '') + '>' + el.ol.map(function (x) { return '<li>' + fmt(x) + '</li>'; }).join('') + '</ol>';
    if (el.rows) return '<div class="rows">' + el.rows.map(function (r) { return '<div class="row">' + (r.a ? '<b>' + fmt(r.a) + '</b>' : '') + (r.b ? '<i>' + fmt(r.b) + '</i>' : '') + (r.c ? '<p>' + fmt(r.c) + '</p>' : '') + (r.d ? '<small>' + fmt(r.d) + '</small>' : '') + '</div>'; }).join('') + '</div>';
    if (el.cmp) return '<table class="cmp"><thead><tr><th></th>' + el.cmp.cols.map(function (c) { return '<th>' + fmt(c) + '</th>'; }).join('') + '</tr></thead><tbody>' + el.cmp.rows.map(function (r) { return '<tr>' + r.map(function (c, i) { return i ? '<td>' + fmt(c) + '</td>' : '<th>' + fmt(c) + '</th>'; }).join('') + '</tr>'; }).join('') + '</tbody></table>';
    if (el.kase) return '<div class="kase"><b>' + fmt(el.kase.name || '') + '</b>' + (el.kase.meta ? '<i>' + fmt(el.kase.meta) + '</i>' : '') + '<p>' + fmt(el.kase.text || '') + '</p></div>';
    return '';
  }
  function tarjeta(card) { return (Array.isArray(card) ? card : [card]).map(bloque).join(''); }

  /* ───────────── índice del contenido ───────────── */
  var I = { zonas: [], zona: {}, tema: {}, concepto: {}, item: {}, glos: {}, autores: CURSO.autores || {}, temas: [] };
  function indexar() {
    (CURSO.zonas || []).forEach(function (z, zi) {
      var d = (CURSO.data || {})[z.id];
      var zo = { id: z.id, num: z.num || zi + 1, title: z.title, idea: z.idea || '', ok: !!d, temas: [], color: 'z' + ((zi % 4) + 1), i: zi, conceptos: [], relaciones: [], pares: [] };
      I.zonas.push(zo); I.zona[z.id] = zo;
      if (!d) return;
      assign(I.glos, d.glosario || {});
      zo.relaciones = d.relaciones || [];   // opcional: [idA, idB, 'cómo se relacionan'] (punteado en el mapa; pasillos de más en el plano)
      zo.pares = d.pares || [];             // opcional: [idA, idB, 'en qué se diferencian'] (los que se confunden: van a la ficha)
      (d.temas || []).forEach(function (t, ti) {
        var to = { id: t.id, title: t.title, idea: t.idea || '', frase: t.frase || '', zona: z.id, n: ti, conceptos: t.conceptos || [], boletin: t.boletin || [], items: [], reservados: [] };
        zo.temas.push(to); I.tema[t.id] = to; I.temas.push(to);
        // los tramos del tema (opcional): la lectura se hace de a un tramo, y en el mapa cada tramo es una columna
        // de conceptos. Sin `tramos`, el tema es un solo tramo. Cada sección del boletín dice en cuál arranca (`tramo: 2`).
        var enTramo = {};
        to.tramos = (t.tramos && t.tramos.length ? t.tramos : [{ title: '' }]).map(function (tr, k) { (tr.conceptos || []).forEach(function (id) { enTramo[id] = k; }); return { n: k, title: tr.title || '', conceptos: [] }; });
        to.conceptos.forEach(function (c) {
          var k = enTramo[c.id] === undefined ? to.tramos.length - 1 : enTramo[c.id];
          to.tramos[k].conceptos.push(c.id);
          I.concepto[c.id] = assign({}, c, { tema: t.id, zona: z.id, n: zo.conceptos.length, tramo: k }); zo.conceptos.push(c.id);
        });
        var trAct = 0;
        to.boletin.forEach(function (sec) { if (sec && sec.tramo) trAct = Math.max(0, Math.min(to.tramos.length - 1, sec.tramo - 1)); if (sec) sec._tr = trAct; });
        (t.encuentros || []).forEach(function (it) {
          if (!it || !it.id || TIPOS.indexOf(it.ty) < 0) return;
          it._tema = t.id; it._zona = z.id;
          I.item[it.id] = it;
          (it.reserva ? to.reservados : to.items).push(it);
        });
      });
    });
    I.paginas = [];
    I.temas.forEach(function (t) { (t.boletin || []).forEach(function (sec, si) { (sec.cards || []).forEach(function (c, ci) { I.paginas.push({ tema: t.id, s: si, c: ci }); }); }); });
    // candidatos del modo glosario: términos y conceptos; si un concepto se llama igual que un término
    // (con o sin artículo), queda uno solo que vale por los dos
    I.candidatos = []; I.cand = {};
    var sinArticulo = function (s) { return norm(s).replace(/^(el|la|los|las|un|una) /, ''); };
    Object.keys(I.glos).forEach(function (k) { var x = { id: 'g:' + k, ids: ['g:' + k], w: I.glos[k].w || k, n: norm(I.glos[k].w || k), b: sinArticulo(I.glos[k].w || k) }; I.candidatos.push(x); });
    Object.keys(I.concepto).forEach(function (k) {
      var c = I.concepto[k], b = sinArticulo(c.name), igual = I.candidatos.filter(function (x) { return x.b === b; })[0];
      if (igual) igual.ids.push('c:' + k); else I.candidatos.push({ id: 'c:' + k, ids: ['c:' + k], w: c.name, n: norm(c.name), b: b });
    });
    I.candidatos.forEach(function (x) { I.cand[x.id] = x; });
    I.candidatos.sort(function (a, b) { return a.w.localeCompare(b.w, 'es'); });
    // el mapa mudo también acepta nombres de temas (en el mapa de la unidad se escriben los temas)
    I.candidatosM = I.candidatos.slice(); I.candM = {};
    I.temas.forEach(function (t) {
      var b = sinArticulo(t.title), igual = I.candidatosM.filter(function (x) { return x.b === b; })[0];
      if (igual) igual.ids.push('t:' + t.id); else I.candidatosM.push({ id: 't:' + t.id, ids: ['t:' + t.id], w: t.title, n: norm(t.title), b: b });
    });
    I.candidatosM.forEach(function (x) { I.candM[x.id] = x; });
    I.candidatosM.sort(function (a, b) { return a.w.localeCompare(b.w, 'es'); });
  }

  /* ───────────── estado guardado ───────────── */
  var S;
  // salas: en la mazmorra, cada concepto visto (v) y vencido (d); con eso se revela el plano del piso
  // mapa: cada concepto leído (l), fijado al leer (f), dominado en una ronda (d) y flojo si lo último fue un error (x)
  function nuevo() { return { v: 1, prologo: 0, temas: {}, zonas: {}, items: {}, vig: {}, tipos: {}, guias: {}, memos: {}, salas: {}, mapa: {}, mudo: {}, final: 0 }; }
  function cargar() {
    try { S = JSON.parse(localStorage.getItem(KEY) || 'null'); } catch (e) { S = null; }
    if (!S || S.v !== 1) S = nuevo();
    ['temas', 'zonas', 'items', 'vig', 'tipos', 'guias', 'memos', 'salas', 'mapa', 'mudo'].forEach(function (k) { if (!S[k] || typeof S[k] !== 'object') S[k] = {}; });
  }
  function guardar() { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) { /* sin lugar: sigue en memoria */ } }

  /* ───────────── progreso ───────────── */
  // un tema cuenta como hecho si se aprobó o si su zona ya tiene el permiso: si el contenido cambia (un tema que se
  // parte en dos, por ejemplo), lo ganado no se pierde; la zona sigue hecha y sus temas quedan abiertos para repasar
  function temaHecho(t) { return temaAprobado(t) || permiso(I.zona[t.zona]); }
  function aprobadas() { return I.temas.filter(temaHecho).length; }
  function tiposDesbloqueados() { if (ABIERTO) return TIPOS.slice(); return TIPOS.slice(0, Math.min(TIPOS.length, 2 + aprobadas())); }
  function tiposPresentados() { return TIPOS.filter(function (ty, i) { return ABIERTO || i < 2 || S.tipos[ty]; }); }
  // una zona se abre con el permiso de la anterior; y sigue abierta si ya tiene progreso (por si se agregan zonas antes)
  function zonaAbierta(z) { if (!z.ok) return false; if (ABIERTO || z.i === 0) return true; var prev = I.zonas[z.i - 1]; return !!(S.zonas[prev.id] && S.zonas[prev.id].permiso) || (ES && prev.temas.length > 0 && prev.temas.every(temaAprobado)) || zonaConProgreso(z); }
  function zonaConProgreso(z) { return !!(S.zonas[z.id] && S.zonas[z.id].permiso) || z.temas.some(function (t) { return !!(S.temas[t.id] && S.temas[t.id].ok); }); }
  function temaAprobado(t) { return !!(S.temas[t.id] && S.temas[t.id].ok); }
  function temaAbierto(t) { var z = I.zona[t.zona]; if (!zonaAbierta(z)) return false; return ABIERTO || permiso(z) || t.n === 0 || temaAprobado(z.temas[t.n - 1]); }
  function integradoraAbierta(z) { return zonaAbierta(z) && z.temas.length > 0 && (ABIERTO || z.temas.every(temaHecho)); }
  function permiso(z) { return !!(S.zonas[z.id] && S.zonas[z.id].permiso); }
  function finalAbierto() { var zs = I.zonas.filter(function (z) { return z.ok; }); return zs.length > 0 && (ABIERTO || zs.every(function (z) { return permiso(z) || (ES && z.temas.length > 0 && z.temas.every(temaAprobado)); })); }
  function siguientePaso() {
    for (var i = 0; i < I.zonas.length; i++) {
      var z = I.zonas[i];
      if (!zonaAbierta(z)) break;
      if (permiso(z)) continue;   // zona hecha: lo que sigue está más adelante
      for (var k = 0; k < z.temas.length; k++) if (!temaAprobado(z.temas[k])) return { tipo: 'tema', tema: z.temas[k], zona: z };
      if (!ES) return { tipo: 'integradora', zona: z };   // en Estudio, la unidad entera no es un paso obligado
    }
    if (finalAbierto()) return { tipo: 'final' };
    return null;
  }
  function etiquetaPaso(p) {
    if (!p) return 'Elegí una zona';
    if (p.tipo === 'tema') return N.jornada + ' ' + (p.tema.n + 1) + (ES && !temaConNombre(p.tema) ? '' : ' · ' + p.tema.title);
    if (p.tipo === 'integradora') return N.integradora + ' · ' + N.zona + ' ' + roman(p.zona.num);
    return N.repasoFinal;
  }

  /* ───────────── memos (los avisos del juego) ───────────── */
  var MEMO;
  MEMO = {
    bienvenida: function () { return 'Desde hoy atendés ' + lo('ventanilla') + ' ' + dePuesto() + '. Cada ' + min1(N.jornada) + ' empieza con ' + lo('boletin') + ': es la parte del reglamento que rige ese día. Lee' + pron('boletin') + ' con calma, que el reloj todavía no corre.'; },
    formulario: function () { return 'A partir de hoy llegan ' + min1(ROL.pasan.nombre) + ' con formularios incompletos. Completá los huecos con lo que dice el reglamento antes de sellar.'; },
    caso: function () { return 'A partir de hoy llegan ' + min1(ROL.casos.nombre) + ': traen una situación concreta y no saben adónde ir. Mandalos ' + al('puerta') + ' del concepto que corresponde.'; },
    papeles: function () { return 'A partir de hoy algunos ' + min1(ROL.pasan.nombre) + ' traen dos papeles: una ficha de referencia y lo que declaran. Si un campo de la declaración contradice la ficha o el reglamento, tocalo y sellá ' + N.rechazar.toUpperCase() + '.'; },
    integradora: function (z) { return 'Completaste ' + todos('jornada') + ' ' + del('zona') + ' ' + roman(z.num) + '. Para pasar ' + aSig('zona') + ' te toca ' + lo('integradora') + ': mezcla todos sus temas y ' + lo('manual') + ' queda cerrado mientras atendés.'; },
    permiso: function (z) { var sg = I.zonas[z.i + 1]; return 'Aprobaste ' + lo('integradora') + ' ' + del('zona') + ' ' + roman(z.num) + '. Se te otorga ' + lo('permiso') + (sg && sg.ok ? ' para trabajar en ' + lo('zona') + ' ' + roman(sg.num) + '.' : '.'); },
    final: function () { return 'Completaste ' + todos('zona') + '. Se habilita ' + lo('repasoFinal') + ': ' + min1(ROL.pasan.nombre) + ' de cualquier ' + min1(N.zona) + ', con lo que más fallaste primero.'; },
    degradacion: function () { return 'Tu ' + min1(N.confianza) + ' se vació. Te degradaron por hoy: repetís ' + lo('jornada') + ' desde ' + lo('boletin') + '.'; }
  };
  if (MZ) MEMO = {
    bienvenida: function () { return 'Desde hoy recorrés ' + min1(PUESTO) + '. Cada ' + min1(N.jornada) + ' empieza con ' + lo('boletin') + ': es la parte del apunte que rige esa ala. Lee' + pron('boletin') + ' con calma, que la antorcha todavía no se consume.'; },
    formulario: function () { return 'Desde ahora, algunas criaturas traen inscripciones con huecos. Completalos con lo que dice el apunte: si quedan bien, es un golpe.'; },
    caso: function () { return 'Desde ahora, algunas criaturas te cuentan una situación. Elegí ' + lo('puerta') + ' del concepto que corresponde: si acertás, es un golpe.'; },
    papeles: function () { return 'Desde ahora, algunas criaturas traen dos inscripciones: una de referencia y otra que tiene que coincidir con ella. Si un campo de la segunda la contradice, tocalo y elegí ' + N.rechazar.toUpperCase() + '.'; },
    integradora: function (z) { return 'Superaste ' + todos('jornada') + ' ' + del('zona') + ' ' + roman(z.num) + '. Te espera ' + lo('integradora') + ': mezcla todos los temas ' + del('zona') + ' y ' + lo('manual') + ' queda cerrad' + ao('manual') + ' mientras peleás.'; },
    permiso: function (z) { var sg = I.zonas[z.i + 1]; return 'Superaste ' + lo('integradora') + ' ' + del('zona') + ' ' + roman(z.num) + '. Te ganaste ' + lo('permiso') + (sg && sg.ok ? ' para bajar ' + al('zona') + ' ' + roman(sg.num) + '.' : '.'); },
    final: function () { return 'Recorriste ' + todos('zona') + '. Se abre ' + lo('repasoFinal') + ': criaturas de cualquier ' + min1(N.zona) + ', primero las que más se te escaparon.'; },
    degradacion: function () { return 'Tu ' + min1(N.confianza) + ' se vació y tuviste que huir. Repetís ' + lo('jornada') + ' desde ' + lo('boletin') + '.'; }
  };
  if (ES) MEMO = {
    bienvenida: function () { return 'Cada ' + min1(N.jornada) + ' empieza con ' + lo('boletin') + ': se lee de a una página y, al pie de cada una, hay una pregunta sobre lo que acabás de leer. Esas no cuentan: sirven para fijar. Después viene ' + lo('ventanilla') + '.'; },
    formulario: function () { return 'Desde ahora aparecen textos con huecos. Tocá cada hueco y elegí (o escribí) lo que corresponde.'; },
    caso: function () { return 'Desde ahora aparecen casos: una situación concreta. Elegí el concepto que la explica.'; },
    papeles: function () { return 'Desde ahora aparecen dos fichas: una de referencia y otra que tiene que coincidir con ella. Si un campo de la segunda la contradice, tocalo y elegí ' + N.rechazar.toUpperCase() + '.'; },
    integradora: function (z) { var sg = I.zonas[z.i + 1]; return 'Cerraste ' + todos('jornada') + ' ' + del('zona') + ' ' + roman(z.num) + ': queda desbloqueada. Ya podés estudiarla entera' + (sg && sg.ok ? ', y se abre ' + lo('zona') + ' ' + roman(sg.num) + '.' : '.'); },
    permiso: function (z) { return 'Aprobaste ' + lo('zona') + ' ' + roman(z.num) + ' entera, con preguntas de todos sus temas.'; },
    final: function () { return 'Desbloqueaste ' + todos('zona') + '. Ya podés estudiar la materia entera: preguntas de cualquier ' + min1(N.zona) + ', con lo que más fallaste primero.'; },
    degradacion: function () { return 'Llegaste a ' + R.max + ' errores, así que se repite. Podés releer ' + lo('boletin') + ' o ir directo a ' + lo('ventanilla') + '.'; }
  };
  function memoTexto(k, arg) { var t = (L.memos || {})[k]; if (typeof t === 'function') return t(arg); if (typeof t === 'string') return t; return MEMO[k](arg); }
  var colaMemos = [];
  function memo(k, arg, despues) { colaMemos.push({ k: k, arg: arg, despues: despues }); if (colaMemos.length === 1) mostrarMemo(); }
  function mostrarMemo() {
    var m = colaMemos[0]; if (!m) return;
    sfx('memo');
    S.memos[m.k + (m.arg && m.arg.id ? ':' + m.arg.id : '')] = Date.now(); guardar();
    capa('<div class="memo" role="dialog" aria-label="Memo"><div class="mh"><span>' + (ES ? 'AVISO' : MZ ? 'MENSAJE' : 'MEMO') + '</span>' + (ES ? '' : '<small>De: ' + esc(AUTORIDAD) + '<br>Para: ' + esc(CARGO) + ' · ' + esc(PUESTO) + '</small>') + '</div><p>' + fmt(memoTexto(m.k, m.arg)) + '</p>' + (ES ? '' : '<div class="firma">' + esc(AUTORIDAD) + '</div>') + '<button class="btn pri" data-act="memo-ok">Entendido</button></div>', 'velo-memo');
  }
  function memoOk() { var m = colaMemos.shift(); cerrarCapa(); if (m && m.despues) m.despues(); if (colaMemos.length) mostrarMemo(); }
  function memoVisto(k) { return !!S.memos[k]; }

  /* ───────────── pantalla ───────────── */
  var V = { pantalla: 'inicio', zona: null, tema: null, pag: 0, prologo: 0 };
  var app, layer;
  function render() {
    var f = { inicio: pInicio, zona: pZona, prologo: pPrologo, boletin: pBoletin, turno: pTurno, parte: pParte, mudo: pMudo }[V.pantalla] || pInicio;
    var html = f(), viejo = app.querySelector('.scene');
    if (ES) {
      var kE = V.pantalla === 'turno' && J ? 'turno:' + J.i : V.pantalla === 'boletin' ? 'boletin:' + V.tema + ':' + V.pag : V.pantalla === 'mudo' && V.mudo ? 'mudo:' + V.mudo.nivel + ':' + V.mudo.id + ':' + (V.mudo.fin ? 1 : 0) : null;
      if (kE && kE === V.renderK && app.classList.contains('p-' + V.pantalla)) {
        var tE = document.createElement('div'); tE.innerHTML = html;
        var oM = app.querySelector(':scope > main'), nM = tE.querySelector(':scope > main');
        if (oM && nM) {
          var oS = oM.querySelector('.desk') || oM, nS = nM.querySelector('.desk') || nM, arr = oS.scrollTop;
          [].forEach.call(nM.querySelectorAll('.desk, .hoja'), function (n) { n.classList.add('quieto'); });
          ['#top', '.lado', 'main', 'footer.acciones'].forEach(function (sel) {
            var o = app.querySelector(':scope > ' + sel), n = tE.querySelector(':scope > ' + sel);
            if (o && n) o.parentNode.replaceChild(n, o); else if (o) o.parentNode.removeChild(o); else if (n) app.appendChild(n);
          });
          nS.scrollTop = arr;
          if (V.pantalla === 'turno') afterTurno();
          else { var uc = app.querySelector('.chks .chk:last-child'); if (uc) setTimeout(function () { uc.scrollIntoView({ block: 'nearest', behavior: 'smooth' }); }, 60); }
          mapaAnimar();
          return;
        }
      }
      V.renderK = kE;
    }
    if (viejo && V.pantalla === 'turno' && app.classList.contains('p-turno')) {
      // si la escena no cambió, se cambian solo el encabezado, el escritorio y el costado: la escena sigue en el
      // documento y sus animaciones (la persiana, la luz, el viajero que respira) no se reinician con cada toque
      var tmp = document.createElement('div'); tmp.innerHTML = html;
      var nuevo = tmp.querySelector('.scene'), oT = app.querySelector('#top'), nT = tmp.querySelector('#top'), oD = app.querySelector('.desk'), nD = tmp.querySelector('.desk');
      if (nuevo && oT && nT && oD && nD && viejo.getAttribute('data-k') === nuevo.getAttribute('data-k')) {
        nD.classList.add('quieto');   // el mismo papel, sin volver a entrar
        var arriba = oD.scrollTop;
        oT.parentNode.replaceChild(nT, oT); oD.parentNode.replaceChild(nD, oD);
        nD.scrollTop = arriba;         // y sin saltar arriba al tocar algo
        cambiarCostado(app.querySelector(':scope > aside.costado'), tmp.querySelector('aside.costado'));
        afterTurno();
        if (V.scrollTop) { nD.scrollTop = 0; V.scrollTop = false; }
        ajustarPapel();
        return;
      }
    }
    app.innerHTML = html;
    app.className = 'p-' + V.pantalla + (app.querySelector(':scope > aside.costado') ? ' con-costado' : '');
    if (window.SONIDO) SONIDO.escena({ turno: 'turno', boletin: 'lectura', parte: 'parte', mudo: 'lectura' }[V.pantalla] || 'menu');
    if (V.pantalla === 'turno') afterTurno();
    var sc = app.querySelector('main.scroll, main .scroll'); if (sc && V.scrollTop) { sc.scrollTop = 0; V.scrollTop = false; }
    var co = listaPlanilla(app.querySelector(':scope > aside.costado')); if (co && V.pantalla === 'turno') co.scrollTop = co.scrollHeight;
    ajustarPapel();
    if (ES) mapaAnimar();
  }
  // el costado cambia con cada respuesta: la planilla baja hasta la última fila si hay una nueva; el resto, quieto
  function listaPlanilla(a) { return a ? a.querySelector('ol.planilla') : null; }
  function cambiarCostado(oA, nA) {
    if (!oA || !nA) return;
    var oL = listaPlanilla(oA), filas = function (a) { var l = listaPlanilla(a); return l ? l.children.length : 0; };
    var mas = filas(nA) !== filas(oA), arriba = oA.scrollTop, arribaL = oL ? oL.scrollTop : 0;
    oA.parentNode.replaceChild(nA, oA);
    nA.scrollTop = arriba;
    var nL = listaPlanilla(nA); if (nL) nL.scrollTop = mas ? nL.scrollHeight : arribaL;
  }
  // en la compu, el papel no sube más que la cara de quien lo trae: --tope es esa línea, medida desde arriba del
  // escenario (la ventanilla o la puerta vienen del tema; el viajero o la criatura, de cómo los para escena())
  function lineaCara() {
    var E = CURSO.escena, fotos = E && (E.abierta || E.cerrada), dibujada = MZ && !fotos && window.ART && ART.mazmorra;
    if (!fotos && !dibujada) return 0.09 + 0.84 * 0.3;
    var TE = T.escena || {}, w = dibujada ? ART.puertaMazmorra : (TE.ventana || [0.3, 0.12, 0.7, 0.86]), alto = TE.alto || 1, hv = w[3] - w[1];
    if (MZ) return w[3] - hv * alto * 0.7;          // la cabeza de la criatura, parada en el umbral
    return w[1] + hv * (0.04 + alto * 0.3);       // la cara del viajero, en la ventanilla
  }
  function ajustarPapel() {
    if (!app || V.pantalla !== 'turno') return;
    var lado = app.querySelector(':scope > .lado'), sc = lado && lado.querySelector('.scene');
    if (!sc) return;
    var L0 = lado.getBoundingClientRect(), r = sc.getBoundingClientRect();
    if (!r.height || !L0.height) return;
    app.style.setProperty('--tope', Math.max(0, Math.round(r.top - L0.top + r.height * lineaCara())) + 'px');
  }
  function ir(p, opts) {
    var prev = V.pantalla;
    assign(V, opts || {}); V.pantalla = p; V.scrollTop = true;
    if (p === 'inicio') V.temaSel = null;
    if (prev !== p) { try { history.pushState({ p: p }, ''); } catch (e) { /* sin historial */ } }
    render();
    window.scrollTo(0, 0);
  }
  // la persiana del puesto: un hueco en la imagen abierta, del tamaño de la ventanilla, deja ver la cerrada
  var cssPuesto = false;
  function estiloPuesto(pe) {
    if (cssPuesto) return; cssPuesto = true;
    var P = function (x) { return (x * 100).toFixed(2) + '%'; }, x0 = P(pe[0]), y0 = P(pe[1]), x1 = P(pe[2]), y1 = P(pe[3]);
    var hueco = function (yb) { return 'polygon(evenodd, 0 0, 100% 0, 100% 100%, 0 100%, 0 0, ' + x0 + ' ' + y0 + ', ' + x1 + ' ' + y0 + ', ' + x1 + ' ' + yb + ', ' + x0 + ' ' + yb + ', ' + x0 + ' ' + y0 + ')'; };
    var st = document.createElement('style');
    st.textContent = '@keyframes persianaSube { from { clip-path: ' + hueco(y1) + '; } to { clip-path: ' + hueco(y0) + '; } }\n' +
      '@keyframes persianaBaja { from { clip-path: ' + hueco(y0) + '; } to { clip-path: ' + hueco(y1) + '; } }';
    document.head.appendChild(st);
  }
  // al terminar el turno: una copia de la escena encima del parte, donde baja la persiana y se apaga la luz
  function cortinaCierre() {
    var s = app.querySelector('.scene.foto.abierta');
    if (!s || (window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches)) return null;
    var r = s.getBoundingClientRect(), c = s.cloneNode(true);
    c.classList.remove('abre'); c.classList.add('cierra');
    [].forEach.call(c.querySelectorAll('.ventana, .globo, .cria, .vidacr, .plano-mini'), function (n) { n.parentNode.removeChild(n); });
    var w = document.createElement('div');
    w.className = 'cortina';
    w.style.cssText = 'left:' + r.left + 'px;top:' + r.top + 'px;width:' + r.width + 'px;height:' + r.height + 'px';
    w.appendChild(c);
    return w;
  }
  function mostrarCortina(w) {
    document.body.appendChild(w);
    setTimeout(function () { w.classList.add('fuera'); }, 2300);
    setTimeout(function () { if (w.parentNode) w.parentNode.removeChild(w); }, 2800);
  }
  function escena(opts) {
    if (ES) return '';   // en Estudio no hay escena: en su lugar va el mapa (lado)
    opts = opts || {};
    var v = opts.viajero;
    var vjHTML = v ? '<div class="vj ' + (v.sale ? 'sale-' + v.sale : 'entra') + '"><img class="' + (v.px ? 'px ' : '') + 'retrato" src="' + esc(v.src) + '" alt="' + esc(v.alt || '') + '"></div>' : '';
    var extra = (v && v.dice ? '<div class="globo">' + esc(v.dice) + '</div>' : '') + (opts.cartel ? '<div class="cartel">' + esc(opts.cartel) + '</div>' : '');
    var key = esc((opts.k || V.pantalla) + '|' + (opts.cls || '') + '|' + (opts.abierta ? 'a' : 'c'));
    var E = CURSO.escena;
    // la mazmorra sin imágenes: la sala la dibuja arte.js (prendida y apagada), con la puerta donde corresponde
    var dibujada = MZ && !(E && (E.abierta || E.cerrada)) && window.ART && ART.mazmorra;
    if (dibujada) E = { abierta: ART.mazmorra(true), cerrada: ART.mazmorra(false), aspecto: 1.6, pixel: true };
    if (E && (E.abierta || E.cerrada)) {
      // el puesto con las imágenes de la persona: la cerrada abajo, la abierta encima; el viajero aparece en la ventanilla
      // (en la mazmorra, la criatura se para delante de la puerta, sin recorte, y arriba lleva su barra de vida)
      var TE = assign({}, T.escena || {}), px = E.pixel ? ' px' : '';
      if (dibujada) { TE.ventana = ART.puertaMazmorra; TE.persiana = null; TE.antorchas = TE.antorchas || ART.antorchasMazmorra; TE.luz = TE.luz || 'antorcha'; TE.polvo = false; }
      var w = TE.ventana || [0.3, 0.12, 0.7, 0.86];
      var ab = E.abierta || E.cerrada, ce = E.cerrada || E.abierta;
      var asp = E.aspecto || 1.5, forma = opts.cls === 'small' ? '' : ' style="aspect-ratio:' + asp + ';--asp:' + asp + '"';
      var vent = 'left:' + (w[0] * 100) + '%;top:' + (w[1] * 100) + '%;width:' + ((w[2] - w[0]) * 100) + '%;height:' + ((w[3] - w[1]) * 100) + '%;--alto:' + (TE.alto || 1);
      // el globo, al costado de la ventanilla si hay lugar, para no taparle la cara al viajero
      if (v && v.dice && w[0] >= 0.25) extra = extra.replace('<div class="globo">', '<div class="globo al-lado" style="top:' + (w[1] * 100 + 3) + '%;max-width:' + ((w[0] - 0.05) * 100) + '%">');
      estiloPuesto(TE.persiana || w);
      var rect = function (r) { return 'left:' + (r[0] * 100) + '%;top:' + (r[1] * 100) + '%;width:' + ((r[2] - r[0]) * 100) + '%;height:' + ((r[3] - r[1]) * 100) + '%'; };
      var hz = TE.haz === true ? {} : TE.haz;
      var luz = opts.abierta ? (TE.tubo ? '<i class="tubo" style="' + rect(TE.tubo) + '"></i>' : '') +
        (hz ? '<i class="haz" style="' + rect(w) + ';--haz:' + esc(hz.color || '#dfe6ee') + ';--fuerza:' + (hz.fuerza || 0.4) + ';--hx:' + ((hz.x === undefined ? 0.5 : hz.x) * 100) + '%"></i>' : '') +
        (TE.polvo !== false ? '<div class="polvo" style="' + rect([w[0], w[1], w[2], w[1] + (w[3] - w[1]) * 0.7]) + '">' + [0, 1, 2, 3, 4, 5, 6].map(function (k) { return '<i style="left:' + (8 + k * 13 + (k % 2) * 5) + '%;top:' + (12 + (k * 37) % 70) + '%;animation-delay:-' + (k * 1.7) + 's;animation-duration:' + (7 + (k % 3) * 2) + 's"></i>'; }).join('') + '</div>' : '') +
        (TE.antorchas ? TE.antorchas.map(function (a, k) { return '<i class="llama" style="left:' + (a[0] * 100) + '%;top:' + (a[1] * 100) + '%;animation-delay:-' + (k * 0.37) + 's"></i>'; }).join('') : '') +
        (TE.brasas ? '<div class="brasas">' + [0, 1, 2, 3, 4, 5, 6, 7].map(function (k) { var ants = TE.antorchas && TE.antorchas.length ? TE.antorchas : [[0.15, 0.4], [0.85, 0.4]], a = ants[k % ants.length]; return '<i style="left:' + (a[0] * 100 + (k * 7 % 9) - 4) + '%;top:' + (a[1] * 100 + 2) + '%;animation-delay:-' + (k * 1.3) + 's;animation-duration:' + (4 + (k % 3) * 1.4) + 's"></i>'; }).join('') + '</div>' : '') +
        '<i class="sombra"></i>' : '';
      var cria = '';
      if (MZ && v) {
        var cx = (w[0] + w[2]) / 2 * 100, alto = (w[3] - w[1]) * (TE.alto || 1);
        cria = '<div class="cria ' + (v.estado || 'entra') + '" style="left:' + cx + '%;bottom:' + ((1 - w[3]) * 100) + '%;height:' + (alto * 100) + '%"><img class="' + (v.px ? 'px ' : '') + 'retrato" src="' + esc(v.src) + '" alt="' + esc(v.alt || '') + '"><i class="tajo"></i></div>';
        if (v.vida) { var pips = ''; for (var k = 0; k < v.vida; k++) pips += '<i' + (k < v.quedan ? ' class="on"' : '') + '></i>'; cria += '<div class="vidacr" style="left:' + cx + '%;top:' + Math.max(1, (w[3] - alto) * 100 - 8) + '%" role="meter" aria-label="Vida de la criatura" aria-valuemin="0" aria-valuemax="' + v.vida + '" aria-valuenow="' + v.quedan + '">' + pips + '</div>'; }
      }
      // en el celular, lo del costado queda en un rincón de la escena: el plano (mazmorra) o la planilla (aduana)
      var plano = opts.plano ? '<button class="plano-mini" data-act="plano" aria-label="Plano ' + esc(del('zona')) + '">' + opts.plano + '</button>' : '';
      if (!fondoLado) fondoLado = ce;
      return '<section class="scene foto' + (MZ ? ' mz' : '') + (opts.cls ? ' ' + opts.cls : '') + (opts.abierta ? ' abierta' : '') + (opts.abre ? ' abre' : '') + ' luz-' + esc(TE.luz || 'quieta') + '" data-k="' + key + '"' + forma + '>' +
        '<img class="bg' + px + '" src="' + esc(ce) + '" alt="">' +
        (opts.abierta ? '<img class="bg on' + px + '" src="' + esc(ab) + '" alt="">' : '') +
        (v && !MZ ? '<div class="ventana" style="' + vent + '">' + vjHTML + '</div>' : '') +
        luz + cria + extra + plano + (opts.mini || '') + '</section>';
    }
    var bg = window.ART ? ART.escena(140, 78, 11) : '';
    var filaSrc = window.ART ? ART.fila(140, 34, 5 + (opts.paso || 0)) : '';
    var mos = window.ART ? ART.mostrador(140, 9) : '';
    var pxUI = !(window.ART && ART.ilustrado), pxBG = window.ART && ART.fondoImagen ? !!CURSO.fondoPixel : pxUI;
    if (!fondoLado && bg) fondoLado = bg;
    return '<section class="scene' + (opts.cls ? ' ' + opts.cls : '') + '" data-k="' + key + '">' +
      '<img class="bg' + (pxBG ? ' px' : '') + '" src="' + esc(bg) + '" alt="">' +
      (opts.fila !== false ? '<img class="fila' + (pxUI ? ' px' : '') + '" src="' + filaSrc + '" alt="">' : '') +
      vjHTML + extra +
      '<img class="mos' + (pxUI ? ' px' : '') + '" src="' + mos + '" alt="">' +
      (opts.mini || '') + '</section>';
  }

  // el puesto: en vertical, arriba (en el turno, y como franja en la lectura); apaisado, el escenario de todas las
  // pantallas, con lo que hacés en el medio. Sus costados se rellenan con la misma imagen, desenfocada.
  var fondoLado = null, fondoPuesto = false;
  function lado(opts) {
    if (ES) return mapaHTML();
    var h = '<div class="lado">' + escena(opts) + '</div>';
    if (!fondoPuesto && fondoLado && app) { fondoPuesto = true; app.style.setProperty('--escena-fondo', 'url("' + String(fondoLado).replace(/["\\]/g, '\\$&') + '")'); }
    return h;
  }

  /* ── el costado (en la compu): lo que se consulta mientras se juega ──
     En la lectura, el índice de lo que se lee. En el turno y el parte: la planilla del turno (aduana: cada atención,
     con la regla que se revela recién al atenderla, el resultado y los mentirosos atrapados) o el plano del piso
     (mazmorra). En el celular no se ve: la planilla y el plano se abren desde un rincón de la escena. */
  function costado() {
    if (ES) return '';   // en Estudio, lo que se consulta es el mapa, que ocupa el lugar de la escena
    var h = '';
    if (V.pantalla === 'boletin') h = indiceLectura();
    else if ((V.pantalla === 'turno' || V.pantalla === 'parte') && J) {
      var nt = V.pantalla === 'turno' && J.cur && J.cur.nota ? nota(J.cur.nota.t, J.cur.nota.a) : '';
      h = nt + (MZ ? planoCostado(zonaTurno(), V.pantalla === 'turno' && J.e ? J.e.c : null) : planilla());
    } else if (V.pantalla === 'zona' && MZ) h = planoCostado(I.zona[V.zona], null);
    return h ? '<aside class="costado" aria-label="' + esc(MZ ? 'Plano' : 'Planilla') + '">' + h + '</aside>' : '';
  }
  function zonaTurno() { return J ? I.zona[J.zona] || (J.e && I.concepto[J.e.c] && I.zona[I.concepto[J.e.c].zona]) || null : null; }
  function indiceLectura() {
    var t = I.tema[V.tema]; if (!t) return '';
    var leido = S.temas[t.id] && S.temas[t.id].leido, max = Math.max(V.pagMax || 0, V.pag), k = 0;
    var items = (t.boletin || []).map(function (s, si) {
      var n = (s.cards || []).length || 1, desde = k; k += n;
      var st = V.pag >= desde + n ? 'ya' : V.pag >= desde ? 'on' : 'falta';
      var dentro = '<i>' + (st === 'ya' ? icon('check', 'mini') : si + 1) + '</i><span>' + esc(s.title || '') + '</span>' + (s.p ? '<small>pág. ' + esc(s.p) + '</small>' : '');
      // se vuelve a cualquier parte ya leída (o a todas, si ya leíste entero el tema)
      return '<li class="' + st + '">' + (st !== 'on' && (leido || desde <= max) ? '<button data-act="bol-ir" data-pag="' + desde + '">' + dentro + '</button>' : '<div>' + dentro + '</div>') + '</li>';
    }).join('');
    var z = MZ ? I.zona[t.zona] : null;
    var archivo = MZ ? 'Cuando entrás, ' + lo('boletin') + ' queda en ' + lo('manual') + '. Hasta entonces se consulta gratis; adentro, cada consulta gasta ' + TX.costo + '.'
      : 'Cuando abrís ' + lo('ventanilla') + ', ' + lo('boletin') + ' queda archivad' + ao('boletin') + ' en ' + lo('manual') + '. Hasta entonces se consulta gratis; con ' + lo('ventanilla') + ' abiert' + ao('ventanilla') + ', cada consulta cuesta ' + TX.costo + '.';
    return '<div class="ck">' + (G.boletin === 'm' ? 'En este ' : 'En esta ') + esc(min1(N.boletin)) + '</div><ol class="indice">' + items + '</ol>' +
      (z ? '<div class="cb"><div class="ck">El ala que vas a recorrer</div><div class="plano-grande">' + planoSVG(z, (t.conceptos[0] || {}).id, true) + '</div></div>' : '') +
      '<div class="archivo">' + icon('book') + '<p>' + esc(archivo) + '</p></div>';
  }
  var TIPO_PLANILLA = { afirmacion: 'Declaración', pregunta: 'Consulta', formulario: 'Formulario', caso: 'Caso', papeles: 'Dos papeles' };
  function atrapado(t) { return /^una /.test(MENT[t] || '') ? 'atrapada' : 'atrapado'; }
  function planilla() {
    var hechos = J.hechos.filter(function (h) { return !h.guia; }), bien = 0, atrap = 0, filas = [];
    hechos.forEach(function (h) {
      var it = I.item[h.id] || {}, co = I.concepto[conceptoDe(it)], regla = co ? co.name : ((I.tema[it._tema] || {}).title || '');
      if (h.ok) bien++;
      var ment = '';
      if (h.falsa && h.tipo && h.ok) { atrap++; ment = '<em>' + esc(may1(sinArt(MENT[h.tipo] || 'mentiroso'))) + ' ' + atrapado(h.tipo) + '</em>'; }
      else if (h.falsa && h.tipo && h.accion === 'aprobar') ment = '<em class="paso">Se te pasó ' + esc(unMent(h.tipo)) + '</em>';
      var ver = !h.ok && J.modo !== 'integradora' ? '<button class="ver" data-act="ver-fila" data-id="' + esc(h.id) + '">' + icon('book', 'mini') + ' Ver en ' + esc(lo('manual')) + '</button>' : '';
      filas.push([h.slot || 0, 0, '<li class="' + (h.ok ? 'bien' : 'mal') + '"><span class="h">' + hora(h.slot || 0) + '</span><span class="que"><small>' + esc(TIPO_PLANILLA[it.ty] || '') + '</small>' + esc(regla) + ment + ver + '</span><span class="r">' + icon(h.ok ? 'check' : 'x', 'mini') + '</span></li>']);
    });
    (J.consultas || []).forEach(function (s) { filas.push([s, 1, '<li class="consulta"><span class="h">' + hora(s) + '</span><span class="que">Consultaste ' + esc(lo('manual')) + '</span><span class="r">' + icon('book', 'mini') + '</span></li>']); });
    filas.sort(function (a, b) { return a[0] - b[0] || a[1] - b[1]; });
    var c = J.cur, ahora = V.pantalla === 'turno' && c && !c.guia && c.fase !== 'resuelto' ? '<li class="ahora"><span class="h">' + hora(J.slot) + '</span><span class="que"><small>' + esc(TIPO_PLANILLA[c.it.ty] || '') + '</small>En ' + esc(lo('ventanilla')) + '…</span><span class="r"></span></li>' : '';
    var lista = filas.map(function (f) { return f[2]; }).join('') + ahora;
    return '<div class="ck">Planilla ' + esc(del('jornada')) + '</div>' +
      '<div class="cuenta"><div><b>' + hechos.length + '</b><span>atendidos</span></div><div><b>' + bien + '</b><span>aciertos</span></div><div><b>' + atrap + '</b><span>atrapados</span></div></div>' +
      (lista ? '<ol class="planilla">' + lista + '</ol>' : '<p class="vacio">Todavía no atendiste a nadie.</p>') +
      '<p class="pie-c">Cada regla aparece recién cuando atendiste a quien la trae. ' + (J.modo === 'integradora' ? may1(lo('manual')) + ' está cerrad' + ao('manual') + ' durante ' + lo('integradora') + '.' : 'Las que fallaste se abren en ' + lo('manual') + '.') + '</p>';
  }
  function planoCostado(z, aqui) {
    if (!z) return '';
    return '<div class="ck">' + icon('map', 'mini') + ' Plano ' + esc(del('zona')) + ' ' + roman(z.num) + '</div>' + planoDetalle(z, aqui);
  }
  // en el celular: la planilla grande, desde el rincón de la escena
  function abrirPlanilla() {
    if (!J) return;
    capa('<div class="hojam" role="dialog" aria-label="Planilla"><div class="mhd"><b>' + icon('stamp') + ' Planilla</b><button class="ib" data-act="capa-cerrar" aria-label="Cerrar">' + icon('x') + '</button></div><div class="mbody scroll costado-hoja">' + planilla() + '</div></div>', 'velo-hoja');
  }
  function miniPlanilla() {
    var hechos = J.hechos.filter(function (h) { return !h.guia; }), bien = hechos.filter(function (h) { return h.ok; }).length;
    return '<button class="planilla-mini" data-act="planilla" aria-label="Planilla ' + esc(del('jornada')) + '">' + icon('stamp') + '<span>' + icon('check', 'mini') + bien + '</span><span>' + icon('x', 'mini') + (hechos.length - bien) + '</span></button>';
  }
  // una fila fallada de la planilla: abre el manual en ese tema, en la parte de esa regla (con las mismas reglas de
  // costo que el botón del manual: gratis con el encuentro resuelto o fuera del turno)
  function verFila(id) {
    var it = I.item[id]; if (!it || !I.tema[it._tema]) return;
    var t = I.tema[it._tema], co = I.concepto[conceptoDe(it)], sec = null;
    (t.boletin || []).forEach(function (s, si) { if (sec === null && co && s.title && norm(s.title) === norm(co.name)) sec = si; });
    (t.boletin || []).forEach(function (s, si) { if (sec === null && it.p && s.p === it.p) sec = si; });
    if (V.pantalla === 'turno') abrirManual(true, t.id, sec);
    else { V.manualTab = 'reglamento'; manual(t.id, sec); }
  }
  // al abrir: la hoja que se leyó vuela al costado (queda archivada) mientras se prende la luz
  function archivarLectura(abrir) {
    var h = app.querySelector('main.boletin .hoja'), r = h && h.getBoundingClientRect();
    abrir();
    if (!r || !r.width || sinMovimiento() || !document.body.animate) return;
    var c = h.cloneNode(true);
    c.classList.add('archivando');
    c.style.cssText = 'position:fixed;left:' + r.left + 'px;top:' + r.top + 'px;width:' + r.width + 'px;height:' + r.height + 'px;margin:0;z-index:45;pointer-events:none;overflow:hidden';
    var dest = app.querySelector(ES ? ':scope > .lado' : ':scope > aside.costado'), d = dest && dest.getBoundingClientRect();
    if (!d || !d.width) { var m = app.querySelector('.planilla-mini, .plano-mini'); d = m && m.getBoundingClientRect(); }
    var dx = 0, dy = -r.height * 0.5, s = 0.6;
    if (d && d.width) { s = Math.max(0.12, Math.min(0.45, d.width / r.width)); dx = d.left + d.width / 2 - (r.left + r.width / 2); dy = d.top + Math.min(d.height, 160) / 2 - (r.top + r.height / 2); }
    document.body.appendChild(c);
    var a = c.animate([{ transform: 'none', opacity: 1 }, { transform: 'translate(' + dx + 'px,' + dy + 'px) scale(' + s + ') rotate(4deg)', opacity: 0 }], { duration: 700, easing: 'cubic-bezier(.5, 0, .3, 1)', fill: 'forwards' });
    a.onfinish = function () { if (c.parentNode) c.parentNode.removeChild(c); };
  }

  /* ───────────── formato Estudio: el mapa conceptual ─────────────
     Uno por unidad, en tres niveles: la unidad en el centro, los temas alrededor y los conceptos colgando de su
     tema; las relaciones entre conceptos, en punteado. Las posiciones son siempre las mismas (así se recuerda dónde
     está cada cosa); con un tema abierto, la vista se acerca a ese tema y aparecen los nombres de sus conceptos.
     Cada concepto está apagado, leído (pasó su página), fijado (se acertó su pregunta al leer) o dominado (se
     acertó en una ronda); y «flojo» si lo último fue un error. S.mapa[cid] = { l, f, d, x }. */
  var MAPA = {}, mapaPrev = null, mapaVB = null;
  function mapaChico() { return false; }
  function estadoCon(cid) { var e = S.mapa[cid]; return !e ? 'apagada' : e.d ? 'dominada' : e.f ? 'fijada' : e.l ? 'leida' : 'apagada'; }
  function marcarCon(cid, k) {
    if (!cid || !I.concepto[cid]) return;
    var e = S.mapa[cid] || (S.mapa[cid] = {});
    if (k === 'x') e.x = 1;
    else if (k === 'd') { e.d = (e.d || 0) + 1; delete e.x; }
    else if (!e[k]) e[k] = Date.now();
  }
  // Dónde va cada cosa. De lejos (toda la unidad) se ven los dos primeros niveles: arriba, la unidad con su pregunta;
  // de su estrella baja un tronco y de él salen los temas, uno a cada lado y en el orden del apunte, cada uno con su
  // nombre y con la frase que lo une a la pregunta (`frase`). De cerca (un tema abierto) aparece el tercer nivel: sus
  // conceptos, en una columna por tramo. Nada cambia de lugar: así se recuerda dónde está cada cosa.
  function partir(txt, n, max) {
    var out = [], l = ''; max = max || 3;
    String(txt).split(/\s+/).forEach(function (w) { if (l && (l + ' ' + w).length > n) { out.push(l); l = w; } else l = l ? l + ' ' + w : w; });
    if (l) out.push(l);
    if (out.length > max) { out = out.slice(0, max); out[max - 1] += '…'; }
    return out;
  }
  function r1(v) { return Math.round(v * 10) / 10; }
  function lineasSVG(ls, x, y, F, cls, anc, lh) {
    return '<text class="' + cls + '" style="text-anchor:' + anc + '" font-size="' + F + '" y="' + r1(y) + '">' + ls.map(function (l, k) { return '<tspan x="' + r1(x) + '"' + (k ? ' dy="' + r1(lh || F * 1.18) + '"' : '') + '>' + esc(l) + '</tspan>'; }).join('') + '</text>';
  }
  function estadoTema(t) { return temaAprobado(t) ? 'aprobado' : temaAbierto(t) ? 'abierto' : 'cerrado'; }
  // Cada cosa del dibujo significa algo, y siempre lo mismo: el COLOR es la unidad (uno por unidad, el de `tema.zonas`),
  // la FORMA es el nivel (la pregunta de la unidad en una caja grande, los temas en cajas con su nombre adentro, los
  // conceptos en píldoras) y el RELLENO es el avance (vacío sin leer, borde leído, tinte fijado, pleno dominado).
  // No hay adornos: lo que no significa nada compite por la atención.
  // El mapa es el menú y baja de arriba hacia abajo: cada unidad en su caja; debajo de la unidad abierta, sus temas
  // (bloqueados y sin nombre hasta que se entra); debajo del tema abierto, sus conceptos. Dos niveles se recorren
  // (unidad y tema); los conceptos son las hojas, que se encienden al leer. El dibujo tiene el ancho de la pantalla
  // y se desplaza solo hasta donde estás: es igual en el celular y en la compu, solo más grande.
  function unidadCerrada(z) { return z.temas.length > 0 && z.temas.every(temaAprobado); }
  function temaConNombre(t) { var st = S.temas[t.id]; return ABIERTO || temaAprobado(t) || !!(st && (st.visto || st.leido || st.tr || st.intentos)); }
  function verTema(t) { if (!t || !temaAbierto(t)) return; var st = S.temas[t.id] || (S.temas[t.id] = { intentos: 0 }); if (!st.visto) { st.visto = Date.now(); guardar(); } }
  function candado(x, y) { return '<g class="cand" transform="translate(' + r1(x) + ' ' + r1(y) + ')"><rect x="-5.5" y="-1" width="11" height="8.5" rx="1.5"/><path d="M-3.2 -1v-2.6a3.2 3.2 0 0 1 6.4 0v2.6"/></g>'; }
  function mapaArbol(z, o) {
    var W = 400, y = 6, out = '', mu = o.mudo || null, sinTit = !!(mu && mu.nivel === 'tema');
    I.zonas.forEach(function (u) {
      if (!u.ok) return;
      var sel = !o.raiz && !!z && u.id === z.id, ab = zonaAbierta(u), hecha = unidadCerrada(u), g = '', en = '';
      var ql = !ab || sinTit ? [] : partir(u.title, 38, sel || o.raiz ? 4 : 1), uh = 30 + (ql.length ? ql.length * 21 + 6 : 0), uy = y;
      g += '<g class="nu' + (hecha ? ' hecha' : '') + (ab ? '' : ' cerrada') + (sel ? ' sel' : '') + '"' + (o.nav ? ' data-act="mapa-zona" data-z="' + esc(u.id) + '"' : '') + (sel && !o.tema ? ' data-foco="0"' : '') + '><title>' + esc(N.zona + ' ' + roman(u.num) + (ab ? '' : ': bloqueada')) + '</title>' +
        '<rect class="caja" x="8" y="' + r1(uy) + '" width="' + (W - 16) + '" height="' + r1(uh) + '" rx="12"/>' +
        '<text class="mu" style="text-anchor:start" font-size="12" x="22" y="' + r1(uy + 20) + '">' + esc((N.zona + ' ' + roman(u.num)).toUpperCase()) + '</text>' +
        (hecha ? '<text class="ok" style="text-anchor:end" font-size="15" x="' + (W - 22) + '" y="' + r1(uy + 21) + '">✓</text>' : ab ? '' : candado(W - 28, uy + 13)) +
        (ql.length ? lineasSVG(ql, 22, uy + 42, 17, 'mq', 'start', 21) : '') + '</g>';
      y += uh + 8;
      if (sel) {
        var tx = 44, tw = W - tx - 8, cx = 24, y0 = y - 8, ult = y;
        u.temas.forEach(function (t) {
          var est = estadoTema(t), nom = temaConNombre(t), aq = o.temaAqui === t.id, open = o.tema === t.id;
          var mt = mu && mu.nivel !== 'tema', pu = mt ? mu.puestos[t.id] : null;
          if (mt) { nom = !!pu; est = pu === 'solo' ? 'aprobado' : 'abierto'; aq = mu.pista === t.id; }
          if (sinTit && !open) nom = false;
          var real = partir(t.title, 34, 3), tl = nom ? real : ['· · ·'], fr = nom && t.frase && !mt ? partir(t.frase, 46, 1) : [];
          var th = 12 + (fr.length ? 17 : 0) + (mt ? real.length : tl.length) * 21 + 8, ty = y, yc = ty + th / 2;
          var curso = !mt && est === 'abierto' && !!(S.temas[t.id] && (S.temas[t.id].leido || S.temas[t.id].tr || S.temas[t.id].intentos));
          en += '<line class="en' + (est !== 'cerrado' ? ' on' : '') + '" x1="' + cx + '" y1="' + r1(yc) + '" x2="' + tx + '" y2="' + r1(yc) + '"/>';
          g += '<g class="nt ' + est + (aq ? ' aqui' : '') + (open ? ' foco' : '') + (curso ? ' curso' : '') + (nom ? '' : ' sinnom') + (mt && !pu ? ' mvacia' : '') + (mt && pu === 'rev' ? ' mrev' : '') + (mt && mu.nuevo === t.id ? ' enciende' : '') + '"' +
            (mt ? (!pu && !mu.fin ? ' data-act="mudo-pista" data-k="' + esc(t.id) + '"' : '') : o.nav ? ' data-act="mapa-tema" data-t="' + esc(t.id) + '"' : '') + (open || (aq && !o.invita) ? ' data-foco="1"' : '') + '>' +
            '<title>' + esc(mt && !pu ? 'Lugar vacío: tocalo para ver una pista' : N.jornada + ' ' + (t.n + 1) + (nom ? ': ' + t.title : est === 'cerrado' ? ': bloqueado' : '')) + '</title>' +
            (aq ? '<rect class="pulso" x="' + (tx - 4) + '" y="' + r1(ty - 4) + '" width="' + (tw + 8) + '" height="' + r1(th + 8) + '" rx="13"/>' : '') +
            '<rect class="caja" x="' + tx + '" y="' + r1(ty) + '" width="' + tw + '" height="' + r1(th) + '" rx="10"/>' +
            (fr.length ? lineasSVG(fr, tx + 14, ty + 21, 12.5, 'frase on', 'start', 15) : '') +
            lineasSVG(tl, tx + 14, ty + 12 + (fr.length ? 17 : 0) + 15, 16.5, 'nomt' + (nom ? '' : ' hueco'), 'start', 21) +
            (mt ? '' : est === 'aprobado' ? '<text class="ok" style="text-anchor:end" font-size="15" x="' + (tx + tw - 12) + '" y="' + r1(ty + 22) + '">✓</text>' : est === 'cerrado' ? candado(tx + tw - 18, yc - 3) : '') + '</g>' +
            '<g class="nn ' + est + (est !== 'cerrado' ? ' on' : '') + '"><circle cx="' + cx + '" cy="' + r1(yc) + '" r="11"/><text style="text-anchor:middle" x="' + cx + '" y="' + r1(yc + 4.5) + '" font-size="12.5">' + (t.n + 1) + '</text></g>';
          ult = yc; y += th + 8;
          if (!open) return;
          // los conceptos del tema abierto: las hojas. No se entra a ellos: se encienden al leer y abren su ficha
          var px = 80, pw = W - px - 8, c2 = 60, yA = y - 8, ultC = y, leido = !!(S.temas[t.id] && S.temas[t.id].leido);
          t.tramos.forEach(function (tr, j) {
            if (j) y += 8;
            tr.conceptos.forEach(function (id) {
              var c = I.concepto[id], e = estadoCon(id), st = S.mapa[id] || {}, ve = (e !== 'apagada' || leido) && !o.ocultar, p2 = mu ? mu.puestos[id] : null;
              // en el mapa mudo no cuentan los estados: cada lugar está vacío, o puesto de memoria, con pista o mostrado
              if (mu) { e = p2 === 'solo' ? 'dominada' : p2 === 'pista' ? 'fijada' : p2 === 'rev' ? 'leida mrev' : 'apagada mvacia'; st = {}; ve = !!p2; }
              // el lugar del nombre se mide siempre con el nombre real: así nada se mueve cuando aparece
              var rl = partir(c.name, 34, 2), ls = ve ? rl : ['· · ·'], ph = Math.max(30, rl.length * 19 + 12), cy = y + ph / 2;
              en += '<line class="en' + (e.indexOf('apagada') < 0 ? ' on' : '') + '" x1="' + c2 + '" y1="' + r1(cy) + '" x2="' + px + '" y2="' + r1(cy) + '"/>';
              g += '<g class="nc ' + e + (st.x ? ' floja' : '') + (o.aqui === id ? ' aqui' : '') + (o.cambios && o.cambios[id] ? ' enciende' : '') + '"' +
                (mu ? (!p2 && !mu.fin ? ' data-act="mudo-pista" data-k="' + esc(id) + '"' : '') : e !== 'apagada' && !o.sinFichas ? ' data-act="ficha" data-c="' + esc(id) + '"' : '') + (o.aqui === id ? ' data-foco="2"' : '') + '>' +
                (ve ? '<title>' + esc(c.name) + '</title>' : mu ? '<title>Lugar vacío: tocalo para ver una pista</title>' : '') +
                (o.aqui === id ? '<rect class="pulso" x="' + (px - 4) + '" y="' + r1(y - 4) + '" width="' + (pw + 8) + '" height="' + r1(ph + 8) + '" rx="' + r1(Math.min(19, ph / 2 + 4)) + '"/>' : '') +
                '<rect class="pil" x="' + px + '" y="' + r1(y) + '" width="' + pw + '" height="' + r1(ph) + '" rx="' + r1(Math.min(15, ph / 2)) + '"/>' +
                lineasSVG(ls, px + 14, cy - (ls.length - 1) * 9.5 + 5.5, 15.5, 'nom' + (ve ? '' : ' oculto'), 'start', 19) +
                (e === 'dominada' ? '<text class="ok" style="text-anchor:end" font-size="14" x="' + (px + pw - 11) + '" y="' + r1(cy + 5) + '">✓</text>' : '') + '</g>';
              ultC = cy; y += ph + 6;
            });
          });
          en += '<line class="tronco fino" x1="' + c2 + '" y1="' + r1(yA) + '" x2="' + c2 + '" y2="' + r1(ultC) + '"/>';
          y += 6;
        });
        en = '<line class="tronco" x1="' + cx + '" y1="' + r1(y0) + '" x2="' + cx + '" y2="' + r1(ult) + '"/>' + en;
        y += 6;
      }
      out += '<g class="uz zc-' + u.color + '">' + en + g + '</g>';
    });
    return { vb: [0, 0, W, y], html: out };
  }
  // o: { raiz: sin ninguna unidad abierta, nav: el mapa lleva a la unidad o al tema que se toca, tema: el tema abierto
  // (se ven sus conceptos), temaAqui, aqui: el concepto donde estás, ocultar: sin los nombres del tema abierto
  // (mientras se escribe), sinFichas, cambios: los que acaban de cambiar de estado }
  function mapaSVG(z, o) {
    var m = mapaArbol(z, o);
    return '<div class="mscroll"><svg class="mapa" data-k="' + esc((o.raiz ? 'raiz' : z.id) + ':' + (o.tema || '') + ':' + (o.mudo ? 'm' : '')) + '" viewBox="0 0 ' + m.vb[2] + ' ' + r1(m.vb[3]) + '" role="img" aria-label="Mapa conceptual">' + m.html + '</svg></div>';
  }
  // el mapa de la pantalla: qué unidad, qué tema abierto y dónde estás. Ocupa el lugar de la escena.
  function mapaHTML() {
    var p = V.pantalla, z = null, tema = null, o = { aqui: null, temaAqui: null, ocultar: false, sinFichas: false };
    if (p === 'boletin' && I.tema[V.tema]) { z = I.zona[I.tema[V.tema].zona]; tema = V.tema; o.temaAqui = tema; o.aqui = V.lec ? V.lec.aqui : null; o.tramoAqui = V.lec && V.lec.tr != null ? V.lec.tr : null; }
    else if ((p === 'turno' || p === 'parte') && J) {
      var c = J.cur, it = c && c.it, cid = it && I.concepto[conceptoDe(it)] ? conceptoDe(it) : null;
      z = (p === 'turno' && it && I.zona[it._zona]) || I.zona[J.zona] || (J.tema && I.tema[J.tema] && I.zona[I.tema[J.tema].zona]) || null;
      if (p === 'turno' && it) {
        // mientras no se respondió, el mapa dice en qué tema estás, pero no en qué concepto (sería una pista); y si
        // hay que escribir la respuesta, esconde los nombres de ese tema
        var res = c.fase === 'resuelto';
        tema = it._tema; o.temaAqui = tema; o.aqui = res ? cid : null;
        o.tramoAqui = res && cid && I.concepto[cid].tema === tema ? I.concepto[cid].tramo : null;
        if (!res && mapaChico()) tema = null;
        o.ocultar = !res && (!!c.modoG || (c.huecos || []).some(function (hu) { return hu.g; }));
        o.sinFichas = !res || J.modo === 'integradora';
      } else tema = J.modo === 'tema' ? J.tema : null;
    } else if (p === 'mudo' && V.mudo) {
      var mu = V.mudo;
      if (mu.nivel === 'tema') { z = I.zona[I.tema[mu.id].zona]; tema = mu.id; o.temaAqui = tema; o.tramoAqui = I.tema[mu.id].tramos.length > 1 && mapaChico() ? mu.tab : null; }
      else z = mu.nivel === 'zona' ? I.zona[mu.id] : I.zonas[mu.tab] || I.zonas[0];
      o.mudo = mu; o.sinFichas = true; o.aqui = mu.pista;
    } else if (p === 'zona') { z = I.zona[V.zona]; var ts = V.temaSel && I.tema[V.temaSel]; if (z && ts && ts.zona === z.id) { o.temaAqui = ts.id; if (temaAbierto(ts)) tema = ts.id; } o.nav = true; }
    else if (p === 'inicio') { o.nav = true; o.raiz = true; }
    if (!z) { var sp = siguientePaso(); z = (sp && (sp.zona || (sp.tema && I.zona[sp.tema.zona]))) || I.zonas.filter(function (x) { return x.ok && zonaAbierta(x); }).pop() || I.zonas[0]; }
    if (!z || !z.ok) return '<div class="lado cielo"></div>';
    if (!o.temaAqui && !o.mudo) { var sp2 = siguientePaso(); if (sp2 && sp2.tipo === 'tema' && sp2.tema.zona === z.id) { o.temaAqui = sp2.tema.id; o.invita = true; } }
    // lo que eligió ver quien estudia (otro tema, o toda la unidad) dura hasta la próxima pregunta o página
    var k = p + ':' + (V.tema || '') + ':' + (J ? J.i : '') + ':' + V.pag + ':' + z.id;
    if (V.mapaK !== k) { V.mapaK = k; V.mapaVer = null; }
    if (o.mudo) V.mapaVer = null;
    V.mapaAb = tema;
    // lo que cambió de estado desde el dibujo anterior brilla una vez (y suena, si quedó fijado o dominado)
    var ahora = {}, cambios = {}, suena = false;
    z.conceptos.forEach(function (id) {
      var e = estadoCon(id), fl = (S.mapa[id] || {}).x ? 'x' : '';
      ahora[id] = e + fl;
      if (mapaPrev && mapaPrev.z === z.id && mapaPrev.e[id] !== undefined && mapaPrev.e[id] !== e + fl && !fl) { cambios[id] = 1; if (e === 'fijada' || e === 'dominada') suena = true; }
    });
    mapaPrev = { z: z.id, e: ahora }; o.cambios = cambios; o.tema = tema; o.solo = mapaChico();
    if (o.mudo) { o.cambios = {}; if (o.mudo.nuevo) o.cambios[o.mudo.nuevo] = 1; suena = false; }
    if (suena) sfx('estrella', null, 0.12);
    var t = tema ? I.tema[tema] : null, zsM = I.zonas.filter(function (x) { return x.ok; });
    var cta = o.raiz ? zsM.filter(unidadCerrada).length + ' de ' + zsM.length + ' unidades' : t ? t.conceptos.filter(function (id) { return estadoCon(id) === 'dominada'; }).length + ' de ' + t.conceptos.length + ' dominados' : z.temas.filter(temaAprobado).length + ' de ' + z.temas.length + ' temas';
    var cap = t ? '<b>' + esc(N.jornada) + ' ' + (t.n + 1) + '</b> ' + esc(t.title) : '<b>' + esc(N.zona) + ' ' + roman(z.num) + '</b> ' + esc(z.title);
    if (o.mudo) {
      var mq = o.mudo, mh = mq.claves.filter(function (k) { return mq.puestos[k]; }).length, svgM = mapaSVG(z, o);
      mq.nuevo = null;
      return '<div class="lado cielo mudo zc-' + z.color + '"><div class="mcap"><p>' + cap + '</p><span class="mcta">' + mh + ' de ' + mq.claves.length + ' en su lugar</span></div>' + svgM +
        '<p class="mley"><span class="l vacia"><i></i>vacío</span><span class="l dominada"><i></i>de memoria</span><span class="l fijada"><i></i>con pista</span><span class="l floja"><i></i>no salió</span></p></div>';
    }
    if (o.raiz) cap = '<b>Mapa</b> ' + esc(APP.materia || APP.nombre || '');
    return '<div class="lado cielo zc-' + z.color + '"><div class="mcap"><p>' + cap + '</p><span class="mcta">' + cta + '</span></div>' +
      mapaSVG(z, o) +
      '<p class="mley"><span class="l apagada"><i></i>sin leer</span><span class="l leida"><i></i>leído</span><span class="l fijada"><i></i>fijado</span><span class="l dominada"><i></i>dominado</span></p></div>';
  }
  // el mapa se desplaza solo hasta donde estás: el concepto de la página, el tema abierto o la unidad elegida. Lo que
  // se desplazó a mano se respeta hasta que cambia el lugar donde estás.
  var mapaTop = 0, mapaK = null;
  function mapaAnimar() {
    var sc = app.querySelector('.lado.cielo .mscroll'), svg = sc && sc.querySelector('svg.mapa');
    if (!svg) { mapaK = null; return; }
    var f = null;
    [].forEach.call(svg.querySelectorAll('[data-foco]'), function (n) { if (!f || +n.getAttribute('data-foco') >= +f.getAttribute('data-foco')) f = n; });
    var caja = f && (f.querySelector('rect.caja, rect.pil') || f), k = svg.getAttribute('data-k') + ':' + (f ? f.getAttribute('data-foco') + ':' + (caja.getAttribute('y') || '') : ''), mismo = mapaK === k, dest = 0;
    sc.scrollTop = mapaTop;
    sc.addEventListener('scroll', function () { mapaTop = sc.scrollTop; }, { passive: true });
    if (mismo) return;
    var vista = mapaK && mapaK.split(':').slice(0, 3).join(':') === svg.getAttribute('data-k');
    mapaK = k;
    if (caja && caja.getBBox) {
      var vb = svg.getAttribute('viewBox').split(' ').map(Number), esc0 = svg.clientWidth / vb[2], b = caja.getBBox(), top = b.y * esc0, alto = b.height * esc0;
      dest = f.getAttribute('data-foco') === '2' ? top - (sc.clientHeight - alto) / 2 : top - 10;
    }
    dest = Math.max(0, Math.min(dest, sc.scrollHeight - sc.clientHeight));
    if (vista && !sinMovimiento() && sc.scrollTo) sc.scrollTo({ top: dest, behavior: 'smooth' }); else { sc.scrollTop = dest; mapaTop = dest; }
  }
  // la ficha de un concepto: definición, ejemplo, con qué se confunde y con qué se relaciona. El mapa es la colección.
  function glosDe(cid) {
    var x = I.candidatos.filter(function (q) { return q.ids.indexOf('c:' + cid) >= 0; })[0], k = x && x.ids.filter(function (id) { return id.indexOf('g:') === 0; })[0];
    return k ? I.glos[k.slice(2)] : null;
  }
  function abrirFicha(cid) {
    var c = I.concepto[cid]; if (!c) return;
    var z = I.zona[c.zona], t = I.tema[c.tema], g = glosDe(cid) || {}, st = S.mapa[cid] || {}, e = estadoCon(cid);
    var au = c.autor && I.autores[c.autor] ? I.autores[c.autor].name : (g.a || ''), def = c.d || g.d || '';
    var con = function (lista) {
      return lista.filter(function (r) { return (r[0] === cid || r[1] === cid) && I.concepto[r[0] === cid ? r[1] : r[0]]; }).map(function (r) { return '<li><b>' + esc(I.concepto[r[0] === cid ? r[1] : r[0]].name) + '</b>' + (r[2] ? ': ' + fmt(r[2]) : '') + '</li>'; }).join('');
    };
    var pares = con(z.pares || []), rels = con(z.relaciones || []);
    var nombre = { apagada: 'Sin leer', leida: 'Leído', fijada: 'Fijado', dominada: 'Dominado' }[e];
    capa('<div class="dlg ficha" role="dialog" aria-label="' + esc(c.name) + '"><small class="fk">' + esc(N.jornada) + ' ' + (t.n + 1) + ' · ' + esc(t.title) + '</small><h4>' + esc(c.name) + '</h4>' +
      (au ? '<small>' + esc(au) + (g.p ? ', pág. ' + esc(g.p) : '') + '</small>' : '') +
      (def ? '<p>' + fmt(def) + '</p>' : '<p class="vacio">Su definición está en ' + esc(lo('boletin')) + ' del tema.</p>') +
      (c.ej ? '<h5>Ejemplo</h5><p>' + fmt(c.ej) + '</p>' : '') +
      (pares ? '<h5>No confundir con</h5><ul>' + pares + '</ul>' : '') +
      (rels ? '<h5>Se relaciona con</h5><ul>' + rels + '</ul>' : '') +
      '<p class="fe ' + e + (st.x ? ' floja' : '') + '"><i></i>' + nombre + (st.x ? ' · lo último fue un error' : st.d > 1 ? ' · ' + st.d + ' aciertos en rondas' : '') + '</p>' +
      '<div class="acciones"><button class="btn" data-act="ficha-leer" data-t="' + esc(t.id) + '">' + icon('book') + ' Ver en ' + esc(lo('manual')) + '</button><button class="btn pri" data-act="capa-cerrar">Cerrar</button></div></div>');
  }

  /* ───────────── formato Estudio: el mapa mudo ─────────────
     El mapa aparece sin nombres y se arma de memoria: se escribe un nombre, se elige de la lista y cae en su lugar.
     Tocar un lugar vacío da su definición como pista. Tres niveles, como las rondas: un tema (sus conceptos), una
     unidad (sus temas) y la materia (los temas de todas las unidades). No cambia los estados del mapa ni es
     obligatorio: guarda cuántos salieron de memoria (S.mudo['tema:id'] = { n, m: el mejor, u: el último, v: veces }). */
  var NO_TAPAR = ['para', 'como', 'segun', 'entre', 'sobre', 'antes', 'desde', 'contra', 'hacia', 'cada', 'todo', 'toda', 'todos', 'este', 'esta', 'solo', 'pero', 'ante'];
  function mudoClaves(nivel, id) {
    if (nivel === 'tema') return I.tema[id].conceptos.map(function (c) { return c.id; });
    if (nivel === 'zona') return I.zona[id].temas.map(function (t) { return t.id; });
    return I.temas.filter(function (t) { return I.zona[t.zona].ok; }).map(function (t) { return t.id; });
  }
  function mudoAbierto(nivel, id) {
    if (!ES) return false;
    if (nivel === 'tema') return !!I.tema[id] && temaHecho(I.tema[id]) && I.tema[id].conceptos.length > 0;
    if (nivel === 'zona') return !!I.zona[id] && I.zona[id].ok && I.zona[id].temas.length > 0 && I.zona[id].temas.every(temaHecho);
    return finalAbierto();
  }
  function mudoMejor(nivel, id) { return (S.mudo || {})[nivel + ':' + (id || '')] || null; }
  function mudoEtiqueta(nivel, id) { var r = mudoMejor(nivel, id); return r ? r.m + ' de ' + r.n + ' de memoria' : 'armalo de memoria'; }
  function mudoAbrir(nivel, id) {
    id = id || '';
    if (!mudoAbierto(nivel, id)) return;
    V.mudo = { nivel: nivel, id: id, claves: mudoClaves(nivel, id), puestos: {}, vistas: {}, pista: null, txt: '', msg: null, fin: false, fallos: 0, nuevo: null, tab: 0 };
    if (nivel === 'tema') { V.tema = id; V.zona = I.tema[id].zona; } else if (nivel === 'zona') { V.zona = id; V.tema = null; } else { V.zona = null; V.tema = null; V.mudo.tab = (I.zonas.filter(function (z) { return z.ok; })[0] || { i: 0 }).i; }
    J = null;
    ir('mudo');
    if (conCostado()) mudoFoco();
  }
  function mudoNombre(k) { return V.mudo.nivel === 'tema' ? I.concepto[k].name : I.tema[k].title; }
  // la pista de un lugar: su definición (o la idea del tema), sin las palabras de su nombre
  function enmascarar(txt, nom) {
    var rs = norm(nom).split(' ').filter(function (w) { return w.length >= 4 && NO_TAPAR.indexOf(w) < 0; }).map(function (w) { return w.slice(0, Math.max(4, w.length - 2)); });
    if (!rs.length) return String(txt || '');
    return String(txt || '').replace(/[A-Za-zÁÉÍÓÚÜÑáéíóúüñ]+/g, function (w) { var n = norm(w); return rs.some(function (r) { return n.indexOf(r) === 0; }) ? '▁▁▁' : w; });
  }
  function mudoPistaTxt(k) {
    var m = V.mudo, txt;
    if (m.nivel === 'tema') { var c = I.concepto[k], g = glosDe(k) || {}; txt = c.d || g.d || 'Este concepto no tiene definición cargada.'; }
    else txt = I.tema[k].idea || 'Este tema no tiene una idea cargada.';
    return enmascarar(txt, mudoNombre(k));
  }
  // en pantallas chicas se ve un tramo por vez; en el mapa de la materia, una unidad por vez
  function mudoTabs() {
    var m = V.mudo;
    if (m.nivel === 'tema') { var t = I.tema[m.id]; return t.tramos.length > 1 && mapaChico() ? t.tramos.map(function (tr, i) { return { k: i, w: 'Tramo ' + (i + 1), ks: tr.conceptos }; }) : []; }
    if (m.nivel === 'final') return I.zonas.filter(function (z) { return z.ok; }).map(function (z) { return { k: z.i, w: N.zona + ' ' + roman(z.num), ks: z.temas.map(function (t) { return t.id; }) }; });
    return [];
  }
  function mudoIrA(k) { var m = V.mudo; if (m.nivel === 'tema') m.tab = I.concepto[k].tramo || 0; else if (m.nivel === 'final') m.tab = I.zona[I.tema[k].zona].i; }
  function mudoPoner(k, como) {
    var m = V.mudo;
    m.puestos[k] = como; m.nuevo = k; if (m.pista === k) m.pista = null;
    m.msg = como === 'rev' ? null : { cls: 'bien', t: '«' + mudoNombre(k) + '» · ' + (como === 'pista' ? 'con pista' : 'de memoria') };
    mudoIrA(k);
    if (como !== 'rev') sfx('estrella', null, 0.05);
    if (m.claves.every(function (c) { return m.puestos[c]; })) mudoTerminar();
  }
  function mudoPorQueNo(x, propias) {
    var m = V.mudo, w = '«' + x.w + '»', esTema = x.ids.some(function (s) { return s.indexOf('t:') === 0; }), esCon = x.ids.some(function (s) { return s.indexOf('c:') === 0; });
    if (m.nivel === 'tema') {
      if (propias.length) return w + ' es un concepto de otro tema: ' + I.tema[I.concepto[propias[0]].tema].title + '.';
      if (esTema) return w + ' es un tema, no un concepto. Acá van los conceptos de este tema.';
      return w + ' está en ' + lo('manual') + ', pero no es uno de los conceptos del mapa.';
    }
    if (propias.length) return w + ' es un tema de otra ' + min1(N.zona) + '.';
    if (esCon) return w + ' es un concepto, no un tema. Acá van los temas' + (m.nivel === 'zona' ? ' ' + del('zona') : '') + '.';
    return w + ' está en ' + lo('manual') + ', pero no es un tema.';
  }
  function mudoElegir(candId) {
    var m = V.mudo, x = I.candM[candId]; if (!m || m.fin || !x) return;
    var pref = m.nivel === 'tema' ? 'c:' : 't:', propias = x.ids.filter(function (s) { return s.indexOf(pref) === 0; }).map(function (s) { return s.slice(2); });
    var k = propias.filter(function (s) { return m.claves.indexOf(s) >= 0; })[0];
    m.txt = '';
    if (k && m.puestos[k]) { m.msg = { cls: 'ya', t: '«' + x.w + '» ya está en el mapa.' }; mudoIrA(k); sfx('tic'); }
    else if (k) mudoPoner(k, m.vistas[k] ? 'pista' : 'solo');
    else { m.fallos++; m.msg = { cls: 'mal', t: mudoPorQueNo(x, propias) }; sfx('mal'); }
    render(); mudoFoco();
  }
  function mudoPedirPista(k) {
    var m = V.mudo; if (!m || m.fin || m.puestos[k] || m.claves.indexOf(k) < 0) return;
    m.pista = m.pista === k ? null : k; m.msg = null;
    if (m.pista) { m.vistas[k] = 1; mudoIrA(k); }
    sfx('pagina'); render();
    var mp = app.querySelector('.mpista'); if (mp && mp.scrollIntoView) mp.scrollIntoView({ block: 'nearest' });
  }
  function mudoMostrar(k) { var m = V.mudo; if (!m || m.fin || m.puestos[k] || m.claves.indexOf(k) < 0) return; mudoPoner(k, 'rev'); sfx('tic'); render(); }
  function mudoRendir() { var m = V.mudo; if (!m || m.fin) return; m.claves.forEach(function (k) { if (!m.puestos[k]) m.puestos[k] = 'rev'; }); m.pista = null; m.msg = null; mudoTerminar(); render(); }
  function mudoTerminar() {
    var m = V.mudo, n = m.claves.length, solo = m.claves.filter(function (k) { return m.puestos[k] === 'solo'; }).length;
    S.mudo = S.mudo || {};
    var key = m.nivel + ':' + m.id, r = S.mudo[key] || { m: 0, v: 0 };
    m.fin = true; m.pista = null; m.solo = solo; m.antes = r.v ? r.m : null;
    S.mudo[key] = { n: n, m: Math.max(r.m || 0, solo), u: solo, v: (r.v || 0) + 1, t: Date.now() };
    guardar();
    sfx(solo === n ? 'aprobado' : 'pagina', null, 0.35);
  }
  function mudoFoco() { var el = app.querySelector('[data-in="mudo"]'); if (el) { try { el.focus({ preventScroll: true }); } catch (e) { el.focus(); } } }
  function mudoSug(txt) {
    var q = norm(txt), sug = q.length >= 2 ? I.candidatosM.map(function (x) { var r = x.n.indexOf(q) === 0 ? 0 : (' ' + x.n).indexOf(' ' + q) >= 0 ? 1 : -1; return [r, x]; }).filter(function (p) { return p[0] >= 0; }).sort(function (a, b) { return a[0] - b[0] || a[1].w.length - b[1].w.length; }).map(function (p) { return p[1]; }).slice(0, 6) : [];
    if (q.length >= 2 && !sug.length) return '<p class="ayuda">No hay nada que empiece así en ' + esc(lo('manual')) + '.</p>';
    return sug.map(function (x) { return '<button class="op" data-act="mudo-sug" data-id="' + esc(x.id) + '">' + esc(x.w) + '</button>'; }).join('');
  }
  function pMudo() {
    var m = V.mudo, tema = m.nivel === 'tema' ? I.tema[m.id] : null, z = m.nivel === 'zona' ? I.zona[m.id] : tema ? I.zona[tema.zona] : null;
    var n = m.claves.length, cuenta = function (c) { return m.claves.filter(function (k) { return m.puestos[k] === c; }); }, hechos = m.claves.filter(function (k) { return m.puestos[k]; }).length;
    var donde = tema ? N.jornada + ' ' + (tema.n + 1) + ' · ' + tema.title : z ? N.zona + ' ' + roman(z.num) + ' · ' + z.title : 'Toda la materia';
    var que = m.nivel === 'tema' ? 'un concepto de este tema' : m.nivel === 'zona' ? 'un tema de esta ' + min1(N.zona) : 'un tema de cualquier ' + min1(N.zona);
    var tabs = mudoTabs(), tabsH = tabs.length ? '<div class="mtabs">' + tabs.map(function (tb) { var f = tb.ks.filter(function (k) { return !m.puestos[k]; }).length; return '<button class="' + (tb.k === m.tab ? 'on' : '') + '" data-act="mudo-tab" data-k="' + tb.k + '">' + esc(tb.w) + (f ? ' <small>faltan ' + f + '</small>' : ' <small>' + icon('check', 'mini') + '</small>') + '</button>'; }).join('') + '</div>' : '';
    var top = '<header id="top"><button class="ib" data-act="volver" aria-label="Volver">' + icon('back') + '</button><div class="tt"><p>Mapa mudo · ' + esc(tema ? N.jornada + ' ' + (tema.n + 1) : z ? N.zona + ' ' + roman(z.num) : 'la materia') + '</p><h1>' + esc(tema ? tema.title : z ? z.title : APP.materia || APP.nombre || 'Toda la materia') + '</h1></div></header>';
    if (!m.fin) {
      var pista = m.pista ? '<div class="mpista"><span class="ck2">Pista del lugar marcado</span><p>' + fmt(mudoPistaTxt(m.pista)) + '</p><button class="btn" data-act="mudo-mostrar" data-k="' + esc(m.pista) + '">No me sale: mostrarlo</button></div>'
        : '<p class="mayuda">¿Te trabaste? Tocá un lugar vacío del mapa y te doy su ' + (m.nivel === 'tema' ? 'definición' : 'idea') + ' como pista.</p>';
      return top + lado({}) + '<main class="scroll mudo-p"><section class="mudo elegir"><p class="mcons"><span>Armá el mapa de memoria.</span><b>' + hechos + ' de ' + n + '</b></p>' + (m.msg ? '<p class="mmsg ' + m.msg.cls + '">' + esc(m.msg.t) + '</p>' : '') + tabsH +
        '<div class="glin"><label>Escribí ' + esc(que) + ' y elegilo de la lista:</label><input type="text" data-in="mudo" value="' + esc(m.txt || '') + '" autocomplete="off" autocapitalize="off" spellcheck="false" enterkeyhint="done" placeholder="Las primeras letras…"><div class="sug">' + mudoSug(m.txt) + '</div></div>' +
        pista + '</section></main>' +
        '<footer class="acciones"><span></span><button class="btn" data-act="mudo-rendir">Terminar y ver los que faltan</button></footer>';
    }
    var solo = cuenta('solo').length, conP = cuenta('pista'), rev = cuenta('rev');
    var sub = solo === n ? 'Armaste todo el mapa de memoria.' : 'De memoria: ' + solo + ' de ' + n + '.' + (conP.length ? ' Con pista: ' + conP.length + '.' : '') + (rev.length ? ' No ' + (rev.length === 1 ? 'salió' : 'salieron') + ': ' + rev.length + '.' : '');
    if (m.antes !== null && solo > m.antes) sub += ' Tu mejor marca era ' + m.antes + '.';
    var lista = function (ks, h) { return ks.length ? '<div class="bloque"><h4>' + h + '</h4><ul class="fallados">' + ks.map(function (k) { var d = m.nivel === 'tema' ? I.concepto[k].d || (glosDe(k) || {}).d || '' : I.tema[k].idea || ''; return '<li><b>' + esc(mudoNombre(k)) + '</b>' + (d ? '<span>' + fmt(d) + '</span>' : '') + '</li>'; }).join('') + '</ul></div>' : ''; };
    var p = siguientePaso(), completo = solo === n;
    var botones = (completo && p ? '<button class="btn pri" data-act="continuar">Seguir: ' + esc(etiquetaPaso(p)) + '</button><button class="btn" data-act="mudo-otra">Armarlo otra vez</button>' : '<button class="btn pri" data-act="mudo-otra">Armarlo otra vez</button>' + (p ? '<button class="btn" data-act="continuar">Seguir: ' + esc(etiquetaPaso(p)) + '</button>' : '')) +
      '<button class="btn" data-act="mudo-salir">' + (V.zona ? 'Volver ' + esc(al('zona')) : 'Volver al inicio') + '</button>';
    return top + lado({}) + '<main class="scroll parte mudo-p"><div class="res ' + (completo ? 'bien' : 'medio') + '"><p>' + esc(sub) + '</p><p class="mdonde">' + esc(donde) + '</p></div>' +
      '<div class="cifras"><div><b>' + solo + '</b><span>de memoria</span></div><div><b>' + conP.length + '</b><span>con pista</span></div><div><b>' + rev.length + '</b><span>no salieron</span></div><div><b>' + m.fallos + '</b><span>de otro lugar</span></div></div>' +
      lista(rev, 'No salieron') + lista(conP, 'Salieron con pista') + '</main><footer class="acciones col">' + botones + '</footer>';
  }

  /* ───────────── formato Estudio: leer con preguntas ─────────────
     Cada página de la lectura termina con una pregunta sobre lo que se acaba de leer (dos, si trae dos conceptos).
     Son de reconocer y no cuentan: si se acierta, el concepto queda fijado en el mapa; si no, se muestra cómo es y
     la pregunta vuelve al final de la lectura. Se escriben en la tarjeta, como { pregunta: {…} }; si un tema no
     trae ninguna, se toman del banco, al final de cada sección, las que se responden con lo recién leído. */
  function reconoce(it) { return !it.reserva && ((it.ty === 'afirmacion' && (it.nivel || 1) < 2) || (it.ty === 'pregunta' && (it.o || []).length > 1)); }
  function raices(txt) { var o = {}; norm(txt).split(' ').forEach(function (w) { if (w.length > 4) o[w.slice(0, 6)] = 1; }); return o; }
  function barajar(o) { return shuffle(o.map(function (_, k) { return k; })); }
  function checkDeItem(it) {
    if (it.ty === 'afirmacion') return { id: 'b:' + it.id, c: it.c, kind: 'vf', segs: it.s, verdad: !esFalsa(it), fix: it.fix || '', x: it.x || '', item: it.id };
    return { id: 'b:' + it.id, c: it.c, kind: 'op', q: it.q, o: it.o, x: it.x || '', item: it.id, orden: barajar(it.o) };
  }
  function checkDePregunta(P, id) {
    if (P.o) return { id: id, c: P.c, kind: 'op', q: P.q || '', o: P.o, x: P.x || '', orden: barajar(P.o) };
    return { id: id, c: P.c, kind: 'vf', segs: ['=' + (P.v || '')], verdad: P.ok !== false, fix: P.fix || '', x: P.x || '' };
  }
  function lecturaArmar(t) {
    var pags = paginasTema(t), checks = pags.map(function () { return []; }), usados = {}, hay = false;
    pags.forEach(function (pg, i) { (Array.isArray(pg.card) ? pg.card : [pg.card]).forEach(function (el, k) { if (el && el.pregunta) { hay = true; checks[i].push(checkDePregunta(el.pregunta, t.id + ':' + i + ':' + k)); } }); });
    if (!hay) {
      var cand = t.items.filter(reconoce), vistos = {}, ult = {};
      pags.forEach(function (pg, i) { ult[pg.s] = i; });
      (t.boletin || []).forEach(function (sec, si) {
        if (ult[si] === undefined) return;
        var R0 = raices(JSON.stringify(sec.cards || []) + ' ' + (sec.title || '')), mejor = null, pm = 0;
        cand.forEach(function (it) {
          if (usados[it.id]) return;
          var ws = Object.keys(raices(resumen(it) + (it.ty === 'pregunta' ? ' ' + clean(it.o.filter(star)[0] || '') : '')));
          if (ws.length < 3) return;
          var pt = ws.filter(function (w) { return R0[w]; }).length / ws.length + (it.c && !vistos[it.c] ? 0.12 : 0) + (sec.c && sec.c === it.c ? 0.3 : 0) + (it.p === sec.p ? 0.05 : 0);
          if (pt > pm) { pm = pt; mejor = it; }
        });
        if (mejor && pm >= 0.62) { usados[mejor.id] = 1; vistos[mejor.c] = 1; checks[ult[si]].push(checkDeItem(mejor)); }
      });
    }
    return { tema: t.id, checks: checks, resp: {}, usados: usados, aqui: null };
  }
  // las páginas de la lectura: las del tema y, al final de cada tramo, una por cada pregunta que se falló al leerlo
  function lecPaginas(t) {
    var Lc = V.lec, pags = paginasTema(t).map(function (pg, i) { return assign({ checks: Lc.checks[i] || [] }, pg); }), out = [], pend = {};
    pags.forEach(function (pg) { pg.checks.forEach(function (ch) { var r = Lc.resp[ch.id]; if (r && !r.ok) (pend[pg.tr] = pend[pg.tr] || []).push(ch); }); });
    pags.forEach(function (pg, i) {
      out.push(pg);
      var fin = i === pags.length - 1;
      if (fin || pags[i + 1].tr !== pg.tr) (pend[pg.tr] || []).forEach(function (ch) { out.push({ repaso: true, ultimo: fin, tr: pg.tr, sec: { title: fin ? 'Antes de terminar' : 'Antes de seguir' }, checks: [assign({}, ch, { id: ch.id + ':r', repaso: true })] }); });
    });
    return out;
  }
  function checkHTML(ch) {
    var r = V.lec.resp[ch.id], h = '<div class="chk' + (r ? (r.ok ? ' bien' : ' mal') : '') + '">', fij = r && r.ok && ch.c && I.concepto[ch.c] ? ' Quedó fijado en el mapa.' : '';
    if (ch.kind === 'vf') {
      var falso = (ch.segs || []).findIndex(star);
      h += '<div class="ck2">' + (ch.repaso ? 'De nuevo' : 'Antes de seguir') + ' · ¿verdadero o falso?</div><p class="q">' + ch.segs.map(function (sg, k) { return r && k === falso ? '<del>' + fmt(clean(sg)) + '</del>' : fmt(clean(sg)); }).join(' ') + '</p>';
      if (!r) h += '<div class="vf"><button class="btn" data-act="chk-vf" data-id="' + esc(ch.id) + '" data-v="1">' + esc(N.aprobar) + tecla(TECLA.aprobar) + '</button><button class="btn" data-act="chk-vf" data-id="' + esc(ch.id) + '" data-v="0">' + esc(N.rechazar) + tecla(TECLA.rechazar) + '</button></div>';
      else h += '<p class="res">' + icon(r.ok ? 'check' : 'x', 'mini') + ' ' + (r.ok ? 'Correcto: ' : 'No: ') + (ch.verdad ? 'es verdadera.' : 'es falsa.') + esc(fij) + '</p>' + (!ch.verdad && ch.fix ? '<p class="fix">' + fmt(ch.fix) + '</p>' : ch.x ? '<p class="x">' + fmt(ch.x) + '</p>' : '');
    } else {
      h += '<div class="ck2">' + (ch.repaso ? 'De nuevo' : 'Antes de seguir') + '</div><p class="q">' + fmt(ch.q) + '</p><div class="opciones">' + ch.orden.map(function (k) {
        var op = ch.o[k], cls = r ? (star(op) ? ' correcta' : k === r.sel ? ' mal' : ' apagada') : '';
        return '<button class="op' + cls + '" data-act="chk-op" data-id="' + esc(ch.id) + '" data-k="' + k + '"' + (r ? ' disabled' : '') + '>' + fmt(clean(op)) + '</button>';
      }).join('') + '</div>' + (r ? '<p class="res">' + icon(r.ok ? 'check' : 'x', 'mini') + ' ' + (r.ok ? 'Correcto.' : 'No era esa.') + esc(fij) + '</p>' + (ch.x ? '<p class="x">' + fmt(ch.x) + '</p>' : '') : '');
    }
    return h + '</div>';
  }
  function pLectura() {
    var t = I.tema[V.tema];
    if (!V.lec || V.lec.tema !== t.id) V.lec = lecturaArmar(t);
    var Lc = V.lec, pags = lecPaginas(t), i = Math.min(V.pag, Math.max(0, pags.length - 1)), pg = pags[i], last = i >= pags.length - 1;
    var leido = S.temas[t.id] && S.temas[t.id].leido, chs = pg ? pg.checks : [], pend = chs.filter(function (ch) { return !Lc.resp[ch.id]; }), cambio = false;
    V.pagMax = Math.max(V.pagMax || 0, i);
    // el tramo donde estás (el mapa se acerca a él) y hasta cuál se llegó: si se deja a medias, se retoma desde ahí
    var nT = t.tramos.length, trI = pg ? pg.tr || 0 : 0, st0 = S.temas[t.id] || (S.temas[t.id] = { intentos: 0 });
    Lc.tr = nT > 1 || pg ? trI : null;
    if (nT > 1 && (st0.tr || 0) < trI) { st0.tr = trI; cambio = true; }
    // el concepto de la página queda leído apenas se muestra, y el mapa marca que estás ahí
    chs.forEach(function (ch) { if (ch.c && I.concepto[ch.c] && !(S.mapa[ch.c] || {}).l) { marcarCon(ch.c, 'l'); cambio = true; } });
    if (cambio) guardar();
    Lc.aqui = (pend[0] || chs[chs.length - 1] || {}).c || null;
    var cuerpo = !pg ? '<p>Este tema no tiene lectura.</p>' : '<div class="sec"><span>' + esc(pg.sec.title || '') + '</span>' + (pg.sec.p ? '<small>pág. ' + esc(pg.sec.p) + '</small>' : '') + '</div>' + (pg.repaso ? '<p class="rep">Esto lo fallaste mientras leías. Probá de nuevo antes de ' + (pg.ultimo ? 'pasar a ' + esc(lo('ventanilla')) : 'seguir') + '.</p>' : tarjeta(pg.card));
    if (pg && nT > 1) cuerpo = '<div class="tramo"><b>Parte ' + (trI + 1) + ' de ' + nT + '</b>' + (t.tramos[trI].title ? '<span>' + esc(t.tramos[trI].title) + '</span>' : '') + '</div>' + cuerpo;
    // las preguntas de la página, de a una: las respondidas quedan a la vista
    var preguntas = chs.filter(function (ch) { return Lc.resp[ch.id]; }).concat(pend.slice(0, 1)).map(checkHTML).join('');
    var libre = !pend.length;
    return '<header id="top"><button class="ib" data-act="volver" aria-label="Volver">' + icon('back') + '</button><div class="tt"><p>' + esc(N.boletin) + ' · ' + esc(N.jornada) + ' ' + (t.n + 1) + '</p><h1>' + esc(t.title) + '</h1></div><button class="ib" data-act="manual" aria-label="' + esc(N.manual) + '">' + icon('book') + '</button></header>' +
      lado({}) + '<main class="scroll boletin"><article class="hoja lectura">' + cuerpo + '</article>' + (preguntas ? '<section class="chks">' + preguntas + '</section>' : '') +
      '<div class="dots">' + pags.map(function (x, k) { return '<i class="' + (k === i ? 'on' : k < i ? 'ya' : '') + (x.repaso ? ' rep' : '') + '"></i>'; }).join('') + '</div></main>' +
      '<footer class="acciones">' + (i > 0 ? '<button class="btn" data-act="bol-ant">Anterior</button>' : (leido ? '<button class="btn" data-act="bol-abrir">' + esc(TX.irTurno) + '</button>' : '<span></span>')) +
      (last ? '<button class="btn pri" data-act="bol-abrir"' + (libre ? '' : ' disabled') + '>' + esc(TX.abrir) + '</button>' : '<button class="btn pri" data-act="bol-sig"' + (libre ? '' : ' disabled') + '>Seguir</button>') + '</footer>';
  }
  // v: 1 o 0 en verdadero o falso; el número de la opción en las demás
  function lecResponder(id, v) {
    var t = I.tema[V.tema], ch = null;
    if (!t || !V.lec || V.lec.resp[id]) return;
    lecPaginas(t).forEach(function (pg) { pg.checks.forEach(function (x) { if (x.id === id) ch = x; }); });
    if (!ch) return;
    var ok = ch.kind === 'vf' ? (v === 1) === ch.verdad : star(ch.o[v] || '');
    V.lec.resp[id] = { ok: ok, sel: v };
    if (ok) { marcarCon(ch.c, 'f'); guardar(); }
    sfx(ok ? 'bien' : 'mal');
    render();
  }

  /* ── inicio ── */
  /* ── Estudio: el mapa es el menú. Abajo va el cartel de lo que se tocó: la materia, una unidad o un tema ── */
  function cartelHTML(k, h, p, nota) { return '<div class="cartel"><p class="ck">' + esc(k) + '</p><h2>' + esc(h) + '</h2>' + (p ? '<p>' + esc(p) + '</p>' : '') + (nota ? '<p class="cn">' + esc(nota) + '</p>' : '') + '</div>'; }
  function pInicioES() {
    var p = siguientePaso(), zs = I.zonas.filter(function (z) { return z.ok; }), hechas = zs.filter(unidadCerrada).length, sigue = p && p.tipo === 'tema', bot = '';
    if (sigue) bot += '<button class="btn pri big" data-act="continuar">Seguir: ' + esc(etiquetaPaso(p)) + '</button>';
    if (finalAbierto()) bot += '<button class="btn' + (sigue ? '' : ' pri big') + '" data-act="final">' + icon('search') + ' Estudiar la materia entera</button>';
    if (mudoAbierto('final', '')) bot += '<button class="btn" data-act="mudo" data-n="final" data-id="">' + icon('map') + ' Armar el mapa de la materia · ' + esc(mudoEtiqueta('final', '')) + '</button>';
    return '<header id="top" class="home"><div class="tt"><h1>' + esc(APP.nombre || 'Estudio') + '</h1><p>' + esc(PUESTO) + '</p></div>' + botonSonido() + '<button class="ib" data-act="ajustes" aria-label="Ajustes">' + icon('sliders') + '</button></header>' +
      lado({}) + '<main class="scroll menu">' + cartelHTML('Materia · ' + hechas + ' de ' + zs.length + ' unidades', APP.materia || APP.nombre || 'Estudio', 'El mapa de arriba es el menú. Tocá una unidad para ver de qué va y abrir sus temas.',
        ABIERTO ? 'Está todo desbloqueado: entrá a lo que quieras repasar.' : 'Se avanza en orden: de a una unidad y de a un tema. Lo que desbloqueás queda para repasar cuando quieras.') +
      '<div class="acc">' + bot + '</div><nav class="pie"><button class="btn" data-act="manual">' + icon('book') + ' ' + esc(N.manual) + '</button><button class="btn" data-act="comojugar">' + icon('q') + ' Cómo se usa</button></nav></main>';
  }
  function pZonaES() {
    var z = I.zona[V.zona], t = V.temaSel && I.tema[V.temaSel] && I.tema[V.temaSel].zona === z.id ? I.tema[V.temaSel] : null;
    var ab = zonaAbierta(z), uni = N.zona + ' ' + roman(z.num), k, h, p = '', nota = '', bot = '';
    var bMudo = function (n, id, txt) { return mudoAbierto(n, id) ? '<button class="btn" data-act="mudo" data-n="' + n + '" data-id="' + esc(id) + '">' + icon('map') + ' ' + txt + ' · ' + esc(mudoEtiqueta(n, id)) + '</button>' : ''; };
    if (!t) {
      var hechos = z.temas.filter(temaAprobado).length, cer = unidadCerrada(z), sg = ab ? z.temas.filter(function (x) { return !temaAprobado(x) && temaAbierto(x); })[0] : null, prox = I.zonas[z.i + 1];
      k = uni + ' · ' + (!ab ? 'bloqueada' : cer ? 'desbloqueada' : hechos + ' de ' + z.temas.length + ' temas');
      h = ab ? z.title : uni; p = ab ? z.idea : '';
      if (!ab) nota = 'Se abre cuando cierres todos los temas de ' + lo('zona') + ' anterior.';
      else if (!cer && !ABIERTO) nota = 'Los temas se abren de a uno, en orden. Entrá al que está resaltado en el mapa.';
      else nota = 'Estudiar ' + lo('zona') + ' entera: ' + CIERRE + ' preguntas de todos sus temas, sin ' + min1(N.manual) + '.';
      if (sg) bot += '<button class="btn pri big" data-act="mapa-tema" data-t="' + esc(sg.id) + '">' + (temaConNombre(sg) ? 'Seguir: ' : 'Entrar al ') + min1(N.jornada) + ' ' + (sg.n + 1) + '</button>';
      if (integradoraAbierta(z)) bot += '<button class="btn' + (sg ? '' : ' pri big') + '" data-act="integradora" data-z="' + esc(z.id) + '">' + icon('search') + ' Estudiar ' + esc(lo('zona')) + ' entera</button>';
      bot += bMudo('zona', z.id, 'Armar el mapa ' + esc(del('zona')));
      if (cer && prox && prox.ok) bot += '<button class="btn" data-act="mapa-zona" data-z="' + esc(prox.id) + '">Ir a ' + esc(lo('zona')) + ' ' + roman(prox.num) + '</button>';
    } else {
      var tab = temaAbierto(t), ok = temaAprobado(t), st = S.temas[t.id] || {}, nom = temaConNombre(t), tn = N.jornada + ' ' + (t.n + 1), sgt = z.temas[t.n + 1];
      k = tn + (nom && t.frase ? ' · ' + t.frase : '') + (ok ? ' · desbloqueado' : tab ? '' : ' · bloqueado');
      h = nom ? t.title : tn; p = nom ? t.idea : '';
      if (!tab) nota = 'Se abre cuando cierres ' + lo('jornada') + ' anterior.';
      else {
        medirRonda('tema', t.id);
        nota = t.conceptos.length + ' conceptos · se lee con preguntas sobre la marcha · cierre: ' + R.slots + ' preguntas, ' + R.max + ' vidas';
        var leer = '<button class="btn' + (ok || st.leido ? '' : ' pri big') + '" data-act="tema" data-t="' + esc(t.id) + '">' + icon('book') + ' ' + (ok || st.leido ? 'Releer el tema' : st.tr > 0 ? 'Seguir leyendo' : 'Empezar a leer') + '</button>';
        var ronda = '<button class="btn' + (ok ? '' : ' pri big') + '" data-act="tema-ronda" data-t="' + esc(t.id) + '">' + (ok ? 'Repetir las preguntas de cierre' : 'Ir a las preguntas de cierre') + '</button>';
        if (ok) bot += (sgt && !temaAprobado(sgt) ? '<button class="btn pri big" data-act="mapa-tema" data-t="' + esc(sgt.id) + '">Seguir: ' + min1(N.jornada) + ' ' + (sgt.n + 1) + '</button>' : !sgt ? '<button class="btn pri big" data-act="mapa-zona" data-z="' + esc(z.id) + '">Ver ' + esc(lo('zona')) + '</button>' : '') + leer + ronda + bMudo('tema', t.id, 'Armar el mapa de memoria');
        else bot += st.leido ? ronda + leer : leer;
      }
    }
    return '<header id="top"><button class="ib" data-act="volver" aria-label="Volver">' + icon('back') + '</button><div class="tt"><p>' + esc(t ? uni : APP.nombre || '') + '</p><h1>' + esc(t ? N.jornada + ' ' + (t.n + 1) : uni) + '</h1></div><button class="ib" data-act="manual" aria-label="' + esc(N.manual) + '">' + icon('book') + '</button></header>' +
      lado({}) + '<main class="scroll menu zc-' + z.color + '">' + cartelHTML(k, h, p, nota) + '<div class="acc">' + bot + '</div></main>';
  }
  function pInicio() {
    if (ES) return pInicioES();
    var p = siguientePaso();
    var zonas = I.zonas.map(function (z) {
      var ab = zonaAbierta(z), pe = permiso(z), hechas = z.temas.filter(temaAprobado).length;
      var st = !z.ok ? 'Próximamente' : pe ? icon('check', 'mini') + ' ' + N.permiso + ' otorgad' + ao('permiso') : ab ? hechas + ' de ' + z.temas.length + ' ' + plural('jornada') + (integradoraAbierta(z) ? ' · falta ' + lo('integradora') : '') : icon('lock', 'mini') + ' Necesitás ' + lo('permiso') + ' anterior';
      return '<button class="zcard zc-' + z.color + (ab ? '' : ' cerrada') + (pe ? ' hecha' : '') + '" data-act="zona" data-z="' + z.id + '"' + (z.ok ? '' : ' disabled') + '>' +
        '<span class="zn">' + esc(N.zona) + ' ' + roman(z.num) + '</span><b>' + esc(z.title) + '</b>' + (z.idea ? '<span class="zi">' + esc(z.idea) + '</span>' : '') + '<span class="zs">' + st + '</span></button>';
    }).join('');
    var fin = finalAbierto() ? '<button class="zcard final" data-act="final"><span class="zn">' + esc(N.repasoFinal) + '</span><b>' + esc((ES ? 'Preguntas' : may1(ROL.pasan.nombre)) + ' de ' + todos('zona')) + '</b><span class="zi">Lo que más fallaste viene primero.</span></button>' : '';
    if (mudoAbierto('final', '')) fin += '<button class="zcard final" data-act="mudo" data-n="final" data-id=""><span class="zn">Mapa mudo de la materia</span><b>Los temas de ' + esc(todos('zona')) + '</b><span class="zi">' + esc(may1(mudoEtiqueta('final', ''))) + '.</span></button>';
    return '<header id="top" class="home"><div class="tt"><h1>' + esc(APP.nombre || 'Aduana') + '</h1><p>' + esc(PUESTO) + '</p></div>' + botonSonido() + '<button class="ib" data-act="ajustes" aria-label="Ajustes">' + icon('sliders') + '</button></header>' +
      lado({ cartel: PUESTO }) + '<main class="scroll">' + escena({ cls: 'small', cartel: PUESTO, fila: true }) +
      '<div class="seguir"><button class="btn pri big" data-act="continuar">' + (p ? 'Seguir: ' + esc(etiquetaPaso(p)) : 'Elegí una zona') + '</button></div>' +
      '<div class="zonas">' + zonas + fin + '</div>' +
      '<nav class="pie"><button class="btn" data-act="manual">' + icon('book') + ' ' + esc(N.manual) + '</button><button class="btn" data-act="comojugar">' + icon('q') + (ES ? ' Cómo se usa' : ' Cómo se juega') + '</button></nav></main>';
  }

  /* ── zona ── */
  function pZona() {
    if (ES) return pZonaES();
    var z = I.zona[V.zona];
    var js = z.temas.map(function (t) {
      var ab = temaAbierto(t), ok = temaAprobado(t), st = S.temas[t.id] || {};
      var mas = !ES ? '' : ok ? ' · tocá para repasar' : ab && t.tramos.length > 1 ? ' · ' + t.tramos.length + ' tramos' + (st.tr && !st.leido ? ' (vas por el ' + (st.tr + 1) + ')' : '') : '';
      return '<button class="jcard' + (ok ? ' hecha' : ab ? '' : ' cerrada') + '" data-act="tema" data-t="' + t.id + '"' + (ab || ok ? '' : ' disabled') + '>' +
        '<span class="jn">' + esc(N.jornada) + ' ' + (t.n + 1) + '</span><b>' + esc(t.title) + '</b>' + (t.idea ? '<span class="ji">' + esc(t.idea) + '</span>' : '') +
        '<span class="js">' + (ok ? icon('check', 'mini') + ' ' + may1(VB.part) + ao('jornada') + (st.intentos > 1 ? ' · ' + st.intentos + ' intentos' : '') : ab ? (st.intentos ? VB.sin + ' · ' + st.intentos + (st.intentos > 1 ? ' intentos' : ' intento') : 'Disponible') : icon('lock', 'mini') + ' ' + VB.imp + ' ' + (G.jornada === 'm' ? 'el anterior' : 'la anterior')) + mas + '</span></button>' +
        (mudoAbierto('tema', t.id) ? '<button class="jmudo" data-act="mudo" data-n="tema" data-id="' + t.id + '">' + icon('map', 'mini') + ' <b>Mapa mudo</b> · ' + esc(mudoEtiqueta('tema', t.id)) + '</button>' : '');
    }).join('');
    var ia = integradoraAbierta(z), pe = permiso(z), zs = S.zonas[z.id] || {};
    var integ = '<button class="jcard integ' + (pe ? ' hecha' : ia ? '' : ' cerrada') + '" data-act="integradora" data-z="' + z.id + '"' + (ia ? '' : ' disabled') + '>' +
      '<span class="jn">' + esc(N.integradora) + '</span><b>' + esc('Todos los temas ' + del('zona') + ', sin ' + min1(N.manual)) + '</b>' +
      '<span class="js">' + (pe ? icon('check', 'mini') + ' ' + esc(N.permiso) + (MZ ? ' ganad' : ' otorgad') + ao('permiso') : ia ? (zs.intentos ? VB.sin + ' · ' + zs.intentos + (zs.intentos > 1 ? ' intentos' : ' intento') : 'Disponible: da ' + lo('permiso')) : icon('lock', 'mini') + ' ' + VB.imp + ' ' + todos('jornada')) + '</span></button>';
    var rep = ia ? '<button class="btn" data-act="repaso-zona" data-z="' + z.id + '">' + icon('search') + ' Repasar ' + esc(lo('zona')) + ' complet' + ao('zona') + '</button>' : '';
    if (mudoAbierto('zona', z.id)) rep += '<button class="btn" data-act="mudo" data-n="zona" data-id="' + z.id + '">' + icon('map') + ' Mapa mudo ' + esc(del('zona')) + ' · ' + esc(mudoEtiqueta('zona', z.id)) + '</button>';
    // en la mazmorra, el plano del piso arriba de las incursiones: el mapa conceptual de la unidad, lo recorrido a la vista
    var plano = MZ ? '<button class="plano-card" data-act="plano" data-z="' + z.id + '">' + planoSVG(z, null) + '<span>' + icon('map', 'mini') + ' Plano ' + esc(del('zona')) + ' · tocalo para verlo grande</span></button>' : '';
    return '<header id="top"><button class="ib" data-act="volver" aria-label="Volver">' + icon('back') + '</button><div class="tt"><p>' + esc(N.zona) + ' ' + roman(z.num) + '</p><h1>' + esc(z.title) + '</h1></div></header>' +
      lado({ cartel: N.zona + ' ' + roman(z.num) }) + costado() + '<main class="scroll zona zc-' + z.color + '">' + (z.idea ? '<p class="idea">' + esc(z.idea) + '</p>' : '') + plano + '<div class="jornadas">' + js + integ + '</div>' + (rep ? '<div class="pie">' + rep + '</div>' : '') + '</main>';
  }

  /* ── el plano del piso (mazmorra): el mapa conceptual de la unidad, dibujado como una mazmorra ──
     Cada tema es un ala (una columna) y cada concepto, una sala; los pasillos siguen el orden del apunte en zigzag,
     de un ala a la siguiente, y al final está la cámara del guardián (la integradora). Las relaciones que el contenido
     declare (zona.relaciones) son pasillos de más. Se ve lo recorrido: las alas sin visitar quedan en sombra. */
  // un ala se ve si ya la recorriste o si está abierta (se ven sus salas, sin nombre hasta que encontrás la criatura)
  function temaVisitado(t) { var st = S.temas[t.id]; return !!(st && (st.leido || st.intentos || st.ok)) || !!(J && J.tema === t.id) || temaAbierto(t); }
  function estadoSala(cid) { var s = S.salas[cid]; return !s ? 'nueva' : s.d ? 'vencida' : 'vista'; }
  function planoSVG(z, aqui, grande) {
    if (!z || !z.temas.length) return '';
    var filas = Math.max.apply(null, z.temas.map(function (t) { return Math.max(1, t.conceptos.length); }));
    var CW = 22, CH = 20, PX = 14, PY = 9, R2 = grande ? 6 : 6.5;
    var pos = {}, salas = '', pas = '', ult = null;
    var linea = function (pts, vis) { return '<polyline class="pas' + (vis ? '' : ' oculta') + '" points="' + pts.map(function (p) { return p[0] + ',' + p[1]; }).join(' ') + '"/>'; };
    z.temas.forEach(function (t, ci) {
      var vis = temaVisitado(t);
      t.conceptos.forEach(function (c, j) {
        var fila = ci % 2 ? filas - 1 - j : j, x = PX + ci * CW + CW / 2, y = PY + fila * CH + CH / 2;
        pos[c.id] = [x, y];
        if (ult) pas += linea(ult[0][0] === x || ult[0][1] === y ? [ult[0], [x, y]] : [ult[0], [x, ult[0][1]], [x, y]], ult[1] && vis);
        ult = [[x, y], vis];
        var st = vis ? estadoSala(c.id) : 'oculta', nom = vis && st !== 'nueva' ? (I.concepto[c.id] || {}).name || '' : '';
        salas += '<rect class="sala ' + st + (c.id === aqui ? ' aqui' : '') + '" x="' + (x - R2) + '" y="' + (y - R2) + '" width="' + (R2 * 2) + '" height="' + (R2 * 2) + '"><title>' + esc(nom || '¿?') + '</title></rect>';
      });
    });
    (z.relaciones || []).forEach(function (r) { var a = pos[r[0]], b = pos[r[1]]; if (a && b && estadoSala(r[0]) !== 'nueva' && estadoSala(r[1]) !== 'nueva') pas += '<line class="rel" x1="' + a[0] + '" y1="' + a[1] + '" x2="' + b[0] + '" y2="' + b[1] + '"><title>' + esc(r[2] || '') + '</title></line>'; });
    // la entrada y la cámara del guardián
    var x0 = PX - 9, y0 = PY + CH / 2, gx = PX + z.temas.length * CW + CW / 2, gy = ult ? ult[0][1] : y0, zs = S.zonas[z.id] || {};
    var gst = permiso(z) ? 'vencida' : zs.intentos ? 'vista' : integradoraAbierta(z) ? 'nueva' : 'oculta';
    if (ult) pas += linea([ult[0], [gx, gy]], gst !== 'oculta');
    var ent = '<path class="entrada" d="M' + (x0 - 3) + ' ' + (y0 - 4) + 'L' + (x0 + 3) + ' ' + y0 + 'L' + (x0 - 3) + ' ' + (y0 + 4) + 'Z"/>' + (pos[(z.temas[0].conceptos[0] || {}).id] ? linea([[x0 + 3, y0], pos[z.temas[0].conceptos[0].id]], true) : '');
    var guard = '<rect class="sala guardian ' + gst + (aqui === 'guardian' ? ' aqui' : '') + '" x="' + (gx - 8.5) + '" y="' + (gy - 8.5) + '" width="17" height="17"><title>' + esc(N.integradora) + '</title></rect>' +
      '<path class="llave' + (gst === 'vencida' ? ' on' : '') + '" d="M' + (gx - 3.5) + ' ' + (gy - 2) + 'a2.2 2.2 0 1 0 0.01 0M' + (gx - 1.3) + ' ' + (gy - 2) + 'h5.6M' + (gx + 2.6) + ' ' + (gy - 2) + 'v2.6"/>';
    var W = PX * 2 + (z.temas.length + 1) * CW, H = PY * 2 + filas * CH;
    return '<svg class="plano' + (grande ? ' grande' : '') + '" viewBox="0 0 ' + W + ' ' + H + '" role="img" aria-label="Plano ' + esc(del('zona')) + ' ' + roman(z.num) + '">' + pas + ent + salas + guard + '</svg>';
  }
  // el plano grande con su leyenda y las salas de cada ala: en la capa (celular) y en el costado (compu)
  function planoDetalle(z, aqui) {
    var lista = z.temas.map(function (t) {
      if (!temaVisitado(t)) return '<li class="ala oculta"><b>' + esc(N.jornada) + ' ' + (t.n + 1) + '</b> · sin explorar</li>';
      return '<li class="ala"><b>' + esc(N.jornada) + ' ' + (t.n + 1) + ' · ' + esc(t.title) + '</b><ul>' + t.conceptos.map(function (c) {
        var st = estadoSala(c.id);
        return '<li class="' + st + (c.id === aqui ? ' aqui' : '') + '"><i></i>' + (st === 'nueva' ? 'Sala sin explorar' : esc(c.name)) + (st === 'vencida' ? ' <small>vencida</small>' : st === 'vista' ? ' <small>se escapó</small>' : '') + '</li>';
      }).join('') + '</ul></li>';
    }).join('');
    return '<div class="plano-grande">' + planoSVG(z, aqui, true) + '</div><p class="leyenda"><span class="l vencida"><i></i>vencida</span><span class="l vista"><i></i>se escapó</span><span class="l nueva"><i></i>sin explorar</span></p>' +
      '<p class="ayuda">Cada ala es un tema y cada sala, un concepto, en el orden del apunte. Al final, ' + esc(lo('integradora')) + '.</p><ul class="alas">' + lista + '</ul>';
  }
  function abrirPlano(zid) {
    var z = I.zona[zid] || I.zona[V.zona] || zonaTurno() || I.zonas[0];
    var aqui = J && J.e && V.pantalla === 'turno' ? J.e.c : null;
    capa('<div class="hojam" role="dialog" aria-label="Plano"><div class="mhd"><b>' + icon('map') + ' Plano ' + esc(del('zona')) + ' ' + roman(z.num) + '</b><button class="ib" data-act="capa-cerrar" aria-label="Cerrar">' + icon('x') + '</button></div><div class="mbody scroll">' +
      planoDetalle(z, aqui) + '</div></div>', 'velo-hoja');
  }

  /* ── prólogo y cómo se juega ── */
  function paginasPrologo() {
    if (ES) return [
      { h: APP.materia || APP.nombre || 'Estudio', t: 'El mapa de arriba es el menú y está siempre a la vista. Baja de arriba hacia abajo: cada ' + min1(N.zona) + ', con su color; debajo, sus temas; y debajo del tema que abrís, sus conceptos. Lo que toque (leer o responder) aparece abajo.' },
      { h: 'Cómo se avanza', t: 'Tocá una ' + min1(N.zona) + ': te cuenta de qué va y se abren sus temas, bloqueados y sin nombre. Entrá al primero: aparece su nombre y lo general. Se avanza en orden, de a una ' + min1(N.zona) + ' y de a un tema.' },
      { h: 'Leer y responder', t: 'Cada tema se lee de a una página. Al pie de cada página hay una pregunta sobre lo que acabás de leer: si acertás, el concepto queda fijado en el mapa; lo que falles vuelve un poco más adelante. Estas preguntas no cuentan.' },
      { h: 'El cierre del tema', t: 'Al terminar de leer vienen las preguntas de cierre: ' + R.ronda + ', solo de ese tema, y por lo menos la mitad se responden escribiendo. Tenés ' + R.errores + ' vidas: si las perdés, se repite. Si aprobás, el tema queda desbloqueado y se abre el siguiente. ' + may1(lo('manual')) + ' se puede abrir una sola vez por ronda.' },
      { h: 'Lo desbloqueado', t: 'Un tema desbloqueado queda para releer y repasar cuando quieras. Con todos los temas de una ' + min1(N.zona) + ' queda desbloqueada ' + lo('zona') + ': se abre la siguiente y podés estudiarla entera (' + CIERRE + ' preguntas de todos sus temas, sin ' + min1(N.manual) + '). Con todas, la materia entera.' },
      { h: 'El mapa de memoria', t: 'Con un tema desbloqueado podés armar su mapa de memoria: aparece vacío, escribís los conceptos que recordás y cada uno cae en su lugar. Si te trabás, tocá un lugar vacío y te da su definición como pista. Tocando un concepto ya leído se abre su ficha.' }
    ];
    if (MZ) {
      var loreM = (L.prologo || ['Bajaste a ' + min1(PUESTO) + '. Cada criatura que te cruza es un concepto de ' + (APP.materia || 'la materia') + ': lo que se sabe, lo que se confunde y lo que alguien quiere colar.']).map(function (t) { return { t: t }; });
      return loreM.concat([
        { h: 'Cada ' + min1(N.jornada) + ', un tema', t: 'Empieza con ' + lo('boletin') + ', la parte del apunte que rige esa ala. Lee' + pron('boletin') + ' con calma: la antorcha todavía no se consume. ' + may1(lo('manual')) + ' guarda todo lo que ya leíste.' },
        { h: 'Las criaturas', t: 'Cada criatura es un concepto y aguanta dos o tres golpes. Te desafía: si acertás, le pegás; si te equivocás, te pega. Cuando afirma algo, si todo es correcto elegís ' + N.aprobar.toUpperCase() + '; si algo está mal, tocás esa parte y elegís ' + N.rechazar.toUpperCase() + '. Si no la vencés, se escapa y vuelve más adelante.' },
        { h: 'La antorcha y ' + lo('confianza'), t: 'La antorcha dura ' + R.slots + ' tramos: cada respuesta consume uno, y consultar ' + lo('manual') + ' también. Cada golpe que das sube tu ' + min1(N.confianza) + ' y cada zarpazo ' + pron('confianza') + ' baja el doble. Si cuando se apaga la antorcha está arriba de la línea, superás ' + lo('jornada') + '; si se vacía, huís y ' + pron('jornada') + ' repetís.' },
        { h: 'El plano', t: (conCostado() ? 'Al costado está el plano ' + del('zona') : 'Arriba, a la derecha de la escena, está el plano ' + del('zona')) + ': cada ala es un tema y cada sala, un concepto, en el orden del apunte. Se revela a medida que recorrés y marca las criaturas que venciste.' + (conCostado() ? '' : ' Tocalo para verlo grande.') },
        { h: 'Cómo se avanza', t: 'Cada ' + min1(N.zona) + ' es una unidad. Con ' + todos('jornada') + ' superad' + ao('jornada') + 's te toca ' + lo('integradora') + ', sin ' + min1(N.manual) + ': si l' + ao('integradora') + ' superás, te ganás ' + lo('permiso') + ' para ' + sig('zona') + '. Al final se abre ' + lo('repasoFinal') + '.' }
      ]);
    }
    var lore = (L.prologo || ['Te asignaron ' + PUESTO + '. Por tu ' + N.ventanilla + ' pasa todo lo que dice el reglamento de ' + (APP.materia || 'la materia') + ': lo que se sabe, lo que se confunde y lo que alguien quiere colar.']).map(function (t) { return { t: t }; });
    var reglas = [
      { h: 'Cada ' + min1(N.jornada) + ', un tema', t: 'Empieza con ' + lo('boletin') + ', la parte del reglamento que rige ese día. Lee' + pron('boletin') + ' con calma: el reloj todavía no corre. ' + may1(lo('manual')) + ' guarda todo lo que ya leíste.' },
      { h: may1(lo('ventanilla')), t: 'Después abrís. Llegan ' + min1(ROL.pasan.nombre) + ' que quieren pasar y te muestran lo que declaran: si coincide con el reglamento, sellás ' + N.aprobar.toUpperCase() + '; si algo está mal, tocás esa parte y sellás ' + N.rechazar.toUpperCase() + '. También llegan ' + min1(ROL.consultan.nombre) + ' que vienen a preguntarte, y les respondés.' },
      { h: 'El reloj y ' + lo('confianza'), t: 'El turno va de ' + hora(0) + ' a ' + hora(R.slots) + ' y cada atención lleva media hora. Consultar ' + lo('manual') + ' también. Cada acierto sube tu ' + min1(N.confianza) + ' y cada error ' + pron('confianza') + ' baja el doble: si a la hora de cerrar está arriba de la línea, aprobás; si se vacía, te degradan y repetís.' },
      { h: 'Cómo se avanza', t: 'Cada ' + min1(N.zona) + ' es una unidad. Con ' + todos('jornada') + ' aprobad' + ao('jornada') + 's te toca ' + lo('integradora') + ', sin ' + min1(N.manual) + ': si l' + ao('integradora') + ' aprobás, te dan ' + lo('permiso') + ' para ' + sig('zona') + '. Al final se abre ' + lo('repasoFinal') + '.' }
    ];
    return lore.concat(reglas);
  }
  function pPrologo() {
    var pags = paginasPrologo(), i = Math.min(V.prologo, pags.length - 1), pg = pags[i], last = i === pags.length - 1;
    return lado({ cartel: PUESTO }) + '<main class="prologo">' + escena({ cls: 'small', cartel: PUESTO }) +
      '<article class="hoja lore">' + (pg.h ? '<h3>' + esc(pg.h) + '</h3>' : '<h3>' + esc(PUESTO) + '</h3>') + '<p>' + fmt(pg.t) + '</p>' +
      '<div class="dots">' + pags.map(function (_, k) { return '<i' + (k === i ? ' class="on"' : '') + '></i>'; }).join('') + '</div></article>' +
      '<div class="acciones">' + (i > 0 ? '<button class="btn" data-act="pro-ant">Anterior</button>' : '<button class="btn" data-act="pro-saltar">Saltar</button>') +
      '<button class="btn pri" data-act="' + (last ? 'pro-fin' : 'pro-sig') + '">' + (last ? 'Empezar' : 'Seguir') + '</button></div></main>';
  }

  /* ── boletín ── */
  function paginasTema(t) { var out = []; (t.boletin || []).forEach(function (sec, si) { (sec.cards || []).forEach(function (c, ci) { out.push({ sec: sec, s: si, c: ci, card: c, tr: sec._tr || 0 }); }); }); return out; }
  function pBoletin() {
    if (ES) return pLectura();
    var t = I.tema[V.tema], pags = paginasTema(t), i = Math.min(V.pag, Math.max(0, pags.length - 1)), pg = pags[i], last = i >= pags.length - 1;
    var leido = S.temas[t.id] && S.temas[t.id].leido;
    V.pagMax = Math.max(V.pagMax || 0, i);
    var cuerpo = pg ? '<div class="sec"><span>' + esc(pg.sec.title || '') + '</span>' + (pg.sec.p ? '<small>pág. ' + esc(pg.sec.p) + '</small>' : '') + '</div>' + tarjeta(pg.card) : '<p>Este tema no tiene boletín.</p>';
    return '<header id="top"><button class="ib" data-act="volver" aria-label="Volver">' + icon('back') + '</button><div class="tt"><p>' + esc(N.boletin) + ' · ' + esc(N.jornada) + ' ' + (t.n + 1) + '</p><h1>' + esc(t.title) + '</h1></div><button class="ib" data-act="manual" aria-label="' + esc(N.manual) + '">' + icon('book') + '</button></header>' +
      lado({}) + costado() + '<main class="scroll boletin"><article class="hoja lectura">' + cuerpo + '</article>' +
      '<div class="dots">' + pags.map(function (_, k) { return '<i' + (k === i ? ' class="on"' : k < i ? ' class="ya"' : '') + '></i>'; }).join('') + '</div></main>' +
      '<footer class="acciones">' + (i > 0 ? '<button class="btn" data-act="bol-ant">Anterior</button>' : (leido ? '<button class="btn" data-act="bol-abrir">' + esc(TX.irTurno) + '</button>' : '<span></span>')) +
      (last ? '<button class="btn pri" data-act="bol-abrir">' + esc(TX.abrir) + '</button>' : '<button class="btn pri" data-act="bol-sig">Seguir</button>') + '</footer>';
  }

  /* ───────────── la jornada ───────────── */
  var J = null;
  function nuevaJornada(modo, opts) {
    medirRonda(modo, opts && opts.tema);
    J = assign({ modo: modo, slot: 0, barra: R.arranque, cola: [], i: 0, hechos: [], manual: 0, fin: null, cur: null, recientes: [], usados: {},
      salieron: {}, antes: {}, e: null, vencidas: [], escapadas: [] }, opts || {});
    armarCola();
  }
  function itemsDe(lista, tipos) { return lista.filter(function (it) { return tipos.indexOf(it.ty) >= 0; }); }
  function peso(it) { var s = S.items[it.id] || {}; return (S.vig[it.id] ? 4 : 0) + (s.mal || 0) * 2 - (s.ok || 0) + Math.random() * 1.5; }
  function armarCola() {
    var tipos, pool, antes = [];
    if (J.modo === 'tema') {
      tipos = tiposDesbloqueados();
      var t = I.tema[J.tema];
      pool = shuffle(itemsDe(t.items, tipos));
      // en Estudio, lo que ya se preguntó al leer no vuelve en la misma ronda (si alcanza con el resto)
      if (ES && V.lec && V.lec.tema === t.id) { var sinUsar = pool.filter(function (it) { return !V.lec.usados[it.id]; }); if (sinUsar.length >= R.slots) pool = sinUsar; }
      var vig = Object.keys(S.vig).map(function (id) { return I.item[id]; }).filter(function (it) { return it && it._tema !== t.id && tipos.indexOf(it.ty) >= 0 && zonaAbierta(I.zona[it._zona]); });
      antes = shuffle(vig).slice(0, R.deAntes);
      if (antes.length < R.deAntes) {
        var previos = [];
        I.zona[t.zona].temas.forEach(function (o) { if (o.n < t.n) previos = previos.concat(itemsDe(o.items, tiposPresentados())); });
        antes = antes.concat(shuffle(previos).slice(0, R.deAntes - antes.length));
      }
      if (!pool.length) pool = shuffle(t.items.slice());
      J.nuevos = tipos.filter(function (ty) { return !S.tipos[ty] && TIPOS.indexOf(ty) >= 2 && pool.some(function (it) { return it.ty === ty; }); });
    } else if (J.modo === 'integradora') {
      tipos = tiposPresentados();
      var z = I.zona[J.zona], res = [], resto = [];
      z.temas.forEach(function (o) { res = res.concat(itemsDe(o.reservados, tipos)); resto = resto.concat(itemsDe(o.items, tipos)); });
      pool = rampa(shuffle(res).concat(shuffle(resto)), R.slots, cuotasES(R.slots));
    } else if (J.modo === 'zona') {
      tipos = tiposPresentados();
      var zz = I.zona[J.zona], todos = [];
      zz.temas.forEach(function (o) { todos = todos.concat(itemsDe(o.items, tipos)); });
      pool = rampa(todos.sort(function (a, b) { return peso(b) - peso(a); }), R.slots, cuotasES(R.slots));
    } else {
      tipos = tiposPresentados();
      pool = rampa(Object.keys(I.item).map(function (k) { return I.item[k]; }).filter(function (it) { return tipos.indexOf(it.ty) >= 0; }).sort(function (a, b) { return peso(b) - peso(a); }), R.slots, cuotasES(R.slots));
    }
    if (J.modo === 'tema') {
      // en Estudio, reconocer ya se hizo leyendo: el primer tercio es lo de antes y poco más; después, aplicar y escribir
      // y al menos la mitad de la ronda se responde escribiendo (son las que más sirven para estudiar)
      var nn = R.slots - antes.length, c0 = Math.max(1, 4 - antes.length), esc2 = Math.min(nn - c0, Math.ceil(R.slots / 2));
      pool = ES ? rampa(pool, nn, [c0, nn - c0 - esc2, esc2]) : rampa(pool, nn);
    }
    J.pool = pool.map(function (it) { return it.id; });
    var cola = [], guias = {};
    // la primera jornada viene guiada: una declaración verdadera, una consulta y una falsa
    if (J.modo === 'tema' && !S.guias.inicio) {
      var v = pool.filter(function (it) { return it.ty === 'afirmacion' && !esFalsa(it); })[0];
      var q = pool.filter(function (it) { return it.ty === 'pregunta'; })[0];
      var f = pool.filter(function (it) { return it.ty === 'afirmacion' && esFalsa(it); })[0];
      [v, q, f].forEach(function (it, k) { if (it) { cola.push(it.id); guias[it.id] = ['verdadera', 'pregunta', 'falsa'][k]; } });
      J.tutorial = true;
    }
    // cada tipo nuevo: su primer viajero viene guiado
    (J.nuevos || []).forEach(function (ty) { var it = pool.filter(function (x) { return x.ty === ty && cola.indexOf(x.id) < 0; })[0]; if (it) { cola.push(it.id); guias[it.id] = ty; } });
    var resto2 = pool.filter(function (it) { return cola.indexOf(it.id) < 0; }).map(function (it) { return it.id; });
    // los de antes, repartidos entre los del día
    antes.forEach(function (it, k) { if (resto2.indexOf(it.id) < 0 && cola.indexOf(it.id) < 0) { var pos = Math.min(resto2.length, ES ? k : Math.round(R.slots / 3) + k * 2); resto2.splice(pos, 0, it.id); J.antes[it.id] = 1; } });
    J.cola = cola.concat(resto2);
    J.guias = guias;
  }
  /* la dificultad sube dentro de la jornada, no entre zonas: primero reconocer (afirmaciones y preguntas con
     opciones), después aplicar y cotejar (formularios, casos, dos papeles y errores sutiles) y al final escribir
     (preguntas y huecos con k, que se responden escribiendo del glosario). De la lista, en su orden de prioridad,
     toma n repartidos en tres tramos (lo que falte en uno lo completan los otros) y deja el resto atrás. */
  function escribe(it) { return it.ty === 'pregunta' ? !!it.k : it.ty === 'formulario' ? (it.k || []).some(Boolean) : false; }
  function dificultad(it) {
    if (escribe(it)) return 3 + ((it.nivel || 1) > 1 ? 0.5 : 0);
    return ({ afirmacion: 1, pregunta: 1, caso: 2, papeles: 2, formulario: 2 }[it.ty] || 1.5) + ((it.nivel || 1) > 1 ? 1 : 0);
  }
  // toma k de la lista alternando los tipos (uno de cada tipo antes de repetir), para que haya variedad en cada tramo
  function tomar(lista, k) {
    var porTipo = {}, orden = [], out = [];
    lista.forEach(function (it) { var t = it.ty + (escribe(it) ? '+' : ''); if (!porTipo[t]) { porTipo[t] = []; orden.push(t); } porTipo[t].push(it); });
    while (out.length < k && orden.some(function (t) { return porTipo[t].length; })) orden.forEach(function (t) { if (out.length < k && porTipo[t].length) out.push(porTipo[t].shift()); });
    return out;
  }
  // en Estudio, la mitad de cada ronda (o más) se responde escribiendo; en los juegos, un tercio (sin cuotas)
  function cuotasES(n) { if (!ES) return null; var e = Math.ceil(n / 2), r = Math.max(1, Math.round(n * 0.15)); return [r, n - e - r, e]; }
  function rampa(lista, n, cuotas) {
    var tramos = [[], [], []];
    lista.forEach(function (it) { var d = dificultad(it); tramos[d < 1.5 ? 0 : d < 2.5 ? 1 : 2].push(it); });
    var c = Math.round(n / 3), cuota = cuotas || [n - 2 * c, c, c], elegidos = [];
    for (var b = 0; b < 3; b++) elegidos[b] = tomar(tramos[b], cuota[b]);
    var quedan = function (b) { return tramos[b].filter(function (it) { return elegidos[b].indexOf(it) < 0; }); };
    var falta = n - elegidos[0].length - elegidos[1].length - elegidos[2].length;
    [1, 2, 0].forEach(function (b) { if (falta > 0) { var mas = tomar(quedan(b), falta); elegidos[b] = elegidos[b].concat(mas); falta -= mas.length; } });
    return elegidos[0].concat(elegidos[1], elegidos[2], shuffle(quedan(0).concat(quedan(1), quedan(2))));
  }
  function esFalsa(it) {
    if (it.ty === 'afirmacion') return (it.s || []).some(star);
    if (it.ty === 'papeles') return [it.a, it.b].some(function (d) { return d && (d.campos || []).some(function (c) { return star(c[1]); }); });
    return false;
  }
  function proximoId() {
    if (J.i < J.cola.length) return J.cola[J.i];
    // la fila no se termina: vuelve lo que fallaste hoy y después el resto, sin repetir los últimos
    var fall = J.hechos.filter(function (h) { return !h.ok; }).map(function (h) { return h.id; }).filter(function (id) { return J.recientes.indexOf(id) < 0; });
    var cand = fall.length ? fall : J.pool.filter(function (id) { return J.recientes.indexOf(id) < 0; });
    if (!cand.length) cand = J.pool.slice();
    if (!cand.length) cand = J.cola.slice(-1);
    var id = pick(cand);
    J.cola.push(id);
    return id;
  }
  function presentar() {
    var id = proximoId(), it = I.item[id];
    J.recientes.push(id); if (J.recientes.length > 4) J.recientes.shift();
    J.salieron[id] = 1;
    var rol = it.ty === 'pregunta' ? 'consultan' : it.ty === 'caso' ? 'casos' : 'pasan';
    var guia = J.guias[id] || null;
    var nueva = MZ ? encuentro(id, it, guia) : true;
    var c = { id: id, it: it, rol: rol, guia: guia, fase: 'atiende', viajero: ES ? null : MZ ? J.e.img : viajero(rol), dice: ES ? null : nueva ? pick(ROL[rol].saludo) : null };
    if (it.ty === 'pregunta') {
      c.modoG = usaGlosario(it, it.k);
      c.orden = shuffle(it.o.map(function (_, k) { return k; }));
      c.sel = null; c.txt = '';
    } else if (it.ty === 'formulario') {
      c.huecos = (it.b || []).map(function (b, k) { var kk = (it.k || [])[k]; return { orden: shuffle(b.map(function (_, j) { return j; })), sel: null, g: usaGlosario(it, kk) ? kk : null, txt: '' }; });
      c.activo = 0;
    } else if (it.ty === 'caso') {
      c.orden = shuffle((it.puertas || []).slice()); c.sel = null;
    } else { c.marca = null; }
    J.cur = c;
    if (guia && TIPOS.indexOf(guia) >= 2) { S.tipos[guia] = Date.now(); guardar(); }
    if (nueva) sfx('timbre', null, J.abrio ? 0.1 : 2.0);
    sfx('papel', null, 0.25);
  }
  /* ── la mazmorra: cada criatura es un concepto ──
     Una criatura nueva toma el concepto del encuentro que toca y suma, de la cola (o del tema de ese concepto),
     otros encuentros del mismo concepto: tantos golpes como R.golpes (2 si viene de antes, 1 si es guiada), sin pasar
     lo que queda de antorcha. Los que se suman no pueden ser los que tienen por respuesta el nombre del concepto
     (un caso, o una pregunta o un formulario cuya respuesta es ese concepto): después del primer golpe sería obvio. */
  function conceptoDe(it) { return it.c || it.puerta || ('tema:' + it._tema); }
  function base(s) { return norm(clean(s)).replace(/^(el|la|los|las|lo|un|una) /, ''); }
  function revela(it, cid) {
    if (it.ty === 'caso') return true;
    var co = I.concepto[cid], nom = co ? base(co.name) : null;
    var igual = function (t) { return !!nom && base(t) === nom; };
    if (it.ty === 'pregunta') return it.k === cid || (!!it.k && !!I.glos[it.k] && igual(I.glos[it.k].w || '')) || (it.o || []).some(function (o) { return star(o) && igual(o); });
    if (it.ty === 'formulario') return [].concat(it.k || []).indexOf(cid) >= 0 || (it.b || []).some(function (b) { return b.some(function (o) { return star(o) && igual(o); }); });
    return false;
  }
  function encuentro(id, it, guia) {
    var e = J.e;
    if (e && J.i < e.ini + e.n) { e.k = J.i - e.ini; return false; }   // la misma criatura: un golpe más
    var cid = conceptoDe(it), quiere = guia ? 1 : J.antes[id] ? Math.min(2, R.golpes) : R.golpes;
    var n = Math.max(1, Math.min(quiere, guia ? 1 : R.slots - J.slot)), extra = [];
    if (n > 1) {
      var sirve = function (x) { return !!x && x.id !== id && conceptoDe(x) === cid && !J.guias[x.id] && !revela(x, cid) && extra.indexOf(x.id) < 0; };
      for (var p = J.i + 1; p < J.cola.length && extra.length < n - 1; p++) if (sirve(I.item[J.cola[p]])) extra.push(J.cola[p]);
      var co = I.concepto[cid];
      if (extra.length < n - 1 && co) {
        var tipos = J.modo === 'tema' ? tiposDesbloqueados() : tiposPresentados();
        var mas = shuffle(itemsDe(I.tema[co.tema].items, tipos)).filter(function (x) { return sirve(x) && !J.salieron[x.id]; });
        extra = extra.concat(mas.slice(0, n - 1 - extra.length).map(function (x) { return x.id; }));
      }
      extra.forEach(function (x) { var q = J.cola.indexOf(x, J.i + 1); if (q > 0) J.cola.splice(q, 1); });
      J.cola.splice.apply(J.cola, [J.i + 1, 0].concat(extra));
    }
    n = 1 + extra.length;
    J.e = { ini: J.i, n: n, k: 0, c: cid, vida: n, guia: !!guia, golpes: 0, fin: false, num: (J.ne = (J.ne || 0) + 1), img: criaturaDe(cid) };
    if (!guia) { var s = S.salas[cid] || (S.salas[cid] = { v: 0, d: 0 }); s.v++; }
    return true;
  }
  // la imagen de la criatura: la misma para el mismo concepto (de img/criaturas, en orden dentro del piso),
  // o una dibujada con el concepto de semilla
  function semilla(s) { var h = 2166136261; for (var i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 16777619); } return h >>> 0; }
  function criaturaDe(cid) {
    var VJ = CURSO.viajeros || {}, lista = (VJ.criaturas || []).length ? VJ.criaturas : [].concat(VJ.pasan || [], VJ.consultan || [], VJ.casos || []);
    var co = I.concepto[cid], z = co ? I.zona[co.zona] : null;
    if (lista.length) return { src: lista[((co ? co.n : semilla(cid)) + (z ? z.i * 5 : 0)) % lista.length], px: CURSO.viajerosPixel !== false, alt: ROL.criaturas.uno };
    return { src: window.ART ? ART.criatura(semilla(cid)) : '', px: true, alt: ROL.criaturas.uno };
  }
  // escribir del glosario: después de acertarla una vez, desde la mitad del turno, y siempre en integradoras y repasos
  function usaGlosario(it, k) {
    if (!k || !(I.glos[k] || I.concepto[k])) return false;
    if (J && (J.modo !== 'tema' || J.slot >= R.escribirDesde)) return true;
    var s = S.items[it.id] || {};
    return (s.ok || 0) >= R.glosarioDesde;
  }
  var ultimos = {};
  function viajero(rol) {
    var VJ = CURSO.viajeros || {}, lista = (VJ[rol] || []).slice();
    // si un grupo todavía no tiene imágenes, se usan las del primer grupo que tenga (los que pasan, primero):
    // queda mejor que un provisorio dibujado
    if (!lista.length) lista = ((VJ.pasan || []).length ? VJ.pasan : (VJ.consultan || []).length ? VJ.consultan : VJ.casos || []).slice();
    if (lista.length) {
      var prev = ultimos[rol] || [];
      var libres = lista.filter(function (s) { return prev.indexOf(s) < 0; });
      var src = pick(libres.length ? libres : lista);
      prev.push(src); if (prev.length > Math.min(4, lista.length - 1)) prev.shift(); ultimos[rol] = prev;
      return { src: src, px: !!(CURSO.viajerosPixel !== false), alt: ROL[rol].uno };
    }
    var seed = Math.floor(Math.random() * 100000);
    return { src: ART.silueta(seed, rol), px: !ART.ilustrado, alt: ROL[rol].uno };
  }

  /* ── el turno en pantalla ── */
  function barraHTML() {
    if (ES) {   // los errores: tres marcas; a la tercera se repite
      var er = R.max - J.barra, pips = '';
      for (var q = 0; q < R.max; q++) pips += '<i' + (q < er ? ' class="x"' : '') + '></i>';
      return '<div class="barra errores" role="meter" aria-label="Errores" aria-valuemin="0" aria-valuemax="' + R.max + '" aria-valuenow="' + er + '"><span class="lbl">Errores</span><span class="pips">' + pips + '</span></div>';
    }
    var pct = Math.max(0, Math.min(100, J.barra / R.max * 100)), lin = R.linea / R.max * 100;
    var cls = J.barra >= R.linea ? 'alta' : J.barra <= R.max * 0.25 ? 'baja' : 'media';
    return '<div class="barra ' + cls + '" role="meter" aria-label="' + esc(N.confianza) + '" aria-valuemin="0" aria-valuemax="' + R.max + '" aria-valuenow="' + J.barra + '"><span class="lbl">' + esc(N.confianza) + '</span><div class="track"><i style="width:' + pct + '%"></i><b style="left:' + lin + '%"></b></div></div>';
  }
  function relojHTML() {
    var ticks = ''; for (var k = 0; k < R.slots; k++) ticks += '<i' + (k < J.slot ? ' class="ya"' : '') + '></i>';
    // en la mazmorra, la antorcha: los tramos que quedan
    if (ES) return '<div class="reloj cuenta" aria-label="Pregunta ' + Math.min(R.slots, J.slot + 1) + ' de ' + R.slots + '"><b>' + Math.min(R.slots, J.slot + 1) + '</b><small>de ' + R.slots + '</small><span class="ticks">' + ticks + '</span></div>';
    if (MZ) return '<div class="reloj antorcha" aria-label="Antorcha: quedan ' + Math.max(0, R.slots - J.slot) + ' tramos">' + icon('torch') + '<b>' + Math.max(0, R.slots - J.slot) + '</b><span class="ticks">' + ticks + '</span></div>';
    return '<div class="reloj">' + icon('clock') + '<b>' + hora(J.slot) + '</b><span class="ticks">' + ticks + '</span></div>';
  }
  function tituloTurno() {
    if (J.modo === 'tema') { var t = I.tema[J.tema]; return N.jornada + ' ' + (t.n + 1) + ' · ' + t.title; }
    if (J.modo === 'integradora') return N.integradora + ' · ' + N.zona + ' ' + roman(I.zona[J.zona].num);
    if (J.modo === 'zona') return 'Repaso · ' + N.zona + ' ' + roman(I.zona[J.zona].num);
    return N.repasoFinal;
  }
  function pTurno() {
    var c = J.cur, cerrado = J.modo === 'integradora';
    var top = '<header id="top" class="turno"><button class="ib" data-act="volver" aria-label="Salir">' + icon('x') + '</button>' +
      '<div class="tt"><p>' + esc(tituloTurno()) + '</p>' + relojHTML() + barraHTML() + '</div>' +
      botonSonido() + '<button class="ib man' + (cerrado ? ' off' : '') + '" data-act="manual" aria-label="' + esc(N.manual) + '">' + icon(cerrado ? 'lock' : 'book') + '<small>' + (cerrado ? 'cerrado' : ES && J.manual ? 'usado' : TX.costoCorto) + '</small></button></header>';
    var v = c && c.viajero ? { src: c.viajero.src, px: c.viajero.px, alt: c.viajero.alt, dice: c.fase === 'atiende' ? c.dice : null, sale: c.fase === 'resuelto' ? (c.salida || 'pasa') : null } : null;
    var abre = !J.abrio; J.abrio = true;
    if (abre) { sfx('enciende'); sfx('persiana-sube', null, 1.0); }
    // en la mazmorra la escena es la misma mientras dura la criatura: los golpes se animan sin volver a dibujarla
    var k = MZ ? 'turno:c' + (J.e ? J.e.num : 0) : 'turno:' + J.i + ':' + (c ? c.id + ':' + c.fase : '-');
    if (MZ && v && J.e) { v.vida = J.e.n; v.quedan = J.e.vida; v.sale = null; }
    var zt = MZ ? zonaTurno() : null, plano = zt ? planoSVG(zt, J.e ? J.e.c : null) : '';
    // el escritorio queda libre (el papel puede usar todo el alto) cuando quien lo trajo ya se fue
    var libre = c && c.fase === 'resuelto' && (!MZ || (J.e && J.e.fin));
    var desk = c ? escritorio(c) : '';   // antes del costado: ahí se decide la nota del tutorial
    // al abrir, el papel llega con el primero de la fila, cuando ya subió la persiana
    return top + lado({ viajero: v, paso: J.i, abierta: true, abre: abre, k: k, plano: plano, mini: MZ || ES ? '' : miniPlanilla() }) + costado() +
      '<main class="turno"><section class="desk scroll' + (libre ? ' libre' : '') + (abre && !ES ? ' llega' : '') + '">' + desk + '</section></main>';
  }
  var GUIA;
  GUIA = {
    verdadera: function () { return 'Quiere pasar y declara algo. Comparalo con ' + lo('boletin') + ': si todo es correcto, sellá ' + N.aprobar.toUpperCase() + '.'; },
    pregunta: function () { return 'Viene a consultarte. Elegí la respuesta correcta y tocá Responder.'; },
    falsa: function () { return 'Algo de esta declaración está mal. Tocá la parte falsa (lo subrayado se puede marcar) y sellá ' + N.rechazar.toUpperCase() + '.'; },
    formulario: function () { return 'Le faltan datos al formulario. Tocá cada hueco, elegí lo que corresponde y sellá.'; },
    caso: function () { return 'No sabe adónde ir. Leé su situación y mandalo ' + al('puerta') + ' del concepto que corresponde.'; },
    papeles: function () { return 'El primero es la ficha de referencia. Si un campo del segundo la contradice (o contradice el reglamento), tocalo y sellá ' + N.rechazar.toUpperCase() + '; si coinciden, sellá ' + N.aprobar.toUpperCase() + '.'; },
    manual: function () { return 'Si dudás, podés abrir ' + lo('manual') + ' (arriba a la derecha), pero cada consulta te cuesta media hora del turno.'; }
  };
  if (MZ) GUIA = {
    verdadera: function () { return 'La criatura afirma algo. Comparalo con ' + lo('boletin') + ': si todo es correcto, elegí ' + N.aprobar.toUpperCase() + ' y le pegás.'; },
    pregunta: function () { return 'Te desafía con una pregunta. Elegí la respuesta correcta y tocá Responder: si acertás, le pegás.'; },
    falsa: function () { return 'Esta criatura miente en algo. Tocá la parte falsa (lo subrayado se puede marcar) y elegí ' + N.rechazar.toUpperCase() + '.'; },
    formulario: function () { return 'La inscripción tiene huecos. Tocá cada uno, elegí lo que corresponde y completala.'; },
    caso: function () { return 'Te cuenta una situación. Elegí ' + lo('puerta') + ' del concepto que corresponde.'; },
    papeles: function () { return 'La primera inscripción es la de referencia. Si un campo de la segunda la contradice, tocalo y elegí ' + N.rechazar.toUpperCase() + '; si coinciden, ' + N.aprobar.toUpperCase() + '.'; },
    manual: function () { return 'Si dudás, podés abrir ' + lo('manual') + ' (arriba a la derecha), pero cada consulta te cuesta un tramo de antorcha. ' + (conCostado() ? 'Al costado' : 'Arriba, a la derecha de la escena,') + ' está el plano ' + del('zona') + '.'; }
  };
  if (ES) GUIA = {
    verdadera: function () { return 'Es una afirmación. Comparala con lo que leíste: si todo es correcto, elegí ' + N.aprobar.toUpperCase() + '.'; },
    pregunta: function () { return 'Elegí la respuesta correcta y tocá Responder.'; },
    falsa: function () { return 'Algo de esta afirmación está mal. Tocá la parte falsa (lo subrayado se puede marcar) y elegí ' + N.rechazar.toUpperCase() + '.'; },
    formulario: function () { return 'Al texto le faltan partes. Tocá cada hueco, elegí lo que corresponde y completalo.'; },
    caso: function () { return 'Es una situación concreta. Elegí el concepto que la explica.'; },
    papeles: function () { return 'La primera ficha es la de referencia. Si un campo de la segunda la contradice, tocalo y elegí ' + N.rechazar.toUpperCase() + '; si coinciden, ' + N.aprobar.toUpperCase() + '.'; },
    manual: function () { return 'Si dudás, podés abrir ' + lo('manual') + ' (arriba a la derecha), pero una sola vez por ' + min1(N.ventanilla) + '.'; }
  };
  function nota(texto, aparte) { return '<div class="nota">' + icon('letter') + '<p>' + fmt(texto) + (aparte ? ' <em>' + esc(aparte) + '</em>' : '') + '</p></div>'; }
  function escritorio(c) {
    var it = c.it, h = '';
    // la nota del tutorial se decide una vez por encuentro y queda hasta que pasa el siguiente (en la compu va al
    // costado, para no quitarle lugar al papel)
    if (c.nota === undefined) {
      if (c.guia) c.nota = { t: GUIA[c.guia](), a: ES ? 'Esta no cuenta.' : 'Esta no cuenta para ' + lo('confianza') + '.' };
      else if (J.tutorial && !S.guias.manual && J.i >= 3) { c.nota = { t: GUIA.manual() }; S.guias.manual = Date.now(); guardar(); }
      else c.nota = null;
    }
    if (c.nota) h += nota(c.nota.t, c.nota.a);
    var res = c.fase === 'resuelto';
    if (it.ty === 'pregunta') h += dPregunta(c, res);
    else if (it.ty === 'afirmacion') h += dAfirmacion(c, res);
    else if (it.ty === 'formulario') h += dFormulario(c, res);
    else if (it.ty === 'caso') h += dCaso(c, res);
    else if (it.ty === 'papeles') h += dPapeles(c, res);
    if (res) h += devolucion(c);
    return h;
  }
  function sellos(c, puedeRechazar) {
    return '<div class="sellos"><button class="sello ok" data-act="aprobar">' + icon('check') + ' ' + esc(N.aprobar) + tecla(TECLA.aprobar) + '</button>' +
      '<button class="sello no" data-act="rechazar"' + (puedeRechazar ? '' : ' disabled') + '>' + icon('x') + ' ' + esc(N.rechazar) + tecla(TECLA.rechazar) + '</button></div>' +
      (puedeRechazar ? '' : '<p class="ayuda">Para ' + (MZ || ES ? 'elegir ' : 'sellar ') + esc(N.rechazar.toUpperCase()) + ', primero tocá la parte que está mal.</p>');
  }
  function tecla(t) { return '<kbd class="tecla" aria-hidden="true">' + esc(t.toUpperCase()) + '</kbd>'; }
  function estampa(c) { return c.fase === 'resuelto' ? '<div class="estampa ' + (c.ok ? 'si' : 'no') + '">' + esc(c.estampa) + '</div>' : ''; }
  function dPregunta(c, res) {
    var it = c.it, h = '<article class="papel consulta">' + estampa(c) + '<div class="ph">' + (MZ || ES ? 'Pregunta' : 'Consulta') + '</div><p class="q">' + fmt(it.q) + '</p>';
    if (c.modoG) {
      if (res) h += '<p class="resp">Respondiste: <b>' + esc(c.txt || '—') + '</b></p>';
      else h += glosarioInput(c.txt, c.sel) ;
      h += '</article>';
      if (!res) h += '<div class="acciones"><button class="btn pri" data-act="responder"' + (c.sel ? '' : ' disabled') + '>Responder</button></div>';
      return h;
    }
    h += '<div class="opciones">' + c.orden.map(function (k) {
      var o = it.o[k], cls = '';
      if (res) cls = star(o) ? ' correcta' : (k === c.sel ? ' mal' : ' apagada');
      else if (k === c.sel) cls = ' sel';
      return '<button class="op' + cls + '" data-act="op" data-k="' + k + '"' + (res ? ' disabled' : '') + '>' + fmt(clean(o)) + '</button>';
    }).join('') + '</div></article>';
    if (!res) h += '<div class="acciones"><button class="btn pri" data-act="responder"' + (c.sel === null ? ' disabled' : '') + '>Responder</button></div>';
    return h;
  }
  function sugerencias(txt, sel) {
    var q = norm(txt), sug = q.length >= 2 ? I.candidatos.map(function (x) { var r = x.n.indexOf(q) === 0 ? 0 : (' ' + x.n).indexOf(' ' + q) >= 0 ? 1 : -1; return [r, x]; }).filter(function (p) { return p[0] >= 0; }).sort(function (a, b) { return a[0] - b[0] || a[1].w.length - b[1].w.length; }).map(function (p) { return p[1]; }).slice(0, 6) : [];
    if (q.length >= 2 && !sug.length) return '<p class="ayuda">No hay nada que empiece así en el ' + esc(min1(N.glosario)) + '.</p>';
    return sug.map(function (x) { return '<button class="op' + (x.id === sel ? ' sel' : '') + '" data-act="sug" data-id="' + esc(x.id) + '">' + esc(x.w) + '</button>'; }).join('');
  }
  function glosarioInput(txt, sel) {
    return '<div class="glin"><label>Escribí las primeras letras y elegí del ' + esc(min1(N.glosario)) + ':</label><input type="text" data-in="glos" value="' + esc(txt || '') + '" autocomplete="off" autocapitalize="off" spellcheck="false" enterkeyhint="done" placeholder="Las primeras letras…">' +
      '<div class="sug">' + sugerencias(txt, sel) + '</div></div>';
  }
  function dAfirmacion(c, res) {
    var it = c.it, mal = (it.s || []).findIndex(star);
    var h = '<article class="papel declaracion">' + estampa(c) + '<div class="ph">' + (MZ || ES ? 'Afirmación' : 'Declaración') + '</div><p class="decl">' + it.s.map(function (s, k) {
      var cls = 'seg';
      if (res) { if (k === mal) cls += ' falsa'; else if (k === c.marca) cls += ' marcada-mal'; }
      else if (k === c.marca) cls += ' marcada';
      if (fijo(s)) return '<span class="seg fijo">' + fmt(clean(s)) + '</span>';   // de qué se habla: no se marca
      return '<button class="' + cls + '" data-act="marca" data-k="' + k + '"' + (res ? ' disabled' : '') + '>' + fmt(clean(s)) + '</button>';
    }).join(' ') + '</p></article>';
    if (!res) h += sellos(c, c.marca !== null);
    return h;
  }
  function dFormulario(c, res) {
    var it = c.it, partes = String(it.text || '').split(/(\{\d+\})/);
    var h = '<article class="papel formulario">' + estampa(c) + '<div class="ph">' + esc(it.titulo || TX.huecoForm) + '</div><p class="form">' + partes.map(function (p) {
      var m = p.match(/^\{(\d+)\}$/);
      if (!m) return fmt(p);
      var k = +m[1], hu = c.huecos[k], b = it.b[k], txt = hu.g ? hu.txt : hu.sel !== null ? clean(b[hu.sel]) : '';
      var cls = 'hueco';
      if (res) { var ok = huecoOk(it, k, hu); cls += ok ? ' bien' : ' mal'; if (!ok) txt = (txt ? txt + ' → ' : '') + clean(b.filter(star)[0]); }
      else if (k === c.activo) cls += ' activo';
      return '<button class="' + cls + '" data-act="hueco" data-k="' + k + '"' + (res ? ' disabled' : '') + '>' + (txt ? esc(txt) : '<span>&nbsp;' + (k + 1) + '&nbsp;</span>') + '</button>';
    }).join('') + '</p></article>';
    if (!res) {
      var hu = c.huecos[c.activo], b = it.b[c.activo];
      h += '<div class="elegir"><p class="ayuda">Hueco ' + (c.activo + 1) + ' de ' + c.huecos.length + ':</p>' +
        (hu.g ? glosarioInput(hu.txt, hu.gsel) : '<div class="opciones">' + hu.orden.map(function (j) { return '<button class="op' + (hu.sel === j ? ' sel' : '') + '" data-act="hop" data-k="' + j + '">' + fmt(clean(b[j])) + '</button>'; }).join('') + '</div>') + '</div>';
      var listo = c.huecos.every(function (x) { return x.g ? !!x.gsel : x.sel !== null; });
      h += '<div class="acciones"><button class="btn pri" data-act="sellar"' + (listo ? '' : ' disabled') + '>' + icon(MZ ? 'sword' : ES ? 'check' : 'stamp') + ' ' + esc(TX.sellarForm) + '</button></div>';
    }
    return h;
  }
  function huecoOk(it, k, hu) { if (hu.g) return esLaClave(hu.gsel, hu.g); return hu.sel !== null && star(it.b[k][hu.sel]); }
  function esLaClave(sel, k) { var x = I.cand[sel]; return !!x && (x.ids.indexOf('g:' + k) >= 0 || x.ids.indexOf('c:' + k) >= 0); }
  function dCaso(c, res) {
    var it = c.it;
    var h = '<article class="papel caso">' + estampa(c) + '<div class="ph">' + esc(it.titulo || 'Situación') + '</div><p>' + fmt(it.text) + '</p>' + (it.q ? '<p class="q">' + fmt(it.q) + '</p>' : '') + '</article>';
    h += '<p class="ayuda">' + (ES ? '¿Qué concepto lo explica?' : '¿A qué ' + esc(min1(N.puerta)) + ' lo mandás?') + '</p><div class="puertas">' + c.orden.map(function (id) {
      var co = I.concepto[id] || { name: id }, cls = '';
      if (res) cls = id === it.puerta ? ' correcta' : id === c.sel ? ' mal' : ' apagada';
      else if (id === c.sel) cls = ' sel';
      return '<button class="puerta' + cls + '" data-act="puerta" data-id="' + esc(id) + '"' + (res ? ' disabled' : '') + '>' + icon(ES ? 'star' : 'door') + '<span>' + esc(co.name) + '</span></button>';
    }).join('') + '</div>';
    if (!res) h += '<div class="acciones"><button class="btn pri" data-act="derivar"' + (c.sel === null ? ' disabled' : '') + '>' + (ES ? 'Elegir ese concepto' : 'Mandar a ' + (G.puerta === 'm' ? 'ese ' : 'esa ') + esc(min1(N.puerta))) + '</button></div>';
    return h;
  }
  function dPapeles(c, res) {
    var it = c.it, malDoc = null, malK = -1;
    ['a', 'b'].forEach(function (d) { (it[d] && it[d].campos || []).forEach(function (cp, k) { if (star(cp[1])) { malDoc = d; malK = k; } }); });
    var doc = function (d) {
      var D = it[d] || { campos: [] };
      return '<article class="papel doc' + (D.fijo ? ' ficha' : '') + '">' + (d === 'b' ? estampa(c) : '') + '<div class="ph">' + esc(D.titulo || (MZ ? (d === 'a' ? 'Primera inscripción' : 'Segunda inscripción') : ES ? (d === 'a' ? 'Ficha de referencia' : 'Para cotejar') : (d === 'a' ? 'Documento' : 'Declaración'))) + '</div><dl>' + D.campos.map(function (cp, k) {
        var m = d + k, cls = 'campo';
        // el papel fijo es la ficha de referencia: no se marca (el error, si hay, está en el otro)
        if (D.fijo) return '<div class="campo fijo"><dt>' + esc(cp[0]) + '</dt><dd>' + fmt(clean(cp[1])) + '</dd></div>';
        if (res) { if (d === malDoc && k === malK) cls += ' falsa'; else if (m === c.marca) cls += ' marcada-mal'; }
        else if (m === c.marca) cls += ' marcada';
        return '<button class="' + cls + '" data-act="marca" data-k="' + m + '"' + (res ? ' disabled' : '') + '><dt>' + esc(cp[0]) + '</dt><dd>' + fmt(clean(cp[1])) + '</dd></button>';
      }).join('') + '</dl></article>';
    };
    var h = '<div class="papeles">' + doc('a') + doc('b') + '</div>';
    if (!res) h += sellos(c, c.marca !== null);
    return h;
  }

  /* ── responder ── */
  function resolver(accion) {
    var c = J.cur, it = c.it, ok = false, falsa = esFalsa(it), msg = '', detalle = '', slot0 = J.slot;
    var golpe = function () { return ok ? 'Golpe' : 'Zarpazo'; };   // la estampa, en la mazmorra
    if (it.ty === 'pregunta') {
      if (c.modoG) ok = esLaClave(c.sel, it.k);
      else ok = c.sel !== null && star(it.o[c.sel]);
      var correcta = clean(it.o.filter(star)[0] || '');
      msg = ok ? TX.bien + '.' : TX.mal + ': la respuesta era «' + correcta + '».';
      c.estampa = MZ ? golpe() : ES ? (ok ? 'Bien' : 'Error') : ok ? 'Respondido' : 'Multa';
    } else if (it.ty === 'afirmacion' || it.ty === 'papeles') {
      var malIdx = it.ty === 'afirmacion' ? (it.s || []).findIndex(star) : null, malKey = null;
      if (it.ty === 'papeles') ['a', 'b'].forEach(function (d) { (it[d] && it[d].campos || []).forEach(function (cp, k) { if (star(cp[1])) malKey = d + k; }); });
      var objetivo = it.ty === 'afirmacion' ? malIdx : malKey;
      if (accion === 'aprobar') ok = !falsa;
      else ok = falsa && c.marca === objetivo;
      var ment = unMent(it.tipo);
      if (MZ) {
        if (accion === 'aprobar') msg = ok ? 'Le diste: ' + (it.ty === 'papeles' ? 'las dos coinciden.' : 'era cierto.') : 'Zarpazo: te engañó ' + ment + '.';
        else if (!falsa) msg = 'Zarpazo: ' + (it.ty === 'papeles' ? 'las dos coincidían.' : 'era cierto.');
        else if (ok) msg = 'Lo desenmascaraste: era ' + ment + '.';
        else msg = 'Zarpazo: era falso, pero el error estaba en otra parte.';
      } else if (ES) {
        if (accion === 'aprobar') msg = ok ? 'Correcto: ' + (it.ty === 'papeles' ? 'las dos coinciden.' : 'era verdadera.') : 'Error: había ' + ment + '.';
        else if (!falsa) msg = 'Error: ' + (it.ty === 'papeles' ? 'las dos coincidían.' : 'era verdadera.');
        else if (ok) msg = 'Bien visto: había ' + ment + '.';
        else msg = 'Error: era falsa, pero lo que estaba mal era otra parte.';
      } else {
        if (accion === 'aprobar') msg = ok ? 'Correcto: ' + (it.ty === 'papeles' ? 'los papeles coinciden.' : 'la declaración era verdadera.') : 'Multa: dejaste pasar a ' + ment + '.';
        else if (!falsa) msg = 'Multa: ' + (it.ty === 'papeles' ? 'los papeles coincidían.' : 'la declaración era verdadera.');
        else if (ok) msg = 'Bien visto: era ' + ment + '.';
        else msg = 'Multa: era falsa, pero el error estaba en otra parte.';
      }
      if (falsa && it.fix) detalle = it.fix;
      c.estampa = MZ ? golpe() : accion === 'aprobar' ? N.aprobar : N.rechazar;
      c.salida = accion === 'aprobar' ? 'pasa' : 'vuelve';
      c.accion = accion;
    } else if (it.ty === 'formulario') {
      ok = c.huecos.every(function (hu, k) { return huecoOk(it, k, hu); });
      msg = MZ ? (ok ? 'Le diste: la inscripción quedó completa.' : 'Zarpazo: la inscripción quedó mal completada.') : ES ? (ok ? 'Correcto: quedó completo.' : 'Error: quedó mal completado.') : ok ? 'Formulario en regla.' : 'Multa: el formulario quedó mal completado.';
      c.estampa = MZ ? golpe() : ES ? (ok ? 'Bien' : 'Error') : ok ? 'Sellado' : 'Multa';
    } else if (it.ty === 'caso') {
      ok = c.sel === it.puerta;
      msg = ok ? (MZ ? 'Le diste: era esa ' + min1(N.puerta) + '.' : ES ? 'Correcto: era ese concepto.' : 'Bien derivado.') : TX.mal + ': le correspondía «' + ((I.concepto[it.puerta] || {}).name || it.puerta) + '».';
      c.estampa = MZ ? golpe() : ES ? (ok ? 'Bien' : 'Error') : ok ? 'Derivado' : 'Multa';
      c.salida = 'pasa';
    }
    c.ok = ok; c.msg = msg; c.detalle = detalle; c.fase = 'resuelto';
    if (MZ) { sfx(ok ? 'golpe' : 'zarpazo'); sfx(ok ? 'bien' : 'mal', null, 0.2); }
    else {
      if (accion === 'aprobar' || accion === 'rechazar' || accion === 'sellar') sfx('sello', accion === 'rechazar' ? 'no' : 'si');
      else if (accion === 'derivar') sfx('sello', 'puerta');
      sfx(ok ? 'bien' : 'mal', null, accion === 'responder' ? 0 : 0.2);
    }
    if (!c.salida) c.salida = ok ? 'pasa' : 'vuelve';
    // tiempo, confianza y registro
    if (!c.guia) J.slot += 1;
    if (!c.guia) J.barra = Math.max(0, Math.min(R.max, J.barra + (ok ? R.sube : -R.baja)));
    var s = S.items[it.id] || (S.items[it.id] = { ok: 0, mal: 0 });
    if (ok) s.ok++; else s.mal++;
    s.t = Date.now();
    if (!ok) S.vig[it.id] = Date.now(); else if (S.vig[it.id] && !c.guia) delete S.vig[it.id];
    J.hechos.push({ id: it.id, ok: ok, guia: !!c.guia, falsa: falsa, tipo: it.tipo || null, accion: c.accion || null, slot: slot0 });
    if (c.guia === 'falsa') S.guias.inicio = Date.now();
    // el mapa: el concepto queda dominado si se acertó en la ronda, y flojo si lo último fue un error
    if (ES) marcarCon(it.c || it.puerta, ok ? 'd' : 'x');
    // la criatura: el golpe o el zarpazo; si se queda sin vida cae, y si terminan sus golpes con vida, se escapa
    if (MZ && J.e) {
      var e = J.e;
      if (ok) { e.vida = Math.max(0, e.vida - 1); e.golpes++; }
      e.fin = J.i >= e.ini + e.n - 1 || J.slot >= R.slots || J.barra <= 0;
      var huye = e.fin && e.vida > 0 && J.barra > 0;
      c.anim = ok ? (e.vida === 0 ? 'golpe cae' : 'golpe') : (huye ? 'ataca huye' : 'ataca');
      if (ok && e.vida === 0) { sfx('cae', null, 0.45); if (!e.guia) { (S.salas[e.c] || (S.salas[e.c] = { v: 1, d: 0 })).d++; J.vencidas.push(e.c); } }
      else if (huye) { sfx('huye', null, 0.85); if (!e.guia) J.escapadas.push(e.c); }
    }
    guardar();
    render();
  }
  function devolucion(c) {
    var it = c.it, x = it.x ? '<p class="x">' + fmt(it.x) + '</p>' : '';
    var det = c.detalle ? '<p class="fix">' + fmt(c.detalle) + '</p>' : '';
    var fin = J.barra <= 0 || J.slot >= R.slots;
    var ver = (!c.ok && J.modo !== 'integradora') ? '<button class="btn" data-act="ver-regla">' + icon('book') + ' Ver en ' + esc(lo('manual')) + '</button>' : '';
    var sigue = fin ? TX.cierra : !MZ ? TX.sigue : J.e && !J.e.fin ? TX.sigue : J.e && J.e.vida === 0 ? TX.avanza : TX.escapo;
    // en la mazmorra, al terminar con una criatura se dice qué concepto era
    var cierre = '';
    if (MZ && J.e && J.e.fin && J.e.c === conceptoDe(it)) {
      var nom = (I.concepto[J.e.c] || {}).name;
      if (nom) cierre = '<p class="cria-fin ' + (J.e.vida === 0 ? 'cae' : 'huye') + '">' + (J.e.vida === 0 ? icon('sword', 'mini') + ' Venciste a «' + esc(nom) + '».' : 'Se escapó «' + esc(nom) + '»' + (J.barra > 0 ? ': va a volver.' : '.')) + '</p>';
    }
    return '<div class="dev ' + (c.ok ? 'bien' : 'mal') + '"><b>' + (c.ok ? icon('check') : icon('x')) + ' ' + esc(c.msg) + '</b>' + det + x + cierre +
      '<div class="acciones">' + ver + '<button class="btn pri" data-act="siguiente">' + esc(sigue) + '</button></div></div>';
  }
  function siguiente() {
    if (J.barra <= 0) return terminar('degradado');
    if (J.slot >= R.slots) return terminar('hora');
    J.i += 1;
    presentar();
    render();
  }
  function terminar(motivo) {
    J.fin = motivo;
    var aprobada = motivo === 'hora' && J.barra >= R.linea;
    J.aprobada = aprobada;
    if (J.tutorial && !S.guias.inicio) S.guias.inicio = Date.now();
    var memos = [];
    if (J.modo === 'tema') {
      var st = S.temas[J.tema] || (S.temas[J.tema] = { intentos: 0 });
      st.intentos = (st.intentos || 0) + 1;
      st.mejor = Math.max(st.mejor || 0, J.barra);
      var antes = aprobadas();
      if (aprobada && !st.ok) {
        st.ok = Date.now();
        var z = I.zona[I.tema[J.tema].zona];
        if (integradoraAbierta(z) && !memoVisto('integradora:' + z.id)) memos.push(['integradora', z]);
        if (ES && finalAbierto() && !memoVisto('final')) memos.push(['final']);
      }
      J.desbloqueo = aprobadas() > antes && antes + 2 < TIPOS.length ? TIPOS[antes + 2] : null;
    } else if (J.modo === 'integradora') {
      var zs = S.zonas[J.zona] || (S.zonas[J.zona] = { intentos: 0 });
      zs.intentos = (zs.intentos || 0) + 1;
      if (aprobada && !zs.permiso) {
        zs.permiso = Date.now();
        memos.push(['permiso', I.zona[J.zona]]);
        if (finalAbierto() && !memoVisto('final')) memos.push(['final']);
      }
    } else if (J.modo === 'final') S.final = (S.final || 0) + 1;
    guardar();
    sfx('persiana-baja', null, 0.25); sfx('apaga', null, 1.35);
    sfx(motivo === 'degradado' ? 'degradado' : J.barra >= R.linea ? 'aprobado' : 'medio', null, 2.1);
    var cortina = cortinaCierre();
    ir('parte');
    if (cortina) mostrarCortina(cortina);
    if (motivo === 'degradado') memo('degradacion');
    memos.forEach(function (m) { memo(m[0], m[1]); });
  }

  /* ── parte del día ── */
  function pParte() {
    var hechos = J.hechos.filter(function (h) { return !h.guia; });
    var bien = hechos.filter(function (h) { return h.ok; }).length, mal = hechos.length - bien;
    var titulo, sub, cls;
    var repaso = J.modo === 'zona' || J.modo === 'final';
    var cual = lo(J.modo === 'integradora' ? 'integradora' : 'jornada'), cuando = MZ ? 'Cuando se apagó la antorcha' : 'A las ' + hora(R.slots);
    if (J.fin === 'degradado') { titulo = MZ ? 'Tuviste que huir' : 'Te degradaron'; sub = 'Tu ' + min1(N.confianza) + ' se vació antes ' + (MZ ? 'de que se apagara la antorcha' : 'de hora') + '. Repetís ' + cual + '.'; cls = 'mal'; }
    else if (repaso) { titulo = 'Repaso terminado'; sub = J.barra >= R.linea ? (MZ ? 'Saliste' : 'Cerraste') + ' arriba de la línea.' : (MZ ? 'Saliste' : 'Cerraste') + ' abajo de la línea: lo fallado vuelve primero la próxima vez.'; cls = J.barra >= R.linea ? 'bien' : 'medio'; }
    else if (J.aprobada) { titulo = J.modo === 'integradora' ? may1(lo('integradora')) + ' ' + VB.part + ao('integradora') : N.jornada + ' ' + VB.part + ao('jornada'); sub = J.modo === 'integradora' ? (MZ ? 'Te ganaste ' : 'Se te otorga ') + lo('permiso') + '.' : (MZ ? 'Saliste' : 'Cerraste') + ' arriba de la línea.'; cls = 'bien'; }
    else { titulo = 'No llegaste a la línea'; sub = cuando + ' tu ' + min1(N.confianza) + ' estaba abajo de la línea. Repetís ' + cual + '.'; cls = 'medio'; }
    if (ES) {
      var er = mal === 1 ? '1 error' : mal + ' errores', sg = J.zona && I.zona[J.zona] ? I.zonas[I.zona[J.zona].i + 1] : null;
      if (J.fin === 'degradado') { titulo = R.max + ' errores'; sub = 'Llegaste a ' + R.max + ' errores antes de terminar. Se repite ' + cual + '.'; }
      else if (repaso) sub = 'Terminaste con ' + er + '.';
      else if (J.aprobada) sub = J.modo === 'integradora' ? 'Terminaste con ' + er + '.' : 'Terminaste con ' + er + '.' + (I.zona[J.zona] && I.zona[J.zona].temas[I.tema[J.tema].n + 1] ? ' Se abre ' + lo('jornada') + ' siguiente.' : '') + (I.zona[J.zona] && unidadCerrada(I.zona[J.zona]) ? ' Con esto queda desbloqueada ' + lo('zona') + ' ' + roman(I.zona[J.zona].num) + '.' : '');
      if (J.aprobada && J.modo === 'tema') titulo = N.jornada + ' desbloquead' + ao('jornada');
    }
    var atrap = {}, pasados = {};
    hechos.forEach(function (h) { if (h.falsa && h.tipo) { if (h.ok) atrap[h.tipo] = (atrap[h.tipo] || 0) + 1; else if (h.accion === 'aprobar') pasados[h.tipo] = (pasados[h.tipo] || 0) + 1; } });
    var lista = function (o) { return Object.keys(o).map(function (k) { return o[k] + ' ' + (o[k] === 1 ? sinArt(MENT[k]) : MENTP[k]); }).join(', '); };
    var ment = (Object.keys(atrap).length ? '<p>' + icon('check', 'mini') + (MZ ? ' Desenmascaraste: ' : ES ? ' Detectaste: ' : ' Atrapaste: ') + esc(lista(atrap)) + '.</p>' : '') + (Object.keys(pasados).length ? '<p>' + icon('x', 'mini') + (MZ ? ' Te engañaron: ' : ' Se te pasaron: ') + esc(lista(pasados)) + '.</p>' : '');
    // en la mazmorra: qué criaturas (conceptos) cayeron y cuáles se escaparon
    var nombres = function (l) { return l.filter(function (c, k) { return l.indexOf(c) === k && I.concepto[c]; }).map(function (c) { return '<li>' + esc(I.concepto[c].name) + '</li>'; }).join(''); };
    // una que se escapó y después cayó en la misma incursión cuenta solo como vencida
    var escaparon = MZ ? J.escapadas.filter(function (c) { return J.vencidas.indexOf(c) < 0; }) : [];
    var bestiario = MZ && (J.vencidas.length || escaparon.length) ? '<div class="bloque bestiario">' + (J.vencidas.length ? '<h4>' + icon('sword', 'mini') + ' Venciste a</h4><ul>' + nombres(J.vencidas) + '</ul>' : '') + (escaparon.length ? '<h4>Se escaparon (vuelven)</h4><ul class="escapadas">' + nombres(escaparon) + '</ul>' : '') + '</div>' : '';
    var fallados = hechos.filter(function (h) { return !h.ok; }).map(function (h) { return h.id; }).filter(function (id, k, a) { return a.indexOf(id) === k; });
    var flojos = '';
    if (J.modo === 'integradora' && !J.aprobada) {
      var porTema = {};
      fallados.forEach(function (id) { var t = I.item[id]._tema; porTema[t] = (porTema[t] || 0) + 1; });
      var ts = Object.keys(porTema).sort(function (a, b) { return porTema[b] - porTema[a]; });
      if (ts.length) flojos = '<div class="bloque"><h4>Temas que flojearon</h4><ul>' + ts.map(function (t) { return '<li><b>' + esc(I.tema[t].title) + '</b> · ' + porTema[t] + (porTema[t] > 1 ? ' errores' : ' error') + '</li>'; }).join('') + '</ul></div>';
    }
    var fl = fallados.length ? '<div class="bloque"><h4>Lo que fallaste' + (ES ? '' : ' (vuelve en ' + (G.jornada === 'm' ? 'los próximos ' : 'las próximas ') + plural('jornada') + ')') + '</h4><ul class="fallados">' + fallados.map(function (id) { var it = I.item[id]; return '<li><b>' + resumenHTML(it) + '</b>' + (it.fix ? '<span class="fix">' + fmt(it.fix) + '</span>' : '') + (it.x ? '<span>' + fmt(it.x) + '</span>' : '') + '</li>'; }).join('') + '</ul></div>' : '';
    var botones = '';
    var p = siguientePaso();
    if ((J.modo === 'tema' || J.modo === 'integradora') && !J.aprobada) botones += '<button class="btn pri" data-act="repetir">' + (J.modo === 'tema' ? 'Repetir ' + lo('jornada') : 'Reintentar') + '</button>';
    else if (p) botones += '<button class="btn pri" data-act="continuar">Seguir: ' + esc(etiquetaPaso(p)) + '</button>';
    else if (repaso) botones += '<button class="btn pri" data-act="repetir">Otro repaso</button>';
    if (ES && J.aprobada && J.modo === 'tema' && mudoAbierto('tema', J.tema)) botones += '<button class="btn" data-act="mudo" data-n="tema" data-id="' + esc(J.tema) + '">' + icon('map') + ' Armar el mapa de memoria</button>';
    if (ES && J.aprobada && J.modo === 'integradora' && mudoAbierto('zona', J.zona)) botones += '<button class="btn" data-act="mudo" data-n="zona" data-id="' + esc(J.zona) + '">' + icon('map') + ' Armar el mapa ' + esc(del('zona')) + ' de memoria</button>';
    botones += '<button class="btn" data-act="a-zona">' + (J.zona || J.tema ? 'Volver ' + esc(al('zona')) : 'Volver al inicio') + '</button>';
    var nuevoTipo = J.desbloqueo ? '<p class="nuevo">' + icon('letter', 'mini') + ' Desde ' + esc(prox('jornada')) + (ES ? ' aparece un tipo nuevo de pregunta.' : ' llega un tipo nuevo de encuentro.') + '</p>' : '';
    var unicas = function (l) { return l.filter(function (c, k) { return l.indexOf(c) === k; }).length; };
    var cifras = MZ ? [[unicas(J.vencidas), 'vencidas'], [bien, 'golpes'], [mal, 'zarpazos'], [J.manual, 'consultas']] : [[hechos.length, ES ? 'preguntas' : 'atendidos'], [bien, 'aciertos'], [mal, 'errores'], [J.manual, 'consultas']];
    return '<header id="top"><div class="tt"><p>' + esc(TX.parte) + ' · ' + esc(tituloTurno()) + '</p><h1>' + esc(titulo) + '</h1></div></header>' +
      lado({}) + costado() + '<main class="scroll parte"><div class="res ' + cls + '"><p>' + esc(sub) + '</p>' + barraHTML() + '</div>' +
      '<div class="cifras">' + cifras.map(function (x) { return '<div><b>' + x[0] + '</b><span>' + x[1] + '</span></div>'; }).join('') + '</div>' +
      bestiario + (ment ? '<div class="bloque ment">' + ment + '</div>' : '') + nuevoTipo + flojos + fl + '</main><footer class="acciones col">' + botones + '</footer>';
  }
  function resumenHTML(it) {
    if (it.ty === 'afirmacion') return it.s.map(function (s) { return star(s) ? '<del>' + esc(clean(s)) + '</del>' : esc(clean(s)); }).join(' ');
    if (it.ty === 'papeles') { var out = []; ['a', 'b'].forEach(function (d) { (it[d] && it[d].campos || []).forEach(function (cp) { if (star(cp[1])) out.push(esc(cp[0]) + ': <del>' + esc(clean(cp[1])) + '</del>'); }); }); return esc(resumen(it)) + (out.length ? ' · ' + out.join(' · ') : ''); }
    return esc(resumen(it));
  }
  function resumen(it) {
    if (it.ty === 'pregunta') return clean(it.q);
    if (it.ty === 'afirmacion') return it.s.map(clean).join(' ');
    if (it.ty === 'formulario') return String(it.text).replace(/\{(\d+)\}/g, function (_, k) { return clean((it.b[k] || []).filter(star)[0] || '…'); });
    if (it.ty === 'caso') return (it.titulo ? it.titulo + ': ' : '') + '«' + ((I.concepto[it.puerta] || {}).name || '') + '»';
    if (it.ty === 'papeles') return (it.a && it.a.titulo || 'Documento') + ' y ' + (it.b && it.b.titulo || 'declaración');
    return it.id;
  }

  /* ───────────── capas: manual, glosario, ajustes, confirmaciones ───────────── */
  function capa(html, cls) { layer.innerHTML = '<div class="velo ' + (cls || '') + '" data-act="velo">' + html + '</div>'; layer.className = 'on'; var f = layer.querySelector('button.pri:not(.peligro)') || layer.querySelector('button'); if (f) try { f.focus({ preventScroll: true }); } catch (e) { /* */ } }
  function cerrarCapa() { layer.innerHTML = ''; layer.className = ''; if (V.trasManual) { var fn = V.trasManual; V.trasManual = null; fn(); } }
  function confirmar(texto, si, no, accion, peligro) {
    V.confirmar = accion;
    capa('<div class="dlg"><p>' + fmt(texto) + '</p><div class="acciones"><button class="btn" data-act="capa-cerrar">' + esc(no || 'Cancelar') + '</button><button class="btn pri' + (peligro ? ' peligro' : '') + '" data-act="confirmar">' + esc(si) + '</button></div></div>');
  }
  function temasLeidos() { return I.temas.filter(function (t) { return (S.temas[t.id] && S.temas[t.id].leido) || temaAprobado(t); }); }
  function manual(tid, sec) {
    sfx('pagina');
    var leidos = temasLeidos();
    var tab = V.manualTab || 'reglamento';
    var cuerpo;
    if (tab === 'glosario') cuerpo = glosarioHTML();
    else if (tid && I.tema[tid]) {
      var t = I.tema[tid];
      cuerpo = '<button class="btn chico" data-act="man-indice">' + icon('back') + ' Índice</button><h3>' + esc(t.title) + '</h3>' + (t.boletin || []).map(function (s, si) {
        return '<section class="msec' + (sec === si ? ' foco' : '') + '" id="msec-' + si + '"><div class="sec"><span>' + esc(s.title || '') + '</span>' + (s.p ? '<small>pág. ' + esc(s.p) + '</small>' : '') + '</div>' + (s.cards || []).map(tarjeta).join('<hr>') + '</section>';
      }).join('');
    } else {
      cuerpo = leidos.length ? I.zonas.filter(function (z) { return z.temas.some(function (t) { return leidos.indexOf(t) >= 0; }); }).map(function (z) {
        return '<h4>' + esc(N.zona) + ' ' + roman(z.num) + ' · ' + esc(z.title) + '</h4>' + z.temas.filter(function (t) { return leidos.indexOf(t) >= 0; }).map(function (t) { return '<button class="mitem" data-act="man-tema" data-t="' + t.id + '">' + icon('book', 'mini') + ' ' + esc(t.title) + '</button>'; }).join('');
      }).join('') : '<p class="vacio">Todavía no leíste ningún ' + esc(min1(N.boletin)) + '. Lo que leas queda acá.</p>';
    }
    capa('<div class="hojam" role="dialog" aria-label="' + esc(N.manual) + '"><div class="mhd"><div class="tabs"><button class="' + (tab === 'reglamento' ? 'on' : '') + '" data-act="man-tab" data-tab="reglamento">' + esc(TX.manualTab) + '</button><button class="' + (tab === 'glosario' ? 'on' : '') + '" data-act="man-tab" data-tab="glosario">' + esc(N.glosario) + '</button></div><button class="ib" data-act="capa-cerrar" aria-label="Cerrar">' + icon('x') + '</button></div><div class="mbody scroll">' + cuerpo + '</div></div>', 'velo-hoja');
    V.manualTema = tid || null;
    if (sec !== undefined && sec !== null) setTimeout(function () { var e = document.getElementById('msec-' + sec); if (e) e.scrollIntoView({ block: 'start' }); }, 30);
  }
  function glosarioHTML() {
    var leidos = temasLeidos().map(function (t) { return t.zona; });
    var keys = Object.keys(I.glos).sort(function (a, b) { return (I.glos[a].w || a).localeCompare(I.glos[b].w || b, 'es'); });
    if (!keys.length) return '<p class="vacio">Esta materia no tiene ' + esc(min1(N.glosario)) + '.</p>';
    return '<input type="search" class="buscar" data-in="buscar-glos" placeholder="Buscar…" value="' + esc(V.buscarGlos || '') + '"><dl class="glos">' + keys.filter(function (k) { var q = norm(V.buscarGlos || ''); return !q || norm(I.glos[k].w + ' ' + I.glos[k].d).indexOf(q) >= 0; }).map(function (k) {
      var g = I.glos[k];
      return '<dt>' + esc(g.w || k) + (g.a ? ' <small>' + esc(g.a) + (g.p ? ', pág. ' + esc(g.p) : '') + '</small>' : '') + '</dt><dd>' + fmt(g.d || '') + '</dd>';
    }).join('') + '</dl>';
  }
  // tid y sec (opcionales): abrir en ese tema y esa parte (desde una fila de la planilla)
  function abrirManual(desdeTurno, tid, sec) {
    if (desdeTurno && J && V.pantalla === 'turno') {
      if (J.modo === 'integradora') { capa('<div class="dlg"><p>' + esc(may1(lo('manual'))) + ' está cerrad' + ao('manual') + ' durante ' + esc(lo('integradora')) + '.</p><div class="acciones"><button class="btn pri" data-act="capa-cerrar">Entendido</button></div></div>'); return; }
      if (J.cur && J.cur.fase === 'resuelto') { V.manualTab = 'reglamento'; manual(tid || J.cur.it._tema, sec); return; }
      if (ES) {
        if (J.manual >= 1) { capa('<div class="dlg"><p>Ya abriste ' + esc(lo('manual')) + ' en esta ' + esc(min1(N.ventanilla)) + '. Se puede una sola vez.</p><div class="acciones"><button class="btn pri" data-act="capa-cerrar">Entendido</button></div></div>'); return; }
        confirmar(may1(lo('manual')) + ' se puede abrir **una sola vez** por ' + min1(N.ventanilla) + '. ¿L' + ao('manual') + ' abrís ahora?', 'Abrir', 'Mejor no', function () {
          J.manual += 1; (J.consultas || (J.consultas = [])).push(J.slot);
          render();
          V.manualTab = 'reglamento';
          manual(tid || (J.modo === 'tema' ? J.tema : null), sec);
        });
        return;
      }
      confirmar('Consultar ' + lo('manual') + ' te cuesta **' + TX.costo + '**' + (MZ ? ' (te quedan ' + Math.max(0, R.slots - J.slot) + ')' : ' del turno (ahora son las ' + hora(J.slot) + ')') + '. ¿L' + ao('manual') + ' abrís?', 'Abrir (' + TX.costoCorto + ')', 'Mejor no', function () {
        (J.consultas || (J.consultas = [])).push(J.slot);
        J.slot += 1; J.manual += 1;
        render();
        V.manualTab = 'reglamento';
        V.trasManual = function () { if (J && J.slot >= R.slots && V.pantalla === 'turno' && J.cur.fase !== 'resuelto') terminar('hora'); };
        manual(tid || (J.modo === 'tema' ? J.tema : null), sec);
      });
      return;
    }
    V.manualTab = V.manualTab || 'reglamento';
    manual(null);
  }
  function ajustes() {
    capa('<div class="hojam" role="dialog" aria-label="Ajustes"><div class="mhd"><b>Ajustes</b><button class="ib" data-act="capa-cerrar" aria-label="Cerrar">' + icon('x') + '</button></div><div class="mbody scroll">' +
      (window.SONIDO && SONIDO.disponible ? '<h4>Sonido</h4><p>La música y los efectos se arman en el momento: no se descarga nada.</p><div class="acciones sonido">' + botonesSonido() + '</div>' : '') +
      '<h4>Copia de seguridad</h4><p>Tu progreso queda en este dispositivo. Bajá una copia para no perderlo o para pasarlo a otro (del celular a la compu, por ejemplo).</p><div class="acciones"><button class="btn" data-act="exportar">Bajar copia</button><button class="btn" data-act="importar">Cargar copia</button></div><input type="file" accept=".json,application/json" data-in="importar" hidden>' +
      '<h4>Empezar de nuevo</h4><p>Borra todo el progreso de esta app.</p><div class="acciones"><button class="btn peligro" data-act="borrar">Borrar el progreso</button></div>' +
      '<h4>Sobre esta app</h4><p>' + esc(APP.nota || '') + '</p><p class="chico">Versión ' + esc(CURSO.version || '1.0.0') + ' · ' + esc((T.nombre || 'Aduana')) + '. Tipografías con licencia SIL OFL.</p></div></div>', 'velo-hoja');
  }
  function termino(k) {
    var g = I.glos[k]; if (!g) return;
    capa('<div class="dlg term"><h4>' + esc(g.w || k) + '</h4>' + (g.a ? '<small>' + esc(g.a) + (g.p ? ', pág. ' + esc(g.p) : '') + '</small>' : '') + '<p>' + fmt(g.d || '') + '</p><div class="acciones"><button class="btn pri" data-act="capa-cerrar">Cerrar</button></div></div>');
  }

  /* ───────────── acciones ───────────── */
  function empezarTema(tid) {
    var t = I.tema[tid];
    V.tema = tid; V.zona = t.zona; V.pag = 0; V.pagMax = 0;
    if (ES) {
      V.temaSel = tid; verTema(t);
      V.lec = lecturaArmar(t);
      // una lectura larga que quedó a medias se retoma en el tramo al que se había llegado
      var st = S.temas[tid];
      if (st && !st.leido && !st.ok && st.tr > 0) { var k0 = paginasTema(t).findIndex(function (pg) { return pg.tr === st.tr; }); if (k0 > 0) { V.pag = k0; V.pagMax = k0; } }
    }
    ir('boletin');
  }
  function abrirVentanilla() {
    var t = I.tema[V.tema];
    var st = S.temas[t.id] || (S.temas[t.id] = { intentos: 0 });
    st.leido = st.leido || Date.now();
    if (ES) t.conceptos.forEach(function (c) { marcarCon(c.id, 'l'); });
    guardar();
    nuevaJornada('tema', { tema: t.id, zona: t.zona });
    arrancar();
  }
  function arrancar() {
    presentar();
    ir('turno');
    if (J.modo === 'tema') (J.nuevos || []).forEach(function (ty) { if (!memoVisto(ty)) memo(ty); });
  }
  function continuar() {
    var p = siguientePaso();
    if (!p) { ir('inicio'); return; }
    if (p.tipo === 'tema' && ES) { verTema(p.tema); return ir('zona', { zona: p.zona.id, temaSel: p.tema.id }); }   // primero, el cartel del tema
    if (p.tipo === 'tema') return empezarTema(p.tema.id);
    if (p.tipo === 'integradora') return integradora(p.zona.id);
    return repasoFinal();
  }
  function integradora(zid) { V.zona = zid; V.tema = null; nuevaJornada('integradora', { zona: zid }); arrancar(); }
  function repasoZona(zid) { V.zona = zid; V.tema = null; nuevaJornada('zona', { zona: zid }); arrancar(); }
  function repasoFinal() { V.zona = null; V.tema = null; nuevaJornada('final', {}); arrancar(); }
  function repetir() {
    if (J.modo === 'tema') return empezarTema(J.tema);
    if (J.modo === 'integradora') return integradora(J.zona);
    if (J.modo === 'zona') return repasoZona(J.zona);
    return repasoFinal();
  }
  function volver() {
    if (layer.className === 'on') { if (V.pantalla === 'turno' && layer.querySelector('.memo')) return; cerrarCapa(); return; }
    if (V.pantalla === 'turno') {
      confirmar(TX.salir, 'Salir', TX.quedarse, function () { var z = J.zona, tj = J.modo === 'tema' ? J.tema : null; J = null; if (z) ir('zona', { zona: z, temaSel: tj }); else ir('inicio'); });
      return;
    }
    if (V.pantalla === 'mudo') {
      var sal = function () { if (V.zona) ir('zona', { temaSel: V.mudo && V.mudo.nivel === 'tema' ? V.mudo.id : null }); else ir('inicio'); };
      if (V.mudo && !V.mudo.fin && Object.keys(V.mudo.puestos).length) confirmar('¿Salir del mapa mudo? Lo que armaste hasta acá no se guarda.', 'Salir', 'Seguir armando', sal); else sal();
      return;
    }
    if (V.pantalla === 'boletin' || V.pantalla === 'parte') { if (V.zona) ir('zona', { temaSel: V.tema || null }); else ir('inicio'); return; }
    if (V.pantalla === 'zona' && ES && V.temaSel && I.tema[V.temaSel] && I.tema[V.temaSel].zona === V.zona) { V.temaSel = null; render(); return; }
    if (V.pantalla === 'zona' || V.pantalla === 'prologo') { ir('inicio'); return; }
  }
  function exportar() {
    var blob = new Blob([JSON.stringify({ app: APP.id, guardado: new Date().toISOString(), estado: S }, null, 1)], { type: 'application/json' });
    var a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = (APP.id || 'aduana') + '-progreso.json'; document.body.appendChild(a); a.click(); setTimeout(function () { URL.revokeObjectURL(a.href); a.remove(); }, 500);
  }
  function importar(file) {
    var fr = new FileReader();
    fr.onload = function () {
      try { var d = JSON.parse(fr.result); var e = d.estado || d; if (e.v !== 1) throw new Error('formato'); S = e; guardar(); cerrarCapa(); ir('inicio'); }
      catch (er) { capa('<div class="dlg"><p>No pude leer esa copia.</p><div class="acciones"><button class="btn pri" data-act="capa-cerrar">Cerrar</button></div></div>'); }
    };
    fr.readAsText(file);
  }

  function onClick(ev) {
    var b = ev.target.closest('[data-act]'); if (!b) return;
    var a = b.getAttribute('data-act');
    if (a === 'velo') { if (ev.target === b && !layer.querySelector('.memo')) cerrarCapa(); return; }
    if (b.disabled) return;
    var c = J && J.cur;
    if (/^(op|marca|hueco|hop|puerta|sug)$/.test(a)) sfx('tic');
    else if (/^(bol|pro)-(sig|ant)$/.test(a)) sfx('pagina');
    switch (a) {
      case 'sonido': var e = SONIDO.estado(), on = e.musica || e.efectos; SONIDO.musica(!on && e.hayMusica); SONIDO.efectos(!on); SONIDO.iniciar(); render(); break;
      case 'son-musica': SONIDO.musica(!SONIDO.estado().musica); b.parentNode.innerHTML = botonesSonido(); break;
      case 'son-efectos': SONIDO.efectos(!SONIDO.estado().efectos); b.parentNode.innerHTML = botonesSonido(); break;
      case 'continuar': cerrarCapa(); continuar(); break;
      case 'zona': ir('zona', { zona: b.getAttribute('data-z'), temaSel: null }); break;
      case 'mapa-zona': sfx('tic'); cerrarCapa(); ir('zona', { zona: b.getAttribute('data-z'), temaSel: null }); break;
      case 'tema-ronda': V.tema = b.getAttribute('data-t'); V.zona = I.tema[V.tema].zona; V.temaSel = V.tema; abrirVentanilla(); break;
      case 'tema': empezarTema(b.getAttribute('data-t')); break;
      case 'integradora': integradora(b.getAttribute('data-z')); break;
      case 'repaso-zona': repasoZona(b.getAttribute('data-z')); break;
      case 'final': repasoFinal(); break;
      case 'volver': volver(); break;
      case 'a-zona': if (J && J.zona) ir('zona', { zona: J.zona, temaSel: J.modo === 'tema' ? J.tema : null }); else ir('inicio'); break;
      case 'repetir': repetir(); break;
      case 'comojugar': ir('prologo', { prologo: 0 }); break;
      case 'pro-sig': V.prologo++; render(); break;
      case 'pro-ant': V.prologo = Math.max(0, V.prologo - 1); render(); break;
      case 'pro-saltar': case 'pro-fin':
        var primera = !S.prologo; S.prologo = Date.now(); guardar(); ir('inicio');
        if (primera && !memoVisto('bienvenida')) memo('bienvenida');
        break;
      case 'bol-sig': V.pag++; render(); app.querySelector('.scroll').scrollTop = 0; break;
      case 'bol-ant': V.pag = Math.max(0, V.pag - 1); render(); break;
      case 'bol-abrir': archivarLectura(abrirVentanilla); break;
      case 'bol-ir': V.pag = +b.getAttribute('data-pag') || 0; render(); var bs = app.querySelector('main.scroll'); if (bs) bs.scrollTop = 0; break;
      case 'ver-fila': verFila(b.getAttribute('data-id')); break;
      case 'chk-vf': lecResponder(b.getAttribute('data-id'), +b.getAttribute('data-v')); break;
      case 'chk-op': lecResponder(b.getAttribute('data-id'), +b.getAttribute('data-k')); break;
      // el mapa: un tema acerca la vista (o la aleja, si ya estaba abierto); el centro muestra toda la unidad
      case 'mapa-tema': var mt = I.tema[b.getAttribute('data-t')]; if (mt) { sfx('tic'); verTema(mt); ir('zona', { zona: mt.zona, temaSel: mt.id }); } break;
      case 'mapa-todo': sfx('tic'); V.mapaVer = V.mapaAb ? 'todo' : null; render(); break;
      case 'ficha': sfx('pagina'); abrirFicha(b.getAttribute('data-c')); break;
      // el mapa mudo
      case 'mudo': cerrarCapa(); mudoAbrir(b.getAttribute('data-n'), b.getAttribute('data-id') || ''); break;
      case 'mudo-sug': mudoElegir(b.getAttribute('data-id')); break;
      case 'mudo-pista': mudoPedirPista(b.getAttribute('data-k')); break;
      case 'mudo-mostrar': mudoMostrar(b.getAttribute('data-k')); break;
      case 'mudo-rendir': confirmar('¿Terminar y ver los que faltan? Cuentan como que no salieron.', 'Terminar', 'Seguir armando', mudoRendir); break;
      case 'mudo-tab': if (V.mudo) { V.mudo.tab = +b.getAttribute('data-k'); V.mudo.pista = null; sfx('tic'); render(); } break;
      case 'mudo-otra': if (V.mudo) mudoAbrir(V.mudo.nivel, V.mudo.id); break;
      case 'mudo-salir': volver(); break;
      case 'ficha-leer': cerrarCapa(); V.manualTab = 'reglamento'; manual(b.getAttribute('data-t')); break;
      case 'planilla': sfx('pagina'); abrirPlanilla(); break;
      case 'manual': abrirManual(V.pantalla === 'turno'); break;
      case 'man-tab': V.manualTab = b.getAttribute('data-tab'); manual(V.manualTema); break;
      case 'man-tema': manual(b.getAttribute('data-t')); break;
      case 'man-indice': manual(null); break;
      case 'ver-regla': V.manualTab = 'reglamento'; manual(c.it._tema); break;
      case 'ajustes': ajustes(); break;
      case 'plano': sfx('pagina'); abrirPlano(b.getAttribute('data-z') || (J && J.zona) || V.zona); break;
      case 'capa-cerrar': cerrarCapa(); break;
      case 'confirmar': var fn = V.confirmar; V.confirmar = null; cerrarCapa(); if (fn) fn(); break;
      case 'memo-ok': memoOk(); break;
      case 'term': termino(b.getAttribute('data-k')); break;
      case 'exportar': exportar(); break;
      case 'importar': var inp = layer.querySelector('[data-in="importar"]'); if (inp) inp.click(); break;
      case 'borrar': confirmar('¿Borrar todo el progreso? No se puede deshacer.', 'Borrar', 'Cancelar', function () { S = nuevo(); guardar(); J = null; ir('inicio'); }, true); break;
      // ventanilla
      case 'op': c.sel = +b.getAttribute('data-k'); render(); break;
      case 'sug':
        if (c.it.ty === 'pregunta') { c.sel = b.getAttribute('data-id'); c.txt = b.textContent; }
        else { var hu = c.huecos[c.activo]; hu.gsel = b.getAttribute('data-id'); hu.txt = b.textContent; avanzarHueco(c); }
        render(); break;
      case 'responder': resolver('responder'); break;
      case 'marca': var k = b.getAttribute('data-k'); k = c.it.ty === 'afirmacion' ? +k : k; c.marca = c.marca === k ? null : k; render(); break;
      case 'aprobar': resolver('aprobar'); break;
      case 'rechazar': resolver('rechazar'); break;
      case 'hueco': c.activo = +b.getAttribute('data-k'); render(); break;
      case 'hop': c.huecos[c.activo].sel = +b.getAttribute('data-k'); avanzarHueco(c); render(); break;
      case 'sellar': resolver('sellar'); break;
      case 'puerta': c.sel = b.getAttribute('data-id'); render(); break;
      case 'derivar': resolver('derivar'); break;
      case 'siguiente': siguiente(); break;
    }
  }
  // en la compu: Enter = el botón principal; A/R (o las iniciales de los sellos) = sellar; 1-9 = opciones y
  // puertas; M = manual; flechas = páginas del boletín y del prólogo; Esc = cerrar o volver
  function visible(el) { return !!el && !el.disabled && el.getClientRects().length > 0; }
  function tocar(sel, raiz) {
    var els = (raiz || app).querySelectorAll(sel);
    for (var i = 0; i < els.length; i++) if (visible(els[i])) { els[i].click(); return true; }
    return false;
  }
  function onKey(ev) {
    if (ev.ctrlKey || ev.metaKey || ev.altKey || ev.isComposing) return;
    var t = ev.target, k = ev.key, campo = t && /^(INPUT|TEXTAREA|SELECT)$/.test(t.tagName), capaOn = layer.className === 'on';
    var hecho = function () { ev.preventDefault(); };
    if (k === 'Escape') {
      if (campo) t.blur();
      if (capaOn ? !layer.querySelector('.memo') : V.pantalla !== 'turno') { volver(); hecho(); }
      return;
    }
    if (campo && k === 'Enter' && t.getAttribute('data-in') === 'mudo') { var s1 = app.querySelector('.mudo .sug [data-act="mudo-sug"]'); if (s1) { s1.click(); hecho(); } return; }
    if (campo) return;
    var raiz = capaOn ? layer : app;
    if (k === 'Enter') {
      if (t && t.tagName === 'BUTTON' && raiz.contains(t)) return;      // el botón con foco responde solo
      if (tocar('.btn.pri:not(.peligro)', raiz)) hecho();
      return;
    }
    if (capaOn) return;
    var key = k.length === 1 ? norm(k) : '';
    if (V.pantalla === 'turno' && J && J.cur && J.cur.fase !== 'resuelto') {
      if (key === TECLA.aprobar && tocar('[data-act="aprobar"]')) return hecho();
      if (key === TECLA.rechazar && tocar('[data-act="rechazar"]')) return hecho();
      if (/^[1-9]$/.test(k)) {
        var ops = [].filter.call(app.querySelectorAll('.desk [data-act="op"], .desk [data-act="hop"], .desk [data-act="puerta"]'), visible);
        if (ops[+k - 1]) { ops[+k - 1].click(); hecho(); }
        return;
      }
    }
    if (ES && V.pantalla === 'boletin') {
      if (key === TECLA.aprobar && tocar('.chk [data-v="1"]')) return hecho();
      if (key === TECLA.rechazar && tocar('.chk [data-v="0"]')) return hecho();
      if (/^[1-9]$/.test(k)) { var cs = [].filter.call(app.querySelectorAll('.chk [data-act="chk-op"]'), visible); if (cs[+k - 1]) { cs[+k - 1].click(); hecho(); } return; }
    }
    if (key === 'm' && tocar('#top [data-act="manual"]')) return hecho();
    if (k === 'ArrowRight' && tocar('[data-act="bol-sig"], [data-act="pro-sig"]')) return hecho();
    if (k === 'ArrowLeft' && tocar('[data-act="bol-ant"], [data-act="pro-ant"]')) return hecho();
  }
  function avanzarHueco(c) {
    for (var k = 1; k <= c.huecos.length; k++) { var j = (c.activo + k) % c.huecos.length, h = c.huecos[j]; if (h.g ? !h.gsel : h.sel === null) { c.activo = j; return; } }
  }
  function onInput(ev) {
    var el = ev.target, t = el.getAttribute('data-in');
    if (t === 'glos' && J && J.cur) {
      var c = J.cur;
      if (c.it.ty === 'pregunta') { c.txt = el.value; c.sel = null; } else { var hu = c.huecos[c.activo]; hu.txt = el.value; hu.gsel = null; }
      var box = el.parentNode.querySelector('.sug'); if (box) box.innerHTML = sugerencias(el.value, null);
      var bt = app.querySelector('[data-act="responder"], [data-act="sellar"]'); if (bt) bt.disabled = true;
    } else if (t === 'mudo' && V.mudo) {
      V.mudo.txt = el.value;
      var bx = el.parentNode.querySelector('.sug'); if (bx) bx.innerHTML = mudoSug(el.value);
    } else if (t === 'buscar-glos') {
      V.buscarGlos = el.value;
      var body = layer.querySelector('.mbody'); if (body) { body.innerHTML = glosarioHTML(); var bi = body.querySelector('[data-in="buscar-glos"]'); if (bi) { bi.focus(); bi.setSelectionRange(el.value.length, el.value.length); } }
    }
  }
  function onChange(ev) { var el = ev.target; if (el.getAttribute('data-in') === 'importar' && el.files && el.files[0]) importar(el.files[0]); }
  function afterTurno() {
    var d = app.querySelector('.desk');
    if (d && J && J.cur && J.cur.fase === 'resuelto') { var dv = d.querySelector('.dev'); if (dv) setTimeout(function () { dv.scrollIntoView({ block: 'nearest', behavior: 'smooth' }); }, 60); }
    else if (d && J && J.cur && J.cur.fase === 'atiende' && V.ultimoDesk !== J.cur.id) { d.scrollTop = 0; V.ultimoDesk = J.cur.id; }
    if (MZ) animarCriatura();
  }
  // la mazmorra: la escena sigue en pantalla mientras dura la criatura; acá se le pone la vida que le queda y se
  // anima lo que pasó (golpe, zarpazo, cae, se escapa), una sola vez por respuesta
  function animarCriatura() {
    var sc = app.querySelector('.scene'), c = J && J.cur, e = J && J.e;
    if (!sc || !c || !e) return;
    var bar = sc.querySelector('.vidacr');
    if (bar) { [].forEach.call(bar.children, function (p, k) { p.className = k < e.vida ? 'on' : ''; }); bar.setAttribute('aria-valuenow', e.vida); }
    if (c.fase !== 'resuelto') { var cr0 = sc.querySelector('.cria'); if (cr0 && e.k > 0) cr0.classList.remove('golpe', 'ataca'); return; }
    if (c.animada) return;
    c.animada = true;
    var g = sc.querySelector('.globo'); if (g) g.parentNode.removeChild(g);
    var cr = sc.querySelector('.cria'); if (!cr || !c.anim) return;
    cr.classList.remove('entra', 'golpe', 'ataca', 'cae', 'huye'); void cr.offsetWidth;
    c.anim.split(' ').forEach(function (a) { cr.classList.add(a); });
    if (/ataca/.test(c.anim)) { sc.classList.remove('herido'); void sc.offsetWidth; sc.classList.add('herido'); }
    if (e.fin) { var pl = sc.querySelector('.plano-mini'); if (pl) { var z = I.zona[J.zona] || (I.concepto[e.c] && I.zona[I.concepto[e.c].zona]); if (z) pl.innerHTML = planoSVG(z, e.c); } }
  }

  /* ───────────── arranque ───────────── */
  function cargarZonas(done) {
    var files = (CURSO.zonas || []).filter(function (z) { return z.file && !(CURSO.data || {})[z.id]; }).map(function (z) { return z.file; });
    CURSO.data = CURSO.data || {};
    if (!CURSO.addZona) CURSO.addZona = function (d) { CURSO.data[d.id] = d; };
    var n = files.length; if (!n) return done();
    files.forEach(function (f) {
      var s = document.createElement('script'); s.src = f;
      s.onload = s.onerror = function () { if (--n === 0) done(); };
      document.body.appendChild(s);
    });
  }
  function boot() {
    app = document.getElementById('app'); layer = document.getElementById('layer');
    cargar();
    indexar();
    if (ES) document.documentElement.classList.add('estudio');
    app.addEventListener('click', onClick); layer.addEventListener('click', onClick);
    app.addEventListener('input', onInput); layer.addEventListener('input', onInput); layer.addEventListener('change', onChange);
    document.addEventListener('keydown', onKey);
    // los navegadores dejan sonar solo después de un gesto de quien juega
    ['pointerdown', 'touchend', 'click', 'keydown'].forEach(function (n) { document.addEventListener(n, function () { if (window.SONIDO) SONIDO.iniciar(); }, true); });
    window.addEventListener('popstate', function () { volver(); try { history.pushState({ p: V.pantalla }, ''); } catch (e) { /* */ } });
    // al cambiar el tamaño (o girar el celular): el tope del papel se vuelve a medir y, si cambia el armado, se redibuja
    var armado = conCostado(), espera = 0;
    window.addEventListener('resize', function () {
      cancelAnimationFrame(espera);
      espera = requestAnimationFrame(function () { if (conCostado() !== armado) { armado = conCostado(); if (layer.className !== 'on') render(); } ajustarPapel(); if (ES) mapaAnimar(); });
    });
    try { history.replaceState({ p: 'inicio' }, ''); history.pushState({ p: 'inicio' }, ''); } catch (e) { /* */ }
    if (!S.prologo) { V.pantalla = 'prologo'; V.prologo = 0; }
    render();
    if ('serviceWorker' in navigator && /^https?:/.test(location.protocol)) navigator.serviceWorker.register('sw.js').catch(function () { /* sin conexión */ });
  }

  /* ganchos para las pruebas (probar.py) */
  window.__aduana = {
    S: function () { return S; }, I: function () { return I; }, J: function () { return J; }, V: function () { return V; }, R: R,
    pantalla: function () { return V.pantalla; },
    // responde el encuentro actual bien (true) o mal (false)
    responder: function (bien) {
      var c = J.cur, it = c.it;
      if (it.ty === 'pregunta') {
        if (c.modoG) { var cc = I.candidatos.filter(function (x) { return x.ids.indexOf('g:' + it.k) >= 0 || x.ids.indexOf('c:' + it.k) >= 0; })[0]; c.sel = bien && cc ? cc.id : 'x:nada'; c.txt = bien && cc ? cc.w : 'nada'; }
        else c.sel = it.o.findIndex(function (o) { return star(o) === bien; });
        resolver('responder');
      } else if (it.ty === 'afirmacion' || it.ty === 'papeles') {
        var falsa = esFalsa(it), obj = null;
        if (it.ty === 'afirmacion') obj = it.s.findIndex(star);
        else ['a', 'b'].forEach(function (d) { (it[d].campos || []).forEach(function (cp, k) { if (star(cp[1])) obj = d + k; }); });
        if (falsa) { if (bien) { c.marca = obj; resolver('rechazar'); } else resolver('aprobar'); }
        else { if (bien) resolver('aprobar'); else { c.marca = it.ty === 'afirmacion' ? it.s.findIndex(function (x) { return !fijo(x); }) : (it.a && it.a.fijo ? 'b0' : 'a0'); resolver('rechazar'); } }
      } else if (it.ty === 'formulario') {
        c.huecos.forEach(function (hu, k) {
          if (hu.g) { var hc = I.candidatos.filter(function (x) { return x.ids.indexOf('g:' + hu.g) >= 0 || x.ids.indexOf('c:' + hu.g) >= 0; })[0]; hu.gsel = bien && hc ? hc.id : 'x:nada'; hu.txt = bien && hc ? hc.w : 'nada'; }
          else hu.sel = it.b[k].findIndex(function (o) { return star(o) === bien; });
        });
        resolver('sellar');
      } else if (it.ty === 'caso') {
        c.sel = bien ? it.puerta : (it.puertas.filter(function (p) { return p !== it.puerta; })[0]);
        resolver('derivar');
      }
    },
    siguiente: function () { siguiente(); },
    // Estudio: responde bien (true) o mal (false) las preguntas de la página de lectura que está en pantalla
    lectura: function (bien) {
      var t = I.tema[V.tema], n = 0; if (!t || !V.lec || V.pantalla !== 'boletin') return 0;
      for (var g = 0; g < 6; g++) {
        var pags = lecPaginas(t), pg = pags[Math.min(V.pag, pags.length - 1)], ch = pg && pg.checks.filter(function (x) { return !V.lec.resp[x.id]; })[0];
        if (!ch) break;
        lecResponder(ch.id, ch.kind === 'vf' ? (ch.verdad === bien ? 1 : 0) : ch.o.findIndex(function (o) { return star(o) === bien; }));
        n++;
      }
      return n;
    },
    mudo: function () { return V.mudo; }, mudoAbrir: mudoAbrir, mudoAbierto: mudoAbierto, mudoPista: mudoPedirPista, mudoMostrar: mudoMostrar, mudoRendir: mudoRendir, mudoMejor: mudoMejor,
    // escribe y elige el nombre de un lugar (k: concepto o tema); con un nombre de otro lugar, no cae
    mudoPoner: function (k) { var pref = V.mudo.nivel === 'tema' ? 'c:' : 't:', x = I.candidatosM.filter(function (c) { return c.ids.indexOf(pref + k) >= 0; })[0]; if (x) mudoElegir(x.id); return !!x; },
    lec: function () { return V.lec; }, paginasLectura: function () { var t = I.tema[V.tema]; return t && V.lec ? lecPaginas(t).length : 0; },
    ficha: function (cid) { abrirFicha(cid); }, estudio: ES,
    ir: function (p, o) { ir(p, o); },
    empezarTema: empezarTema, abrirVentanilla: abrirVentanilla, integradora: integradora, repasoFinal: repasoFinal, repasoZona: repasoZona,
    memos: function () { return colaMemos.length; }, cerrarMemos: function () { while (colaMemos.length) memoOk(); },
    manual: function () { abrirManual(V.pantalla === 'turno'); }, confirmar: function () { var fn = V.confirmar; V.confirmar = null; cerrarCapa(); if (fn) fn(); },
    cerrarCapa: cerrarCapa, volver: volver, tipos: tiposDesbloqueados, presentados: tiposPresentados,
    textos: function () {
      var z = I.zonas[0] || { num: 1, i: 0, id: '' }, m = {}, g = {};
      Object.keys(MEMO).forEach(function (k) { m[k] = memoTexto(k, z); });
      Object.keys(GUIA).forEach(function (k) { g[k] = GUIA[k](); });
      return { prologo: paginasPrologo(), memos: m, guias: g, mentirosos: MENT, roles: ROL };
    }
  };

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', function () { cargarZonas(boot); });
  else cargarZonas(boot);
})();
