/* Unidad 3 · ¿Qué posición jugamos los profesionales en la OVO?
   Texto de las tarjetas: resumen, págs. 18 a 21.
   Marcas: ==idea fuerza==, [[término|texto]] abre el glosario, **negrita**. */
OVO.addUnit({
  id: 'u3',
  authors: [

    /* ───────────────────────── BOHOSLAVSKY ───────────────────────── */
    {
      id: 'bohoslavsky', name: 'Rodolfo Bohoslavsky', short: 'Bohoslavsky', ini: 'RB',
      theme: 'La identidad del orientador', emb: 'mask',
      src: '“La identidad del orientador profesional”', note: 'Entran los conceptos centrales: disociación instrumental, encuadre, identificación simbiótica y reparación', star: true,
      pre: {
        q: 'Antes de leer, apostá: las dudas vocacionales que tuvo el orientador, ¿influyen en su trabajo?',
        o: ['No: un profesional deja su historia afuera', '*Sí: la elección del adolescente reactualiza las elecciones del orientador', 'Solo si son graves'],
        x: '“El instrumento fundamental es la propia persona” del orientador. Lo vas a ver en este tema.'
      },
      blocks: [
        {
          id: 'boh-1', title: 'Punto de partida', p: 18,
          cards: [
            ['El texto busca ==explicitar cómo el mundo interno del orientador influye en su tarea==. Bohoslavsky parte de su propia experiencia en el DOV, donde se sintió “jugando en la oscuridad” (Ackerman: aplicar un tratamiento sin un esquema conceptual). Al principio se impuso no atender adolescentes que dudaran entre psicología o teatro, que eran sus propias dudas vocacionales.']
          ],
          qs: [
            { id: 'boh-1.1', ty: 'mc', tr: 1, c: 0,
              q: '¿Qué busca explicitar el texto?',
              o: [
                '*Cómo el mundo interno del orientador influye en su tarea',
                ['Qué tests conviene usar'],
                ['Cómo eligen los adolescentes'],
                ['Cómo informar sobre carreras']
              ],
              x: 'El foco está en el orientador: su mundo interno entra en la tarea.' },
            { id: 'boh-1.2', ty: 'mc', tr: 1, c: 0, k: 'case',
              q: 'Al principio, Bohoslavsky se impuso no atender adolescentes que dudaran entre psicología o teatro. ¿Por qué?',
              o: [
                '*Porque eran sus propias dudas vocacionales',
                ['Porque no le interesaban esas carreras'],
                ['Porque eran casos demasiado fáciles'],
                ['Porque la institución no lo permitía']
              ],
              x: 'Sus propias elecciones se le jugaban en la tarea.' },
            { id: 'boh-1.3', ty: 'mc', tr: 2, c: 0,
              q: '¿Qué quiere decir sentirse “jugando en la oscuridad”?',
              o: [
                '*Aplicar un tratamiento sin un esquema conceptual',
                ['Atender sin conocer al adolescente'],
                ['Trabajar sin tests'],
                ['Atender de noche']
              ],
              x: 'Sin esquema conceptual, el orientador no sabe qué hace.' }
          ]
        },
        {
          id: 'boh-2', title: 'Las cuatro hipótesis', p: 18,
          cards: [
            [
              { ol: [
                'La elección del adolescente ==reactualiza en el orientador sus propias elecciones== y los duelos ligados a ellas. Ser psicólogo implica renunciar a ser otra cosa. Lo que convierte al conflicto en obstáculo o ventaja no es su tipo, “sino ==el grado de claridad con que lo percibe==”.',
                'El [[encuadre|encuadre]] es depósito del meta-Yo del entrevistado y también del psicólogo: puede alojar sus aspectos más maduros o volverse un “no-Yo” clivado de su personalidad.'
              ] }
            ],
            [
              { ol: [
                'La dificultad de asumir el rol profesional se manifiesta en distintas formas de ==[[simbiotica|identificación simbiótica]]== con el adolescente (ver vínculos patológicos).',
                'El orientador tiene la ==fantasía latente de proseguir, a través de los adolescentes, las carreras que abandonó==. Si la reconoce, es instrumental: puede “con-jugar” los roles que el adolescente deposita en él y devolvérselos. Si no, provoca actuaciones que simbiotizan la relación.'
              ], start: 3 }
            ]
          ],
          qs: [
            { id: 'boh-2.1', ty: 'mc', tr: 1, c: 0,
              q: 'Primera hipótesis: ¿qué convierte al conflicto del orientador en obstáculo o ventaja?',
              o: [
                '*No su tipo, sino el grado de claridad con que lo percibe',
                ['El tipo de conflicto', 'Justamente no es el tipo.'],
                ['Los años de experiencia'],
                ['Los tests que use']
              ],
              x: 'Claridad: un conflicto percibido con claridad puede volverse ventaja.' },
            { id: 'boh-2.2', ty: 'match', tr: 1, c: [0, 1],
              q: 'Uní cada hipótesis con su contenido.',
              pairs: [
                ['1.ª', 'La elección del adolescente reactualiza las del orientador'],
                ['2.ª', 'El encuadre es depósito del meta-Yo'],
                ['3.ª', 'La dificultad de asumir el rol aparece como identificación simbiótica'],
                ['4.ª', 'La fantasía de proseguir las carreras abandonadas']
              ],
              x: 'Reactualización, encuadre, identificación simbiótica y carreras abandonadas.' },
            { id: 'boh-2.3', ty: 'mc', tr: 1, c: 1,
              q: 'Cuarta hipótesis: ¿qué pasa si el orientador reconoce su fantasía de proseguir las carreras que abandonó?',
              o: [
                '*Es instrumental: puede “con-jugar” los roles que el adolescente deposita en él y devolvérselos',
                ['Tiene que dejar de orientar'],
                ['Provoca actuaciones que simbiotizan la relación', 'Eso pasa si no la reconoce.'],
                ['Le recomienda esas carreras al adolescente']
              ],
              x: 'Reconocida, la fantasía se vuelve instrumento; negada, se actúa.' },
            { id: 'boh-2.4', ty: 'spot', tr: 2, c: 0,
              q: 'Una parte está mal. Tocala.',
              s: ['El encuadre es depósito del meta-Yo', '*solo del entrevistado:', 'puede alojar los aspectos más maduros', 'o volverse un “no-Yo” clivado.'],
              fix: 'Es depósito del meta-Yo del entrevistado y también del psicólogo.',
              x: 'El encuadre también aloja al psicólogo.' },
            { id: 'boh-2.5', ty: 'mc', tr: 2, c: 0,
              q: '¿Por qué ser psicólogo implica un duelo?',
              o: [
                '*Porque implica renunciar a ser otra cosa',
                ['Porque se pierde contacto con los adolescentes'],
                ['Porque se cobra poco'],
                ['No implica ningún duelo']
              ],
              x: 'Toda elección supone una renuncia, también la del orientador.' }
          ]
        },
        {
          id: 'boh-3', title: 'Disociación instrumental', star: true, p: 18,
          cards: [
            [
              'El actor (Diderot, La paradoja del comediante) puede serlo todo porque no renuncia a identificaciones. ==El psicólogo, en cambio, necesita identificarse con el otro y a la vez tomar distancia.== Con Bleger, la [[disociacion|disociación]] debe ser porosa:',
              { quote: 'El sujeto puede entrar y salir, observar y dejar de observar, conectarse y desconectarse.' }
            ],
            [
              'Se puede fallar de dos maneras:',
              { ul: [
                '**Sin disociación:** el entrevistador queda absorbido por el entrevistado, en un encierro claustrofóbico, y después no puede separarse.',
                '**Sin identificación:** escucha, anota y queda frío, en una descripción exterior.'
              ] },
              'Con Rogers, comprender exige asumir el “cuadro de referencias interno del otro”.'
            ]
          ],
          qs: [
            { id: 'boh-3.1', ty: 'mc', tr: 1, c: 0, def: true,
              q: '¿Qué es la disociación instrumental?',
              o: [
                '*Identificarse con el otro y, a la vez, tomar distancia, de modo poroso: entrar y salir, conectarse y desconectarse',
                ['Separar por completo la vida personal del trabajo'],
                ['No identificarse nunca con el orientado'],
                ['Ponerse en el lugar del otro sin volver a salir']
              ],
              x: 'Identificarse y tomar distancia a la vez: una disociación porosa.' },
            { id: 'boh-3.2', ty: 'cls', tr: 1, c: 1,
              q: '¿Cómo se falla?',
              cats: ['Sin disociación', 'Sin identificación'],
              items: [['Queda absorbido por el entrevistado', 0], ['Escucha, anota y queda frío', 1], ['Un encierro claustrofóbico del que no puede separarse', 0], ['Una descripción exterior', 1]],
              x: 'Sin disociación, absorbido; sin identificación, frío.' },
            { id: 'boh-3.3', ty: 'mc', tr: 1, c: 0,
              q: '¿En qué se diferencia el psicólogo del actor?',
              o: [
                '*El actor puede serlo todo porque no renuncia a identificaciones; el psicólogo necesita identificarse y a la vez tomar distancia',
                ['El actor se identifica y el psicólogo no'],
                ['No hay diferencia'],
                ['El psicólogo actúa un rol fijo']
              ],
              x: 'La paradoja del comediante sirve de contraste: el psicólogo no puede serlo todo.' },
            { id: 'boh-3.4', ty: 'cloze', tr: 2, c: 0, def: true,
              q: 'Completá.',
              text: 'La disociación debe ser {0}: el sujeto puede {1}, observar y dejar de observar, {2}.',
              b: [['*porosa', 'total', 'rígida'], ['*entrar y salir', 'quedarse adentro', 'mantenerse afuera'], ['*conectarse y desconectarse', 'anotar y callar', 'aconsejar y dictaminar']],
              x: 'Porosa: entrar y salir, observar y dejar de observar, conectarse y desconectarse.' },
            { id: 'boh-3.5', ty: 'mc', tr: 2, c: 1,
              q: '¿Qué exige comprender al otro?',
              o: [
                '*Asumir su “cuadro de referencias interno”',
                ['Aplicarle un test'],
                ['Compartir sus opiniones'],
                ['Mantenerse frío']
              ],
              x: 'Comprender es asumir el cuadro de referencias interno del otro.' }
          ]
        },
        {
          id: 'boh-4', title: 'El encuadre', star: true, p: 19,
          cards: [
            [
              { ul: [
                'Es el “límite de la identidad y posibilidad de acción de cada uno”: el único instrumento para operar con el máximo de efectividad y el mínimo de confusión (Marta Berlín). ==Funciona como un salvavidas== que mantiene la cabeza fuera de la confusión.',
                'Para Bohoslavsky es ==“un conjunto de reglas de juego”==, algo “arbitrario, ficticio, artificial”: una táctica, “el arte de poner orden en las cosas”.'
              ] }
            ],
            [
              { ul: [
                'Se mantiene fijo porque ==las reglas manifiestas permiten que aparezcan las reglas latentes del entrevistado==, es decir, su estructura de personalidad.',
                'Con Bleger, el encuadre es un meta-Yo y ==puede volverse una adicción si no se analiza==. Usar un encuadre no esclarecido es reemplazar la identidad por una [[seudoidentidad_prof|seudoidentidad profesional]] (por ejemplo, hacer entrevistas de 50 minutos sin pensar si sirven en ese campo).'
              ] }
            ],
            ['La modalidad clínica articula estrategia (clínica cuando sintetiza ver, pensar y actuar, según Ulloa), táctica (el encuadre), técnica (sobre todo la entrevista) e ideología. ==Solo es operativa si la identidad del orientador está establecida.==']
          ],
          qs: [
            { id: 'boh-4.1', ty: 'mc', tr: 1, c: 0, def: true,
              q: '¿Qué es el encuadre?',
              o: [
                '*Un conjunto de reglas de juego, arbitrario y artificial: una táctica, “el arte de poner orden en las cosas”',
                ['El consultorio donde se atiende'],
                ['La técnica principal de la OV', 'La técnica es sobre todo la entrevista; el encuadre es la táctica.'],
                ['Un test estandarizado']
              ],
              x: 'Reglas de juego: arbitrarias, pero necesarias para operar.' },
            { id: 'boh-4.2', ty: 'mc', tr: 1, c: 1,
              q: '¿Por qué el encuadre se mantiene fijo?',
              o: [
                '*Porque las reglas manifiestas permiten que aparezcan las reglas latentes del entrevistado, su estructura de personalidad',
                ['Porque así lo exige la institución'],
                ['Para que el orientador no se canse'],
                ['Porque cambiarlo está prohibido']
              ],
              x: 'Sobre un fondo fijo aparece lo propio del entrevistado.' },
            { id: 'boh-4.3', ty: 'mc', tr: 1, c: 1,
              q: '¿Qué riesgo tiene el encuadre?',
              o: [
                '*Volverse una adicción si no se analiza: usarlo sin esclarecer es reemplazar la identidad por una seudoidentidad profesional',
                ['Que el adolescente lo rompa'],
                ['Que dure poco'],
                ['Ninguno: siempre protege']
              ],
              x: 'Riesgos: adicción al encuadre y seudoidentidad profesional.' },
            { id: 'boh-4.4', ty: 'mc', tr: 2, c: 0,
              q: '¿Por qué el encuadre funciona como un salvavidas?',
              o: [
                '*Porque mantiene la cabeza fuera de la confusión: permite operar con el máximo de efectividad y el mínimo de confusión',
                ['Porque salva al adolescente de elegir mal'],
                ['Porque evita las entrevistas'],
                ['Porque reemplaza a la teoría']
              ],
              x: 'Límite de la identidad y posibilidad de acción de cada uno.' },
            { id: 'boh-4.5', ty: 'match', tr: 2, c: 2,
              q: 'La modalidad clínica: uní cada término con su contenido.',
              pairs: [
                ['Estrategia', 'Clínica cuando sintetiza ver, pensar y actuar'],
                ['Táctica', 'El encuadre'],
                ['Técnica', 'Sobre todo la entrevista']
              ],
              x: 'Estrategia, táctica, técnica e ideología; y todo depende de la identidad del orientador.' },
            { id: 'boh-4.6', ty: 'mc', tr: 2, c: 1, k: 'case',
              q: 'Un orientador hace entrevistas de 50 minutos en una escuela sin preguntarse si sirven en ese campo. ¿Qué muestra?',
              o: [
                '*Un encuadre no esclarecido: reemplaza la identidad por una seudoidentidad profesional',
                ['Un buen encuadre, porque es fijo'],
                ['Una disociación porosa'],
                ['Una reparación auténtica']
              ],
              x: 'Fijo no es lo mismo que pensado.' },
            { id: 'boh-4.7', ty: 'mc', tr: 2, c: 2,
              q: '¿Cuándo es operativa la modalidad clínica?',
              o: [
                '*Solo si la identidad del orientador está establecida',
                ['Siempre que use tests'],
                ['Cuando el encuadre cambia en cada entrevista'],
                ['Cuando el adolescente ya eligió']
              ],
              x: 'La herramienta es la persona: sin identidad establecida, la clínica no opera.' }
          ]
        },
        {
          id: 'boh-5', title: 'Reparación', star: true, p: 19,
          cards: [
            ['Con Vera Campo: “la reparación no es privativa de ninguna especialidad”; cada uno repara en su tarea en la medida en que se halla integrado. ==“Toda elección supone una renuncia”==, y eso puede incluir la fantasía de haber dañado los objetos internos ligados a las carreras dejadas: ==el orientador intenta repararlos ayudando al adolescente a elegir==.'],
            [
              { ul: [
                '**[[reparacion|Reparación auténtica]] (depresiva):** supone sublimación y claridad sobre el rol.',
                '**Seudorreparación** (maníaca, compulsiva o melancólica): por ejemplo, ==la compulsión de curar==, que vuelve terapéutica una situación psicoprofiláctica (“si lo ayudo a elegir, lo curo”).'
              ] },
              'Quien elige la OV elige como depositarios a adolescentes que están “entre paréntesis” respecto del rol ocupacional, en plena moratoria (Erikson).'
            ]
          ],
          qs: [
            { id: 'boh-5.1', ty: 'mc', tr: 1, c: 0,
              q: '¿Qué intenta reparar el orientador?',
              o: [
                '*Los objetos internos ligados a las carreras que dejó, que fantasea haber dañado: los repara ayudando al adolescente a elegir',
                ['Los errores del sistema educativo'],
                ['La relación con sus padres'],
                ['Los tests mal aplicados']
              ],
              x: 'Toda elección supone una renuncia, también la suya.' },
            { id: 'boh-5.2', ty: 'cls', tr: 1, c: 1,
              q: '¿Reparación auténtica o seudorreparación?',
              cats: ['Auténtica', 'Seudorreparación'],
              items: [['Supone sublimación y claridad sobre el rol', 0], ['La compulsión de curar', 1], ['Depresiva', 0], ['Maníaca, compulsiva o melancólica', 1], ['“Si lo ayudo a elegir, lo curo”', 1]],
              x: 'Auténtica: sublimación y claridad. Seudo: compulsión de curar.' },
            { id: 'boh-5.3', ty: 'mc', tr: 1, c: 1, k: 'case',
              q: 'Un orientador piensa: “si lo ayudo a elegir, lo curo”. ¿Qué le pasa?',
              o: [
                '*Una seudorreparación: la compulsión de curar vuelve terapéutica una situación psicoprofiláctica',
                ['Una reparación auténtica'],
                ['Una disociación instrumental'],
                ['Un buen encuadre']
              ],
              x: 'La OV es psicoprofiláctica, no terapéutica.' },
            { id: 'boh-5.4', ty: 'mc', tr: 2, c: 0,
              q: '“La reparación no es privativa de ninguna especialidad.” ¿Qué significa?',
              o: [
                '*Cada uno repara en su tarea en la medida en que se halla integrado',
                ['Solo los psicólogos reparan'],
                ['Nadie repara en su trabajo'],
                ['La reparación es un síntoma']
              ],
              x: 'Todo trabajo puede ser reparatorio.' },
            { id: 'boh-5.5', ty: 'mc', tr: 2, c: 1,
              q: '¿A quiénes elige como depositarios quien elige la OV?',
              o: [
                '*A adolescentes que están “entre paréntesis” respecto del rol ocupacional, en plena moratoria',
                ['A adultos con carreras terminadas'],
                ['A sus propios hijos'],
                ['A otros orientadores']
              ],
              x: 'Adolescentes en moratoria: todavía sin rol ocupacional.' }
          ]
        },
        {
          id: 'boh-6', title: 'Vínculos patológicos', star: true, p: 19,
          cards: [
            [
              'Son formas de ==[[simbiotica|identificación simbiótica]]== con el adolescente:',
              { rows: [
                { a: 'Complot', c: 'El psicólogo se une al adolescente para criticar a padres, profesores o la facultad' },
                { a: 'Parasitosis', c: 'Demora innecesariamente el final para que “termine perfectamente bien”' },
                { a: 'Simbiosis', c: 'Actúa como si se estuviera orientando a sí mismo' },
                { a: 'Envidia y follow up', c: 'Envidia la amplitud de elección del joven; lo llama para saber cómo le va y no lo deja independizarse' }
              ] }
            ],
            [
              { rows: [
                { a: 'Escotomas', c: 'Puntos ciegos de su propia historia (una ex profesora que no concibe que alguien sea feliz en la docencia)' },
                { a: 'Desvalorizador', c: 'Cree que el adolescente “se mueve en círculos” y no ve sus avances' },
                { a: 'Idealizador', c: '“Es genial, le va a ir excelente”: deposita en esa carrera proyectos propios abandonados' },
                { a: 'Paralizador', c: 'Actúa como un padre castrador que “corta las alas” (por ejemplo, pide volver a verlo una vez por mes)' }
              ] }
            ]
          ],
          qs: [
            { id: 'boh-6.1', ty: 'match', tr: 1, c: 0,
              q: 'Uní cada vínculo con cómo se ve.',
              pairs: [
                ['Complot', 'Se une al adolescente para criticar a padres o profesores'],
                ['Parasitosis', 'Demora el final para que “termine perfectamente bien”'],
                ['Simbiosis', 'Actúa como si se orientara a sí mismo'],
                ['Envidia y follow up', 'Lo llama para saber cómo le va y no lo deja independizarse']
              ],
              x: 'Complot, parasitosis, simbiosis, envidia y follow up.' },
            { id: 'boh-6.2', ty: 'match', tr: 1, c: 1,
              q: 'Uní cada vínculo con cómo se ve.',
              pairs: [
                ['Escotomas', 'Puntos ciegos de su propia historia'],
                ['Desvalorizador', 'Cree que “se mueve en círculos” y no ve sus avances'],
                ['Idealizador', 'Deposita en esa carrera proyectos propios abandonados'],
                ['Paralizador', '“Corta las alas”, como un padre castrador']
              ],
              x: 'Escotomas, desvalorizador, idealizador y paralizador.' },
            { id: 'boh-6.3', ty: 'mc', tr: 1, c: 1, k: 'case',
              q: 'Una ex profesora, ahora orientadora, no concibe que alguien sea feliz en la docencia. ¿Qué vínculo es?',
              o: ['*Escotomas: puntos ciegos de su propia historia', ['Complot'], ['Idealizador'], ['Parasitosis']],
              x: 'Su historia le tapa una parte del otro.' },
            { id: 'boh-6.4', ty: 'mc', tr: 2, c: 0, k: 'case',
              q: 'El orientador se suma al adolescente para criticar a sus padres y a la facultad. ¿Qué vínculo es?',
              o: ['*Complot', ['Simbiosis'], ['Paralizador'], ['Desvalorizador']],
              x: 'Complot: el orientador hace alianza contra los otros.' },
            { id: 'boh-6.5', ty: 'mc', tr: 2, c: 1, k: 'case',
              q: 'Terminado el proceso, el orientador le pide al joven volver a verlo una vez por mes. ¿Qué vínculo es?',
              o: [
                '*Paralizador: actúa como un padre castrador que “corta las alas”',
                ['Envidia y follow up', 'Se parece, pero ahí lo llama para saber cómo le va. Pedir volver a verlo una vez por mes es el ejemplo del paralizador.'],
                ['Parasitosis'],
                ['Idealizador']
              ],
              x: 'No lo deja volar.' },
            { id: 'boh-6.6', ty: 'mc', tr: 2, c: 1, k: 'case',
              q: '“¡Es genial, le va a ir excelente!”, dice el orientador de un joven que eligió la carrera que él abandonó. ¿Qué vínculo es?',
              o: ['*Idealizador', ['Desvalorizador'], ['Complot'], ['Escotomas']],
              x: 'Deposita en el joven sus proyectos abandonados.' },
            { id: 'boh-6.7', ty: 'mc', tr: 2, c: [0, 1],
              q: '¿Qué tienen en común todos los vínculos patológicos?',
              o: [
                '*Son formas de identificación simbiótica: muestran la dificultad de asumir el rol profesional',
                ['Son errores en la aplicación de tests'],
                ['Son defensas del adolescente'],
                ['Son técnicas del orientador']
              ],
              x: 'Tercera hipótesis: la dificultad de asumir el rol aparece como identificación simbiótica.' }
          ]
        },
        {
          id: 'boh-7', title: 'Otros puntos del texto (menos prioritarios)', p: 20,
          cards: [
            [
              { ul: [
                '**La OV como juego:** la entrevista es una investigación conjunta; el adolescente aprende quién quiere ser jugando al “Yo quisiera ser” que le ofrece la actitud permisiva del psicólogo, que no es apoyo (el apoyo da seudoseguridad y lo trata como incapaz).',
                '**Ataques a la identidad profesional:** la ambigüedad adolescente (el test se vuelve recurso mágico o “distanciador”), el éxito y el fracaso, y la “culpa por cobrar”.'
              ] }
            ],
            [
              { ul: [
                'El egreso de la universidad es tan crítico como el ingreso; su duelo puede ser melancólico o maníaco.',
                '**Identidad y omnipotencia:** una identidad segura combina coherencia interna con ambigüedad externa, es decir, disponibilidad. Se falla por distancia excesiva (“modalidad microscópica”, Liberman) o por proximidad excesiva (“macroscópica”). Si la omnipotencia no se integra, la profesión se vuelve un baluarte (Baranger): el saber deja de funcionar como ECRO (Pichon-Rivière) y se ritualiza.'
              ] },
              { quote: 'Ni impotencia ni omnipotencia, sino potencia.' }
            ]
          ],
          qs: [
            { id: 'boh-7.1', ty: 'mc', tr: 1, c: 0,
              q: 'En la OV como juego, ¿qué le ofrece el psicólogo al adolescente?',
              o: [
                '*Una actitud permisiva para jugar al “Yo quisiera ser”, que no es apoyo',
                ['Apoyo: seguridad para elegir', 'El apoyo da seudoseguridad y lo trata como incapaz.'],
                ['Un test'],
                ['Un consejo']
              ],
              x: 'La entrevista como investigación conjunta: jugar a ser.' },
            { id: 'boh-7.2', ty: 'mc', tr: 1, c: 1,
              q: '¿Qué combina una identidad profesional segura?',
              o: [
                '*Coherencia interna con ambigüedad externa, es decir, disponibilidad',
                ['Rigidez y distancia'],
                ['Omnipotencia y saber'],
                ['Cercanía total con el orientado']
              ],
              x: 'Segura por dentro, disponible por fuera.' },
            { id: 'boh-7.3', ty: 'multi', tr: 2, c: 0,
              q: '¿Cuáles son ataques a la identidad profesional?',
              o: ['*La ambigüedad adolescente', '*El éxito y el fracaso', '*La “culpa por cobrar”', ['El encuadre'], ['La disociación instrumental']],
              x: 'Ambigüedad adolescente, éxito y fracaso, y culpa por cobrar.' },
            { id: 'boh-7.4', ty: 'mc', tr: 2, c: 1,
              q: '¿Cómo se falla en la identidad profesional?',
              o: [
                '*Por distancia excesiva (“modalidad microscópica”) o por proximidad excesiva (“macroscópica”)',
                ['Solo por distancia excesiva'],
                ['Por usar encuadre'],
                ['Por tener dudas vocacionales propias']
              ],
              x: 'Ni muy lejos ni muy cerca.' },
            { id: 'boh-7.5', ty: 'mc', tr: 2, c: 1,
              q: 'Si la omnipotencia no se integra, ¿qué pasa con la profesión?',
              o: [
                '*Se vuelve un baluarte: el saber deja de funcionar como ECRO y se ritualiza',
                ['Se vuelve más eficaz'],
                ['Desaparece'],
                ['Se vuelve un juego']
              ],
              x: 'Saber ritualizado: deja de ser un esquema para pensar.' },
            { id: 'boh-7.6', ty: 'mc', tr: 2, c: 0,
              q: 'Frente a la ambigüedad adolescente, ¿en qué puede volverse el test?',
              o: [
                '*En un recurso mágico o “distanciador”',
                ['En una investigación conjunta'],
                ['En un juego'],
                ['En el encuadre']
              ],
              x: 'Usado para defenderse, el test deja de ser una herramienta.' },
            { id: 'boh-7.7', ty: 'cloze', tr: 2, c: 1,
              q: 'Completá la meta.',
              text: 'Ni {0} ni {1}, sino {2}.',
              b: [['*impotencia', 'distancia', 'neutralidad'], ['*omnipotencia', 'cercanía', 'saber'], ['*potencia', 'disponibilidad', 'apoyo']],
              x: '“Ni impotencia ni omnipotencia, sino potencia.”' },
            { id: 'boh-7.8', ty: 'mc', tr: 2, k: 'idea', c: [0, 1],
              q: 'La Unidad 3 pregunta qué posición jugamos los profesionales en la OVO. ¿Qué aporta este tema?',
              o: [
                '*Que el instrumento es la propia persona del orientador: su identidad profesional decide si ayuda o interfiere',
                ['Que el orientador debe dejar su historia afuera', 'No puede: la elección del adolescente reactualiza las suyas. Lo que importa es la claridad con que lo percibe.'],
                ['Que los tests garantizan la neutralidad'],
                ['Que la posición del orientador no influye en el proceso']
              ],
              x: 'Disociación instrumental, encuadre, identificación simbiótica y reparación: cuatro maneras de ver cómo la persona del orientador entra en juego.' }
          ]
        }
      ],
      figu: {
        ideas: [
          'El mundo interno del orientador influye: la elección del adolescente reactualiza las propias.',
          'Disociación instrumental: identificarse y tomar distancia, de modo poroso.',
          'Encuadre: reglas de juego fijas, que pueden volverse adicción si no se analizan.',
          'Reparación auténtica frente a la compulsión de curar.',
          'Vínculos patológicos: formas de identificación simbiótica.'
        ],
        frase: 'Ni impotencia ni omnipotencia, sino potencia.',
        ojo: 'Lo que vuelve al conflicto del orientador obstáculo o ventaja no es su tipo, sino el grado de claridad con que lo percibe.'
      },
      flash: [
        'El instrumento fundamental es la propia persona del orientador.',
        'Importa el grado de claridad con que percibe su conflicto.',
        'Entrar y salir, conectarse y desconectarse.',
        'El encuadre es un conjunto de reglas de juego.',
        'El encuadre puede volverse una adicción.',
        'Si lo ayudo a elegir, lo curo.',
        'Ni impotencia ni omnipotencia, sino potencia.'
      ]
    },

    /* ───────────────────────── ROCHA ───────────────────────── */
    {
      id: 'rocha3', name: 'Marcelo Rocha', short: 'Rocha', ini: 'MR',
      theme: 'El rol del orientador', emb: 'eye',
      src: '“Sobre el rol del orientador”',
      pre: {
        q: 'Antes de leer, apostá: para trabajar con jóvenes con discapacidad, ¿qué hace falta primero?',
        o: ['Una capacitación técnica completa', '*El deseo de estar ahí con ese otro y sensibilidad hacia su realidad', 'Sentir lástima por ellos'],
        x: 'No es más importante la capacitación que la sensibilidad. Lo vas a ver en este tema.'
      },
      blocks: [
        {
          id: 'r3-1', title: 'Sensibilidad antes que capacitación', p: 20,
          cards: [
            [
              'Frente a profesionales que dicen “no me siento preparado” o “me dan mucha lástima” para trabajar con jóvenes con discapacidad, Rocha sostiene:',
              { quote: 'No es más importante la capacitación teórico-técnica que la necesidad de ser sensibles a la realidad del otro.' }
            ],
            ['==Primero hace falta el deseo de estar ahí con ese otro==; después, interesarse por saber más. Esperar a “estar preparados” demora la inclusión: se trata de ==[[habilitados|“sentirnos habilitados”]]== desde una posición ética y de respeto. (En una encuesta de APORA, ningún orientador consideró adecuada su formación para trabajar con discapacidad.)']
          ],
          qs: [
            { id: 'r3-1.1', ty: 'mc', tr: 1, c: 0,
              q: '¿Qué se sostiene frente al “no me siento preparado”?',
              o: [
                '*Que no es más importante la capacitación teórico-técnica que la necesidad de ser sensibles a la realidad del otro',
                ['Que hay que capacitarse antes de atender', 'Esperar a “estar preparados” demora la inclusión.'],
                ['Que hay que derivar siempre a un especialista'],
                ['Que la lástima ayuda a acompañar']
              ],
              x: 'Sensibilidad antes que capacitación.' },
            { id: 'r3-1.2', ty: 'mc', tr: 1, c: 1,
              q: '¿Qué hace falta primero?',
              o: [
                '*El deseo de estar ahí con ese otro; después, interesarse por saber más',
                ['Saber más; después, desear estar ahí'],
                ['Sentirse preparado'],
                ['Tener lástima']
              ],
              x: 'Primero el deseo, después el saber.' },
            { id: 'r3-1.3', ty: 'mc', tr: 1, c: 1,
              q: '¿Por qué esperar a “estar preparados” es un problema?',
              o: [
                '*Porque demora la inclusión: se trata de “sentirnos habilitados” desde una posición ética y de respeto',
                ['Porque nunca se termina de estudiar'],
                ['Porque los jóvenes se cansan de esperar turno'],
                ['No es un problema']
              ],
              x: 'Habilitarse no es lo mismo que estar preparado.' },
            { id: 'r3-1.4', ty: 'mc', tr: 2, c: 1,
              q: '¿Qué mostró la encuesta de APORA?',
              o: [
                '*Que ningún orientador consideró adecuada su formación para trabajar con discapacidad',
                ['Que todos se sentían preparados'],
                ['Que la mitad trabajaba con discapacidad'],
                ['Que la lástima es frecuente entre orientadores']
              ],
              x: 'Si nadie se siente preparado, esperar a estarlo es no trabajar nunca.' }
          ]
        },
        {
          id: 'r3-2', title: 'El rol como posición de escucha', p: 20,
          cards: [
            [
              { ul: [
                '==El buen rol es una buena posición de escucha y de “estar ahí”== en las escenas grupales, para devolverlas en el momento justo.',
                '**[[aprender_mirar|Aprender a mirar]]** (Skliar): hay miradas científicas que solo analizan, lastimeras que no dejan pensar al sujeto como adulto, altaneras o esquivas. ==Se busca un equilibrio: ni muy arriba ni muy abajo, ni muy cerca ni muy lejos.=='
              ] }
            ],
            [
              { ul: [
                '**[[tres_momentos|Tres momentos de la intervención grupal]]** (a partir de Nasio): observar al grupo sin perder las individualidades; sentir y “vibrar” con lo que vive un orientado; devolver al grupo lo que se sintió y entendió.',
                '**Contratransferencia** (Mannoni): la poca circulación de la palabra, el aburrimiento y las resistencias familiares generan sentimientos que pueden hacer peligrar el proceso.',
                '**El deseo del orientador como motor:** “somos sensibles a la sensibilidad del otro” (Levin). ==Hay que estar convencido de que estos sujetos pueden subvertir sus posiciones==, sin la ilusión de que todo cambiará.'
              ] }
            ]
          ],
          qs: [
            { id: 'r3-2.1', ty: 'mc', tr: 1, c: 0,
              q: '¿Qué es un buen rol, en esta mirada?',
              o: [
                '*Una buena posición de escucha y de “estar ahí” en las escenas grupales, para devolverlas en el momento justo',
                ['Dar respuestas rápidas'],
                ['Aplicar la técnica correcta'],
                ['Mantenerse lejos para no involucrarse']
              ],
              x: 'El rol es una posición: escuchar y estar ahí.' },
            { id: 'r3-2.2', ty: 'order', tr: 1, c: 1,
              q: 'Ordená los tres momentos de la intervención grupal.',
              items: ['Observar al grupo sin perder las individualidades', 'Sentir y “vibrar” con lo que vive un orientado', 'Devolver al grupo lo que se sintió y entendió'],
              x: 'Observar, vibrar, devolver.' },
            { id: 'r3-2.3', ty: 'mc', tr: 1, c: 0,
              q: 'Aprender a mirar: ¿qué mirada se busca?',
              o: [
                '*Una de equilibrio: ni muy arriba ni muy abajo, ni muy cerca ni muy lejos',
                ['Una científica, que analice'],
                ['Una lastimera, que proteja'],
                ['Una esquiva, para no invadir']
              ],
              x: 'Ni científica, ni lastimera, ni altanera, ni esquiva.' },
            { id: 'r3-2.4', ty: 'multi', tr: 2, c: 0,
              q: '¿Qué miradas hay que evitar?',
              o: ['*Científicas que solo analizan', '*Lastimeras que no dejan pensar al sujeto como adulto', '*Altaneras o esquivas', ['La que busca un equilibrio'], ['La que escucha y devuelve en el momento justo']],
              x: 'Se busca el equilibrio entre todas ellas.' },
            { id: 'r3-2.5', ty: 'mc', tr: 2, c: 1,
              q: '¿Qué puede generar sentimientos que pongan en peligro el proceso?',
              o: [
                '*La poca circulación de la palabra, el aburrimiento y las resistencias familiares',
                ['Una buena posición de escucha'],
                ['El deseo del orientador'],
                ['La información adicional']
              ],
              x: 'Contratransferencia: hay que registrarla para que no haga peligrar el proceso.' },
            { id: 'r3-2.6', ty: 'mc', tr: 2, c: 1,
              q: '¿De qué hay que estar convencido?',
              o: [
                '*De que estos sujetos pueden subvertir sus posiciones, sin la ilusión de que todo cambiará',
                ['De que todo va a cambiar'],
                ['De que no pueden cambiar'],
                ['De que la técnica lo resuelve todo']
              ],
              x: 'El deseo del orientador es motor, sin omnipotencia.' }
          ]
        },
        {
          id: 'r3-3', title: 'Lo que el orientador debe poder hacer', p: 21,
          cards: [
            [
              { ul: [
                'Ser sensible a la sensibilidad del otro.',
                '==Entender la discapacidad de forma global (individual, familiar y social).==',
                'Conocer las leyes que amparan a estas personas.',
                'Escuchar en el discurso del joven una posible estructuración patógena causada por la discapacidad.',
                'Orientar con la información adicional que requiera.',
                'Estar al día con los avances técnicos y científicos, y atravesar los “sin-sentidos” que aparecen en los talleres.'
              ] }
            ],
            ['En lo colectivo, investigar, incidir en las políticas públicas y participar en la lucha por sus derechos. ==La tarea no se agota cuando el sujeto decide.==']
          ],
          qs: [
            { id: 'r3-3.1', ty: 'mc', tr: 1, c: 0,
              q: '¿Cómo debe entender la discapacidad el orientador?',
              o: [
                '*De forma global: individual, familiar y social',
                ['Como un diagnóstico médico'],
                ['Solo desde la familia'],
                ['Como un déficit a compensar']
              ],
              x: 'Una mirada global, no solo individual.' },
            { id: 'r3-3.2', ty: 'mc', tr: 1, c: 1,
              q: '¿Termina la tarea cuando el sujeto decide?',
              o: [
                '*No: en lo colectivo, investiga, incide en las políticas públicas y participa en la lucha por sus derechos',
                ['Sí: decidir es el final'],
                ['Sí, salvo que la familia pida otra cosa'],
                ['No: tiene que seguirlo de por vida', 'No se trata de eso, sino de la tarea colectiva.']
              ],
              x: 'La tarea no se agota cuando el sujeto decide.' },
            { id: 'r3-3.3', ty: 'multi', tr: 2, c: 0,
              q: '¿Qué debe poder hacer el orientador?',
              o: ['*Conocer las leyes que amparan a estas personas', '*Escuchar una posible estructuración patógena causada por la discapacidad', '*Atravesar los “sin-sentidos” de los talleres', '*Estar al día con los avances técnicos y científicos', ['Decidir qué carrera es posible para cada uno'], ['Evitar dar información adicional']],
              x: 'Sensibilidad, mirada global, leyes, escucha, información, actualización y tolerar los sin-sentidos.' },
            { id: 'r3-3.4', ty: 'mc', tr: 2, k: 'idea', c: [0, 1],
              q: 'La Unidad 3 pregunta qué posición jugamos los profesionales en la OVO. ¿Qué aporta este tema?',
              o: [
                '*Que antes que la capacitación técnica hace falta deseo y sensibilidad hacia el otro: el orientador se habilita desde una posición ética',
                ['Que solo un especialista puede orientar a jóvenes con discapacidad'],
                ['Que la tarea termina cuando el joven decide'],
                ['Que la lástima es la posición correcta']
              ],
              x: 'Sensibilidad, deseo de estar ahí y una posición ética.' }
          ]
        }
      ],
      figu: {
        ideas: [
          'No es más importante la capacitación que la sensibilidad a la realidad del otro.',
          'Primero el deseo de estar ahí; después, saber más.',
          'El rol es una posición de escucha: aprender a mirar.',
          'Tres momentos: observar, vibrar y devolver.',
          'La tarea no se agota cuando el sujeto decide.'
        ],
        frase: 'Somos sensibles a la sensibilidad del otro.',
        ojo: 'Sentirse habilitado no es estar preparado: esperar a estar preparado demora la inclusión.'
      },
      flash: [
        'No es más importante la capacitación que la sensibilidad.',
        'Sentirnos habilitados.',
        'Ni muy arriba ni muy abajo, ni muy cerca ni muy lejos.',
        'Observar, vibrar y devolver.',
        'Somos sensibles a la sensibilidad del otro.',
        'La tarea no se agota cuando el sujeto decide.'
      ]
    },

    /* ───────────────────────── LA DIMENSIÓN ÉTICA ───────────────────────── */
    {
      id: 'etica', name: 'La cátedra, con Guichard', short: 'Para integrar', ini: 'ÉT',
      theme: 'La dimensión ética', emb: 'scale',
      src: 'Cierre de la unidad',
      pre: {
        q: 'Antes de leer, apostá: ¿el objetivo del orientador es indicarle al joven qué profesión va a ejercer?',
        o: ['Sí: para eso lo consultan', '*Ya no: su tarea exige un compromiso a favor de superar las injusticias sociales', 'Solo si el joven lo pide'],
        x: 'La unidad cierra con esa idea. Lo vas a ver en este tema.'
      },
      blocks: [
        {
          id: 'eti-1', title: 'Para integrar: la dimensión ética', p: 21,
          cards: [
            ['La cátedra cierra la unidad con Guichard: el objetivo del orientador ==“ya no puede ser indicar al joven la profesión que podrá ejercer unos años más tarde”==; su tarea exige ==“un compromiso y una actitud a favor de la superación de las injusticias sociales”== y ayudar a ver que las representaciones que los jóvenes tienen de sí mismos muchas veces responden a la ideología dominante.']
          ],
          qs: [
            { id: 'eti-1.1', ty: 'mc', tr: 1, c: 0,
              q: '¿Qué ya no puede ser el objetivo del orientador?',
              o: [
                '*Indicar al joven la profesión que podrá ejercer unos años más tarde',
                ['Acompañar la elección'],
                ['Comprometerse con la superación de las injusticias sociales'],
                ['Ayudar a ver las representaciones que el joven tiene de sí']
              ],
              x: 'Indicar la profesión ya no es la tarea.' },
            { id: 'eti-1.2', ty: 'mc', tr: 1, c: 0,
              q: '¿Qué exige, en cambio, su tarea?',
              o: [
                '*Un compromiso y una actitud a favor de la superación de las injusticias sociales',
                ['Neutralidad absoluta'],
                ['Dar garantías'],
                ['Elegir por el joven']
              ],
              x: 'Una posición comprometida, no neutral.' },
            { id: 'eti-1.4', ty: 'mc', tr: 2, c: 0,
              q: '¿Qué hay que ayudar a ver sobre las representaciones que los jóvenes tienen de sí mismos?',
              o: [
                '*Que muchas veces responden a la ideología dominante',
                ['Que siempre son correctas'],
                ['Que son innatas'],
                ['Que dependen de sus aptitudes']
              ],
              x: 'Lo que uno cree de sí también viene de la época.' }
          ]
        },
        {
          id: 'eti-2', title: 'Lo que converge en la posición ética', p: 21,
          cards: [
            [
              'Se conecta con ideas de toda la materia:',
              { ul: [
                'La OV no es neutral: apuesta por el sujeto (Cibeira).',
                'Hay que des-mistificar la “libre elección” (Rascovan).',
                'No dar garantías (Ferrari).',
                'La clínica “esclarece, refleja, señala, pero no aconseja”, y el orientador debe conocer su propia ideología (Bohoslavsky).'
              ] }
            ]
          ],
          qs: [
            { id: 'eti-1.3', ty: 'mc', tr: 1, c: 0,
              q: '¿Qué ideas de la materia convergen en esta posición ética?',
              o: [
                '*La OV no es neutral, la “libre elección” se des-mistifica, no se dan garantías y se esclarece sin aconsejar',
                ['La OV es neutral y técnica'],
                ['El orientador garantiza la mejor carrera'],
                ['El test decide y el orientador informa']
              ],
              x: 'No neutral, sin garantías, sin consejos y conociendo la propia ideología.' },
            { id: 'eti-1.5', ty: 'mc', tr: 2, c: 0,
              q: 'Además de esclarecer sin aconsejar, ¿qué debe conocer el orientador?',
              o: [
                '*Su propia ideología',
                ['Todos los tests'],
                ['El sueldo de cada profesión'],
                ['Nada más']
              ],
              x: 'Si no la conoce, la transmite sin saberlo.' },
            { id: 'eti-1.6', ty: 'mc', tr: 2, k: 'idea', c: 0,
              q: 'La Unidad 3 pregunta qué posición jugamos los profesionales en la OVO. ¿Qué aporta este cierre?',
              o: [
                '*Que la posición del orientador es ética: no neutral, comprometida con superar las injusticias, sin garantías ni consejos',
                ['Que el orientador debe indicar la profesión'],
                ['Que la ética es un tema aparte de la técnica'],
                ['Que la ideología del orientador no influye']
              ],
              x: 'Persona del orientador y sensibilidad hacia el otro convergen en una posición ética.' }
          ]
        }
      ],
      figu: {
        ideas: [
          'El orientador ya no indica la profesión.',
          'Compromiso a favor de la superación de las injusticias sociales.',
          'Las representaciones de sí muchas veces responden a la ideología dominante.',
          'La OV no es neutral y no da garantías.',
          'El orientador debe conocer su propia ideología.'
        ],
        frase: 'Un compromiso y una actitud a favor de la superación de las injusticias sociales.',
        ojo: 'Que la OV no sea neutral no quiere decir que el orientador aconseje: esclarece, refleja y señala.'
      },
      flash: [
        'Ya no se trata de indicar al joven la profesión.',
        'A favor de la superación de las injusticias sociales.',
        'Las representaciones de sí responden a la ideología dominante.',
        'El orientador debe conocer su propia ideología.'
      ]
    }
  ],

  /* ───────────────────────── JEFE ───────────────────────── */
  boss: {
    name: 'El Doble del Espejo',
    taunt: 'Mirame: soy vos. Elegí por él lo que vos no pudiste.',
    defeat: 'Entrás… y salís. Ya no puedo retenerte en el reflejo.',
    qs: [
      { id: 'u3-boss.1', ty: 'mc', star: false,
        q: '¿Qué posición jugamos los profesionales en la OVO?',
        o: [
          '*El instrumento es la propia persona del orientador: su identidad decide si ayuda o interfiere, y hace falta deseo y sensibilidad hacia el otro, desde una posición ética',
          ['La de técnicos neutrales que aplican tests'],
          ['La de consejeros que saben qué carrera conviene'],
          ['La de garantes del futuro del joven']
        ],
        x: 'Clave: la persona del orientador como instrumento (identidad, disociación, encuadre, reparación) y la sensibilidad antes que la capacitación; todo converge en una posición ética.' },
      { id: 'u3-boss.2', ty: 'match',
        q: 'Las cuatro hipótesis: uní cada una con su contenido.',
        pairs: [
          ['Reactualización', 'La elección del adolescente revive las del orientador; importa el grado de claridad'],
          ['Encuadre', 'Depósito del meta-Yo, también del psicólogo'],
          ['Identificación simbiótica', 'La dificultad de asumir el rol profesional'],
          ['Carreras abandonadas', 'La fantasía de proseguirlas a través de los adolescentes']
        ],
        x: 'Clave: reactualización y “grado de claridad”; el encuadre como meta-Yo; las identificaciones simbióticas; la fantasía de seguir las carreras abandonadas.' },
      { id: 'u3-boss.3', ty: 'mc',
        q: '¿Qué es la disociación instrumental?',
        o: [
          '*Identificarse con el otro y a la vez tomar distancia, de modo poroso: entrar y salir, conectarse y desconectarse',
          ['Separar la vida personal del trabajo'],
          ['Mantener siempre la distancia para ser objetivo'],
          ['Ponerse en el lugar del otro sin volver a salir']
        ],
        x: 'Clave: disociación porosa; el actor puede serlo todo, el psicólogo no.' },
      { id: 'u3-boss.4', ty: 'cls',
        q: 'Disociación: ¿cómo se falla?',
        cats: ['Sin disociación', 'Sin identificación'],
        items: [['Absorbido por el entrevistado', 0], ['Escucha, anota y queda frío', 1], ['Encierro claustrofóbico', 0], ['Descripción exterior', 1]],
        x: 'Clave: sin disociación, absorbido; sin identificación, frío.' },
      { id: 'u3-boss.5', ty: 'mc',
        q: '¿Qué es el encuadre y qué riesgos tiene?',
        o: [
          '*Reglas de juego fijas que funcionan como salvavidas; si no se analiza, se vuelve una adicción y una seudoidentidad profesional',
          ['El lugar físico de la consulta; su riesgo es que sea incómodo'],
          ['La técnica principal; su riesgo es que no mida bien'],
          ['Un consejo al joven; su riesgo es equivocarse']
        ],
        x: 'Clave: salvavidas; reglas de juego; riesgos: adicción al encuadre y seudoidentidad profesional.' },
      { id: 'u3-boss.6', ty: 'match',
        q: 'Vínculos patológicos: uní cada uno con cómo se ve.',
        pairs: [
          ['Parasitosis', 'Demora el final para que “termine perfectamente bien”'],
          ['Escotomas', 'Puntos ciegos de su propia historia'],
          ['Paralizador', '“Corta las alas”'],
          ['Idealizador', 'Deposita proyectos propios abandonados']
        ],
        x: 'Clave: complot, parasitosis, simbiosis, follow up, escotomas, idealizador, desvalorizador, paralizador.' },
      { id: 'u3-boss.7', ty: 'cls',
        q: '¿Reparación auténtica o seudorreparación?',
        cats: ['Auténtica', 'Seudorreparación'],
        items: [['Sublimación', 0], ['Compulsión de curar', 1], ['Claridad sobre el rol', 0], ['Vuelve terapéutica una situación psicoprofiláctica', 1]],
        x: 'Clave: sublimación y claridad sobre el rol frente a la compulsión de curar.' },
      { id: 'u3-boss.8', ty: 'mc', k: 'case',
        q: 'Una orientadora dice: “no me siento preparada para trabajar con jóvenes con discapacidad; además, me dan mucha lástima”. ¿Qué se le responde?',
        o: [
          '*Que no es más importante la capacitación que ser sensible a la realidad del otro: primero el deseo de estar ahí, y habilitarse desde una posición ética',
          ['Que espere a capacitarse por completo'],
          ['Que la lástima es una buena base para acompañar'],
          ['Que derive siempre a un especialista']
        ],
        x: 'Clave: sensibilidad antes que capacitación, deseo de estar ahí, aprender a mirar.' },
      { id: 'u3-boss.9', ty: 'order',
        q: 'Ordená los tres momentos de la intervención grupal.',
        items: ['Observar al grupo sin perder las individualidades', 'Sentir y “vibrar” con lo que vive un orientado', 'Devolver al grupo lo que se sintió y entendió'],
        x: 'Clave: observar, vibrar, devolver.' },
      { id: 'u3-boss.10', ty: 'mc', star: false,
        q: '¿Qué posición ética cierra la unidad?',
        o: [
          '*Ya no se trata de indicar la profesión: hace falta un compromiso a favor de la superación de las injusticias sociales',
          ['La neutralidad: el orientador no toma posición'],
          ['Dar garantías al joven y a su familia'],
          ['Aconsejar la carrera con más futuro']
        ],
        x: 'Clave: no neutral, sin garantías, esclarece sin aconsejar y conoce su propia ideología.' }
    ],
    box: [
      { ul: [
        '**Las cuatro hipótesis de Bohoslavsky.** → Reactualización de las propias elecciones y “grado de claridad”; el encuadre como meta-Yo; las identificaciones simbióticas; la fantasía de seguir las carreras abandonadas.',
        '★ **¿Qué son la disociación instrumental y el encuadre? ¿Qué riesgos tienen?** → Bleger (disociación porosa) y Berlín (salvavidas); reglas de juego; riesgos: adicción al encuadre y seudoidentidad profesional.',
        '★ **Nombrá y explicá tres vínculos patológicos.** → Complot, parasitosis, simbiosis, follow up, escotomas, idealizador, desvalorizador, paralizador.',
        '★ **Reparación auténtica y seudorreparación.** → Vera Campo; sublimación y claridad sobre el rol frente a la compulsión de curar.',
        '**El rol del orientador según Rocha.** → Sensibilidad antes que capacitación, deseo de estar ahí, aprender a mirar, los tres momentos de la intervención grupal.'
      ] }
    ]
  },

  /* ───────────────────────── GLOSARIO ───────────────────────── */
  terms: {
    encuadre: { w: 'Encuadre', a: 'Bohoslavsky', p: 19, d: '“Un conjunto de reglas de juego”, arbitrario y artificial: una táctica, “el arte de poner orden en las cosas”. Se mantiene fijo para que aparezcan las reglas latentes del entrevistado. Funciona como un salvavidas, pero puede volverse una adicción si no se analiza.' },
    simbiotica: { w: 'Identificación simbiótica', a: 'Bohoslavsky', p: 18, d: 'La forma en que se manifiesta la dificultad de asumir el rol profesional. Aparece en vínculos patológicos: complot, parasitosis, simbiosis, envidia y follow up, escotomas, desvalorizador, idealizador y paralizador.' },
    disociacion: { w: 'Disociación instrumental', a: 'Bohoslavsky', p: 18, d: 'Identificarse con el otro y, a la vez, tomar distancia. Debe ser porosa: “entrar y salir, observar y dejar de observar, conectarse y desconectarse”. Se falla sin disociación (absorbido) o sin identificación (frío).' },
    seudoidentidad_prof: { w: 'Seudoidentidad profesional', a: 'Bohoslavsky', p: 19, d: 'Lo que reemplaza a la identidad cuando se usa un encuadre no esclarecido; por ejemplo, entrevistas de 50 minutos sin pensar si sirven en ese campo.' },
    reparacion: { w: 'Reparación', a: 'Bohoslavsky', p: 19, d: 'Al ayudar a elegir, el orientador intenta reparar los objetos internos ligados a las carreras que dejó. Auténtica (depresiva): sublimación y claridad sobre el rol. Seudorreparación (maníaca, compulsiva o melancólica): por ejemplo, la compulsión de curar.' },
    habilitados: { w: 'Sentirnos habilitados', a: 'Rocha', p: 20, d: 'En lugar de esperar a “estar preparados”, que demora la inclusión: habilitarse desde una posición ética y de respeto. Primero el deseo de estar ahí con ese otro; después, saber más.' },
    aprender_mirar: { w: 'Aprender a mirar', a: 'Rocha', p: 20, d: 'Evitar las miradas científicas, lastimeras, altaneras o esquivas, y buscar un equilibrio: ni muy arriba ni muy abajo, ni muy cerca ni muy lejos.' },
    tres_momentos: { w: 'Tres momentos de la intervención grupal', a: 'Rocha', p: 20, d: 'Observar al grupo sin perder las individualidades; sentir y “vibrar” con lo que vive un orientado; devolver al grupo lo que se sintió y entendió.' }
  }
});
