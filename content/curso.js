/* OVO · Orientación Vocacional y Ocupacional. Rehecho desde cero (diciembre de 2026) a partir de
   «OVO · Resumen para el examen» (27 páginas). El mapa está en ../mapa.md y los temas se escriben en ../temas/
   (un archivo por tema); ../armar-zonas.js arma los content/zonaN.js. */
var CURSO = window.CURSO = {
  version: '3.2.0',
  app: {
    id: 'ovo-estudio',
    nombre: 'OVO',
    corto: 'OVO',
    materia: 'Orientación Vocacional y Ocupacional',
    descripcion: 'Estudiá Orientación Vocacional y Ocupacional con el mapa conceptual a la vista.',
    nota: 'Contenido: «OVO · Resumen para el examen» (27 páginas, las cuatro unidades).'
  },
  autores: {
    cibeira: { name: 'Alicia S. Cibeira', short: 'Cibeira' },
    lopezbonelli: { name: 'A. López Bonelli', short: 'López Bonelli' },
    rascovan: { name: 'Sergio Rascovan', short: 'Rascovan' },
    rocha: { name: 'Marcelo Rocha', short: 'Rocha' },
    suarez: { name: 'Gabriela Suárez', short: 'Suárez' },
    gullco: { name: 'Adriana Gullco', short: 'Gullco' },
    raposo: { name: 'María del Carmen Raposo de Mensch', short: 'Raposo de Mensch' },
    mercado: { name: 'Roxana Mercado', short: 'Mercado' },
    ferrari: { name: 'Lidia Ferrari', short: 'Ferrari' },
    puzzi: { name: 'María Luján Puzzi', short: 'Puzzi' },
    ciano: { name: 'Natalia Ciano', short: 'Ciano' },
    bohoslavsky: { name: 'Rodolfo Bohoslavsky', short: 'Bohoslavsky' },
    cerrizuela: { name: 'Rosa María Cerrizuela', short: 'Cerrizuela' },
    muller: { name: 'Marina Müller', short: 'Müller' },
    guichard: { name: 'Jean Guichard', short: 'Guichard' }
  },
  /* Reglas del 9/12/2026: en la ronda de un tema, solo preguntas de ese tema (deAntes: 0); 10 preguntas y 2 vidas;
     cierres de 15 con 3; y todo destrabado desde el arranque (abierto). `cierre` y `abierto` son del motor local. */
  reglas: { deAntes: 0, slots: 10, rondaMax: 10, errores: 2, cierre: 15, abierto: true },
  zonas: [
    { id: 'z1', num: 1, file: 'content/zona1.js', title: '¿Por qué la OVO es una práctica propia del psicólogo y el psicopedagogo?', idea: 'Porque elegir es un problema subjetivo y social a la vez.' },
    { id: 'z2', num: 2, file: 'content/zona2.js', title: '¿Cómo eligen los orientados?', idea: 'Nadie elige solo ni en el vacío: pesan la familia, el tiempo y la edad.' },
    { id: 'z3', num: 3, file: 'content/zona3.js', title: '¿Qué posición jugamos los profesionales?', idea: 'El instrumento es la propia persona del orientador.' },
    { id: 'z4', num: 4, file: 'content/zona4.js', title: '¿Con qué técnicas y recursos trabajamos?', idea: 'Con la entrevista y la escucha; las técnicas y la información son auxiliares.' }
  ],
  data: {},
  addZona: function (d) { this.data[d.id] = d; }
};
