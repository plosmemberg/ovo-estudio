/* Estructura de la materia y "Antes de empezar".
   Cada unidad se carga desde su propio archivo (content/unidadN.js).
   Si el archivo no existe todavía, la unidad aparece como "Próximamente". */
var OVO = window.OVO = {
  version: '3.0.0',
  data: {},
  addUnit: function (d) { this.data[d.id] = d; },
  units: [
    {
      id: 'u0', num: 0, intro: true,
      title: 'Antes de empezar',
      short: 'Qué tener en cuenta para rendir',
      text: 'Unas tarjetas para ubicarte: la idea que atraviesa la materia, las cuatro unidades, qué priorizar y cómo responder.'
    },
    {
      id: 'u1', num: 1, file: 'content/unidad1.js',
      title: '¿Por qué la OVO es una práctica propia del psicólogo y el psicopedagogo?',
      short: 'Porque elegir es un problema subjetivo y social a la vez',
      text: 'Porque elegir es un problema subjetivo y social a la vez, y solo un profesional formado para escuchar a un sujeto deseante en su contexto puede acompañarlo. La unidad recorre qué es la OVO, su historia (del test al proceso), qué es la vocación y la diversidad: discapacidad, sectores populares y sujetos trans.',
      names: ['Cibeira', 'López Bonelli', 'Rascovan', 'Rocha', 'Suárez', 'Gullco']
    },
    {
      id: 'u2', num: 2, file: 'content/unidad2.js',
      title: '¿Cómo eligen los orientados?',
      short: 'Nadie elige solo ni en el vacío: pesan la familia, el tiempo y la edad',
      text: 'Nadie elige solo ni en el vacío: se elige desde una familia que transmite mandatos (Raposo de Mensch, Mercado), en un tiempo subjetivo que no coincide con el tiempo social (Ferrari) y en cualquier etapa de la vida, como muestran los adultos mayores (Puzzi, Ciano).',
      names: ['Raposo de Mensch', 'Mercado', 'Ferrari', 'Puzzi', 'Ciano']
    },
    {
      id: 'u3', num: 3, file: 'content/unidad3.js',
      title: '¿Qué posición jugamos los profesionales en la OVO?',
      short: 'El instrumento es la propia persona del orientador',
      text: 'En la modalidad clínica “el instrumento fundamental es la propia persona” del orientador, y por eso su identidad profesional decide si ayuda o interfiere (Bohoslavsky). Rocha agrega que, antes que la capacitación técnica, hace falta deseo y sensibilidad hacia el otro. Las dos ideas convergen en una posición ética.',
      names: ['Bohoslavsky', 'Rocha']
    },
    {
      id: 'u4', num: 4, file: 'content/unidad4.js',
      title: '¿Con qué técnicas y recursos trabajamos los orientadores?',
      short: 'Con la entrevista y la escucha; técnicas e información son auxiliares',
      text: 'La herramienta central es la entrevista y la escucha del orientador. Las técnicas y la información son auxiliares: sirven si abren la palabra y estorban si se usan para evitar el encuentro.',
      names: ['Cerrizuela', 'Müller', 'Bohoslavsky']
    }
  ]
};

OVO.addUnit({
  id: 'u0',
  blocks: [
    {
      id: 'u0-1', title: 'La idea que atraviesa toda la materia', p: 1,
      cards: [
        [
          'La OVO busca ==generar las mejores condiciones para que alguien pueda elegir== (Cibeira): no es un test que dicta una carrera, sino acompañar a un sujeto deseante a construir su elección en un contexto que lo atraviesa (familia, época, clase social, género, cuerpo).',
          'Casi todo se responde desde esa idea y desde el contraste entre la [[actuarial|modalidad actuarial]] (medir y aconsejar) y la [[clinica|modalidad clínica]] (escuchar quién elige y cómo).'
        ]
      ],
      qs: [
        { id: 'u0-1.1', ty: 'mc', tr: 1, c: 0,
          q: '¿Cuál es la idea que atraviesa toda la materia?',
          o: [
            '*Generar las mejores condiciones para que alguien pueda elegir, acompañando a un sujeto deseante en su contexto',
            ['Encontrar el test que dicte la carrera adecuada para cada persona', 'Es justo lo que la OVO no es: no es un test que dicta una carrera.'],
            ['Informar qué carreras tienen más salida laboral', 'La información es una parte del trabajo, no la idea que lo atraviesa.'],
            ['Detectar a tiempo las patologías de la identidad vocacional', 'Puede pasar en un proceso, pero no es la idea central de la materia.']
          ],
          x: 'La OVO busca generar las mejores condiciones para que alguien pueda elegir (Cibeira): acompañar a un sujeto deseante a construir su elección en un contexto que lo atraviesa.' },
        { id: 'u0-1.2', ty: 'cls', tr: 1, c: 0,
          q: '¿Modalidad actuarial o clínica?',
          cats: ['Actuarial', 'Clínica'],
          items: [['Medir y aconsejar', 0], ['Escuchar quién elige y cómo', 1], ['Dictar una carrera a partir de un test', 0], ['Acompañar a construir la elección', 1]],
          x: 'La modalidad actuarial mide y aconseja; la clínica escucha quién elige y cómo.' }
      ]
    },
    {
      id: 'u0-2', title: 'Las cuatro unidades', p: 1,
      cards: [
        [
          'Cada una responde una pregunta:',
          { rows: [
            { a: '1. ¿Por qué la OVO es una práctica propia del psicólogo y el psicopedagogo?', c: 'Porque elegir es un problema subjetivo y social a la vez', d: 'Cibeira, López Bonelli, Rascovan, Rocha, Suárez, Gullco' },
            { a: '2. ¿Cómo eligen los orientados?', c: 'Nadie elige solo ni en el vacío: pesan la familia, el tiempo y la edad', d: 'Raposo de Mensch, Mercado, Ferrari, Puzzi, Ciano' },
            { a: '3. ¿Qué posición jugamos los profesionales?', c: 'El instrumento es la propia persona del orientador', d: 'Bohoslavsky, Rocha' },
            { a: '4. ¿Con qué técnicas y recursos trabajamos?', c: 'Con la entrevista y la escucha; técnicas e información son auxiliares', d: 'Cerrizuela, Müller, Bohoslavsky' }
          ] }
        ]
      ],
      qs: [
        { id: 'u0-2.1', ty: 'match', tr: 1, c: 0,
          q: 'Uní cada pregunta con su respuesta corta.',
          pairs: [
            ['¿Por qué la OVO es una práctica propia del psicólogo y el psicopedagogo?', 'Porque elegir es un problema subjetivo y social a la vez'],
            ['¿Cómo eligen los orientados?', 'Nadie elige solo ni en el vacío: pesan la familia, el tiempo y la edad'],
            ['¿Qué posición jugamos los profesionales?', 'El instrumento es la propia persona del orientador'],
            ['¿Con qué técnicas y recursos trabajamos?', 'Con la entrevista y la escucha; técnicas e información son auxiliares']
          ],
          x: 'Cada unidad responde una pregunta. Tener las cuatro respuestas cortas a mano te ordena cualquier desarrollo.' },
        { id: 'u0-2.3', ty: 'mc', tr: 1, c: 0,
          q: 'Según la respuesta corta de la Unidad 4, ¿cuál es la herramienta central del orientador?',
          o: [
            '*La entrevista y la escucha',
            ['Los tests de aptitudes', 'Son auxiliares, como el resto de las técnicas.'],
            ['La información sobre carreras', 'También es auxiliar.'],
            ['Las técnicas proyectivas', 'Son auxiliares.']
          ],
          x: 'Con la entrevista y la escucha; técnicas e información son auxiliares. Tener las cuatro respuestas cortas a mano ordena cualquier desarrollo.' }
      ]
    },
    {
      id: 'u0-3', title: 'Qué priorizar', p: 1,
      cards: [
        [
          'En el resumen, ★ = lo que marcó el profe o fue consigna de TP.',
          { ul: [
            '**Entra todo:** Rocha (discapacidad); Ferrari, sobre todo paradojas temporales, urgencia de la demanda y pedidos de garantías; y Bohoslavsky (identidad del orientador), solo en sus conceptos centrales: disociación instrumental, encuadre, identificación simbiótica y reparación.',
            '**Tres definiciones para tener armadas con tus palabras:** OVO (Cibeira), vocación (Rascovan) y elección (López Bonelli).'
          ] }
        ],
        [
          { ul: [
            '**Muy preguntado:** actuarial vs. clínica, los cuatro períodos de Germain y “lo vocacional es un campo y no un objeto”.',
            '**Candidatos a pregunta abierta:** adultos mayores y Ferrari.',
            '**Confirmadas (Unidad 4):** el rol de las técnicas, y explicar un grupo de técnicas, elegir una y contar cómo se administra.'
          ] }
        ]
      ],
      qs: [
        { id: 'u0-3.1', ty: 'multi', tr: 1, c: 0,
          q: '¿Cuáles son las tres definiciones para tener armadas con tus palabras?',
          o: [
            '*OVO (Cibeira)', '*Vocación (Rascovan)', '*Elección (López Bonelli)',
            ['Mandato (Raposo de Mensch)', 'Es importante en la Unidad 2, pero no es una de las tres.'],
            ['Encuadre (Bohoslavsky)', 'Es un concepto central de Bohoslavsky, no una de las tres definiciones.']
          ],
          x: 'OVO (Cibeira), vocación (Rascovan) y elección (López Bonelli). Las vas a practicar con “Completá la definición”.' },
        { id: 'u0-3.2', ty: 'multi', tr: 1, c: 1,
          q: '¿Qué temas figuran como muy preguntados?',
          o: [
            '*Actuarial vs. clínica', '*Los cuatro períodos de Germain', '*“Lo vocacional es un campo y no un objeto”',
            ['Adultos mayores', 'Es candidato a pregunta abierta.'],
            ['El rol de las técnicas', 'Es una pregunta confirmada de la Unidad 4.']
          ],
          x: 'Muy preguntado: actuarial vs. clínica, los cuatro períodos de Germain y “lo vocacional es un campo y no un objeto”.' },
        { id: 'u0-3.3', ty: 'multi', tr: 2, c: 0,
          q: 'De Bohoslavsky (identidad del orientador) entran solo los conceptos centrales. ¿Cuáles son?',
          o: [
            '*Disociación instrumental', '*Encuadre', '*Identificación simbiótica', '*Reparación',
            ['Modalidad actuarial', 'Es de Bohoslavsky, pero no de este texto.'],
            ['Técnica R.O.', 'Aparece en la Unidad 4, no entre estos conceptos.']
          ],
          x: 'Disociación instrumental, encuadre, identificación simbiótica y reparación.' }
      ]
    },
    {
      id: 'u0-4', title: 'Cómo responder', p: 1,
      cards: [
        [
          'El parcial es integrador: ==cruzá autores, atribuí bien cada concepto e ilustralo con un caso==. Cada unidad cierra con un recuadro de preguntas probables y su clave.'
        ],
        [
          '**Qué priorizar al estudiar:**',
          { ol: [
            'La idea de cada unidad: la pregunta que responde y su respuesta corta.',
            'Los conceptos principales de la unidad.',
            'Los autores principales, cuando están unidos a esos conceptos.'
          ] },
          'Cruzar autores suma cuando aclara un concepto: no hace falta memorizar quién cita a quién.'
        ]
      ],
      qs: [
        { id: 'u0-4.1', ty: 'multi', tr: 1, c: 0,
          q: '¿Qué pide el parcial integrador?',
          o: [
            '*Cruzar autores', '*Atribuir bien cada concepto', '*Ilustrar con un caso',
            ['Repetir el resumen de memoria', 'Se piden las ideas bien atribuidas, no la repetición textual.'],
            ['Responder cada pregunta con un solo autor', 'Es al revés: hay que cruzar autores.']
          ],
          x: 'Cruzá autores, atribuí bien cada concepto e ilustralo con un caso. En la app, cada unidad cierra con su jefe: las preguntas probables con su clave.' },
        { id: 'u0-4.2', ty: 'order', tr: 1, c: 1,
          q: 'Ordená qué priorizar al estudiar.',
          items: ['La idea de cada unidad', 'Sus conceptos principales', 'Los autores principales ligados a esos conceptos'],
          x: 'Primero la idea de la unidad, después sus conceptos y, por último, los autores que los sostienen. Las preguntas de la app siguen ese orden.' }
      ]
    }
  ]
});
