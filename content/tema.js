/* El formato base: «Estudio». Sin escena ni lore: el mapa conceptual de la unidad siempre a la vista y la lectura
   con preguntas. No lleva imágenes. De este formato salen la aduana y la mazmorra, que le suman una escena. */
CURSO.tema = {
  genero: 'estudio',
  estilo: 'ilustrado',
  nombre: 'Estudio',
  idea: 'El mapa conceptual a la vista: se lee de a una página, se responde sobre la marcha y se encienden los conceptos.',
  app: { nombre: 'OVO', descripcion: 'Estudiá OVO con el mapa conceptual a la vista: leés, respondés y se encienden los conceptos.' },
  // un cielo de noche: fondo azul profundo y estrellas cálidas
  colores: {
    fondo: '#0a0d16', panel: '#111624', relieve: '#182033',
    piedra: ['#0d111c', '#1c2438', '#2a3550', '#3d4a6b', '#56658a'],
    texto: ['#eef0f6', '#cfd4e2', '#9aa3b9', '#6f7890'],
    acento: ['#3a2c10', '#6e5420', '#b88a35', '#e3b659', '#f8e3a6'],
    peligro: ['#2a0c10', '#5a1a20', '#a8383e', '#d9655f', '#f0a097'],
    fuego: ['#d9903a', '#f3c56f', '#fff4dc'],
    bien: ['#0c211d', '#3a7566', '#9fd6c2'],
    duda: ['#241b0b', '#8a7136', '#ecc06e'],
    cielo: ['#070912', '#0a0d18', '#0e1322', '#141b30', '#1b2540']
  },
  zonas: {
    z1: ['#2a1d08', '#5c4212', '#a87f2a', '#e6c06a'],
    z2: ['#0b1f24', '#17414a', '#2f7d88', '#84c9cf'],
    z3: ['#221230', '#45265e', '#7d4fa3', '#c3a2de'],
    z4: ['#2a0f12', '#57191f', '#9c3a40', '#dd8a84']
  },
  sonido: { musica: 'calma' }
};
