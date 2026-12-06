# OVO · Estudio

App para estudiar Orientación Vocacional y Ocupacional a partir del resumen para el examen. Funciona en el navegador del celular, se instala como una app y anda sin internet. No usa IA ni cuentas: todo queda en tu teléfono.

Esta versión (3.0) cambia el mapa: cada unidad es una **red conceptual** (idea central → zonas → conceptos) con **medallas de bronce, plata y oro**, **cartas de autor**, **jefes animados** que dejan **reliquias** y un **jefe final**. Ya no hay XP ni niveles.

## Si ya tenías subida la versión anterior: cómo actualizar

1. Entrá a tu repositorio `ovo-estudio` en github.com.
2. Tocá **Add file → Upload files**.
3. Arrastrá **todo el contenido** de esta carpeta `ovo-estudio`: `index.html`, `app.js`, `app.css`, `arte.js`, `pixel.js`, `sw.js`, `manifest.webmanifest`, `LEEME.md` y las carpetas `content`, `fonts`, `icons` e **`img`** (es nueva: tiene los jefes, las cartas y las reliquias).
   GitHub reemplaza los archivos que tienen el mismo nombre y agrega los nuevos. Los archivos viejos que ya no se usan (por ejemplo, la letra Literata) pueden quedar: no molestan.
4. Tocá **Commit changes** y esperá uno o dos minutos.
5. En el celular, abrí la app con internet. Si sigue viéndose la versión vieja, cerrala del todo y volvé a abrirla.

**Tu progreso se mantiene.** Lo que ya leíste cuenta como explorado (bronce), las preguntas que ya acertaste suman para la plata y el oro, y los jefes que ya venciste te dan su reliquia.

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

- **Mapa:** cada unidad es un mundo. Arriba, el rosetón con la idea central; debajo, sus zonas (ideas secundarias) y, colgando de cada zona, sus conceptos. Al final del mundo espera el jefe.
- **Explorar:** leés tarjeta por tarjeta y respondés unas preguntas de control. Cuando terminás un concepto, gana **bronce**.
- **Plata:** acertá todas las preguntas del concepto (desde **Repasar zona**).
- **Oro:** volvé a acertarlas **otro día**. Acertar después de dormir es lo que más fija la memoria. Una medalla ganada no se pierde.
- **Cartas de autor:** cada autor tiene una carta sellada. Sus conceptos aparecen como «? ? ?» hasta llegar a plata; con todos en plata, la carta se revela, y con todos en oro, se dora.
- **Jefes y reliquias:** cada jefe es el error típico de su unidad. Cada acierto le saca vida (con «Seguro» pega más fuerte) y cada error te cuesta corazones. Al vencerlo te deja una reliquia que resume la idea central de la unidad. Con las cuatro reliquias se abre el jefe final, que mezcla toda la materia.
- **Repaso:** usalo cuando puedas, el tiempo que tengas. Primero aparece lo que fallaste, lo que dudaste y lo que espera su segundo día para el oro.

## Tu progreso

Se guarda en el teléfono. En iPhone, la app instalada y Safari guardan progresos separados: usala siempre desde el ícono.

Para no perderlo, o para pasarlo a otro dispositivo, andá a **Ajustes → Copia de seguridad** (el botón de la ruedita, arriba en el Mapa): podés copiar un código o descargar un archivo, y cargarlo después en el otro lado.

## Probarla en la compu

Abrí `index.html` con doble clic. Todo funciona menos la instalación y el modo sin conexión, que necesitan la dirección de GitHub Pages.

## Qué hay en cada archivo

- `index.html`, `app.css`, `app.js`: la app.
- `arte.js`: el pixel art que se dibuja en el momento (rosetones, medallones, gemas, marcos de carta, cielo).
- `pixel.js`: los íconos.
- `content/curso.js`: la estructura de la materia y «Antes de empezar».
- `content/mapa.js`: la red conceptual de cada unidad (zonas y conceptos), las cartas, las reliquias y los jefes.
- `content/unidad1.js` a `content/unidad4.js`: tarjetas, preguntas, jefe y glosario de cada unidad.
- `img/jefes/`: las ilustraciones animadas de los jefes. `img/cartas.png` y `img/reliquias.png`: las ilustraciones de las cartas y las reliquias.
- `sw.js` y `manifest.webmanifest`: lo que permite instalarla y usarla sin conexión.
- `fonts/`: tipografías Jacquard 12, EB Garamond y Pixelify Sans (licencia libre SIL OFL, incluida en los archivos `OFL-*.txt`).
- `icons/`: íconos de la app.
