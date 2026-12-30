# Tiza

Diario de gimnasio personal en HTML. Sin cuenta ni servidor: entrenamientos, medidas y fotos se guardan solo en el dispositivo (IndexedDB).

`index.html` contiene toda la app. Se genera desde `src/` con `node src/build.mjs`; no se edita a mano.

- `src/data.js`: ejercicios, técnica, rangos y programas.
- `src/logic.js`: planes, progresión, rangos, récords, racha, CSV y respuestas.
- `src/app.js` y `src/style.css`: pantallas.
- `sw.js`: permite abrirla sin conexión (generado).

En el iPhone tiene que abrirse en Safari desde una dirección `https://` y añadirse con Compartir > Añadir a pantalla de inicio. Abrir el archivo desde Archivos no sirve: ahí no funciona ni guarda datos.

Los rangos son estimaciones propias. Fuente Barlow, licencia OFL (`src/fonts/OFL.txt`).
