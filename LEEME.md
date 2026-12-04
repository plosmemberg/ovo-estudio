# OVO · Estudio

App para estudiar Orientación Vocacional y Ocupacional a partir del resumen para el examen. Funciona en el navegador del celular, se instala como una app y anda sin internet. No usa IA ni cuentas: todo queda en tu teléfono.

Esta versión trae **Antes de empezar** y la **Unidad 1** completas. Las unidades 2 a 4 aparecen como “Próximamente” hasta que agregues sus archivos.

## Subirla a GitHub Pages (una sola vez)

1. Entrá a github.com con tu cuenta (o creá una).
2. Arriba a la derecha, **+ → New repository**. Nombre: por ejemplo `ovo-estudio`. Dejalo en **Public** y tocá **Create repository**.
3. En el repositorio nuevo, tocá **uploading an existing file** (o **Add file → Upload files**).
4. Arrastrá **todo el contenido** de la carpeta `ovo-estudio`: `index.html`, `app.js`, `app.css`, `sw.js`, `manifest.webmanifest`, `LEEME.md` y las carpetas `content`, `fonts` e `icons`.
   Ojo: `index.html` tiene que quedar suelto en la raíz del repositorio, no dentro de otra carpeta.
5. Tocá **Commit changes**.
6. Andá a **Settings → Pages**. En *Build and deployment* elegí **Deploy from a branch**, rama **main** y carpeta **/ (root)**. Tocá **Save**.
7. En uno o dos minutos aparece arriba la dirección, del estilo `https://TU-USUARIO.github.io/ovo-estudio/`.

Con una cuenta gratuita, el repositorio tiene que ser público: cualquiera con la dirección puede abrir la app (tu progreso no, ese queda en tu teléfono).

## Instalarla en el celular

- **Android (Chrome):** abrí la dirección, tocá el menú ⋮ y después **Instalar app** o **Agregar a la pantalla principal**.
- **iPhone (Safari):** abrí la dirección, tocá **Compartir** y después **Agregar a inicio**.

Después de abrirla una vez, funciona sin conexión.

## Tu progreso

Se guarda en el teléfono. En iPhone, la app instalada y Safari guardan progresos separados: usala siempre desde el ícono.

Para no perderlo, o para pasarlo a otro dispositivo, andá a **Ajustes → Copia de seguridad** (botón de arriba a la derecha en el Mapa): podés copiar un código o descargar un archivo, y cargarlo después en el otro lado.

## Cuando tengas las unidades 2 a 4

Cada unidad es un archivo (`content/unidad2.js`, `content/unidad3.js`, `content/unidad4.js`). Subilos a la carpeta `content` del repositorio con **Add file → Upload files**. La app los toma sola la próxima vez que la abras con internet, y tu progreso se mantiene.

## Probarla en la compu

Abrí `index.html` con doble clic. Todo funciona menos la instalación y el modo sin conexión, que necesitan la dirección de GitHub Pages.

## Qué hay en cada archivo

- `index.html`, `app.css`, `app.js`: la app.
- `content/curso.js`: la estructura de la materia y “Antes de empezar”.
- `content/unidad1.js`: tarjetas, preguntas, jefe, figuritas y glosario de la Unidad 1.
- `sw.js` y `manifest.webmanifest`: lo que permite instalarla y usarla sin conexión.
- `fonts/`: tipografía Literata (licencia libre SIL OFL, incluida en `OFL-Literata.txt`).
- `icons/`: íconos de la app.
