/* OVO · «El Puesto de Destinos». Un puesto de control distópico: la Ciudad está partida en sectores y desde la
   Reforma cada ciudadano elige su destino, pero lo que declara se coteja con el Reglamento (el apunte).
   La escena es la cabina que generó la persona (img/escena/abierta y cerrada, con los carteles pasados al
   castellano); colores y letras salen de esas imágenes: hormigón, óxido, tubo fluorescente y el rojo del sello. */
CURSO.tema = {
  nombre: 'El Puesto de Destinos',
  idea: 'Un puesto de control distópico: nadie cruza de sector sin declarar, y lo que declara se coteja con el Reglamento. Cada sector es una unidad.',
  app: { nombre: 'OVO · Destinos', descripcion: 'Estudiá OVO atendiendo la ventanilla 7 del Puesto de Destinos: cada sector es una unidad y cada turno, un tema.' },
  estilo: 'pixel',
  colores: {
    fondo: '#0d0e0d', panel: '#161816', relieve: '#1e201e',
    piedra: ['#141614', '#2b2e2b', '#40443f', '#5d6159', '#7c8076'],
    texto: ['#ecebdf', '#d2d1c2', '#a6a698', '#7f8074'],
    acento: ['#2b1d14', '#5c3d28', '#9a6a43', '#c99566', '#ebcda8'],
    peligro: ['#2a0c0b', '#5a1714', '#9c2b24', '#cf5246', '#ef968b'],
    fuego: ['#c9b26a', '#e8d99a', '#fbf6e4'],
    bien: ['#0f1d18', '#3b6a57', '#a3cdb9'],
    duda: ['#2a210b', '#8c7334', '#e8c46c'],
    cielo: ['#0b0c0b', '#111211', '#171917', '#1d201d', '#242724']
  },
  zonas: {
    z1: ['#10161f', '#1f2c3d', '#3a5170', '#8fa6c4'],
    z2: ['#24160e', '#4c2e1c', '#8a5634', '#d1a07c'],
    z3: ['#0f1a16', '#1f3a30', '#3d6b58', '#8fbfa6'],
    z4: ['#1a1420', '#36293f', '#66507a', '#b19cc4']
  },
  fuentes: {
    titulo: { familia: 'Share Tech Mono', archivo: 'share-tech-mono', pesos: [400] },
    interfaz: { familia: 'Pixelify Sans', archivo: 'pixelify-sans', pesos: [400, 600] },
    lectura: { familia: 'IBM Plex Serif', archivo: 'ibm-plex-serif', pesos: [400, 600], cursiva: true },
    sello: { familia: 'Saira Stencil One', archivo: 'saira-stencil-one', pesos: [400] }
  },
  // la cabina (fracciones de la imagen: izquierda, arriba, derecha, abajo): la ventanilla donde aparece el viajero,
  // la persiana que sube y baja, el tubo que brilla; alto: el viajero respecto de la ventanilla (más de 1 lo agranda
  // y la cintura queda detrás del alféizar); luz: 'parpadeo' (el tubo falla de a ratos)
  // el hueco de la ventanilla está pintado de negro (retratos.py interior) y los viajeros conservan su fondo negro:
  // salen de la oscuridad sin bordes de recorte
  // haz: una luz fría de afuera, desde arriba, y un resplandor del piso, para que el negro tenga espacio
  escena: { ventana: [0.164, 0.201, 0.838, 0.815], persiana: [0.17, 0.215, 0.83, 0.835], tubo: [0.33, 0.038, 0.675, 0.066], alto: 1.1, luz: 'parpadeo', polvo: false,
            haz: { color: '#cfd9e2', fuerza: 0.42 } },
  // la ciudad de noche: colchones de sintetizador, bronces lentos, campanas lejanas, lluvia y el zumbido del tubo
  sonido: { musica: 'neon', volumen: 0.8 },
  lore: {
    puesto: 'El Puesto de Destinos',
    cargo: 'Ventanilla 7',
    autoridad: 'El Ministerio de Destinos',
    prologo: [
      'La Ciudad está partida en sectores y nadie cruza de uno a otro sin pasar por un puesto. Te asignaron la ventanilla 7 del Puesto de Destinos.',
      'Durante años el Ministerio asignó los destinos. Desde la Reforma, cada ciudadano elige el suyo, pero tiene que declararlo, y lo que declara se coteja con el Reglamento. Algunos declaran bien; otros falsifican firmas, confunden conceptos o cambian un dato.',
      'Cada tanto pasa un supervisor del Ministerio: no viene a cruzar, viene a preguntarte por el Reglamento y anota lo que respondés. Y llegan custodios con alguien retenido en el cruce: te cuentan su caso y vos decidís a qué compuerta va.'
    ],
    roles: {
      pasan: { nombre: 'Ciudadanos', uno: 'un ciudadano', saludo: ['Mi declaración.', 'Vengo a cruzar de sector.', 'Tengo todo en regla. Creo.', 'Me dijeron que pase por acá.'] },
      consultan: { nombre: 'Supervisores', uno: 'un supervisor', saludo: ['Control del Ministerio. Una pregunta.', 'Supervisión de rutina. Responda.', 'Veamos cuánto sabe del Reglamento.', 'Una pregunta y sigo mi ronda.'] },
      casos: { nombre: 'Custodios', uno: 'un custodio', saludo: ['Traigo a esta persona. ¿A qué compuerta va?', 'Retención en el cruce. Le cuento el caso.', 'No sé adónde va. Usted decide.', 'Otra retención. Escuche el caso.'] }
    },
    mentirosos: { firma: 'falsificador de firmas', concepto: 'desviado', dato: 'adulterador' },
    mentirososPlural: { firma: 'falsificadores de firmas', concepto: 'desviados', dato: 'adulteradores' },
    nombres: { zona: 'Sector', jornada: 'Turno', confianza: 'Confianza', integradora: 'Auditoría', permiso: 'Habilitación', manual: 'Reglamento', boletin: 'Circular', puerta: 'Compuerta', aprobar: 'Aprobado', rechazar: 'Denegado', glosario: 'Glosario', repasoFinal: 'Inspección general', ventanilla: 'ventanilla 7' },
    generos: { zona: 'm', jornada: 'm', confianza: 'f', integradora: 'f', permiso: 'f', manual: 'm', boletin: 'f', puerta: 'f', ventanilla: 'f', repasoFinal: 'f' },
    plurales: { permiso: 'habilitaciones', repasoFinal: 'inspecciones generales', ventanilla: 'ventanillas' },
    memos: {
      caso: 'A partir de hoy llegan custodios con alguien retenido en el cruce. Leé su caso y mandá a esa persona a la compuerta del concepto que corresponde.',
      degradacion: 'Tu confianza llegó a cero. El Ministerio te suspende por hoy: repetís el turno desde la circular.'
    }
  }
};
