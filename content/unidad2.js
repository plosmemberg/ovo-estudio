/* Unidad 2 · ¿Cómo eligen los orientados?
   Texto de las tarjetas: resumen, págs. 12 a 17.
   Marcas: ==idea fuerza==, [[término|texto]] abre el glosario, **negrita**. */
OVO.addUnit({
  id: 'u2',
  authors: [

    /* ───────────────────────── RAPOSO DE MENSCH ───────────────────────── */
    {
      id: 'raposo', name: 'María del Carmen Raposo de Mensch', short: 'Raposo de Mensch', ini: 'RM',
      theme: 'El mandato familiar', emb: 'tree',
      src: '“El mandato familiar en la adolescencia”', note: 'Definiciones de mandato y disfunción familiar', star: true,
      pre: {
        q: 'Antes de leer, apostá: un adolescente que se rebela contra su familia, ¿está desobedeciendo el mandato familiar?',
        o: ['Sí: rebelarse es lo contrario de obedecer', '*No necesariamente: en su rebeldía puede estar obedeciendo', 'Solo si deja de estudiar'],
        x: 'Pablo se fuga y roba, y en su rebeldía obedece: hace las cosas “por su cuenta”, como su padre. Lo vas a ver en este tema.'
      },
      blocks: [
        {
          id: 'rm-1', title: 'Enfoque sistémico', p: 12,
          cards: [
            [
              'Trabaja con la Teoría General de los Sistemas, la Teoría de la Comunicación y la de las Relaciones Interpersonales. Sus premisas:',
              { ul: [
                '==La familia es un [[sistema_abierto|sistema abierto]], con historia y código propios.==',
                'Las conductas de sus miembros se determinan mutuamente.',
                'La organización se sostiene en reglas de relación y sistemas de creencias con anclaje histórico.',
                'La secuencia “enferma” es parte de una cadena de conductas interrelacionadas.'
              ] }
            ]
          ],
          qs: [
            { id: 'rm-1.1', ty: 'mc', tr: 1, c: 0,
              q: '¿Cómo piensa a la familia el enfoque sistémico?',
              o: [
                '*Como un sistema abierto, con historia y código propios, donde las conductas de sus miembros se determinan mutuamente',
                ['Como la suma de individuos que eligen cada uno por su cuenta'],
                ['Como un campo de disputas por capitales', 'Esa es la lectura sociológica de la familia, no la sistémica.'],
                ['Como un sistema cerrado que nunca cambia sus reglas']
              ],
              x: 'Sistema abierto, con historia y código propios; reglas de relación y creencias con anclaje histórico.' },
            { id: 'rm-1.2', ty: 'spot', tr: 2, c: 0,
              q: 'Una parte está mal. Tocala.',
              s: ['Desde el enfoque sistémico,', 'la familia tiene historia y código propios,', 'las conductas de sus miembros se determinan mutuamente', '*y la secuencia “enferma” es un problema aislado de un solo miembro.'],
              fix: 'La secuencia “enferma” es parte de una cadena de conductas interrelacionadas.',
              x: 'Nada es aislado: el síntoma se lee en la cadena de conductas de toda la familia.' }
          ]
        },
        {
          id: 'rm-2', title: 'Disfunción y paradoja', star: true, p: 12,
          cards: [
            ['Una familia crece cuando sus miembros pueden diferenciarse. Cuando entra o sale un miembro (nacimientos, muertes, adolescencia, casamientos) debe ==renegociar sus reglas sin perder las que hacen a su identidad==. Si no puede, queda en una [[paradoja|situación paradojal]]: necesita cambiar y, a la vez, mantener su organización. ==El síntoma de un miembro lo denuncia.=='],
            ['La adolescencia es especialmente crítica porque ==el hijo funciona en sistemas que los padres no controlan==, y eso pone a prueba las creencias familiares. Ejemplo típico: el hijo que fue mediador del conflicto de sus padres y, al crecer, no puede salir al mundo sin que todos vivan la amenaza de una catástrofe.']
          ],
          qs: [
            { id: 'rm-2.1', ty: 'mc', tr: 1, c: 0,
              q: '¿Cuándo una familia queda en una situación paradojal?',
              o: [
                '*Cuando entra o sale un miembro y no puede renegociar sus reglas: necesita cambiar y, a la vez, mantener su organización',
                ['Cuando sus miembros se diferencian', 'Diferenciarse es justo lo que la hace crecer.'],
                ['Cuando los padres sostienen económicamente la carrera'],
                ['Cuando un hijo elige una carrera distinta de la de sus padres']
              ],
              x: 'Paradoja: necesita cambiar y, a la vez, mantener su organización.' },
            { id: 'rm-2.2', ty: 'mc', tr: 1, c: 0,
              q: '¿Qué función cumple el síntoma de un miembro?',
              o: [
                '*Denuncia que la familia no pudo renegociar sus reglas',
                ['Muestra que ese miembro es el enfermo de la familia', 'Es la mirada que el enfoque sistémico discute: la secuencia “enferma” es parte de una cadena.'],
                ['Prueba que la familia está muy organizada'],
                ['Indica que el hijo eligió mal la carrera']
              ],
              x: 'El síntoma de un miembro denuncia la situación paradojal de toda la familia.' },
            { id: 'rm-2.3', ty: 'mc', tr: 1, c: 1,
              q: '¿Por qué la adolescencia es un momento especialmente crítico para la familia?',
              o: [
                '*Porque el hijo funciona en sistemas que los padres no controlan, y eso pone a prueba las creencias familiares',
                ['Porque el adolescente deja de pertenecer a la familia'],
                ['Porque es cuando se elige carrera'],
                ['Porque los padres pierden autoridad legal']
              ],
              x: 'Escuela, amigos, pareja: sistemas que los padres no controlan ponen a prueba las creencias familiares.' },
            { id: 'rm-2.4', ty: 'cloze', tr: 2, c: 0, def: true,
              q: 'Completá la idea de disfunción familiar.',
              text: 'Una familia crece cuando sus miembros pueden {0}. Cuando entra o sale un miembro, debe {1} sin perder las que hacen a su identidad. Si no puede, queda en una situación {2}, y {3} lo denuncia.',
              b: [
                ['*diferenciarse', 'obedecer', 'parecerse'],
                ['*renegociar sus reglas', 'cambiar de código', 'abandonar sus creencias'],
                ['*paradojal', 'contradictoria', 'estable'],
                ['*el síntoma de un miembro', 'el mandato', 'la negociación']
              ],
              x: 'Diferenciarse, renegociar las reglas, paradoja y síntoma: la definición de disfunción para tener armada.' },
            { id: 'rm-2.5', ty: 'mc', tr: 2, c: 1, k: 'case',
              q: 'Un hijo fue mediador del conflicto de sus padres. Al crecer, quiere irse a estudiar a otra ciudad y en la casa todos viven la amenaza de una catástrofe. ¿Qué muestra?',
              o: [
                '*Una familia que no logra renegociar sus reglas ante la salida de un miembro',
                ['Un capricho adolescente'],
                ['Una negociación clara y explícita'],
                ['Que eligió una carrera equivocada']
              ],
              x: 'Es el ejemplo típico de disfunción: la salida del hijo amenaza la organización familiar.' }
          ]
        },
        {
          id: 'rm-3', title: 'El mandato histórico', star: true, p: 12,
          cards: [
            [
              'Se piensa en ==al menos tres generaciones==. Cada miembro trae modelos relacionales de su familia de origen, que reaparecen: son las [[transferencias|transferencias relacionales dominantes]] (con Loketek). Son necesarias porque dan identidad, pero algunas toman fuerza de [[mandato|mandato]]:',
              { quote: 'Un imperativo que no puede ser desobedecido.' },
              'En las familias rígidas, ==desobedecer es quedar excluido==: el que lo hace pasa a ser “el enfermo, el loco, el incompetente”.'
            ],
            [
              { h: 'Casos para aplicar' },
              { kase: { name: 'Javier', meta: '18 años', text: 'Sus dos abuelos fundaron “imperios” en rubros distintos y cada rama espera que ocupe su lugar. No puede elegir uno sin traicionar al otro, ni tener éxito en algo distinto.' } },
              { kase: { name: 'Pablo', meta: '15 años', text: 'Se fuga y roba. ==En su rebeldía obedece==: hace las cosas “por su cuenta”, como su padre, y le da a la madre ocasión de sacrificarse, como las mujeres de su familia.' } }
            ]
          ],
          qs: [
            { id: 'rm-3.1', ty: 'mc', tr: 1, c: 0, def: true,
              q: '¿Qué es un mandato?',
              o: [
                '*Una transferencia relacional que toma fuerza de imperativo que no puede ser desobedecido',
                ['Un consejo de los padres sobre qué estudiar'],
                ['Una regla que la familia renegocia en cada etapa'],
                ['Una inversión para preservar capitales', 'Eso es lo que esconde el mandato encubierto en la negociación, otro concepto de la unidad.']
              ],
              x: '“Un imperativo que no puede ser desobedecido”, transmitido en al menos tres generaciones.' },
            { id: 'rm-3.2', ty: 'mc', tr: 1, c: 0,
              q: '¿Por qué las transferencias relacionales dominantes son necesarias?',
              o: [
                '*Porque dan identidad: el problema aparece cuando toman fuerza de mandato',
                ['Porque permiten desobedecer sin culpa'],
                ['Porque reemplazan a las reglas familiares'],
                ['No son necesarias: siempre enferman']
              ],
              x: 'Los modelos de la familia de origen dan identidad; algunos se vuelven mandato.' },
            { id: 'rm-3.3', ty: 'mc', tr: 1, c: 1, k: 'case',
              q: 'Pablo (15) se fuga y roba. ¿Por qué se dice que, en su rebeldía, obedece?',
              o: [
                '*Porque hace las cosas “por su cuenta”, como su padre, y le da a la madre ocasión de sacrificarse, como las mujeres de su familia',
                ['Porque busca que lo castiguen'],
                ['Porque logra diferenciarse de su familia', 'Parece rebeldía, pero repite el modelo familiar.'],
                ['Porque en su familia no hay mandatos']
              ],
              x: 'La rebeldía también puede repetir el mandato: no todo lo que parece desobediencia lo es.' },
            { id: 'rm-3.4', ty: 'mc', tr: 2, c: 1, k: 'case',
              q: 'Javier (18): sus dos abuelos fundaron “imperios” en rubros distintos y cada rama espera que ocupe su lugar. ¿Cuál es su encrucijada?',
              o: [
                '*No puede elegir uno sin traicionar al otro, ni tener éxito en algo distinto',
                ['No tiene información sobre las carreras'],
                ['Sus padres no pueden pagarle los estudios'],
                ['Tiene demasiadas aptitudes']
              ],
              x: 'Dos mandatos a la vez: cualquier elección es una traición.' },
            { id: 'rm-3.5', ty: 'spot', tr: 2, c: 0,
              q: 'Una parte está mal. Tocala.',
              s: ['Las transferencias relacionales dominantes', 'son modelos de la familia de origen que reaparecen', '*y siempre enferman, porque quitan identidad;', 'algunas toman fuerza de mandato.'],
              fix: 'Son necesarias porque dan identidad; el problema es cuando toman fuerza de mandato.',
              x: 'Dan identidad; algunas se vuelven “un imperativo que no puede ser desobedecido”.' },
            { id: 'rm-3.6', ty: 'mc', tr: 2, c: 0,
              q: 'En una familia rígida, ¿qué le pasa a quien desobedece el mandato?',
              o: [
                '*Queda excluido: pasa a ser “el enfermo, el loco, el incompetente”',
                ['Lo reconocen por diferenciarse'],
                ['Negocia una carrera nueva'],
                ['Nada: el mandato se renegocia solo']
              ],
              x: 'En las familias rígidas, desobedecer es quedar excluido.' }
          ]
        },
        {
          id: 'rm-4', title: 'De la paradoja a la contradicción', p: 13,
          cards: [
            ['El conflicto de todo adolescente es ==“poder ser un individuo sin dejar de pertenecer a su familia”==. Someterse al mandato da la ilusión de un tiempo congelado y evita el duelo.'],
            ['La tarea terapéutica es ==convertir la paradoja en [[contradiccion|contradicción]]==: poner la orden histórica y la actual al mismo nivel, de modo explícito, para que la familia pueda elegir. ==Los padres también están atrapados==: siguen siendo hijos obedientes de su propio mandato.']
          ],
          qs: [
            { id: 'rm-4.1', ty: 'mc', tr: 1, c: 0,
              q: '¿Cuál es el conflicto de todo adolescente, según este enfoque?',
              o: [
                '*Poder ser un individuo sin dejar de pertenecer a su familia',
                ['Elegir la carrera con más salida laboral'],
                ['Diferenciarse de sus amigos'],
                ['Cumplir con lo que espera la escuela']
              ],
              x: 'Individuarse sin dejar de pertenecer: ahí se juega el mandato.' },
            { id: 'rm-4.2', ty: 'mc', tr: 1, c: 0,
              q: '¿Qué da someterse al mandato?',
              o: [
                '*La ilusión de un tiempo congelado, que evita el duelo',
                ['Una identidad propia'],
                ['La salida al mundo'],
                ['Libertad para elegir']
              ],
              x: 'Obedecer congela el tiempo: nadie tiene que duelar nada.' },
            { id: 'rm-4.3', ty: 'mc', tr: 1, c: 1,
              q: '¿Cuál es la tarea terapéutica?',
              o: [
                '*Convertir la paradoja en contradicción: poner la orden histórica y la actual al mismo nivel, de modo explícito, para que la familia pueda elegir',
                ['Que el adolescente desobedezca el mandato', 'No se trata de desobedecer, sino de que se pueda elegir.'],
                ['Que los padres impongan un mandato nuevo'],
                ['Ocultar el mandato para evitar el conflicto', 'Es al revés: hay que hacerlo explícito.']
              ],
              x: 'Paradoja → contradicción: lo explícito permite elegir.' },
            { id: 'rm-4.4', ty: 'mc', tr: 2, c: 1,
              q: '¿Por qué se dice que los padres también están atrapados?',
              o: [
                '*Porque siguen siendo hijos obedientes de su propio mandato',
                ['Porque dependen económicamente de sus hijos'],
                ['Porque no conocen la oferta académica'],
                ['Porque el orientador los deja afuera']
              ],
              x: 'El mandato atraviesa generaciones: los padres también obedecen.' },
            { id: 'rm-4.5', ty: 'cls', tr: 2, c: [0, 1],
              q: '¿Paradoja o contradicción?',
              cats: ['Paradoja', 'Contradicción'],
              items: [['Necesitar cambiar y, a la vez, mantener la organización', 0], ['La orden histórica y la actual, al mismo nivel y explícitas', 1], ['La familia puede elegir', 1], ['Un tiempo congelado que evita el duelo', 0]],
              x: 'La paradoja atrapa; la contradicción explícita permite elegir.' },
            { id: 'rm-4.6', ty: 'mc', tr: 2, k: 'idea', c: [0, 1],
              q: 'La Unidad 2 pregunta cómo eligen los orientados. ¿Qué aporta este tema?',
              o: [
                '*Que se elige desde una familia: mandatos que vienen de generaciones pueden atrapar al adolescente en una lealtad',
                ['Que la familia no influye si el joven tiene buena información'],
                ['Que elegir es una deliberación razonada', 'Esa idea de la decisión es la que se critica en esta unidad.'],
                ['Que cada uno elige solo, según sus aptitudes']
              ],
              x: 'Nadie elige solo ni en el vacío: el mandato familiar es una de las fuerzas que pesan.' }
          ]
        }
      ],
      figu: {
        ideas: [
          'La familia es un sistema abierto, con historia y código propios.',
          'Si no puede renegociar sus reglas, la familia queda en una paradoja; el síntoma la denuncia.',
          'Mandato: “un imperativo que no puede ser desobedecido”, pensado en al menos tres generaciones.',
          'El conflicto adolescente: ser un individuo sin dejar de pertenecer.',
          'La tarea: convertir la paradoja en contradicción, para que la familia pueda elegir.'
        ],
        frase: 'Un imperativo que no puede ser desobedecido.',
        ojo: 'Rebelarse no siempre es desobedecer: en su rebeldía, Pablo obedece.'
      },
      flash: [
        'La familia es un sistema abierto, con historia y código propios.',
        'El síntoma de un miembro denuncia la paradoja familiar.',
        'Un imperativo que no puede ser desobedecido.',
        'Hay que pensar al menos tres generaciones.',
        'Poder ser un individuo sin dejar de pertenecer a la familia.',
        'Convertir la paradoja en contradicción.'
      ]
    },

    /* ───────────────────────── MERCADO ───────────────────────── */
    {
      id: 'mercado', name: 'Roxana Mercado', short: 'Mercado', ini: 'RM',
      theme: 'Legados y mandatos encubiertos', emb: 'cap',
      src: 'Legados familiares, mandatos encubiertos y elecciones negociadas', note: 'Mandato y género', star: true,
      pre: {
        q: 'Antes de leer, apostá: cuando los padres pagan la carrera y “negocian” con el hijo qué estudiar, ¿el hijo elige con más libertad?',
        o: ['Sí: negociar es darle voz', '*No siempre: la negociación puede encubrir el interés de los padres', 'Da igual: la familia no influye'],
        x: 'El control de los padres es mayor cuanto más encubierto. Lo vas a ver en este tema.'
      },
      blocks: [
        {
          id: 'mer-1', title: 'La universidad como reproducción social', p: 13,
          cards: [
            ['Mercado investigó a ingresantes universitarios, desde la indeterminación de la elección de carrera y su relación con el abandono. Su tesis: ==para muchas familias la universidad es una vía de [[reproduccion|reproducción social y cultural]]==.'],
            ['Con Bourdieu, ==la familia acumula y transmite capitales entre generaciones== y es el “sujeto” de las estrategias de reproducción. Como los padres sostienen económicamente la carrera, ==su presencia toma la forma socialmente aceptable de la negociación== (Lasch).']
          ],
          qs: [
            { id: 'mer-1.1', ty: 'mc', tr: 1, c: 0,
              q: '¿Cuál es la tesis de Mercado?',
              o: [
                '*Para muchas familias, la universidad es una vía de reproducción social y cultural',
                ['La universidad garantiza el ascenso social de todos'],
                ['Los ingresantes eligen sin influencia familiar'],
                ['El abandono se explica por falta de aptitudes']
              ],
              x: 'La universidad como vía para que la familia reproduzca su posición.' },
            { id: 'mer-1.2', ty: 'mc', tr: 1, c: 1,
              q: 'Los padres sostienen económicamente la carrera. ¿Qué forma toma su presencia?',
              o: [
                '*La forma socialmente aceptable de la negociación',
                ['La de una orden explícita'],
                ['La de un test vocacional'],
                ['Ninguna: no intervienen']
              ],
              x: 'Negociación: la forma socialmente aceptable de estar presentes.' },
            { id: 'mer-1.3', ty: 'mc', tr: 2, c: 1,
              q: 'En esta lectura, ¿qué hace la familia con los capitales?',
              o: [
                '*Los acumula y los transmite entre generaciones: es el “sujeto” de las estrategias de reproducción',
                ['Los reparte en partes iguales entre los hijos'],
                ['Los gasta en la mejor universidad, sin otro interés'],
                ['No tienen que ver con la elección']
              ],
              x: 'La familia como “sujeto” de las estrategias de reproducción.' },
            { id: 'mer-1.4', ty: 'mc', tr: 2, c: 0,
              q: '¿Desde qué problema investigó Mercado a los ingresantes?',
              o: [
                '*La indeterminación de la elección de carrera y su relación con el abandono',
                ['Las aptitudes que miden los tests'],
                ['El desempleo estructural'],
                ['La jubilación']
              ],
              x: 'Indeterminación de la elección y abandono: de ahí parte la investigación.' }
          ]
        },
        {
          id: 'mer-2', title: 'Tres casos', p: 13,
          cards: [
            [
              { rows: [
                { a: 'Melina', b: 'Ciencias Económicas', c: 'Familia “muy organizada” con una mueblería: “cada uno tiene su lugar ahí, en el negocio”. Negociación clara y explícita.', d: 'Muestra una “economía de posibilidades” que resuelve la elección sin conflicto aparente.' },
                { a: 'Laura', b: 'Medicina', c: '“Si hay algo que yo quiero ser en mi vida es médico”. Quiere abandonar tras desaprobar un parcial; un médico amigo del padre la convence de seguir.', d: 'Muestra “opciones vocacionales virtuales”: poco margen para su propio juego.' },
                { a: 'Paula', b: 'Traductorado de Francés', c: 'Le apasiona la danza, pero debe estudiar “una carrera, como corresponde”. Pasa a Técnico en Laboratorio y después a Medicina.', d: 'Muestra “una carrera por otra”: no logra correrse del mandato universitario.' }
              ] }
            ]
          ],
          qs: [
            { id: 'mer-2.1', ty: 'match', tr: 1, c: 0,
              q: 'Uní cada caso con lo que muestra.',
              pairs: [
                ['Melina, en la mueblería familiar', 'Una “economía de posibilidades” sin conflicto aparente'],
                ['Laura, que quiere abandonar Medicina', '“Opciones vocacionales virtuales”: poco margen para su propio juego'],
                ['Paula, apasionada por la danza', '“Una carrera por otra”: no se corre del mandato universitario']
              ],
              x: 'Tres formas de la negociación familiar: explícita, virtual y encubierta en el cambio de carrera.' },
            { id: 'mer-2.2', ty: 'mc', tr: 1, c: 0, k: 'case',
              q: 'Paula ama la danza, pero estudia Traductorado, después Técnico en Laboratorio y después Medicina. ¿Qué muestra su recorrido?',
              o: [
                '*“Una carrera por otra”: cambia de carrera, pero no logra correrse del mandato universitario',
                ['Que encontró su vocación al tercer intento'],
                ['Una negociación clara y explícita', 'Eso es lo de Melina.'],
                ['Que tiene muchas aptitudes']
              ],
              x: 'Cambiar de carrera no es correrse del mandato: tiene que ser “una carrera, como corresponde”.' },
            { id: 'mer-2.3', ty: 'mc', tr: 2, c: 0, k: 'case',
              q: 'Laura desaprueba un parcial y quiere abandonar Medicina; un médico amigo del padre la convence de seguir. ¿Qué concepto lo ilustra?',
              o: [
                '*Opciones vocacionales virtuales: poco margen para su propio juego',
                ['Economía de posibilidades'],
                ['Una carrera por otra'],
                ['Paradoja familiar']
              ],
              x: 'Aunque diga “quiero ser médico”, la elección deja poco margen para su propio juego.' }
          ]
        },
        {
          id: 'mer-3', title: 'Vocación, homología y género', star: true, p: 13,
          cards: [
            [
              '[[vocacion_bourdieu|Vocación según Bourdieu]]: ==un largo ajuste entre posiciones y disposiciones== por el que cada campo se asegura agentes con el habitus necesario.',
              { quote: 'Uno se hace a eso por lo que es hecho, elige eso por lo que es elegido.' },
              'La familia es un campo de disputas, poderes e intereses.'
            ],
            ['**Homología:** Laura y Paula tienen padres médicos y madres en ramas afines. La Medicina es un campo de prestigio y poder, y ==la familia invierte para garantizar su continuidad==.'],
            ['★ **Género:** las dos son hijas mayores con hermanos menores. ==Las mujeres son más receptivas al mandato== y viven más la “culpa de la vocación” y la compulsión a cumplir (Ortega): “quizás cumplir sea el mandato”. La presencia de los padres es más fuerte con las hijas, y ==el control es mayor cuanto más encubierto==.']
          ],
          qs: [
            { id: 'mer-3.1', ty: 'mc', tr: 1, c: 0,
              q: 'En esta lectura sociológica, ¿qué es la vocación?',
              o: [
                '*Un largo ajuste entre posiciones y disposiciones por el que cada campo se asegura agentes con el habitus necesario',
                ['Un llamado interno que hay que descubrir'],
                ['Una aptitud que mide un test'],
                ['La suma de los intereses del joven']
              ],
              x: '“Uno se hace a eso por lo que es hecho, elige eso por lo que es elegido.”' },
            { id: 'mer-3.2', ty: 'mc', tr: 1, c: 2,
              q: '¿Qué agrega la mirada de género?',
              o: [
                '*Las mujeres son más receptivas al mandato y viven más la “culpa de la vocación”: “quizás cumplir sea el mandato”',
                ['Los varones reciben más presión de los padres', 'Es al revés: la presencia de los padres es más fuerte con las hijas.'],
                ['El género no influye en la elección'],
                ['Las hijas menores cargan con el mandato', 'Laura y Paula son hijas mayores con hermanos menores.']
              ],
              x: 'Mandato y género: receptividad, culpa de la vocación y compulsión a cumplir.' },
            { id: 'mer-3.3', ty: 'mc', tr: 1, c: 1,
              q: '¿Qué es la homología en los casos de Laura y Paula?',
              o: [
                '*Las dos tienen padres médicos y madres en ramas afines: la familia invierte para garantizar su continuidad en un campo de prestigio y poder',
                ['Que las dos estudian lo mismo que sus hermanos'],
                ['Que las dos abandonan la carrera'],
                ['Que las dos tienen las mismas aptitudes']
              ],
              x: 'La Medicina como campo de prestigio y poder que la familia quiere conservar.' },
            { id: 'mer-3.4', ty: 'spot', tr: 2, c: 2,
              q: 'Una parte está mal. Tocala.',
              s: ['Con las hijas, la presencia de los padres es más fuerte,', 'las mujeres viven más la “culpa de la vocación”', '*y el control es menor cuanto más encubierto,', 'porque “quizás cumplir sea el mandato”.'],
              fix: 'Es al revés: el control es mayor cuanto más encubierto.',
              x: 'Cuanto más encubierto, más control.' },
            { id: 'mer-3.5', ty: 'cloze', tr: 2, c: 0,
              q: 'Completá la frase.',
              text: 'Uno se hace a eso por lo que es {0}, elige eso por lo que es {1}.',
              b: [['*hecho', 'querido', 'pensado'], ['*elegido', 'deseado', 'medido']],
              x: 'La vocación como ajuste: el campo elige a sus agentes tanto como ellos lo eligen.' },
            { id: 'mer-3.6', ty: 'mc', tr: 2, c: 0,
              q: 'En esta lectura, ¿qué es la familia?',
              o: [
                '*Un campo de disputas, poderes e intereses',
                ['Un sistema cerrado'],
                ['Un refugio neutral frente a la elección'],
                ['Un dato que el orientador puede ignorar']
              ],
              x: 'La familia no es neutral: hay disputas, poderes e intereses.' }
          ]
        },
        {
          id: 'mer-4', title: 'El mandato encubierto', star: true, p: 13,
          cards: [
            ['★ [[mandato_encubierto|Mandato encubierto]]: ==la negociación oculta el verdadero interés de los padres==, una inversión para preservar capitales, bajo el argumento de “garantizar el futuro de los hijos”. Bourdieu nombra estrategias de reproducción (sobre todo educativas) y “afectos obligados y obligaciones afectivas”.'],
            ['Los padres no son ni posibilidad plena ni límite absoluto: ==están “divididos”==. ==El amplio margen de indeterminación con que eligen los jóvenes favorece el control.==']
          ],
          qs: [
            { id: 'mer-4.1', ty: 'mc', tr: 1, c: 0, def: true,
              q: '¿Qué es el mandato encubierto?',
              o: [
                '*La negociación oculta el verdadero interés de los padres, una inversión para preservar capitales, bajo el argumento de “garantizar el futuro de los hijos”',
                ['Un mandato que el hijo desobedece en secreto'],
                ['Un imperativo explícito que pasa de generación en generación', 'Ese es el mandato histórico; el encubierto se esconde en la negociación.'],
                ['Un consejo del orientador']
              ],
              x: 'Encubierto: se presenta como negociación y como preocupación por el futuro de los hijos.' },
            { id: 'mer-4.2', ty: 'mc', tr: 1, c: 1,
              q: '¿Qué favorece el control de los padres?',
              o: [
                '*El amplio margen de indeterminación con que eligen los jóvenes',
                ['Que los jóvenes tengan mucha información'],
                ['Que la elección sea explícita'],
                ['Que los padres no paguen la carrera']
              ],
              x: 'Cuanto menos definida la elección, más lugar para el control.' },
            { id: 'mer-4.3', ty: 'mc', tr: 2, c: 1,
              q: '¿Por qué se dice que los padres están “divididos”?',
              o: [
                '*Porque no son ni posibilidad plena ni límite absoluto',
                ['Porque cada uno quiere una carrera distinta'],
                ['Porque están separados'],
                ['Porque no saben qué quieren para sus hijos']
              ],
              x: 'Ni posibilidad plena ni límite absoluto.' },
            { id: 'mer-4.4', ty: 'mc', tr: 2, c: 0,
              q: '¿Con qué argumento se presenta el mandato encubierto?',
              o: [
                '*“Garantizar el futuro de los hijos”',
                ['“Hacé lo que quieras”'],
                ['“Seguí tu vocación oculta”'],
                ['“Elegí la carrera más corta”']
              ],
              x: 'Detrás del argumento hay una inversión para preservar capitales.' },
            { id: 'mer-4.5', ty: 'mc', tr: 2, k: 'idea', c: [0, 1],
              q: 'La Unidad 2 pregunta cómo eligen los orientados. ¿Qué aporta este tema?',
              o: [
                '*Que la familia incide aunque parezca negociar: la elección puede servir para reproducir sus capitales, y el control es mayor cuanto más encubierto',
                ['Que la universidad garantiza el futuro de los hijos', 'Es el argumento con que se encubre el interés de los padres.'],
                ['Que negociar con los padres asegura una elección libre'],
                ['Que las aptitudes deciden la carrera']
              ],
              x: 'Nadie elige en el vacío: la familia está presente, aunque sea negociando.' }
          ]
        }
      ],
      figu: {
        ideas: [
          'Para muchas familias, la universidad es una vía de reproducción social y cultural.',
          'Los padres que sostienen la carrera aparecen bajo la forma de la negociación.',
          'Vocación: un largo ajuste entre posiciones y disposiciones.',
          'Mandato encubierto: la negociación oculta el interés de los padres.',
          'Las mujeres son más receptivas al mandato: “quizás cumplir sea el mandato”.'
        ],
        frase: 'Uno se hace a eso por lo que es hecho, elige eso por lo que es elegido.',
        ojo: 'El control de los padres es mayor cuanto más encubierto, no cuanto más explícito.'
      },
      flash: [
        'Para muchas familias, la universidad es una vía de reproducción social.',
        'La presencia de los padres toma la forma de la negociación.',
        'Uno se hace a eso por lo que es hecho.',
        'Quizás cumplir sea el mandato.',
        'El control es mayor cuanto más encubierto.',
        'Una carrera por otra.',
        'Opciones vocacionales virtuales.'
      ]
    },

    /* ───────────────────────── FERRARI ───────────────────────── */
    {
      id: 'ferrari', name: 'Lidia Ferrari', short: 'Ferrari', ini: 'LF',
      theme: 'El tiempo en la elección', emb: 'hourglass',
      src: '“El tiempo en orientación vocacional”', note: 'Entra todo; candidato a pregunta abierta', star: true,
      pre: {
        q: 'Antes de leer, apostá: ¿conviene esperar a estar maduro para decidir qué estudiar?',
        o: ['Sí: primero madurar, después decidir', '*No: la madurez para decidir se obtiene después de haber decidido', 'Depende del test'],
        x: 'Esperar a “estar en condiciones” es una paradoja: toda decisión es prematura. Lo vas a ver en este tema.'
      },
      blocks: [
        {
          id: 'fer-1', title: 'El tiempo del deseo', star: true, p: 14,
          cards: [
            ['En psicoanálisis ==el tiempo es el tiempo del deseo==: el inconsciente ignora las coordenadas de la conciencia y el pasado se resignifica retroactivamente. La OV no puede ignorarlo, pero tampoco aplicarlo sin más.'],
            ['Freud pedía a sus pacientes no tomar decisiones importantes durante el análisis; ==la OV, en cambio, trabaja para producir una decisión==, y justo en la adolescencia, el momento menos adecuado. Aun así, ==suspender toda decisión puede ser contraproducente==: a una joven con una neurosis grave, la orientación le permitió organizarse antes de derivarla a tratamiento.']
          ],
          qs: [
            { id: 'fer-1.1', ty: 'mc', tr: 1, c: 0,
              q: 'En psicoanálisis, ¿qué tiempo es el que cuenta?',
              o: [
                '*El tiempo del deseo: el inconsciente ignora las coordenadas de la conciencia y el pasado se resignifica retroactivamente',
                ['El tiempo cronológico de la conciencia'],
                ['El tiempo social de la oferta académica'],
                ['El tiempo que dura el proceso']
              ],
              x: 'El tiempo del deseo: la OV no puede ignorarlo, pero tampoco aplicarlo sin más.' },
            { id: 'fer-1.2', ty: 'mc', tr: 1, c: 1,
              q: '¿En qué se diferencia la OV del análisis respecto de las decisiones?',
              o: [
                '*El análisis pide no tomar decisiones importantes; la OV trabaja para producir una decisión',
                ['Los dos suspenden toda decisión'],
                ['La OV pide no decidir hasta terminar el proceso'],
                ['En el análisis se decide más rápido']
              ],
              x: 'La OV produce una decisión, y justo en la adolescencia, el momento menos adecuado.' },
            { id: 'fer-1.3', ty: 'mc', tr: 2, c: 1, k: 'case',
              q: 'Una joven con una neurosis grave consulta por OV. ¿Qué enseña su caso?',
              o: [
                '*Que suspender toda decisión puede ser contraproducente: la orientación le permitió organizarse antes de derivarla a tratamiento',
                ['Que la OV debe rechazar a quien tiene una neurosis'],
                ['Que primero hay que curarse y después elegir'],
                ['Que el orientador debe decidir por ella']
              ],
              x: 'Decidir también puede organizar.' },
            { id: 'fer-1.4', ty: 'spot', tr: 2, c: [0, 1],
              q: 'Una parte está mal. Tocala.',
              s: ['La OV no puede ignorar el tiempo del deseo,', '*así que lo aplica sin más, como en un análisis;', 'trabaja para producir una decisión', 'justo en la adolescencia, el momento menos adecuado.'],
              fix: 'Tampoco puede aplicarlo sin más: a diferencia del análisis, trabaja para producir una decisión.',
              x: 'Ni ignorarlo ni aplicarlo sin más.' }
          ]
        },
        {
          id: 'fer-2', title: 'Paradojas temporales', star: true, p: 14,
          cards: [
            ['==La salida exogámica siempre llega anticipada respecto de los propios recursos==: la madurez y la experiencia para decidir bien se obtienen después de haber decidido. Esperar a “estar en condiciones” es una [[paradoja_temporal|paradoja]], como un viaje en el tiempo.'],
            [
              'Por eso ==las decisiones de los jóvenes son iniciáticas==, y cada experiencia construye herramientas nuevas:',
              { quote: 'Sólo la propia y personal experiencia hace al hombre sabio. (Freud)' }
            ],
            ['Si el orientador indica suspender una decisión, ==debe preguntarse si no está intentando anular esta paradoja==. Eso no habilita el “no sé lo que quiero, pero lo quiero ya”: ==el tiempo de informarse y pensar es necesario==.']
          ],
          qs: [
            { id: 'fer-2.1', ty: 'mc', tr: 1, c: 0,
              q: '¿Cuál es la paradoja temporal de la elección?',
              o: [
                '*La madurez y la experiencia para decidir bien se obtienen después de haber decidido',
                ['Que siempre se elige demasiado tarde'],
                ['Que la oferta cambia más rápido que los planes', 'Ese es otro desajuste: el del tiempo subjetivo con el tiempo del Otro.'],
                ['Que los padres eligen antes que el hijo']
              ],
              x: 'La salida exogámica siempre llega anticipada respecto de los propios recursos.' },
            { id: 'fer-2.2', ty: 'mc', tr: 1, c: 1,
              q: '¿Por qué las decisiones de los jóvenes son “iniciáticas”?',
              o: [
                '*Porque cada experiencia construye herramientas nuevas: la sabiduría viene de la propia experiencia',
                ['Porque son las primeras y por eso no importan'],
                ['Porque se toman sin información'],
                ['Porque las toma la familia']
              ],
              x: 'Se aprende a decidir decidiendo.' },
            { id: 'fer-2.3', ty: 'mc', tr: 1, c: 2,
              q: 'Si el orientador indica suspender una decisión, ¿qué debe preguntarse?',
              o: [
                '*Si no está intentando anular la paradoja temporal',
                ['Si el joven tiene aptitudes suficientes'],
                ['Si la familia está de acuerdo'],
                ['Si hay cupo en la carrera']
              ],
              x: 'Postergar puede ser una forma de negar que toda decisión llega antes de estar listo.' },
            { id: 'fer-2.4', ty: 'mc', tr: 2, c: 2,
              q: 'Si toda decisión llega anticipada, ¿vale el “no sé lo que quiero, pero lo quiero ya”?',
              o: [
                '*No: el tiempo de informarse y pensar es necesario',
                ['Sí: como toda decisión es prematura, cuanto antes mejor'],
                ['Sí, si el orientador lo garantiza'],
                ['No: hay que esperar a estar maduro', 'Eso es justo lo que la paradoja muestra imposible.']
              ],
              x: 'La paradoja no habilita la urgencia: informarse y pensar lleva su tiempo.' },
            { id: 'fer-2.5', ty: 'spot', tr: 2, c: 0,
              q: 'Una parte está mal. Tocala.',
              s: ['La salida exogámica', '*llega cuando el joven ya reunió los recursos para decidir bien,', 'porque la madurez y la experiencia', 'se obtienen después de haber decidido.'],
              fix: 'Siempre llega anticipada respecto de los propios recursos.',
              x: 'Esperar a “estar en condiciones” es como un viaje en el tiempo.' }
          ]
        },
        {
          id: 'fer-3', title: 'El tiempo de la decisión', star: true, p: 14,
          cards: [
            ['Ferrari critica la idea aristotélica de la ==deliberación razonada==: si hubiera que esperar las condiciones ideales, el momento “se correría ad infinitum” (Florencia: “tendría que hacer todas las carreras para poder decidirme”). ==Toda decisión es prematura.=='],
            [
              { quote: 'La decisión es el punto que adviene después de que se ha accedido a un punto de indecibilidad.' },
              'No es una conclusión lógica, sino ==“un acto que irrumpe y sorprende”==.'
            ]
          ],
          qs: [
            { id: 'fer-3.1', ty: 'mc', tr: 1, c: 0,
              q: '¿Qué idea de la decisión se critica?',
              o: [
                '*La de la deliberación razonada: esperar las condiciones ideales para decidir',
                ['La de que toda decisión es prematura', 'Esa es la tesis que se sostiene.'],
                ['La de que el deseo es inconsciente'],
                ['La de que la familia influye']
              ],
              x: 'Si hubiera que esperar las condiciones ideales, el momento se correría al infinito.' },
            { id: 'fer-3.2', ty: 'mc', tr: 1, c: 1,
              q: 'Entonces, ¿qué es la decisión?',
              o: [
                '*Un acto que irrumpe y sorprende, después de haber llegado a un punto de indecibilidad',
                ['La conclusión lógica de una deliberación'],
                ['El resultado de un test'],
                ['Una elección que se posterga hasta estar seguro']
              ],
              x: 'No es una conclusión lógica: es un acto.' },
            { id: 'fer-3.3', ty: 'mc', tr: 1, c: 0, k: 'case',
              q: 'Florencia dice: “tendría que hacer todas las carreras para poder decidirme”. ¿Qué muestra?',
              o: [
                '*Que si hubiera que esperar las condiciones ideales, el momento de decidir se correría al infinito',
                ['Que tiene muchas aptitudes'],
                ['Que le falta información'],
                ['Que su familia no la deja elegir']
              ],
              x: 'La deliberación perfecta nunca llega: toda decisión es prematura.' },
            { id: 'fer-3.4', ty: 'cloze', tr: 2, c: [0, 1], def: true,
              q: 'Completá la idea.',
              text: 'Toda decisión es {0}. La decisión es el punto que adviene después de que se ha accedido a un punto de {1}: no es una {2}, sino un acto que {3}.',
              b: [
                ['*prematura', 'razonada', 'tardía'],
                ['*indecibilidad', 'certeza', 'madurez'],
                ['*conclusión lógica', 'apuesta', 'sorpresa'],
                ['*irrumpe y sorprende', 'se calcula', 'se posterga']
              ],
              x: 'Prematura, indecibilidad, acto que irrumpe: la respuesta a “¿por qué toda decisión es prematura?”.' }
          ]
        },
        {
          id: 'fer-4', title: 'Dislocación del tiempo y tiempo del que consulta', star: true, p: 14,
          cards: [
            ['Siempre hay una ==[[dislocacion|inadecuación entre el tiempo subjetivo y el tiempo del Otro]]== (social, tecnológico, político). Prometer que una carrera “está de acuerdo con los tiempos que corren” es un engaño que produce más sufrimiento; ==tiene más recursos quien soporta esa inadecuación que quien intenta eliminarla==.'],
            ['También hay que considerar el momento vital y las experiencias previas del consultante: ==no hay “tabla rasa”==. ==La OV tiene un límite de tiempo y debe llegar a una conclusión==, aunque sea no decidir todavía; dejar al sujeto librado a “su” tiempo es engañarse.']
          ],
          qs: [
            { id: 'fer-4.1', ty: 'mc', tr: 1, c: 0,
              q: '¿Qué es la dislocación del tiempo?',
              o: [
                '*La inadecuación entre el tiempo subjetivo y el tiempo del Otro (social, tecnológico, político)',
                ['Elegir una carrera pasada de moda'],
                ['El atraso del orientador con la información'],
                ['El desfase entre la edad y el año que se cursa']
              ],
              x: 'Siempre hay inadecuación entre el tiempo subjetivo y el del Otro.' },
            { id: 'fer-4.2', ty: 'mc', tr: 1, c: 0,
              q: '¿Por qué es un engaño prometer que una carrera “está de acuerdo con los tiempos que corren”?',
              o: [
                '*Porque siempre hay inadecuación entre el tiempo subjetivo y el social, y negarla produce más sufrimiento',
                ['Porque ninguna carrera tiene salida laboral'],
                ['Porque el orientador no conoce la oferta'],
                ['Porque los tiempos que corren no importan']
              ],
              x: 'Tiene más recursos quien soporta la inadecuación que quien intenta eliminarla.' },
            { id: 'fer-4.3', ty: 'mc', tr: 1, c: 1,
              q: '¿Cómo maneja el tiempo un proceso de OV?',
              o: [
                '*Tiene un límite y debe llegar a una conclusión, aunque sea no decidir todavía',
                ['Deja al sujeto librado a “su” tiempo', 'Eso es engañarse.'],
                ['Dura hasta que el joven está seguro'],
                ['No tiene límite: depende del joven']
              ],
              x: 'Límite y conclusión: dejarlo librado a “su” tiempo es engañarse.' },
            { id: 'fer-4.4', ty: 'mc', tr: 2, c: 0,
              q: '¿Quién tiene más recursos frente a la dislocación del tiempo?',
              o: [
                '*Quien soporta la inadecuación',
                ['Quien logra eliminarla'],
                ['Quien elige la carrera de moda'],
                ['Quien espera a que los tiempos coincidan']
              ],
              x: 'Soportar la inadecuación, no eliminarla.' },
            { id: 'fer-4.5', ty: 'mc', tr: 2, c: 1,
              q: '¿Qué significa que no hay “tabla rasa”?',
              o: [
                '*Que hay que considerar el momento vital y las experiencias previas del consultante',
                ['Que el orientador empieza de cero con cada uno'],
                ['Que la información siempre está incompleta'],
                ['Que la familia no cuenta']
              ],
              x: 'Cada consultante llega con su momento vital y su historia.' }
          ]
        },
        {
          id: 'fer-5', title: 'Coartadas y transferencia', star: true, p: 15,
          cards: [
            [{ kase: { name: 'Federico', meta: 'Espera encontrar “lo que le gusta” para empezar a vivir', text: '==El “todavía” sostiene la ilusión del hallazgo del objeto== y evita confrontarse con la falta.' } }],
            ['Al orientador ==se le supone un saber sobre el futuro==: en el punto de indecibilidad el joven lo mira esperando una palabra, y ==si el orientador se abstiene, cae como garante y el joven queda frente a su acto==. Ferrari piensa este momento con los tiempos lógicos de Lacan.']
          ],
          qs: [
            { id: 'fer-5.1', ty: 'mc', tr: 1, c: 0, k: 'case',
              q: 'Federico espera encontrar “lo que le gusta” para empezar a vivir. ¿Qué sostiene ese “todavía”?',
              o: [
                '*La ilusión del hallazgo del objeto, que evita confrontarse con la falta',
                ['Una buena estrategia para no equivocarse'],
                ['Un mandato familiar'],
                ['La falta de información']
              ],
              x: 'El “todavía” es una coartada: mientras no aparezca el objeto, no hay que confrontarse con la falta.' },
            { id: 'fer-5.2', ty: 'mc', tr: 1, c: 1,
              q: 'En el punto de indecibilidad, el joven mira al orientador esperando una palabra. ¿Qué pasa si el orientador se abstiene?',
              o: [
                '*Cae como garante y el joven queda frente a su acto',
                ['El joven abandona el proceso'],
                ['Hay que volver a empezar'],
                ['El orientador queda como el que sabe']
              ],
              x: 'Abstenerse deja al joven frente a su propio acto.' },
            { id: 'fer-5.3', ty: 'mc', tr: 2, c: 1,
              q: '¿Qué saber se le supone al orientador?',
              o: [
                '*Un saber sobre el futuro',
                ['Un saber sobre las aptitudes'],
                ['Un saber sobre la familia'],
                ['Ninguno']
              ],
              x: 'Se le supone saber qué va a pasar: por eso puede ocupar el lugar de garante.' }
          ]
        },
        {
          id: 'fer-6', title: 'Urgencia de la demanda', star: true, p: 15,
          cards: [
            ['Muchos llegan a la OV como al lugar donde alguien les va a decir qué hacer: [[urgencia|“el imperativo de tener la certeza”]], un espacio de “respuestas prontas”. Esto ==afecta también al orientador==, que puede creer que tiene que dar respuestas.'],
            [
              'Ese “qué hacer” ==no es la pregunta de la desorientación==, que abre a explorar gustos e información, sino ==una pregunta imperiosa que busca respuestas inmediatas y con garantías==. La urgencia evita el tiempo de zozobra:',
              { quote: 'Hay un tiempo necesario para estar perdido.' },
              'Es el tiempo entre que los padres dejan de ser guía y uno encuentra su rumbo.'
            ]
          ],
          qs: [
            { id: 'fer-6.1', ty: 'mc', tr: 1, c: 0,
              q: '¿Qué es la urgencia de la demanda?',
              o: [
                '*Llegar a la OV como al lugar donde alguien va a decir qué hacer: “el imperativo de tener la certeza”',
                ['Tener que inscribirse antes de una fecha'],
                ['El apuro de los padres por terminar el proceso'],
                ['La pregunta de la desorientación', 'La desorientación abre a explorar; la urgencia busca respuestas inmediatas.']
              ],
              x: 'Un espacio de “respuestas prontas”.' },
            { id: 'fer-6.2', ty: 'cls', tr: 1, c: 1,
              q: '¿Pregunta de la desorientación o pregunta urgente?',
              cats: ['Desorientación', 'Urgencia'],
              items: [['Abre a explorar gustos e información', 0], ['Busca respuestas inmediatas y con garantías', 1], ['Es imperiosa', 1], ['Se da el tiempo de estar perdido', 0]],
              x: 'La desorientación explora; la urgencia exige certezas ya.' },
            { id: 'fer-6.3', ty: 'mc', tr: 1, c: 1,
              q: '¿Qué evita la urgencia?',
              o: [
                '*El tiempo de zozobra: “hay un tiempo necesario para estar perdido”',
                ['El pedido de ayuda'],
                ['La influencia de los padres'],
                ['El exceso de información']
              ],
              x: 'Estar perdido un tiempo es necesario: entre que los padres dejan de ser guía y uno encuentra su rumbo.' },
            { id: 'fer-6.4', ty: 'mc', tr: 2, c: 0,
              q: '¿Por qué la urgencia también afecta al orientador?',
              o: [
                '*Porque puede creer que tiene que dar respuestas',
                ['Porque tiene que atender más rápido'],
                ['Porque cobra menos'],
                ['No le afecta']
              ],
              x: 'La urgencia es contagiosa: el orientador puede creer que le toca responder.' },
            { id: 'fer-6.5', ty: 'spot', tr: 2, c: 1,
              q: 'Una parte está mal. Tocala.',
              s: ['“Hay un tiempo necesario para estar perdido”:', 'va de que los padres dejan de ser guía', 'a que uno encuentra su rumbo,', '*y la OV tiene que acortarlo con respuestas prontas.'],
              fix: 'Es al revés: la urgencia es la que evita ese tiempo de zozobra, y la OV le da lugar.',
              x: 'Ese tiempo de zozobra es necesario.' }
          ]
        },
        {
          id: 'fer-7', title: 'Pedido de garantías y pedido de ayuda', star: true, p: 15,
          cards: [
            [
              { kase: { name: 'Matías', meta: 'Necesita saber cuál es “la mejor universidad”', text: 'Al recorrer los límites de su pregunta, descubre que ya eligió desde sus exigencias y prejuicios.' } },
              'El orientador ==no puede garantizar la mejor carrera ni el mejor destino==, y eso hace evidente lo absurdo del pedido; muchos pueden entonces cambiar de posición.'
            ],
            [
              { ul: [
                '**[[garantias|Pedido de garantías]]:** urgente e imperativo; no tolera la vacilación ni el no saber.',
                '**Pedido de ayuda:** busca construir con otros un destino y conocer más el camino.'
              ] }
            ],
            ['Que hoy más padres acompañen a sus hijos ==no es lo mismo que pedir garantías==: responde a un mundo con más certezas de pesar (desocupación, exclusión). Ferrari también advierte sobre los ideales de independencia que, en su faz superyoica, inmovilizan y generan sentimiento de fracaso. ==El orientador no es alguien que solo pregunta==: es una escucha activa, curiosa e informada sobre el mundo de las ocupaciones.']
          ],
          qs: [
            { id: 'fer-7.1', ty: 'cls', tr: 1, c: 1,
              q: '¿Pedido de garantías o pedido de ayuda?',
              cats: ['Garantías', 'Ayuda'],
              items: [['Urgente e imperativo', 0], ['Busca construir con otros un destino', 1], ['No tolera la vacilación ni el no saber', 0], ['Quiere conocer más el camino', 1]],
              x: 'Garantías: certeza ya. Ayuda: construir con otros.' },
            { id: 'fer-7.2', ty: 'mc', tr: 1, c: 0, k: 'case',
              q: 'Matías necesita saber cuál es “la mejor universidad”. ¿Qué descubre al recorrer los límites de su pregunta?',
              o: [
                '*Que ya eligió, desde sus exigencias y prejuicios',
                ['Cuál es la mejor universidad'],
                ['Que necesita un test'],
                ['Que tiene que esperar a estar maduro']
              ],
              x: 'Recorrer la pregunta, en vez de contestarla, deja ver desde dónde ya eligió.' },
            { id: 'fer-7.3', ty: 'mc', tr: 1, c: 0,
              q: 'Frente al pedido de garantías, ¿qué hace evidente lo absurdo del pedido?',
              o: [
                '*Que el orientador no puede garantizar la mejor carrera ni el mejor destino',
                ['Que el joven no tiene aptitudes'],
                ['Que la familia no paga'],
                ['Que la oferta es muy amplia']
              ],
              x: 'Al no responder como garante, muchos pueden cambiar de posición.' },
            { id: 'fer-7.4', ty: 'mc', tr: 2, c: 2,
              q: 'Que hoy más padres acompañen a sus hijos a la OV, ¿es un pedido de garantías?',
              o: [
                '*No necesariamente: responde a un mundo con más certezas de pesar (desocupación, exclusión)',
                ['Sí, siempre'],
                ['Sí: muestra que los hijos no pueden elegir'],
                ['No: muestra que en esa familia no hay mandatos']
              ],
              x: 'Acompañar no es lo mismo que pedir garantías.' },
            { id: 'fer-7.5', ty: 'mc', tr: 2, c: 2,
              q: '¿Cómo es la escucha del orientador?',
              o: [
                '*Activa, curiosa e informada sobre el mundo de las ocupaciones: no es alguien que solo pregunta',
                ['Silenciosa: solo pregunta'],
                ['Directiva: dice qué hacer'],
                ['Neutral: no sabe nada de ocupaciones']
              ],
              x: 'Abstenerse de decidir no es quedarse callado ni desinformado.' },
            { id: 'fer-7.6', ty: 'mc', tr: 2, c: 2,
              q: '¿Qué pasa con los ideales de independencia en su faz superyoica?',
              o: [
                '*Inmovilizan y generan sentimiento de fracaso',
                ['Ayudan a decidir más rápido'],
                ['Reemplazan al mandato familiar'],
                ['Garantizan una buena elección']
              ],
              x: 'Exigirse independencia total también puede paralizar.' },
            { id: 'fer-7.7', ty: 'mc', tr: 2, k: 'idea', c: [0, 1],
              q: 'La Unidad 2 pregunta cómo eligen los orientados. ¿Qué aporta este tema?',
              o: [
                '*Que se elige en un tiempo subjetivo que no coincide con el social: toda decisión es prematura y el orientador no puede ser garante',
                ['Que hay que esperar a estar maduro para elegir'],
                ['Que el orientador da la certeza que el joven pide'],
                ['Que el tiempo no influye en la elección']
              ],
              x: 'Nadie elige en el vacío: también pesa el tiempo, el propio y el de la época.' }
          ]
        }
      ],
      figu: {
        ideas: [
          'El tiempo del deseo no es el de la conciencia; igual, la OV trabaja para producir una decisión.',
          'Paradoja temporal: la madurez para decidir se obtiene después de haber decidido.',
          'Toda decisión es prematura: es un acto que irrumpe y sorprende.',
          'Urgencia de la demanda: “el imperativo de tener la certeza”.',
          'El orientador no es garante: el pedido de garantías no es un pedido de ayuda.'
        ],
        frase: 'Hay un tiempo necesario para estar perdido.',
        ojo: 'La pregunta de la desorientación abre a explorar; la urgente pide respuestas inmediatas y con garantías.'
      },
      flash: [
        'Toda decisión es prematura.',
        'La madurez para decidir se obtiene después de haber decidido.',
        'Hay un tiempo necesario para estar perdido.',
        'La decisión es un acto que irrumpe y sorprende.',
        'El imperativo de tener la certeza.',
        'El orientador no puede garantizar la mejor carrera.',
        'Tiene más recursos quien soporta la inadecuación del tiempo.'
      ]
    },

    /* ───────────────────────── PUZZI ───────────────────────── */
    {
      id: 'puzzi', name: 'María Luján Puzzi', short: 'Puzzi', ini: 'MP',
      theme: 'Vejez y jubilación', emb: 'sprout',
      src: 'OV con adultos mayores, junto con lo que plantea la cátedra', note: 'Probable pregunta abierta', star: true,
      pre: {
        q: 'Antes de leer, apostá: ¿la orientación vocacional sirve después de jubilarse?',
        o: ['No: la OV es para adolescentes', '*Sí: la jubilación también es un momento de elección', 'Solo si la persona quiere volver a estudiar'],
        x: 'La orientación acompaña toda la vida, y la jubilación exige reorganizar el proyecto de vida. Lo vas a ver en este tema.'
      },
      blocks: [
        {
          id: 'puz-1', title: 'Cómo entender el envejecimiento', p: 15,
          cards: [
            ['==La orientación acompaña toda la vida==, y la jubilación es un momento de elección que exige reorganizar el proyecto de vida.'],
            [
              { ul: [
                '**Poblacional:** una población está envejecida cuando las personas de 65 años o más superan el 7 %; Argentina es uno de los países más envejecidos de la región.',
                '**Subjetivo:** cada sujeto significa las marcas de su experiencia según su momento histórico.',
                '**Social:** ==la vejez se construye socialmente==; la edad cronológica es “un dato biológico socialmente manipulado y manipulable” (Juri).'
              ] }
            ]
          ],
          qs: [
            { id: 'puz-1.1', ty: 'mc', tr: 1, c: 0,
              q: '¿Por qué la jubilación es un tema de la OV?',
              o: [
                '*Porque la orientación acompaña toda la vida, y la jubilación es un momento de elección que exige reorganizar el proyecto de vida',
                ['Porque los jubilados vuelven a la universidad'],
                ['Porque hay que medir sus aptitudes'],
                ['No lo es: la OV es solo para adolescentes']
              ],
              x: 'Se elige en cualquier etapa de la vida.' },
            { id: 'puz-1.2', ty: 'match', tr: 1, c: 1,
              q: 'Uní cada mirada del envejecimiento con su contenido.',
              pairs: [
                ['Poblacional', 'Las personas de 65 años o más superan el 7 %'],
                ['Subjetiva', 'Cada sujeto significa las marcas de su experiencia según su momento histórico'],
                ['Social', 'La vejez se construye socialmente']
              ],
              x: 'Poblacional, subjetivo y social: las tres miradas para empezar cualquier respuesta sobre adultos mayores.' },
            { id: 'puz-1.3', ty: 'mc', tr: 2, c: 1,
              q: '¿Qué quiere decir que la edad cronológica es “un dato biológico socialmente manipulado y manipulable”?',
              o: [
                '*Que la vejez se construye socialmente',
                ['Que la edad no existe'],
                ['Que conviene ocultar la edad'],
                ['Que los adultos mayores son fáciles de manipular']
              ],
              x: 'La edad es un dato biológico, pero lo que significa “ser viejo” lo construye la sociedad.' },
            { id: 'puz-1.4', ty: 'mc', tr: 2, c: 1,
              q: '¿Cuándo una población está envejecida?',
              o: [
                '*Cuando las personas de 65 años o más superan el 7 %',
                ['Cuando la mayoría tiene más de 60'],
                ['Cuando hay más jubilados que trabajadores'],
                ['Cuando las personas de 80 superan el 10 %']
              ],
              x: 'Más del 7 % con 65 años o más; Argentina es uno de los países más envejecidos de la región.' }
          ]
        },
        {
          id: 'puz-2', title: 'Dos paradigmas de la vejez', star: true, p: 16,
          cards: [
            ['El ==paradigma tradicional ve la vejez como carencia==: falta de autonomía, ausencia de roles sociales, una población tratada como objeto de asistencia y segregación generacional. Ana María Fernández propone hablar de ==población [[vulnerabilizada|vulnerabilizada]] y no vulnerable==: la exclusión es producto de decisiones políticas, no un destino.'],
            [
              'El paradigma nuevo es el [[envejecimiento_activo|envejecimiento activo]] de la OMS:',
              { quote: 'El proceso por el cual se optimizan las oportunidades de bienestar físico, social y mental durante toda la vida.' }
            ]
          ],
          qs: [
            { id: 'puz-2.1', ty: 'cls', tr: 1, c: [0, 1],
              q: '¿Paradigma tradicional o envejecimiento activo?',
              cats: ['Tradicional', 'Envejecimiento activo'],
              items: [['La vejez como carencia', 0], ['Optimizar las oportunidades de bienestar', 1], ['Una población tratada como objeto de asistencia', 0], ['Segregación generacional', 0], ['Bienestar físico, social y mental durante toda la vida', 1]],
              x: 'De la carencia y la asistencia a optimizar oportunidades de bienestar.' },
            { id: 'puz-2.2', ty: 'mc', tr: 1, c: 0,
              q: '¿Por qué hablar de población “vulnerabilizada” y no “vulnerable”?',
              o: [
                '*Porque la exclusión es producto de decisiones políticas, no un destino',
                ['Porque los adultos mayores no son vulnerables'],
                ['Porque es un término médico'],
                ['Porque depende solo de la edad']
              ],
              x: 'Vulnerabilizada: alguien la volvió vulnerable.' },
            { id: 'puz-2.3', ty: 'cloze', tr: 2, c: 1, def: true,
              q: 'Completá la definición de envejecimiento activo.',
              text: 'Es el proceso por el cual se {0} las oportunidades de bienestar {1} durante {2}.',
              b: [['*optimizan', 'reducen', 'miden'], ['*físico, social y mental', 'económico', 'laboral'], ['*toda la vida', 'la vejez', 'la jubilación']],
              x: 'Envejecimiento activo: optimizar oportunidades de bienestar físico, social y mental durante toda la vida.' },
            { id: 'puz-2.4', ty: 'spot', tr: 2, c: 0,
              q: 'Una parte está mal. Tocala.',
              s: ['El paradigma tradicional', 've la vejez como carencia', 'y trata a la población como objeto de asistencia,', '*porque la exclusión es un destino natural de la edad.'],
              fix: 'La exclusión es producto de decisiones políticas: por eso se habla de población vulnerabilizada.',
              x: 'La exclusión no es un destino.' }
          ]
        },
        {
          id: 'puz-3', title: 'Jubilación, género y decisión', star: true, p: 16,
          cards: [
            [
              'La cátedra destaca tres variables:',
              { ul: [
                '**La educación superior:** quienes la tienen se adaptan mejor y elaboran más proyectos.',
                '**El género:** “jubilarse parece ser más difícil para los hombres que para las mujeres”.',
                '**Jubilarse por decisión propia o por imposición.**'
              ] }
            ],
            ['En el taller de Puzzi aparecen la jubilación “por decreto”, el miedo a “no hacer nada”, ==el pasaje de hacer las cosas por obligación a hacerlas por placer== (Iacub), la despedida del trabajo como duelo y el “permiso para” disponer del propio tiempo frente al pedido de cuidar a los nietos. ==Las mujeres que solo trabajaron en el hogar enfrentan más obstáculos==, por prejuicios de edad y de género (Ciano y Gavilán).']
          ],
          qs: [
            { id: 'puz-3.1', ty: 'multi', tr: 1, c: 0,
              q: '¿Cuáles son las tres variables que se destacan sobre la jubilación?',
              o: ['*La educación superior', '*El género', '*Jubilarse por decisión propia o por imposición', ['La cantidad de nietos'], ['El último sueldo']],
              x: 'Educación superior, género y decisión o imposición.' },
            { id: 'puz-3.2', ty: 'mc', tr: 1, c: 0,
              q: '¿Para quién parece más difícil jubilarse?',
              o: [
                '*Para los hombres',
                ['Para las mujeres', 'Es al revés; aunque las mujeres que solo trabajaron en el hogar enfrentan más obstáculos.'],
                ['Para quienes tienen educación superior', 'Ellos se adaptan mejor y elaboran más proyectos.'],
                ['Es igual para todos']
              ],
              x: '“Jubilarse parece ser más difícil para los hombres que para las mujeres.”' },
            { id: 'puz-3.3', ty: 'mc', tr: 1, c: 1,
              q: '¿Qué pasaje aparece en el taller?',
              o: [
                '*De hacer las cosas por obligación a hacerlas por placer',
                ['Del placer a la obligación'],
                ['Del trabajo a la enfermedad'],
                ['De la familia al trabajo']
              ],
              x: 'De la obligación al placer, con el “permiso para” disponer del propio tiempo.' },
            { id: 'puz-3.4', ty: 'multi', tr: 2, c: 1,
              q: '¿Qué temas aparecen en el taller?',
              o: ['*La jubilación “por decreto”', '*El miedo a “no hacer nada”', '*La despedida del trabajo como duelo', '*El “permiso para” disponer del propio tiempo', ['La elección de la escuela secundaria'], ['Los tests de aptitudes']],
              x: 'Decreto, miedo a no hacer nada, duelo por el trabajo y permiso para el propio tiempo frente al pedido de cuidar a los nietos.' },
            { id: 'puz-3.5', ty: 'mc', tr: 2, c: 1,
              q: '¿Por qué las mujeres que solo trabajaron en el hogar enfrentan más obstáculos?',
              o: [
                '*Por prejuicios de edad y de género',
                ['Porque nunca se jubilan'],
                ['Porque tienen que cuidar a los nietos por ley'],
                ['Porque eligieron mal']
              ],
              x: 'Edad y género se suman.' },
            { id: 'puz-3.6', ty: 'mc', tr: 2, c: 0,
              q: '¿Cómo influye la educación superior?',
              o: [
                '*Quienes la tienen se adaptan mejor y elaboran más proyectos',
                ['Hace más difícil jubilarse'],
                ['No influye'],
                ['Obliga a seguir trabajando']
              ],
              x: 'Una de las tres variables que destaca la cátedra.' }
          ]
        },
        {
          id: 'puz-4', title: 'La OV como experiencia subjetivante', p: 16,
          cards: [
            ['Puzzi revisa el marco legal y las políticas, y concluye que ==no hay dispositivos de orientación==: se informa sobre actividades, pero no hay un espacio para preguntarse. Propone la OV como [[subjetivante|experiencia subjetivante]] (Rascovan), ==un “paréntesis de singularización”== frente al discurso hegemónico.'],
            ['El proyecto (“arrojar hacia adelante”) cambia de sentido: tiempos más acotados, proyectos a corto plazo y prioridad del presente, pero ==sigue siendo un proceso abierto de construcción, deconstrucción y reconstrucción==. Advierte que ==el “si quiero, puedo” es una trampa==: carga toda la responsabilidad en la persona mayor e invisibiliza las políticas públicas.']
          ],
          qs: [
            { id: 'puz-4.1', ty: 'mc', tr: 1, c: 0,
              q: '¿Qué concluye Puzzi al revisar el marco legal y las políticas?',
              o: [
                '*Que no hay dispositivos de orientación: se informa sobre actividades, pero no hay un espacio para preguntarse',
                ['Que hay demasiados talleres'],
                ['Que las leyes garantizan la orientación'],
                ['Que los adultos mayores no quieren orientación']
              ],
              x: 'Informar no alcanza: falta un espacio para preguntarse.' },
            { id: 'puz-4.2', ty: 'mc', tr: 1, c: 0,
              q: '¿Qué propone Puzzi?',
              o: [
                '*La OV como experiencia subjetivante, un “paréntesis de singularización” frente al discurso hegemónico',
                ['Más información sobre actividades'],
                ['Tests para jubilados'],
                ['Que vuelvan a trabajar']
              ],
              x: 'Un paréntesis para singularizarse.' },
            { id: 'puz-4.3', ty: 'mc', tr: 1, c: 1,
              q: '¿Por qué el “si quiero, puedo” es una trampa?',
              o: [
                '*Porque carga toda la responsabilidad en la persona mayor e invisibiliza las políticas públicas',
                ['Porque los adultos mayores ya no pueden'],
                ['Porque desanima'],
                ['Porque es un mandato familiar']
              ],
              x: 'Si todo depende de querer, desaparecen las políticas públicas.' },
            { id: 'puz-4.4', ty: 'mc', tr: 2, c: 1,
              q: '¿Cómo cambia el proyecto en la vejez?',
              o: [
                '*Tiempos más acotados, proyectos a corto plazo y prioridad del presente, pero sigue siendo un proceso abierto',
                ['Deja de existir'],
                ['Se vuelve un plan cerrado'],
                ['Es igual que en la adolescencia']
              ],
              x: 'Cambia de sentido, pero sigue abierto: construcción, deconstrucción y reconstrucción.' },
            { id: 'puz-4.5', ty: 'mc', tr: 2, k: 'idea', c: [0, 1],
              q: 'La Unidad 2 pregunta cómo eligen los orientados. ¿Qué aporta este tema?',
              o: [
                '*Que se elige en cualquier etapa de la vida: la jubilación es un momento de elección, y hace falta un espacio para preguntarse',
                ['Que la elección termina con la adolescencia'],
                ['Que en la vejez alcanza con informar actividades', 'Es lo que hay, y se muestra que no alcanza.'],
                ['Que el “si quiero, puedo” resuelve la jubilación']
              ],
              x: 'Nadie elige en el vacío, y se elige toda la vida.' }
          ]
        }
      ],
      figu: {
        ideas: [
          'La orientación acompaña toda la vida: la jubilación es un momento de elección.',
          'El envejecimiento es poblacional, subjetivo y social.',
          'Vulnerabilizada, no vulnerable: la exclusión es producto de decisiones políticas.',
          'Del paradigma de la carencia al envejecimiento activo.',
          'La OV como experiencia subjetivante; el “si quiero, puedo” es una trampa.'
        ],
        frase: 'La vejez se construye socialmente.',
        ojo: 'Jubilarse parece más difícil para los hombres, pero las mujeres que solo trabajaron en el hogar enfrentan más obstáculos.'
      },
      flash: [
        'La jubilación es un momento de elección.',
        'La edad cronológica es un dato biológico socialmente manipulado.',
        'Población vulnerabilizada, no vulnerable.',
        'Envejecimiento activo: optimizar las oportunidades de bienestar.',
        'Un paréntesis de singularización.',
        'El “si quiero, puedo” es una trampa.'
      ]
    },

    /* ───────────────────────── CIANO ───────────────────────── */
    {
      id: 'ciano', name: 'Natalia Ciano', short: 'Ciano', ini: 'NC',
      theme: 'Programa para adultos mayores', emb: 'suitcase',
      src: '“Programa de Orientación para Adultos Mayores”',
      pre: {
        q: 'Antes de leer, apostá: ¿se pueden usar con adultos mayores las mismas técnicas que con adolescentes?',
        o: ['Sí, tal cual', '*Sí, pero adaptadas', 'No: con adultos mayores no se usan técnicas'],
        x: '“Mi valija de viaje” puede pasar a “paseo”, porque “viaje” puede evocar la muerte. Lo vas a ver en este tema.'
      },
      blocks: [
        {
          id: 'cia-1', title: 'Modelo y encuadre', p: 16,
          cards: [
            ['Articula el modelo teórico operativo en orientación de Mirta Gavilán (==la orientación como proceso continuo a lo largo de la vida==) con el envejecimiento activo. Es una ==propuesta de modalidad clínica==: lo central es “quién elige y cómo elige”.'],
            [
              '**El encuadre:**',
              { ul: [
                'Personas de 60 años o más.',
                'Un grupo de hasta 9.',
                'Entre 8 y 10 encuentros semanales de hora y media.',
                'Observador participante y entrevistas individuales si hace falta.'
              ] }
            ],
            [
              { ul: [
                '**[[orientabilidad|Orientabilidad]]** (Gavilán y Souto): el grado de compromiso personal ante la posibilidad de elaborar un proyecto nuevo. ==En los adultos mayores el objeto es el proyecto; en los adolescentes, la carrera.==',
                '**Técnicas adaptadas:** fueron creadas para adolescentes y hay que ajustarlas. Por ejemplo, “Mi valija de viaje” puede pasar a “paseo”, porque “viaje” puede evocar la muerte.'
              ] }
            ]
          ],
          qs: [
            { id: 'cia-1.1', ty: 'mc', tr: 1, c: 0,
              q: '¿Qué modalidad sigue el programa?',
              o: [
                '*La clínica: lo central es “quién elige y cómo elige”',
                ['La actuarial: medir las aptitudes que quedan'],
                ['Una informativa: dar datos de actividades'],
                ['Ninguna en particular']
              ],
              x: 'Modalidad clínica, también con adultos mayores.' },
            { id: 'cia-1.2', ty: 'mc', tr: 1, c: 2, def: true,
              q: '¿Qué es la orientabilidad?',
              o: [
                '*El grado de compromiso personal ante la posibilidad de elaborar un proyecto nuevo',
                ['La capacidad de seguir consignas'],
                ['Las aptitudes que mide un test'],
                ['La edad mínima para participar']
              ],
              x: 'Orientabilidad: compromiso personal ante un proyecto nuevo.' },
            { id: 'cia-1.3', ty: 'mc', tr: 1, c: 2,
              q: 'En los adultos mayores, ¿cuál es el objeto de la orientación?',
              o: [
                '*El proyecto (en los adolescentes, la carrera)',
                ['La carrera'],
                ['Un nuevo trabajo'],
                ['El tiempo libre', 'Lo fundamental es decidir dónde incluirse, “y no solo ocupar un tiempo libre”.']
              ],
              x: 'Objeto proyecto frente a objeto carrera.' },
            { id: 'cia-1.4', ty: 'match', tr: 2, c: 1,
              q: 'Armá el encuadre del programa.',
              pairs: [
                ['Participantes', 'Personas de 60 años o más'],
                ['Grupo', 'Hasta 9'],
                ['Encuentros', 'Entre 8 y 10, semanales, de hora y media'],
                ['Apoyos', 'Observador participante y entrevistas individuales si hace falta']
              ],
              x: 'El encuadre completo, por si te piden describir el programa.' },
            { id: 'cia-1.5', ty: 'mc', tr: 2, c: 2, k: 'case',
              q: 'En un taller de jubilados, la técnica “Mi valija de viaje” pasa a llamarse “Mi valija de paseo”. ¿Por qué?',
              o: [
                '*Porque las técnicas fueron creadas para adolescentes y hay que ajustarlas: “viaje” puede evocar la muerte',
                ['Porque el nombre es más corto'],
                ['Porque los adultos mayores no viajan'],
                ['Porque lo pide el observador']
              ],
              x: 'Técnicas adaptadas a la población.' },
            { id: 'cia-1.6', ty: 'mc', tr: 2, c: 0,
              q: '¿Qué dos marcos articula el programa?',
              o: [
                '*La orientación como proceso continuo a lo largo de la vida y el envejecimiento activo',
                ['Los tests de aptitudes y el psicodrama'],
                ['El enfoque sistémico y la reproducción social'],
                ['El paradigma tradicional y la jubilación']
              ],
              x: 'Proceso continuo a lo largo de la vida, con envejecimiento activo.' }
          ]
        },
        {
          id: 'cia-2', title: 'Los encuentros', p: 17,
          cards: [
            [
              { rows: [
                { a: 'Preliminares', c: 'Demanda, expectativas, prediagnóstico de orientabilidad', d: 'Entrevista individual' },
                { a: '1.º', c: 'Conocerse, orientabilidad, encuadre', d: 'Ficha inicial, telaraña, frases “Yo soy”, hoja de expectativas, proyección a 3, 5 o 10 años' },
                { a: '2.º y 3.º', c: 'Autoconocimiento, identidad y autoestima, apoyo de otros', d: '“Mi envejecer” (Zarebski), “Mi valija de viaje” (Müller), relato sobre el “yo”' },
                { a: '4.º', c: 'Aprendizajes logrados, deseados y postergados', d: 'Hoja de aprendizajes o autobiografía' }
              ] }
            ],
            [
              { rows: [
                { a: '5.º y 6.º', c: 'Intereses, ocio, elecciones condicionadas por el género', d: 'Imágenes ocupacionales (Rascovan), CIP (Fogliatto), TCF-OV' },
                { a: '7.º y 8.º', c: 'Esbozo del proyecto, de lo ideal a lo posible; revisar información', d: 'Esquema del proyecto, collage; “información orientada” (Gavilán)' },
                { a: '9.º y 10.º', c: 'Proyecto final, cierre, devolución grupal e individual, evaluación', d: 'Trabajo anticipado del duelo del grupo; ficha de evaluación; mensaje a otro adulto mayor' },
                { a: 'Seguimiento', c: 'Ver cómo avanzan los proyectos', d: 'No antes de tres meses' }
              ] }
            ],
            ['La conclusión de Ciano: ==lo fundamental es que el sujeto pueda decidir dónde incluirse e interrogarse sobre sus intereses, motivaciones y deseos==, “y no solo ocupar un tiempo libre”.']
          ],
          qs: [
            { id: 'cia-2.1', ty: 'order', tr: 1, c: [0, 1],
              q: 'Ordená el recorrido del programa.',
              items: ['Entrevista preliminar', 'Conocerse y encuadre', 'Autoconocimiento e identidad', 'Esbozo del proyecto', 'Proyecto final y cierre', 'Seguimiento'],
              x: 'De la entrevista preliminar al seguimiento: un proceso grupal completo.' },
            { id: 'cia-2.2', ty: 'mc', tr: 1, c: 2,
              q: '¿Cuál es la conclusión de Ciano?',
              o: [
                '*Lo fundamental es que el sujeto pueda decidir dónde incluirse e interrogarse sobre sus deseos, “y no solo ocupar un tiempo libre”',
                ['Lo fundamental es ocupar el tiempo libre'],
                ['Lo fundamental es volver a trabajar'],
                ['Alcanza con informar actividades']
              ],
              x: 'Decidir dónde incluirse, no solo llenar el tiempo.' },
            { id: 'cia-2.3', ty: 'mc', tr: 1, c: 1,
              q: '¿Cuándo se hace el seguimiento?',
              o: [
                '*No antes de tres meses',
                ['Al terminar el último encuentro'],
                ['Una semana después'],
                ['No se hace']
              ],
              x: 'Para ver cómo avanzan los proyectos, no antes de tres meses.' },
            { id: 'cia-2.4', ty: 'match', tr: 2, c: [0, 1],
              q: 'Uní cada momento con su objetivo.',
              pairs: [
                ['Preliminares', 'Demanda, expectativas, prediagnóstico de orientabilidad'],
                ['4.º encuentro', 'Aprendizajes logrados, deseados y postergados'],
                ['5.º y 6.º', 'Intereses, ocio, elecciones condicionadas por el género'],
                ['7.º y 8.º', 'Esbozo del proyecto, de lo ideal a lo posible']
              ],
              x: 'Cada encuentro tiene su objetivo y sus técnicas.' },
            { id: 'cia-2.5', ty: 'mc', tr: 2, c: 1,
              q: 'En el cierre (9.º y 10.º), ¿qué se trabaja de manera anticipada?',
              o: [
                '*El duelo del grupo',
                ['La elección de carrera'],
                ['El test de intereses'],
                ['La jubilación']
              ],
              x: 'El grupo también se despide: el duelo se trabaja antes de que llegue.' },
            { id: 'cia-2.6', ty: 'mc', tr: 2, c: 1,
              q: '¿Qué se hace en los encuentros 7.º y 8.º?',
              o: [
                '*Se esboza el proyecto, de lo ideal a lo posible, y se revisa la información',
                ['Se elige una carrera'],
                ['Se toma un test'],
                ['Se hace el seguimiento']
              ],
              x: 'Esquema del proyecto, collage e “información orientada”.' },
            { id: 'cia-2.7', ty: 'mc', tr: 2, k: 'idea', c: 2,
              q: 'La Unidad 2 pregunta cómo eligen los orientados. ¿Qué aporta este tema?',
              o: [
                '*Que también en la vejez se elige: el objeto es el proyecto, y el sujeto decide dónde incluirse',
                ['Que los adultos mayores ya no eligen'],
                ['Que alcanza con ocupar el tiempo libre'],
                ['Que las técnicas de adolescentes sirven tal cual']
              ],
              x: 'La elección acompaña toda la vida; cambia el objeto.' }
          ]
        }
      ],
      figu: {
        ideas: [
          'La orientación como proceso continuo a lo largo de la vida, con envejecimiento activo.',
          'Modalidad clínica: “quién elige y cómo elige”.',
          'Orientabilidad: el compromiso ante la posibilidad de un proyecto nuevo.',
          'En los adultos mayores el objeto es el proyecto; en los adolescentes, la carrera.',
          'Técnicas adaptadas: de “viaje” a “paseo”.'
        ],
        frase: 'Decidir dónde incluirse, y no solo ocupar un tiempo libre.',
        ojo: 'Objeto proyecto (adultos mayores) no es objeto carrera (adolescentes).'
      },
      flash: [
        'La orientación es un proceso continuo a lo largo de la vida.',
        'En los adultos mayores el objeto es el proyecto.',
        'Orientabilidad: compromiso ante un proyecto nuevo.',
        '“Viaje” puede evocar la muerte: mejor “paseo”.',
        'Y no solo ocupar un tiempo libre.',
        'El seguimiento, no antes de tres meses.'
      ]
    }
  ],

  /* ───────────────────────── JEFE ───────────────────────── */
  boss: {
    name: 'El Reloj del Apuro',
    taunt: '¡Decidí YA! Y garantizame que es la mejor carrera. Tic, tac.',
    defeat: '¿Un tiempo necesario… para estar perdido? Se me paran las agujas.',
    qs: [
      { id: 'u2-boss.1', ty: 'mc', star: false,
        q: '¿Cómo eligen los orientados?',
        o: [
          '*Nadie elige solo ni en el vacío: pesan la familia y sus mandatos, un tiempo subjetivo que no coincide con el social y la etapa de la vida',
          ['Cada uno elige según sus aptitudes, si tiene buena información'],
          ['Eligen cuando están maduros, después de deliberar', 'Toda decisión es prematura.'],
          ['Eligen lo que sus padres les negocian, sin margen propio']
        ],
        x: 'Clave: familia (mandato histórico y encubierto), tiempo (toda decisión es prematura) y edad (adultos mayores).' },
      { id: 'u2-boss.2', ty: 'mc',
        q: '¿Qué es un mandato y cómo se articula con el género?',
        o: [
          '*Un imperativo que no puede desobedecerse, transmitido en al menos tres generaciones; encubierto en la negociación, pesa más en las hijas: “quizás cumplir sea el mandato”',
          ['Un consejo familiar que los varones cumplen más que las mujeres'],
          ['Una regla que la familia renegocia; el género no influye'],
          ['Un pedido de garantías de los padres']
        ],
        x: 'Clave: imperativo, tres generaciones; mandato encubierto en la negociación; mujeres más receptivas, “culpa de la vocación”.' },
      { id: 'u2-boss.3', ty: 'cls',
        q: 'La familia en la elección: ¿lectura sistémica o sociológica?',
        cats: ['Sistémica', 'Sociológica'],
        items: [['Paradoja familiar', 0], ['Mandato histórico', 0], ['Reproducción de capitales', 1], ['Negociación encubierta', 1], ['El síntoma denuncia a la familia', 0], ['La universidad como vía de reproducción social', 1]],
        x: 'Clave: una lectura sistémica (paradoja, mandato histórico) y otra sociológica (reproducción, negociación encubierta). En las dos, el sujeto queda atrapado en una lealtad.' },
      { id: 'u2-boss.4', ty: 'mc',
        q: '¿Qué tienen en común las dos lecturas de la familia, la sistémica y la sociológica?',
        o: [
          '*En las dos, el sujeto queda atrapado en una lealtad',
          ['En las dos, la familia es neutral'],
          ['En las dos, el hijo elige libremente si negocia'],
          ['En las dos, el problema es la falta de información']
        ],
        x: 'Clave: lealtad. Por eso la tarea es hacer explícito el mandato para que se pueda elegir.' },
      { id: 'u2-boss.5', ty: 'mc',
        q: '¿Por qué toda decisión es prematura?',
        o: [
          '*Porque la madurez para decidir se obtiene después de haber decidido: la decisión es un acto que irrumpe tras un punto de indecibilidad',
          ['Porque los jóvenes eligen sin información'],
          ['Porque el sistema obliga a elegir a los 17'],
          ['Porque la deliberación razonada lleva demasiado tiempo']
        ],
        x: 'Clave: paradojas temporales, decisiones iniciáticas, punto de indecibilidad, el acto que irrumpe.' },
      { id: 'u2-boss.6', ty: 'cloze',
        q: 'Completá la idea del tiempo en la elección.',
        text: 'La salida exogámica siempre llega {0}. Las decisiones de los jóvenes son {1}. La decisión adviene después de un punto de {2} y es un acto que {3}.',
        b: [['*anticipada', 'a tiempo', 'tarde'], ['*iniciáticas', 'definitivas', 'razonadas'], ['*indecibilidad', 'certeza', 'madurez'], ['*irrumpe y sorprende', 'se deduce', 'se posterga']],
        x: 'Clave: anticipada, iniciáticas, indecibilidad, irrumpe.' },
      { id: 'u2-boss.7', ty: 'mc', k: 'case',
        q: 'Una chica llega y dice: “decime qué estudiar, pero que sea seguro”. ¿Qué hace el orientador?',
        o: [
          '*No responde desde el lugar de garante: se abstiene de decidir por ella, la deja frente a su acto y da lugar al tiempo de estar perdida',
          ['Le toma un test para darle certeza'],
          ['Le recomienda la carrera con más salida laboral'],
          ['Le dice que vuelva cuando esté madura', 'Esperar a estar madura es la paradoja: la madurez llega después de decidir.']
        ],
        x: 'Clave: no responder como garante; diferenciar garantías de ayuda; “hay un tiempo necesario para estar perdido”.' },
      { id: 'u2-boss.8', ty: 'match',
        q: 'Uní cada pedido con lo que busca.',
        pairs: [
          ['Pedido de garantías', 'Una certeza urgente: no tolera el no saber'],
          ['Pedido de ayuda', 'Construir con otros un destino'],
          ['Pregunta de la desorientación', 'Explorar gustos e información'],
          ['Urgencia de la demanda', 'Respuestas prontas: “el imperativo de tener la certeza”']
        ],
        x: 'Clave: garantías frente a ayuda; desorientación frente a urgencia.' },
      { id: 'u2-boss.9', ty: 'cls',
        q: 'Adultos mayores: ¿paradigma tradicional o envejecimiento activo?',
        cats: ['Tradicional', 'Envejecimiento activo'],
        items: [['La vejez como carencia', 0], ['Objeto de asistencia', 0], ['Optimizar las oportunidades de bienestar', 1], ['Ausencia de roles sociales', 0], ['Bienestar físico, social y mental durante toda la vida', 1]],
        x: 'Clave: envejecimiento poblacional, subjetivo y social; vulnerabilización; del paradigma tradicional al envejecimiento activo.' },
      { id: 'u2-boss.10', ty: 'mc', star: false,
        q: 'Adultos mayores: ¿qué cambia en la orientación respecto de los adolescentes?',
        o: [
          '*El objeto es el proyecto y no la carrera, y las técnicas se adaptan; la jubilación depende del género y de si fue decisión o imposición',
          ['Nada: se usan las mismas técnicas para elegir carrera'],
          ['Que ya no hay elección, solo actividades para el tiempo libre'],
          ['Que el “si quiero, puedo” alcanza', 'Es una trampa: carga todo en la persona e invisibiliza las políticas.']
        ],
        x: 'Clave: jubilación (género, decisión o imposición); objeto proyecto vs. objeto carrera; técnicas adaptadas.' }
    ],
    box: [
      { ul: [
        '★ **¿Qué es un mandato y cómo se articula con el género?** → Imperativo que no puede desobedecerse, transmitido en tres generaciones (Raposo de Mensch); mandato encubierto en la negociación y “quizás cumplir sea el mandato” (Mercado).',
        '**¿Cómo incide la familia en la elección? Compará a Raposo de Mensch y Mercado.** → Una lectura sistémica (paradoja, mandato histórico) y otra sociológica (Bourdieu, reproducción, negociación encubierta). En las dos, el sujeto queda atrapado en una lealtad.',
        '★ **¿Por qué Ferrari dice que toda decisión es prematura?** → Paradojas temporales, decisiones iniciáticas, punto de indecibilidad, el acto que irrumpe.',
        '★ **¿Qué hace el orientador frente a la urgencia y el pedido de garantías?** → No responde desde el lugar de garante: se abstiene de decidir por el otro y lo deja frente a su acto. Diferenciá garantías de ayuda y recordá que “hay un tiempo necesario para estar perdido”.',
        '★ **“Adultos mayores, hablen”.** → Envejecimiento poblacional, subjetivo y social; vulnerabilización; paradigma tradicional y envejecimiento activo; jubilación (género, decisión o imposición); objeto proyecto vs. objeto carrera; técnicas adaptadas (Ciano).'
      ] }
    ]
  },

  /* ───────────────────────── GLOSARIO ───────────────────────── */
  terms: {
    sistema_abierto: { w: 'Enfoque sistémico', a: 'Raposo de Mensch', p: 12, d: 'La familia es un sistema abierto, con historia y código propios; las conductas de sus miembros se determinan mutuamente, y la secuencia “enferma” es parte de una cadena de conductas interrelacionadas.' },
    paradoja: { w: 'Situación paradojal', a: 'Raposo de Mensch', p: 12, d: 'Cuando entra o sale un miembro y la familia no puede renegociar sus reglas: necesita cambiar y, a la vez, mantener su organización. El síntoma de un miembro lo denuncia.' },
    transferencias: { w: 'Transferencias relacionales dominantes', a: 'Raposo de Mensch', p: 12, d: 'Modelos relacionales de la familia de origen que reaparecen. Son necesarios porque dan identidad, pero algunos toman fuerza de mandato.' },
    mandato: { w: 'Mandato', a: 'Raposo de Mensch', p: 12, d: '“Un imperativo que no puede ser desobedecido”. Se piensa en al menos tres generaciones. En las familias rígidas, desobedecer es quedar excluido.' },
    contradiccion: { w: 'De la paradoja a la contradicción', a: 'Raposo de Mensch', p: 13, d: 'La tarea terapéutica: poner la orden histórica y la actual al mismo nivel, de modo explícito, para que la familia pueda elegir.' },
    reproduccion: { w: 'Reproducción social y cultural', a: 'Mercado', p: 13, d: 'Para muchas familias la universidad es una vía de reproducción: la familia acumula y transmite capitales entre generaciones.' },
    vocacion_bourdieu: { w: 'Vocación (lectura sociológica)', a: 'Mercado', p: 13, d: 'Un largo ajuste entre posiciones y disposiciones por el que cada campo se asegura agentes con el habitus necesario: “uno se hace a eso por lo que es hecho, elige eso por lo que es elegido”.' },
    mandato_encubierto: { w: 'Mandato encubierto', a: 'Mercado', p: 13, d: 'La negociación oculta el verdadero interés de los padres, una inversión para preservar capitales, bajo el argumento de “garantizar el futuro de los hijos”. El control es mayor cuanto más encubierto.' },
    paradoja_temporal: { w: 'Paradoja temporal', a: 'Ferrari', p: 14, d: 'La salida exogámica siempre llega anticipada respecto de los propios recursos: la madurez y la experiencia para decidir bien se obtienen después de haber decidido.' },
    dislocacion: { w: 'Dislocación del tiempo', a: 'Ferrari', p: 14, d: 'La inadecuación entre el tiempo subjetivo y el tiempo del Otro (social, tecnológico, político). Tiene más recursos quien la soporta que quien intenta eliminarla.' },
    urgencia: { w: 'Urgencia de la demanda', a: 'Ferrari', p: 15, d: '“El imperativo de tener la certeza”: llegar a la OV esperando que alguien diga qué hacer. Busca respuestas inmediatas y con garantías, y evita el tiempo de zozobra.' },
    garantias: { w: 'Pedido de garantías y pedido de ayuda', a: 'Ferrari', p: 15, d: 'El pedido de garantías es urgente e imperativo y no tolera la vacilación ni el no saber; el pedido de ayuda busca construir con otros un destino y conocer más el camino.' },
    vulnerabilizada: { w: 'Población vulnerabilizada', a: 'Puzzi', p: 16, d: 'Se habla de población vulnerabilizada y no vulnerable porque la exclusión es producto de decisiones políticas, no un destino.' },
    envejecimiento_activo: { w: 'Envejecimiento activo', a: 'Puzzi', p: 16, d: '“El proceso por el cual se optimizan las oportunidades de bienestar físico, social y mental durante toda la vida”. Es el paradigma nuevo, frente al que ve la vejez como carencia.' },
    subjetivante: { w: 'OV como experiencia subjetivante', a: 'Puzzi', p: 16, d: 'Un “paréntesis de singularización” frente al discurso hegemónico: un espacio para preguntarse, no solo para informarse sobre actividades.' },
    orientabilidad: { w: 'Orientabilidad', a: 'Ciano', p: 16, d: 'El grado de compromiso personal ante la posibilidad de elaborar un proyecto nuevo.' }
  }
});
