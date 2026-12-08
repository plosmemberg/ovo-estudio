/* La materia: la app, sus zonas (una por unidad) y los autores que firman las afirmaciones.
   Cada zona se carga desde su propio archivo (content/zonaN.js); si el archivo no existe, aparece como «Próximamente». */
var CURSO = window.CURSO = {
  version: '2.1.0',
  app: {
    id: 'ovo-aduana',
    nombre: 'OVO',                      // el tema le suma el puesto (tema.app.nombre)
    corto: 'OVO',
    materia: 'Orientación Vocacional y Ocupacional',
    descripcion: 'Estudiá OVO atendiendo una ventanilla: cada zona es una unidad y cada jornada, un tema.',
    nota: 'Contenido: resumen para el examen de OVO (las cuatro unidades).'
  },
  autores: {
    cibeira: { name: 'Alicia S. Cibeira', short: 'Cibeira' },
    lopez: { name: 'A. López Bonelli', short: 'López Bonelli' },
    rascovan: { name: 'Sergio Rascovan', short: 'Rascovan' },
    suarez: { name: 'Gabriela Suárez', short: 'Suárez' },
    gullco: { name: 'Adriana Gullco', short: 'Gullco' },
    cerrizuela: { name: 'Rosa María Cerrizuela', short: 'Cerrizuela' },
    muller: { name: 'Marina Müller', short: 'Müller' },
    raposo: { name: 'María del Carmen Raposo de Mensch', short: 'Raposo de Mensch' },
    mercado: { name: 'Roxana Mercado', short: 'Mercado' },
    ferrari: { name: 'Lidia Ferrari', short: 'Ferrari' },
    puzzi: { name: 'María Luján Puzzi', short: 'Puzzi' },
    ciano: { name: 'Natalia Ciano', short: 'Ciano' },
    bohoslavsky: { name: 'Rodolfo Bohoslavsky', short: 'Bohoslavsky' },
    rocha: { name: 'Marcelo Rocha', short: 'Rocha' },
    catedra: { name: 'La cátedra, con Guichard', short: 'La cátedra' }
  },
  zonas: [
    { id: 'zu1', num: 1, file: 'content/zona-u1.js', title: '¿Por qué la OVO es una práctica propia del psicólogo y el psicopedagogo?', idea: 'Porque elegir es un problema subjetivo y social a la vez.' },
    { id: 'z1', num: 2, file: 'content/zona1.js', title: '¿Cómo eligen los orientados?', idea: 'Nadie elige solo ni en el vacío: pesan la familia, el tiempo y la edad.' },
    { id: 'z2', num: 3, file: 'content/zona2.js', title: '¿Qué posición jugamos los profesionales?', idea: 'El instrumento es la propia persona del orientador.' },
    { id: 'zu4', num: 4, file: 'content/zona-u4.js', title: '¿Con qué técnicas y recursos trabajamos?', idea: 'Con la entrevista y la escucha; técnicas e información son auxiliares.' }
  ],
  data: {},
  addZona: function (d) { this.data[d.id] = d; }
};
