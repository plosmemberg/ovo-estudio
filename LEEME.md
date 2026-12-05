# OVO · Estudio

App para estudiar Orientación Vocacional y Ocupacional a partir del resumen para el examen. Funciona en el navegador del celular, se instala como una app y anda sin internet. No usa IA ni cuentas: todo queda en tu teléfono.

Esta versión (2.0) trae **Antes de empezar** y las **cuatro unidades** completas, cada una con su jefe.

## Si ya tenías subida la versión anterior: cómo actualizar

1. Entrá a tu repositorio `ovo-estudio` en github.com.
2. Tocá **Add file → Upload files**.
3. Arrastrá **todo el contenido** de esta carpeta `ovo-estudio`: `index.html`, `app.js`, `app.css`, `pixel.js`, `sw.js`, `manifest.webmanifest`, `LEEME.md` y las carpetas `content`, `fonts` e `icons`.
   GitHub reemplaza los archivos que tienen el mismo nombre y agrega los nuevos (`pixel.js`, `content/unidad2.js`, `content/unidad3.js`, `content/unidad4.js` y las letras nuevas).
4. Tocá **Commit changes** y esperá uno o dos minutos.
5. En el celular, abrí la app con internet. Si sigue viéndose la versión vieja, cerrala del todo y volvé a abrirla.

**Tu progreso se mantiene.** Lo que ya hiciste de la Unidad 1 sigue guardado, y la XP se calcula también con lo que ya habías respondido. Algunas preguntas de la Unidad 1 se reemplazaron por otras centradas en los conceptos: esas preguntas nuevas aparecen sin responder.

## Subirla a GitHub Pages (si es la primera vez)

1. Entrá a github.com con tu cuenta (o creá una).
2. Arriba a la derecha, **+ → New repository**. Nombre: por ejemplo `ovo-estudio`. Dejalo en **Public** y tocá **Create repository**.
3. En el repositorio nuevo, tocá **uploading an existing file** (o **Add file → Upload files**).
4. Arrastrá **todo el contenido** de la carpeta `ovo-estudio` (los archivos y las carpetas `content`, `fonts` e `icons`).
   Ojo: `index.html` tiene que quedar suelto en la raíz del repositorio, no dentro de otra carpeta.
5. Tocá **Commit changes**.
6. Andá a **Settings → Pages**. En *Build and deployment* elegí **Deploy from a branch**, rama **main** y carpeta **/ (root)**. Tocá **Save**.
7. En uno o dos minutos aparece arriba la dirección, del estilo `https://TU-USUARIO.github.io/ovo-estudio/`.

Con una cuenta gratuita, el repositorio tiene que ser público: cualquiera con la dirección puede abrir la app (tu progreso no, ese queda en tu teléfono).

## Instalarla en el celular

- **Android (Chrome):** abrí la dirección, tocá el menú ⋮ y después **Instalar app** o **Agregar a la pantalla principal**.
- **iPhone (Safari):** abrí la dirección, tocá **Compartir** y después **Agregar a inicio**.

Después de abrirla una vez, funciona sin conexión.

## Cómo está pensada

- **Mapa:** cada unidad es un mundo. Arriba de cada mundo está la pregunta de la unidad y su respuesta corta; adentro, los temas en orden y, al final, el jefe.
- **Familiarización:** leés tarjeta por tarjeta y, cada tanto, respondés unas preguntas para fijar la idea. Al cerrar cada tema conseguís su figurita.
- **Jefes:** al final de cada unidad, las preguntas probables del examen en forma de batalla. Cada acierto le saca vida al jefe (con “Seguro” pega más fuerte) y cada error te cuesta corazones. Si perdés, podés pedir revancha cuando quieras.
- **Repaso:** usalo cuando puedas, el tiempo que tengas. La app elige primero lo que fallaste, lo que dudaste y lo que hace más que no ves.
- **XP y niveles:** suben con cada acierto, figurita y jefe. La “Preparación para el examen” sube solo con preguntas dominadas.

## Tu progreso

Se guarda en el teléfono. En iPhone, la app instalada y Safari guardan progresos separados: usala siempre desde el ícono.

Para no perderlo, o para pasarlo a otro dispositivo, andá a **Ajustes → Copia de seguridad** (el botón de tu personaje, arriba en el Mapa): podés copiar un código o descargar un archivo, y cargarlo después en el otro lado.

## Probarla en la compu

Abrí `index.html` con doble clic. Todo funciona menos la instalación y el modo sin conexión, que necesitan la dirección de GitHub Pages.

## Qué hay en cada archivo

- `index.html`, `app.css`, `app.js`: la app.
- `pixel.js`: los dibujos en pixel art (íconos, emblemas de cada tema, personajes y jefes).
- `content/curso.js`: la estructura de la materia y “Antes de empezar”.
- `content/unidad1.js` a `content/unidad4.js`: tarjetas, preguntas, jefe, figuritas y glosario de cada unidad.
- `sw.js` y `manifest.webmanifest`: lo que permite instalarla y usarla sin conexión.
- `fonts/`: tipografías Literata y Pixelify Sans (licencia libre SIL OFL, incluida en `OFL-Literata.txt` y `OFL-PixelifySans.txt`).
- `icons/`: íconos de la app.
