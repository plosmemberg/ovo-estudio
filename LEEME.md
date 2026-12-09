# OVO

App para estudiar Orientación Vocacional y Ocupacional. Funciona en el navegador del celular y de la compu, se instala como una app y anda sin internet. No usa IA ni cuentas: todo queda en tu dispositivo.

Estudiás con el mapa conceptual siempre a la vista. Cada unidad tiene su color: arriba, la pregunta que responde; de ella salen sus temas, y al entrar a un tema aparecen sus conceptos.

## Cómo se usa

- **Cada tema empieza con la lectura**: se lee de a una página y, al pie de cada una, hay una pregunta sobre lo que acabás de leer. Si acertás, el concepto queda fijado en el mapa; si no, la pregunta vuelve al final de la lectura. Estas preguntas no cuentan.
- **Después viene la ronda**: de 10 a 20 preguntas, según el tema, y al menos la mitad se responde escribiendo. Hay cinco tipos: dos desde el principio y uno más por cada tema que aprobás.
  - **Preguntas:** elegís o escribís la respuesta.
  - **Afirmaciones:** si es correcta, elegís «Verdadero»; si algo está mal, tocás esa parte (lo subrayado es lo que se puede marcar) y elegís «Falso».
  - **Textos con huecos:** completás los huecos.
  - **Casos:** una situación concreta; elegís el concepto que la explica.
  - **Dos fichas:** la primera es la de referencia; si un campo de la segunda la contradice, lo marcás y elegís «Falso».
- **La dificultad sube dentro de cada ronda**: primero lo de temas anteriores y los errores más finos, después textos con huecos, casos y fichas, y al final preguntas que se responden escribiendo y eligiendo del glosario. En las integradoras y en los repasos se escribe siempre.
- **Los temas largos se leen por tramos**, cada uno con sus preguntas; la ronda viene una sola vez, al terminar de leer el tema, y tiene de 12 a 20 preguntas según el tema.
- **Con 2 errores, la ronda se repite** (en las más largas, con uno o dos más). Si terminás con menos, aprobás el tema y se abre el siguiente.
- **Se repasa por niveles**: cada tema aprobado, cada unidad y, al final, toda la materia tienen su ronda para repetirla cuando quieras.
- **El apunte** guarda todo lo que leíste. Durante la ronda se puede abrir una sola vez.
- **El mapa mudo**: cuando aprobás un tema podés armar su mapa de memoria. Aparece vacío, escribís los conceptos que recordás y cada uno cae en su lugar; si te trabás, tocá un lugar vacío y te da su definición como pista. Con todos los temas de una unidad aprobados se arma el mapa de sus temas y, al final, el de toda la materia. No es obligatorio: queda guardada tu mejor marca.
- **El mapa** muestra cada concepto apagado, leído, fijado (acertaste su pregunta al leer) o dominado (lo acertaste en una ronda). Tocá un tema para acercarte y un concepto ya
  leído para ver su ficha: definición, ejemplo y con qué se confunde. Mientras escribís una respuesta, el mapa esconde los nombres de ese tema.
- **Lo que fallás vuelve** en los temas siguientes.
- **Para pasar de unidad**, aprobá todos sus temas y la integradora: mezcla todos los temas y se hace sin apunte.
- Los temas y las unidades que ya abriste se pueden volver a hacer. Con todas las unidades aprobadas se abre el **repaso final**.

## En la compu o con el celular acostado

Es la misma app y la misma dirección: se acomoda sola a la forma de la pantalla. En la compu o una tablet acostada, lo que leés y respondés queda a la izquierda y el mapa, a la derecha. En el celular parado, el mapa queda arriba; con el celular acostado, a la izquierda. Si girás el celular, cambia en el momento.

En la compu se puede usar con el teclado:

- **Enter:** el botón principal (Seguir, Responder, Siguiente…).
- **V** y **F:** «Verdadero» y «Falso», también en las preguntas de la lectura.
- **1 a 9:** las opciones, en orden.
- **M:** el apunte. **Esc:** cerrar o volver.
- **Flechas:** las páginas de la lectura.

## El sonido

La música y los efectos se arman en el momento, sin descargas, y empiezan con el primer toque (así lo piden los navegadores). Para silenciar, tocá el parlante del inicio (en la compu, también el de la cabecera del turno); en **Ajustes → Sonido** se prenden y apagan por separado la música y los efectos.

## Subirla a GitHub Pages

1. Entrá a github.com con tu cuenta (o creá una).
2. Arriba a la derecha, **+ → New repository**. Nombre: por ejemplo `ovo-estudio`. Dejalo en **Public** y tocá **Create repository**.
3. En el repositorio nuevo, tocá **uploading an existing file** (o **Add file → Upload files**).
4. Arrastrá **todo el contenido** de la carpeta `ovo-estudio`: los archivos y las carpetas `content`, `fonts`, `icons` e `img`.
   Ojo: `index.html` tiene que quedar suelto en la raíz del repositorio, no dentro de otra carpeta.
5. Tocá **Commit changes**.
6. Andá a **Settings → Pages**. En *Build and deployment* elegí **Deploy from a branch**, rama **main** y carpeta **/ (root)**. Tocá **Save**.
7. En uno o dos minutos aparece arriba la dirección, del estilo `https://TU-USUARIO.github.io/ovo-estudio/`.

Con una cuenta gratuita, el repositorio tiene que ser público: cualquiera con la dirección puede abrir la app (tu progreso no, ese queda en tu dispositivo).

**Para actualizarla** más adelante: **Add file → Upload files**, arrastrá todo de nuevo y **Commit changes**. En el celular, abrila con internet; si sigue la versión vieja, cerrala del todo y volvé a abrirla.

## Instalarla en el celular

- **Android (Chrome):** abrí la dirección, tocá el menú ⋮ y después **Instalar app** o **Agregar a la pantalla principal**.
- **iPhone (Safari):** abrí la dirección, tocá **Compartir** y después **Agregar a inicio**.

Después de abrirla una vez con internet, funciona sin conexión.

## Tu progreso

Se guarda en cada dispositivo: el celular y la compu llevan progresos separados. Para pasarlo de uno al otro (o para no perderlo), andá a **Ajustes → Copia de seguridad**: bajá la copia en uno y cargala en el otro. En iPhone, la app instalada y Safari también guardan progresos separados: usala siempre desde el ícono.

## Probarla en la compu

Abrí `index.html` con doble clic. Todo funciona menos la instalación y el modo sin conexión, que necesitan la dirección de GitHub Pages.

## Qué hay en cada archivo

- `index.html`, `app.css`, `app.js`, `arte.js`, `pixel.js`: la app (el motor).
- `content/curso.js`: la app, sus zonas (unidades) y los autores.
- `content/zona*.js`: los temas de cada zona, con su boletín, sus encuentros y el glosario.
- `content/tema.js`: el formato y la estética (colores y tipografías).
- `sw.js` y `manifest.webmanifest`: lo que permite instalarla y usarla sin conexión.
- `fonts/`: tipografías con licencia libre SIL OFL (licencias incluidas).
