// Ejercicio 4 · Router y manejo centralizado de errores
// Este archivo SOLO arranca el servidor y conecta las piezas.
// Ejecutar desde la raíz:  node ejercicio04/servidor.js   (puerto 3004)

const express = require("express");
const operaciones = require("./rutas/operaciones.js");
const { rutaNoEncontrada, manejadorErrores } = require("./errores.js");

const app = express();
const PUERTO = 3004;

app.use(express.json());

// Todas las rutas del router quedan bajo /api/operaciones
app.use("/api/operaciones", operaciones);

// Si ninguna ruta coincidió: 404 en JSON.
app.use(rutaNoEncontrada);

// Middleware central de errores: SIEMPRE al final.
app.use(manejadorErrores);

app.listen(PUERTO, () => {
  console.log(`Ejercicio 4 escuchando en http://localhost:${PUERTO}`);
  if (process.env.DEMO_ERROR === "1") {
    console.log("Ruta de demostración de error 500 activa: /api/operaciones/error-prueba");
  }
});