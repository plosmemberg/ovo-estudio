# OVO · Estudio

App para estudiar Orientación Vocacional y Ocupacional a partir del resumen para el examen. Funciona en el navegador del celular, se instala como una app y anda sin internet. No usa IA ni cuentas: todo queda en tu teléfono.

Esta versión (4.0) pone **el mapa en el centro**: arriba está siempre el mapa y abajo, un cuadro de diálogo con la lectura y las preguntas. Cada unidad es una red de tres niveles (**general, intermedio y particular**) que se va abriendo a medida que tocás. Explorar y repasar son lo mismo: ir a un nodo del mapa. Los jefes atacan, reciben golpes y caen.

## Si ya tenías subida una versión anterior: cómo actualizar

1. Entrá a tu repositorio `ovo-estudio` en github.com.
2. Tocá **Add file → Upload files**.
3. Arrastrá **todo el contenido** de esta carpeta `ovo-estudio`: `index.html`, `app.js`, `app.css`, `arte.js`, `pixel.js`, `sw.js`, `manifest.webmanifest`, `LEEME.md` y las carpetas `content`, `fonts`, `icons` e `img`.
   En `content` hay un archivo nuevo, `conexiones.js` (las preguntas que unen dos conceptos). GitHub reemplaza los archivos que tienen el mismo nombre y agrega los nuevos.
4. Tocá **Commit changes** y esperá uno o dos minutos.
5. En el celular, abrí la app con internet. Si sigue viéndose la versión vieja, cerrala del todo y volvé a abrirla.

Si tenías progreso de la versión anterior, se conserva: lo que ya leíste cuenta como explorado y las preguntas acertadas siguen sumando.

## Subirla a GitHub Pages (si es la primera vez)

1. Entrá a github.com con tu cuenta (o creá una).
2. Arriba a la derecha, **+ → New repository**. Nombre: por ejemplo `ovo-estudio`. Dejalo en **Public** y tocá **Create repository**.
3. En el repositorio nuevo, tocá **uploading an existing file** (o **Add file → Upload files**).
4. Arrastrá **todo el contenido** de la carpeta `ovo-estudio` (los archivos y las carpetas `content`, `fonts`, `icons` e `img`).
   Ojo: `index.html` tiene que quedar suelto en la raíz del repositorio, no dentro de otra carpeta.
5. Tocá **Commit changes**.
6. Andá a **Settings → Pages**. En *Build and deployment* elegí **Deploy from a branch**, rama **main** y carpeta **/ (root)**. Tocá **Save**.
7. En uno o dos minutos aparece arriba la dirección, del estilo `https://TU-USUARIO.github.io/ovo-estudio/`.

Con una cuenta gratuita, el repositorio tiene que ser público: cualquiera con la dirección puede abrir la app (tu progreso no, ese queda en tu teléfono).

## Instalarla en el celular

- **Android (Chrome):** abrí la dirección, tocá el menú ⋮ y después **Instalar app** o **Agregar a la pantalla principal**.
- **iPhone (Safari):** abrí la dirección, tocá **Compartir** y después **Agregar a inicio**.

Después de abrirla una vez con internet, funciona sin conexión (los jefes se descargan en segundo plano la primera vez).

## Cómo está pensada

- **El mapa general** tiene solo las unidades: el prólogo, los cuatro mundos y la torre final. Tocá un mundo para entrar a su red.
- **La red de cada mundo** nunca desaparece mientras estudiás. Tiene tres niveles, que elegís con los botones de arriba o tocando los nodos:
  - **General:** la idea central de la unidad (el rosetón) y cómo se conectan sus zonas.
  - **Intermedio:** una zona de cerca, con sus conceptos y las **conexiones** entre ellos. Cuando acertás una conexión, la línea entre los dos conceptos queda dibujada.
  - **Particular:** un concepto: su lectura, por partes, en el cuadro de diálogo, y sus preguntas.
- **Explorar y repasar son lo mismo:** tocás un nodo y el cuadro de diálogo te ofrece explorarlo (si tiene algo sin leer) o practicarlo. «Seguir» te lleva al próximo paso sugerido. Los **puntos naranjas** marcan preguntas que te esperan: errores y lo que espera su segundo día para el oro. Podés arrastrar el mapa para recorrerlo.
- **Medallas:** **bronce** cuando exploraste el nodo; **plata** cuando acertaste todas sus preguntas; **oro** cuando las volviste a acertar **otro día**. Una medalla ganada no se pierde.
- **Cartas de autor:** se revelan cuando todos los conceptos del autor llegan a plata, y se doran con todos en oro.
- **Jefes y reliquias:** cada jefe es el error típico de su unidad y aparece cuando exploraste todos sus conceptos. Si acertás, recibe el golpe (con «Seguro» pegás más fuerte); si fallás, te ataca y perdés corazones. Al caer te deja una reliquia. Con las cuatro se abre la torre del jefe final, que mezcla toda la materia.
- **Más práctica** (en el mapa general): repaso mezclado, trampas, simulacro de examen y relámpago (en el relámpago también podés contestar tocando el mundo en el mapa).

## Tu progreso

Se guarda en el teléfono. En iPhone, la app instalada y Safari guardan progresos separados: usala siempre desde el ícono.

Para no perderlo, o para pasarlo a otro dispositivo, andá a **Ajustes → Copia de seguridad** (el botón de arriba a la derecha): podés copiar un código o descargar un archivo, y cargarlo después en el otro lado.

## Probarla en la compu

Abrí `index.html` con doble clic. Todo funciona menos la instalación y el modo sin conexión, que necesitan la dirección de GitHub Pages.

## Qué hay en cada archivo

- `index.html`, `app.css`, `app.js`: la app.
- `arte.js`: el pixel art que se dibuja en el momento (rosetones, medallones, gemas, marcos de carta, cielo).
- `pixel.js`: los íconos.
- `content/curso.js`: la estructura de la materia y el prólogo.
- `content/mapa.js`: la red de cada unidad (zonas y conceptos), las cartas, las reliquias y los jefes.
- `content/conexiones.js`: las preguntas que unen dos conceptos de una misma zona.
- `content/unidad1.js` a `content/unidad4.js`: tarjetas, preguntas, jefe y glosario de cada unidad.
- `img/jefes/`: las ilustraciones animadas de los jefes. `img/cartas.png` y `img/reliquias.png`: las ilustraciones de las cartas y las reliquias.
- `sw.js` y `manifest.webmanifest`: lo que permite instalarla y usarla sin conexión.
- `fonts/`: tipografías Jacquard 12, EB Garamond y Pixelify Sans (licencia libre SIL OFL, incluida en los archivos `OFL-*.txt`).
- `icons/`: íconos de la app.
