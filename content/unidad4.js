/* Unidad 4 · ¿Con qué técnicas y recursos trabajamos los orientadores?
   Texto de las tarjetas: resumen, págs. 22 a 27.
   Marcas: ==idea fuerza==, [[término|texto]] abre el glosario, **negrita**. */
OVO.addUnit({
  id: 'u4',
  authors: [

    /* ───────────────────────── LA ENTREVISTA ───────────────────────── */
    {
      id: 'entrevista', name: 'Varios textos de la materia', short: 'Varios textos', ini: 'EN',
      theme: 'La entrevista en OV', emb: 'talk',
      src: 'Lo que dicen los textos sobre la entrevista',
      pre: {
        q: 'Antes de leer, apostá: ¿cuál es la herramienta central de un proceso de OV?',
        o: ['El test de intereses', '*La entrevista y la escucha', 'La guía de carreras'],
        x: 'Las técnicas y la información son auxiliares. Lo vas a ver en este tema.'
      },
      blocks: [
        {
          id: 'ent-1', title: 'La entrevista, según los textos', p: 22,
          cards: [
            [
              { ul: [
                '==La OV sistemática tiene su centro en la entrevista operativa==, en el “aquí, ahora, conmigo”; los tests se planifican caso por caso (López Bonelli).',
                '==La técnica privilegiada es la entrevista, una “investigación conjunta”==; la táctica es el encuadre, que hay que revisar siempre para que no se ritualice (Bohoslavsky).',
                'Las entrevistas operativas se focalizan en elaborar un proyecto o descubrir sus obstáculos. ==En los primeros dos o tres encuentros se escucha, se define el encuadre y se hace un contrato de trabajo==; después se eligen las actividades según los emergentes (Müller).'
              ] }
            ],
            [
              { ul: [
                '==No se fijan de antemano la cantidad de entrevistas ni de técnicas==; hay procesos sin ninguna técnica (Cerrizuela).',
                'El proceso tiene un límite de tiempo y debe llegar a una conclusión, aunque sea seguir pensando (Ferrari).',
                'Un proceso grupal completo va de las entrevistas preliminares al seguimiento (Ciano).'
              ] }
            ]
          ],
          qs: [
            { id: 'ent-1.1', ty: 'mc', tr: 1, c: 0,
              q: '¿Qué lugar tiene la entrevista en la OV?',
              o: [
                '*Es el centro: la técnica privilegiada, una investigación conjunta en el “aquí, ahora, conmigo”',
                ['Es un trámite antes de los tests'],
                ['Solo sirve para dar información'],
                ['Se usa si los tests fallan']
              ],
              x: 'La herramienta central es la entrevista y la escucha.' },
            { id: 'ent-1.2', ty: 'mc', tr: 1, c: 0,
              q: '¿Qué se hace en los primeros dos o tres encuentros?',
              o: [
                '*Se escucha, se define el encuadre y se hace un contrato de trabajo',
                ['Se toman todos los tests'],
                ['Se da la devolución'],
                ['Se elige la carrera']
              ],
              x: 'Primero escuchar y acordar; después, las actividades según los emergentes.' },
            { id: 'ent-1.3', ty: 'mc', tr: 1, c: 1,
              q: '¿Se fija de antemano cuántas entrevistas y técnicas habrá?',
              o: [
                '*No: hay procesos sin ninguna técnica',
                ['Sí: siempre cinco entrevistas y tres tests'],
                ['Sí: lo define el test inicial'],
                ['Depende de lo que pida la familia']
              ],
              x: 'Caso por caso: puede no haber ninguna técnica.' },
            { id: 'ent-1.4', ty: 'mc', tr: 2, c: 1,
              q: '¿Cómo termina un proceso de OV?',
              o: [
                '*Tiene un límite de tiempo y debe llegar a una conclusión, aunque sea seguir pensando',
                ['Cuando el joven está seguro'],
                ['Cuando se terminan los tests'],
                ['No tiene final']
              ],
              x: 'Límite y conclusión, aunque la conclusión sea seguir pensando.' },
            { id: 'ent-1.5', ty: 'mc', tr: 2, c: 0,
              q: '¿Por qué hay que revisar siempre el encuadre?',
              o: [
                '*Para que no se ritualice',
                ['Para cambiarlo en cada entrevista'],
                ['Porque lo pide el joven'],
                ['Para cobrar distinto']
              ],
              x: 'Un encuadre ritualizado deja de servir.' },
            { id: 'ent-1.6', ty: 'spot', tr: 2, c: 0,
              q: 'Una parte está mal. Tocala.',
              s: ['En los primeros encuentros', 'se escucha, se define el encuadre y se hace un contrato de trabajo;', '*después se aplica una batería fija de tests,', 'y el proceso tiene un límite de tiempo.'],
              fix: 'Después se eligen las actividades según los emergentes.',
              x: 'Las técnicas se eligen caso por caso.' },
            { id: 'ent-1.7', ty: 'mc', tr: 2, k: 'idea', c: [0, 1],
              q: 'La Unidad 4 pregunta con qué técnicas y recursos trabajamos. ¿Qué aporta este tema?',
              o: [
                '*Que la herramienta central es la entrevista y la escucha: las técnicas se eligen caso por caso, según los emergentes',
                ['Que la entrevista es un paso previo al test, que es lo central'],
                ['Que cada proceso usa las mismas técnicas'],
                ['Que la información reemplaza a la entrevista']
              ],
              x: 'Entrevista y escucha en el centro; técnicas e información, auxiliares.' }
          ]
        }
      ],
      figu: {
        ideas: [
          'La herramienta central es la entrevista y la escucha.',
          'Entrevista operativa: “aquí, ahora, conmigo”; los tests, caso por caso.',
          'Primero escuchar, definir el encuadre y hacer un contrato de trabajo.',
          'Sin cantidad fija de entrevistas ni de técnicas: hay procesos sin ninguna.',
          'El proceso tiene un límite y llega a una conclusión.'
        ],
        frase: 'La entrevista es una investigación conjunta.',
        ojo: 'El encuadre hay que revisarlo siempre, para que no se ritualice.'
      },
      flash: [
        'La entrevista es una investigación conjunta.',
        'Aquí, ahora, conmigo.',
        'Hay procesos sin ninguna técnica.',
        'Las actividades se eligen según los emergentes.',
        'El proceso llega a una conclusión, aunque sea seguir pensando.'
      ]
    },

    /* ───────────────────────── CERRIZUELA ───────────────────────── */
    {
      id: 'cerrizuela', name: 'Rosa María Cerrizuela', short: 'Cerrizuela', ini: 'RC',
      theme: 'Una invitación a la palabra', emb: 'letter',
      src: '“El quehacer del psicólogo en OV: intervenciones y recursos técnicos”', note: 'Base de las preguntas confirmadas', star: true,
      pre: {
        q: 'Antes de leer, apostá: un consultante dice “vengo por los tests”. ¿Qué hace el orientador?',
        o: ['Le toma los tests y le da el resultado', '*No se queda en el lugar del que sabe: lo invita a hablar', 'Lo deriva a otro profesional'],
        x: 'La OV “no se trata de la oferta de un test sino de una invitación a la palabra”. Lo vas a ver en este tema.'
      },
      blocks: [
        {
          id: 'cer-1', title: 'El consultante y el oráculo', p: 22,
          cards: [
            ['Los consultantes dicen “quiero encontrar mi vocación” o “¿qué carrera me hará feliz?”: ==el adolescente llega como a un oráculo que develará el enigma==. En ese punto tambalean las identificaciones: el deseo puede emerger en busca de su objeto o el sujeto puede ==“alienarse en el deseo del Otro”==, siguiendo el mandato familiar. Con Lacan, la elección se articula con la función paterna, la ley, el deseo y el Ideal del Yo.']
          ],
          qs: [
            { id: 'cer-1.1', ty: 'mc', tr: 1, c: 0,
              q: '¿Cómo llega el adolescente a la consulta?',
              o: [
                '*Como a un oráculo que develará el enigma: “¿qué carrera me hará feliz?”',
                ['Con la carrera ya elegida'],
                ['Sin ninguna expectativa'],
                ['Pidiendo un tratamiento']
              ],
              x: 'Espera que alguien revele la respuesta.' },
            { id: 'cer-1.2', ty: 'mc', tr: 1, c: 0,
              q: 'Cuando tambalean las identificaciones, ¿qué puede pasar?',
              o: [
                '*Que el deseo emerja en busca de su objeto, o que el sujeto se aliene en el deseo del Otro, siguiendo el mandato familiar',
                ['Que elija sin conflicto'],
                ['Que necesite un test'],
                ['Nada: las identificaciones no influyen']
              ],
              x: 'Dos caminos: el deseo propio o el deseo del Otro.' },
            { id: 'cer-1.3', ty: 'mc', tr: 2, c: 0,
              q: '¿Con qué se articula la elección, en esta lectura?',
              o: [
                '*Con la función paterna, la ley, el deseo y el Ideal del Yo',
                ['Con las aptitudes y los intereses'],
                ['Con la oferta y la demanda'],
                ['Con el azar']
              ],
              x: 'Una lectura psicoanalítica de la elección.' }
          ]
        },
        {
          id: 'cer-2', title: 'La intervención psicológica', p: 22,
          cards: [
            ['El campo de la OV tiene ==una dimensión subjetiva (quien elige) y una social (los objetos a elegir y el contexto)==. Con Rascovan, distingue intervenciones psicológicas, pedagógicas y sociológicas.'],
            ['La [[intervencion_psi|intervención psicológica]] explora las identificaciones, elabora los conflictos que traban la decisión y analiza cómo el sujeto ve la realidad social: busca ==“descifrar, en el marco de una relación transferencial, el enigma de cada sujeto”==. Su cátedra adhiere a la modalidad clínica con orientación psicoanalítica.']
          ],
          qs: [
            { id: 'cer-2.1', ty: 'mc', tr: 1, c: 0,
              q: '¿Qué dos dimensiones tiene el campo de la OV?',
              o: [
                '*Una subjetiva (quien elige) y una social (los objetos a elegir y el contexto)',
                ['Una teórica y una práctica'],
                ['Una individual y una grupal'],
                ['Una actuarial y una clínica']
              ],
              x: 'Quien elige, y qué y dónde elige.' },
            { id: 'cer-2.2', ty: 'mc', tr: 1, c: 1,
              q: '¿Qué busca la intervención psicológica?',
              o: [
                '*Descifrar, en el marco de una relación transferencial, el enigma de cada sujeto',
                ['Medir aptitudes'],
                ['Informar sobre carreras'],
                ['Corregir la conducta']
              ],
              x: 'El enigma de cada uno, en transferencia.' },
            { id: 'cer-2.3', ty: 'multi', tr: 2, c: 1,
              q: '¿Qué hace la intervención psicológica?',
              o: ['*Explora las identificaciones', '*Elabora los conflictos que traban la decisión', '*Analiza cómo el sujeto ve la realidad social', ['Dictamina la carrera adecuada'], ['Compara puntajes con baremos']],
              x: 'Identificaciones, conflictos y mirada sobre la realidad social.' },
            { id: 'cer-2.4', ty: 'mc', tr: 2, c: 0,
              q: '¿Qué tipos de intervención se distinguen?',
              o: [
                '*Psicológicas, pedagógicas y sociológicas',
                ['Individuales y grupales'],
                ['Actuariales y clínicas'],
                ['Proyectivas y psicométricas']
              ],
              x: 'La psicológica es una de tres.' }
          ]
        },
        {
          id: 'cer-3', title: 'Actuarial y clínica, y la ética de las técnicas', p: 22,
          cards: [
            ['La orientación profesional clásica buscaba ==“el mejor hombre en el lugar correcto”== (Baumgarten y Tramer), con tests como el Dominó, el WAIS o WISC, el DAT o el Kuder, ==desconociendo la historia del sujeto==.'],
            [
              'Bohoslavsky “revolucionó” ese orden con la entrevista: ==si su material no alcanza, se usan técnicas que corroboren, rectifiquen o amplíen los datos==. Hay un componente ético:',
              { quote: 'Evitar el ideal de universalidad dejando fuera el uno por uno, la singularidad.' },
              '==Las técnicas son un recurso dentro de una estrategia de OV, no un proceso de evaluación psicológica.=='
            ]
          ],
          qs: [
            { id: 'cer-3.1', ty: 'mc', tr: 1, c: 0,
              q: '¿Qué buscaba la orientación profesional clásica?',
              o: [
                '*“El mejor hombre en el lugar correcto”, con tests y desconociendo la historia del sujeto',
                ['Escuchar quién elige y cómo'],
                ['Una invitación a la palabra'],
                ['Acompañar un proceso a lo largo de la vida']
              ],
              x: 'El modelo actuarial: ubicar a cada uno según sus puntajes.' },
            { id: 'cer-3.2', ty: 'mc', tr: 1, c: 1,
              q: 'Si el material de la entrevista no alcanza, ¿para qué se usan las técnicas?',
              o: [
                '*Para corroborar, rectificar o ampliar los datos',
                ['Para reemplazar la entrevista'],
                ['Para dar el resultado final'],
                ['Para evaluar la inteligencia']
              ],
              x: 'Complementan la entrevista: corroboran, rectifican o amplían.' },
            { id: 'cer-3.3', ty: 'mc', tr: 1, c: 1,
              q: '¿Qué son las técnicas en OV?',
              o: [
                '*Un recurso dentro de una estrategia de OV, no un proceso de evaluación psicológica',
                ['Un proceso de evaluación psicológica'],
                ['El centro del proceso'],
                ['Un trámite obligatorio']
              ],
              x: 'Recurso dentro de una estrategia.' },
            { id: 'cer-3.4', ty: 'cloze', tr: 2, c: 1,
              q: 'Completá el componente ético.',
              text: 'Hay que evitar el ideal de {0} dejando fuera {1}, la {2}.',
              b: [['*universalidad', 'singularidad', 'neutralidad'], ['*el uno por uno', 'al grupo', 'a la familia'], ['*singularidad', 'universalidad', 'objetividad']],
              x: 'La ética de las técnicas: respetar el uno por uno.' },
            { id: 'cer-3.5', ty: 'mc', tr: 2, c: 0,
              q: '¿Qué desconocían los tests de la orientación profesional clásica?',
              o: ['*La historia del sujeto', ['Las aptitudes'], ['Los intereses'], ['La inteligencia']],
              x: 'Medían, pero no escuchaban una historia.' }
          ]
        },
        {
          id: 'cer-4', title: 'Técnicas proyectivas específicas de OV', star: true, p: 23,
          cards: [
            [
              { ul: [
                '**El Explorador** (Bohoslavsky): un viaje imaginario.',
                '**Realidad Ocupacional o R.O.** (Bohoslavsky): trabaja con tarjetas.',
                '**Visión de Futuro** (Gelvan de Veinsten): un dibujo.',
                '**El Cartero** (Jozami) y **Ciudad Imaginaria**.'
              ] },
              'Tienen ==fundamento psicoanalítico== y están ==estandarizadas en consigna, procedimiento, pautas de interpretación y material==.'
            ]
          ],
          qs: [
            { id: 'cer-4.1', ty: 'match', tr: 1, c: 0,
              q: 'Uní cada técnica con su recurso.',
              pairs: [
                ['El Explorador', 'Un viaje imaginario'],
                ['Realidad Ocupacional (R.O.)', 'Tarjetas'],
                ['Visión de Futuro', 'Un dibujo']
              ],
              x: 'Viaje, tarjetas y dibujo: tres soportes para proyectar.' },
            { id: 'cer-4.2', ty: 'mc', tr: 1, c: 0,
              q: '¿Qué tienen en común las técnicas proyectivas específicas de OV?',
              o: [
                '*Fundamento psicoanalítico, y están estandarizadas en consigna, procedimiento, pautas de interpretación y material',
                ['Comparan las respuestas con baremos'],
                ['No tienen consigna'],
                ['Las puede aplicar cualquiera']
              ],
              x: 'Psicoanálisis y estandarización.' },
            { id: 'cer-4.3', ty: 'mc', tr: 2, c: 0,
              q: '¿Cuál de estas es una técnica proyectiva específica de OV?',
              o: ['*El Cartero', ['El DAT', 'Es un test psicométrico de aptitudes.'], ['El Kuder', 'Es psicométrico: mide preferencias.'], ['El WAIS', 'Es un test de inteligencia.']],
              x: 'El Explorador, R.O., Visión de Futuro, El Cartero y Ciudad Imaginaria.' }
          ]
        },
        {
          id: 'cer-5', title: 'Qué es proyectar', star: true, p: 23,
          cards: [
            ['==Proyectar no es el mecanismo de defensa==, sino [[proyectar|“lanzar hacia adelante, depositar en el otro, exteriorizar la realidad interna”]]. En un test de aptitudes hay una respuesta correcta; ==en una técnica proyectiva hay libertad de respuesta== y “la primera idea que viene a la mente es la correcta”.'],
            ['Lo manifiesto (dibujos, cartas, viajes) permite escuchar ==“la otra escena”: miedos, fantasías, ideales y conflictos==. La consigna es una demanda del orientador y puede producir angustia o bloqueo (“yo no sé dibujar”).']
          ],
          qs: [
            { id: 'cer-5.1', ty: 'mc', tr: 1, c: 0, def: true,
              q: '¿Qué es proyectar, en las técnicas proyectivas?',
              o: [
                '*Lanzar hacia adelante, depositar en el otro, exteriorizar la realidad interna',
                ['El mecanismo de defensa', 'Justamente no es eso.'],
                ['Planificar el futuro'],
                ['Responder correctamente']
              ],
              x: '“Lanzar hacia adelante, depositar en el otro, exteriorizar la realidad interna.”' },
            { id: 'cer-5.2', ty: 'cls', tr: 1, c: 0,
              q: '¿Test de aptitudes o técnica proyectiva?',
              cats: ['Test de aptitudes', 'Técnica proyectiva'],
              items: [['Hay una respuesta correcta', 0], ['Hay libertad de respuesta', 1], ['“La primera idea que viene a la mente es la correcta”', 1], ['Se puede contestar bien o mal', 0]],
              x: 'En la proyectiva no hay respuesta correcta: vale la primera idea.' },
            { id: 'cer-5.3', ty: 'mc', tr: 1, c: 1,
              q: '¿Qué permite escuchar lo manifiesto (dibujos, cartas, viajes)?',
              o: [
                '*“La otra escena”: miedos, fantasías, ideales y conflictos',
                ['Las aptitudes'],
                ['La inteligencia'],
                ['Cuánto sabe de carreras']
              ],
              x: 'Por debajo de lo manifiesto, la otra escena.' },
            { id: 'cer-5.4', ty: 'mc', tr: 2, c: 1, k: 'case',
              q: 'Frente a la consigna de dibujar, una joven dice: “yo no sé dibujar”. ¿Qué muestra?',
              o: [
                '*Que la consigna es una demanda del orientador y puede producir angustia o bloqueo',
                ['Que no tiene aptitudes artísticas'],
                ['Que la técnica está mal aplicada'],
                ['Que necesita un test de aptitudes']
              ],
              x: 'La consigna también es una demanda: hay que escuchar lo que genera.' }
          ]
        },
        {
          id: 'cer-6', title: 'La posición del orientador', p: 23,
          cards: [
            [
              { ul: [
                'Con los “re-textos” que produce en las técnicas, ==el sujeto construye su propio texto== (Jozami); el orientador le devuelve su propio saber.',
                'Invita a interrogar los dichos de la familia, los docentes, los pares y el “Otro de la época”: prejuicios y representaciones sobre carreras, éxito y fracaso.'
              ] }
            ],
            [
              { ul: [
                '==El motor del proceso es la transferencia.== El consultante pide “dígame qué hacer” o “vengo por los tests”, pero ==el orientador no debe quedar en el lugar de [[ssa|Sujeto Supuesto Saber]]==.',
                'Con Gerez Ambertín: una escucha que se queda en lo manifiesto se entrampa en los soportes idealizantes del Yo Ideal, que son mortíferos, y vuelve al orientador omnipotente. ==Hay que ubicarse del lado del Ideal del Yo==: escuchar, renunciar al poder, aceptar las propias limitaciones.'
              ] }
            ]
          ],
          qs: [
            { id: 'cer-6.1', ty: 'mc', tr: 1, c: 0,
              q: '¿Qué le devuelve el orientador al sujeto?',
              o: [
                '*Su propio saber: con los “re-textos” que produce, el sujeto construye su propio texto',
                ['El resultado de los tests'],
                ['La carrera adecuada'],
                ['Una interpretación cerrada']
              ],
              x: 'El saber es del sujeto.' },
            { id: 'cer-6.2', ty: 'mc', tr: 1, c: 1,
              q: 'El consultante pide “dígame qué hacer”. ¿Qué lugar no debe ocupar el orientador?',
              o: [
                '*El de Sujeto Supuesto Saber',
                ['El de quien escucha'],
                ['El de quien invita a la palabra'],
                ['El de quien acepta sus limitaciones']
              ],
              x: 'La transferencia es el motor, pero el orientador no se queda en el lugar del que sabe.' },
            { id: 'cer-6.3', ty: 'mc', tr: 1, c: 1,
              q: '¿Qué pasa con una escucha que se queda en lo manifiesto?',
              o: [
                '*Se entrampa en los soportes idealizantes del Yo Ideal y vuelve al orientador omnipotente',
                ['Es la más objetiva'],
                ['Permite escuchar la otra escena'],
                ['Evita la transferencia']
              ],
              x: 'Quedarse en lo manifiesto infla al orientador.' },
            { id: 'cer-6.4', ty: 'cls', tr: 2, c: 1,
              q: '¿Del lado del Yo Ideal o del Ideal del Yo?',
              cats: ['Yo Ideal', 'Ideal del Yo'],
              items: [['Soportes idealizantes, mortíferos', 0], ['Orientador omnipotente', 0], ['Escuchar y renunciar al poder', 1], ['Aceptar las propias limitaciones', 1]],
              x: 'El orientador se ubica del lado del Ideal del Yo.' },
            { id: 'cer-6.5', ty: 'mc', tr: 2, c: 0,
              q: '¿A qué invita el orientador?',
              o: [
                '*A interrogar los dichos de la familia, los docentes, los pares y el “Otro de la época”',
                ['A obedecer a la familia'],
                ['A ignorar lo que dicen los demás'],
                ['A seguir la carrera de moda']
              ],
              x: 'Prejuicios y representaciones sobre carreras, éxito y fracaso.' },
            { id: 'cer-6.6', ty: 'mc', tr: 2, c: 1,
              q: '¿Cuál es el motor del proceso?',
              o: ['*La transferencia', ['El test'], ['La información'], ['El encuadre']],
              x: 'La transferencia mueve el proceso.' }
          ]
        },
        {
          id: 'cer-7', title: 'Disparadores e invitación a la palabra', p: 23,
          cards: [
            ['Chistes, historietas, collages o juegos funcionan como [[disparadores|técnicas de disparadores]] (Jozami): un material que ==“pro-voca” y pone a hablar al sujeto==, sin consigna ni pautas estandarizadas. Las propias proyectivas pueden usarse así.'],
            ['La OV ==“no se trata de la oferta de un test sino de una invitación a la palabra”==: no promete el nombre de una carrera, sino que propicia que el sujeto se pregunte por lo que le hace enigma (“¿qué desea el Otro de mí?”). Cada encuentro es “una ocasión”.']
          ],
          qs: [
            { id: 'cer-7.1', ty: 'mc', tr: 1, c: 0,
              q: '¿Qué son las técnicas de disparadores?',
              o: [
                '*Materiales (chistes, historietas, collages, juegos) que “pro-vocan” y ponen a hablar al sujeto, sin consigna ni pautas estandarizadas',
                ['Tests estandarizados'],
                ['Láminas proyectivas'],
                ['Guías de carreras']
              ],
              x: 'Un material que pro-voca.' },
            { id: 'cer-7.2', ty: 'mc', tr: 1, c: 1,
              q: '“La OV no se trata de la oferta de un test sino de…”',
              o: ['*una invitación a la palabra', ['una evaluación psicológica'], ['la información sobre carreras'], ['un diagnóstico']],
              x: 'Una invitación a la palabra: la frase para cerrar la respuesta sobre técnicas.' },
            { id: 'cer-7.3', ty: 'spot', tr: 2, c: [0, 1],
              q: 'Una parte está mal. Tocala.',
              s: ['Las técnicas de disparadores', '*tienen consigna y pautas estandarizadas,', 'y hasta las proyectivas pueden usarse así:', 'la OV es una invitación a la palabra.'],
              fix: 'Funcionan sin consigna ni pautas estandarizadas.',
              x: 'Disparadores: material que pone a hablar, sin estandarizar.' },
            { id: 'cer-7.4', ty: 'mc', tr: 2, c: 1,
              q: '¿Qué promete la OV?',
              o: [
                '*No el nombre de una carrera, sino que el sujeto se pregunte por lo que le hace enigma',
                ['El nombre de la carrera adecuada'],
                ['La felicidad profesional'],
                ['Un resultado objetivo']
              ],
              x: '“¿Qué desea el Otro de mí?”: cada encuentro es una ocasión.' },
            { id: 'cer-7.5', ty: 'mc', tr: 2, k: 'idea', c: [0, 1],
              q: 'La Unidad 4 pregunta con qué técnicas y recursos trabajamos. ¿Qué aporta este tema?',
              o: [
                '*Que las técnicas son recursos dentro de una estrategia: abren la palabra, y el orientador no ocupa el lugar de quien sabe',
                ['Que las técnicas dan el nombre de la carrera'],
                ['Que la OV es una evaluación psicológica'],
                ['Que la técnica reemplaza a la escucha']
              ],
              x: 'Técnicas auxiliares, al servicio de la palabra.' }
          ]
        }
      ],
      figu: {
        ideas: [
          'El adolescente llega como a un oráculo: el orientador no ocupa el lugar de Sujeto Supuesto Saber.',
          'La intervención psicológica descifra, en transferencia, el enigma de cada sujeto.',
          'Las técnicas corroboran, rectifican o amplían: son un recurso, no una evaluación.',
          'Proyectar: lanzar hacia adelante, exteriorizar la realidad interna.',
          'La OV es una invitación a la palabra.'
        ],
        frase: 'No se trata de la oferta de un test sino de una invitación a la palabra.',
        ojo: 'Proyectar, en estas técnicas, no es el mecanismo de defensa.'
      },
      flash: [
        'El adolescente llega como a un oráculo.',
        'Descifrar el enigma de cada sujeto.',
        'Las técnicas corroboran, rectifican o amplían los datos.',
        'La primera idea que viene a la mente es la correcta.',
        'Un material que pro-voca.',
        'Una invitación a la palabra.',
        'El orientador no debe quedar como Sujeto Supuesto Saber.'
      ]
    },

    /* ───────────────────────── MÜLLER ───────────────────────── */
    {
      id: 'muller', name: 'Marina Müller', short: 'Müller', ini: 'MM',
      theme: 'Herramientas, no talismanes', emb: 'wrench',
      src: 'Descubrir el camino, cap. II', note: 'Base de las preguntas confirmadas', star: true,
      pre: {
        q: 'Antes de leer, apostá: ¿qué importa más, la técnica que se elige o el uso que se hace de ella?',
        o: ['La técnica: cada una tiene su poder', '*El uso que se hace de ella', 'Ninguna de las dos'],
        x: 'Las técnicas “son sólo herramientas”, no talismanes. Lo vas a ver en este tema.'
      },
      blocks: [
        {
          id: 'mul-1', title: 'Herramientas, no talismanes', star: true, p: 24,
          cards: [
            [
              'Las técnicas ==“son sólo herramientas al servicio de la O.V.”, no [[talismanes|talismanes]]== que resuelven mágicamente la problemática. Si el orientador las usa para calmar su ansiedad, se vuelven ==“escudos o corazas”== que obturan el diálogo, o “fetiches” del verdadero conocimiento.',
              { quote: 'Las técnicas han de situarse al servicio del ser humano y no el ser humano al servicio de las técnicas.' }
            ],
            [
              { ul: [
                '**[[transicional|Espacio transicional]]** (Winnicott): las propuestas ocupan un lugar intermedio entre orientado y orientador. ==No importa la técnica sino el uso que se hace de ella==, tolerando la paradoja y la ambigüedad.',
                '==La persona del orientador es su principal herramienta==, su “caja de resonancia”: por eso necesita formación, supervisión y trabajo personal. “Con cada orientado, nos des-orientamos y nos reorientamos.”'
              ] }
            ],
            ['**Por qué usar recursos auxiliares:** un encuadre solo verbal, al modo psicoanalítico, hace casi imposible una OV breve y genera ansiedad persecutoria en quien no vino a analizarse. ==En una consulta breve y focalizada, los recursos facilitan.==']
          ],
          qs: [
            { id: 'mul-1.1', ty: 'mc', tr: 1, c: 0,
              q: '¿Qué pasa si el orientador usa las técnicas para calmar su ansiedad?',
              o: [
                '*Se vuelven escudos o corazas que obturan el diálogo, o fetiches del verdadero conocimiento',
                ['Funcionan mejor'],
                ['El orientado se tranquiliza'],
                ['Nada: la técnica es neutral']
              ],
              x: 'Herramientas, no talismanes.' },
            { id: 'mul-1.2', ty: 'mc', tr: 1, c: 1,
              q: 'Si las técnicas son un espacio transicional, ¿qué importa?',
              o: [
                '*No la técnica, sino el uso que se hace de ella',
                ['Elegir la técnica correcta'],
                ['Que esté estandarizada'],
                ['Que sea nueva']
              ],
              x: 'Un lugar intermedio entre orientado y orientador; importa el uso.' },
            { id: 'mul-1.3', ty: 'mc', tr: 1, c: 2,
              q: '¿Por qué usar recursos auxiliares en OV?',
              o: [
                '*Porque un encuadre solo verbal hace casi imposible una OV breve y genera ansiedad persecutoria en quien no vino a analizarse',
                ['Porque la entrevista no sirve'],
                ['Porque dan el resultado'],
                ['Porque son más baratos']
              ],
              x: 'En una consulta breve y focalizada, los recursos facilitan.' },
            { id: 'mul-1.4', ty: 'cloze', tr: 2, c: 0,
              q: 'Completá la frase.',
              text: 'Las técnicas han de situarse al servicio del {0} y no el ser humano al servicio de {1}.',
              b: [['*ser humano', 'orientador', 'test'], ['*las técnicas', 'la familia', 'la información']],
              x: 'La frase para cerrar la respuesta sobre el rol de las técnicas.' },
            { id: 'mul-1.5', ty: 'mc', tr: 2, c: 1,
              q: '¿Cuál es la principal herramienta del orientador?',
              o: [
                '*Su propia persona, su “caja de resonancia”: por eso necesita formación, supervisión y trabajo personal',
                ['El test más completo'],
                ['La guía de carreras'],
                ['El encuadre']
              ],
              x: '“Con cada orientado, nos des-orientamos y nos reorientamos.”' },
            { id: 'mul-1.6', ty: 'mc', tr: 2, c: 0,
              q: 'Usar una técnica como talismán, ¿qué es?',
              o: [
                '*Creer que resuelve mágicamente la problemática',
                ['Usarla como amuleto de buena suerte en la consulta'],
                ['Elegirla según los emergentes'],
                ['Usarla en grupo']
              ],
              x: 'Ninguna técnica resuelve sola la elección.' },
            { id: 'mul-1.7', ty: 'mc', tr: 2, k: 'idea', c: [0, 1],
              q: 'La Unidad 4 pregunta con qué técnicas y recursos trabajamos. ¿Qué aporta este tema?',
              o: [
                '*Que las técnicas son herramientas al servicio del ser humano: importa el uso, y la principal herramienta es la persona del orientador',
                ['Que hay una técnica correcta para cada caso'],
                ['Que las técnicas resuelven mágicamente la elección'],
                ['Que conviene evitar siempre las psicométricas', 'No hay que demonizarlas ni idealizarlas.']
              ],
              x: 'Herramientas, no talismanes; sirven si abren la palabra.' }
          ]
        },
        {
          id: 'mul-2', title: 'Familias de técnicas (1)', star: true, p: 24,
          cards: [
            [
              { rows: [
                { a: 'Psicodramáticas', c: 'Psicoanálisis y acción dramática como “como si” simbólico (no acting out).', d: 'Escenas cotidianas, del futuro, temidas o del pasado; cambio de roles; soliloquio; dramatizar la indecisión; role playing de búsqueda de empleo.' },
                { a: 'Ensueño dirigido', c: 'Desoille: imágenes simbólico-dramáticas que se elaboran asociativamente, como un sueño.', d: 'Bajar una escalera, el castillo, la montaña, el bosque, el espejo, la llave, el laberinto.' },
                { a: 'Gestálticas', c: 'El “darse cuenta” en el aquí y ahora: qué hacés, qué sentís, qué querés, qué evitás.', d: 'El lazarillo y el ciego, las cajas, la semilla, collages, historietas, autorretrato, proyecto de vida.' }
              ] }
            ],
            [
              { rows: [
                { a: 'Multimediales', c: 'Uso crítico de la imagen y el sonido.', d: 'Películas para debatir, producción de videos, “Mi currículum” imaginado a futuro.' },
                { a: 'Informáticas', c: 'Informan, pero “no resuelven el problema de la elección”.', d: 'Programas computarizados (riesgos: sobrevalorarlos, reemplazar al orientador, aislar).' },
                { a: 'Recursos informativos', c: 'Hay que conocer las opciones, pero ese conocimiento “nunca es totalmente objetivo”.', d: 'Guías, visitas, entrevistas a profesionales, R.O. adaptada, avisos clasificados, collage “las carreras y yo”.' }
              ] }
            ]
          ],
          qs: [
            { id: 'mul-2.1', ty: 'match', tr: 1, c: 0,
              q: 'Uní cada familia con su fundamento.',
              pairs: [
                ['Psicodramáticas', 'Acción dramática como “como si” simbólico'],
                ['Ensueño dirigido', 'Imágenes simbólico-dramáticas que se elaboran como un sueño'],
                ['Gestálticas', 'El “darse cuenta” en el aquí y ahora']
              ],
              x: 'Dramatizar, soñar despierto, darse cuenta.' },
            { id: 'mul-2.2', ty: 'match', tr: 1, c: 1,
              q: 'Uní cada familia con su fundamento.',
              pairs: [
                ['Multimediales', 'Uso crítico de la imagen y el sonido'],
                ['Informáticas', 'Informan, pero no resuelven el problema de la elección'],
                ['Recursos informativos', 'Conocer las opciones, aunque nunca es totalmente objetivo']
              ],
              x: 'Imagen y sonido, programas e información.' },
            { id: 'mul-2.3', ty: 'cls', tr: 2, c: 0,
              q: '¿A qué familia pertenece cada ejemplo?',
              cats: ['Psicodramáticas', 'Ensueño dirigido', 'Gestálticas'],
              items: [['Dramatizar la indecisión', 0], ['Role playing de búsqueda de empleo', 0], ['Bajar una escalera', 1], ['El laberinto', 1], ['El lazarillo y el ciego', 2], ['La semilla', 2]],
              x: 'Ejemplos para nombrar si te piden un grupo de técnicas.' },
            { id: 'mul-2.4', ty: 'mc', tr: 2, c: 1,
              q: '¿Qué riesgos tienen los programas informáticos?',
              o: ['*Sobrevalorarlos, reemplazar al orientador y aislar', ['Que no informan nada'], ['Que son caros'], ['Ninguno']],
              x: 'Informan, pero no resuelven el problema de la elección.' },
            { id: 'mul-2.5', ty: 'mc', tr: 2, c: 0,
              q: 'En las técnicas psicodramáticas, ¿qué es la acción dramática?',
              o: ['*Un “como si” simbólico, no un acting out', ['Un acting out'], ['Una actuación para un público'], ['Un test de personalidad']],
              x: 'Dramatizar es simbolizar, no actuar sin pensar.' },
            { id: 'mul-2.6', ty: 'cls', tr: 2, c: 1,
              q: '¿A qué familia pertenece cada ejemplo?',
              cats: ['Multimediales', 'Informáticas', 'Informativas'],
              items: [['Películas para debatir', 0], ['“Mi currículum” imaginado a futuro', 0], ['Programas computarizados', 1], ['Visitas y entrevistas a profesionales', 2], ['Avisos clasificados', 2]],
              x: 'Imagen y sonido; programas; guías, visitas y avisos.' }
          ]
        },
        {
          id: 'mul-3', title: 'Familias de técnicas (2): proyectivas y psicométricas', star: true, p: 24,
          cards: [
            [
              { rows: [
                { a: 'Proyectivas', c: 'Estímulos poco estructurados con consignas estandarizadas; solo profesionales habilitados, con supervisión.', d: 'Gráfico-verbales (Pareja educativa, Técnica del Vínculo Objetal, Visión del futuro, Figura Humana); verbales (frases incompletas, desiderativo, autobiografía vocacional); con láminas (Rorschach, TAT, Phillipson: solo especialistas).' },
                { a: 'Psicométricas', c: 'Comparan respuestas con baremos; se leen clínicamente, y el “error”, como acto fallido.', d: 'DAT (aptitudes), Wechsler (inteligencia), Kuder (preferencias), MMPI (personalidad).' }
              ] }
            ],
            ['Las proyectivas ==movilizan fantasías en los dos lados==: el orientador puede fantasear con dominar o “robarle” información al consultante, y el orientado, con quedar “a merced” o “vacío”. ==Son útiles en conflictos serios y en reorientaciones después de elecciones fallidas.=='],
            ['==A las psicométricas no hay que demonizarlas ni idealizarlas==: sus baremos suelen ser de otras latitudes y épocas, y los resultados se afectan por la situación de examen y la transferencia; a veces sirven para un diagnóstico diferencial o para proyectos de alta exigencia.']
          ],
          qs: [
            { id: 'mul-3.1', ty: 'mc', tr: 1, c: 0,
              q: '¿Quiénes pueden aplicar técnicas proyectivas?',
              o: [
                '*Solo profesionales habilitados, con supervisión',
                ['Cualquier docente'],
                ['El propio orientado'],
                ['Solo especialistas en láminas', 'Eso vale para las técnicas con láminas (Rorschach, TAT, Phillipson).']
              ],
              x: 'Profesionales habilitados y con supervisión.' },
            { id: 'mul-3.2', ty: 'mc', tr: 1, c: 1,
              q: '¿Cuándo son útiles las técnicas proyectivas?',
              o: [
                '*En conflictos serios y en reorientaciones después de elecciones fallidas',
                ['Siempre, en todo proceso'],
                ['Solo con adultos mayores'],
                ['Para medir la inteligencia']
              ],
              x: 'Conflictos serios y reorientaciones.' },
            { id: 'mul-3.3', ty: 'mc', tr: 1, c: 2,
              q: '¿Qué postura se propone ante las psicométricas?',
              o: ['*No demonizarlas ni idealizarlas', ['Rechazarlas siempre'], ['Usarlas como centro del proceso'], ['Aplicarlas a todos los consultantes']],
              x: 'Ni demonizar ni idealizar: leerlas con cuidado.' },
            { id: 'mul-3.4', ty: 'cls', tr: 2, c: 0,
              q: '¿Proyectiva o psicométrica?',
              cats: ['Proyectiva', 'Psicométrica'],
              items: [['Frases incompletas', 0], ['DAT', 1], ['Desiderativo', 0], ['Kuder', 1], ['Figura Humana', 0], ['MMPI', 1]],
              x: 'Estímulos poco estructurados frente a respuestas comparadas con baremos.' },
            { id: 'mul-3.5', ty: 'mc', tr: 2, c: 1,
              q: '¿Qué fantasías movilizan las proyectivas?',
              o: [
                '*En el orientador, dominar o “robarle” información; en el orientado, quedar “a merced” o “vacío”',
                ['Solo en el orientado'],
                ['Ninguna: son objetivas'],
                ['Fantasías de éxito profesional']
              ],
              x: 'Movilizan fantasías en los dos lados.' },
            { id: 'mul-3.6', ty: 'mc', tr: 2, c: 2,
              q: '¿Por qué hay que leer con cuidado los resultados psicométricos?',
              o: [
                '*Porque sus baremos suelen ser de otras latitudes y épocas, y los resultados se afectan por la situación de examen y la transferencia',
                ['Porque siempre son falsos'],
                ['Porque no tienen baremos'],
                ['Porque son proyectivos']
              ],
              x: 'Baremos ajenos, situación de examen y transferencia.' },
            { id: 'mul-3.7', ty: 'mc', tr: 2, c: 0,
              q: 'Si las psicométricas se leen clínicamente, ¿cómo se lee el “error”?',
              o: ['*Como acto fallido', ['Como falta de aptitud'], ['Como trampa'], ['No se lee']],
              x: 'Lectura clínica: el error dice algo.' },
            { id: 'mul-3.8', ty: 'mc', tr: 2, c: 2,
              q: '¿Para qué sirven a veces las psicométricas?',
              o: ['*Para un diagnóstico diferencial o para proyectos de alta exigencia', ['Para decidir la carrera'], ['Para reemplazar la entrevista'], ['Para nada']],
              x: 'A veces sirven, sin idealizarlas.' }
          ]
        },
        {
          id: 'mul-4', title: 'La R.O. paso a paso', star: true, p: 25,
          cards: [
            ['**Materiales.** Un mazo de tarjetas, cada una con el nombre de una carrera de la zona (universidades e institutos terciarios), sacado de una guía actualizada; también pueden incluirse ocupaciones que no requieren estudios. ==El mazo se adapta a la población==: opciones de secundario, oficios o cursos para alumnos de primaria, y alternativas no profesionales para adultos.'],
            [
              '**Consigna, por etapas.** Se le pide al orientado que:',
              { ol: [
                'Agrupe las tarjetas en conjuntos que tengan relación entre sí.',
                'Le ponga un nombre a cada conjunto.',
                'Describa a las personas que se dedican a esas ocupaciones.',
                'Diga cómo viven y qué valoran.',
                'Seleccione las que elegiría para informarse más.',
                'Defina las más afines a sus preferencias y elija las que más le gustan.'
              ] },
              'Después se conversa: qué sabe de esas opciones, qué le gustaría saber, cómo conseguir esa información y cómo se vería estudiando o trabajando en eso.'
            ],
            ['**Tiempo y grupo.** Lleva ==al menos dos encuentros==. En grupo, un mazo cada cinco integrantes como máximo; ==las etapas 5 y 6 son individuales==, se anotan y después se comparten.'],
            ['**Qué se escucha** (lectura armada con los textos): cómo agrupa y nombra (imágenes ocupacionales, prejuicios, el “Otro de la época”); cómo describe a quienes ejercen (identificaciones y estereotipos); ==lo que deja afuera (el duelo)==, y lo que no sabe (la información que falta buscar, que nunca es del todo objetiva).']
          ],
          qs: [
            { id: 'mul-4.1', ty: 'order', tr: 1, c: 1,
              q: 'Ordená la consigna de la R.O.',
              items: ['Agrupar las tarjetas', 'Ponerle nombre a cada conjunto', 'Describir a las personas que se dedican a eso', 'Decir cómo viven y qué valoran', 'Seleccionar las que elegiría para informarse más', 'Elegir las que más le gustan'],
              x: 'Seis etapas: agrupar, nombrar, describir, cómo viven, seleccionar, elegir.' },
            { id: 'mul-4.2', ty: 'mc', tr: 1, c: 0,
              q: '¿Qué tiene cada tarjeta del mazo?',
              o: [
                '*El nombre de una carrera de la zona (o una ocupación), sacado de una guía actualizada',
                ['Una lámina para interpretar'],
                ['Una pregunta de un test'],
                ['La foto de un profesional']
              ],
              x: 'Carreras y ocupaciones reales de la zona.' },
            { id: 'mul-4.3', ty: 'mc', tr: 1, c: 2,
              q: '¿Cuánto lleva la R.O. y cómo se trabaja en grupo?',
              o: [
                '*Al menos dos encuentros; en grupo, un mazo cada cinco como máximo, y las etapas 5 y 6 son individuales',
                ['Una sola entrevista, todo en grupo'],
                ['Diez encuentros, un mazo por persona'],
                ['Un encuentro, todo individual']
              ],
              x: 'Tiempo y grupo: dos encuentros, un mazo cada cinco, etapas 5 y 6 individuales.' },
            { id: 'mul-4.4', ty: 'match', tr: 2, c: 3,
              q: 'Qué se escucha en la R.O.: uní cada momento con lo que muestra.',
              pairs: [
                ['Cómo agrupa y nombra', 'Imágenes ocupacionales, prejuicios, el “Otro de la época”'],
                ['Cómo describe a quienes ejercen', 'Identificaciones y estereotipos'],
                ['Lo que deja afuera', 'El duelo'],
                ['Lo que no sabe', 'La información que falta buscar']
              ],
              x: 'Lo que el joven sabe y lo que proyecta, a la vez.' },
            { id: 'mul-4.5', ty: 'mc', tr: 2, c: 0, k: 'case',
              q: 'Vas a usar la R.O. con alumnos de primaria. ¿Qué cambiás?',
              o: [
                '*El mazo: opciones de secundario, oficios o cursos',
                ['Nada: el mazo es el mismo'],
                ['La consigna: sin etapas'],
                ['No se puede usar con ellos']
              ],
              x: 'El mazo se adapta a la población.' },
            { id: 'mul-4.6', ty: 'mc', tr: 2, c: 1,
              q: 'Después de las etapas, ¿de qué se conversa?',
              o: [
                '*Qué sabe de esas opciones, qué le gustaría saber, cómo conseguir esa información y cómo se vería en eso',
                ['Del resultado del test'],
                ['De la carrera que le conviene'],
                ['Solo de su familia']
              ],
              x: 'La conversación posterior es parte de la técnica.' },
            { id: 'mul-4.7', ty: 'spot', tr: 2, c: 2,
              q: 'Una parte está mal. Tocala.',
              s: ['La R.O. lleva al menos dos encuentros;', 'en grupo se usa un mazo cada cinco integrantes como máximo,', '*y todas las etapas se hacen en grupo,', 'para después compartirlas.'],
              fix: 'Las etapas 5 y 6 son individuales: se anotan y después se comparten.',
              x: 'Seleccionar y elegir es individual.' }
          ]
        },
        {
          id: 'mul-5', title: 'El ensueño dirigido paso a paso', p: 25,
          cards: [
            [
              'Técnica de Desoille:',
              { ol: [
                '**Preparación:** el orientador elige una imagen inicial según los emergentes, como bajar una escalera o subir una montaña.',
                '**Propuesta:** el consultante, relajado y con los ojos cerrados, visualiza la imagen y relata el ensueño en voz alta mientras el orientador anota.',
                '**Finalización:** se lo invita a volver despacio al aquí y ahora.',
                '**Elaboración asociativa:** se le pregunta con qué relaciona cada imagen; ==no hay una interpretación estándar==.'
              ] },
              '==Requiere buena formación clínica.=='
            ]
          ],
          qs: [
            { id: 'mul-5.1', ty: 'order', tr: 1, c: 0,
              q: 'Ordená los pasos del ensueño dirigido.',
              items: ['Preparación: elegir una imagen inicial', 'Propuesta: visualizar y relatar en voz alta', 'Finalización: volver despacio al aquí y ahora', 'Elaboración asociativa: con qué relaciona cada imagen'],
              x: 'Preparación, propuesta, finalización y elaboración asociativa: la alternativa a la R.O.' },
            { id: 'mul-5.2', ty: 'mc', tr: 1, c: 0,
              q: 'En la elaboración asociativa, ¿cómo se interpreta cada imagen?',
              o: [
                '*No hay una interpretación estándar: se le pregunta con qué relaciona cada imagen',
                ['Con un manual de símbolos'],
                ['Con baremos'],
                ['No se trabaja con las imágenes']
              ],
              x: 'Las asociaciones son del consultante.' },
            { id: 'mul-5.3', ty: 'mc', tr: 2, c: 0,
              q: '¿Cómo se elige la imagen inicial?',
              o: ['*Según los emergentes', ['Siempre es la misma'], ['La elige el consultante al azar'], ['Según la carrera que quiere']],
              x: 'Caso por caso, como el resto de las técnicas.' },
            { id: 'mul-5.4', ty: 'mc', tr: 2, c: 0,
              q: '¿Qué requiere el ensueño dirigido?',
              o: ['*Buena formación clínica', ['Un programa informático'], ['Un mazo de tarjetas'], ['Nada especial']],
              x: 'Moviliza mucho: hace falta formación clínica.' }
          ]
        }
      ],
      figu: {
        ideas: [
          'Las técnicas son herramientas, no talismanes: usadas para calmar la ansiedad, se vuelven corazas o fetiches.',
          'Espacio transicional: no importa la técnica sino el uso.',
          'La persona del orientador es su principal herramienta.',
          'Familias: psicodramáticas, ensueño dirigido, gestálticas, multimediales, informáticas, informativas, proyectivas y psicométricas.',
          'R.O.: mazo de carreras, consigna en seis etapas, al menos dos encuentros.'
        ],
        frase: 'Las técnicas han de situarse al servicio del ser humano y no el ser humano al servicio de las técnicas.',
        ojo: 'A las psicométricas no hay que demonizarlas ni idealizarlas.'
      },
      flash: [
        'Herramientas, no talismanes.',
        'Escudos o corazas que obturan el diálogo.',
        'No importa la técnica sino el uso que se hace de ella.',
        'Con cada orientado, nos des-orientamos y nos reorientamos.',
        'Un “como si” simbólico, no acting out.',
        'El error, leído como acto fallido.',
        'Las etapas 5 y 6 son individuales.'
      ]
    },

    /* ───────────────────────── BOHOSLAVSKY: INFORMACIÓN ───────────────────────── */
    {
      id: 'bohoslavsky4', name: 'Rodolfo Bohoslavsky', short: 'Bohoslavsky', ini: 'RB',
      theme: 'La información ocupacional', emb: 'search',
      src: '“La información ocupacional en orientación vocacional” (cap. 4)',
      pre: {
        q: 'Antes de leer, apostá: ¿informar sobre carreras es una tarea aparte del trabajo clínico?',
        o: ['Sí: primero se esclarece y después se informa', '*No: informar también es tarea clínica', 'Lo hace otra persona'],
        x: 'Informar es tarea clínica. Lo vas a ver en este tema.'
      },
      blocks: [
        {
          id: 'inf-1', title: 'Para qué informar', p: 26,
          cards: [
            ['==Ningún proceso de OV está completo sin información sobre carreras y ocupaciones==, pero informar no es devolver resultados de tests. El adolescente sí tiene información, solo que ==parcial, confusa y prejuiciosa==.'],
            ['Por eso la información tiene un ==[[doble_objetivo|doble objetivo]]: transmitir datos y, a la vez, corregir las imágenes distorsionadas del mundo adulto==. Esas distorsiones vienen de factores intrapersonales (edad, personalidad), interpersonales (identificaciones con otros significativos) y culturales (el prestigio, el poder y los ingresos con que la sociedad valora cada profesión).']
          ],
          qs: [
            { id: 'inf-1.1', ty: 'mc', tr: 1, c: 0,
              q: '¿Qué información tiene el adolescente?',
              o: ['*Tiene, pero parcial, confusa y prejuiciosa', ['Ninguna'], ['Completa y objetiva'], ['Solo la que le da un test']],
              x: 'No llega vacío: llega con información distorsionada.' },
            { id: 'inf-1.2', ty: 'mc', tr: 1, c: 1,
              q: '¿Cuál es el doble objetivo de la información?',
              o: [
                '*Transmitir datos y, a la vez, corregir las imágenes distorsionadas del mundo adulto',
                ['Informar y evaluar'],
                ['Informar a los padres y al joven'],
                ['Dar datos y resultados de tests']
              ],
              x: 'Datos y corrección de imágenes.' },
            { id: 'inf-1.3', ty: 'cls', tr: 1, c: 1,
              q: '¿De dónde viene cada distorsión?',
              cats: ['Intrapersonal', 'Interpersonal', 'Cultural'],
              items: [['La edad', 0], ['La personalidad', 0], ['Identificaciones con otros significativos', 1], ['El prestigio de cada profesión', 2], ['Los ingresos con que se valora cada profesión', 2]],
              x: 'Factores intrapersonales, interpersonales y culturales.' },
            { id: 'inf-1.4', ty: 'spot', tr: 2, c: 0,
              q: 'Una parte está mal. Tocala.',
              s: ['Ningún proceso de OV está completo sin información,', '*que consiste en devolver los resultados de los tests;', 'el adolescente sí tiene información,', 'pero parcial, confusa y prejuiciosa.'],
              fix: 'Informar no es devolver resultados de tests.',
              x: 'Informar es otra cosa: datos y corrección de imágenes.' }
          ]
        },
        {
          id: 'inf-2', title: 'Informar es tarea clínica', p: 26,
          cards: [
            ['Es falso pensar la orientación como una suma de entrevistas de esclarecimiento (lo “interno”) y de información (lo “externo”): ==[[info_clinica|informar es tarea clínica]]==. La información despierta ansiedades y defensas, como aferrarse a los viejos prejuicios o ubicar al psicólogo como un “manantial de sabiduría”.'],
            ['Hay que pensar ==qué, cómo, a quién, cuánto y cuándo informar==: de forma dosificada, con participación activa del joven y contacto directo con facultades y lugares de trabajo.'],
            ['Un ejemplo es la técnica R.O., creada en el DOV de la UBA, en la versión de Bohoslavsky: ==las tarjetas de carreras se tratan como personas== que el joven agrupa en “familias” e invita o no a una fiesta. Así ==la información deja de ser asimétrica y se vuelve coinvestigación==.']
          ],
          qs: [
            { id: 'inf-2.1', ty: 'mc', tr: 1, c: 0,
              q: '¿Por qué es falso separar entrevistas de esclarecimiento y entrevistas de información?',
              o: [
                '*Porque informar es tarea clínica: la información despierta ansiedades y defensas',
                ['Porque la información no importa'],
                ['Porque el esclarecimiento lo hace otro profesional'],
                ['Porque se hacen el mismo día']
              ],
              x: 'Lo “interno” y lo “externo” no se separan.' },
            { id: 'inf-2.2', ty: 'mc', tr: 1, c: 1,
              q: '¿Cómo hay que informar?',
              o: [
                '*De forma dosificada, con participación activa del joven y contacto directo con facultades y lugares de trabajo',
                ['Todo de una vez, en una charla'],
                ['Entregando una guía de carreras'],
                ['Solo si el joven lo pide']
              ],
              x: 'Dosificar, hacer participar y poner en contacto.' },
            { id: 'inf-2.3', ty: 'mc', tr: 1, c: 2,
              q: 'En la R.O. de Bohoslavsky, ¿cómo se tratan las tarjetas de carreras?',
              o: [
                '*Como personas que el joven agrupa en “familias” e invita o no a una fiesta',
                ['Como preguntas de un test'],
                ['Como láminas proyectivas'],
                ['Como un ranking de salida laboral']
              ],
              x: 'Carreras como personas: la información se vuelve coinvestigación.' },
            { id: 'inf-2.4', ty: 'multi', tr: 2, c: 0,
              q: '¿Qué defensas puede despertar la información?',
              o: ['*Aferrarse a los viejos prejuicios', '*Ubicar al psicólogo como un “manantial de sabiduría”', ['Pedir más información'], ['Participar activamente']],
              x: 'Por eso informar es tarea clínica.' },
            { id: 'inf-2.5', ty: 'mc', tr: 2, c: 2,
              q: '¿Qué logra la R.O. con la información?',
              o: ['*Que deje de ser asimétrica y se vuelva coinvestigación', ['Que sea objetiva'], ['Que sea más rápida'], ['Que la dé el psicólogo']],
              x: 'Se investiga juntos.' },
            { id: 'inf-2.6', ty: 'mc', tr: 2, c: 1,
              q: '¿Qué hay que pensar antes de informar?',
              o: ['*Qué, cómo, a quién, cuánto y cuándo informar', ['Cuánto cobrar'], ['Qué test usar'], ['Nada: se informa todo']],
              x: 'La información se dosifica.' }
          ]
        },
        {
          id: 'inf-3', title: 'Más ideas sobre la información', p: 26,
          cards: [
            [
              { ul: [
                'Es uno de los dos niveles de la clínica de la OV (Cibeira).',
                'Conocer la oferta es una de las dos acciones para elegir; la otra es conocerse (Rascovan).',
                'El orientador corrige imágenes profesionales distorsionadas; los estudiantes rara vez conocen más de 10 carreras (López Bonelli).',
                'La información ==“nunca es totalmente objetiva”== y debe ==“reconstruirse” en el diálogo hasta volverse conocimiento== (Müller).'
              ] }
            ],
            [
              { ul: [
                'El orientador debe ser curioso e informado; cada información nueva desmitifica otra (Ferrari).',
                'La [[info_orientada|información orientada]] ==acompaña la búsqueda en lugar de entregar datos== (Ciano, con Gavilán).',
                'La información puede volverse defensiva, como la huida detrás del fichero que describen Brea y Sturm (Bohoslavsky, en el texto sobre la identidad del orientador).'
              ] }
            ]
          ],
          qs: [
            { id: 'inf-3.1', ty: 'mc', tr: 1, c: 0,
              q: 'Si la información nunca es totalmente objetiva, ¿qué hay que hacer con ella?',
              o: [
                '*Reconstruirla en el diálogo hasta que se vuelva conocimiento',
                ['Entregarla tal cual'],
                ['Evitarla'],
                ['Reemplazarla por tests']
              ],
              x: 'La información se trabaja en el diálogo.' },
            { id: 'inf-3.2', ty: 'mc', tr: 1, c: 0,
              q: 'Para elegir, ¿cuáles son las dos acciones?',
              o: ['*Conocer la oferta y conocerse', ['Informarse y tomar un test'], ['Negociar con los padres y decidir'], ['Esperar y decidir']],
              x: 'Conocer la oferta y conocerse.' },
            { id: 'inf-3.3', ty: 'mc', tr: 1, c: 1,
              q: '¿Qué es la información orientada?',
              o: ['*La que acompaña la búsqueda en lugar de entregar datos', ['Una guía de carreras'], ['La que surge de un test'], ['La que piden los padres']],
              x: 'Acompañar la búsqueda, no entregar datos.' },
            { id: 'inf-3.4', ty: 'mc', tr: 2, c: 1,
              q: '¿Cuándo la información se vuelve defensiva?',
              o: [
                '*Cuando el orientador huye detrás del fichero, en lugar de encontrarse con el joven',
                ['Cuando el joven pregunta mucho'],
                ['Cuando es objetiva'],
                ['Nunca']
              ],
              x: 'Técnicas e información estorban si se usan para evitar el encuentro.' },
            { id: 'inf-3.5', ty: 'mc', tr: 2, c: 0,
              q: '¿Cuántas carreras suelen conocer los estudiantes?',
              o: ['*Rara vez más de 10', ['Más de 50'], ['Todas las de su zona'], ['Ninguna']],
              x: 'Por eso hay que corregir imágenes y ampliar el panorama.' },
            { id: 'inf-3.6', ty: 'mc', tr: 2, c: 1,
              q: '¿Qué pasa con cada información nueva?',
              o: ['*Desmitifica otra', ['Confirma los prejuicios'], ['Reemplaza a la entrevista'], ['Nada']],
              x: 'Un orientador curioso e informado.' },
            { id: 'inf-3.7', ty: 'mc', tr: 2, k: 'idea', c: [0, 1],
              q: 'La Unidad 4 pregunta con qué técnicas y recursos trabajamos. ¿Qué aporta este tema?',
              o: [
                '*Que la información es un recurso clínico, no un trámite: se dosifica, se reconstruye en el diálogo y nunca es totalmente objetiva',
                ['Que la información es lo “externo”, separado del trabajo clínico'],
                ['Que basta con entregar una guía de carreras'],
                ['Que informar es devolver los resultados de los tests']
              ],
              x: 'Información auxiliar, pero clínica.' }
          ]
        }
      ],
      figu: {
        ideas: [
          'Ningún proceso de OV está completo sin información, pero informar no es devolver tests.',
          'Doble objetivo: transmitir datos y corregir imágenes distorsionadas.',
          'Informar es tarea clínica: despierta ansiedades y defensas.',
          'Qué, cómo, a quién, cuánto y cuándo informar.',
          'En la R.O., la información se vuelve coinvestigación.'
        ],
        frase: 'Informar es tarea clínica.',
        ojo: 'La orientación no es una suma de entrevistas de esclarecimiento (lo “interno”) y de información (lo “externo”).'
      },
      flash: [
        'Informar no es devolver resultados de tests.',
        'La información del adolescente es parcial, confusa y prejuiciosa.',
        'Corregir las imágenes distorsionadas del mundo adulto.',
        'El psicólogo como manantial de sabiduría.',
        'La información deja de ser asimétrica: coinvestigación.',
        'Qué, cómo, a quién, cuánto y cuándo informar.'
      ]
    }
  ],

  /* ───────────────────────── JEFE ───────────────────────── */
  boss: {
    name: 'El Talismán de Hierro',
    taunt: 'Ponete mi coraza: con la técnica correcta, no hace falta escuchar.',
    defeat: 'Solo era una herramienta… y vos elegiste hablar.',
    qs: [
      { id: 'u4-boss.1', ty: 'mc', star: false,
        q: '¿Qué rol ocupan las técnicas dentro del proceso de OVO?',
        o: [
          '*En la modalidad clínica son recursos auxiliares al servicio del encuentro; el eje es la entrevista y la escucha',
          ['Son el centro: dan el resultado', 'Eso era en la actuarial.'],
          ['Son una evaluación psicológica'],
          ['No se usan nunca']
        ],
        x: 'Clave: auxiliares al servicio del encuentro; en la actuarial, el test era el centro y daba el resultado.' },
      { id: 'u4-boss.2', ty: 'cls',
        q: 'Las técnicas, ¿en la modalidad actuarial o en la clínica?',
        cats: ['Actuarial', 'Clínica'],
        items: [['Son el centro y dan el resultado', 0], ['Recursos auxiliares al servicio del encuentro', 1], ['Corroboran, rectifican o amplían lo de la entrevista', 1], ['Buscan “el mejor hombre en el lugar correcto”', 0], ['Se eligen caso por caso, según los emergentes', 1]],
        x: 'Clave: del test como centro a la técnica como recurso.' },
      { id: 'u4-boss.3', ty: 'match',
        q: 'Las técnicas en la clínica: uní cada idea con su contenido.',
        pairs: [
          ['Complementan la entrevista', 'Corroboran, rectifican o amplían los datos'],
          ['Ayudan a que el sujeto hable', 'Producen “re-textos” y abren el diálogo'],
          ['Espacio transicional', 'Importa el uso, no la técnica'],
          ['Dimensión ética', 'Respetar “el uno por uno”']
        ],
        x: 'Clave: complementan, hacen hablar, espacio transicional, caso por caso, ética.' },
      { id: 'u4-boss.4', ty: 'mc',
        q: '¿Qué riesgos tienen las técnicas?',
        o: [
          '*Volverse talismanes, corazas o fetiches que calman la ansiedad del orientador, un recurso mágico o distanciador, y dejar al orientador como Sujeto Supuesto Saber',
          ['Ninguno, si están bien estandarizadas'],
          ['Que el joven se aburra'],
          ['Que duren demasiado']
        ],
        x: 'Clave: talismanes, corazas o fetiches; recurso mágico o distanciador; Sujeto Supuesto Saber.' },
      { id: 'u4-boss.5', ty: 'mc',
        q: 'Un grupo de técnicas: ¿qué son las proyectivas?',
        o: [
          '*Estímulos poco estructurados con consignas estandarizadas y fundamento psicoanalítico: permiten escuchar la otra escena, y solo las aplican profesionales habilitados',
          ['Tests que comparan las respuestas con baremos'],
          ['Materiales sin consigna que ponen a hablar'],
          ['Programas computarizados de intereses']
        ],
        x: 'Clave: qué son, qué es proyectar, fundamento psicoanalítico, quién las aplica, qué movilizan y cuándo sirven.' },
      { id: 'u4-boss.6', ty: 'cloze',
        q: 'Completá: qué es proyectar.',
        text: 'Proyectar no es el {0}, sino lanzar hacia adelante, depositar en el otro, {1}. En la técnica proyectiva hay {2}.',
        b: [['*mecanismo de defensa', 'acto fallido', 'encuadre'], ['*exteriorizar la realidad interna', 'medir aptitudes', 'planificar el futuro'], ['*libertad de respuesta', 'una respuesta correcta', 'un baremo']],
        x: 'Clave: lanzar hacia adelante, depositar en el otro, exteriorizar la realidad interna; libertad de respuesta.' },
      { id: 'u4-boss.7', ty: 'order',
        q: 'Contá cómo se administra la R.O.: ordená la consigna.',
        items: ['Agrupar las tarjetas', 'Ponerle nombre a cada conjunto', 'Describir a las personas que se dedican a eso', 'Decir cómo viven y qué valoran', 'Seleccionar las que elegiría para informarse más', 'Elegir las que más le gustan'],
        x: 'Clave: materiales, consigna en seis etapas, al menos dos encuentros, un mazo cada cinco, etapas 5 y 6 individuales, y qué se escucha.' },
      { id: 'u4-boss.8', ty: 'mc',
        q: '¿Por qué la R.O. trabaja a la vez lo que el joven sabe y lo que proyecta?',
        o: [
          '*Porque se la puede ubicar entre los recursos informativos y también entre las técnicas proyectivas',
          ['Porque es un test psicométrico'],
          ['Porque no tiene consigna'],
          ['Porque la aplica el joven solo']
        ],
        x: 'Clave: suma puntos decir que es a la vez recurso informativo y técnica proyectiva.' },
      { id: 'u4-boss.9', ty: 'mc',
        q: '¿Qué lugar tiene la información en el trabajo clínico?',
        o: [
          '*Tiene un doble objetivo y es tarea clínica: transmite datos y corrige imágenes distorsionadas, y nunca es totalmente objetiva',
          ['Es lo “externo”, separado del esclarecimiento'],
          ['Es devolver los resultados de los tests'],
          ['Es entregar una guía de carreras']
        ],
        x: 'Clave: doble objetivo y tarea clínica; uno de los dos niveles; nunca objetiva; información orientada.' },
      { id: 'u4-boss.10', ty: 'mc', k: 'case',
        q: 'Un consultante llega diciendo “vengo por los tests, dígame qué estudiar”. ¿Qué hacés?',
        o: [
          '*No quedo en el lugar de Sujeto Supuesto Saber: lo invito a hablar y, si hace falta, uso técnicas que abran la palabra',
          ['Le tomo una batería de tests y le doy el resultado'],
          ['Le entrego una guía de carreras'],
          ['Le digo que no hace falta orientación']
        ],
        x: 'Clave: la OV es “una invitación a la palabra”, no la oferta de un test.' },
      { id: 'u4-boss.11', ty: 'cloze', star: false,
        q: 'Cerrá la respuesta sobre el rol de las técnicas.',
        text: 'Las técnicas han de situarse al servicio del {0}. La OV no se trata de la oferta de un test, sino de una {1}.',
        b: [['*ser humano', 'orientador', 'test'], ['*invitación a la palabra', 'evaluación psicológica', 'oferta de carreras']],
        x: 'Clave: cerrá con “al servicio del ser humano” y con “una invitación a la palabra”.' }
    ],
    box: [
      { ul: [
        '★ **1. ¿Qué rol ocupan las técnicas dentro del proceso de OVO?** → En la modalidad clínica son recursos auxiliares al servicio del encuentro; el eje es la entrevista y la escucha (en la actuarial, el test era el centro y daba el resultado).',
        '**Para desarrollar:** complementan la entrevista: corroboran, rectifican o amplían los datos (Bohoslavsky, en Cerrizuela). Ayudan a que el sujeto hable: producen “re-textos” (Jozami) y abren el diálogo (Müller). Son un espacio transicional: importa el uso, no la técnica (Müller). Se eligen caso por caso, según los emergentes, y hay procesos sin ninguna (Cerrizuela). No son una evaluación psicológica ni prometen una carrera (Cerrizuela).',
        'Tienen riesgos: talismanes, corazas o fetiches que calman la ansiedad del orientador (Müller), el test como recurso mágico o distanciador (Bohoslavsky), el orientador como Sujeto Supuesto Saber (Cerrizuela). Tienen una dimensión ética: respetar “el uno por uno”; la principal herramienta es la persona del orientador.',
        'Cerrá con Müller (“las técnicas han de situarse al servicio del ser humano”) y con Cerrizuela (la OV es “una invitación a la palabra”).',
        '★ **2. Identificar un grupo de técnicas, explicarlo, elegir una y contar cómo se administra.** → Grupo: las proyectivas: qué son, qué es proyectar, su fundamento psicoanalítico, quién las aplica, qué movilizan y cuándo sirven (Cerrizuela y Müller). Técnica: la R.O., con materiales, consigna en seis etapas, tiempo, trabajo en grupo y qué se escucha (Müller). Suma puntos decir que Müller la ubica entre los recursos informativos y Cerrizuela entre las proyectivas: trabaja a la vez lo que el joven sabe y lo que proyecta. Alternativa: el ensueño dirigido.',
        '**También probable: ¿qué lugar tiene la información en el trabajo clínico?** → Doble objetivo y tarea clínica (Bohoslavsky), uno de los dos niveles (Cibeira), nunca objetiva (Müller), información orientada (Gavilán).'
      ] }
    ]
  },

  /* ───────────────────────── GLOSARIO ───────────────────────── */
  terms: {
    intervencion_psi: { w: 'Intervención psicológica', a: 'Cerrizuela', p: 22, d: 'Explora las identificaciones, elabora los conflictos que traban la decisión y analiza cómo el sujeto ve la realidad social: busca “descifrar, en el marco de una relación transferencial, el enigma de cada sujeto”.' },
    proyectar: { w: 'Proyectar', a: 'Cerrizuela', p: 23, d: 'No es el mecanismo de defensa, sino “lanzar hacia adelante, depositar en el otro, exteriorizar la realidad interna”. En una técnica proyectiva hay libertad de respuesta.' },
    ssa: { w: 'Sujeto Supuesto Saber', a: 'Cerrizuela', p: 23, d: 'El lugar en el que el consultante ubica al orientador (“dígame qué hacer”, “vengo por los tests”) y en el que el orientador no debe quedar.' },
    disparadores: { w: 'Técnicas de disparadores', a: 'Cerrizuela', p: 23, d: 'Chistes, historietas, collages o juegos: un material que “pro-voca” y pone a hablar al sujeto, sin consigna ni pautas estandarizadas.' },
    talismanes: { w: 'Herramientas, no talismanes', a: 'Müller', p: 24, d: 'Las técnicas no resuelven mágicamente la problemática. Usadas para calmar la ansiedad del orientador, se vuelven escudos o corazas que obturan el diálogo, o fetiches del conocimiento.' },
    transicional: { w: 'Espacio transicional', a: 'Müller', p: 24, d: 'Las propuestas ocupan un lugar intermedio entre orientado y orientador: no importa la técnica sino el uso que se hace de ella.' },
    doble_objetivo: { w: 'Doble objetivo de la información', a: 'Bohoslavsky', p: 26, d: 'Transmitir datos y, a la vez, corregir las imágenes distorsionadas del mundo adulto.' },
    info_clinica: { w: 'Informar es tarea clínica', a: 'Bohoslavsky', p: 26, d: 'La información despierta ansiedades y defensas; hay que pensar qué, cómo, a quién, cuánto y cuándo informar.' },
    info_orientada: { w: 'Información orientada', a: 'Ciano', p: 26, d: 'La que acompaña la búsqueda en lugar de entregar datos.' }
  }
});
