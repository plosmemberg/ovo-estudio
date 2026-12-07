/* Zona I · ¿Cómo eligen los orientados?
   Cada tema es un turno corto (3 o 4 secciones del apunte): su boletín y sus encuentros. Material: resumen de OVO,
   págs. 12 a 17. Las segundas mitades empiezan con «Para retomar», lo que hace falta de la primera.
   Marcas del boletín: ==idea fuerza==, **negrita**, [[clave|texto]] abre el glosario. */
CURSO.addZona({
  id: 'z1',
  temas: [
    {
      id: 'z1-familia-1',
      title: 'La familia como sistema',
      idea: 'La familia es un sistema con reglas y mandatos que atraviesan tres generaciones.',
      conceptos: [
        { id: 'c-disfuncion', name: 'Disfunción y paradoja', autor: 'raposo' },
        { id: 'c-mandato', name: 'El mandato histórico', autor: 'raposo' },
        { id: 'c-contradiccion', name: 'De la paradoja a la contradicción', autor: 'raposo' }
      ],
      boletin: [
        {
          title: 'Enfoque sistémico',
          p: 12,
          cards: [
            [
              'Trabaja con la Teoría General de los Sistemas, la Teoría de la Comunicación y la de las Relaciones Interpersonales. Sus premisas:',
              {
                ul: [
                  '==La familia es un [[sistema_abierto|sistema abierto]], con historia y código propios.==',
                  'Las conductas de sus miembros se determinan mutuamente.',
                  'La organización se sostiene en reglas de relación y sistemas de creencias con anclaje histórico.',
                  'La secuencia “enferma” es parte de una cadena de conductas interrelacionadas.'
                ]
              }
            ]
          ]
        },
        {
          title: 'Disfunción y paradoja',
          p: 12,
          cards: [
            [
              'Una familia crece cuando sus miembros pueden diferenciarse. Cuando entra o sale un miembro (nacimientos, muertes, adolescencia, casamientos) debe ==renegociar sus reglas sin perder las que hacen a su identidad==. Si no puede, queda en una [[paradoja|situación paradojal]]: necesita cambiar y, a la vez, mantener su organización. ==El síntoma de un miembro lo denuncia.=='
            ],
            [
              'La adolescencia es especialmente crítica porque ==el hijo funciona en sistemas que los padres no controlan==, y eso pone a prueba las creencias familiares. Ejemplo típico: el hijo que fue mediador del conflicto de sus padres y, al crecer, no puede salir al mundo sin que todos vivan la amenaza de una catástrofe.'
            ]
          ]
        },
        {
          title: 'El mandato histórico',
          p: 12,
          cards: [
            [
              'Se piensa en ==al menos tres generaciones==. Cada miembro trae modelos relacionales de su familia de origen, que reaparecen: son las [[transferencias|transferencias relacionales dominantes]] (con Loketek). Son necesarias porque dan identidad, pero algunas toman fuerza de [[mandato|mandato]]:',
              { quote: 'Un imperativo que no puede ser desobedecido.' },
              'En las familias rígidas, ==desobedecer es quedar excluido==: el que lo hace pasa a ser “el enfermo, el loco, el incompetente”.'
            ],
            [
              { h: 'Casos para aplicar' },
              {
                kase: {
                  name: 'Javier',
                  meta: '18 años',
                  text: 'Sus dos abuelos fundaron “imperios” en rubros distintos y cada rama espera que ocupe su lugar. No puede elegir uno sin traicionar al otro, ni tener éxito en algo distinto.'
                }
              },
              {
                kase: {
                  name: 'Pablo',
                  meta: '15 años',
                  text: 'Se fuga y roba. ==En su rebeldía obedece==: hace las cosas “por su cuenta”, como su padre, y le da a la madre ocasión de sacrificarse, como las mujeres de su familia.'
                }
              }
            ]
          ]
        },
        {
          title: 'De la paradoja a la contradicción',
          p: 13,
          cards: [
            [
              'El conflicto de todo adolescente es ==“poder ser un individuo sin dejar de pertenecer a su familia”==. Someterse al mandato da la ilusión de un tiempo congelado y evita el duelo.'
            ],
            [
              'La tarea terapéutica es ==convertir la paradoja en [[contradiccion|contradicción]]==: poner la orden histórica y la actual al mismo nivel, de modo explícito, para que la familia pueda elegir. ==Los padres también están atrapados==: siguen siendo hijos obedientes de su propio mandato.'
            ]
          ]
        }
      ],
      encuentros: [
        {
          id: 'rm-1.2',
          ty: 'afirmacion',
          c: 'c-disfuncion',
          p: 12,
          s: [
            'Desde el enfoque sistémico,',
            'la familia tiene historia y código propios,',
            'las conductas de sus miembros se determinan mutuamente',
            '*y la secuencia “enferma” es un problema aislado de un solo miembro.'
          ],
          tipo: 'dato',
          fix: 'La secuencia “enferma” es parte de una cadena de conductas interrelacionadas.',
          x: 'Nada es aislado: el síntoma se lee en la cadena de conductas de toda la familia.'
        },
        {
          id: 'rm-2.2',
          ty: 'pregunta',
          c: 'c-disfuncion',
          p: 12,
          q: '¿Qué función cumple el síntoma de un miembro?',
          o: [
            '*Denuncia que la familia no pudo renegociar sus reglas',
            'Muestra que ese miembro es el enfermo de la familia',
            'Prueba que la familia está muy organizada',
            'Indica que el hijo eligió mal la carrera'
          ],
          x: 'El síntoma de un miembro denuncia la situación paradojal de toda la familia.'
        },
        {
          id: 'rm-2.4',
          ty: 'formulario',
          c: 'c-disfuncion',
          p: 12,
          titulo: 'Formulario',
          text: 'Una familia crece cuando sus miembros pueden {0}. Cuando entra o sale un miembro, debe {1} sin perder las que hacen a su identidad. Si no puede, queda en una situación {2}, y {3} lo denuncia.',
          b: [
            ['*diferenciarse', 'obedecer', 'parecerse'],
            ['*renegociar sus reglas', 'cambiar de código', 'abandonar sus creencias'],
            ['*paradojal', 'contradictoria', 'estable'],
            ['*el síntoma de un miembro', 'el mandato', 'la negociación']
          ],
          x: 'Diferenciarse, renegociar las reglas, paradoja y síntoma: la definición de disfunción para tener armada.',
          reserva: true
        },
        {
          id: 'rm-3.5',
          ty: 'afirmacion',
          c: 'c-mandato',
          p: 12,
          s: [
            'Las transferencias relacionales dominantes',
            'son modelos de la familia de origen que reaparecen',
            '*y siempre enferman, porque quitan identidad;',
            'algunas toman fuerza de mandato.'
          ],
          tipo: 'dato',
          fix: 'Son necesarias porque dan identidad; el problema es cuando toman fuerza de mandato.',
          x: 'Dan identidad; algunas se vuelven “un imperativo que no puede ser desobedecido”.'
        },
        {
          id: 'rm-4.1',
          ty: 'pregunta',
          c: 'c-contradiccion',
          p: 13,
          q: '¿Cuál es el conflicto de todo adolescente, según este enfoque?',
          o: [
            '*Poder ser un individuo sin dejar de pertenecer a su familia',
            'Elegir la carrera con más salida laboral',
            'Diferenciarse de sus amigos',
            'Cumplir con lo que espera la escuela'
          ],
          x: 'Individuarse sin dejar de pertenecer: ahí se juega el mandato.'
        },
        {
          id: 'fa-q3',
          ty: 'pregunta',
          c: 'c-disfuncion',
          p: 12,
          q: 'Según el enfoque sistémico, ¿qué denuncia el síntoma de un miembro de la familia?',
          o: [
            '*Que la familia no pudo renegociar sus reglas',
            'Que ese miembro es el enfermo de la familia',
            'Que los padres no cumplieron su función',
            'Que la familia es un sistema cerrado'
          ],
          x: 'Cuando la familia no puede renegociar sus reglas queda en una situación paradojal, y el síntoma lo denuncia.'
        },
        {
          id: 'fa-a8',
          ty: 'afirmacion',
          s: [
            'Según Raposo de Mensch,',
            'el conflicto de todo adolescente es poder ser un individuo',
            'sin dejar de pertenecer a su familia.'
          ],
          c: 'c-contradiccion',
          p: 13,
          x: 'Someterse al mandato da la ilusión de un tiempo congelado y evita el duelo.'
        },
        {
          id: 'fa-a10',
          ty: 'afirmacion',
          s: [
            'Según Raposo de Mensch,',
            'los padres también están atrapados:',
            'siguen siendo hijos obedientes de su propio mandato.'
          ],
          c: 'c-contradiccion',
          p: 13,
          x: 'Por eso la tarea es convertir la paradoja en contradicción, para que la familia pueda elegir.'
        },
        {
          id: 'fa-q-mandato',
          ty: 'pregunta',
          c: 'c-mandato',
          p: 12,
          k: 'mandato',
          q: '¿Cómo se llama el imperativo que no puede ser desobedecido y que se piensa en al menos tres generaciones?',
          o: ['*Mandato', 'Situación paradojal', 'Reproducción social', 'Transferencia'],
          x: 'Raposo de Mensch: el mandato es «un imperativo que no puede ser desobedecido»; en las familias rígidas, desobedecer es quedar excluido.'
        },
        {
          id: 'fa-a1',
          ty: 'afirmacion',
          s: ['Según Raposo de Mensch,', 'la familia es un sistema abierto,', 'con historia y código propios.'],
          c: 'c-disfuncion',
          p: 12,
          x: 'Enfoque sistémico: la familia es un sistema abierto, con historia y código propios, y las conductas de sus miembros se determinan mutuamente.'
        },
        {
          id: 'fa-a3',
          ty: 'afirmacion',
          s: ['Según Raposo de Mensch,', 'el mandato se piensa', '*en una sola generación.'],
          tipo: 'dato',
          c: 'c-mandato',
          p: 12,
          fix: 'Se piensa en al menos tres generaciones.',
          x: 'Cada miembro trae modelos relacionales de su familia de origen, que reaparecen: por eso se piensa en al menos tres generaciones.'
        },
        {
          id: 'fa-f1',
          ty: 'formulario',
          c: 'c-contradiccion',
          p: 13,
          titulo: 'Formulario de intervención',
          text: 'La tarea terapéutica es convertir la {0} en {1}: poner la orden histórica y la actual al mismo nivel para que la familia pueda {2}.',
          b: [
            ['*paradoja', 'contradicción', 'disfunción'],
            ['*contradicción', 'paradoja', 'reproducción'],
            ['*elegir', 'obedecer', 'callar']
          ],
          x: 'Raposo de Mensch: convertir la paradoja en contradicción, de modo explícito, para que la familia pueda elegir.'
        },
        {
          id: 'fa-c3',
          ty: 'caso',
          titulo: 'Pablo',
          text: 'Se fuga y roba. Hace las cosas «por su cuenta», como su padre, y le da a su madre ocasión de sacrificarse, como las mujeres de su familia.',
          puerta: 'c-mandato',
          puertas: ['c-mandato', 'c-contradiccion', 'c-disfuncion'],
          p: 12,
          x: 'En su rebeldía obedece: repite el mandato familiar.'
        },
        {
          id: 'fa-p1',
          ty: 'papeles',
          c: 'c-mandato',
          p: 12,
          a: {
            titulo: 'Ficha de autora',
            campos: [['Autora', 'Raposo de Mensch'], ['Enfoque', 'Sistémico'], ['Concepto', 'Mandato histórico']]
          },
          b: {
            titulo: 'Definición declarada',
            campos: [
              ['Qué es', 'Un imperativo que no puede ser desobedecido'],
              ['Cuántas generaciones', 'Al menos tres'],
              ['Si se desobedece', 'Quien lo hace queda excluido: «el enfermo, el loco, el incompetente»']
            ]
          },
          x: 'Todo coincide: el mandato histórico de Raposo de Mensch.'
        },
        {
          id: 'fa-a7',
          ty: 'afirmacion',
          s: [
            'Según Raposo de Mensch,',
            '*el síntoma de un miembro',
            'demuestra que esa persona es el enfermo de la familia.'
          ],
          tipo: 'dato',
          c: 'c-disfuncion',
          p: 12,
          fix: 'El síntoma de un miembro denuncia que la familia no pudo renegociar sus reglas.',
          x: 'Desde el enfoque sistémico, el síntoma no es de un individuo aislado: denuncia la situación paradojal de la familia.'
        },
        {
          id: 'fa-n1',
          ty: 'pregunta',
          c: 'c-disfuncion',
          p: 12,
          q: '¿Por qué la adolescencia es un momento especialmente crítico para la familia?',
          o: [
            '*Porque el hijo funciona en sistemas que los padres no controlan',
            'Porque el hijo deja de necesitar reglas',
            'Porque los padres pierden su propio mandato',
            'Porque la familia deja de tener historia'
          ],
          x: 'El hijo funciona en sistemas que los padres no controlan, y eso pone a prueba las creencias familiares.'
        },
        {
          id: 'fa-n2',
          ty: 'pregunta',
          c: 'c-mandato',
          p: 12,
          q: 'En las familias rígidas, ¿qué le pasa a quien desobedece el mandato?',
          o: [
            '*Queda excluido: pasa a ser «el enfermo, el loco, el incompetente»',
            'Se vuelve el mediador del conflicto de sus padres',
            'Funda un mandato nuevo para la generación siguiente',
            'Nada: la familia renegocia sus reglas'
          ],
          x: 'En las familias rígidas, desobedecer es quedar excluido.'
        },
        {
          id: 'fa-n3',
          ty: 'afirmacion',
          c: 'c-mandato',
          p: 12,
          s: [
            'Según Raposo de Mensch,',
            'las transferencias relacionales dominantes son necesarias',
            'porque dan identidad,',
            'aunque algunas toman fuerza de mandato.'
          ],
          x: 'Son modelos relacionales de la familia de origen que reaparecen: dan identidad, pero algunas se vuelven mandato.'
        },
        {
          id: 'fa-n4',
          ty: 'afirmacion',
          c: 'c-mandato',
          p: 12,
          tipo: 'concepto',
          s: [
            'Según Raposo de Mensch,',
            '*las transferencias relacionales dominantes',
            'son un imperativo que no puede ser desobedecido.'
          ],
          fix: 'Ese imperativo es el mandato; las transferencias relacionales dominantes son los modelos de la familia de origen que reaparecen.',
          x: 'Las transferencias dan identidad; algunas toman fuerza de mandato.'
        },
        {
          id: 'fa-n5',
          ty: 'afirmacion',
          c: 'c-contradiccion',
          p: 13,
          s: [
            'Según Raposo de Mensch,',
            'someterse al mandato',
            'da la ilusión de un tiempo congelado',
            'y evita el duelo.'
          ],
          x: 'Por eso cuesta tanto salir del mandato: congela el tiempo y evita el duelo.'
        }
      ]
    },
    {
      id: 'z1-familia-2',
      title: 'La familia y la reproducción social',
      idea: 'Para muchas familias la universidad es una vía de reproducción, y el mandato se encubre en la negociación.',
      conceptos: [
        { id: 'c-reproduccion', name: 'Reproducción social', autor: 'mercado' },
        { id: 'c-genero', name: 'Vocación, homología y género', autor: 'mercado' },
        { id: 'c-encubierto', name: 'El mandato encubierto', autor: 'mercado' }
      ],
      boletin: [
        {
          title: 'Para retomar',
          p: 12,
          cards: [
            [
              'Para Raposo de Mensch, la familia es un ==sistema con reglas y mandatos== que se piensan en al menos tres generaciones, y el conflicto de todo adolescente es ==“poder ser un individuo sin dejar de pertenecer a su familia”==. Mercado mira a la misma familia desde otro lado: como la que acumula y transmite **capitales**.'
            ]
          ]
        },
        {
          title: 'La universidad como reproducción social',
          p: 13,
          cards: [
            [
              'Mercado investigó a ingresantes universitarios, desde la indeterminación de la elección de carrera y su relación con el abandono. Su tesis: ==para muchas familias la universidad es una vía de [[reproduccion|reproducción social y cultural]]==.'
            ],
            [
              'Con Bourdieu, ==la familia acumula y transmite capitales entre generaciones== y es el “sujeto” de las estrategias de reproducción. Como los padres sostienen económicamente la carrera, ==su presencia toma la forma socialmente aceptable de la negociación== (Lasch).'
            ]
          ]
        },
        {
          title: 'Tres casos',
          p: 13,
          cards: [
            [
              {
                rows: [
                  {
                    a: 'Melina',
                    b: 'Ciencias Económicas',
                    c: 'Familia “muy organizada” con una mueblería: “cada uno tiene su lugar ahí, en el negocio”. Negociación clara y explícita.',
                    d: 'Muestra una “economía de posibilidades” que resuelve la elección sin conflicto aparente.'
                  },
                  {
                    a: 'Laura',
                    b: 'Medicina',
                    c: '“Si hay algo que yo quiero ser en mi vida es médico”. Quiere abandonar tras desaprobar un parcial; un médico amigo del padre la convence de seguir.',
                    d: 'Muestra “opciones vocacionales virtuales”: poco margen para su propio juego.'
                  },
                  {
                    a: 'Paula',
                    b: 'Traductorado de Francés',
                    c: 'Le apasiona la danza, pero debe estudiar “una carrera, como corresponde”. Pasa a Técnico en Laboratorio y después a Medicina.',
                    d: 'Muestra “una carrera por otra”: no logra correrse del mandato universitario.'
                  }
                ]
              }
            ]
          ]
        },
        {
          title: 'Vocación, homología y género',
          p: 13,
          cards: [
            [
              '[[vocacion_bourdieu|Vocación según Bourdieu]]: ==un largo ajuste entre posiciones y disposiciones== por el que cada campo se asegura agentes con el habitus necesario.',
              { quote: 'Uno se hace a eso por lo que es hecho, elige eso por lo que es elegido.' },
              'La familia es un campo de disputas, poderes e intereses.'
            ],
            [
              '**Homología:** Laura y Paula tienen padres médicos y madres en ramas afines. La Medicina es un campo de prestigio y poder, y ==la familia invierte para garantizar su continuidad==.'
            ],
            [
              '★ **Género:** las dos son hijas mayores con hermanos menores. ==Las mujeres son más receptivas al mandato== y viven más la “culpa de la vocación” y la compulsión a cumplir (Ortega): “quizás cumplir sea el mandato”. La presencia de los padres es más fuerte con las hijas, y ==el control es mayor cuanto más encubierto==.'
            ]
          ]
        },
        {
          title: 'El mandato encubierto',
          p: 13,
          cards: [
            [
              '★ [[mandato_encubierto|Mandato encubierto]]: ==la negociación oculta el verdadero interés de los padres==, una inversión para preservar capitales, bajo el argumento de “garantizar el futuro de los hijos”. Bourdieu nombra estrategias de reproducción (sobre todo educativas) y “afectos obligados y obligaciones afectivas”.'
            ],
            [
              'Los padres no son ni posibilidad plena ni límite absoluto: ==están “divididos”==. ==El amplio margen de indeterminación con que eligen los jóvenes favorece el control.=='
            ]
          ]
        }
      ],
      encuentros: [
        {
          id: 'mer-3.6',
          ty: 'pregunta',
          c: 'c-genero',
          p: 13,
          q: 'En esta lectura, ¿qué es la familia?',
          o: [
            '*Un campo de disputas, poderes e intereses',
            'Un sistema cerrado',
            'Un refugio neutral frente a la elección',
            'Un dato que el orientador puede ignorar'
          ],
          x: 'La familia no es neutral: hay disputas, poderes e intereses.',
          reserva: true
        },
        {
          id: 'mer-3.5',
          ty: 'formulario',
          c: 'c-genero',
          p: 13,
          titulo: 'Formulario',
          text: 'Uno se hace a eso por lo que es {0}, elige eso por lo que es {1}.',
          b: [['*hecho', 'querido', 'pensado'], ['*elegido', 'deseado', 'medido']],
          x: 'La vocación como ajuste: el campo elige a sus agentes tanto como ellos lo eligen.'
        },
        {
          id: 'mer-3.4',
          ty: 'afirmacion',
          c: 'c-genero',
          p: 13,
          s: [
            'Con las hijas, la presencia de los padres es más fuerte,',
            'las mujeres viven más la “culpa de la vocación”',
            '*y el control es menor cuanto más encubierto,',
            'porque “quizás cumplir sea el mandato”.'
          ],
          tipo: 'dato',
          fix: 'Es al revés: el control es mayor cuanto más encubierto.',
          x: 'Cuanto más encubierto, más control.'
        },
        {
          id: 'mer-4.3',
          ty: 'pregunta',
          c: 'c-encubierto',
          p: 13,
          q: '¿Por qué se dice que los padres están “divididos”?',
          o: [
            '*Porque no son ni posibilidad plena ni límite absoluto',
            'Porque cada uno quiere una carrera distinta',
            'Porque están separados',
            'Porque no saben qué quieren para sus hijos'
          ],
          x: 'Ni posibilidad plena ni límite absoluto.'
        },
        {
          id: 'fa-q2',
          ty: 'pregunta',
          c: 'c-encubierto',
          p: 13,
          k: 'mandato_encubierto',
          q: '¿Cómo llama Mercado al mandato que se esconde detrás de la negociación y del argumento de «garantizar el futuro de los hijos»?',
          o: ['*Mandato encubierto', 'Mandato histórico', 'Situación paradojal', 'Reproducción social y cultural'],
          x: 'La negociación oculta el verdadero interés de los padres: una inversión para preservar capitales.'
        },
        {
          id: 'fa-a9',
          ty: 'afirmacion',
          s: ['Para Mercado, con Bourdieu,', 'la vocación es un largo ajuste', 'entre posiciones y disposiciones.'],
          c: 'c-genero',
          p: 13,
          x: '«Uno se hace a eso por lo que es hecho, elige eso por lo que es elegido.»'
        },
        {
          id: 'fa-a2',
          ty: 'afirmacion',
          s: ['*Según Mercado,', 'el mandato es un imperativo', 'que no puede ser desobedecido.'],
          tipo: 'firma',
          c: 'c-mandato',
          p: 12,
          fix: 'Es de Raposo de Mensch: el mandato histórico, pensado en al menos tres generaciones.',
          x: 'Mercado trabaja el mandato encubierto, desde Bourdieu; el mandato como imperativo es de Raposo de Mensch.'
        },
        {
          id: 'fa-a4',
          ty: 'afirmacion',
          s: [
            'Según Mercado,',
            '*en el mandato histórico',
            'la negociación oculta el verdadero interés de los padres:',
            'preservar sus capitales.'
          ],
          tipo: 'concepto',
          nivel: 2,
          c: 'c-encubierto',
          p: 13,
          fix: 'Es el mandato encubierto: la negociación oculta una inversión para preservar capitales.',
          x: 'Mandato encubierto: bajo el argumento de «garantizar el futuro de los hijos», la negociación oculta una inversión para preservar capitales.'
        },
        {
          id: 'fa-a5',
          ty: 'afirmacion',
          s: ['Para Mercado,', 'muchas familias usan la universidad', 'como vía de reproducción social y cultural.'],
          c: 'c-reproduccion',
          p: 13,
          x: 'Con Bourdieu, la familia acumula y transmite capitales entre generaciones, y la universidad es una vía para reproducirlos.'
        },
        {
          id: 'fa-a6',
          ty: 'afirmacion',
          s: ['Según Mercado,', 'el control de los padres es mayor', '*cuanto más explícito es.'],
          tipo: 'dato',
          nivel: 2,
          c: 'c-genero',
          p: 13,
          fix: 'Es al revés: el control es mayor cuanto más encubierto.',
          x: 'La presencia de los padres es más fuerte con las hijas, y el control es mayor cuanto más encubierto.'
        },
        {
          id: 'fa-c1',
          ty: 'caso',
          titulo: 'Javier',
          text: 'Sus dos abuelos fundaron «imperios» en rubros distintos y cada rama de la familia espera que él ocupe su lugar. No puede elegir uno sin traicionar al otro.',
          puerta: 'c-mandato',
          puertas: ['c-mandato', 'c-reproduccion', 'c-contradiccion', 'c-genero'],
          p: 12,
          x: 'Es un mandato histórico: imperativos que vienen de generaciones anteriores y que no se pueden desobedecer sin quedar excluido.'
        },
        {
          id: 'fa-c2',
          ty: 'caso',
          titulo: 'Melina, Ciencias Económicas',
          text: 'Su familia tiene una mueblería «muy organizada»: «cada uno tiene su lugar ahí, en el negocio». La carrera se negocia de forma clara y explícita.',
          puerta: 'c-reproduccion',
          puertas: ['c-reproduccion', 'c-encubierto', 'c-disfuncion'],
          p: 13,
          x: 'Mercado: la universidad como vía de reproducción social; la presencia de los padres toma la forma de la negociación. En Melina, una «economía de posibilidades».'
        },
        {
          id: 'fa-p2',
          ty: 'papeles',
          c: 'c-reproduccion',
          p: 13,
          tipo: 'dato',
          a: {
            titulo: 'Ficha de autora',
            campos: [['Autora', 'Mercado'], ['Investigó a', 'Ingresantes universitarios'], ['Marco', 'Bourdieu']]
          },
          b: {
            titulo: 'Tesis declarada',
            campos: [
              ['Tesis', 'Para muchas familias la universidad es una vía de reproducción social'],
              ['La familia', '*Transmite afectos, pero no capitales']
            ]
          },
          fix: 'Con Bourdieu, la familia acumula y transmite capitales entre generaciones.',
          x: 'La familia es el «sujeto» de las estrategias de reproducción: acumula y transmite capitales.'
        },
        {
          id: 'fa-n6',
          ty: 'pregunta',
          c: 'c-reproduccion',
          p: 13,
          q: 'Según Mercado, ¿por qué la presencia de los padres en la elección toma la forma de una negociación?',
          o: [
            '*Porque sostienen económicamente la carrera',
            'Porque la universidad les pide que intervengan',
            'Porque así lo indica el mandato histórico',
            'Porque los hijos se lo piden'
          ],
          x: 'Como los padres sostienen económicamente la carrera, su presencia toma la forma socialmente aceptable de la negociación (Lasch).'
        },
        {
          id: 'fa-n7',
          ty: 'afirmacion',
          c: 'c-reproduccion',
          p: 13,
          tipo: 'concepto',
          nivel: 2,
          s: [
            'En el caso de Paula,',
            'que pasa del Traductorado a Técnico en Laboratorio y después a Medicina,',
            'Mercado ve',
            '*una «economía de posibilidades» que resuelve la elección sin conflicto.'
          ],
          fix: 'Paula muestra «una carrera por otra»: no logra correrse del mandato universitario. La «economía de posibilidades» es la de Melina.',
          x: 'Tres casos, tres figuras: economía de posibilidades (Melina), opciones vocacionales virtuales (Laura) y una carrera por otra (Paula).'
        },
        {
          id: 'fa-n8',
          ty: 'afirmacion',
          c: 'c-genero',
          p: 13,
          s: [
            'Para Mercado,',
            'en los casos de Laura y Paula la Medicina es un campo de prestigio y poder',
            'y la familia invierte para garantizar su continuidad.'
          ],
          x: 'Es la homología: padres médicos, madres en ramas afines y una familia que invierte en ese campo.'
        }
      ]
    },
    {
      id: 'z1-tiempo-1',
      title: 'El tiempo de quien elige',
      idea: 'Se decide antes de estar listo: toda decisión es prematura.',
      conceptos: [
        { id: 'c-deseo', name: 'El tiempo del deseo', autor: 'ferrari' },
        { id: 'c-paradojat', name: 'Paradoja temporal', autor: 'ferrari' },
        { id: 'c-prematura', name: 'Toda decisión es prematura', autor: 'ferrari' }
      ],
      boletin: [
        {
          title: 'El tiempo del deseo',
          p: 14,
          cards: [
            [
              'En psicoanálisis ==el tiempo es el tiempo del deseo==: el inconsciente ignora las coordenadas de la conciencia y el pasado se resignifica retroactivamente. La OV no puede ignorarlo, pero tampoco aplicarlo sin más.'
            ],
            [
              'Freud pedía a sus pacientes no tomar decisiones importantes durante el análisis; ==la OV, en cambio, trabaja para producir una decisión==, y justo en la adolescencia, el momento menos adecuado. Aun así, ==suspender toda decisión puede ser contraproducente==: a una joven con una neurosis grave, la orientación le permitió organizarse antes de derivarla a tratamiento.'
            ]
          ]
        },
        {
          title: 'Paradojas temporales',
          p: 14,
          cards: [
            [
              '==La salida exogámica siempre llega anticipada respecto de los propios recursos==: la madurez y la experiencia para decidir bien se obtienen después de haber decidido. Esperar a “estar en condiciones” es una [[paradoja_temporal|paradoja]], como un viaje en el tiempo.'
            ],
            [
              'Por eso ==las decisiones de los jóvenes son iniciáticas==, y cada experiencia construye herramientas nuevas:',
              { quote: 'Sólo la propia y personal experiencia hace al hombre sabio. (Freud)' }
            ],
            [
              'Si el orientador indica suspender una decisión, ==debe preguntarse si no está intentando anular esta paradoja==. Eso no habilita el “no sé lo que quiero, pero lo quiero ya”: ==el tiempo de informarse y pensar es necesario==.'
            ]
          ]
        },
        {
          title: 'El tiempo de la decisión',
          p: 14,
          cards: [
            [
              'Ferrari critica la idea aristotélica de la ==deliberación razonada==: si hubiera que esperar las condiciones ideales, el momento “se correría ad infinitum” (Florencia: “tendría que hacer todas las carreras para poder decidirme”). ==Toda decisión es prematura.=='
            ],
            [
              { quote: 'La decisión es el punto que adviene después de que se ha accedido a un punto de indecibilidad.' },
              'No es una conclusión lógica, sino ==“un acto que irrumpe y sorprende”==.'
            ]
          ]
        }
      ],
      encuentros: [
        {
          id: 'fer-1.4',
          ty: 'afirmacion',
          c: 'c-deseo',
          p: 14,
          s: [
            'La OV no puede ignorar el tiempo del deseo,',
            '*así que lo aplica sin más, como en un análisis;',
            'trabaja para producir una decisión',
            'justo en la adolescencia, el momento menos adecuado.'
          ],
          tipo: 'dato',
          fix: 'Tampoco puede aplicarlo sin más: a diferencia del análisis, trabaja para producir una decisión.',
          x: 'Ni ignorarlo ni aplicarlo sin más.'
        },
        {
          id: 'fer-2.4',
          ty: 'pregunta',
          c: 'c-paradojat',
          p: 14,
          q: 'Si toda decisión llega anticipada, ¿vale el “no sé lo que quiero, pero lo quiero ya”?',
          o: [
            '*No: el tiempo de informarse y pensar es necesario',
            'Sí: como toda decisión es prematura, cuanto antes mejor',
            'Sí, si el orientador lo garantiza',
            'No: hay que esperar a estar maduro'
          ],
          x: 'La paradoja no habilita la urgencia: informarse y pensar lleva su tiempo.'
        },
        {
          id: 'fer-2.5',
          ty: 'afirmacion',
          c: 'c-paradojat',
          p: 14,
          s: [
            'La salida exogámica',
            '*llega cuando el joven ya reunió los recursos para decidir bien,',
            'porque la madurez y la experiencia',
            'se obtienen después de haber decidido.'
          ],
          tipo: 'dato',
          fix: 'Siempre llega anticipada respecto de los propios recursos.',
          x: 'Esperar a “estar en condiciones” es como un viaje en el tiempo.'
        },
        {
          id: 'fer-3.4',
          ty: 'formulario',
          c: 'c-prematura',
          p: 14,
          titulo: 'Formulario',
          text: 'Toda decisión es {0}. La decisión es el punto que adviene después de que se ha accedido a un punto de {1}: no es una {2}, sino un acto que {3}.',
          b: [
            ['*prematura', 'razonada', 'tardía'],
            ['*indecibilidad', 'certeza', 'madurez'],
            ['*conclusión lógica', 'apuesta', 'sorpresa'],
            ['*irrumpe y sorprende', 'se calcula', 'se posterga']
          ],
          x: 'Prematura, indecibilidad, acto que irrumpe: la respuesta a “¿por qué toda decisión es prematura?”.'
        },
        {
          id: 'ti-q2',
          ty: 'pregunta',
          c: 'c-paradojat',
          p: 14,
          k: 'paradoja_temporal',
          q: '¿Cómo se llama, en Ferrari, el hecho de que la madurez para decidir bien llegue recién después de haber decidido?',
          o: ['*Paradoja temporal', 'Dislocación del tiempo', 'Urgencia de la demanda', 'Situación paradojal'],
          x: 'La salida exogámica siempre llega anticipada respecto de los propios recursos.'
        },
        {
          id: 'ti-a7',
          ty: 'afirmacion',
          s: [
            'Para Ferrari,',
            'las decisiones de los jóvenes son iniciáticas:',
            'cada experiencia construye herramientas nuevas.'
          ],
          c: 'c-paradojat',
          p: 14,
          x: '«Sólo la propia y personal experiencia hace al hombre sabio» (Freud).'
        },
        {
          id: 'ti-a9',
          ty: 'afirmacion',
          s: [
            'Para Ferrari,',
            'la OV trabaja para producir una decisión,',
            'aunque la adolescencia sea el momento menos adecuado.'
          ],
          reserva: true,
          c: 'c-deseo',
          p: 14,
          x: 'Freud pedía no tomar decisiones importantes durante el análisis; la OV, en cambio, trabaja para producir una decisión.'
        },
        {
          id: 'ti-a1',
          ty: 'afirmacion',
          s: [
            'Según Ferrari,',
            'toda decisión es prematura:',
            'si se esperaran las condiciones ideales, el momento se correría al infinito.'
          ],
          c: 'c-prematura',
          p: 14,
          x: 'Ferrari critica la deliberación razonada: toda decisión es prematura.'
        },
        {
          id: 'ti-a2',
          ty: 'afirmacion',
          s: [
            '*Según Raposo de Mensch,',
            'la salida exogámica siempre llega anticipada',
            'respecto de los propios recursos.'
          ],
          tipo: 'firma',
          c: 'c-paradojat',
          p: 14,
          fix: 'Es de Ferrari: la paradoja temporal.',
          x: 'La madurez para decidir bien se obtiene después de haber decidido: por eso las decisiones de los jóvenes son iniciáticas.'
        },
        {
          id: 'ti-a6',
          ty: 'afirmacion',
          s: ['Según Ferrari,', 'la decisión es', '*la conclusión lógica de una deliberación razonada.'],
          tipo: 'dato',
          nivel: 2,
          c: 'c-prematura',
          p: 14,
          fix: 'No es una conclusión lógica sino «un acto que irrumpe y sorprende».',
          x: 'La decisión adviene después de haber accedido a un punto de indecibilidad.'
        },
        {
          id: 'ti-c1',
          ty: 'caso',
          titulo: 'Florencia',
          text: 'Dice: «Tendría que hacer todas las carreras para poder decidirme». Espera tener todas las condiciones antes de elegir.',
          puerta: 'c-prematura',
          puertas: ['c-prematura', 'c-deseo', 'c-paradojat'],
          p: 14,
          x: 'Toda decisión es prematura: si hubiera que esperar las condiciones ideales, el momento se correría ad infinitum.'
        },
        {
          id: 'ti-p2',
          ty: 'papeles',
          c: 'c-paradojat',
          p: 14,
          a: { titulo: 'Ficha', campos: [['Concepto', 'Paradoja temporal'], ['Autora', 'Ferrari']] },
          b: {
            titulo: 'Definición',
            campos: [
              ['Qué dice', 'La salida exogámica llega antes de tener los recursos para decidir'],
              ['Consecuencia', 'Las decisiones de los jóvenes son iniciáticas']
            ]
          },
          x: 'Coinciden: la paradoja temporal de Ferrari.'
        },
        {
          id: 'ti-n1',
          ty: 'pregunta',
          c: 'c-paradojat',
          p: 14,
          q: '¿Por qué, para Ferrari, las decisiones de los jóvenes son «iniciáticas»?',
          o: [
            '*Porque la madurez para decidir se obtiene después de haber decidido',
            'Porque son las primeras que toman sin sus padres',
            'Porque no tienen consecuencias importantes',
            'Porque se toman siempre al terminar la escuela'
          ],
          x: 'La salida exogámica llega antes que los recursos: cada experiencia construye herramientas nuevas.'
        },
        {
          id: 'ti-n2',
          ty: 'pregunta',
          c: 'c-deseo',
          p: 14,
          q: '¿Qué diferencia marca Ferrari entre el análisis y la OV respecto de las decisiones?',
          o: [
            '*Freud pedía no decidir durante el análisis; la OV trabaja para producir una decisión',
            'Las dos piden suspender las decisiones hasta terminar',
            'El análisis produce decisiones; la OV las suspende',
            'Ninguna: las dos trabajan con el tiempo de la conciencia'
          ],
          x: 'La OV trabaja para producir una decisión, y justo en la adolescencia, el momento menos adecuado.'
        },
        {
          id: 'ti-n3',
          ty: 'afirmacion',
          c: 'c-deseo',
          p: 14,
          s: [
            'Según Ferrari,',
            'suspender toda decisión puede ser contraproducente:',
            'a una joven con una neurosis grave, la orientación le permitió organizarse antes de derivarla a tratamiento.'
          ],
          x: 'La OV no aplica sin más el tiempo del deseo: trabaja para producir una decisión.'
        }
      ]
    },
    {
      id: 'z1-tiempo-2',
      title: 'El tiempo de quien consulta',
      idea: 'La consulta llega con urgencia, coartadas y pedidos de garantía.',
      conceptos: [
        { id: 'c-dislocacion', name: 'Dislocación del tiempo', autor: 'ferrari' },
        { id: 'c-urgencia', name: 'Urgencia de la demanda', autor: 'ferrari' },
        { id: 'c-garantias', name: 'Garantías o ayuda', autor: 'ferrari' }
      ],
      boletin: [
        {
          title: 'Para retomar',
          p: 14,
          cards: [
            [
              'Para Ferrari, ==toda decisión es prematura==: la salida exogámica llega antes que los recursos para decidir (la paradoja temporal), y la decisión no es una conclusión lógica, sino ==“un acto que irrumpe y sorprende”==. Ahora, el tiempo de quien llega a consultar.'
            ]
          ]
        },
        {
          title: 'Dislocación del tiempo y tiempo del que consulta',
          p: 14,
          cards: [
            [
              'Siempre hay una ==[[dislocacion|inadecuación entre el tiempo subjetivo y el tiempo del Otro]]== (social, tecnológico, político). Prometer que una carrera “está de acuerdo con los tiempos que corren” es un engaño que produce más sufrimiento; ==tiene más recursos quien soporta esa inadecuación que quien intenta eliminarla==.'
            ],
            [
              'También hay que considerar el momento vital y las experiencias previas del consultante: ==no hay “tabla rasa”==. ==La OV tiene un límite de tiempo y debe llegar a una conclusión==, aunque sea no decidir todavía; dejar al sujeto librado a “su” tiempo es engañarse.'
            ]
          ]
        },
        {
          title: 'Urgencia de la demanda',
          p: 15,
          cards: [
            [
              'Muchos llegan a la OV como al lugar donde alguien les va a decir qué hacer: [[urgencia|“el imperativo de tener la certeza”]], un espacio de “respuestas prontas”. Esto ==afecta también al orientador==, que puede creer que tiene que dar respuestas.'
            ],
            [
              'Ese “qué hacer” ==no es la pregunta de la desorientación==, que abre a explorar gustos e información, sino ==una pregunta imperiosa que busca respuestas inmediatas y con garantías==. La urgencia evita el tiempo de zozobra:',
              { quote: 'Hay un tiempo necesario para estar perdido.' },
              'Es el tiempo entre que los padres dejan de ser guía y uno encuentra su rumbo.'
            ]
          ]
        },
        {
          title: 'Coartadas y transferencia',
          p: 15,
          cards: [
            [
              {
                kase: {
                  name: 'Federico',
                  meta: 'Espera encontrar “lo que le gusta” para empezar a vivir',
                  text: '==El “todavía” sostiene la ilusión del hallazgo del objeto== y evita confrontarse con la falta.'
                }
              }
            ],
            [
              'Al orientador ==se le supone un saber sobre el futuro==: en el punto de indecibilidad el joven lo mira esperando una palabra, y ==si el orientador se abstiene, cae como garante y el joven queda frente a su acto==. Ferrari piensa este momento con los tiempos lógicos de Lacan.'
            ]
          ]
        },
        {
          title: 'Pedido de garantías y pedido de ayuda',
          p: 15,
          cards: [
            [
              {
                kase: {
                  name: 'Matías',
                  meta: 'Necesita saber cuál es “la mejor universidad”',
                  text: 'Al recorrer los límites de su pregunta, descubre que ya eligió desde sus exigencias y prejuicios.'
                }
              },
              'El orientador ==no puede garantizar la mejor carrera ni el mejor destino==, y eso hace evidente lo absurdo del pedido; muchos pueden entonces cambiar de posición.'
            ],
            [
              {
                ul: [
                  '**[[garantias|Pedido de garantías]]:** urgente e imperativo; no tolera la vacilación ni el no saber.',
                  '**Pedido de ayuda:** busca construir con otros un destino y conocer más el camino.'
                ]
              }
            ],
            [
              'Que hoy más padres acompañen a sus hijos ==no es lo mismo que pedir garantías==: responde a un mundo con más certezas de pesar (desocupación, exclusión). Ferrari también advierte sobre los ideales de independencia que, en su faz superyoica, inmovilizan y generan sentimiento de fracaso. ==El orientador no es alguien que solo pregunta==: es una escucha activa, curiosa e informada sobre el mundo de las ocupaciones.'
            ]
          ]
        }
      ],
      encuentros: [
        {
          id: 'fer-4.4',
          ty: 'pregunta',
          c: 'c-dislocacion',
          p: 14,
          q: '¿Quién tiene más recursos frente a la dislocación del tiempo?',
          o: [
            '*Quien soporta la inadecuación',
            'Quien logra eliminarla',
            'Quien elige la carrera de moda',
            'Quien espera a que los tiempos coincidan'
          ],
          x: 'Soportar la inadecuación, no eliminarla.'
        },
        {
          id: 'fer-6.5',
          ty: 'afirmacion',
          c: 'c-urgencia',
          p: 15,
          s: [
            '“Hay un tiempo necesario para estar perdido”:',
            'va de que los padres dejan de ser guía',
            'a que uno encuentra su rumbo,',
            '*y la OV tiene que acortarlo con respuestas prontas.'
          ],
          tipo: 'dato',
          fix: 'Es al revés: la urgencia es la que evita ese tiempo de zozobra, y la OV le da lugar.',
          x: 'Ese tiempo de zozobra es necesario.'
        },
        {
          id: 'fer-5.3',
          ty: 'pregunta',
          c: 'c-garantias',
          p: 15,
          q: '¿Qué saber se le supone al orientador?',
          o: ['*Un saber sobre el futuro', 'Un saber sobre las aptitudes', 'Un saber sobre la familia', 'Ninguno'],
          x: 'Se le supone saber qué va a pasar: por eso puede ocupar el lugar de garante.',
          reserva: true
        },
        {
          id: 'fer-7.6',
          ty: 'pregunta',
          c: 'c-garantias',
          p: 15,
          q: '¿Qué pasa con los ideales de independencia en su faz superyoica?',
          o: [
            '*Inmovilizan y generan sentimiento de fracaso',
            'Ayudan a decidir más rápido',
            'Reemplazan al mandato familiar',
            'Garantizan una buena elección'
          ],
          x: 'Exigirse independencia total también puede paralizar.'
        },
        {
          id: 'ti-a8',
          ty: 'afirmacion',
          s: [
            'Según Ferrari,',
            'si el orientador se abstiene de dar una palabra,',
            'cae como garante y el joven queda frente a su acto.'
          ],
          c: 'c-garantias',
          p: 15,
          x: 'Al orientador se le supone un saber sobre el futuro.'
        },
        {
          id: 'ti-q-disloc',
          ty: 'pregunta',
          c: 'c-dislocacion',
          p: 14,
          k: 'dislocacion',
          q: '¿Cómo llama Ferrari a la inadecuación entre el tiempo subjetivo y el tiempo del Otro?',
          o: ['*Dislocación del tiempo', 'Paradoja temporal', 'Urgencia de la demanda', 'Mandato histórico'],
          x: 'Siempre hay una inadecuación entre el tiempo subjetivo y el tiempo del Otro; tiene más recursos quien la soporta que quien intenta eliminarla.'
        },
        {
          id: 'ti-a3',
          ty: 'afirmacion',
          s: [
            'Para Ferrari,',
            'tiene más recursos quien',
            '*intenta eliminar la inadecuación entre su tiempo y el tiempo social.'
          ],
          tipo: 'dato',
          c: 'c-dislocacion',
          p: 14,
          fix: 'Tiene más recursos quien soporta esa inadecuación que quien intenta eliminarla.',
          x: 'Prometer que una carrera «está de acuerdo con los tiempos que corren» es un engaño que produce más sufrimiento.'
        },
        {
          id: 'ti-a4',
          ty: 'afirmacion',
          s: [
            'Según Ferrari,',
            '*el pedido de ayuda',
            'es urgente e imperativo',
            'y no tolera la vacilación ni el no saber.'
          ],
          tipo: 'concepto',
          nivel: 2,
          c: 'c-garantias',
          p: 15,
          fix: 'Eso es el pedido de garantías; el pedido de ayuda busca construir con otros un destino.',
          x: 'Pedido de garantías: urgente e imperativo. Pedido de ayuda: construir con otros un destino y conocer más el camino.'
        },
        {
          id: 'ti-a5',
          ty: 'afirmacion',
          s: [
            'Para Ferrari,',
            'la OV tiene un límite de tiempo',
            'y debe llegar a una conclusión, aunque sea no decidir todavía.'
          ],
          c: 'c-dislocacion',
          p: 14,
          x: 'Dejar al sujeto librado a «su» tiempo es engañarse.'
        },
        {
          id: 'ti-f1',
          ty: 'formulario',
          c: 'c-dislocacion',
          p: 14,
          titulo: 'Declaración de tiempos',
          text: 'Siempre hay una {0} entre el tiempo subjetivo y el tiempo del Otro, y tiene más recursos quien la {1}.',
          b: [['*inadecuación', 'coincidencia', 'armonía'], ['*soporta', 'elimina', 'ignora']],
          x: 'Ferrari: tiene más recursos quien soporta la inadecuación que quien intenta eliminarla.'
        },
        {
          id: 'ti-f2',
          ty: 'formulario',
          c: 'c-urgencia',
          p: 15,
          titulo: 'Formulario de urgencias',
          text: 'La urgencia de la demanda evita el tiempo de {0}: «Hay un tiempo necesario para estar {1}».',
          b: [['*zozobra', 'estudio', 'decisión'], ['*perdido', 'seguro', 'solo']],
          x: 'Es el tiempo entre que los padres dejan de ser guía y uno encuentra su rumbo.'
        },
        {
          id: 'ti-c2',
          ty: 'caso',
          titulo: 'Federico',
          text: 'Hace años que dice que «todavía» no encontró la carrera que le apasiona. Mientras tanto, no elige ninguna.',
          puerta: 'c-garantias',
          puertas: ['c-garantias', 'c-paradojat', 'c-prematura'],
          p: 15,
          x: 'El «todavía» sostiene la ilusión del hallazgo del objeto y evita confrontarse con la falta.'
        },
        {
          id: 'ti-c3',
          ty: 'caso',
          reserva: true,
          titulo: 'Un consultante apurado',
          text: 'Llega a la primera entrevista pidiendo que le digan ya qué estudiar, con la seguridad de no equivocarse. No quiere «perder tiempo» explorando.',
          puerta: 'c-urgencia',
          puertas: ['c-urgencia', 'c-deseo', 'c-paradojat'],
          p: 15,
          x: 'Urgencia de la demanda: una pregunta imperiosa que busca respuestas inmediatas y con garantías.'
        },
        {
          id: 'ti-p1',
          ty: 'papeles',
          c: 'c-garantias',
          p: 15,
          tipo: 'concepto',
          a: { titulo: 'Ficha del pedido', campos: [['Tipo de pedido', 'Pedido de garantías'], ['Autora', 'Ferrari']] },
          b: {
            titulo: 'Rasgos declarados',
            campos: [['Ritmo', 'Urgente e imperativo'], ['Ante el no saber', '*Lo tolera y quiere explorar']]
          },
          fix: 'El pedido de garantías no tolera la vacilación ni el no saber; el que busca explorar es el pedido de ayuda.',
          x: 'Pedido de garantías y pedido de ayuda son las dos caras que distingue Ferrari.'
        }
      ]
    },
    {
      id: 'z1-edad-1',
      title: 'La vejez y la jubilación',
      idea: 'Jubilarse también es elegir: dos paradigmas de la vejez y la OV como experiencia subjetivante.',
      conceptos: [
        { id: 'c-envejecimiento', name: 'Cómo entender el envejecimiento', autor: 'puzzi' },
        { id: 'c-paradigmas', name: 'Dos paradigmas de la vejez', autor: 'puzzi' },
        { id: 'c-jubilacion', name: 'Jubilación, género y decisión', autor: 'puzzi' },
        { id: 'c-subjetivante', name: 'La OV como experiencia subjetivante', autor: 'puzzi' }
      ],
      boletin: [
        {
          title: 'Cómo entender el envejecimiento',
          p: 15,
          cards: [
            [
              '==La orientación acompaña toda la vida==, y la jubilación es un momento de elección que exige reorganizar el proyecto de vida.'
            ],
            [
              {
                ul: [
                  '**Poblacional:** una población está envejecida cuando las personas de 65 años o más superan el 7 %; Argentina es uno de los países más envejecidos de la región.',
                  '**Subjetivo:** cada sujeto significa las marcas de su experiencia según su momento histórico.',
                  '**Social:** ==la vejez se construye socialmente==; la edad cronológica es “un dato biológico socialmente manipulado y manipulable” (Juri).'
                ]
              }
            ]
          ]
        },
        {
          title: 'Dos paradigmas de la vejez',
          p: 16,
          cards: [
            [
              'El ==paradigma tradicional ve la vejez como carencia==: falta de autonomía, ausencia de roles sociales, una población tratada como objeto de asistencia y segregación generacional. Ana María Fernández propone hablar de ==población [[vulnerabilizada|vulnerabilizada]] y no vulnerable==: la exclusión es producto de decisiones políticas, no un destino.'
            ],
            [
              'El paradigma nuevo es el [[envejecimiento_activo|envejecimiento activo]] de la OMS:',
              {
                quote: 'El proceso por el cual se optimizan las oportunidades de bienestar físico, social y mental durante toda la vida.'
              }
            ]
          ]
        },
        {
          title: 'Jubilación, género y decisión',
          p: 16,
          cards: [
            [
              'La cátedra destaca tres variables:',
              {
                ul: [
                  '**La educación superior:** quienes la tienen se adaptan mejor y elaboran más proyectos.',
                  '**El género:** “jubilarse parece ser más difícil para los hombres que para las mujeres”.',
                  '**Jubilarse por decisión propia o por imposición.**'
                ]
              }
            ],
            [
              'En el taller de Puzzi aparecen la jubilación “por decreto”, el miedo a “no hacer nada”, ==el pasaje de hacer las cosas por obligación a hacerlas por placer== (Iacub), la despedida del trabajo como duelo y el “permiso para” disponer del propio tiempo frente al pedido de cuidar a los nietos. ==Las mujeres que solo trabajaron en el hogar enfrentan más obstáculos==, por prejuicios de edad y de género (Ciano y Gavilán).'
            ]
          ]
        },
        {
          title: 'La OV como experiencia subjetivante',
          p: 16,
          cards: [
            [
              'Puzzi revisa el marco legal y las políticas, y concluye que ==no hay dispositivos de orientación==: se informa sobre actividades, pero no hay un espacio para preguntarse. Propone la OV como [[subjetivante|experiencia subjetivante]] (Rascovan), ==un “paréntesis de singularización”== frente al discurso hegemónico.'
            ],
            [
              'El proyecto (“arrojar hacia adelante”) cambia de sentido: tiempos más acotados, proyectos a corto plazo y prioridad del presente, pero ==sigue siendo un proceso abierto de construcción, deconstrucción y reconstrucción==. Advierte que ==el “si quiero, puedo” es una trampa==: carga toda la responsabilidad en la persona mayor e invisibiliza las políticas públicas.'
            ]
          ]
        }
      ],
      encuentros: [
        {
          id: 'puz-1.3',
          ty: 'pregunta',
          c: 'c-envejecimiento',
          p: 15,
          q: '¿Qué quiere decir que la edad cronológica es “un dato biológico socialmente manipulado y manipulable”?',
          o: [
            '*Que la vejez se construye socialmente',
            'Que la edad no existe',
            'Que conviene ocultar la edad',
            'Que los adultos mayores son fáciles de manipular'
          ],
          x: 'La edad es un dato biológico, pero lo que significa “ser viejo” lo construye la sociedad.'
        },
        {
          id: 'puz-2.3',
          ty: 'formulario',
          c: 'c-paradigmas',
          p: 16,
          titulo: 'Formulario',
          text: 'Es el proceso por el cual se {0} las oportunidades de bienestar {1} durante {2}.',
          b: [
            ['*optimizan', 'reducen', 'miden'],
            ['*físico, social y mental', 'económico', 'laboral'],
            ['*toda la vida', 'la vejez', 'la jubilación']
          ],
          x: 'Envejecimiento activo: optimizar oportunidades de bienestar físico, social y mental durante toda la vida.'
        },
        {
          id: 'puz-2.4',
          ty: 'afirmacion',
          c: 'c-paradigmas',
          p: 16,
          s: [
            'El paradigma tradicional',
            've la vejez como carencia',
            'y trata a la población como objeto de asistencia,',
            '*porque la exclusión es un destino natural de la edad.'
          ],
          tipo: 'dato',
          fix: 'La exclusión es producto de decisiones políticas: por eso se habla de población vulnerabilizada.',
          x: 'La exclusión no es un destino.'
        },
        {
          id: 'puz-3.2',
          ty: 'pregunta',
          c: 'c-jubilacion',
          p: 16,
          q: '¿Para quién parece más difícil jubilarse?',
          o: ['*Para los hombres', 'Para las mujeres', 'Para quienes tienen educación superior', 'Es igual para todos'],
          x: '“Jubilarse parece ser más difícil para los hombres que para las mujeres.”'
        },
        {
          id: 'ed-q2',
          ty: 'pregunta',
          c: 'c-paradigmas',
          p: 16,
          k: 'vulnerabilizada',
          q: '¿Cómo propone Ana María Fernández nombrar a esta población, para mostrar que la exclusión es producto de decisiones políticas?',
          o: ['*Población vulnerabilizada', 'Población vulnerable', 'Población envejecida', 'Población pasiva'],
          x: 'Vulnerabilizada y no vulnerable: la exclusión no es un destino.'
        },
        {
          id: 'ed-a7',
          ty: 'afirmacion',
          s: [
            'Según Puzzi,',
            'la vejez se construye socialmente:',
            'la edad cronológica es un dato biológico socialmente manipulable.'
          ],
          c: 'c-envejecimiento',
          p: 15,
          x: 'Tres dimensiones del envejecimiento: poblacional, subjetiva y social.'
        },
        {
          id: 'ed-a8',
          ty: 'afirmacion',
          s: ['Para la cátedra,', 'jubilarse parece ser más difícil', 'para los hombres que para las mujeres.'],
          c: 'c-jubilacion',
          p: 16,
          x: 'Tres variables: la educación superior, el género y jubilarse por decisión propia o por imposición.'
        },
        {
          id: 'ed-a1',
          ty: 'afirmacion',
          s: ['Según Puzzi,', 'la orientación acompaña toda la vida,', 'y la jubilación es un momento de elección.'],
          c: 'c-envejecimiento',
          p: 15,
          x: 'La jubilación exige reorganizar el proyecto de vida.'
        },
        {
          id: 'ed-a3',
          ty: 'afirmacion',
          s: ['Ana María Fernández propone hablar de', '*población vulnerable', 'y no de población vulnerabilizada.'],
          tipo: 'dato',
          c: 'c-paradigmas',
          p: 16,
          fix: 'Es al revés: población vulnerabilizada y no vulnerable; la exclusión es producto de decisiones políticas.',
          x: 'La exclusión no es un destino: es producto de decisiones políticas.'
        },
        {
          id: 'ed-a5',
          ty: 'afirmacion',
          s: [
            'Para Puzzi,',
            '*el envejecimiento activo',
            've la vejez como carencia: falta de autonomía y ausencia de roles sociales.'
          ],
          tipo: 'concepto',
          nivel: 2,
          c: 'c-paradigmas',
          p: 16,
          fix: 'Eso es el paradigma tradicional; el envejecimiento activo (OMS) optimiza las oportunidades de bienestar durante toda la vida.',
          x: 'Dos paradigmas: la vejez como carencia y el envejecimiento activo.'
        },
        {
          id: 'ed-f2',
          ty: 'formulario',
          c: 'c-paradigmas',
          p: 16,
          titulo: 'Dos paradigmas',
          text: 'El paradigma tradicional ve la vejez como {0}; el nuevo es el {1} de la OMS.',
          b: [['*carencia', 'oportunidad', 'proyecto'], ['*envejecimiento activo', 'tiempo libre', 'retiro voluntario']],
          k: [null, 'envejecimiento_activo'],
          x: 'Envejecimiento activo: optimizar las oportunidades de bienestar físico, social y mental durante toda la vida.'
        },
        {
          id: 'ed-c1',
          ty: 'caso',
          titulo: 'Norma, 66 años',
          text: 'Se jubiló «por decreto». Tiene miedo de «no hacer nada» y su familia ya le pidió que cuide a los nietos todos los días.',
          puerta: 'c-jubilacion',
          puertas: ['c-jubilacion', 'c-paradigmas', 'c-envejecimiento', 'c-subjetivante'],
          p: 16,
          x: 'Puzzi: la jubilación «por decreto», el miedo a «no hacer nada» y el «permiso para» disponer del propio tiempo frente al pedido de cuidar a los nietos.'
        },
        {
          id: 'ed-c3',
          ty: 'caso',
          reserva: true,
          titulo: 'Una campaña',
          text: 'Un afiche municipal dice: «Para envejecer bien alcanza con querer: si querés, podés».',
          puerta: 'c-subjetivante',
          puertas: ['c-subjetivante', 'c-paradigmas', 'c-envejecimiento'],
          p: 16,
          x: 'Puzzi advierte que el «si quiero, puedo» es una trampa: carga toda la responsabilidad en la persona mayor e invisibiliza las políticas públicas.'
        },
        {
          id: 'ed-n1',
          ty: 'papeles',
          c: 'c-paradigmas',
          p: 16,
          tipo: 'concepto',
          a: { titulo: 'Ficha', campos: [['Paradigma', 'Tradicional'], ['Mira la vejez como', 'Carencia']] },
          b: {
            titulo: 'Rasgos declarados',
            campos: [['Autonomía', 'Falta de autonomía'], ['La población', '*Protagonista del envejecimiento activo']]
          },
          fix: 'En el paradigma tradicional la población es objeto de asistencia; el envejecimiento activo es el paradigma nuevo, el de la OMS.',
          x: 'Dos paradigmas: la vejez como carencia o el envejecimiento activo.'
        }
      ]
    },
    {
      id: 'z1-edad-2',
      title: 'Orientar en la vejez',
      idea: 'El programa de Ciano: un modelo clínico, su encuadre y sus encuentros.',
      conceptos: [
        { id: 'c-orientabilidad', name: 'Orientabilidad y encuadre', autor: 'ciano' },
        { id: 'c-encuentros', name: 'Los encuentros del programa', autor: 'ciano' }
      ],
      boletin: [
        {
          title: 'Para retomar',
          p: 16,
          cards: [
            [
              'Puzzi mostró que ==no hay dispositivos de orientación== para quienes se jubilan y propuso la OV como ==experiencia subjetivante==, junto con el paradigma nuevo: el **envejecimiento activo**. Ciano lleva esa idea a un programa concreto.'
            ]
          ]
        },
        {
          title: 'Modelo y encuadre',
          p: 16,
          cards: [
            [
              'Articula el modelo teórico operativo en orientación de Mirta Gavilán (==la orientación como proceso continuo a lo largo de la vida==) con el envejecimiento activo. Es una ==propuesta de modalidad clínica==: lo central es “quién elige y cómo elige”.'
            ],
            [
              '**El encuadre:**',
              {
                ul: [
                  'Personas de 60 años o más.',
                  'Un grupo de hasta 9.',
                  'Entre 8 y 10 encuentros semanales de hora y media.',
                  'Observador participante y entrevistas individuales si hace falta.'
                ]
              }
            ],
            [
              {
                ul: [
                  '**[[orientabilidad|Orientabilidad]]** (Gavilán y Souto): el grado de compromiso personal ante la posibilidad de elaborar un proyecto nuevo. ==En los adultos mayores el objeto es el proyecto; en los adolescentes, la carrera.==',
                  '**Técnicas adaptadas:** fueron creadas para adolescentes y hay que ajustarlas. Por ejemplo, “Mi valija de viaje” puede pasar a “paseo”, porque “viaje” puede evocar la muerte.'
                ]
              }
            ]
          ]
        },
        {
          title: 'Los encuentros',
          p: 17,
          cards: [
            [
              {
                rows: [
                  {
                    a: 'Preliminares',
                    c: 'Demanda, expectativas, prediagnóstico de orientabilidad',
                    d: 'Entrevista individual'
                  },
                  {
                    a: '1.º',
                    c: 'Conocerse, orientabilidad, encuadre',
                    d: 'Ficha inicial, telaraña, frases “Yo soy”, hoja de expectativas, proyección a 3, 5 o 10 años'
                  },
                  {
                    a: '2.º y 3.º',
                    c: 'Autoconocimiento, identidad y autoestima, apoyo de otros',
                    d: '“Mi envejecer” (Zarebski), “Mi valija de viaje” (Müller), relato sobre el “yo”'
                  },
                  { a: '4.º', c: 'Aprendizajes logrados, deseados y postergados', d: 'Hoja de aprendizajes o autobiografía' }
                ]
              }
            ],
            [
              {
                rows: [
                  {
                    a: '5.º y 6.º',
                    c: 'Intereses, ocio, elecciones condicionadas por el género',
                    d: 'Imágenes ocupacionales (Rascovan), CIP (Fogliatto), TCF-OV'
                  },
                  {
                    a: '7.º y 8.º',
                    c: 'Esbozo del proyecto, de lo ideal a lo posible; revisar información',
                    d: 'Esquema del proyecto, collage; “información orientada” (Gavilán)'
                  },
                  {
                    a: '9.º y 10.º',
                    c: 'Proyecto final, cierre, devolución grupal e individual, evaluación',
                    d: 'Trabajo anticipado del duelo del grupo; ficha de evaluación; mensaje a otro adulto mayor'
                  },
                  { a: 'Seguimiento', c: 'Ver cómo avanzan los proyectos', d: 'No antes de tres meses' }
                ]
              }
            ],
            [
              'La conclusión de Ciano: ==lo fundamental es que el sujeto pueda decidir dónde incluirse e interrogarse sobre sus intereses, motivaciones y deseos==, “y no solo ocupar un tiempo libre”.'
            ]
          ]
        }
      ],
      encuentros: [
        {
          id: 'cia-1.1',
          ty: 'pregunta',
          c: 'c-orientabilidad',
          p: 16,
          q: '¿Qué modalidad sigue el programa?',
          o: [
            '*La clínica: lo central es “quién elige y cómo elige”',
            'La actuarial: medir las aptitudes que quedan',
            'Una informativa: dar datos de actividades',
            'Ninguna en particular'
          ],
          x: 'Modalidad clínica, también con adultos mayores.'
        },
        {
          id: 'cia-2.3',
          ty: 'pregunta',
          c: 'c-encuentros',
          p: 17,
          q: '¿Cuándo se hace el seguimiento?',
          o: ['*No antes de tres meses', 'Al terminar el último encuentro', 'Una semana después', 'No se hace'],
          x: 'Para ver cómo avanzan los proyectos, no antes de tres meses.'
        },
        {
          id: 'ed-a9',
          ty: 'afirmacion',
          s: [
            'Según Ciano,',
            'lo fundamental es que el sujeto pueda decidir dónde incluirse,',
            'y no solo ocupar un tiempo libre.'
          ],
          reserva: true,
          c: 'c-encuentros',
          p: 17,
          x: 'Y que pueda interrogarse sobre sus intereses, motivaciones y deseos.'
        },
        {
          id: 'ed-q-orient',
          ty: 'pregunta',
          c: 'c-orientabilidad',
          p: 16,
          k: 'orientabilidad',
          q: '¿Cómo se llama el grado de compromiso personal ante la posibilidad de elaborar un proyecto nuevo?',
          o: ['*Orientabilidad', 'Envejecimiento activo', 'Experiencia subjetivante', 'Población vulnerabilizada'],
          x: 'Orientabilidad (Gavilán y Souto): en los adultos mayores el objeto es el proyecto; en los adolescentes, la carrera.'
        },
        {
          id: 'ed-a2',
          ty: 'afirmacion',
          s: [
            '*Según Ciano,',
            'no hay dispositivos de orientación para jubilados:',
            'se informa sobre actividades, pero no hay un espacio para preguntarse.'
          ],
          tipo: 'firma',
          c: 'c-subjetivante',
          p: 16,
          fix: 'Es la conclusión de Puzzi al revisar el marco legal y las políticas.',
          x: 'Puzzi propone la OV como experiencia subjetivante, un «paréntesis de singularización».'
        },
        {
          id: 'ed-a4',
          ty: 'afirmacion',
          s: ['En el encuadre de Ciano,', 'los grupos son de hasta 9 personas', '*de 40 años o más.'],
          tipo: 'dato',
          c: 'c-orientabilidad',
          p: 16,
          fix: 'Son personas de 60 años o más.',
          x: 'Encuadre: 60 años o más, hasta 9 personas, entre 8 y 10 encuentros semanales de hora y media.'
        },
        {
          id: 'ed-a6',
          ty: 'afirmacion',
          s: [
            'Según Ciano,',
            'en los adultos mayores el objeto de la orientación es el proyecto;',
            'en los adolescentes, la carrera.'
          ],
          c: 'c-orientabilidad',
          p: 16,
          x: 'Por eso las técnicas creadas para adolescentes hay que adaptarlas.'
        },
        {
          id: 'ed-f1',
          ty: 'formulario',
          c: 'c-encuentros',
          p: 17,
          titulo: 'Planilla de seguimiento',
          text: 'El seguimiento se hace no antes de {0}, para ver cómo avanzan los {1}.',
          b: [['*tres meses', 'una semana', 'un año'], ['*proyectos', 'tratamientos', 'tests']],
          x: 'Ciano: seguimiento no antes de tres meses, para ver cómo avanzan los proyectos.'
        },
        {
          id: 'ed-c2',
          ty: 'caso',
          titulo: 'Un taller para mayores',
          text: 'Una coordinadora quiere usar «Mi valija de viaje» tal como se usa con adolescentes, en un grupo de personas de 70 años.',
          puerta: 'c-orientabilidad',
          puertas: ['c-orientabilidad', 'c-subjetivante', 'c-paradigmas'],
          p: 16,
          x: 'Ciano: las técnicas fueron creadas para adolescentes y hay que adaptarlas; «viaje» puede evocar la muerte, y puede pasar a «paseo».'
        },
        {
          id: 'ed-p1',
          ty: 'papeles',
          c: 'c-orientabilidad',
          p: 16,
          tipo: 'dato',
          a: {
            titulo: 'Encuadre del programa',
            campos: [['Autora', 'Ciano'], ['Destinatarios', 'Personas de 60 años o más'], ['Grupo', 'Hasta 9 personas']]
          },
          b: {
            titulo: 'Planilla de encuentros',
            campos: [['Cantidad', '*Entre 2 y 3 encuentros'], ['Frecuencia', 'Semanales, de hora y media']]
          },
          fix: 'Son entre 8 y 10 encuentros semanales de hora y media.',
          x: 'El encuadre de Ciano: 60 años o más, hasta 9 personas, entre 8 y 10 encuentros.'
        },
        {
          id: 'ed-p2',
          ty: 'papeles',
          c: 'c-orientabilidad',
          p: 16,
          a: { titulo: 'Ficha', campos: [['Concepto', 'Orientabilidad'], ['Autoras', 'Gavilán y Souto']] },
          b: {
            titulo: 'Definición',
            campos: [['Qué es', 'El grado de compromiso personal ante la posibilidad de elaborar un proyecto nuevo']]
          },
          x: 'Coinciden: orientabilidad.'
        },
        {
          id: 'ed-n2',
          ty: 'afirmacion',
          c: 'c-orientabilidad',
          p: 16,
          tipo: 'dato',
          s: ['En el encuadre de Ciano,', 'el programa tiene', '*entre 3 y 4 encuentros mensuales', 'de hora y media.'],
          fix: 'Son entre 8 y 10 encuentros semanales de hora y media.',
          x: 'Encuadre: personas de 60 años o más, grupos de hasta 9 y entre 8 y 10 encuentros semanales de hora y media.'
        },
        {
          id: 'ed-n3',
          ty: 'pregunta',
          c: 'c-orientabilidad',
          p: 16,
          q: 'Con personas mayores, ¿por qué «Mi valija de viaje» puede pasar a llamarse «paseo»?',
          o: [
            '*Porque «viaje» puede evocar la muerte',
            'Porque las personas mayores ya no viajan',
            'Porque «paseo» se explica más rápido',
            'Porque la técnica original es para niños'
          ],
          x: 'Las técnicas fueron creadas para adolescentes y hay que ajustarlas.'
        },
        {
          id: 'ed-n4',
          ty: 'afirmacion',
          c: 'c-orientabilidad',
          p: 16,
          s: ['Según Ciano,', 'la propuesta es de modalidad clínica:', 'lo central es «quién elige y cómo elige».'],
          x: 'Articula el modelo de Gavilán con el envejecimiento activo, desde una modalidad clínica.'
        }
      ]
    }
  ],
  glosario: {
    sistema_abierto: {
      w: 'Enfoque sistémico',
      a: 'Raposo de Mensch',
      p: 12,
      d: 'La familia es un sistema abierto, con historia y código propios; las conductas de sus miembros se determinan mutuamente, y la secuencia “enferma” es parte de una cadena de conductas interrelacionadas.'
    },
    paradoja: {
      w: 'Situación paradojal',
      a: 'Raposo de Mensch',
      p: 12,
      d: 'Cuando entra o sale un miembro y la familia no puede renegociar sus reglas: necesita cambiar y, a la vez, mantener su organización. El síntoma de un miembro lo denuncia.'
    },
    transferencias: {
      w: 'Transferencias relacionales dominantes',
      a: 'Raposo de Mensch',
      p: 12,
      d: 'Modelos relacionales de la familia de origen que reaparecen. Son necesarios porque dan identidad, pero algunos toman fuerza de mandato.'
    },
    mandato: {
      w: 'Mandato',
      a: 'Raposo de Mensch',
      p: 12,
      d: '“Un imperativo que no puede ser desobedecido”. Se piensa en al menos tres generaciones. En las familias rígidas, desobedecer es quedar excluido.'
    },
    contradiccion: {
      w: 'De la paradoja a la contradicción',
      a: 'Raposo de Mensch',
      p: 13,
      d: 'La tarea terapéutica: poner la orden histórica y la actual al mismo nivel, de modo explícito, para que la familia pueda elegir.'
    },
    reproduccion: {
      w: 'Reproducción social y cultural',
      a: 'Mercado',
      p: 13,
      d: 'Para muchas familias la universidad es una vía de reproducción: la familia acumula y transmite capitales entre generaciones.'
    },
    vocacion_bourdieu: {
      w: 'Vocación (lectura sociológica)',
      a: 'Mercado',
      p: 13,
      d: 'Un largo ajuste entre posiciones y disposiciones por el que cada campo se asegura agentes con el habitus necesario: “uno se hace a eso por lo que es hecho, elige eso por lo que es elegido”.'
    },
    mandato_encubierto: {
      w: 'Mandato encubierto',
      a: 'Mercado',
      p: 13,
      d: 'La negociación oculta el verdadero interés de los padres, una inversión para preservar capitales, bajo el argumento de “garantizar el futuro de los hijos”. El control es mayor cuanto más encubierto.'
    },
    paradoja_temporal: {
      w: 'Paradoja temporal',
      a: 'Ferrari',
      p: 14,
      d: 'La salida exogámica siempre llega anticipada respecto de los propios recursos: la madurez y la experiencia para decidir bien se obtienen después de haber decidido.'
    },
    dislocacion: {
      w: 'Dislocación del tiempo',
      a: 'Ferrari',
      p: 14,
      d: 'La inadecuación entre el tiempo subjetivo y el tiempo del Otro (social, tecnológico, político). Tiene más recursos quien la soporta que quien intenta eliminarla.'
    },
    urgencia: {
      w: 'Urgencia de la demanda',
      a: 'Ferrari',
      p: 15,
      d: '“El imperativo de tener la certeza”: llegar a la OV esperando que alguien diga qué hacer. Busca respuestas inmediatas y con garantías, y evita el tiempo de zozobra.'
    },
    garantias: {
      w: 'Pedido de garantías y pedido de ayuda',
      a: 'Ferrari',
      p: 15,
      d: 'El pedido de garantías es urgente e imperativo y no tolera la vacilación ni el no saber; el pedido de ayuda busca construir con otros un destino y conocer más el camino.'
    },
    vulnerabilizada: {
      w: 'Población vulnerabilizada',
      a: 'Puzzi',
      p: 16,
      d: 'Se habla de población vulnerabilizada y no vulnerable porque la exclusión es producto de decisiones políticas, no un destino.'
    },
    envejecimiento_activo: {
      w: 'Envejecimiento activo',
      a: 'Puzzi',
      p: 16,
      d: '“El proceso por el cual se optimizan las oportunidades de bienestar físico, social y mental durante toda la vida”. Es el paradigma nuevo, frente al que ve la vejez como carencia.'
    },
    subjetivante: {
      w: 'OV como experiencia subjetivante',
      a: 'Puzzi',
      p: 16,
      d: 'Un “paréntesis de singularización” frente al discurso hegemónico: un espacio para preguntarse, no solo para informarse sobre actividades.'
    },
    orientabilidad: {
      w: 'Orientabilidad',
      a: 'Ciano',
      p: 16,
      d: 'El grado de compromiso personal ante la posibilidad de elaborar un proyecto nuevo.'
    }
  }
});
