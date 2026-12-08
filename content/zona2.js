/* Zona II · ¿Qué posición jugamos los profesionales en la OVO?
   Cada tema es un turno corto (3 o 4 secciones del apunte): su boletín y sus encuentros. Material: resumen de OVO,
   págs. 18 a 21. Las segundas mitades empiezan con «Para retomar», lo que hace falta de la primera.
   Marcas del boletín: ==idea fuerza==, **negrita**, [[clave|texto]] abre el glosario. */
CURSO.addZona({
  id: 'z2',
  temas: [
    {
      id: 'z2-identidad-1',
      title: 'El orientador y su encuadre',
      idea: 'Las cuatro hipótesis, la disociación instrumental y el encuadre: la posición técnica del orientador.',
      conceptos: [
        { id: 'c-hipotesis', name: 'Las elecciones del orientador', autor: 'bohoslavsky' },
        { id: 'c-disociacion', name: 'Disociación instrumental', autor: 'bohoslavsky' },
        { id: 'c-encuadre', name: 'Encuadre', autor: 'bohoslavsky' }
      ],
      boletin: [
        {
          title: 'Punto de partida',
          p: 18,
          cards: [
            [
              'El texto busca ==explicitar cómo el mundo interno del orientador influye en su tarea==. Bohoslavsky parte de su propia experiencia en el DOV, donde se sintió “jugando en la oscuridad” (Ackerman: aplicar un tratamiento sin un esquema conceptual). Al principio se impuso no atender adolescentes que dudaran entre psicología o teatro, que eran sus propias dudas vocacionales.'
            ]
          ]
        },
        {
          title: 'Las cuatro hipótesis',
          p: 18,
          cards: [
            [
              {
                ol: [
                  'La elección del adolescente ==reactualiza en el orientador sus propias elecciones== y los duelos ligados a ellas. Ser psicólogo implica renunciar a ser otra cosa. Lo que convierte al conflicto en obstáculo o ventaja no es su tipo, “sino ==el grado de claridad con que lo percibe==”.',
                  'El [[encuadre|encuadre]] es depósito del meta-Yo del entrevistado y también del psicólogo: puede alojar sus aspectos más maduros o volverse un “no-Yo” clivado de su personalidad.'
                ]
              }
            ],
            [
              {
                ol: [
                  'La dificultad de asumir el rol profesional se manifiesta en distintas formas de ==[[simbiotica|identificación simbiótica]]== con el adolescente (ver vínculos patológicos).',
                  'El orientador tiene la ==fantasía latente de proseguir, a través de los adolescentes, las carreras que abandonó==. Si la reconoce, es instrumental: puede “con-jugar” los roles que el adolescente deposita en él y devolvérselos. Si no, provoca actuaciones que simbiotizan la relación.'
                ],
                start: 3
              }
            ]
          ]
        },
        {
          title: 'Disociación instrumental',
          p: 18,
          cards: [
            [
              'El actor (Diderot, La paradoja del comediante) puede serlo todo porque no renuncia a identificaciones. ==El psicólogo, en cambio, necesita identificarse con el otro y a la vez tomar distancia.== Con Bleger, la [[disociacion|disociación]] debe ser porosa:',
              { quote: 'El sujeto puede entrar y salir, observar y dejar de observar, conectarse y desconectarse.' }
            ],
            [
              'Se puede fallar de dos maneras:',
              {
                ul: [
                  '**Sin disociación:** el entrevistador queda absorbido por el entrevistado, en un encierro claustrofóbico, y después no puede separarse.',
                  '**Sin identificación:** escucha, anota y queda frío, en una descripción exterior.'
                ]
              },
              'Con Rogers, comprender exige asumir el “cuadro de referencias interno del otro”.'
            ]
          ]
        },
        {
          title: 'El encuadre',
          p: 19,
          cards: [
            [
              {
                ul: [
                  'Es el “límite de la identidad y posibilidad de acción de cada uno”: el único instrumento para operar con el máximo de efectividad y el mínimo de confusión (Marta Berlín). ==Funciona como un salvavidas== que mantiene la cabeza fuera de la confusión.',
                  'Para Bohoslavsky es ==“un conjunto de reglas de juego”==, algo “arbitrario, ficticio, artificial”: una táctica, “el arte de poner orden en las cosas”.'
                ]
              }
            ],
            [
              {
                ul: [
                  'Se mantiene fijo porque ==las reglas manifiestas permiten que aparezcan las reglas latentes del entrevistado==, es decir, su estructura de personalidad.',
                  'Con Bleger, el encuadre es un meta-Yo y ==puede volverse una adicción si no se analiza==. Usar un encuadre no esclarecido es reemplazar la identidad por una [[seudoidentidad_prof|seudoidentidad profesional]] (por ejemplo, hacer entrevistas de 50 minutos sin pensar si sirven en ese campo).'
                ]
              }
            ],
            [
              'La modalidad clínica articula estrategia (clínica cuando sintetiza ver, pensar y actuar, según Ulloa), táctica (el encuadre), técnica (sobre todo la entrevista) e ideología. ==Solo es operativa si la identidad del orientador está establecida.=='
            ]
          ]
        }
      ],
      encuentros: [
        {
          id: 'boh-1.2',
          ty: 'pregunta',
          c: 'c-hipotesis',
          p: 18,
          q: 'Al principio, Bohoslavsky se impuso no atender adolescentes que dudaran entre psicología o teatro. ¿Por qué?',
          o: [
            '*Porque eran sus propias dudas vocacionales',
            'Porque no le interesaban esas carreras',
            'Porque eran casos demasiado fáciles',
            'Porque la institución no lo permitía'
          ],
          x: 'Sus propias elecciones se le jugaban en la tarea.'
        },
        {
          id: 'boh-2.5',
          ty: 'pregunta',
          c: 'c-hipotesis',
          p: 18,
          q: '¿Por qué ser psicólogo implica un duelo?',
          o: [
            '*Porque implica renunciar a ser otra cosa',
            'Porque se pierde contacto con los adolescentes',
            'Porque se cobra poco',
            'No implica ningún duelo'
          ],
          x: 'Toda elección supone una renuncia, también la del orientador.'
        },
        {
          id: 'boh-2.4',
          ty: 'afirmacion',
          c: 'c-hipotesis',
          p: 18,
          s: [
            '=Según Bohoslavsky, el encuadre',
            '*es depósito del meta-Yo solo del entrevistado',
            'y puede volverse un “no-Yo” clivado de la personalidad.'
          ],
          tipo: 'dato',
          fix: 'Es depósito del meta-Yo del entrevistado y también del psicólogo.',
          x: 'El encuadre también aloja al psicólogo.'
        },
        {
          id: 'boh-3.4',
          ty: 'formulario',
          c: 'c-disociacion',
          p: 18,
          titulo: 'Formulario',
          text: 'La disociación debe ser {0}: el sujeto puede {1}, observar y dejar de observar, {2}.',
          b: [
            ['*porosa', 'total', 'rígida'],
            ['*entrar y salir', 'quedarse adentro', 'mantenerse afuera'],
            ['*conectarse y desconectarse', 'anotar y callar', 'aconsejar y dictaminar']
          ],
          x: 'Porosa: entrar y salir, observar y dejar de observar, conectarse y desconectarse.'
        },
        {
          id: 'id-q2',
          ty: 'pregunta',
          c: 'c-disociacion',
          p: 18,
          k: 'disociacion',
          q: '¿Cómo se llama la capacidad del psicólogo de identificarse con el otro y, a la vez, tomar distancia?',
          o: ['*Disociación instrumental', 'Identificación simbiótica', 'Seudoidentidad profesional', 'Reparación'],
          x: 'Con Bleger, la disociación debe ser porosa: entrar y salir, observar y dejar de observar.'
        },
        {
          id: 'id-a7',
          ty: 'afirmacion',
          s: [
            '=La modalidad clínica',
            'articula estrategia, táctica, técnica e ideología',
            'y solo es operativa si la identidad del orientador está establecida,',
            'según Bohoslavsky.'
          ],
          c: 'c-encuadre',
          p: 19,
          x: 'La modalidad clínica articula estrategia, táctica (el encuadre), técnica e ideología.'
        },
        {
          id: 'id-a8',
          ty: 'afirmacion',
          s: [
            '=Según Bohoslavsky, el orientador',
            'tiene la fantasía latente de proseguir, a través de los adolescentes,',
            'las carreras que abandonó.'
          ],
          c: 'c-hipotesis',
          p: 18,
          x: 'Si la reconoce, es instrumental; si no, provoca actuaciones que simbiotizan la relación.'
        },
        {
          id: 'id-r1',
          ty: 'pregunta',
          c: 'c-encuadre',
          p: 19,
          k: 'seudoidentidad_prof',
          q: '¿Cómo se llama reemplazar la identidad por un encuadre no esclarecido, como hacer entrevistas de 50 minutos sin pensar si sirven en ese campo?',
          o: ['*Seudoidentidad profesional', 'Disociación instrumental', 'Identificación simbiótica', 'Meta-Yo'],
          x: 'Con Bleger, el encuadre puede volverse una adicción si no se analiza.'
        },
        {
          id: 'id-r2',
          ty: 'pregunta',
          c: 'c-hipotesis',
          p: 18,
          k: 'meta_yo',
          q: 'Con Bleger, ¿de qué es depósito el encuadre, tanto del entrevistado como del psicólogo?',
          o: ['*Meta-Yo', 'Seudoidentidad profesional', 'Identificación simbiótica', 'Disociación instrumental'],
          x: 'Puede alojar sus aspectos más maduros o volverse un «no-Yo» clivado de su personalidad.'
        },
        {
          id: 'id-r3',
          ty: 'pregunta',
          c: 'c-hipotesis',
          p: 18,
          k: 'simbiotica',
          q: '¿Cómo se llama la forma en que se manifiesta la dificultad de asumir el rol profesional, según la tercera hipótesis?',
          o: ['*Identificación simbiótica', 'Disociación instrumental', 'Meta-Yo', 'Seudoidentidad profesional'],
          x: 'Tiene distintas formas: son los vínculos patológicos.'
        },
        {
          id: 'id-r5',
          ty: 'pregunta',
          c: 'c-encuadre',
          p: 19,
          k: 'modalidad_clinica',
          q: '¿Cómo se llama la modalidad que articula estrategia, táctica, técnica e ideología, y solo es operativa si la identidad del orientador está establecida?',
          o: ['*Modalidad clínica', 'Encuadre', 'Disociación instrumental', 'Seudoidentidad profesional'],
          x: 'La estrategia es clínica cuando sintetiza ver, pensar y actuar (Ulloa); la táctica es el encuadre.'
        },
        {
          id: 'id-v1',
          ty: 'afirmacion',
          c: 'c-disociacion',
          p: 18,
          s: [
            '=Con Bleger, poder entrar y salir, observar y dejar de observar, conectarse y desconectarse',
            'es la disociación instrumental del psicólogo.'
          ],
          x: 'Debe ser porosa: identificarse con el otro y, a la vez, tomar distancia.'
        },
        {
          id: 'id-a9',
          ty: 'afirmacion',
          s: [
            '=Según Bohoslavsky, quien necesita identificarse con el otro y, a la vez, tomar distancia',
            '*es el actor.'
          ],
          reserva: true,
          tipo: 'concepto',
          c: 'c-disociacion',
          p: 18,
          fix: 'Es el psicólogo; el actor puede serlo todo porque no renuncia a identificaciones.',
          x: 'Disociación instrumental: con Bleger, debe ser porosa.'
        },
        {
          id: 'id-q-encuadre',
          ty: 'pregunta',
          c: 'c-encuadre',
          p: 19,
          k: 'encuadre',
          q: '¿Qué es, para Bohoslavsky, «un conjunto de reglas de juego» que funciona como un salvavidas?',
          o: ['*Encuadre', 'Disociación instrumental', 'Reparación', 'Identificación simbiótica'],
          x: 'El encuadre se mantiene fijo para que las reglas manifiestas dejen aparecer las reglas latentes del entrevistado.'
        },
        {
          id: 'id-a1',
          ty: 'afirmacion',
          s: [
            '=Según Bohoslavsky, lo que convierte al conflicto del orientador en obstáculo o en ventaja',
            'no es su tipo',
            'sino el grado de claridad con que lo percibe.'
          ],
          c: 'c-hipotesis',
          p: 18,
          x: 'La elección del adolescente reactualiza en el orientador sus propias elecciones y duelos.'
        },
        {
          id: 'id-a2',
          ty: 'afirmacion',
          s: [
            '=El encuadre,',
            'un conjunto de reglas de juego que se mantiene fijo',
            'para que aparezcan las reglas latentes del entrevistado,',
            '*es una idea de Rocha.'
          ],
          tipo: 'firma',
          c: 'c-encuadre',
          p: 19,
          fix: 'Es de Bohoslavsky.',
          x: 'Para Bohoslavsky, el encuadre es «el arte de poner orden en las cosas».'
        },
        {
          id: 'id-a4',
          ty: 'afirmacion',
          s: [
            '=Según Bohoslavsky, en la disociación instrumental',
            'el psicólogo necesita identificarse con el otro',
            '*sin tomar nunca distancia.'
          ],
          tipo: 'dato',
          c: 'c-disociacion',
          p: 18,
          fix: 'Necesita identificarse y, a la vez, tomar distancia: una disociación porosa (Bleger).',
          x: 'Disociación instrumental: entrar y salir, observar y dejar de observar.'
        },
        {
          id: 'id-f2',
          ty: 'formulario',
          c: 'c-disociacion',
          p: 18,
          titulo: 'Disociación',
          text: 'Con Bleger, la disociación debe ser {0}: el sujeto puede entrar y salir, observar y dejar de observar.',
          b: [['*porosa', 'total', 'rígida']],
          x: 'Sin disociación queda absorbido; sin identificación queda frío.'
        },
        {
          id: 'id-c2',
          ty: 'caso',
          titulo: 'Un entrevistador frío',
          text: 'Durante la entrevista escucha, anota todo y queda «frío»: describe al joven desde afuera, sin asumir su cuadro de referencias.',
          puerta: 'c-disociacion',
          puertas: ['c-disociacion', 'c-encuadre', 'c-hipotesis'],
          p: 18,
          x: 'Falla la disociación instrumental por falta de identificación: comprender exige asumir el cuadro de referencias interno del otro (Rogers).',
          q: '¿Qué le falla?'
        },
        {
          id: 'id-p2',
          ty: 'papeles',
          c: 'c-encuadre',
          p: 19,
          a: {
            titulo: 'Ficha',
            fijo: true,
            campos: [['Concepto', 'Encuadre'], ['Para Bohoslavsky', 'Un conjunto de reglas de juego']]
          },
          b: {
            titulo: 'Función',
            campos: [
              [
                'Por qué se mantiene fijo',
                'Las reglas manifiestas permiten que aparezcan las reglas latentes del entrevistado'
              ],
              ['Riesgo', 'Puede volverse una adicción si no se analiza (Bleger)']
            ]
          },
          x: 'Coinciden: el encuadre según Bohoslavsky.'
        }
      ]
    },
    {
      id: 'z2-identidad-2',
      title: 'Las fantasías del orientador',
      idea: 'Reparación, vínculos patológicos y omnipotencia: lo que el orientador pone en juego.',
      conceptos: [
        { id: 'c-reparacion', name: 'Reparación', autor: 'bohoslavsky' },
        { id: 'c-vinculos', name: 'Vínculos patológicos', autor: 'bohoslavsky' },
        { id: 'c-omnipotencia', name: 'Identidad profesional', autor: 'bohoslavsky' }
      ],
      boletin: [
        {
          title: 'Para retomar',
          p: 18,
          cards: [
            [
              'Para Bohoslavsky, la elección del adolescente ==reactualiza en el orientador sus propias elecciones== y sus duelos, y el orientador tiene la ==fantasía latente de proseguir, a través de los adolescentes, las carreras que abandonó==. Si la reconoce, es instrumental; si no, provoca actuaciones que simbiotizan la relación. Ahora, lo que pasa en ese caso.'
            ]
          ]
        },
        {
          title: 'Reparación',
          p: 19,
          cards: [
            [
              'Con Vera Campo: “la reparación no es privativa de ninguna especialidad”; cada uno repara en su tarea en la medida en que se halla integrado. ==“Toda elección supone una renuncia”==, y eso puede incluir la fantasía de haber dañado los objetos internos ligados a las carreras dejadas: ==el orientador intenta repararlos ayudando al adolescente a elegir==.'
            ],
            [
              {
                ul: [
                  '**[[reparacion|Reparación auténtica]] (depresiva):** supone sublimación y claridad sobre el rol.',
                  '**Seudorreparación** (maníaca, compulsiva o melancólica): por ejemplo, ==la compulsión de curar==, que vuelve terapéutica una situación psicoprofiláctica (“si lo ayudo a elegir, lo curo”).'
                ]
              },
              'Quien elige la OV elige como depositarios a adolescentes que están “entre paréntesis” respecto del rol ocupacional, en plena moratoria (Erikson).'
            ]
          ]
        },
        {
          title: 'Vínculos patológicos',
          p: 19,
          cards: [
            [
              'Son formas de ==[[simbiotica|identificación simbiótica]]== con el adolescente:',
              {
                rows: [
                  { a: 'Complot', c: 'El psicólogo se une al adolescente para criticar a padres, profesores o la facultad' },
                  { a: 'Parasitosis', c: 'Demora innecesariamente el final para que “termine perfectamente bien”' },
                  { a: 'Simbiosis', c: 'Actúa como si se estuviera orientando a sí mismo' },
                  {
                    a: 'Envidia y follow up',
                    c: 'Envidia la amplitud de elección del joven; lo llama para saber cómo le va y no lo deja independizarse'
                  }
                ]
              }
            ],
            [
              {
                rows: [
                  {
                    a: 'Escotomas',
                    c: 'Puntos ciegos de su propia historia (una ex profesora que no concibe que alguien sea feliz en la docencia)'
                  },
                  { a: 'Desvalorizador', c: 'Cree que el adolescente “se mueve en círculos” y no ve sus avances' },
                  {
                    a: 'Idealizador',
                    c: '“Es genial, le va a ir excelente”: deposita en esa carrera proyectos propios abandonados'
                  },
                  {
                    a: 'Paralizador',
                    c: 'Actúa como un padre castrador que “corta las alas” (por ejemplo, pide volver a verlo una vez por mes)'
                  }
                ]
              }
            ]
          ]
        },
        {
          title: 'Otros puntos del texto (menos prioritarios)',
          p: 20,
          cards: [
            [
              {
                ul: [
                  '**La OV como juego:** la entrevista es una investigación conjunta; el adolescente aprende quién quiere ser jugando al “Yo quisiera ser” que le ofrece la actitud permisiva del psicólogo, que no es apoyo (el apoyo da seudoseguridad y lo trata como incapaz).',
                  '**Ataques a la identidad profesional:** la ambigüedad adolescente (el test se vuelve recurso mágico o “distanciador”), el éxito y el fracaso, y la “culpa por cobrar”.'
                ]
              }
            ],
            [
              {
                ul: [
                  'El egreso de la universidad es tan crítico como el ingreso; su duelo puede ser melancólico o maníaco.',
                  '**Identidad y omnipotencia:** una identidad segura combina coherencia interna con ambigüedad externa, es decir, disponibilidad. Se falla por distancia excesiva (“modalidad microscópica”, Liberman) o por proximidad excesiva (“macroscópica”). Si la omnipotencia no se integra, la profesión se vuelve un baluarte (Baranger): el saber deja de funcionar como ECRO (Pichon-Rivière) y se ritualiza.'
                ]
              },
              { quote: 'Ni impotencia ni omnipotencia, sino potencia.' }
            ]
          ]
        }
      ],
      encuentros: [
        {
          id: 'boh-6.4',
          ty: 'pregunta',
          c: 'c-vinculos',
          p: 19,
          q: 'El orientador se suma al adolescente para criticar a sus padres y a la facultad. ¿Qué vínculo es?',
          o: ['*Complot', 'Simbiosis', 'Paralizador', 'Desvalorizador'],
          x: 'Complot: el orientador hace alianza contra los otros.',
          k: 'complot'
        },
        {
          id: 'boh-7.6',
          ty: 'pregunta',
          c: 'c-omnipotencia',
          p: 20,
          q: 'Frente a la ambigüedad adolescente, ¿en qué puede volverse el test?',
          o: ['*En un recurso mágico o “distanciador”', 'En una investigación conjunta', 'En un juego', 'En el encuadre'],
          x: 'Usado para defenderse, el test deja de ser una herramienta.'
        },
        {
          id: 'boh-7.7',
          ty: 'formulario',
          c: 'c-omnipotencia',
          p: 20,
          titulo: 'Formulario',
          text: 'Ni {0} ni {1}, sino {2}.',
          b: [
            ['*impotencia', 'distancia', 'neutralidad'],
            ['*omnipotencia', 'cercanía', 'saber'],
            ['*potencia', 'disponibilidad', 'apoyo']
          ],
          x: '“Ni impotencia ni omnipotencia, sino potencia.”'
        },
        {
          id: 'id-a3',
          ty: 'afirmacion',
          s: [
            '=Según Bohoslavsky, cuando el psicólogo se une al adolescente para criticar a padres, profesores o la facultad,',
            '*el vínculo es una simbiosis.'
          ],
          tipo: 'concepto',
          c: 'c-vinculos',
          p: 19,
          fix: 'Eso es el complot; en la simbiosis actúa como si se estuviera orientando a sí mismo.',
          x: 'Complot, parasitosis, simbiosis, envidia: formas de identificación simbiótica con el adolescente.'
        },
        {
          id: 'id-a5',
          ty: 'afirmacion',
          s: [
            '=Según Bohoslavsky,',
            'toda elección supone una renuncia,',
            'y el orientador intenta reparar ayudando al adolescente a elegir.'
          ],
          c: 'c-reparacion',
          p: 19,
          x: 'Cada uno repara en su tarea en la medida en que se halla integrado.'
        },
        {
          id: 'id-a6',
          ty: 'afirmacion',
          s: [
            '=Según Bohoslavsky, la compulsión de curar',
            'vuelve terapéutica una situación psicoprofiláctica',
            '*y es una forma de reparación auténtica.'
          ],
          tipo: 'concepto',
          nivel: 2,
          c: 'c-reparacion',
          p: 19,
          fix: 'Es una seudorreparación; la reparación auténtica supone sublimación y claridad sobre el rol.',
          x: 'La reparación auténtica supone sublimación y claridad sobre el rol.'
        },
        {
          id: 'id-f1',
          ty: 'formulario',
          c: 'c-reparacion',
          p: 19,
          titulo: 'Formulario de reparación',
          text: 'La reparación {0} supone sublimación y claridad sobre el rol; la {1} puede ser maníaca, compulsiva o melancólica.',
          b: [['*auténtica', 'maníaca', 'compulsiva'], ['*seudorreparación', 'reparación auténtica', 'sublimación']],
          x: 'Reparación auténtica (depresiva) y seudorreparación.',
          k: [null, 'seudorreparacion']
        },
        {
          id: 'id-c1',
          ty: 'caso',
          titulo: 'Una ex profesora',
          text: 'Orienta a un joven que quiere ser docente y no logra concebir que alguien sea feliz en la docencia, porque ella no lo fue.',
          puerta: 'c-vinculos',
          puertas: ['c-vinculos', 'c-reparacion', 'c-encuadre', 'c-disociacion'],
          p: 19,
          x: 'Es un escotoma: un punto ciego de la propia historia del orientador, una de las formas de vínculo patológico.',
          q: '¿Qué le pasa en el vínculo con el joven?'
        },
        {
          id: 'id-r8',
          ty: 'pregunta',
          c: 'c-vinculos',
          p: 19,
          k: 'parasitosis',
          q: 'El orientador demora innecesariamente el final para que el joven «termine perfectamente bien». ¿Qué vínculo patológico es?',
          o: ['*Parasitosis', 'Complot', 'Simbiosis', 'Vínculo paralizador'],
          x: 'Es una forma de identificación simbiótica con el adolescente.'
        },
        {
          id: 'id-r9',
          ty: 'pregunta',
          c: 'c-vinculos',
          p: 19,
          k: 'simbiosis',
          q: 'El orientador actúa como si se estuviera orientando a sí mismo. ¿Qué vínculo patológico es?',
          o: ['*Simbiosis', 'Complot', 'Parasitosis', 'Escotoma'],
          x: 'Es una forma de identificación simbiótica con el adolescente.'
        },
        {
          id: 'id-r10',
          ty: 'pregunta',
          c: 'c-vinculos',
          p: 19,
          k: 'escotoma',
          q: 'Una ex profesora no concibe que alguien sea feliz en la docencia. ¿Cómo se llama ese punto ciego de la propia historia?',
          o: ['*Escotoma', 'Vínculo desvalorizador', 'Complot', 'Seudorreparación'],
          x: 'Es uno de los vínculos patológicos.'
        },
        {
          id: 'id-r11',
          ty: 'pregunta',
          c: 'c-vinculos',
          p: 19,
          k: 'paralizador',
          q: 'El orientador actúa como un padre castrador que «corta las alas», por ejemplo pidiendo volver a verlo una vez por mes. ¿Qué vínculo es?',
          o: ['*Vínculo paralizador', 'Vínculo idealizador', 'Vínculo desvalorizador', 'Parasitosis'],
          x: 'Es uno de los vínculos patológicos.'
        },
        {
          id: 'id-r12',
          ty: 'pregunta',
          c: 'c-vinculos',
          p: 19,
          k: 'idealizador',
          q: '«Es genial, le va a ir excelente»: el orientador deposita en esa carrera proyectos propios abandonados. ¿Qué vínculo es?',
          o: ['*Vínculo idealizador', 'Vínculo desvalorizador', 'Vínculo paralizador', 'Simbiosis'],
          x: 'Es uno de los vínculos patológicos.'
        },
        {
          id: 'id-r13',
          ty: 'pregunta',
          c: 'c-vinculos',
          p: 19,
          k: 'desvalorizador',
          q: 'El orientador cree que el adolescente «se mueve en círculos» y no ve sus avances. ¿Qué vínculo es?',
          o: ['*Vínculo desvalorizador', 'Vínculo idealizador', 'Parasitosis', 'Escotoma'],
          x: 'Es uno de los vínculos patológicos.'
        },
        {
          id: 'id-r14',
          ty: 'pregunta',
          c: 'c-reparacion',
          p: 19,
          k: 'seudorreparacion',
          q: '¿Cómo se llama la reparación maníaca, compulsiva o melancólica, como la compulsión de curar?',
          o: ['*Seudorreparación', 'Reparación', 'Simbiosis', 'Vínculo idealizador'],
          x: 'La reparación auténtica (depresiva) supone sublimación y claridad sobre el rol.'
        },
        {
          id: 'id-r15',
          ty: 'pregunta',
          c: 'c-reparacion',
          p: 19,
          k: 'moratoria',
          q: 'Quien elige la OV elige como depositarios a adolescentes «entre paréntesis» respecto del rol ocupacional. ¿En qué momento están, según Erikson?',
          o: ['*Moratoria', 'Seudorreparación', 'Identificación simbiótica', 'Escotoma'],
          x: 'Están en plena moratoria.'
        },
        {
          id: 'id-r16',
          ty: 'pregunta',
          c: 'c-omnipotencia',
          p: 20,
          k: 'baluarte',
          q: 'Si la omnipotencia no se integra, el saber deja de funcionar como ECRO y se ritualiza. ¿En qué se vuelve la profesión, según Baranger?',
          o: ['*Baluarte', 'Moratoria', 'Seudoidentidad profesional', 'Escotoma'],
          x: '«Ni impotencia ni omnipotencia, sino potencia».'
        },
        {
          id: 'id-r17',
          ty: 'pregunta',
          c: 'c-omnipotencia',
          p: 20,
          k: 'c-omnipotencia',
          q: 'Coherencia interna con ambigüedad externa, es decir, disponibilidad: ¿qué caracteriza esto cuando es segura, según Bohoslavsky?',
          o: ['*Identidad profesional', 'Disociación instrumental', 'Seudoidentidad profesional', 'Encuadre'],
          x: 'Se falla por distancia excesiva («modalidad microscópica») o por proximidad excesiva («macroscópica»).'
        },
        {
          id: 'id-v2',
          ty: 'afirmacion',
          c: 'c-vinculos',
          p: 19,
          s: [
            '=Según Bohoslavsky, cuando el orientador demora innecesariamente el final para que el joven «termine perfectamente bien»,',
            'el vínculo es una parasitosis.'
          ],
          x: 'Es una forma de identificación simbiótica con el adolescente.'
        },
        {
          id: 'id-c3',
          ty: 'caso',
          reserva: true,
          titulo: 'El orientador que no suelta',
          text: 'Demora innecesariamente el final de la orientación para que el joven «termine perfectamente bien».',
          puerta: 'c-vinculos',
          puertas: ['c-vinculos', 'c-encuadre', 'c-disociacion'],
          p: 19,
          x: 'Es parasitosis, una forma de identificación simbiótica.',
          q: '¿Qué le pasa en el vínculo con el joven?'
        },
        {
          id: 'id-p1',
          ty: 'papeles',
          c: 'c-vinculos',
          p: 19,
          tipo: 'concepto',
          a: { titulo: 'Vínculo observado', fijo: true, campos: [['Nombre', 'Idealizador'], ['Autor', 'Bohoslavsky']] },
          b: {
            titulo: 'Descripción',
            campos: [['Qué hace', '*Cree que el adolescente «se mueve en círculos» y no ve sus avances']]
          },
          fix: 'Eso es el desvalorizador; el idealizador deposita en esa carrera proyectos propios abandonados.',
          x: 'Idealizador: «Es genial, le va a ir excelente».'
        },
        {
          id: 'id-n1',
          ty: 'afirmacion',
          c: 'c-reparacion',
          p: 19,
          s: [
            '=Según Bohoslavsky, en la compulsión de curar,',
            'el orientador piensa «si lo ayudo a elegir, lo curo»',
            'y vuelve terapéutica una situación psicoprofiláctica.'
          ],
          x: 'Es una forma de seudorreparación, no de reparación auténtica.'
        },
        {
          id: 'id-n2',
          ty: 'afirmacion',
          c: 'c-vinculos',
          p: 19,
          tipo: 'concepto',
          nivel: 2,
          s: [
            '=Según Bohoslavsky, cuando el orientador actúa como un padre castrador que «corta las alas»,',
            '*el vínculo es idealizador.'
          ],
          fix: 'Es el vínculo paralizador; en el idealizador, el orientador deposita en esa carrera proyectos propios abandonados.',
          x: 'Idealizador: «Es genial, le va a ir excelente». Paralizador: el padre castrador que corta las alas.'
        },
        {
          id: 'id-n3',
          ty: 'pregunta',
          c: 'c-reparacion',
          p: 19,
          q: 'Según Bohoslavsky, ¿a quiénes elige como depositarios quien elige la OV?',
          o: [
            '*A adolescentes que están «entre paréntesis» respecto del rol ocupacional',
            'A adultos que ya eligieron su carrera y quieren cambiarla',
            'A padres que quieren decidir la carrera de sus hijos',
            'A otros orientadores, para formarlos en la tarea'
          ],
          x: 'Elige adolescentes en plena moratoria (Erikson).'
        },
        {
          id: 'id-n4',
          ty: 'afirmacion',
          c: 'c-omnipotencia',
          p: 20,
          s: [
            '=Según Bohoslavsky, una identidad profesional segura',
            'combina coherencia interna con ambigüedad externa,',
            'es decir, disponibilidad.'
          ],
          x: 'Se falla por distancia excesiva o por proximidad excesiva: ni impotencia ni omnipotencia, sino potencia.'
        }
      ]
    },
    {
      id: 'z2-etica',
      title: 'Sensibilidad y ética',
      idea: 'Antes que la técnica, el deseo de estar ahí; y una posición que no es neutral.',
      conceptos: [
        { id: 'c-sensibilidad', name: 'Sensibilidad antes que capacitación', autor: 'rocha' },
        { id: 'c-mirar', name: 'Posición de escucha', autor: 'rocha' },
        { id: 'c-tarea', name: 'Tareas del orientador', autor: 'rocha' },
        { id: 'c-compromiso', name: 'Ética de Guichard', autor: 'catedra' },
        { id: 'c-converge', name: 'Posición ética', autor: 'catedra' }
      ],
      boletin: [
        {
          title: 'Sensibilidad antes que capacitación',
          p: 20,
          cards: [
            [
              'Frente a profesionales que dicen “no me siento preparado” o “me dan mucha lástima” para trabajar con jóvenes con discapacidad, Rocha sostiene:',
              {
                quote: 'No es más importante la capacitación teórico-técnica que la necesidad de ser sensibles a la realidad del otro.'
              }
            ],
            [
              '==Primero hace falta el deseo de estar ahí con ese otro==; después, interesarse por saber más. Esperar a “estar preparados” demora la inclusión: se trata de ==[[habilitados|“sentirnos habilitados”]]== desde una posición ética y de respeto. (En una encuesta de APORA, ningún orientador consideró adecuada su formación para trabajar con discapacidad.)'
            ]
          ]
        },
        {
          title: 'El rol como posición de escucha',
          p: 20,
          cards: [
            [
              {
                ul: [
                  '==El buen rol es una buena posición de escucha y de “estar ahí”== en las escenas grupales, para devolverlas en el momento justo.',
                  '**[[aprender_mirar|Aprender a mirar]]** (Skliar): hay miradas científicas que solo analizan, lastimeras que no dejan pensar al sujeto como adulto, altaneras o esquivas. ==Se busca un equilibrio: ni muy arriba ni muy abajo, ni muy cerca ni muy lejos.=='
                ]
              }
            ],
            [
              {
                ul: [
                  '**[[tres_momentos|Tres momentos de la intervención grupal]]** (a partir de Nasio): observar al grupo sin perder las individualidades; sentir y “vibrar” con lo que vive un orientado; devolver al grupo lo que se sintió y entendió.',
                  '**Contratransferencia** (Mannoni): la poca circulación de la palabra, el aburrimiento y las resistencias familiares generan sentimientos que pueden hacer peligrar el proceso.',
                  '**El deseo del orientador como motor:** “somos sensibles a la sensibilidad del otro” (Levin). ==Hay que estar convencido de que estos sujetos pueden subvertir sus posiciones==, sin la ilusión de que todo cambiará.'
                ]
              }
            ]
          ]
        },
        {
          title: 'Lo que el orientador debe poder hacer',
          p: 21,
          cards: [
            [
              {
                ul: [
                  'Ser sensible a la sensibilidad del otro.',
                  '==Entender la discapacidad de forma global (individual, familiar y social).==',
                  'Conocer las leyes que amparan a estas personas.',
                  'Escuchar en el discurso del joven una posible estructuración patógena causada por la discapacidad.',
                  'Orientar con la información adicional que requiera.',
                  'Estar al día con los avances técnicos y científicos, y atravesar los “sin-sentidos” que aparecen en los talleres.'
                ]
              }
            ],
            [
              'En lo colectivo, investigar, incidir en las políticas públicas y participar en la lucha por sus derechos. ==La tarea no se agota cuando el sujeto decide.=='
            ]
          ]
        },
        {
          title: 'Para integrar: la dimensión ética',
          p: 21,
          cards: [
            [
              'La cátedra cierra la unidad con Guichard: el objetivo del orientador ==“ya no puede ser indicar al joven la profesión que podrá ejercer unos años más tarde”==; su tarea exige ==“un compromiso y una actitud a favor de la superación de las injusticias sociales”== y ayudar a ver que las representaciones que los jóvenes tienen de sí mismos muchas veces responden a la ideología dominante.'
            ]
          ]
        },
        {
          title: 'Lo que converge en la posición ética',
          p: 21,
          cards: [
            [
              'Se conecta con ideas de toda la materia:',
              {
                ul: [
                  'La OV no es neutral: apuesta por el sujeto (Cibeira).',
                  'Hay que des-mistificar la “libre elección” (Rascovan).',
                  'No dar garantías (Ferrari).',
                  'La clínica “esclarece, refleja, señala, pero no aconseja”, y el orientador debe conocer su propia ideología (Bohoslavsky).'
                ]
              }
            ]
          ]
        }
      ],
      encuentros: [
        {
          id: 'eti-1.1',
          ty: 'pregunta',
          c: 'c-compromiso',
          p: 21,
          q: '¿Qué ya no puede ser el objetivo del orientador?',
          o: [
            '*Indicar al joven la profesión que podrá ejercer unos años más tarde',
            'Acompañar la elección',
            'Comprometerse con la superación de las injusticias sociales',
            'Ayudar a ver las representaciones que el joven tiene de sí'
          ],
          x: 'Indicar la profesión ya no es la tarea.'
        },
        {
          id: 'eti-1.5',
          ty: 'pregunta',
          c: 'c-converge',
          p: 21,
          q: 'Además de esclarecer sin aconsejar, ¿qué debe conocer el orientador?',
          o: ['*Su propia ideología', 'Todos los tests', 'El sueldo de cada profesión', 'Nada más'],
          x: 'Si no la conoce, la transmite sin saberlo.'
        },
        {
          id: 'et-q2',
          ty: 'pregunta',
          c: 'c-mirar',
          p: 20,
          k: 'aprender_mirar',
          q: '¿Qué propone Skliar frente a las miradas científicas, lastimeras, altaneras o esquivas?',
          o: [
            '*Aprender a mirar',
            'Sentirnos habilitados',
            'Tres momentos de la intervención grupal',
            'Disociación instrumental'
          ],
          x: 'Se busca un equilibrio: ni muy arriba ni muy abajo, ni muy cerca ni muy lejos.'
        },
        {
          id: 'et-q3',
          ty: 'pregunta',
          c: 'c-mirar',
          p: 20,
          k: 'tres_momentos',
          q: 'Observar al grupo, sentir y «vibrar» con un orientado, y devolver lo que se sintió: ¿qué describe Rocha a partir de Nasio?',
          o: [
            '*Tres momentos de la intervención grupal',
            'Aprender a mirar',
            'Contratransferencia',
            'Sentirnos habilitados'
          ],
          x: 'Los tres momentos de la intervención grupal: observar, sentir y devolver.'
        },
        {
          id: 'et-a7',
          ty: 'afirmacion',
          s: [
            '=Según Rocha, con el deseo del orientador como motor,',
            'hay que estar convencido de que estos sujetos pueden subvertir sus posiciones,',
            'sin la ilusión de que todo cambiará.'
          ],
          c: 'c-mirar',
          p: 20,
          x: 'El deseo del orientador como motor: «somos sensibles a la sensibilidad del otro» (Levin).'
        },
        {
          id: 'et-a8',
          ty: 'afirmacion',
          s: ['=Según Cibeira,', 'la OV no es neutral:', 'apuesta por el sujeto.'],
          c: 'c-converge',
          p: 21,
          x: 'Es una de las ideas que convergen en la posición ética.'
        },
        {
          id: 'et-r1',
          ty: 'pregunta',
          c: 'c-mirar',
          p: 20,
          k: 'contratransferencia',
          q: 'La poca circulación de la palabra, el aburrimiento y las resistencias familiares generan en el orientador sentimientos que pueden hacer peligrar el proceso. ¿Cómo se llama esto, con Mannoni?',
          o: [
            '*Contratransferencia',
            'Tres momentos de la intervención grupal',
            'Aprender a mirar',
            'Sentirnos habilitados'
          ],
          x: 'Rocha la cuenta entre lo que pasa en el rol como posición de escucha.'
        },
        {
          id: 'et-r2',
          ty: 'pregunta',
          c: 'c-mirar',
          p: 20,
          k: 'c-mirar',
          q: 'Para Rocha, el buen rol es «estar ahí» en las escenas grupales para devolverlas en el momento justo. ¿Qué posición es?',
          o: ['*Posición de escucha', 'Aprender a mirar', 'Sentirnos habilitados', 'Posición ética'],
          x: 'El buen rol es una buena posición de escucha.'
        },
        {
          id: 'et-r3',
          ty: 'pregunta',
          c: 'c-compromiso',
          p: 21,
          k: 'c-compromiso',
          q: '«Un compromiso y una actitud a favor de la superación de las injusticias sociales»: ¿con qué idea cierra la cátedra la unidad?',
          o: ['*Ética de Guichard', 'Posición ética', 'Tareas del orientador', 'Sentirnos habilitados'],
          x: 'Guichard: el objetivo del orientador ya no puede ser indicar al joven la profesión que podrá ejercer.'
        },
        {
          id: 'et-r4',
          ty: 'pregunta',
          c: 'c-converge',
          p: 21,
          k: 'c-converge',
          q: 'No neutral, sin garantías y sin aconsejar: ¿qué posición reúne las ideas de Cibeira, Rascovan, Ferrari y Bohoslavsky?',
          o: ['*Posición ética', 'Ética de Guichard', 'Posición de escucha', 'Tareas del orientador'],
          x: 'La OV apuesta por el sujeto, des-mistifica la «libre elección», no da garantías y no aconseja.'
        },
        {
          id: 'et-v1',
          ty: 'afirmacion',
          c: 'c-mirar',
          p: 20,
          s: [
            '=Para Rocha, los sentimientos que despiertan la poca circulación de la palabra, el aburrimiento y las resistencias familiares',
            'son la contratransferencia.'
          ],
          x: 'Con Mannoni: pueden hacer peligrar el proceso.'
        },
        {
          id: 'et-a9',
          ty: 'afirmacion',
          s: [
            '=Según Rocha, el buen rol',
            'es una buena posición de escucha',
            'y de «estar ahí» en las escenas grupales.'
          ],
          reserva: true,
          c: 'c-mirar',
          p: 20,
          x: 'Para devolverlas en el momento justo.'
        },
        {
          id: 'et-q-habil',
          ty: 'pregunta',
          c: 'c-sensibilidad',
          p: 20,
          k: 'habilitados',
          q: 'En lugar de esperar a «estar preparados», ¿qué propone Rocha?',
          o: ['*Sentirnos habilitados', 'Aprender a mirar', 'Tres momentos de la intervención grupal', 'Encuadre'],
          x: 'Primero hace falta el deseo de estar ahí con ese otro; esperar a estar preparados demora la inclusión.'
        },
        {
          id: 'et-a1',
          ty: 'afirmacion',
          s: [
            '=Frente a jóvenes con discapacidad,',
            'no es más importante la capacitación teórico-técnica',
            'que la necesidad de ser sensibles a la realidad del otro,',
            'según Rocha.'
          ],
          c: 'c-sensibilidad',
          p: 20,
          x: 'Sensibilidad antes que capacitación.'
        },
        {
          id: 'et-a2',
          ty: 'afirmacion',
          s: [
            '=Según Rocha, para trabajar con jóvenes con discapacidad',
            'primero hace falta el deseo de estar ahí con ese otro',
            '*y antes de empezar hay que esperar a estar preparados.'
          ],
          tipo: 'dato',
          c: 'c-sensibilidad',
          p: 20,
          fix: 'Esperar a «estar preparados» demora la inclusión: se trata de «sentirnos habilitados».',
          x: 'Primero el deseo de estar ahí; después, interesarse por saber más.'
        },
        {
          id: 'et-a3',
          ty: 'afirmacion',
          s: [
            '=Para la cátedra, con Guichard, el objetivo del orientador',
            '*es indicar al joven la profesión que podrá ejercer unos años más tarde',
            'y su tarea exige un compromiso a favor de la superación de las injusticias sociales.'
          ],
          tipo: 'dato',
          c: 'c-compromiso',
          p: 21,
          fix: 'Ese ya no puede ser su objetivo: su tarea exige un compromiso a favor de la superación de las injusticias sociales.',
          x: 'Guichard: un compromiso a favor de la superación de las injusticias sociales.'
        },
        {
          id: 'et-a4',
          ty: 'afirmacion',
          s: [
            '=Para Rocha, observar al grupo, sentir y «vibrar» con un orientado, y devolver al grupo lo que se sintió',
            '*es la contratransferencia.'
          ],
          tipo: 'concepto',
          nivel: 2,
          c: 'c-mirar',
          p: 20,
          fix: 'Son los tres momentos de la intervención grupal (a partir de Nasio); la contratransferencia son los sentimientos que despiertan la poca circulación de la palabra, el aburrimiento o las resistencias (Mannoni).',
          x: 'Tres momentos: observar, sentir y devolver.'
        },
        {
          id: 'et-a5',
          ty: 'afirmacion',
          s: [
            '=Según Rocha, la tarea del orientador',
            'no se agota cuando el sujeto decide:',
            'en lo colectivo, incluye incidir en las políticas públicas.'
          ],
          c: 'c-tarea',
          p: 21,
          x: 'En lo colectivo: investigar, incidir en las políticas públicas y participar en la lucha por los derechos.'
        },
        {
          id: 'et-a6',
          ty: 'afirmacion',
          s: ['=Según Bohoslavsky, la clínica', 'esclarece, refleja y señala', '*y también aconseja.'],
          tipo: 'dato',
          nivel: 2,
          c: 'c-converge',
          p: 21,
          fix: 'La clínica «esclarece, refleja, señala, pero no aconseja».',
          x: 'Lo que converge en la posición ética: no neutral, sin garantías ni consejos.'
        },
        {
          id: 'et-f1',
          ty: 'formulario',
          c: 'c-compromiso',
          p: 21,
          titulo: 'Posición ética',
          text: 'Para Guichard, la tarea del orientador exige un compromiso a favor de la superación de las {0}.',
          b: [['*injusticias sociales', 'dudas vocacionales', 'resistencias familiares']],
          x: 'Y ayudar a ver que las representaciones que los jóvenes tienen de sí mismos muchas veces responden a la ideología dominante.'
        },
        {
          id: 'et-f2',
          ty: 'formulario',
          c: 'c-tarea',
          p: 21,
          titulo: 'Lo que el orientador debe poder hacer',
          text: 'Hay que entender la discapacidad de forma {0}: individual, familiar y {1}.',
          b: [['*global', 'clínica', 'individual'], ['*social', 'escolar', 'médica']],
          x: 'Rocha: entender la discapacidad de forma global.'
        },
        {
          id: 'et-c1',
          ty: 'caso',
          titulo: 'Una orientadora nueva',
          text: 'Le ofrecen coordinar un taller para jóvenes con discapacidad y responde: «No me siento preparada todavía».',
          puerta: 'c-sensibilidad',
          puertas: ['c-sensibilidad', 'c-tarea', 'c-compromiso'],
          p: 20,
          x: 'Rocha: primero hace falta el deseo de estar ahí con ese otro; se trata de «sentirnos habilitados», no de esperar a estar preparados.',
          q: '¿Qué le diría Rocha?'
        },
        {
          id: 'et-c2',
          ty: 'caso',
          titulo: 'Un coordinador que analiza',
          text: 'En el taller analiza a cada joven como un caso clínico, tomando notas, y nunca se acerca a escuchar lo que le pasa al grupo.',
          puerta: 'c-mirar',
          puertas: ['c-mirar', 'c-sensibilidad', 'c-tarea'],
          p: 20,
          x: 'Aprender a mirar (Skliar): hay miradas científicas que solo analizan; se busca un equilibrio, ni muy cerca ni muy lejos.',
          q: '¿Qué le falta a su rol?'
        },
        {
          id: 'et-c3',
          ty: 'caso',
          reserva: true,
          titulo: 'Una orientadora con tests',
          text: 'Dice que su objetivo es indicarle a cada joven la profesión que podrá ejercer dentro de unos años, según sus resultados en los tests.',
          puerta: 'c-compromiso',
          puertas: ['c-compromiso', 'c-tarea', 'c-sensibilidad'],
          p: 21,
          x: 'Guichard: el objetivo del orientador ya no puede ser indicar al joven la profesión que podrá ejercer unos años más tarde.',
          q: '¿Qué idea discute su objetivo?'
        },
        {
          id: 'et-p1',
          ty: 'papeles',
          c: 'c-mirar',
          p: 20,
          a: {
            titulo: 'Ficha',
            fijo: true,
            campos: [['Autor', 'Rocha'], ['Concepto', 'El rol como posición de escucha']]
          },
          b: {
            titulo: 'Definición',
            campos: [
              ['Qué es', 'Una buena posición de escucha y de «estar ahí» en las escenas grupales'],
              ['Para qué', 'Para devolverlas en el momento justo']
            ]
          },
          x: 'Coinciden: el buen rol es una buena posición de escucha.'
        },
        {
          id: 'et-p2',
          ty: 'papeles',
          c: 'c-converge',
          p: 21,
          tipo: 'dato',
          a: {
            titulo: 'Lo que converge en la ética',
            fijo: true,
            campos: [['Cibeira', 'La OV no es neutral: apuesta por el sujeto'], ['Ferrari', 'No dar garantías']]
          },
          b: {
            titulo: 'La clínica, según Bohoslavsky',
            campos: [['Qué hace', 'Esclarece, refleja y señala'], ['¿Aconseja?', '*Sí, cuando el joven lo pide']]
          },
          fix: 'La clínica «esclarece, refleja, señala, pero no aconseja».',
          x: 'Lo que converge en la posición ética: la OV no es neutral, no da garantías y no aconseja.'
        }
      ]
    }
  ],
  glosario: {
    encuadre: {
      w: 'Encuadre',
      a: 'Bohoslavsky',
      p: 19,
      d: '“Un conjunto de reglas de juego”, arbitrario y artificial: una táctica, “el arte de poner orden en las cosas”. Se mantiene fijo para que aparezcan las reglas latentes del entrevistado. Funciona como un salvavidas, pero puede volverse una adicción si no se analiza.'
    },
    simbiotica: {
      w: 'Identificación simbiótica',
      a: 'Bohoslavsky',
      p: 18,
      d: 'La forma en que se manifiesta la dificultad de asumir el rol profesional. Aparece en vínculos patológicos: complot, parasitosis, simbiosis, envidia y follow up, escotomas, desvalorizador, idealizador y paralizador.'
    },
    disociacion: {
      w: 'Disociación instrumental',
      a: 'Bohoslavsky',
      p: 18,
      d: 'Identificarse con el otro y, a la vez, tomar distancia. Debe ser porosa: “entrar y salir, observar y dejar de observar, conectarse y desconectarse”. Se falla sin disociación (absorbido) o sin identificación (frío).'
    },
    seudoidentidad_prof: {
      w: 'Seudoidentidad profesional',
      a: 'Bohoslavsky',
      p: 19,
      d: 'Lo que reemplaza a la identidad cuando se usa un encuadre no esclarecido; por ejemplo, entrevistas de 50 minutos sin pensar si sirven en ese campo.'
    },
    reparacion: {
      w: 'Reparación',
      a: 'Bohoslavsky',
      p: 19,
      d: 'Al ayudar a elegir, el orientador intenta reparar los objetos internos ligados a las carreras que dejó. Auténtica (depresiva): sublimación y claridad sobre el rol. Seudorreparación (maníaca, compulsiva o melancólica): por ejemplo, la compulsión de curar.'
    },
    habilitados: {
      w: 'Sentirnos habilitados',
      a: 'Rocha',
      p: 20,
      d: 'En lugar de esperar a “estar preparados”, que demora la inclusión: habilitarse desde una posición ética y de respeto. Primero el deseo de estar ahí con ese otro; después, saber más.'
    },
    aprender_mirar: {
      w: 'Aprender a mirar',
      a: 'Rocha',
      p: 20,
      d: 'Evitar las miradas científicas, lastimeras, altaneras o esquivas, y buscar un equilibrio: ni muy arriba ni muy abajo, ni muy cerca ni muy lejos.'
    },
    tres_momentos: {
      w: 'Tres momentos de la intervención grupal',
      a: 'Rocha',
      p: 20,
      d: 'Observar al grupo sin perder las individualidades; sentir y “vibrar” con lo que vive un orientado; devolver al grupo lo que se sintió y entendió.'
    },
    meta_yo: {
      w: 'Meta-Yo',
      a: 'Bohoslavsky, con Bleger',
      p: 18,
      d: 'El encuadre es depósito del meta-Yo del entrevistado y también del psicólogo: puede alojar sus aspectos más maduros o volverse un «no-Yo» clivado de su personalidad.'
    },
    paradoja_comediante: {
      w: 'La paradoja del comediante',
      a: 'Diderot',
      p: 18,
      d: 'El actor puede serlo todo porque no renuncia a identificaciones; el psicólogo, en cambio, necesita identificarse y, a la vez, tomar distancia.'
    },
    modalidad_clinica: {
      w: 'Modalidad clínica',
      a: 'Bohoslavsky',
      p: 19,
      d: 'Articula estrategia (clínica cuando sintetiza ver, pensar y actuar, según Ulloa), táctica (el encuadre), técnica (sobre todo la entrevista) e ideología. Solo es operativa si la identidad del orientador está establecida.'
    },
    complot: {
      w: 'Complot',
      a: 'Bohoslavsky',
      p: 19,
      d: 'Vínculo patológico: el psicólogo se une al adolescente para criticar a padres, profesores o la facultad.'
    },
    parasitosis: {
      w: 'Parasitosis',
      a: 'Bohoslavsky',
      p: 19,
      d: 'Vínculo patológico: demora innecesariamente el final para que el joven «termine perfectamente bien».'
    },
    simbiosis: {
      w: 'Simbiosis',
      a: 'Bohoslavsky',
      p: 19,
      d: 'Vínculo patológico: el orientador actúa como si se estuviera orientando a sí mismo.'
    },
    escotoma: {
      w: 'Escotoma',
      a: 'Bohoslavsky',
      p: 19,
      d: 'Vínculo patológico: un punto ciego de la propia historia del orientador (una ex profesora que no concibe que alguien sea feliz en la docencia).'
    },
    desvalorizador: {
      w: 'Vínculo desvalorizador',
      a: 'Bohoslavsky',
      p: 19,
      d: 'El orientador cree que el adolescente «se mueve en círculos» y no ve sus avances.'
    },
    idealizador: {
      w: 'Vínculo idealizador',
      a: 'Bohoslavsky',
      p: 19,
      d: '«Es genial, le va a ir excelente»: el orientador deposita en esa carrera proyectos propios abandonados.'
    },
    paralizador: {
      w: 'Vínculo paralizador',
      a: 'Bohoslavsky',
      p: 19,
      d: 'El orientador actúa como un padre castrador que «corta las alas» (por ejemplo, pide volver a verlo una vez por mes).'
    },
    seudorreparacion: {
      w: 'Seudorreparación',
      a: 'Bohoslavsky',
      p: 19,
      d: 'Reparación maníaca, compulsiva o melancólica; por ejemplo, la compulsión de curar, que vuelve terapéutica una situación psicoprofiláctica («si lo ayudo a elegir, lo curo»).'
    },
    moratoria: {
      w: 'Moratoria',
      a: 'Erikson',
      p: 19,
      d: 'El momento de los adolescentes que están «entre paréntesis» respecto del rol ocupacional: quien elige la OV los elige como depositarios.'
    },
    baluarte: {
      w: 'Baluarte',
      a: 'Baranger',
      p: 20,
      d: 'En lo que se vuelve la profesión si la omnipotencia no se integra: el saber deja de funcionar como ECRO (Pichon-Rivière) y se ritualiza.'
    },
    contratransferencia: {
      w: 'Contratransferencia',
      a: 'Rocha, con Mannoni',
      p: 20,
      d: 'Los sentimientos que despiertan en el orientador la poca circulación de la palabra, el aburrimiento y las resistencias familiares, y que pueden hacer peligrar el proceso.'
    }
  }
});
