/* Red conceptual de cada mundo: idea central → zonas (ideas secundarias) → conceptos.
   Cada concepto agrupa uno o más bloques de tarjetas de content/unidadN.js.
   También: cartas de autor (sus conceptos principales), reliquias y jefes. */
OVO.map = {
  u1: {
    roman: 'I',
    idea: 'Elegir es un problema subjetivo y social a la vez',
    zones: [
      { id: 'u1-ovo', name: 'Qué es la OVO', emb: 'signpost', color: 'red',
        idea: 'Un campo especializado: acompaña a quien elige, sin elegir por él.',
        concepts: [
          { id: 'c-ovo', name: 'Qué es la OVO', short: 'Qué es la OVO', blocks: ['cib-1'] },
          { id: 'c-campos', name: 'Los tres campos', short: 'Tres campos', blocks: ['cib-2', 'cib-3'] },
          { id: 'c-complejidad', name: 'Complejidad y posición ética', short: 'Complejidad y ética', blocks: ['cib-4'] },
          { id: 'c-historia', name: 'Del examen al proceso', short: 'Del examen al proceso', blocks: ['lb-1', 'lb-2'] },
          { id: 'c-modalidades', name: 'Actuarial y clínica', short: 'Actuarial y clínica', blocks: ['lb-3'] },
          { id: 'c-metodo', name: 'Enfoque y método', short: 'Enfoque y método', blocks: ['lb-4', 'lb-10'] }
        ] },
      { id: 'u1-eleccion', name: 'Cómo se elige', emb: 'stairs', color: 'ame',
        idea: 'Elegir es un proceso ligado a la identidad, y elegir es renunciar.',
        concepts: [
          { id: 'c-proceso', name: 'La elección como proceso', short: 'Un proceso', blocks: ['lb-5', 'lb-6'] },
          { id: 'c-periodos', name: 'Los períodos de la elección', short: 'Períodos', blocks: ['lb-7'] },
          { id: 'c-duelo', name: 'Adolescencia, identidad y duelo', short: 'Identidad y duelo', blocks: ['lb-8'] },
          { id: 'c-patologias', name: 'Patologías de la identidad', short: 'Patologías', blocks: ['lb-9'] },
          { id: 'c-acto', name: 'Proceso y acto', short: 'Proceso y acto', blocks: ['ras-2'] }
        ] },
      { id: 'u1-vocacion', name: 'Vocación y lo vocacional', emb: 'horizon', color: 'azu',
        idea: 'La vocación no se descubre: es un horizonte. Y lo vocacional es un campo.',
        concepts: [
          { id: 'c-vocacion', name: 'Qué es la vocación', short: 'La vocación', blocks: ['ras-1'] },
          { id: 'c-campo', name: 'Lo vocacional es un campo', short: 'Un campo', blocks: ['ras-3'] },
          { id: 'c-critico', name: 'El paradigma crítico', short: 'Paradigma crítico', blocks: ['ras-4'] },
          { id: 'c-incertidumbre', name: 'Elegir en la incertidumbre', short: 'Incertidumbre', blocks: ['ras-5'] }
        ] },
      { id: 'u1-sujetos', name: 'Quiénes eligen', emb: 'candles', color: 'ver',
        idea: 'Cada sujeto elige desde su lugar: la OV escucha más allá del diagnóstico y de la exclusión.',
        concepts: [
          { id: 'c-deseante', name: 'Sujeto deseante y veredictos', short: 'Sujeto deseante', blocks: ['roc-1', 'roc-2'] },
          { id: 'c-seis', name: 'Seis puntos de la OV', short: 'Seis puntos', blocks: ['roc-3'] },
          { id: 'c-intelectual', name: 'OV con compromiso intelectual', short: 'Compromiso intelectual', blocks: ['roc-4'] },
          { id: 'c-autonomia', name: 'La pregunta y la autonomía', short: 'Pregunta y autonomía', blocks: ['roc-5', 'roc-6'] },
          { id: 'c-desafiliados', name: 'Jóvenes desafiliados', short: 'Desafiliados', blocks: ['sua-1'] },
          { id: 'c-espera', name: 'Sujeto de derechos y saber esperar', short: 'Saber esperar', blocks: ['sua-2'] },
          { id: 'c-multiplicidad', name: 'Lógica de la multiplicidad', short: 'Multiplicidad', blocks: ['gul-1'] },
          { id: 'c-impensables', name: 'Impensables y deconstrucción', short: 'Impensables', blocks: ['gul-2'] }
        ] }
    ]
  },
  u2: {
    roman: 'II',
    idea: 'Nadie elige solo ni en el vacío',
    zones: [
      { id: 'u2-familia', name: 'La familia', emb: 'tree', color: 'red',
        idea: 'Se elige desde una familia, que transmite mandatos, a veces encubiertos.',
        concepts: [
          { id: 'c-disfuncion', name: 'Disfunción y paradoja', short: 'Disfunción y paradoja', blocks: ['rm-1', 'rm-2'] },
          { id: 'c-mandato', name: 'El mandato histórico', short: 'Mandato histórico', blocks: ['rm-3'] },
          { id: 'c-contradiccion', name: 'De la paradoja a la contradicción', short: 'Hacia la contradicción', blocks: ['rm-4'] },
          { id: 'c-reproduccion', name: 'Reproducción social', short: 'Reproducción social', blocks: ['mer-1', 'mer-2'] },
          { id: 'c-genero', name: 'Vocación, homología y género', short: 'Homología y género', blocks: ['mer-3'] },
          { id: 'c-encubierto', name: 'El mandato encubierto', short: 'Mandato encubierto', blocks: ['mer-4'] }
        ] },
      { id: 'u2-tiempo', name: 'El tiempo', emb: 'hourglass', color: 'ame',
        idea: 'Se decide antes de estar listo, y nadie puede garantizar el resultado.',
        concepts: [
          { id: 'c-deseo', name: 'El tiempo del deseo', short: 'Tiempo del deseo', blocks: ['fer-1'] },
          { id: 'c-paradojat', name: 'Paradoja temporal', short: 'Paradoja temporal', blocks: ['fer-2'] },
          { id: 'c-prematura', name: 'Toda decisión es prematura', short: 'Decisión prematura', blocks: ['fer-3'] },
          { id: 'c-dislocacion', name: 'Dislocación del tiempo', short: 'Dislocación', blocks: ['fer-4'] },
          { id: 'c-urgencia', name: 'Urgencia de la demanda', short: 'Urgencia', blocks: ['fer-6'] },
          { id: 'c-garantias', name: 'Garantías o ayuda', short: 'Garantías o ayuda', blocks: ['fer-5', 'fer-7'] }
        ] },
      { id: 'u2-edad', name: 'La edad', emb: 'sprout', color: 'ver',
        idea: 'Se elige durante toda la vida: también al jubilarse.',
        concepts: [
          { id: 'c-envejecimiento', name: 'Cómo entender el envejecimiento', short: 'Envejecimiento', blocks: ['puz-1'] },
          { id: 'c-paradigmas', name: 'Dos paradigmas de la vejez', short: 'Dos paradigmas', blocks: ['puz-2'] },
          { id: 'c-jubilacion', name: 'Jubilación, género y decisión', short: 'Jubilación', blocks: ['puz-3'] },
          { id: 'c-subjetivante', name: 'La OV como experiencia subjetivante', short: 'OV subjetivante', blocks: ['puz-4'] },
          { id: 'c-orientabilidad', name: 'Orientabilidad y encuadre', short: 'Orientabilidad', blocks: ['cia-1'] },
          { id: 'c-encuentros', name: 'Los encuentros del programa', short: 'El programa', blocks: ['cia-2'] }
        ] }
    ]
  },
  u3: {
    roman: 'III',
    idea: 'El instrumento es la propia persona del orientador',
    zones: [
      { id: 'u3-identidad', name: 'La identidad del orientador', emb: 'mask', color: 'red',
        idea: 'Su mundo interno entra en la tarea: lo decisivo es la claridad con que lo percibe.',
        concepts: [
          { id: 'c-hipotesis', name: 'Las cuatro hipótesis', short: 'Cuatro hipótesis', blocks: ['boh-1', 'boh-2'] },
          { id: 'c-disociacion', name: 'Disociación instrumental', short: 'Disociación', blocks: ['boh-3'] },
          { id: 'c-encuadre', name: 'El encuadre', short: 'El encuadre', blocks: ['boh-4'] },
          { id: 'c-reparacion', name: 'Reparación', short: 'Reparación', blocks: ['boh-5'] },
          { id: 'c-vinculos', name: 'Vínculos patológicos', short: 'Vínculos patológicos', blocks: ['boh-6'] },
          { id: 'c-omnipotencia', name: 'Identidad y omnipotencia', short: 'Omnipotencia', blocks: ['boh-7'] }
        ] },
      { id: 'u3-rol', name: 'Sensibilidad y rol', emb: 'eye', color: 'azu',
        idea: 'Antes que la técnica, el deseo de estar ahí con el otro.',
        concepts: [
          { id: 'c-sensibilidad', name: 'Sensibilidad antes que capacitación', short: 'Sensibilidad', blocks: ['r3-1'] },
          { id: 'c-mirar', name: 'Una posición de escucha', short: 'Aprender a mirar', blocks: ['r3-2'] },
          { id: 'c-tarea', name: 'La tarea no se agota al decidir', short: 'Tarea colectiva', blocks: ['r3-3'] }
        ] },
      { id: 'u3-etica', name: 'La posición ética', emb: 'scale', color: 'ver',
        idea: 'No neutral, sin garantías ni consejos, comprometida con superar las injusticias.',
        concepts: [
          { id: 'c-compromiso', name: 'Compromiso contra las injusticias', short: 'Compromiso', blocks: ['eti-1'] },
          { id: 'c-converge', name: 'Lo que converge en la ética', short: 'Lo que converge', blocks: ['eti-2'] }
        ] }
    ]
  },
  u4: {
    roman: 'IV',
    idea: 'En el centro, la entrevista y la escucha',
    zones: [
      { id: 'u4-entrevista', name: 'La entrevista', emb: 'talk', color: 'red',
        idea: 'El centro del proceso: escuchar sin ocupar el lugar del que sabe.',
        concepts: [
          { id: 'c-entrevista', name: 'La entrevista en OV', short: 'La entrevista', blocks: ['ent-1'] },
          { id: 'c-oraculo', name: 'El consultante y el oráculo', short: 'El oráculo', blocks: ['cer-1'] },
          { id: 'c-intervencion', name: 'La intervención psicológica', short: 'Intervención', blocks: ['cer-2'] },
          { id: 'c-posicion', name: 'La posición del orientador', short: 'Posición', blocks: ['cer-6'] },
          { id: 'c-palabra', name: 'Una invitación a la palabra', short: 'Invitación a hablar', blocks: ['cer-7'] }
        ] },
      { id: 'u4-tecnicas', name: 'Las técnicas', emb: 'tools', color: 'ame',
        idea: 'Herramientas al servicio del encuentro, no talismanes.',
        concepts: [
          { id: 'c-eticatec', name: 'Actuarial, clínica y ética de las técnicas', short: 'Ética de las técnicas', blocks: ['cer-3'] },
          { id: 'c-proyectivas', name: 'Las proyectivas y qué es proyectar', short: 'Proyectivas', blocks: ['cer-4', 'cer-5'] },
          { id: 'c-talismanes', name: 'Herramientas, no talismanes', short: 'No talismanes', blocks: ['mul-1'] },
          { id: 'c-familias', name: 'Familias de técnicas', short: 'Familias', blocks: ['mul-2', 'mul-3'] },
          { id: 'c-ro', name: 'La R.O. paso a paso', short: 'La R.O.', blocks: ['mul-4'] },
          { id: 'c-ensueno', name: 'El ensueño dirigido', short: 'Ensueño dirigido', blocks: ['mul-5'] }
        ] },
      { id: 'u4-info', name: 'La información', emb: 'scroll', color: 'azu',
        idea: 'Informar también es tarea clínica, y la información nunca es del todo objetiva.',
        concepts: [
          { id: 'c-paraque', name: 'Para qué informar', short: 'Para qué informar', blocks: ['inf-1'] },
          { id: 'c-clinica', name: 'Informar es tarea clínica', short: 'Tarea clínica', blocks: ['inf-2'] },
          { id: 'c-objetiva', name: 'Nunca del todo objetiva', short: 'Nunca objetiva', blocks: ['inf-3'] }
        ] }
    ]
  }
};

/* Una carta por autor: se revela cuando todos sus conceptos llegan a plata y se dora en oro. */
OVO.cards = [
  { id: 'cibeira', name: 'Alicia S. Cibeira', art: 0, concepts: ['c-ovo', 'c-campos', 'c-complejidad'] },
  { id: 'lopezbonelli', name: 'A. López Bonelli', art: 1, concepts: ['c-historia', 'c-modalidades', 'c-proceso', 'c-duelo', 'c-patologias'] },
  { id: 'rascovan', name: 'Sergio Rascovan', art: 2, concepts: ['c-vocacion', 'c-campo', 'c-critico', 'c-incertidumbre', 'c-acto'] },
  { id: 'rocha', name: 'Marcelo Rocha', art: 3, concepts: ['c-deseante', 'c-seis', 'c-autonomia', 'c-sensibilidad', 'c-mirar'] },
  { id: 'suarez', name: 'Gabriela Suárez', art: 4, concepts: ['c-desafiliados', 'c-espera'] },
  { id: 'gullco', name: 'Adriana Gullco', art: 5, concepts: ['c-multiplicidad', 'c-impensables'] },
  { id: 'raposo', name: 'Raposo de Mensch', art: 6, concepts: ['c-disfuncion', 'c-mandato', 'c-contradiccion'] },
  { id: 'mercado', name: 'Roxana Mercado', art: 7, concepts: ['c-reproduccion', 'c-genero', 'c-encubierto'] },
  { id: 'ferrari', name: 'Lidia Ferrari', art: 8, concepts: ['c-paradojat', 'c-prematura', 'c-dislocacion', 'c-urgencia', 'c-garantias'] },
  { id: 'puzzi', name: 'María Luján Puzzi', art: 9, concepts: ['c-envejecimiento', 'c-paradigmas', 'c-jubilacion', 'c-subjetivante'] },
  { id: 'ciano', name: 'Natalia Ciano', art: 10, concepts: ['c-orientabilidad', 'c-encuentros'] },
  { id: 'bohoslavsky', name: 'Rodolfo Bohoslavsky', art: 11, concepts: ['c-disociacion', 'c-encuadre', 'c-reparacion', 'c-vinculos', 'c-clinica'] },
  { id: 'cerrizuela', name: 'Rosa M. Cerrizuela', art: 12, concepts: ['c-intervencion', 'c-posicion', 'c-palabra', 'c-proyectivas'] },
  { id: 'muller', name: 'Marina Müller', art: 13, concepts: ['c-talismanes', 'c-familias', 'c-ro', 'c-ensueno'] }
];

/* Lo que deja cada jefe al caer. */
OVO.relics = {
  u1: { id: 'brujula', art: 0, name: 'La Brújula de Dos Agujas',
    text: 'Una aguja apunta hacia adentro, al sujeto y su deseo; la otra, hacia afuera: la escuela, el trabajo, la época. Ninguna sola orienta.',
    key: 'Elegir es un problema subjetivo y social a la vez.' },
  u2: { id: 'relicario', art: 1, name: 'El Relicario de los Tres Hilos',
    text: 'Tres anillos anudados que no se pueden separar: si cortás uno, se sueltan los tres. La familia, el tiempo y la edad pesan juntos en cada elección.',
    key: 'Nadie elige solo ni en el vacío.' },
  u3: { id: 'mascara', art: 2, name: 'La Máscara Porosa',
    text: 'Deja entrar en el otro y volver a salir: identificarse y tomar distancia a la vez. Debajo no hay otro rostro que el tuyo.',
    key: 'El instrumento es la propia persona del orientador.' },
  u4: { id: 'llave', art: 3, name: 'La Llave de la Palabra',
    text: 'No abre cofres: abre conversaciones. Las técnicas son herramientas; lo que abre es la escucha.',
    key: 'En el centro, la entrevista y la escucha; técnicas e información son auxiliares.' },
  final: { id: 'pluma', art: 4, name: 'La Pluma Propia',
    text: 'Con ella se tacha el destino escrito. Nadie elige por vos: elegir es un acto propio, situado y sin garantías.',
    key: 'Elegir no es descubrir un destino: es un acto.' }
};

/* Aspecto de cada jefe: sprite animado y escenario. */
OVO.bossArt = { u1: 'oraculo', u2: 'verdugo', u3: 'doble', u4: 'talisman', final: 'destino' };

/* Jefe final: se abre con las cuatro reliquias y mezcla las cuatro unidades. */
OVO.finalBoss = {
  name: 'El Destino Escrito',
  taunt: 'Tu nombre ya está en mi libro, y tu carrera al lado. Solo tenés que leerlo.',
  defeat: 'Las páginas… quedan en blanco. Escribís vos.',
  perUnit: 3
};

/* Ilustraciones de los jefes (img/jefes/<id>.webp, cuadradas y animadas).
   focus: qué parte se ve en la franja de batalla; face: centro de la cara para las miniaturas. */
OVO.bossView = {
  oraculo: { focus: '50% 8%', face: '63% 22%' },
  verdugo: { focus: '50% 52%', face: '50% 38%' },
  doble: { focus: '50% 34%', face: '40% 29%' },
  talisman: { focus: '50% 26%', face: '63% 24%' },
  destino: { focus: '50% 2%', face: '53% 30%' }
};
