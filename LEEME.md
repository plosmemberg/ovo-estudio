# OVO · Destinos

Juego para estudiar Orientación Vocacional y Ocupacional. Funciona en el navegador del celular y de la compu, se instala como una app y anda sin internet. No usa IA ni cuentas: todo queda en tu dispositivo.

Atendés la ventanilla 7 del Puesto de Destinos. El apunte es el reglamento: cada sector es una unidad y cada turno, un tema.

## Cómo se juega

- **Cada turno empieza con la circular**: la lectura del tema, sin apuro: el reloj todavía no corre.
- **Después abrís la ventanilla.** El turno va de 9 a 15 y cada atención lleva media hora. Llegan cinco tipos de encuentro: dos desde el principio y uno más por cada turno que aprobás.
  - **Preguntas:** alguien te consulta y le respondés.
  - **Afirmaciones:** alguien declara algo para pasar. Si es correcto, aprobás; si algo está mal, tocás esa parte (lo subrayado es lo que se puede marcar) y rechazás.
  - **Formularios incompletos:** completás los huecos.
  - **Casos:** alguien trae una situación y lo mandás a la compuerta del concepto que corresponde.
  - **Dos papeles:** el primero es la ficha de referencia; si un campo del segundo la contradice, lo marcás y rechazás.
- **La dificultad sube dentro de cada turno**: primero opciones y verdadero o falso, después formularios, casos y papeles, y al final preguntas que se responden escribiendo y eligiendo del glosario. En las auditorías y en los repasos se escribe siempre.
- **Confianza:** sube con cada acierto y baja el doble con cada error. Si a las 15 está arriba de la línea, aprobás el turno (alcanza con acertar 10 de 12); si se vacía antes, te degradan y lo repetís.
- **El reglamento** guarda todo lo que leíste. Durante el turno, cada consulta te cuesta media hora.
- **Lo que fallás vuelve** en los turnos siguientes.
- **Para pasar de sector**, aprobá todos sus turnos y la auditoría: mezcla todos los temas y se hace sin reglamento. Si la aprobás, te dan la habilitación para el siguiente.
- Los turnos y los sectores que ya destrabaste se pueden volver a jugar. Con todos los sectores destrabados se abre la **inspección general**.

## En la compu o con el celular acostado

Es la misma app y la misma dirección: se acomoda sola a la forma de la pantalla. En la compu o una tablet acostada, la escena ocupa toda la pantalla: los papeles aparecen en el medio, debajo de quien te los trae, y al costado queda lo que se consulta (lo que vas a leer, la planilla del turno o el plano). En el celular parado, la escena queda arriba y el papel abajo; con el celular acostado, la escena a la izquierda y el papel a la derecha. Si girás el celular, cambia en el momento.

En la compu se puede jugar con el teclado:

- **Enter:** el botón principal (Seguir, Responder, Que pase el siguiente…).
- **A** y **D:** los sellos «Aprobado» y «Denegado».
- **1 a 9:** las opciones y las compuertas, en orden.
- **M:** el reglamento. **Esc:** cerrar o volver.
- **Flechas:** las páginas de la circular.

## El sonido

La música y los efectos se arman en el momento, sin descargas, y empiezan con el primer toque (así lo piden los navegadores). Para silenciar, tocá el parlante del inicio (en la compu, también el de la cabecera del turno); en **Ajustes → Sonido** se prenden y apagan por separado la música y los efectos.

## Subirla a GitHub Pages

1. Entrá a github.com con tu cuenta (o creá una).
2. Arriba a la derecha, **+ → New repository**. Nombre: por ejemplo `ovo-aduana`. Dejalo en **Public** y tocá **Create repository**.
3. En el repositorio nuevo, tocá **uploading an existing file** (o **Add file → Upload files**).
4. Arrastrá **todo el contenido** de la carpeta `ovo-aduana`: los archivos y las carpetas `content`, `fonts`, `icons` e `img`.
   Ojo: `index.html` tiene que quedar suelto en la raíz del repositorio, no dentro de otra carpeta.
5. Tocá **Commit changes**.
6. Andá a **Settings → Pages**. En *Build and deployment* elegí **Deploy from a branch**, rama **main** y carpeta **/ (root)**. Tocá **Save**.
7. En uno o dos minutos aparece arriba la dirección, del estilo `https://TU-USUARIO.github.io/ovo-aduana/`.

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
- `content/tema.js`: la estética (colores, tipografías, fondo) y el lore del puesto.
- `content/viajeros.js` e `img/viajeros/`: las imágenes de quienes llegan a la ventanilla.
- `sw.js` y `manifest.webmanifest`: lo que permite instalarla y usarla sin conexión.
- `fonts/`: tipografías con licencia libre SIL OFL (licencias incluidas).
