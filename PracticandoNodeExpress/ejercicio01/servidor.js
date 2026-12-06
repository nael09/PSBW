// Ejercicio 1 · Conversión de duraciones por lote
// POST /api/duraciones  ->  convierte un arreglo de segundos a horas, minutos y segundos.
// Ejecutar desde la raíz: node ejercicio01/servidor.js   (puerto 3001)

const express = require("express");

const app = express();
const PUERTO = 3001;

// Convierte el cuerpo JSON de la petición en un objeto (req.body).
app.use(express.json());

// Revisa un elemento del arreglo.
// Devuelve null si es válido, o un texto con el motivo si es inválido.
function motivoInvalido(valor) {
  if (valor === null) return "No puede ser null";
  // typeof evita aceptar cadenas numéricas como "90".
  if (typeof valor !== "number") return `Debe ser un número, se recibió ${typeof valor}`;
  if (!Number.isFinite(valor)) return "Debe ser un número finito";
  if (!Number.isInteger(valor)) return "Debe ser un número entero, sin decimales";
  if (valor < 0) return "No puede ser negativo";
  // Number.isSafeInteger: entre -(2^53 - 1) y 2^53 - 1. Fuera de ahí se pierde precisión.
  if (!Number.isSafeInteger(valor)) return "Está fuera del rango de enteros seguros de JavaScript";
  return null;
}

// Convierte segundos totales en { segundosOriginales, horas, minutos, segundos }.
function convertir(total) {
  const horas = Math.floor(total / 3600);
  const minutos = Math.floor((total % 3600) / 60); // siempre entre 0 y 59
  const segundos = total % 60;                     // siempre entre 0 y 59
  return { segundosOriginales: total, horas, minutos, segundos };
}

app.post("/api/duraciones", (req, res) => {
  const cuerpo = req.body;

  // Errores generales, el cuerpo no es objeto, falta el arreglo o está vacío.
  if (typeof cuerpo !== "object" || cuerpo === null || Array.isArray(cuerpo)) {
    return res.status(400).json({ error: "El cuerpo debe ser un objeto JSON con la propiedad segundos" });
  }
  if (!Array.isArray(cuerpo.segundos)) {
    return res.status(400).json({ error: "Falta la propiedad segundos o no es un arreglo" });
  }
  if (cuerpo.segundos.length === 0) {
    return res.status(400).json({ error: "El arreglo segundos no puede estar vacío" });
  }

  // 1. Validamos todos los elementos antes de convertir cualquiera.
  const errores = [];
  cuerpo.segundos.forEach((valor, indice) => {
    const motivo = motivoInvalido(valor);
    if (motivo !== null) {
      errores.push({ indice, valor, motivo });
    }
  });

  // 3. Si hay al menos un error se rechaza el lote completo (sin conversiones parciales).
  if (errores.length > 0) {
    return res.status(400).json({ error: "El lote contiene entradas inválidas", errores });
  }

  // 2. Todo es válido: map conserva el orden original.
  const resultados = cuerpo.segundos.map(convertir);
  return res.status(200).json({ resultados });
});

// Ruta inexistente -> 404 en JSON.
app.use((req, res) => {
  res.status(404).json({ error: "Ruta no encontrada" });
});

// Manejador de errores (4 parámetros). Atiende, por ejemplo, un JSON mal escrito.
app.use((err, req, res, next) => {
  if (err.type === "entity.parse.failed") {
    return res.status(400).json({ error: "El cuerpo no es un JSON válido" });
  }
  console.error(err);
  res.status(500).json({ error: "Error interno del servidor" });
});

app.listen(PUERTO, () => {
  console.log(`Ejercicio 1 escuchando en http://localhost:${PUERTO}`);
});