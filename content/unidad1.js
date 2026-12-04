/* Unidad 1 · ¿Por qué la OVO es una práctica propia del psicólogo y el psicopedagogo?
   Texto de las tarjetas: resumen, págs. 2 a 11.
   Marcas: ==idea fuerza==, [[término|texto]] abre el glosario, **negrita**. */
OVO.addUnit({
  id: 'u1',
  authors: [

    /* ───────────────────────── CIBEIRA ───────────────────────── */
    {
      id: 'cibeira', name: 'Alicia S. Cibeira', short: 'Cibeira', ini: 'AC',
      emb: '<circle cx="12" cy="8.6" r="4.6"/><circle cx="8.4" cy="14.8" r="4.6"/><circle cx="15.6" cy="14.8" r="4.6"/>',
      src: '“Definiciones e incertidumbre” (cap. 1)', note: 'Uno de los textos con más preguntas', star: true,
      pre: {
        q: 'Antes de leer, apostá: frente a un sistema que excluye, ¿la orientación puede ser neutral?',
        o: ['Sí: el orientador no tiene que influir en nada', '*No: tiene que hacer una apuesta por el sujeto', 'Depende del test que use'],
        x: 'Para Cibeira la OV no puede ser neutral frente a las condiciones de elección. Lo vas a ver al final de este autor.'
      },
      blocks: [
        {
          id: 'cib-1', title: 'Qué es la OVO', star: true, p: 2,
          cards: [
            ['Para Cibeira la OVO es un ==[[ovo|campo especializado de intervención]] cuyo objetivo es generar las mejores condiciones para realizar una elección==. Es un espacio donde el sujeto puede interrogarse sobre sí, sobre la realidad, sobre sus potencialidades y sobre cómo ponerse en juego en lo social. El orientador no elige por el otro: facilita el despliegue subjetivo para que pueda enfrentar la problemática del elegir.'],
            ['La OVO vive un momento de [[demarcacion|demarcación]]: debe tomar la demanda social y, a la vez, delimitar sus tareas desde una ética de la humanización. En su clínica hay ==[[niveles|dos niveles]]: lo subjetivo (deseos, expectativas e intereses) y la información== (oferta y demanda del sistema educativo y del mundo laboral).']
          ],
          qs: [
            { id: 'cib-1.1', ty: 'mc', tr: 1, c: 0,
              q: 'Para Cibeira, ¿qué es la OVO?',
              o: [
                '*Un campo especializado de intervención cuyo objetivo es generar las mejores condiciones para realizar una elección',
                ['Un campo y no un objeto, donde se cruzan variables sociales, políticas y psicológicas', 'Eso es de Rascovan: “lo vocacional es un campo y no un objeto”.'],
                ['Un proceso direccional que se orienta al logro de una identidad vocacional-ocupacional', 'Es la definición de elección de López Bonelli.'],
                ['Una técnica para descubrir la vocación oculta de cada sujeto', 'La vocación oculta que hay que descubrir es la idea que critica Rascovan. Y el orientador no elige por el otro.']
              ],
              x: 'Cibeira define la OVO como un campo especializado de intervención: el orientador no elige por el otro, sino que facilita el despliegue subjetivo para que el sujeto pueda elegir.' },
            { id: 'cib-1.2', ty: 'mc', tr: 1, c: 1,
              q: '¿Cuáles son los dos niveles de la clínica de la OVO según Cibeira?',
              o: [
                '*Lo subjetivo (deseos, expectativas e intereses) y la información (oferta y demanda del sistema educativo y del mundo laboral)',
                ['El sujeto, el sistema educativo y el mundo del trabajo', 'Esos son los tres campos que atraviesan la OVO, no los dos niveles de su clínica.'],
                ['La estrategia y la táctica', 'López Bonelli distingue estrategia, táctica y técnica: es otro tema.'],
                ['Lo individual y lo comunitario', 'Son niveles de intervención que nombra Rascovan.']
              ],
              x: 'Dos niveles: lo subjetivo y la información. No los mezcles con los tres campos (sujeto, escuela, trabajo).' },
            { id: 'cib-1.3', ty: 'cloze', tr: 2, c: 0, def: true,
              q: 'Completá la definición de OVO (Cibeira).',
              text: 'La OVO es un {0} cuyo objetivo es {1} para realizar una elección. El orientador {2}: facilita el {3} para que pueda enfrentar la problemática del elegir.',
              b: [
                ['*campo especializado de intervención', 'test psicotécnico', 'campo y no un objeto'],
                ['*generar las mejores condiciones', 'dictar la carrera adecuada', 'medir las aptitudes'],
                ['*no elige por el otro', 'aconseja la mejor opción', 'dictamina'],
                ['*despliegue subjetivo', 'ajuste a la oferta', 'diagnóstico diferencial']
              ],
              x: 'Una de las tres definiciones para tener armadas: campo especializado de intervención; generar las mejores condiciones; no elige por el otro; despliegue subjetivo.' },
            { id: 'cib-1.4', ty: 'mc', tr: 2, c: 1,
              q: 'La OVO vive un momento de “demarcación”. ¿Qué implica?',
              o: [
                '*Tomar la demanda social y, a la vez, delimitar sus tareas desde una ética de la humanización',
                ['Separarse de la psicología para volverse una disciplina autónoma'],
                ['Dejar de lado la demanda social para ocuparse solo del sujeto', 'No la deja de lado: la toma y delimita sus tareas.'],
                ['Reemplazar la entrevista por instrumentos estandarizados']
              ],
              x: 'Demarcación: tomar la demanda social y delimitar sus tareas desde una ética de la humanización.' }
          ]
        },
        {
          id: 'cib-2', title: 'Los tres campos: el sujeto', star: true, p: 2,
          cards: [
            ['La OV se ubica en el cruce entre ==el sujeto, el sistema educativo y el mundo del trabajo==, enmarcados por el contexto socioeconómico y cultural. Por eso la elección es “el punto crucial de inserción en lo social”.'],
            ['**1. El sujeto.** Decidir implica una pérdida y la soledad ante la decisión. El adolescente elige en pleno reordenamiento narcisista: oscila entre omnipotencia e impotencia y puede imaginar el futuro, pero no pensarlo midiendo riesgos. ==El mandato social es irónico==: se le exige “elegir libremente” mientras el aparato productivo ofrece opciones escasas o devaluadas.'],
            [
              'Si los padres están debilitados (desempleo, pobreza), se complica el duelo por su autoridad; Dolto distingue a los jóvenes que asumen que no hay futuro de los que crean respuestas nuevas.',
              { quote: 'La elección debe constituir un acto en el que el sujeto pueda jugar un deseo propio.' }
            ]
          ],
          qs: [
            { id: 'cib-2.1', ty: 'mc', tr: 1, c: 0,
              q: '¿Por qué, para Cibeira, la elección es “el punto crucial de inserción en lo social”?',
              o: [
                '*Porque la OV se ubica en el cruce entre el sujeto, el sistema educativo y el mundo del trabajo',
                ['Porque elegir una carrera garantiza un lugar en el mundo laboral', 'Cibeira dice lo contrario: la certeza que daba elegir una carrera se volvió incertidumbre.'],
                ['Porque la vocación es hereditaria y se transmite socialmente', 'La vocación hereditaria es la concepción científica que critica Rascovan.'],
                ['Porque la sociedad decide qué carrera le corresponde a cada uno']
              ],
              x: 'La OV está en el cruce de tres campos (sujeto, sistema educativo, mundo del trabajo), enmarcados por el contexto socioeconómico y cultural.' },
            { id: 'cib-2.2', ty: 'mc', tr: 1, c: 1,
              q: '¿Por qué el mandato social es “irónico”?',
              o: [
                '*Porque se le exige al joven “elegir libremente” mientras el aparato productivo ofrece opciones escasas o devaluadas',
                ['Porque se le pide que elija sin haber terminado la secundaria'],
                ['Porque la familia le pide obedecer y diferenciarse a la vez', 'Ese tipo de paradoja familiar es de Raposo de Mensch (Unidad 2).'],
                ['Porque los tests le dan resultados que no coinciden con sus gustos']
              ],
              x: 'Ironía: “elegí libremente”, pero entre opciones escasas o devaluadas.' },
            { id: 'cib-2.3', ty: 'mc', tr: 1, k: 'who', c: 2,
              q: '¿Qué distingue Dolto, según Cibeira?',
              o: [
                '*A los jóvenes que asumen que no hay futuro de los que crean respuestas nuevas',
                ['A los que eligen desde una identidad negativa de los que tienen seudoidentidad', 'Las patologías de la identidad son de López Bonelli.'],
                ['A los que piden garantías de los que piden ayuda', 'Eso es de Ferrari (Unidad 2).'],
                ['El llamado externo (vocatio) del llamado interno (vocare)', 'Es de Rascovan.']
              ],
              x: 'Con padres debilitados (desempleo, pobreza), Dolto distingue a quienes asumen que no hay futuro de quienes crean respuestas nuevas.' },
            { id: 'cib-2.4', ty: 'spot', tr: 2, c: 1,
              q: 'Una parte está mal. Tocala.',
              s: ['El adolescente elige en pleno reordenamiento narcisista:', 'oscila entre omnipotencia e impotencia', '*y puede pensar el futuro midiendo riesgos,', 'aunque decidir implica una pérdida.'],
              fix: 'Puede imaginar el futuro, pero no pensarlo midiendo riesgos.',
              x: 'El adolescente oscila entre omnipotencia e impotencia: imagina el futuro, pero no lo piensa midiendo riesgos.' }
          ]
        },
        {
          id: 'cib-3', title: 'Los tres campos: escuela y trabajo', star: true, p: 2,
          cards: [
            ['**2. Las instituciones educativas.** La escuela media no genera las competencias para la universidad ni sostiene la ley simbólica que anuda el deseo a la ley social: es la ==[[crisis_transmision|crisis de transmisión]] (Kaës)==, que aparece como síntoma en cambios de carrera, inhibición o apatía (Ulloa). En la adolescencia se revisa el contrato narcisista (Aulagnier). Con Freud: la educación manda a los jóvenes al polo con ropa de verano y mapas de los lagos de Italia.'],
            ['**3. El mundo del trabajo.** La globalización y el neocapitalismo instalaron el ==desempleo estructural==, que golpea también a los jóvenes. La certeza que daba elegir una carrera se volvió incertidumbre.']
          ],
          qs: [
            { id: 'cib-3.1', ty: 'mc', tr: 1, c: 0,
              q: '¿Qué es la “crisis de transmisión” (Kaës) que retoma Cibeira?',
              o: [
                '*La escuela media no genera competencias para la universidad ni sostiene la ley simbólica que anuda el deseo a la ley social',
                ['La familia no logra transmitir sus capitales a la generación siguiente', 'La transmisión de capitales es la lectura de Mercado con Bourdieu (Unidad 2).'],
                ['El orientador no logra transmitir información objetiva sobre las carreras'],
                ['Los padres desempleados no pueden enseñarles un oficio a sus hijos']
              ],
              x: 'Crisis de transmisión (Kaës): la escuela no da competencias ni sostiene la ley simbólica. Aparece como síntoma en cambios de carrera, inhibición o apatía (Ulloa).' },
            { id: 'cib-3.2', ty: 'mc', tr: 1, c: 1,
              q: '¿Qué pasó con el mundo del trabajo, según Cibeira?',
              o: [
                '*La globalización y el neocapitalismo instalaron el desempleo estructural, y la certeza de elegir una carrera se volvió incertidumbre',
                ['La oferta académica casi se duplicó y se volvió un “mercado académico”', 'Es un argumento de Rascovan.'],
                ['Se derrumbó la sociedad salarial: la “metamorfosis de la cuestión social”', 'Es Castel, citado por Rascovan. La idea es parecida, pero Cibeira habla de desempleo estructural.'],
                ['Cada familia asegura el lugar de sus hijos en el negocio familiar']
              ],
              x: 'Tercer campo: el mundo del trabajo. Desempleo estructural, que golpea también a los jóvenes; la certeza se volvió incertidumbre.' },
            { id: 'cib-3.3', ty: 'match', tr: 2, c: 0,
              q: 'Uní cada autor con lo que aporta en el texto de Cibeira.',
              pairs: [
                ['Kaës', 'Crisis de transmisión'],
                ['Ulloa', 'Síntomas: cambios de carrera, inhibición o apatía'],
                ['Aulagnier', 'En la adolescencia se revisa el contrato narcisista'],
                ['Freud', 'La educación manda a los jóvenes al polo con ropa de verano']
              ],
              x: 'Todos están en el segundo campo, las instituciones educativas.' }
          ]
        },
        {
          id: 'cib-4', title: 'El paradigma de la complejidad y la posición ética', star: true, p: 3,
          cards: [
            ['Cibeira toma a Prigogine (los sistemas complejos siguen rumbos imprevisibles: “[[incertidumbre|principio de incertidumbre]]”) y a Morin, que opone el ==paradigma de la fragmentación== (dividir el todo, superespecializar) ==al de la [[complejidad|complejidad]]== (ver la multidimensionalidad de lo real).'],
            ['En la OV, ==la elección expresa posibilidades, no certidumbres==, y hay que darle “estatuto y fuerza a lo azaroso”: un encuentro casual con alguien, una actividad o un trabajo puede anclar al sujeto y facilitar la elección.'],
            [
              { h: 'Posición ética del orientador' },
              'La OV no puede ser neutral frente a las condiciones de elección: debe dejar de reproducir un sistema que excluye y ==“hacer una apuesta por el sujeto”==, dialogando con la incertidumbre, lo inesperado y lo no pensado. Busca que el sujeto pueda cambiar el lugar que le fue asignado, dejando caer unas identificaciones para asumir otras.'
            ]
          ],
          qs: [
            { id: 'cib-4.1', ty: 'mc', tr: 1, c: 0,
              q: '¿Qué opone Morin, según Cibeira?',
              o: [
                '*El paradigma de la fragmentación (dividir el todo, superespecializar) al de la complejidad (ver la multidimensionalidad de lo real)',
                ['La lógica de la diferencia a la lógica de la multiplicidad', 'Esa oposición es de Gullco.'],
                ['La orientación examen a la orientación proceso', 'Es la tesis de López Bonelli.'],
                ['La modalidad actuarial a la modalidad clínica', 'Es de Bohoslavsky.']
              ],
              x: 'Morin: fragmentación frente a complejidad. Prigogine: los sistemas complejos siguen rumbos imprevisibles (“principio de incertidumbre”).' },
            { id: 'cib-4.2', ty: 'mc', tr: 1, c: 1,
              q: 'Según Cibeira, en la OV la elección expresa…',
              o: [
                '*Posibilidades, no certidumbres: hay que darle “estatuto y fuerza a lo azaroso”',
                ['Certezas, si se cuenta con la información adecuada'],
                ['El resultado de una deliberación razonada', 'Ferrari critica esa idea de la deliberación (Unidad 2).'],
                ['Una verdad oculta que el orientador ayuda a descubrir', 'Es el paradigma que critica Rascovan.']
              ],
              x: 'Un encuentro casual con alguien, una actividad o un trabajo puede anclar al sujeto y facilitar la elección.' },
            { id: 'cib-4.3', ty: 'mc', tr: 1, c: 2,
              q: '¿Cuál es la posición ética del orientador según Cibeira?',
              o: [
                '*No ser neutral: dejar de reproducir un sistema que excluye y “hacer una apuesta por el sujeto”',
                ['Mantenerse neutral para no influir en la elección'],
                ['“Esclarecer, reflejar, señalar, pero no aconsejar”', 'Es la fórmula de la modalidad clínica (Bohoslavsky), no la posición ética de Cibeira.'],
                ['Garantizarle al joven la mejor carrera posible', 'Ferrari (Unidad 2) muestra que el orientador no puede dar garantías.']
              ],
              x: 'La OV no puede ser neutral: apuesta por el sujeto y dialoga con la incertidumbre, lo inesperado y lo no pensado.' },
            { id: 'cib-4.4', ty: 'spot', tr: 2, c: 2,
              q: 'Una parte está mal. Tocala.',
              s: ['La OV busca que el sujeto pueda', '*conservar el lugar que le fue asignado,', 'dejando caer unas identificaciones', 'para asumir otras.'],
              fix: 'Busca que pueda cambiar el lugar que le fue asignado.',
              x: 'La apuesta por el sujeto apunta a que cambie el lugar asignado, dejando caer unas identificaciones para asumir otras.' }
          ]
        }
      ],
      figu: {
        ideas: [
          'La OVO genera las mejores condiciones para elegir: el orientador no elige por el otro.',
          'Dos niveles de su clínica: lo subjetivo y la información.',
          'Tres campos: el sujeto, las instituciones educativas y el mundo del trabajo.',
          'Complejidad: la elección expresa posibilidades, no certidumbres.',
          'Posición ética: la OV no es neutral, “hace una apuesta por el sujeto”.'
        ],
        frase: 'La elección debe constituir un acto en el que el sujeto pueda jugar un deseo propio.',
        ojo: 'No confundas sus dos niveles de la clínica (subjetivo e información) con los tres campos (sujeto, escuela, trabajo).'
      },
      flash: [
        'La OVO busca generar las mejores condiciones para realizar una elección.',
        'La elección es “el punto crucial de inserción en lo social”.',
        'Hay que darle “estatuto y fuerza a lo azaroso”.',
        'La OV no puede ser neutral: hay que “hacer una apuesta por el sujeto”.',
        'El mandato social es irónico: se exige “elegir libremente”.',
        'La OVO vive un momento de demarcación.'
      ]
    },

    /* ───────────────────────── LÓPEZ BONELLI ───────────────────────── */
    {
      id: 'lopezbonelli', name: 'A. López Bonelli', short: 'López Bonelli', ini: 'LB',
      emb: '<path d="M3.5 19.5H8v-4h4.5v-4H17V7h3.5"/><path d="m18 4.5 2.5 2.5-2.5 2.5"/>',
      src: 'Cap. 1 (historia de la OV) y cap. 2 (la elección como proceso)',
      pre: {
        q: 'Antes de leer, apostá: ¿la elección vocacional ocurre en un momento puntual, al terminar la secundaria?',
        o: ['Sí: es una decisión que se toma ese año', '*No: es un proceso que empieza mucho antes y sigue después', 'Solo si un test la confirma'],
        x: 'López Bonelli piensa la elección como proceso y discute a quienes la veían como un hecho instantáneo al terminar la secundaria.'
      },
      blocks: [
        {
          id: 'lb-1', title: 'Del examen al proceso', p: 3,
          cards: [
            [
              'Rastrea antecedentes en Platón (el mito de las razas: oro, plata, bronce y hierro según la función social de cada uno) y en el Examen de ingenios de Huarte de San Juan. La orientación profesional crece a fines del siglo XIX y con la Primera Guerra Mundial.',
              'Su tesis: hay un ==pasaje mundial de la [[examen_proceso|orientación examen a la orientación proceso]]==, centrada en la elaboración de la identidad vocacional.'
            ]
          ],
          qs: [
            { id: 'lb-1.1', ty: 'mc', tr: 1, c: 0,
              q: '¿Cuál es la tesis de López Bonelli sobre la historia de la OV?',
              o: [
                '*Hay un pasaje mundial de la orientación examen a la orientación proceso, centrada en la identidad vocacional',
                ['La OV nace con los tests y ahí debe quedarse'],
                ['Lo vocacional es un campo y no un objeto', 'Es de Rascovan.'],
                ['La OV es un “invento” de la modernidad', 'Es de Rascovan.']
              ],
              x: 'Del examen al proceso: la orientación pasa a centrarse en la elaboración de la identidad vocacional.' },
            { id: 'lb-1.2', ty: 'match', tr: 2, c: 0,
              q: 'Uní cada antecedente con lo que aporta.',
              pairs: [
                ['Platón', 'El mito de las razas: oro, plata, bronce y hierro según la función social'],
                ['Huarte de San Juan', 'El Examen de ingenios'],
                ['Fines del siglo XIX y Primera Guerra Mundial', 'Crece la orientación profesional']
              ],
              x: 'Antecedentes: Platón y Huarte de San Juan; la orientación profesional crece a fines del siglo XIX y con la Primera Guerra Mundial.' }
          ]
        },
        {
          id: 'lb-2', title: 'Los cuatro períodos de la OV (Germain)', star: true, p: 3,
          cards: [
            [
              { rows: [
                { a: '1.º Examen psicotécnico', c: 'Psicología de las diferencias individuales; afán de objetividad y medición', d: 'Instrumentos: tests, estadística, análisis factorial' },
                { a: '2.º Inclusión de la historia personal', c: 'La orientación se hace cargo del proceso; se estudia la personalidad', d: 'Instrumentos: inventarios de personalidad, perfiles profesiográficos' },
                { a: '3.º Dinámico', c: 'Motivaciones conscientes e inconscientes; método clínico en el “aquí y ahora”', d: 'Instrumentos: pruebas proyectivas y entrevista' },
                { a: '4.º Sociológico', c: 'Compatible con el 3.º: suma los condicionamientos socioeconómicos y culturales', d: 'Instrumentos: dinámica grupal; orientación a grupos' }
              ] }
            ],
            ['Los períodos no quedaron atrás: ==en Argentina coexisten==. López Bonelli se ubica en los dos últimos.']
          ],
          qs: [
            { id: 'lb-2.1', ty: 'order', tr: 1, c: 0,
              q: 'Ordená los cuatro períodos de la OV según Germain.',
              items: ['Examen psicotécnico', 'Inclusión de la historia personal', 'Dinámico', 'Sociológico'],
              x: 'Del examen psicotécnico a lo sociológico. Es de lo más preguntado.' },
            { id: 'lb-2.2', ty: 'match', tr: 1, c: 0,
              q: 'Uní cada período con sus instrumentos.',
              pairs: [
                ['Examen psicotécnico', 'Tests, estadística, análisis factorial'],
                ['Inclusión de la historia personal', 'Inventarios de personalidad, perfiles profesiográficos'],
                ['Dinámico', 'Pruebas proyectivas y entrevista'],
                ['Sociológico', 'Dinámica grupal; orientación a grupos']
              ],
              x: 'Los instrumentos acompañan el cambio de foco: de medir a escuchar, y de lo individual a lo grupal.' },
            { id: 'lb-2.3', ty: 'mc', tr: 1, c: 1,
              q: '¿En qué períodos se ubica López Bonelli?',
              o: [
                '*En los dos últimos: el dinámico y el sociológico',
                ['En el examen psicotécnico'],
                ['En el segundo y el tercero'],
                ['En ninguno: los períodos quedaron atrás', 'No quedaron atrás: en Argentina coexisten.']
              ],
              x: 'Los períodos coexisten en Argentina; López Bonelli se ubica en los dos últimos.' },
            { id: 'lb-2.4', ty: 'spot', tr: 2, c: 0,
              q: 'Una parte está mal. Tocala.',
              s: ['En el período dinámico', 'se trabajan motivaciones conscientes e inconscientes', 'con el método clínico en el “aquí y ahora”,', '*usando sobre todo estadística y análisis factorial.'],
              fix: 'Sus instrumentos son las pruebas proyectivas y la entrevista. La estadística y el análisis factorial son del examen psicotécnico.',
              x: 'Dinámico: motivaciones conscientes e inconscientes, método clínico, pruebas proyectivas y entrevista.' }
          ]
        },
        {
          id: 'lb-3', title: 'Modalidad actuarial y modalidad clínica (Bohoslavsky)', star: true, p: 3,
          cards: [
            [
              { cmp: { cols: ['Modalidad actuarial', 'Modalidad clínica'], rows: [
                ['Raíz teórica', 'Psicología de las diferencias individuales y experimental', 'Psicoanálisis, psicología del yo, teorías de la motivación'],
                ['Centro', 'El puntaje: medir aptitudes, intereses y rasgos', 'El esclarecimiento a través de la entrevista'],
                ['Pregunta', '“Cuánto puntaje tiene y qué elige”', '“Quién es y cómo elige”'],
                ['Orientado', 'Objeto de medición, con papel pasivo', 'Sujeto protagonista de su historia'],
                ['Orientador', 'Aconseja, dictamina', '“Esclarece, refleja, señala, pero no aconseja”']
              ] } }
            ],
            ['El esquema es extremo: la actuarial puede usar proyectivos y la clínica, tests. ==Lo que las diferencia es dónde se “parapeta” cada una==: en los puntajes o en la pregunta por quién elige y cómo.']
          ],
          qs: [
            { id: 'lb-3.1', ty: 'cls', tr: 1, c: 0,
              q: '¿Modalidad actuarial o clínica?',
              cats: ['Actuarial', 'Clínica'],
              items: [
                ['Su centro es el puntaje', 0],
                ['El orientado es sujeto protagonista de su historia', 1],
                ['“Esclarece, refleja, señala, pero no aconseja”', 1],
                ['Raíz en la psicología de las diferencias individuales', 0],
                ['“Quién es y cómo elige”', 1],
                ['El orientador aconseja y dictamina', 0]
              ],
              x: 'Actuarial: puntaje, objeto de medición, aconseja. Clínica: entrevista, sujeto protagonista, esclarece sin aconsejar.' },
            { id: 'lb-3.2', ty: 'mc', tr: 1, c: 1,
              q: 'Si el esquema es extremo, ¿qué diferencia de verdad a las dos modalidades?',
              o: [
                '*Dónde se “parapeta” cada una: en los puntajes o en la pregunta por quién elige y cómo',
                ['Los instrumentos: la actuarial usa tests y la clínica nunca', 'La clínica puede usar tests, y la actuarial, proyectivos.'],
                ['La duración del proceso'],
                ['Que la clínica toma el contexto como texto y la actuarial como escenografía', 'Para Rascovan, las dos tratan el contexto como escenografía.']
              ],
              x: 'No las separan los instrumentos, sino dónde se “parapetan”: en los puntajes o en la pregunta por quién elige y cómo.' },
            { id: 'lb-3.3', ty: 'mc', tr: 1, k: 'who', c: 0,
              q: '¿De quién es la distinción entre modalidad actuarial y modalidad clínica?',
              o: [
                '*Bohoslavsky',
                ['Germain', 'Germain ordena la historia de la OV en cuatro períodos.'],
                ['López Bonelli', 'La presenta en su texto, pero la distinción es de Bohoslavsky.'],
                ['Rascovan', 'Rascovan la critica.']
              ],
              x: 'Es de Bohoslavsky. López Bonelli la retoma y Rascovan critica a las dos.' },
            { id: 'lb-3.4', ty: 'spot', tr: 2, c: 0,
              q: 'Una parte está mal. Tocala.',
              s: ['En la modalidad clínica', 'el orientado es sujeto protagonista de su historia', '*y el orientador aconseja la mejor opción', 'a partir de la entrevista.'],
              fix: 'El orientador clínico “esclarece, refleja, señala, pero no aconseja”.',
              x: 'Aconsejar y dictaminar es lo propio de la actuarial.' }
          ]
        },
        {
          id: 'lb-4', title: 'Lo vocacional en Argentina, su enfoque y su método', p: 4,
          cards: [
            ['Primero hubo gabinetes con un enfoque mayormente actuarial. La modalidad clínica nace ==en los años sesenta en el Departamento de Orientación Vocacional (DOV) de la UBA==, y Bohoslavsky, que integraba ese equipo, es el primero en sistematizarla en Orientación vocacional: la estrategia clínica. Después se crean la JOVUN (red de servicios de OV de las universidades nacionales) y la asociación de profesionales de la orientación.'],
            [
              { h: 'Su enfoque' },
              { ul: [
                '**Evolutivo:** la elección es un proceso continuo que empieza en la infancia y sigue en una orientación permanente.',
                '**Psicodinámico:** explica la conducta por motivos conscientes e inconscientes.',
                '**Interactivo y psicosocial:** la relación individuo-medio forma la identidad y las imágenes profesionales.'
              ] }
            ],
            [
              { h: 'Su método' },
              'Su método es el ==[[metodo_clinico|método clínico]]: una estrategia particularizante== (no un lugar ni una rama de la psicología), aplicable a lo individual, grupal, institucional y comunitario. Distingue [[estrategia|estrategia (para qué), táctica (reglas concretas) y técnica (procedimientos)]]. Usa los tests desde la [[hipotesis_proyectiva|hipótesis proyectiva]] (Rapaport): cada uno lleva a la prueba su mundo propio.'
            ]
          ],
          qs: [
            { id: 'lb-4.1', ty: 'mc', tr: 1, c: 0,
              q: '¿Dónde y cuándo nace la modalidad clínica en Argentina?',
              o: [
                '*En los años sesenta, en el DOV de la UBA; Bohoslavsky es el primero en sistematizarla',
                ['En los primeros gabinetes', 'Los gabinetes tenían un enfoque mayormente actuarial.'],
                ['En la JOVUN', 'La JOVUN (red de servicios de OV de las universidades nacionales) se crea después.'],
                ['En la asociación de profesionales de la orientación', 'Se crea después.']
              ],
              x: 'Años sesenta, DOV de la UBA. Bohoslavsky la sistematiza en Orientación vocacional: la estrategia clínica.' },
            { id: 'lb-4.2', ty: 'cls', tr: 2, c: 1,
              q: '¿A qué rasgo del enfoque de López Bonelli corresponde cada idea?',
              cats: ['Evolutivo', 'Psicodinámico', 'Interactivo'],
              items: [
                ['La elección empieza en la infancia y sigue en una orientación permanente', 0],
                ['La conducta se explica por motivos conscientes e inconscientes', 1],
                ['La relación individuo-medio forma la identidad y las imágenes profesionales', 2]
              ],
              x: 'Evolutivo, psicodinámico e interactivo y psicosocial.' },
            { id: 'lb-4.3', ty: 'mc', tr: 1, c: 2,
              q: 'Para López Bonelli, el método clínico es…',
              o: [
                '*Una estrategia particularizante, aplicable a lo individual, grupal, institucional y comunitario',
                ['Un lugar: el consultorio del psicólogo', 'No es un lugar.'],
                ['Una rama de la psicología', 'No es una rama de la psicología.'],
                ['Una batería de tests proyectivos estandarizados']
              ],
              x: 'El método clínico es una estrategia particularizante: no un lugar ni una rama de la psicología.' },
            { id: 'lb-4.4', ty: 'match', tr: 2, c: 2,
              q: 'Uní cada término con su sentido.',
              pairs: [
                ['Estrategia', 'Para qué'],
                ['Táctica', 'Reglas concretas'],
                ['Técnica', 'Procedimientos'],
                ['Hipótesis proyectiva (Rapaport)', 'Cada uno lleva a la prueba su mundo propio']
              ],
              x: 'Estrategia, táctica y técnica; y los tests se usan desde la hipótesis proyectiva.' }
          ]
        },
        {
          id: 'lb-5', title: 'La elección como proceso', star: true, p: 4,
          cards: [
            ['Elegir implica transformación y tiempo: es un ==proceso direccional==, que puede acelerarse, detenerse o prolongarse, y se dirige al logro de una identidad vocacional-ocupacional expresada en roles, dentro de la identidad personal adolescente. Se opone a quienes la veían como un hecho instantáneo al terminar la secundaria (Parsons).'],
            ['Con Super acepta que el “concepto de sí mismo” se liga a la elección, pero lo critica por depender de la psicología diferencial; ella ==lo liga a la identidad== (O’Hara y Tiedeman: elegir es desarrollar una identidad profesional).']
          ],
          qs: [
            { id: 'lb-5.1', ty: 'mc', tr: 1, c: 0,
              q: '¿A quién se opone López Bonelli al pensar la elección como proceso?',
              o: [
                '*A quienes la veían como un hecho instantáneo al terminar la secundaria (Parsons)',
                ['A Super, porque niega el concepto de sí mismo', 'De Super acepta el concepto de sí mismo; lo critica por depender de la psicología diferencial.'],
                ['A O’Hara y Tiedeman, por ligar la elección a la identidad', 'Se apoya en ellos.'],
                ['A Ginzberg, por dividir la elección en períodos', 'Usa los períodos de Ginzberg.']
              ],
              x: 'La elección es un proceso direccional: puede acelerarse, detenerse o prolongarse. No es un hecho instantáneo.' },
            { id: 'lb-5.2', ty: 'mc', tr: 1, c: 1,
              q: '¿Qué le critica López Bonelli a Super?',
              o: [
                '*Que el “concepto de sí mismo” dependa de la psicología diferencial',
                ['Que ligue el concepto de sí mismo a la elección', 'Eso lo acepta.'],
                ['Que piense la elección como un hecho instantáneo', 'Esa es la postura de Parsons.'],
                ['Que use el método clínico']
              ],
              x: 'Acepta el concepto de sí mismo, pero no su dependencia de la psicología diferencial: ella lo liga a la identidad.' },
            { id: 'lb-5.3', ty: 'match', tr: 2, c: 1,
              q: '¿Qué hace López Bonelli con cada autor?',
              pairs: [
                ['Parsons', 'Se opone: la elección no es un hecho instantáneo'],
                ['Super', 'Acepta el concepto de sí mismo, pero critica su base diferencial'],
                ['O’Hara y Tiedeman', 'Elegir es desarrollar una identidad profesional']
              ],
              x: 'Tres autores en una frase: muy útil para cruzar en el examen.' },
            { id: 'lb-5.4', ty: 'spot', tr: 2, c: 0,
              q: 'Una parte está mal. Tocala.',
              s: ['La elección es un proceso direccional', 'que puede acelerarse, detenerse o prolongarse,', 'y se dirige al logro de una identidad vocacional-ocupacional,', '*por eso se completa al terminar la secundaria.'],
              fix: 'No se completa al terminar la secundaria: verla como un hecho instantáneo es la postura que discute (Parsons).',
              x: 'Proceso direccional, con tiempos propios, hacia una identidad vocacional-ocupacional expresada en roles.' }
          ]
        },
        {
          id: 'lb-6', title: 'Definición de elección para el examen', star: true, p: 5,
          cards: [
            ['Elegir es ==un proceso, no una decisión aislada==: una serie de decisiones a lo largo de los años, ligada a la historia personal y a las identificaciones, consciente e inconsciente a la vez. Es direccional (puede acelerarse, detenerse o prolongarse) y se orienta al logro de una [[identidad_vocacional|identidad vocacional-ocupacional]] expresada en roles. Culmina en un acto, la toma de decisión en un momento y lugar, que implica renunciar a todo lo que no se elige.'],
            [
              { h: 'Características para desarrollar' },
              { ul: [
                'No termina al ingresar a la carrera.',
                'Los chicos conocen sus intereses, pero no sus raíces.',
                'Pone en juego la identidad (“¿quién soy?, ¿quién seré?”).',
                'Implica duelo.',
                'Es proceso y acto (Rascovan).',
                'Supone pérdida y soledad ante la decisión (Cibeira).',
                'Está situada: juegan el sujeto, la oferta y el contexto (Rascovan).'
              ] }
            ]
          ],
          qs: [
            { id: 'lb-6.1', ty: 'cloze', tr: 1, c: 0, def: true,
              q: 'Completá la definición de elección (López Bonelli).',
              text: 'Elegir es un {0}, no una decisión aislada, ligada a {1}. Es direccional y se orienta al logro de una {2} expresada en roles. Culmina en un {3} que implica {4}.',
              b: [
                ['*proceso', 'hecho instantáneo', 'resultado de un test'],
                ['*la historia personal y a las identificaciones', 'las aptitudes medidas', 'la oferta del mercado'],
                ['*identidad vocacional-ocupacional', 'vocación innata', 'carrera con salida laboral'],
                ['*acto', 'puntaje', 'consejo'],
                ['*renunciar a todo lo que no se elige', 'hacer varias carreras a la vez', 'cumplir el mandato familiar']
              ],
              x: 'Proceso, historia personal e identificaciones, identidad vocacional-ocupacional, acto y renuncia. Es una de las tres definiciones clave.' },
            { id: 'lb-6.2', ty: 'multi', tr: 1, c: 1,
              q: '¿Cuáles son características de la elección para desarrollar en el examen?',
              o: [
                '*No termina al ingresar a la carrera',
                '*Implica duelo',
                '*Es proceso y acto (Rascovan)',
                '*Está situada: juegan el sujeto, la oferta y el contexto',
                ['Es un hecho instantáneo al terminar la secundaria', 'Es la postura de Parsons, que López Bonelli discute.'],
                ['Los chicos conocen las raíces de sus intereses', 'Es al revés: conocen sus intereses, pero no sus raíces.']
              ],
              x: 'Además: pone en juego la identidad y supone pérdida y soledad ante la decisión (Cibeira).' },
            { id: 'lb-6.3', ty: 'mc', tr: 2, k: 'link', c: 1,
              q: 'En las características de la elección aparece Cibeira. ¿Qué aporta?',
              o: [
                '*Que la elección supone pérdida y soledad ante la decisión',
                ['Que es proceso y acto', 'Es de Rascovan.'],
                ['Que está situada: sujeto, oferta y contexto', 'Es de Rascovan.'],
                ['Que se orienta a una identidad vocacional-ocupacional', 'Es de López Bonelli.']
              ],
              x: 'Cruce de autores: Cibeira (pérdida y soledad), Rascovan (proceso y acto; sujeto, oferta y contexto) y López Bonelli (identidad vocacional).' }
          ]
        },
        {
          id: 'lb-7', title: 'Los períodos de la elección (Ginzberg)', star: true, p: 5,
          cards: [
            [
              { rows: [
                { a: 'Elecciones fantaseadas', b: '6 a 11 años', c: 'Primeras identificaciones, deseo de ser grande, principio de placer; se juegan roles (“es el dentista y el paciente”)' },
                { a: 'Tentativo o de proyectos', b: 'Hasta los 17', c: 'Se reconocen intereses y algunas aptitudes, pero la crisis de identidad dificulta imaginarse a futuro; moratoria (Erikson)' },
                { a: 'Realista', b: 'Desde los 17 o 18', c: 'Conciencia de la necesidad de decidir; subetapas de exploración, cristalización y especificación' }
              ] }
            ],
            ['==La identidad vocacional no termina con el ingreso==: las crisis durante la carrera y en el egreso son esperables.']
          ],
          qs: [
            { id: 'lb-7.1', ty: 'match', tr: 1, c: 0,
              q: 'Uní cada período de Ginzberg con lo que pasa en él.',
              pairs: [
                ['Elecciones fantaseadas (6 a 11 años)', 'Primeras identificaciones; se juegan roles'],
                ['Tentativo o de proyectos (hasta los 17)', 'Se reconocen intereses, pero cuesta imaginarse a futuro'],
                ['Realista (desde los 17 o 18)', 'Conciencia de la necesidad de decidir']
              ],
              x: 'Fantaseadas, tentativo y realista: del juego de roles a la conciencia de tener que decidir.' },
            { id: 'lb-7.2', ty: 'cls', tr: 1, c: 0,
              q: '¿Es un período de Germain o de Ginzberg?',
              cats: ['Germain', 'Ginzberg'],
              items: [
                ['Dinámico', 0], ['Elecciones fantaseadas', 1], ['Sociológico', 0],
                ['Realista', 1], ['Examen psicotécnico', 0], ['Tentativo o de proyectos', 1]
              ],
              x: 'Germain ordena la historia de la OV; Ginzberg, los momentos de la elección de una persona.' },
            { id: 'lb-7.3', ty: 'order', tr: 2, c: 0,
              q: 'Ordená las subetapas del período realista.',
              items: ['Exploración', 'Cristalización', 'Especificación'],
              x: 'Exploración, cristalización y especificación.' },
            { id: 'lb-7.4', ty: 'mc', tr: 1, c: 1,
              q: '¿Qué pasa con la identidad vocacional cuando el joven ingresa a la carrera?',
              o: [
                '*No termina: las crisis durante la carrera y en el egreso son esperables',
                ['Se completa: ya eligió'],
                ['Pasa al período realista'],
                ['Queda en moratoria hasta recibirse']
              ],
              x: 'La identidad vocacional no termina con el ingreso.' }
          ]
        },
        {
          id: 'lb-8', title: 'Adolescencia, identidad y duelo', p: 5,
          cards: [
            ['La crisis adolescente es ruptura (pérdida y duelo) y mutación (reorganización). En lo vocacional ==se duela todo lo que no se elige==: la escuela, los compañeros, las carreras no elegidas y la omnipotencia; de ahí la fantasía de hacer varias carreras. Con Fernández Mouján, no es un duelo puro: se mezcla con un renacer.'],
            ['Con Erikson, el adolescente se pregunta ¿quién soy?, ¿quién seré? y ¿quién soy para los otros? Desear ser médico es serlo ==“al estilo de alguien”==: supone identificaciones previas.'],
            [
              { ul: [
                '**[[identidad_vocacional|Identidad vocacional]]:** la autopercepción a lo largo del tiempo en términos de roles ocupacionales; responde al por qué y al para qué de un rol, e integra las identificaciones.',
                '**[[sentimientos_identidad|Sentimientos de identidad]]:** unidad, coherencia, continuidad y mismidad (reconocerse y ser reconocido).',
                '**El riesgo:** ==“funcionar como algo al precio de dejar de ser alguien”==.'
              ] }
            ]
          ],
          qs: [
            { id: 'lb-8.1', ty: 'mc', tr: 1, c: 0,
              q: '¿De dónde sale la fantasía de hacer varias carreras?',
              o: [
                '*De que en lo vocacional se duela todo lo que no se elige, incluida la omnipotencia',
                ['De que la oferta académica casi se duplicó', 'Es un argumento de Rascovan sobre por qué hoy es más difícil elegir.'],
                ['De un mandato familiar que exige más de una carrera'],
                ['De que la decisión siempre es prematura', 'Es una idea de Ferrari (Unidad 2).']
              ],
              x: 'Se duela la escuela, los compañeros, las carreras no elegidas y la omnipotencia: de ahí la fantasía de hacer varias carreras.' },
            { id: 'lb-8.2', ty: 'mc', tr: 1, c: 2,
              q: '¿Qué es la identidad vocacional?',
              o: [
                '*La autopercepción a lo largo del tiempo en términos de roles ocupacionales: responde al por qué y al para qué de un rol',
                ['El puntaje en un test de intereses'],
                ['La vocación innata que hay que descubrir', 'Es la concepción que critica Rascovan.'],
                ['Unidad, coherencia, continuidad y mismidad', 'Esos son los sentimientos de identidad.']
              ],
              x: 'Integra las identificaciones. El riesgo: “funcionar como algo al precio de dejar de ser alguien”.' },
            { id: 'lb-8.3', ty: 'multi', tr: 2, c: 2,
              q: '¿Cuáles son los sentimientos de identidad?',
              o: ['*Unidad', '*Coherencia', '*Continuidad', '*Mismidad', ['Omnipotencia', 'Es algo que se duela en la adolescencia.'], ['Moratoria', 'Es de Erikson, en el período tentativo.']],
              x: 'Unidad, coherencia, continuidad y mismidad: reconocerse y ser reconocido.' },
            { id: 'lb-8.4', ty: 'mc', tr: 2, c: 0,
              q: 'Con Fernández Mouján, el duelo adolescente…',
              o: [
                '*No es un duelo puro: se mezcla con un renacer',
                ['Es un duelo melancólico'],
                ['Solo se refiere a la escuela'],
                ['Se evita sometiéndose al mandato familiar', 'Esa idea es de Raposo de Mensch (Unidad 2).']
              ],
              x: 'La crisis adolescente es ruptura y mutación; el duelo se mezcla con un renacer.' },
            { id: 'lb-8.5', ty: 'spot', tr: 2, c: 1,
              q: 'Una parte está mal. Tocala.',
              s: ['Desear ser médico', 'es serlo “al estilo de alguien”:', 'supone identificaciones previas,', '*por eso es una vocación innata.'],
              fix: 'Supone identificaciones previas: no hay nada innato.',
              x: 'Con Erikson: ¿quién soy?, ¿quién seré?, ¿quién soy para los otros?' }
          ]
        },
        {
          id: 'lb-9', title: 'Patologías de la identidad vocacional', p: 5,
          cards: [
            [
              { ul: [
                '**[[identidad_negativa|Identidad negativa]]:** identificarse con lo más indeseable, lo contrario de lo que la familia espera (fracasar como protesta). Es identificación con el agresor.',
                '**[[seudoidentidad|Seudoidentidad]]:** la elección es una máscara; se elige lo que otros valoran para tapar la inferioridad.',
                '**[[desorientados|Desorientados crónicos]]:** no pueden pasar a una actitud realista y necesitan tratamiento.'
              ] }
            ],
            ['Las dos primeras pueden ser transitorias. ==La identidad propia, en cambio, es síntesis, elaboración y sublimación.==']
          ],
          qs: [
            { id: 'lb-9.1', ty: 'cls', tr: 1, c: 0,
              q: '¿Qué patología describe cada frase?',
              cats: ['Identidad negativa', 'Seudoidentidad', 'Desorientado crónico'],
              items: [
                ['Fracasa como protesta contra lo que espera la familia', 0],
                ['Elige lo que otros valoran para tapar su inferioridad', 1],
                ['No puede pasar a una actitud realista y necesita tratamiento', 2],
                ['Es identificación con el agresor', 0],
                ['La elección es una máscara', 1]
              ],
              x: 'Las dos primeras pueden ser transitorias; los desorientados crónicos necesitan tratamiento.' },
            { id: 'lb-9.2', ty: 'mc', tr: 1, k: 'case', c: 0,
              q: 'Sofía elige Abogacía “porque es lo que más prestigio tiene en mi familia”, aunque no le interesa. En la entrevista aparece que se siente menos que sus primos. ¿Qué describe mejor su elección?',
              o: [
                '*Seudoidentidad',
                ['Identidad negativa', 'Sería elegir lo contrario de lo que espera la familia, como protesta.'],
                ['Desorientación crónica', 'Implicaría no poder pasar a una actitud realista.'],
                ['Identidad propia', 'La identidad propia es síntesis, elaboración y sublimación, no una máscara.']
              ],
              x: 'Elige lo que otros valoran para tapar una inferioridad: la elección funciona como máscara.' },
            { id: 'lb-9.3', ty: 'mc', tr: 2, k: 'case', c: 0,
              q: 'Martín, hijo de dos médicos, deja el secundario y anuncia que va a “no ser nada”, justo lo que más les duele a sus padres. ¿Qué patología se ve?',
              o: [
                '*Identidad negativa',
                ['Seudoidentidad', 'Sería elegir lo que otros valoran para tapar la inferioridad.'],
                ['Desorientación crónica'],
                ['Duelo adolescente esperable']
              ],
              x: 'Identificarse con lo más indeseable, lo contrario de lo que la familia espera: fracasar como protesta.' },
            { id: 'lb-9.4', ty: 'mc', tr: 1, c: 1,
              q: '¿Qué diferencia a la identidad propia de estas patologías?',
              o: [
                '*Es síntesis, elaboración y sublimación',
                ['Coincide con lo que la familia espera'],
                ['Se arma más rápido'],
                ['No incluye identificaciones']
              ],
              x: 'La identidad negativa y la seudoidentidad pueden ser transitorias; la identidad propia es síntesis, elaboración y sublimación.' }
          ]
        },
        {
          id: 'lb-10', title: 'La OV sistemática', p: 6,
          cards: [
            ['El proceso espontáneo se da por identificaciones con figuras del entorno; la complejidad social (más carreras, más información, menos certezas) lo dificulta y aumenta la consulta. En el proceso sistemático, el psicólogo es ==“un especialista en el vínculo” (Bleger)==: ayuda a elaborar los conflictos que impiden elegir, a interpretar la realidad, a corregir imágenes profesionales distorsionadas y a elaborar la identidad vocacional.'],
            ['La [[ov_sistematica|OV sistemática]] usa el método clínico; ==tiene su centro en la entrevista==, en el “aquí, ahora, conmigo”; usa instrumentos psicométricos, proyectivos y dramáticos planificados caso por caso; maneja recursos de información, y entiende la vocación como un llamado (vocare) no mágico. Es una tarea psicohigiénica que, si aparece patología, permite detectarla y derivar.']
          ],
          qs: [
            { id: 'lb-10.1', ty: 'mc', tr: 1, k: 'who', c: 0,
              q: 'En la OV sistemática, ¿qué es el psicólogo según Bleger?',
              o: [
                '*Un especialista en el vínculo',
                ['Un especialista en tests'],
                ['Un sujeto supuesto saber', 'Cerrizuela (Unidad 4) advierte que el orientador no debe quedar en ese lugar.'],
                ['Un garante del futuro del joven']
              ],
              x: 'Elabora conflictos, interpreta la realidad, corrige imágenes profesionales distorsionadas y ayuda a elaborar la identidad vocacional.' },
            { id: 'lb-10.2', ty: 'mc', tr: 1, c: 0,
              q: '¿Por qué aumenta la consulta, según López Bonelli?',
              o: [
                '*Porque la complejidad social (más carreras, más información, menos certezas) dificulta el proceso espontáneo',
                ['Porque los padres ya no acompañan a sus hijos'],
                ['Porque la escuela media dejó de dar información'],
                ['Porque los tests se volvieron más precisos']
              ],
              x: 'El proceso espontáneo se da por identificaciones con figuras del entorno; la complejidad social lo dificulta.' },
            { id: 'lb-10.3', ty: 'multi', tr: 2, c: 1,
              q: '¿Qué caracteriza a la OV sistemática?',
              o: [
                '*Usa el método clínico',
                '*Su centro es la entrevista, en el “aquí, ahora, conmigo”',
                '*Planifica los instrumentos caso por caso',
                '*Entiende la vocación como un llamado (vocare) no mágico',
                ['Aplica la misma batería de tests a todos', 'Los instrumentos se planifican caso por caso.'],
                ['Trata la patología que aparece', 'La detecta y deriva: es una tarea psicohigiénica.']
              ],
              x: 'También maneja recursos de información y es una tarea psicohigiénica.' }
          ]
        }
      ],
      figu: {
        ideas: [
          'Del examen al proceso: la orientación se centra en la identidad vocacional.',
          'Germain: cuatro períodos de la OV; ella se ubica en los dos últimos.',
          'Elección: proceso direccional hacia una identidad vocacional-ocupacional, que culmina en un acto.',
          'Ginzberg: elecciones fantaseadas, tentativo y realista.',
          'Patologías: identidad negativa, seudoidentidad y desorientados crónicos.'
        ],
        frase: 'El riesgo: “funcionar como algo al precio de dejar de ser alguien”.',
        ojo: 'Germain ordena la historia de la OV; Ginzberg, los períodos de la elección. Y la distinción actuarial y clínica es de Bohoslavsky, aunque ella la presente.'
      },
      flash: [
        'Hay un pasaje de la orientación examen a la orientación proceso.',
        'El psicólogo es “un especialista en el vínculo” (Bleger).',
        'La elección culmina en un acto que implica renunciar a todo lo que no se elige.',
        'Identidad negativa, seudoidentidad y desorientados crónicos.',
        'Usa los tests desde la hipótesis proyectiva (Rapaport).',
        'Rastrea antecedentes en el mito de las razas de Platón.'
      ]
    },

    /* ───────────────────────── RASCOVAN ───────────────────────── */
    {
      id: 'rascovan', name: 'Sergio Rascovan', short: 'Rascovan', ini: 'SR',
      emb: '<path d="M3 15.5h18M6.5 19h11"/><path d="M7.5 15.5a4.5 4.5 0 0 1 9 0"/><path d="M12 5v2.2M5.6 8.3 7 9.7M18.4 8.3 17 9.7"/>',
      src: '“Conceptos generales en OV” y “Las elecciones vocacionales en tiempos de incertidumbre”',
      pre: {
        q: 'Antes de leer, apostá: la vocación, ¿se descubre o se construye?',
        o: ['Se descubre: está oculta y hay que encontrarla', 'Se construye a lo largo de la vida', '*Ninguna de las dos, en sentido estricto'],
        x: 'Rascovan parte de “se construye”, pero va un paso más allá: descubrirla y construirla comparten un paradigma lineal. Propone pensarla como un horizonte.'
      },
      blocks: [
        {
          id: 'ras-1', title: 'Qué es la vocación', star: true, p: 6,
          cards: [
            ['[[vocatio|Vocatio]] es el llamado que viene de afuera; vocare, el llamado interno. El discurso religioso la pensó como un estado de vida al que Dios llama, y el científico, como algo hereditario: en los dos casos ==estaba oculta y había que descubrirla==, algo hoy insostenible (nadie podía tener vocación por la “educación virtual” en el siglo XIX).'],
            ['Para Rascovan la [[vocacion|vocación]] se construye a lo largo de la vida, en los vínculos con los “objetos” de la realidad social (personas, actividades, lugares), por identificación: es ==“un entramado complejo entre los deseos del sujeto y las posibilidades y ofertas del mundo sociocultural”==. Como llamado innato hacia una única actividad, no existe; como búsqueda, todos podemos tenerla.'],
            ['Va un paso más allá: “descubrirla” y “construirla” comparten un paradigma lineal y certero que supone la vocación como verdad. Propone la [[horizonte|metáfora del horizonte]]: siempre presente, observable y escurridizo, moviliza al sujeto aunque nunca lo alcance. La vocación ==“no es, es un ser siendo”==: un proceso de construcción-deconstrucción-reconstrucción de la subjetividad ligada al hacer, implicada en el deseo. La cátedra lo resume como un ejercicio de la libertad.']
          ],
          qs: [
            { id: 'ras-1.1', ty: 'cls', tr: 1, c: 0,
              q: '¿Vocatio o vocare?',
              cats: ['Vocatio', 'Vocare'],
              items: [['El llamado que viene de afuera', 0], ['El llamado interno', 1], ['El llamado no mágico de la OV sistemática (López Bonelli)', 1]],
              x: 'Vocatio: llamado externo. Vocare: llamado interno. López Bonelli entiende la vocación como un llamado (vocare) no mágico.' },
            { id: 'ras-1.2', ty: 'mc', tr: 1, c: 0,
              q: '¿Por qué hoy es insostenible pensar la vocación como algo oculto que hay que descubrir?',
              o: [
                '*Porque se construye en los vínculos con la realidad social: nadie podía tener vocación por la “educación virtual” en el siglo XIX',
                ['Porque los tests actuales ya pueden medirla'],
                ['Porque la vocación es hereditaria', 'Esa era la concepción científica, la que se vuelve insostenible.'],
                ['Porque nadie tiene vocación', 'Como búsqueda, todos podemos tenerla.']
              ],
              x: 'Discurso religioso (estado de vida) y científico (hereditaria): en los dos casos estaba oculta. Hoy es insostenible.' },
            { id: 'ras-1.3', ty: 'mc', tr: 1, c: 2,
              q: '¿Qué critica Rascovan cuando va “un paso más allá”?',
              o: [
                '*Que “descubrirla” y “construirla” comparten un paradigma lineal y certero que supone la vocación como verdad',
                ['Que la vocación no existe de ningún modo', 'Como búsqueda, todos podemos tenerla.'],
                ['Que la vocación se construye solo en la adolescencia'],
                ['Que la actuarial y la clínica tratan el contexto como escenografía', 'También es una crítica de Rascovan, pero a las modalidades, no a la idea de vocación.']
              ],
              x: 'Por eso propone el horizonte: siempre presente, observable y escurridizo; moviliza aunque nunca se alcance.' },
            { id: 'ras-1.4', ty: 'cloze', tr: 2, c: [1, 2], def: true,
              q: 'Completá la idea de vocación (Rascovan).',
              text: 'La vocación es “un {0} entre los deseos del sujeto y las posibilidades y ofertas del mundo sociocultural”. Propone la metáfora del {1}: moviliza al sujeto aunque nunca lo alcance. La vocación “no es, es {2}”.',
              b: [
                ['*entramado complejo', 'llamado innato', 'dato hereditario'],
                ['*horizonte', 'oráculo', 'camino'],
                ['*un ser siendo', 'una verdad oculta', 'un puntaje']
              ],
              x: 'Una de las tres definiciones para tener armadas. Sumale vocatio y vocare, y la crítica a descubrir o construir.' },
            { id: 'ras-1.5', ty: 'spot', tr: 2, c: 1,
              q: 'Una parte está mal. Tocala.',
              s: ['Como llamado innato hacia una única actividad,', 'la vocación no existe;', 'como búsqueda,', '*solo algunos pueden tenerla.'],
              fix: 'Como búsqueda, todos podemos tenerla.',
              x: 'La vocación se construye en los vínculos con personas, actividades y lugares, por identificación.' }
          ]
        },
        {
          id: 'ras-2', title: 'Vocación y elección', p: 6,
          cards: [
            ['Pueden gustarnos muchas cosas, pero no podemos hacerlas todas: la vocación trae aparejada la elección, y elegir es dejar afuera lo demás (tolerar lo que se deja y comprometerse con lo elegido). Elegir es ==un proceso==, ligado a la historia, a experiencias y a modelos, que se arma y se desarma a veces de manera inconsciente, ==y un acto==: la decisión en un momento y lugar.'],
            ['Juegan tres aspectos: ==el sujeto, la oferta de estudios y el contexto sociohistórico==. Para clarificarlos hay que conocer la oferta y conocerse; cuando no se puede solo, entra el orientador. Hoy elegir es más difícil porque la oferta casi se duplicó (un “mercado académico”) y el trabajo cambia y excluye.']
          ],
          qs: [
            { id: 'ras-2.1', ty: 'mc', tr: 1, c: 0,
              q: 'Para Rascovan, elegir es…',
              o: [
                '*Un proceso y un acto',
                ['Solo un acto puntual al terminar la secundaria'],
                ['Un ajuste entre posiciones y disposiciones', 'Es la noción de vocación de Bourdieu que usa Mercado (Unidad 2).'],
                ['La conclusión lógica de una deliberación razonada', 'Ferrari critica esa idea (Unidad 2).']
              ],
              x: 'Proceso (ligado a la historia, experiencias y modelos) y acto (la decisión en un momento y lugar).' },
            { id: 'ras-2.2', ty: 'multi', tr: 1, c: 1,
              q: '¿Qué tres aspectos juegan en la elección según Rascovan?',
              o: [
                '*El sujeto', '*La oferta de estudios', '*El contexto sociohistórico',
                ['El puntaje en los tests'],
                ['El mandato familiar', 'Pesa, pero es el eje de Raposo de Mensch y Mercado (Unidad 2).']
              ],
              x: 'Para clarificarlos hay que conocer la oferta y conocerse; cuando no se puede solo, entra el orientador.' },
            { id: 'ras-2.3', ty: 'mc', tr: 2, c: 1,
              q: '¿Por qué hoy elegir es más difícil, según Rascovan?',
              o: [
                '*Porque la oferta casi se duplicó (un “mercado académico”) y el trabajo cambia y excluye',
                ['Porque la escuela media no da competencias', 'Es la crisis de transmisión de Cibeira.'],
                ['Porque la decisión siempre es prematura', 'Es de Ferrari (Unidad 2).'],
                ['Porque ya no existen los gabinetes de orientación']
              ],
              x: 'Más oferta (“mercado académico”) y un trabajo que cambia y excluye.' }
          ]
        },
        {
          id: 'ras-3', title: 'Lo vocacional es un campo y no un objeto', star: true, p: 7,
          cards: [
            ['Es un [[campo|campo]] porque ==en él se cruzan variables sociales, políticas, económicas, culturales y psicológicas==, irreductibles a una sola disciplina: un nudo o una encrucijada.'],
            [
              'Abordarlo exige:',
              { ul: [
                'Una “caja de herramientas” de saberes y una epistemología crítica, con la noción de [[transdisciplina|transdisciplina]] de Ana María Fernández: atravesar un tema con distintos saberes sin unificarlos en una teoría total.',
                'Una perspectiva social: el contexto organiza el trabajo en cada época (“[[primer_orden|objetividad de primer orden]]”, Bourdieu).',
                'Una perspectiva subjetiva: lo vocacional se liga a la dialéctica del deseo. ==“No hay un objeto necesario para un sujeto”==: la búsqueda de objetos vocacionales es incesante y contingente.'
              ] }
            ]
          ],
          qs: [
            { id: 'ras-3.1', ty: 'mc', tr: 1, c: 0,
              q: '¿Por qué lo vocacional es un campo y no un objeto?',
              o: [
                '*Porque en él se cruzan variables sociales, políticas, económicas, culturales y psicológicas, irreductibles a una sola disciplina',
                ['Porque la vocación es un objeto oculto que hay que descubrir'],
                ['Porque lo estudia una sola disciplina, la psicología'],
                ['Porque la elección es un proceso direccional', 'Es la idea de elección de López Bonelli.']
              ],
              x: 'Un nudo o una encrucijada. Es de lo más preguntado.' },
            { id: 'ras-3.2', ty: 'match', tr: 1, c: 1,
              q: 'Uní cada exigencia con su contenido.',
              pairs: [
                ['Caja de herramientas', 'Transdisciplina (Ana María Fernández)'],
                ['Perspectiva social', 'Objetividad de primer orden (Bourdieu)'],
                ['Perspectiva subjetiva', 'No hay un objeto necesario para un sujeto']
              ],
              x: 'Tres exigencias para abordar el campo: caja de herramientas, perspectiva social y perspectiva subjetiva.' },
            { id: 'ras-3.3', ty: 'mc', tr: 2, c: 1,
              q: '“No hay un objeto necesario para un sujeto”. ¿Qué implica para lo vocacional?',
              o: [
                '*Que la búsqueda de objetos vocacionales es incesante y contingente',
                ['Que cada sujeto tiene una única carrera para la que nació'],
                ['Que el sujeto no puede elegir'],
                ['Que el mercado define el objeto']
              ],
              x: 'Lo vocacional se liga a la dialéctica del deseo.' },
            { id: 'ras-3.4', ty: 'spot', tr: 2, c: 1,
              q: 'Una parte está mal. Tocala.',
              s: ['La transdisciplina', 'es atravesar un tema con distintos saberes', '*unificándolos en una teoría total', '(noción de Ana María Fernández).'],
              fix: 'Es atravesar un tema con distintos saberes sin unificarlos en una teoría total.',
              x: 'Por eso se habla de una “caja de herramientas” de saberes.' }
          ]
        },
        {
          id: 'ras-4', title: 'Crítica a las modalidades y paradigma crítico', p: 7,
          cards: [
            ['La psicotécnica y la clínica, con todas sus diferencias, ==comparten un molde hegemónico==: recortan el problema en lo individual y tratan el contexto como “escenografía”, no como “un contexto que se hace texto”.'],
            ['Rascovan adhiere a un [[paradigma_critico|paradigma crítico]] que articula siempre lo singular con lo colectivo, ubica lo vocacional en la Salud Mental Comunitaria y lo define por tres categorías: ==subjetividad, educación y trabajo==. De Castoriadis toma la consigna “pensar lo que hacemos y saber lo que pensamos”. La intervención se piensa por sectores (salud, educación, trabajo), tipos (psicológica, pedagógica, social) y niveles (individual, grupal, institucional, comunitario).']
          ],
          qs: [
            { id: 'ras-4.1', ty: 'mc', tr: 1, c: 0,
              q: '¿Qué les critica Rascovan a la modalidad psicotécnica y a la clínica?',
              o: [
                '*Que comparten un molde hegemónico: recortan lo individual y tratan el contexto como “escenografía”',
                ['Que la clínica no usa tests'],
                ['Que la actuarial pregunta “quién es y cómo elige”', 'Esa es la pregunta de la clínica.'],
                ['Que solo la actuarial ignora el contexto', 'Les critica lo mismo a las dos.']
              ],
              x: 'El contexto como escenografía y no como “un contexto que se hace texto”.' },
            { id: 'ras-4.2', ty: 'multi', tr: 1, c: 1,
              q: '¿Con qué tres categorías define Rascovan lo vocacional?',
              o: ['*Subjetividad', '*Educación', '*Trabajo', ['Familia'], ['Aptitudes'], ['Mercado']],
              x: 'Subjetividad, educación y trabajo, dentro de un paradigma crítico que articula lo singular con lo colectivo.' },
            { id: 'ras-4.3', ty: 'cls', tr: 2, c: 1,
              q: '¿Es un sector, un tipo o un nivel de intervención?',
              cats: ['Sector', 'Tipo', 'Nivel'],
              items: [['Salud', 0], ['Pedagógica', 1], ['Comunitario', 2], ['Trabajo', 0], ['Psicológica', 1], ['Grupal', 2]],
              x: 'Sectores: salud, educación, trabajo. Tipos: psicológica, pedagógica, social. Niveles: individual, grupal, institucional, comunitario.' },
            { id: 'ras-4.4', ty: 'mc', tr: 2, k: 'who', c: 1,
              q: '“Pensar lo que hacemos y saber lo que pensamos”. ¿De quién toma Rascovan esta consigna?',
              o: ['*Castoriadis', ['Bourdieu', 'De Bourdieu toma la “objetividad de primer orden”.'], ['Castel', 'De Castel, la “metamorfosis de la cuestión social”.'], ['Ana María Fernández', 'De ella, la transdisciplina.']],
              x: 'Rascovan cita a varios autores: conviene tener claro qué toma de cada uno.' }
          ]
        },
        {
          id: 'ras-5', title: 'Las elecciones en tiempos de incertidumbre', p: 7,
          cards: [
            [
              { ul: [
                'Los problemas vocacionales están atravesados por incertidumbre, fragmentación, desocupación y precarización: es la ==“[[metamorfosis|metamorfosis de la cuestión social]]” (Castel)==, el derrumbe de la sociedad salarial que organizaba la vida alrededor del trabajo.',
                'Terminar la secundaria es una crisis: cuesta entrar al mundo adulto y amenaza la exclusión, incluso a quienes todavía están adentro.',
                'La elección “es un hacer que va construyendo el ser”: decimos “soy ingeniero” y no “hago ingeniería”.'
              ] }
            ],
            [
              { ul: [
                'Hay que ==des-mistificar la “libre elección”==: si solo se elige entre formatos prefabricados por el mercado, la libertad es fútil. La OV debe abrir espacios para resistir creativamente roles sin sentido para el sujeto.',
                'La OV es un “invento” de la modernidad. En sentido estricto, facilita la elección de objetos vocacionales; en sentido amplio, ayuda a cada sujeto a reconocer su posición deseante para proyectarse.'
              ] }
            ]
          ],
          qs: [
            { id: 'ras-5.1', ty: 'mc', tr: 1, c: 0,
              q: '¿Qué es la “metamorfosis de la cuestión social” (Castel)?',
              o: [
                '*El derrumbe de la sociedad salarial que organizaba la vida alrededor del trabajo',
                ['El pasaje de la orientación examen a la orientación proceso', 'Es la tesis de López Bonelli.'],
                ['La crisis de transmisión de la escuela media', 'Es Kaës, en Cibeira.'],
                ['El aumento de la oferta académica', 'Es otro argumento de Rascovan.']
              ],
              x: 'Incertidumbre, fragmentación, desocupación y precarización atraviesan los problemas vocacionales.' },
            { id: 'ras-5.2', ty: 'mc', tr: 1, c: 1,
              q: '¿Por qué hay que “des-mistificar la libre elección”?',
              o: [
                '*Porque si solo se elige entre formatos prefabricados por el mercado, la libertad es fútil',
                ['Porque la elección la toma el orientador'],
                ['Porque la vocación es innata y no se elige'],
                ['Porque elegir siempre es renunciar', 'Es cierto que elegir es renunciar, pero no es el motivo de esta crítica.']
              ],
              x: 'La OV debe abrir espacios para resistir creativamente roles sin sentido para el sujeto.' },
            { id: 'ras-5.3', ty: 'mc', tr: 2, c: 0,
              q: 'Decimos “soy ingeniero” y no “hago ingeniería”. ¿Qué ilustra?',
              o: [
                '*Que la elección es un hacer que va construyendo el ser',
                ['Que la profesión es una máscara', 'Eso se acerca a la seudoidentidad de López Bonelli.'],
                ['Que la vocación es hereditaria'],
                ['Que la identidad vocacional termina con el título']
              ],
              x: 'La elección “es un hacer que va construyendo el ser”.' },
            { id: 'ras-5.4', ty: 'mc', tr: 2, c: 1,
              q: 'En sentido amplio, la OV…',
              o: [
                '*Ayuda a cada sujeto a reconocer su posición deseante para proyectarse',
                ['Facilita la elección de objetos vocacionales', 'Eso es en sentido estricto.'],
                ['Informa la oferta educativa'],
                ['Mide aptitudes e intereses']
              ],
              x: 'La OV es un “invento” de la modernidad: en sentido estricto facilita la elección de objetos; en sentido amplio, el reconocimiento de la posición deseante.' }
          ]
        }
      ],
      figu: {
        ideas: [
          'Vocatio (llamado externo) y vocare (llamado interno).',
          'Vocación: “un entramado complejo” entre deseos y ofertas; un horizonte, “un ser siendo”.',
          'Lo vocacional es un campo y no un objeto.',
          'Crítica: psicotécnica y clínica tratan el contexto como “escenografía”.',
          'Elegir es proceso y acto; hay que des-mistificar la “libre elección”.'
        ],
        frase: 'La vocación “no es, es un ser siendo”.',
        ojo: 'Proceso y acto (Rascovan) no es lo mismo que proceso direccional (López Bonelli). Y él critica a las dos modalidades, también a la clínica.'
      },
      flash: [
        'La vocación “no es, es un ser siendo”.',
        'Lo vocacional es un campo y no un objeto.',
        'Propone la metáfora del horizonte.',
        'Hay que des-mistificar la “libre elección”.',
        'La OV es un “invento” de la modernidad.',
        'Psicotécnica y clínica tratan el contexto como “escenografía”.',
        'Vocatio es el llamado externo; vocare, el interno.'
      ]
    },

    /* ───────────────────────── ROCHA ───────────────────────── */
    {
      id: 'rocha', name: 'Marcelo Rocha', short: 'Rocha', ini: 'MR',
      emb: '<path d="M4 5.5h16V16H10l-6 4.5z"/><path d="M8.5 10.75h.01M12 10.75h.01M15.5 10.75h.01"/>',
      src: 'Capítulos sobre OV y discapacidad', note: 'Entra todo', star: true,
      pre: {
        q: 'Antes de leer, apostá: una persona con discapacidad intelectual, ¿puede elegir quién ser?',
        o: ['*Sí: si desea, puede elegir', 'No: eso lo define su diagnóstico', 'Solo si la familia decide por ella'],
        x: 'Para Rocha, la discapacidad no impide desear ni elegir quién ser en la vida.'
      },
      blocks: [
        {
          id: 'roc-1', title: 'Sujeto deseante, huellas y veredictos', star: true, p: 8,
          cards: [
            [
              { h: 'El sujeto con discapacidad es un sujeto deseante' },
              { quote: 'La discapacidad no impide que una persona pueda desear ni tampoco elegir quién ser en la vida.' },
              'Todo aquel que desea puede elegir, y es mejor que lo haga desde su propio deseo. ==Desea porque fue deseado y hablado por otros==: es el lenguaje el que le da un lugar.'
            ],
            [
              { h: 'La estructura subjetiva' },
              { ul: [
                'La discapacidad no causa al sujeto, pero ==deja huellas==: inscripciones psíquicas que pueden aparecer como síntomas o rasgos de carácter.',
                'Al nacer, el hijo real reemplaza al soñado: es el [[duelo_inaugural|duelo familiar inaugural]]. La madre es el agente de intermediación simbólica; si no habilita la metáfora paterna, el niño queda en un lugar “de puro real”.'
              ] }
            ],
            ['Los veredictos médicos mal fundamentados se vuelven “enemigos de las posibilidades de construcción del futuro”. Después viene el recorrido por las instituciones (¿escuela común o especial?, ¿centro de día?). El orientador debe ==“reconstruir, visualizar y [[despatologizar|despatologizar]] estas historias”== para que no se vuelvan destinos prefijados.']
          ],
          qs: [
            { id: 'roc-1.1', ty: 'mc', tr: 1, c: 0,
              q: 'Para Rocha, ¿por qué el sujeto con discapacidad puede elegir?',
              o: [
                '*Porque la discapacidad no impide desear, y todo aquel que desea puede elegir',
                ['Porque el orientador elige por él según sus posibilidades reales'],
                ['Porque el diagnóstico médico define qué puede hacer', 'Los veredictos mal fundamentados son “enemigos” del futuro.'],
                ['Porque primero se lo rehabilita', 'La rehabilitación es el eje de la Terapia Ocupacional, no de la OV.']
              ],
              x: 'Desea porque fue deseado y hablado por otros: es el lenguaje el que le da un lugar.' },
            { id: 'roc-1.2', ty: 'mc', tr: 1, c: 1,
              q: '¿Qué es el “duelo familiar inaugural”?',
              o: [
                '*Que al nacer, el hijo real reemplaza al soñado',
                ['El duelo del propio sujeto cuando adquiere la discapacidad', 'Eso pasa en la discapacidad adquirida.'],
                ['El duelo por las carreras no elegidas', 'Es el duelo vocacional de López Bonelli.'],
                ['El duelo de los padres cuando el hijo se va de casa']
              ],
              x: 'La madre es el agente de intermediación simbólica: si no habilita la metáfora paterna, el niño queda en un lugar “de puro real”.' },
            { id: 'roc-1.3', ty: 'mc', tr: 1, c: 2,
              q: 'Frente a los veredictos médicos mal fundamentados, ¿qué debe hacer el orientador?',
              o: [
                '*“Reconstruir, visualizar y despatologizar estas historias” para que no se vuelvan destinos prefijados',
                ['Confirmarlos con tests'],
                ['Derivar a Terapia Ocupacional'],
                ['Evitar hablar del recorrido institucional']
              ],
              x: 'Los veredictos mal fundamentados son “enemigos de las posibilidades de construcción del futuro”.' },
            { id: 'roc-1.4', ty: 'spot', tr: 2, c: 1,
              q: 'Una parte está mal. Tocala.',
              s: ['La discapacidad', '*causa al sujeto', 'y deja huellas', 'que pueden aparecer como síntomas o rasgos de carácter.'],
              fix: 'La discapacidad no causa al sujeto, pero deja huellas.',
              x: 'Huellas: inscripciones psíquicas que pueden aparecer como síntomas o rasgos de carácter.' }
          ]
        },
        {
          id: 'roc-2', title: 'Cuerpo propio, Edipo y tipo de discapacidad', star: true, p: 8,
          cards: [
            ['==[[trasvasante|Narcisismo trasvasante]]== (Bleichmar, vía Silberkasten): para que el cuerpo se vuelva propio, la madre debe ceder algo de sí. De eso depende que el sujeto quede como objeto a cuidar o pueda advenir como objeto de deseo.'],
            ['Obstáculos para salir del Edipo (Silberkasten): la dificultad para un proyecto identificatorio a futuro, con el “No” como corsé del yo; las necesidades autoconservativas, que impiden abandonar el objeto; la imposibilidad del “asesinato” del padre (Winnicott), y la falta de grupo de pertenencia. ==Su heredero es el [[negativismo|negativismo]]== (“no quiere”, “no puede”).'],
            ['Congénita o adquirida: ==en la adquirida el duelo es del propio sujeto== y se reactiva en momentos culturales (escolaridad, adolescencia, fin de la secundaria, ingreso al trabajo). No cuesta lo mismo construirse con la discapacidad que adquirirla después.']
          ],
          qs: [
            { id: 'roc-2.1', ty: 'mc', tr: 1, c: 0,
              q: '¿Qué es el narcisismo trasvasante (Bleichmar, vía Silberkasten)?',
              o: [
                '*Para que el cuerpo se vuelva propio, la madre debe ceder algo de sí',
                ['El reordenamiento narcisista del adolescente que elige', 'Es Cibeira, hablando del sujeto que elige.'],
                ['La omnipotencia que se duela al elegir'],
                ['La identificación con el agresor', 'Es la identidad negativa de López Bonelli.']
              ],
              x: 'De eso depende que el sujeto quede como objeto a cuidar o pueda advenir como objeto de deseo.' },
            { id: 'roc-2.2', ty: 'mc', tr: 1, c: 1,
              q: '¿Cuál es el heredero de los obstáculos para salir del Edipo?',
              o: ['*El negativismo (“no quiere”, “no puede”)', ['La seudoidentidad'], ['La identidad negativa', 'Es una patología de la identidad vocacional (López Bonelli).'], ['El furor sanandi', 'Es un riesgo del orientador (Suárez).']],
              x: 'El negativismo: “no quiere”, “no puede”.' },
            { id: 'roc-2.3', ty: 'multi', tr: 2, c: 1,
              q: '¿Cuáles son obstáculos para salir del Edipo (Silberkasten)?',
              o: [
                '*Dificultad para un proyecto identificatorio a futuro (el “No” como corsé del yo)',
                '*Necesidades autoconservativas que impiden abandonar el objeto',
                '*Imposibilidad del “asesinato” del padre (Winnicott)',
                '*Falta de grupo de pertenencia',
                ['Exceso de información sobre carreras'],
                ['Desempleo estructural', 'Es el mundo del trabajo en Cibeira.']
              ],
              x: 'Cuatro obstáculos; su heredero es el negativismo.' },
            { id: 'roc-2.4', ty: 'mc', tr: 1, c: 2,
              q: '¿Qué distingue a la discapacidad adquirida de la congénita?',
              o: [
                '*En la adquirida el duelo es del propio sujeto y se reactiva en momentos culturales',
                ['En la adquirida no hay duelo'],
                ['La congénita no deja huellas'],
                ['Las dos cuestan lo mismo']
              ],
              x: 'No cuesta lo mismo construirse con la discapacidad que adquirirla después.' }
          ]
        },
        {
          id: 'roc-3', title: 'Seis puntos de la OV con personas con discapacidad', star: true, p: 8,
          cards: [
            ['A diferencia de la Terapia Ocupacional, que trabaja en el eje rehabilitativo, ==la OV apunta al desarrollo del ser mediante la producción de subjetividad==.'],
            [
              { ol: [
                '**El momento de la elección:** no hay “un momento”, sino múltiples tiempos no institucionalizados, según el grado de discapacidad, la estructuración subjetiva, la función familiar y la historia institucional.',
                '**El pasaje a la adultez:** no hay rito ni espacio instituido (un “vacío formal”); pesan la sobreprotección y los imaginarios de infantilización, caridad y lástima.',
                '**El foco del proceso:** con compromiso intelectual, se dirige a la orientación ocupacional y a construir el “ser adulto” sobre las posibilidades reales.'
              ] }
            ],
            [
              { ol: [
                '**El lugar del deseo:** suele quedar obturado, porque el sujeto ocupó el lugar de objeto a cuidar (se le compra ropa o se lo anota en talleres sin consultarle).',
                '**La OV como instancia crítica** de los lugares cristalizados y a favor de los derechos y deseos de estas personas.',
                '**El lugar de la familia:** trabajar con ella es parte de la tarea; hay que prever resistencias cuando el joven cambia de posición subjetiva (Mannoni).'
              ], start: 4 }
            ]
          ],
          qs: [
            { id: 'roc-3.1', ty: 'mc', tr: 1, c: 0,
              q: '¿En qué se diferencia la OV de la Terapia Ocupacional, según Rocha?',
              o: [
                '*La TO trabaja en el eje rehabilitativo; la OV apunta al desarrollo del ser mediante la producción de subjetividad',
                ['La OV trabaja en el eje rehabilitativo y la TO en la subjetividad', 'Es al revés.'],
                ['La OV mide aptitudes y la TO no'],
                ['No se diferencian']
              ],
              x: 'Producción de subjetividad frente a rehabilitación.' },
            { id: 'roc-3.2', ty: 'match', tr: 1, c: [1, 2],
              q: 'Uní cada punto con su idea.',
              pairs: [
                ['El momento de la elección', 'Múltiples tiempos no institucionalizados'],
                ['El pasaje a la adultez', 'Un “vacío formal”: no hay rito ni espacio instituido'],
                ['El lugar del deseo', 'Suele quedar obturado: el sujeto ocupó el lugar de objeto a cuidar'],
                ['El lugar de la familia', 'Trabajar con ella y prever resistencias (Mannoni)']
              ],
              x: 'Los seis: momento de la elección, pasaje a la adultez, foco del proceso, lugar del deseo, OV como instancia crítica y lugar de la familia.' },
            { id: 'roc-3.3', ty: 'mc', tr: 2, k: 'case', c: 2,
              q: 'A Lucas, de 20 años, la familia le compra la ropa y lo anotó en tres talleres sin preguntarle. ¿Qué punto de Rocha ilustra?',
              o: ['*El lugar del deseo', ['El momento de la elección'], ['El foco del proceso'], ['La diferencia con la Terapia Ocupacional']],
              x: 'El deseo queda obturado porque el sujeto ocupa el lugar de objeto a cuidar: se le compra ropa o se lo anota en talleres sin consultarle.' },
            { id: 'roc-3.4', ty: 'multi', tr: 2, c: 1,
              q: 'En el pasaje a la adultez, ¿qué pesa?',
              o: ['*Sobreprotección', '*Infantilización', '*Caridad', '*Lástima', ['Omnipotencia'], ['Meritocracia', 'El discurso meritocrático aparece en Suárez.']],
              x: 'No hay rito ni espacio instituido: pesan la sobreprotección y los imaginarios de infantilización, caridad y lástima.' }
          ]
        },
        {
          id: 'roc-4', title: 'OV con compromiso intelectual', star: true, p: 9,
          cards: [
            ['Es “una práctica que apuesta a un proceso de elaboración psíquica”, paso necesario para las transiciones al mundo adulto. ==No siempre apunta a elegir un objeto vocacional: sirve de eslabón hacia la autonomía==. No prioriza lo diagnóstico ni lo orgánico, sino la causalidad psíquica y social.'],
            [
              { ul: [
                'Hay un [[empobrecimiento|empobrecimiento imaginario del futuro]]: el déficit hace que prevalezca lo actual y se posterga el “vector futuro”.',
                'La OV produce ==[[cortes|cortes simbólicos]]== que no se dan naturalmente en sus vidas: una “chance histórica” para subvertir posiciones cristalizadas.'
              ] }
            ],
            [
              { ul: [
                'El proyecto autónomo depende ==menos del cociente intelectual que del lugar en el discurso materno==, en la familia y en el otro social (Mannoni).',
                'El orientador apunta a un desmantelamiento de la discapacidad a través del grupo y, después, a construir algo desde el propio deseo. Muchas veces se trabaja en lo anterior a la elección.'
              ] }
            ]
          ],
          qs: [
            { id: 'roc-4.1', ty: 'mc', tr: 1, c: 0,
              q: 'Con compromiso intelectual, ¿a qué apunta la OV?',
              o: [
                '*No siempre a elegir un objeto vocacional: sirve de eslabón hacia la autonomía',
                ['A diagnosticar el grado de déficit', 'No prioriza lo diagnóstico ni lo orgánico.'],
                ['A ubicar al sujeto en un taller'],
                ['A elegir una carrera universitaria']
              ],
              x: 'Es “una práctica que apuesta a un proceso de elaboración psíquica”.' },
            { id: 'roc-4.2', ty: 'mc', tr: 1, c: 1,
              q: '¿Qué son los “cortes simbólicos” que produce la OV?',
              o: [
                '*Cortes que no se dan naturalmente en sus vidas: una “chance histórica” para subvertir posiciones cristalizadas',
                ['Interrupciones del proceso por razones médicas'],
                ['Los límites que pone la familia'],
                ['La derivación a tratamiento']
              ],
              x: 'La OV funciona como un corte que habilita cambiar de posición.' },
            { id: 'roc-4.3', ty: 'mc', tr: 2, c: 2,
              q: 'Según Rocha (con Mannoni), ¿de qué depende el proyecto autónomo?',
              o: [
                '*Menos del cociente intelectual que del lugar en el discurso materno, en la familia y en el otro social',
                ['Sobre todo del cociente intelectual'],
                ['Del diagnóstico médico'],
                ['De la oferta de talleres']
              ],
              x: 'El orientador apunta a desmantelar la discapacidad a través del grupo y, después, a construir algo desde el propio deseo.' },
            { id: 'roc-4.4', ty: 'spot', tr: 2, c: 1,
              q: 'Una parte está mal. Tocala.',
              s: ['Hay un empobrecimiento imaginario del futuro:', 'el déficit hace que prevalezca lo actual', '*y se adelanta', 'el “vector futuro”.'],
              fix: 'El “vector futuro” se posterga.',
              x: 'Prevalece lo actual y se posterga el futuro.' }
          ]
        },
        {
          id: 'roc-5', title: 'La pregunta en OV', star: true, p: 9,
          cards: [
            [
              { cmp: { cols: ['Sin discapacidad', 'Con discapacidad intelectual'], rows: [
                ['La pregunta', '¿Después del secundario qué?', '¿Qué será de él cuando ya no estemos?'],
                ['Cuándo', 'Generalmente a los 18 años', 'Sin edad determinada'],
                ['El enunciado', 'Por el “hacer”', 'Por el “¿podrá hacer?”'],
                ['Quién la formula', 'El sujeto', 'La familia']
              ] } }
            ],
            ['Lo común es la preocupación por el futuro; ==lo distinto es que el sujeto pierde el protagonismo==. Para sostener este trabajo hace falta el deseo de hacer algo por el otro.']
          ],
          qs: [
            { id: 'roc-5.1', ty: 'cls', tr: 1, c: 0,
              q: '¿Corresponde a la pregunta sin discapacidad o con discapacidad intelectual?',
              cats: ['Sin discapacidad', 'Con discapacidad'],
              items: [
                ['“¿Qué será de él cuando ya no estemos?”', 1],
                ['La formula el sujeto', 0],
                ['Sin edad determinada', 1],
                ['Enunciada por el “hacer”', 0],
                ['Enunciada por el “¿podrá hacer?”', 1],
                ['La formula la familia', 1]
              ],
              x: 'Con discapacidad intelectual, la pregunta la formula la familia, sin edad determinada, por el “¿podrá hacer?”.' },
            { id: 'roc-5.2', ty: 'mc', tr: 1, c: 1,
              q: '¿Qué tienen en común las dos preguntas y qué las distingue?',
              o: [
                '*En común, la preocupación por el futuro; lo distinto es que el sujeto pierde el protagonismo',
                ['En común, la edad; lo distinto, el tipo de carrera'],
                ['En común, que las formula el sujeto; lo distinto, el enunciado'],
                ['No tienen nada en común']
              ],
              x: 'Para sostener este trabajo hace falta el deseo de hacer algo por el otro.' }
          ]
        },
        {
          id: 'roc-6', title: 'Identidad, autonomía y casos', p: 9,
          cards: [
            [
              { h: 'Identidad y autonomía' },
              'Bauman piensa la identidad como algo no cerrado; Rascovan prefiere hablar de subjetividad, que se conforma con otros. Al colectivo de la discapacidad la sociedad le otorga identidades selladas, como la del “desocupado”, y el orientador debe ==deconstruir el “[[deficit|discurso del déficit]]”== que produce el saber médico-psiquiátrico. La autonomía se analiza por la posición en la fantasmática familiar, los trayectos que den herramientas y el papel del Estado y de la sociedad.'
            ],
            [
              { h: 'Casos para aplicar' },
              { kase: { name: 'Daniel', meta: '17 años, agenesia del cuerpo calloso', text: 'Idealiza Educación Física; la madre “no lo ve” y en la familia falta reconocer los límites. Un dispositivo de grupo pequeño (“cartel”) le permite descubrir Técnico en sonido.' } }
            ],
            [
              { kase: { name: 'Emilia', meta: '23 años, parálisis cerebral', text: 'Estudia una carrera que responde al deseo materno, y la madre “habla por ella”; la orientación virtual le da un espacio propio y la conecta con la pintura y con conseguir un trabajo.' } },
              'Los dos casos muestran ==lo central de Rocha: escuchar el deseo del sujeto y no el veredicto ni el mandato familiar==.'
            ]
          ],
          qs: [
            { id: 'roc-6.1', ty: 'mc', tr: 1, c: 0,
              q: '¿Qué debe deconstruir el orientador, según Rocha?',
              o: ['*El “discurso del déficit” que produce el saber médico-psiquiátrico', ['La identidad vocacional del sujeto'], ['El encuadre'], ['La oferta educativa']],
              x: 'La sociedad le otorga a este colectivo identidades selladas, como la del “desocupado”.' },
            { id: 'roc-6.2', ty: 'multi', tr: 2, c: 0,
              q: '¿Por qué ejes se analiza la autonomía?',
              o: [
                '*La posición en la fantasmática familiar', '*Los trayectos que den herramientas', '*El papel del Estado y de la sociedad',
                ['El cociente intelectual', 'El proyecto autónomo depende menos del CI que del lugar en el discurso materno.'],
                ['El diagnóstico médico']
              ],
              x: 'Fantasmática familiar, trayectos y el papel del Estado y la sociedad.' },
            { id: 'roc-6.3', ty: 'mc', tr: 2, k: 'link', c: 0,
              q: 'En Rocha aparecen Bauman y Rascovan. ¿Qué prefiere Rascovan?',
              o: ['*Hablar de subjetividad, que se conforma con otros', ['Hablar de identidad como algo no cerrado', 'Esa es la idea de Bauman.'], ['Hablar de identidades selladas'], ['Hablar de vocación como llamado interno']],
              x: 'Bauman: identidad no cerrada. Rascovan: subjetividad, que se conforma con otros.' },
            { id: 'roc-6.4', ty: 'mc', tr: 1, k: 'case', c: 1,
              q: 'En el caso de Daniel, ¿qué le permite descubrir Técnico en sonido?',
              o: ['*Un dispositivo de grupo pequeño (“cartel”)', ['Un test de aptitudes'], ['La orientación virtual', 'Eso es en el caso de Emilia.'], ['El veredicto médico']],
              x: 'Daniel idealizaba Educación Física y en la familia faltaba reconocer los límites.' },
            { id: 'roc-6.5', ty: 'mc', tr: 1, k: 'case', c: 2,
              q: '¿Qué muestra el caso de Emilia?',
              o: [
                '*Que estudia una carrera que responde al deseo materno, y la orientación le da un espacio propio',
                ['Que idealiza Educación Física y la madre “no lo ve”', 'Es el caso de Daniel.'],
                ['Que su diagnóstico define qué puede estudiar'],
                ['Que elige desde una identidad negativa']
              ],
              x: 'La madre “habla por ella”; la orientación virtual la conecta con la pintura y con conseguir un trabajo.' },
            { id: 'roc-6.6', ty: 'mc', tr: 2, c: 2,
              q: '¿Qué tienen en común los casos de Daniel y Emilia?',
              o: [
                '*Escuchar el deseo del sujeto y no el veredicto ni el mandato familiar',
                ['Los dos se resolvieron con tests'],
                ['Los dos terminaron en una carrera universitaria'],
                ['En los dos la familia reconoce bien los límites']
              ],
              x: 'Para el examen: aplicalo a Daniel o a Emilia. Deseo propio frente al familiar, límites sin destino prefijado.' }
          ]
        }
      ],
      figu: {
        ideas: [
          'El sujeto con discapacidad es un sujeto deseante.',
          'Los veredictos médicos no deben volverse destinos: hay que despatologizar.',
          'Seis puntos: momento, adultez, foco, deseo, instancia crítica y familia.',
          'La pregunta la formula la familia: “¿qué será de él cuando ya no estemos?”.',
          'La OV produce cortes simbólicos y desmantela la discapacidad a través del grupo.'
        ],
        frase: 'La discapacidad no impide que una persona pueda desear ni tampoco elegir quién ser en la vida.',
        ojo: 'La OV no es Terapia Ocupacional: no trabaja en el eje rehabilitativo, sino en la producción de subjetividad. Rocha vuelve en la Unidad 3, con el rol del orientador.'
      },
      flash: [
        'La discapacidad no impide desear ni elegir quién ser en la vida.',
        'Hay que despatologizar los veredictos médicos.',
        '“¿Qué será de él cuando ya no estemos?”',
        'La OV produce cortes simbólicos.',
        'El proyecto autónomo depende menos del cociente intelectual que del lugar en el discurso materno.',
        'El caso de Daniel, que descubre Técnico en sonido.',
        'El caso de Emilia, cuya madre “habla por ella”.'
      ]
    },

    /* ───────────────────────── SUÁREZ ───────────────────────── */
    {
      id: 'suarez', name: 'Gabriela Suárez', short: 'Suárez', ini: 'GS',
      emb: '<rect x="2.5" y="9" width="11" height="6" rx="3"/><rect x="10.5" y="9" width="11" height="6" rx="3"/>',
      src: 'OV con jóvenes de sectores populares que quedaron afuera del sistema',
      pre: {
        q: 'Antes de leer, apostá: con jóvenes que quedaron afuera del sistema, ¿orientar empieza por elegir una carrera?',
        o: ['Sí, como con cualquier joven', '*No: empieza por reconocerlo como sujeto de derechos', 'No: empieza por un test de aptitudes'],
        x: 'En el Envión, orientar no empieza por elegir una carrera: primero hay que reconocer al joven como sujeto de derechos.'
      },
      blocks: [
        {
          id: 'sua-1', title: 'Jóvenes desafiliados', p: 10,
          cards: [
            ['Suárez parte del daño que dejaron las políticas neoliberales: desocupación, ruptura del lazo social y lo que Castel llama [[desafiliacion|desafiliación]]. Los jóvenes más vulnerables son ==la tercera generación de desempleados==: no vieron a sus padres trabajar de forma estable, viven la escuela como un lugar ajeno y cargan con un discurso meritocrático que convierte sus derechos no cumplidos en fracasos personales.'],
            ['Quedan por fuera del sistema, ==sin la moratoria social que supone la adolescencia== y sin poder imaginarse en un trabajo distinto del de su entorno, que suele ser precario.']
          ],
          qs: [
            { id: 'sua-1.1', ty: 'mc', tr: 1, c: 0,
              q: '¿Quiénes son, para Suárez, los jóvenes más vulnerables?',
              o: [
                '*La tercera generación de desempleados: no vieron a sus padres trabajar de forma estable',
                ['Los que eligen desde una seudoidentidad'],
                ['Los que abandonan la universidad'],
                ['Los hijos de familias con negocio propio']
              ],
              x: 'Viven la escuela como un lugar ajeno y cargan con un discurso meritocrático.' },
            { id: 'sua-1.2', ty: 'mc', tr: 1, k: 'link', c: 0,
              q: 'Suárez usa un concepto de Castel. ¿Cuál es, y dónde apareció Castel antes?',
              o: [
                '*Desafiliación; antes, en Rascovan, con la “metamorfosis de la cuestión social”',
                ['Crisis de transmisión; antes, en Cibeira', 'La crisis de transmisión es de Kaës.'],
                ['Objetividad de primer orden; antes, en Rascovan', 'Es de Bourdieu.'],
                ['Transdisciplina; antes, en Rascovan', 'Es de Ana María Fernández.']
              ],
              x: 'Castel aparece dos veces en la unidad: metamorfosis de la cuestión social (Rascovan) y desafiliación (Suárez).' },
            { id: 'sua-1.3', ty: 'mc', tr: 2, c: 0,
              q: '¿Qué hace el discurso meritocrático con estos jóvenes?',
              o: ['*Convierte sus derechos no cumplidos en fracasos personales', ['Les garantiza movilidad social'], ['Les da la moratoria social'], ['Los reconoce como sujetos de derechos']],
              x: 'Lo que es una falla de derechos se vive como fracaso propio.' },
            { id: 'sua-1.4', ty: 'spot', tr: 2, c: 1,
              q: 'Una parte está mal. Tocala.',
              s: ['Estos jóvenes quedan por fuera del sistema,', '*con la moratoria social que supone la adolescencia,', 'y sin poder imaginarse en un trabajo', 'distinto del de su entorno.'],
              fix: 'Quedan sin la moratoria social que supone la adolescencia.',
              x: 'Sin moratoria y sin poder imaginarse en un trabajo distinto del de su entorno, que suele ser precario.' }
          ]
        },
        {
          id: 'sua-2', title: 'La experiencia del Envión y la posición del orientador', p: 10,
          cards: [
            ['El Programa Envión es un programa de inclusión para jóvenes en contextos de vulnerabilidad. Ahí orientar no empieza por elegir una carrera: hay que ==reconocer al joven como sujeto de derechos== y no como beneficiario pasivo de un plan, trabajar las representaciones que le cierran caminos y armar estrategias de ligadura desde una [[fraterna|posición fraterna]], hecha de confianza, responsabilidad y afecto (Duschatzky).'],
            ['El orientador tiene que dejarse interpelar y ==saber esperar==, sin caer en el [[furor|furor sanandi]]. Elegir puede ser volver a la escuela, armar un currículum o animarse a un estudio superior: se trata de abrir caminos que el joven creía vedados.']
          ],
          qs: [
            { id: 'sua-2.1', ty: 'mc', tr: 1, c: 0,
              q: 'En el Envión, ¿por dónde empieza orientar?',
              o: [
                '*Por reconocer al joven como sujeto de derechos, no como beneficiario pasivo de un plan',
                ['Por elegir una carrera'],
                ['Por aplicar un test de intereses'],
                ['Por informar la oferta universitaria']
              ],
              x: 'También hay que trabajar las representaciones que le cierran caminos.' },
            { id: 'sua-2.2', ty: 'mc', tr: 1, c: 0,
              q: '¿Qué es la “posición fraterna” (Duschatzky)?',
              o: [
                '*Una posición hecha de confianza, responsabilidad y afecto, desde la que se arman estrategias de ligadura',
                ['Una posición neutral'],
                ['Una posición de autoridad que reemplaza a los padres'],
                ['La de un garante del futuro']
              ],
              x: 'Estrategias de ligadura desde una posición fraterna.' },
            { id: 'sua-2.3', ty: 'mc', tr: 2, c: 1,
              q: '¿Qué tiene que evitar el orientador en el Envión?',
              o: [
                '*Caer en el furor sanandi: tiene que dejarse interpelar y saber esperar',
                ['Hablar de la escuela'],
                ['Trabajar las representaciones del joven'],
                ['Armar un currículum con el joven']
              ],
              x: 'Saber esperar, sin furor sanandi.' },
            { id: 'sua-2.4', ty: 'multi', tr: 2, c: 1,
              q: 'En el Envión, ¿qué puede ser “elegir”?',
              o: ['*Volver a la escuela', '*Armar un currículum', '*Animarse a un estudio superior', ['Aceptar el trabajo precario del entorno'], ['Esperar a tener certezas']],
              x: 'Se trata de abrir caminos que el joven creía vedados.' }
          ]
        }
      ],
      figu: {
        ideas: [
          'Jóvenes desafiliados (Castel): la tercera generación de desempleados.',
          'El discurso meritocrático convierte derechos no cumplidos en fracasos personales.',
          'Envión: el joven como sujeto de derechos, no beneficiario pasivo.',
          'Posición fraterna (Duschatzky): confianza, responsabilidad y afecto.',
          'Saber esperar, sin furor sanandi; abrir caminos que el joven creía vedados.'
        ],
        frase: 'Orientar no empieza por elegir una carrera.',
        ojo: 'Castel aparece dos veces: en Rascovan, con la “metamorfosis de la cuestión social”; en Suárez, con la desafiliación.'
      },
      flash: [
        'Los jóvenes más vulnerables son la tercera generación de desempleados.',
        'Trabaja en el Programa Envión.',
        'Reconocer al joven como sujeto de derechos, no como beneficiario pasivo.',
        'Una posición fraterna, hecha de confianza, responsabilidad y afecto.',
        'Saber esperar, sin caer en el furor sanandi.'
      ]
    },

    /* ───────────────────────── GULLCO ───────────────────────── */
    {
      id: 'gullco', name: 'Adriana Gullco', short: 'Gullco', ini: 'AG',
      emb: '<circle cx="7.2" cy="7.5" r="3.4"/><path d="M16.8 4.2 20.6 11h-7.6z"/><rect x="3.8" y="14.2" width="6.6" height="6.6" rx="1.2"/><path d="M13.6 17.5c1.6-3.2 5.4-3.2 7 0-1.6 3.2-5.4 3.2-7 0z"/>',
      src: '“Orientación vocacional y sujetos trans”',
      pre: {
        q: 'Antes de leer, apostá: “lo diverso”, ¿es lo que se aparta de la norma?',
        o: ['Sí: es lo distinto de lo normal', '*No necesariamente: puede ser abundancia de formas de ser', 'Es algo que hay que diagnosticar'],
        x: 'Gullco propone la lógica de la multiplicidad: lo diverso como abundancia de formas de ser y no como patología.'
      },
      blocks: [
        {
          id: 'gul-1', title: 'De la lógica de la diferencia a la multiplicidad', p: 10,
          cards: [
            ['Gullco parte de la caída de los discursos totalizadores: la relación lineal entre sexo, género y elección de objeto solo se sostiene desde la heteronorma, y ==las identidades no son fijas==. La Ley de Identidad de Género reconoce la identidad de género tal como cada persona la siente, sin exigir diagnósticos ni cirugías, pero la desigualdad sigue: la autora señala que el promedio de vida de la población travesti es de 40 años. Por eso discute qué es lo diverso.'],
            ['La [[logica_diferencia|lógica de la diferencia]] (binaria, atributiva y jerárquica) produce una “[[desigualada|diferencia desigualada]]” (Ana María Fernández), que ubica al diferente como inferior, peligroso o enfermo. Gullco propone la ==[[multiplicidad|lógica de la multiplicidad]]: pensar lo diverso como abundancia de formas de ser y no como patología==.']
          ],
          qs: [
            { id: 'gul-1.1', ty: 'mc', tr: 1, c: 0,
              q: '¿Qué reconoce la Ley de Identidad de Género, según el texto?',
              o: [
                '*La identidad de género tal como cada persona la siente, sin exigir diagnósticos ni cirugías',
                ['La identidad según el sexo asignado al nacer'],
                ['La identidad, previo diagnóstico'],
                ['La identidad, solo después de una cirugía']
              ],
              x: 'Pero la desigualdad sigue: el promedio de vida de la población travesti es de 40 años.' },
            { id: 'gul-1.2', ty: 'mc', tr: 1, c: 1,
              q: '¿Qué propone Gullco frente a la lógica de la diferencia?',
              o: [
                '*La lógica de la multiplicidad: lo diverso como abundancia de formas de ser y no como patología',
                ['El paradigma de la complejidad', 'Es de Morin, en Cibeira.'],
                ['Una lógica binaria más inclusiva'],
                ['La transdisciplina', 'Es de Ana María Fernández, en Rascovan.']
              ],
              x: 'La lógica de la diferencia produce una “diferencia desigualada”.' },
            { id: 'gul-1.3', ty: 'mc', tr: 1, k: 'link', c: 1,
              q: 'La “diferencia desigualada” es de Ana María Fernández. ¿En qué otro autor de la unidad apareció ella?',
              o: [
                '*En Rascovan, con la noción de transdisciplina',
                ['En Cibeira, con el paradigma de la complejidad', 'La complejidad es de Morin; la incertidumbre, de Prigogine.'],
                ['En Rocha, con el narcisismo trasvasante', 'Es de Bleichmar, vía Silberkasten.'],
                ['En Suárez, con la desafiliación', 'Es de Castel.']
              ],
              x: 'Ana María Fernández: transdisciplina (en Rascovan) y diferencia desigualada (en Gullco).' },
            { id: 'gul-1.4', ty: 'multi', tr: 2, c: 1,
              q: '¿Cómo es la lógica de la diferencia?',
              o: ['*Binaria', '*Atributiva', '*Jerárquica', ['Múltiple', 'Es la lógica que propone Gullco en su lugar.'], ['Transdisciplinaria']],
              x: 'Binaria, atributiva y jerárquica: ubica al diferente como inferior, peligroso o enfermo.' },
            { id: 'gul-1.5', ty: 'spot', tr: 2, c: 0,
              q: 'Una parte está mal. Tocala.',
              s: ['La relación lineal entre sexo, género y elección de objeto', 'solo se sostiene desde la heteronorma,', '*y las identidades son fijas.', 'Por eso Gullco discute qué es lo diverso.'],
              fix: 'Las identidades no son fijas.',
              x: 'Parte de la caída de los discursos totalizadores.' }
          ]
        },
        {
          id: 'gul-2', title: 'El Mocha Celis y la posición del orientador', p: 11,
          cards: [
            ['La experiencia es un proceso de OV en el Bachillerato Popular Trans “Mocha Celis”, con talleres y entrevistas individuales. De ahí sale la posición del orientador: ==quien elige es el sujeto, y ningún test lo hace en su lugar==.'],
            ['La propia práctica puede esconder prejuicios sobre las trayectorias posibles, y hay personas a las que ni se les ocurre consultar por su futuro porque está entre sus [[impensables|impensables]]: como decía Bourdieu, para dominar el futuro hay que controlar el presente.'],
            ['La existencia misma del bachillerato discute que el único destino de las personas trans esté por fuera del saber y del reconocimiento social: entre el 40 y el 50 % de quienes egresan son personas trans con inserción universitaria. ==La tarea es repreguntar por los sentidos y deconstruir lo que parece inevitable.==']
          ],
          qs: [
            { id: 'gul-2.1', ty: 'mc', tr: 1, c: 0,
              q: '¿Qué posición del orientador sale de la experiencia en el Mocha Celis?',
              o: [
                '*Quien elige es el sujeto, y ningún test lo hace en su lugar',
                ['El orientador elige junto con el test'],
                ['El orientador decide qué trayectorias son posibles', 'La práctica puede esconder justamente esos prejuicios.'],
                ['La elección depende del bachillerato']
              ],
              x: 'Proceso con talleres y entrevistas individuales.' },
            { id: 'gul-2.2', ty: 'mc', tr: 1, c: 1,
              q: '¿Qué son los “impensables”?',
              o: [
                '*Futuros que a algunas personas ni se les ocurre consultar, porque quedan fuera de lo que pueden pensar para sí',
                ['Carreras que todavía no existen'],
                ['Preguntas que el orientador no puede responder'],
                ['Los resultados inesperados de un test']
              ],
              x: 'Como decía Bourdieu, para dominar el futuro hay que controlar el presente.' },
            { id: 'gul-2.3', ty: 'mc', tr: 2, k: 'who', c: 1,
              q: '“Para dominar el futuro hay que controlar el presente”. ¿De quién es la idea que retoma Gullco?',
              o: ['*Bourdieu', ['Castel'], ['Ana María Fernández'], ['Castoriadis', 'De Castoriadis, Rascovan toma “pensar lo que hacemos y saber lo que pensamos”.']],
              x: 'Bourdieu aparece varias veces: objetividad de primer orden (Rascovan) y esta idea (Gullco).' },
            { id: 'gul-2.4', ty: 'mc', tr: 1, c: 2,
              q: '¿Cuál es la tarea del orientador según Gullco?',
              o: [
                '*Repreguntar por los sentidos y deconstruir lo que parece inevitable',
                ['Informar las trayectorias más probables'],
                ['Adaptar al sujeto a la oferta'],
                ['Garantizar la inserción universitaria']
              ],
              x: 'Entre el 40 y el 50 % de quienes egresan del bachillerato son personas trans con inserción universitaria.' },
            { id: 'gul-2.5', ty: 'spot', tr: 2, c: 2,
              q: 'Una parte está mal. Tocala.',
              s: ['La existencia del bachillerato', '*confirma', 'que el único destino de las personas trans', 'está por fuera del saber y del reconocimiento social.'],
              fix: 'Lo discute: entre el 40 y el 50 % de quienes egresan son personas trans con inserción universitaria.',
              x: 'Deconstruir lo que parece inevitable.' }
          ]
        }
      ],
      figu: {
        ideas: [
          'De la lógica de la diferencia (binaria, atributiva, jerárquica) a la lógica de la multiplicidad.',
          '“Diferencia desigualada” (Ana María Fernández): el diferente como inferior, peligroso o enfermo.',
          'Mocha Celis: quien elige es el sujeto, ningún test lo hace en su lugar.',
          'Los “impensables”: futuros que ni se consultan.',
          'La tarea: repreguntar por los sentidos y deconstruir lo que parece inevitable.'
        ],
        frase: 'Para dominar el futuro hay que controlar el presente (Bourdieu).',
        ojo: 'La lógica de la multiplicidad (Gullco) no es el paradigma de la complejidad (Cibeira, con Morin).'
      },
      flash: [
        'Propone la lógica de la multiplicidad.',
        'Usa la “diferencia desigualada” de Ana María Fernández.',
        'El Bachillerato Popular Trans “Mocha Celis”.',
        'Hay futuros que están entre los “impensables”.',
        'Deconstruir lo que parece inevitable.'
      ]
    }
  ],

  /* ───────────────────────── JEFE DE LA UNIDAD ───────────────────────── */
  boss: {
    need: 7,
    qs: [
      { id: 'u1-jefe.1', ty: 'multi', star: false,
        q: '¿Por qué la OVO es una práctica propia del psicólogo y el psicopedagogo? Elegí las ideas que van en tu respuesta.',
        o: [
          '*Elegir pone en juego a un sujeto deseante atravesado por su contexto',
          '*La definición de Cibeira: generar las mejores condiciones para realizar una elección',
          '*El contraste entre la modalidad actuarial y la clínica',
          '*Un cierre con el paradigma crítico de Rascovan',
          ['Solo un psicólogo puede administrar tests de aptitudes', 'Es un argumento actuarial: justo lo que la materia discute.'],
          ['La vocación está oculta y el profesional sabe descubrirla', 'Es la concepción que critica Rascovan.'],
          ['El orientador sabe qué carrera conviene y la aconseja', 'El orientador no elige por el otro (Cibeira) ni aconseja (clínica).']
        ],
        x: 'Clave: elegir pone en juego a un sujeto deseante atravesado por su contexto. Definí la OVO con Cibeira, contrastá actuarial y clínica, y cerrá con el paradigma crítico de Rascovan.' },
      { id: 'u1-jefe.2', ty: 'multi', star: true,
        q: '“Lo vocacional es un campo y no un objeto”. ¿Qué ideas van?',
        o: [
          '*El cruce de variables sociales, políticas, económicas, culturales y psicológicas',
          '*La “caja de herramientas” de saberes (transdisciplina)',
          '*La perspectiva social: objetividad de primer orden (Bourdieu)',
          '*La perspectiva subjetiva: no hay un objeto necesario para un sujeto',
          '*Las tres categorías: subjetividad, educación y trabajo',
          ['Lo aborda una sola disciplina, la psicología', 'Al revés: es irreductible a una sola disciplina.'],
          ['Los cuatro períodos de Germain', 'Es otro tema (López Bonelli).']
        ],
        x: 'Clave: cruce de variables, caja de herramientas, perspectiva social (Bourdieu) y subjetiva (no hay un objeto necesario); subjetividad, educación y trabajo.' },
      { id: 'u1-jefe.3', ty: 'multi', star: true,
        q: 'Actuarial vs. clínica. ¿Qué crítica les hace Rascovan a las dos? ¿Qué ideas van?',
        o: [
          '*Del “cuánto puntaje tiene y qué elige” al “quién es y cómo elige”',
          '*Las dos recortan el problema en lo individual',
          '*Las dos tratan el contexto como escenografía',
          ['Para Rascovan, la clínica sí trata el contexto como texto', 'No: les critica lo mismo a las dos.'],
          ['La diferencia es que la clínica nunca usa tests', 'El esquema es extremo: la clínica puede usar tests.'],
          ['Rascovan propone volver a la modalidad actuarial', 'Propone un paradigma crítico.']
        ],
        x: 'Clave: del “cuánto puntaje tiene” al “quién es y cómo elige”; las dos recortan lo individual y tratan el contexto como escenografía.' },
      { id: 'u1-jefe.4', ty: 'multi', star: true,
        q: '¿Qué es la vocación para Rascovan? ¿Qué ideas van?',
        o: [
          '*Vocatio y vocare',
          '*Descubrirla y construirla comparten un paradigma lineal',
          '*La vocación como búsqueda',
          '*La metáfora del horizonte',
          '*“Un ser siendo”',
          ['Es hereditaria: hay que descubrirla', 'Es la concepción científica que critica.'],
          ['Un llamado innato hacia una única actividad', 'Así entendida, para Rascovan no existe.']
        ],
        x: 'Clave: vocatio y vocare; descubrir y construir comparten un paradigma lineal; búsqueda, horizonte, “un ser siendo”.' },
      { id: 'u1-jefe.5', ty: 'multi', star: true,
        q: 'Cibeira: campos, paradigma y trabajo. ¿Qué ideas van?',
        o: [
          '*Los tres campos: sujeto, instituciones educativas y mundo del trabajo',
          '*La complejidad (Morin y Prigogine)',
          '*El desempleo estructural',
          '*La posición ética del orientador',
          ['La lógica de la multiplicidad', 'Es de Gullco.'],
          ['La OV como “invento” de la modernidad', 'Es de Rascovan.'],
          ['Lo vocacional como campo y no como objeto', 'Es de Rascovan.']
        ],
        x: 'Clave: los tres campos, la complejidad (Morin y Prigogine), el desempleo estructural y la posición ética.' },
      { id: 'u1-jefe.6', ty: 'multi', star: true,
        q: 'Los cuatro períodos de Germain. ¿Dónde se ubica López Bonelli? ¿Qué ideas van?',
        o: [
          '*Van del examen psicotécnico a lo sociológico',
          '*Examen psicotécnico, inclusión de la historia personal, dinámico y sociológico',
          '*López Bonelli se ubica en los dos últimos',
          '*En Argentina los períodos coexisten',
          ['Fantaseado, tentativo y realista', 'Son los períodos de la elección (Ginzberg).'],
          ['López Bonelli se ubica en el examen psicotécnico', 'Se ubica en los dos últimos.'],
          ['El sociológico reemplaza al dinámico', 'Es compatible con el 3.º.']
        ],
        x: 'Clave: del examen psicotécnico a lo sociológico; ella, en los dos últimos.' },
      { id: 'u1-jefe.7', ty: 'multi', star: true,
        q: '¿Por qué la elección es un proceso? ¿Qué ideas van?',
        o: [
          '*Los períodos de Ginzberg',
          '*El duelo: “elegir es renunciar”',
          '*La identidad vocacional',
          '*Seudoidentidad e identidad negativa',
          '*Para Rascovan, proceso y acto',
          ['Es un hecho instantáneo al terminar la secundaria', 'Es la postura (Parsons) que discute López Bonelli.'],
          ['Termina al ingresar a la carrera', 'No termina con el ingreso.']
        ],
        x: 'Clave: Ginzberg, duelo (“elegir es renunciar”), identidad vocacional, seudoidentidad e identidad negativa; para Rascovan, proceso y acto.' },
      { id: 'u1-jefe.8', ty: 'multi', star: true,
        q: 'OVO y discapacidad. ¿Qué ideas van?',
        o: [
          '*El sujeto con discapacidad es un sujeto deseante',
          '*Los veredictos y la tarea de despatologizar',
          '*Los seis puntos',
          '*La pregunta que formula la familia',
          '*Los cortes simbólicos',
          '*Aplicarlo a Daniel o a Emilia: deseo propio frente al familiar',
          ['La OV con discapacidad trabaja en el eje rehabilitativo', 'Eso es la Terapia Ocupacional.'],
          ['El proyecto autónomo depende sobre todo del cociente intelectual', 'Depende menos del CI que del lugar en el discurso materno.']
        ],
        x: 'Clave: sujeto deseante, veredictos, despatologizar, los seis puntos, la pregunta que formula la familia, cortes simbólicos. Aplicalo a Daniel o a Emilia: deseo propio frente al familiar, límites sin destino prefijado.' },
      { id: 'u1-jefe.9', ty: 'multi', star: false,
        q: 'OVO con sujetos vulnerabilizados. ¿Qué ideas van?',
        o: [
          '*Suárez: el joven como sujeto de derechos',
          '*Suárez: estrategias de ligadura',
          '*Suárez: saber esperar',
          '*Gullco: la lógica de la multiplicidad',
          '*Gullco: los “impensables”',
          '*Gullco: deconstruir lo que parece inevitable',
          ['Suárez: el joven como beneficiario de un plan', 'Es justo lo que Suárez discute.'],
          ['Gullco: la lógica de la diferencia como forma de inclusión', 'Gullco la critica: produce una diferencia desigualada.']
        ],
        x: 'Clave: Suárez: sujeto de derechos, ligadura, espera. Gullco: lógica de la multiplicidad, “impensables”, deconstruir lo que parece inevitable.' }
    ],
    box: [
      { ul: [
        '**¿Por qué la OVO es una práctica propia del psicólogo y el psicopedagogo?** → Elegir pone en juego a un sujeto deseante atravesado por su contexto. Definí la OVO con Cibeira, contrastá actuarial y clínica, y cerrá con el paradigma crítico de Rascovan.',
        '★ **“Lo vocacional es un campo y no un objeto”.** → Cruce de variables, caja de herramientas, perspectiva social (Bourdieu) y subjetiva (no hay un objeto necesario); subjetividad, educación y trabajo.',
        '★ **Actuarial vs. clínica. ¿Qué crítica les hace Rascovan a las dos?** → Del “cuánto puntaje tiene” al “quién es y cómo elige”; las dos recortan lo individual y tratan el contexto como escenografía.',
        '★ **¿Qué es la vocación para Rascovan?** → Vocatio y vocare; descubrir y construir comparten un paradigma lineal; búsqueda, horizonte, “un ser siendo”.',
        '★ **Cibeira: campos, paradigma y trabajo.** → Los tres campos, la complejidad (Morin y Prigogine), el desempleo estructural y la posición ética.',
        '★ **Los cuatro períodos de Germain. ¿Dónde se ubica López Bonelli?** → Del examen psicotécnico a lo sociológico; ella, en los dos últimos.',
        '★ **¿Por qué la elección es un proceso?** → Ginzberg, duelo (“elegir es renunciar”), identidad vocacional, seudoidentidad e identidad negativa; para Rascovan, proceso y acto.',
        '★ **OVO y discapacidad.** → Sujeto deseante, veredictos, despatologizar, los seis puntos, la pregunta que formula la familia, cortes simbólicos. Aplicalo a Daniel o a Emilia: deseo propio frente al familiar, límites sin destino prefijado.',
        '**OVO con sujetos vulnerabilizados.** → Suárez: sujeto de derechos, ligadura, espera. Gullco: lógica de la multiplicidad, “impensables”, deconstruir lo que parece inevitable.'
      ] }
    ]
  },

  /* ───────────────────────── GLOSARIO ───────────────────────── */
  terms: {
    ovo: { w: 'OVO', a: 'Cibeira', p: 2, d: 'Campo especializado de intervención cuyo objetivo es generar las mejores condiciones para realizar una elección. El orientador no elige por el otro: facilita el despliegue subjetivo.' },
    demarcacion: { w: 'Demarcación', a: 'Cibeira', p: 2, d: 'Momento que vive la OVO: debe tomar la demanda social y, a la vez, delimitar sus tareas desde una ética de la humanización.' },
    niveles: { w: 'Dos niveles de la clínica', a: 'Cibeira', p: 2, d: 'Lo subjetivo (deseos, expectativas e intereses) y la información (oferta y demanda del sistema educativo y del mundo laboral).' },
    crisis_transmision: { w: 'Crisis de transmisión', a: 'Kaës, en Cibeira', p: 2, d: 'La escuela media no genera las competencias para la universidad ni sostiene la ley simbólica que anuda el deseo a la ley social. Aparece como síntoma en cambios de carrera, inhibición o apatía (Ulloa).' },
    complejidad: { w: 'Paradigma de la complejidad', a: 'Morin, en Cibeira', p: 3, d: 'Ver la multidimensionalidad de lo real, frente al paradigma de la fragmentación (dividir el todo, superespecializar).' },
    incertidumbre: { w: 'Principio de incertidumbre', a: 'Prigogine, en Cibeira', p: 3, d: 'Los sistemas complejos siguen rumbos imprevisibles.' },
    examen_proceso: { w: 'Orientación examen y orientación proceso', a: 'López Bonelli', p: 3, d: 'Su tesis: hay un pasaje mundial de la orientación examen a la orientación proceso, centrada en la elaboración de la identidad vocacional.' },
    actuarial: { w: 'Modalidad actuarial', a: 'Bohoslavsky, en López Bonelli', p: 3, d: 'Raíz en la psicología de las diferencias individuales y experimental. Su centro es el puntaje: medir aptitudes, intereses y rasgos. Pregunta “cuánto puntaje tiene y qué elige”; el orientado es objeto de medición y el orientador aconseja, dictamina.' },
    clinica: { w: 'Modalidad clínica', a: 'Bohoslavsky, en López Bonelli', p: 4, d: 'Raíz en el psicoanálisis, la psicología del yo y las teorías de la motivación. Su centro es el esclarecimiento a través de la entrevista. Pregunta “quién es y cómo elige”; el orientado es sujeto protagonista y el orientador “esclarece, refleja, señala, pero no aconseja”.' },
    metodo_clinico: { w: 'Método clínico', a: 'López Bonelli', p: 4, d: 'Una estrategia particularizante (no un lugar ni una rama de la psicología), aplicable a lo individual, grupal, institucional y comunitario.' },
    estrategia: { w: 'Estrategia, táctica y técnica', a: 'López Bonelli', p: 4, d: 'Estrategia: para qué. Táctica: reglas concretas. Técnica: procedimientos.' },
    hipotesis_proyectiva: { w: 'Hipótesis proyectiva', a: 'Rapaport, en López Bonelli', p: 4, d: 'Cada uno lleva a la prueba su mundo propio: desde ahí se usan los tests.' },
    eleccion: { w: 'Elección', a: 'López Bonelli', p: 5, d: 'Un proceso, no una decisión aislada: una serie de decisiones a lo largo de los años, ligada a la historia personal y a las identificaciones, consciente e inconsciente a la vez. Es direccional y se orienta al logro de una identidad vocacional-ocupacional expresada en roles. Culmina en un acto que implica renunciar a todo lo que no se elige.' },
    identidad_vocacional: { w: 'Identidad vocacional', a: 'López Bonelli', p: 5, d: 'La autopercepción a lo largo del tiempo en términos de roles ocupacionales; responde al por qué y al para qué de un rol, e integra las identificaciones.' },
    sentimientos_identidad: { w: 'Sentimientos de identidad', a: 'López Bonelli', p: 5, d: 'Unidad, coherencia, continuidad y mismidad (reconocerse y ser reconocido).' },
    identidad_negativa: { w: 'Identidad negativa', a: 'López Bonelli', p: 5, d: 'Identificarse con lo más indeseable, lo contrario de lo que la familia espera (fracasar como protesta). Es identificación con el agresor.' },
    seudoidentidad: { w: 'Seudoidentidad', a: 'López Bonelli', p: 5, d: 'La elección es una máscara: se elige lo que otros valoran para tapar la inferioridad.' },
    desorientados: { w: 'Desorientados crónicos', a: 'López Bonelli', p: 5, d: 'No pueden pasar a una actitud realista y necesitan tratamiento.' },
    ov_sistematica: { w: 'OV sistemática', a: 'López Bonelli', p: 6, d: 'Usa el método clínico, con centro en la entrevista (“aquí, ahora, conmigo”); planifica los instrumentos caso por caso, maneja recursos de información y entiende la vocación como un llamado (vocare) no mágico. Es una tarea psicohigiénica.' },
    vocatio: { w: 'Vocatio y vocare', a: 'Rascovan', p: 6, d: 'Vocatio es el llamado que viene de afuera; vocare, el llamado interno.' },
    vocacion: { w: 'Vocación', a: 'Rascovan', p: 6, d: '“Un entramado complejo entre los deseos del sujeto y las posibilidades y ofertas del mundo sociocultural”. Como búsqueda, todos podemos tenerla. Es un horizonte: “no es, es un ser siendo”.' },
    horizonte: { w: 'Metáfora del horizonte', a: 'Rascovan', p: 6, d: 'La vocación como horizonte: siempre presente, observable y escurridizo; moviliza al sujeto aunque nunca lo alcance.' },
    campo: { w: 'Lo vocacional como campo', a: 'Rascovan', p: 7, d: 'Un campo y no un objeto: en él se cruzan variables sociales, políticas, económicas, culturales y psicológicas, irreductibles a una sola disciplina.' },
    transdisciplina: { w: 'Transdisciplina', a: 'Ana María Fernández, en Rascovan', p: 7, d: 'Atravesar un tema con distintos saberes sin unificarlos en una teoría total.' },
    primer_orden: { w: 'Objetividad de primer orden', a: 'Bourdieu, en Rascovan', p: 7, d: 'El contexto organiza el trabajo en cada época.' },
    paradigma_critico: { w: 'Paradigma crítico', a: 'Rascovan', p: 7, d: 'Articula siempre lo singular con lo colectivo, ubica lo vocacional en la Salud Mental Comunitaria y lo define por tres categorías: subjetividad, educación y trabajo.' },
    metamorfosis: { w: 'Metamorfosis de la cuestión social', a: 'Castel, en Rascovan', p: 7, d: 'El derrumbe de la sociedad salarial que organizaba la vida alrededor del trabajo.' },
    duelo_inaugural: { w: 'Duelo familiar inaugural', a: 'Rocha', p: 8, d: 'Al nacer, el hijo real reemplaza al soñado.' },
    despatologizar: { w: 'Despatologizar', a: 'Rocha', p: 8, d: 'Lo que el orientador debe hacer con los veredictos médicos y el recorrido institucional: “reconstruir, visualizar y despatologizar estas historias” para que no se vuelvan destinos prefijados.' },
    trasvasante: { w: 'Narcisismo trasvasante', a: 'Bleichmar, vía Silberkasten, en Rocha', p: 8, d: 'Para que el cuerpo se vuelva propio, la madre debe ceder algo de sí. De eso depende que el sujeto quede como objeto a cuidar o pueda advenir como objeto de deseo.' },
    negativismo: { w: 'Negativismo', a: 'Silberkasten, en Rocha', p: 8, d: 'Heredero de los obstáculos para salir del Edipo: “no quiere”, “no puede”.' },
    empobrecimiento: { w: 'Empobrecimiento imaginario del futuro', a: 'Rocha', p: 9, d: 'El déficit hace que prevalezca lo actual y se posterga el “vector futuro”.' },
    cortes: { w: 'Cortes simbólicos', a: 'Rocha', p: 9, d: 'Los que produce la OV y no se dan naturalmente en sus vidas: una “chance histórica” para subvertir posiciones cristalizadas.' },
    deficit: { w: 'Discurso del déficit', a: 'Rocha', p: 9, d: 'El que produce el saber médico-psiquiátrico. El orientador debe deconstruirlo.' },
    desafiliacion: { w: 'Desafiliación', a: 'Castel, en Suárez', p: 10, d: 'Uno de los daños que dejaron las políticas neoliberales, junto con la desocupación y la ruptura del lazo social.' },
    fraterna: { w: 'Posición fraterna', a: 'Duschatzky, en Suárez', p: 10, d: 'Una posición hecha de confianza, responsabilidad y afecto, desde la que se arman estrategias de ligadura.' },
    furor: { w: 'Furor sanandi', a: 'Suárez', p: 10, d: 'En latín, “furor por curar”. El orientador tiene que dejarse interpelar y saber esperar, sin caer en él.' },
    logica_diferencia: { w: 'Lógica de la diferencia', a: 'Gullco', p: 10, d: 'Binaria, atributiva y jerárquica: produce una “diferencia desigualada” que ubica al diferente como inferior, peligroso o enfermo.' },
    desigualada: { w: 'Diferencia desigualada', a: 'Ana María Fernández, en Gullco', p: 10, d: 'La que produce la lógica de la diferencia: ubica al diferente como inferior, peligroso o enfermo.' },
    multiplicidad: { w: 'Lógica de la multiplicidad', a: 'Gullco', p: 10, d: 'Pensar lo diverso como abundancia de formas de ser y no como patología.' },
    impensables: { w: 'Impensables', a: 'Gullco', p: 11, d: 'Hay personas a las que ni se les ocurre consultar por su futuro porque está entre sus impensables.' }
  }
});
