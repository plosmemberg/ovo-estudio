/* La materia: la app, sus zonas (una por unidad) y los autores que firman las afirmaciones.
   Cada zona se carga desde su propio archivo (content/zonaN.js); si el archivo no existe, aparece como «Próximamente». */
var CURSO = window.CURSO = {
  version: '1.0.0',
  app: {
    id: 'ovo-aduana',
    nombre: 'OVO',                      // el tema le suma el puesto (tema.app.nombre)
    corto: 'OVO',
    materia: 'Orientación Vocacional y Ocupacional',
    descripcion: 'Estudiá OVO atendiendo una ventanilla: cada zona es una unidad y cada jornada, un tema.',
    nota: 'Contenido: resumen para el examen de OVO (unidades 2 y 3).'
  },
  autores: {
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
    { id: 'z1', num: 1, file: 'content/zona1.js', title: '¿Cómo eligen los orientados?', idea: 'Nadie elige solo ni en el vacío: pesan la familia, el tiempo y la edad.' },
    { id: 'z2', num: 2, file: 'content/zona2.js', title: '¿Qué posición jugamos los profesionales?', idea: 'El instrumento es la propia persona del orientador.' }
  ],
  data: {},
  addZona: function (d) { this.data[d.id] = d; }
};
