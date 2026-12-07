// Router con las operaciones matematicas. Se monta en /api/operaciones desde servidor.js.

const express = require("express");
const { HttpError } = require("../errores.js");

const router = express.Router();

// Lee un query param numérico y lo valida.
// Los query params SIEMPRE llegan como texto (o como arreglo si se repiten).
function leerNumero(query, nombre) {
  const texto = query[nombre];

  if (texto === undefined) {
    throw new HttpError(400, `Falta el parámetro ${nombre}`);
  }
  // ?a=1&a=2 llega como ["1","2"]
  if (Array.isArray(texto)) {
    throw new HttpError(400, `El parámetro ${nombre} está repetido`);
  }
  if (typeof texto !== "string" || texto.trim() === "") {
    throw new HttpError(400, `El parámetro ${nombre} está vacío`);
  }

  const numero = Number(texto);
  // Number("abc") es NaN; Number("Infinity") es Infinity. Ambos se rechazan.
  if (!Number.isFinite(numero)) {
    throw new HttpError(400, `El parámetro ${nombre} debe ser un número finito`);
  }
  return numero;
}

// GET /api/operaciones/division?a=...&b=...
router.get("/division", (req, res) => {
  const a = leerNumero(req.query, "a");
  const b = leerNumero(req.query, "b");

  if (b === 0) {
    // 422: los datos tienen el formato correcto, pero la operación no está permitida.
    throw new HttpError(422, "Operación no permitida: división entre cero");
  }
  res.status(200).json({ resultado: a / b });
});

// GET /api/operaciones/raiz?valor=...
router.get("/raiz", (req, res) => {
  const valor = leerNumero(req.query, "valor");

  if (valor < 0) {
    throw new HttpError(422, "Operación no permitida: raíz cuadrada de un número negativo");
  }
  res.status(200).json({ resultado: Math.sqrt(valor) });
});

// Ruta SOLO para demostrar el 500 genérico. Se activa iniciando el servidor
// con la variable de entorno DEMO_ERROR=1 (ver README). Normalmente no existe.
if (process.env.DEMO_ERROR === "1") {
  router.get("/error-prueba", () => {
    throw new Error("Fallo simulado con detalles internos que el cliente no debe ver");
  });
}

// En Express 5, un error lanzado con throw dentro de una ruta
// se envía automáticamente al middleware de errores (no hace falta try/catch).

module.exports = router;