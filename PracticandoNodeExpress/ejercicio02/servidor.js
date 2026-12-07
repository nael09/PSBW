// Ejercicio 2 · Estadísticas con filtros
// POST /api/estadisticas  ->  { mediciones: [...], minimo?: n, maximo?: n }
// Ejecutar desde la raíz: node ejercicio02/servidor.js   (puerto 3002)

const express = require("express");

const app = express();
const PUERTO = 3002;

app.use(express.json());

// Un numero valido debe ser de tipo number y finito (no NaN ni Infinity).
// No se aceptan cadenas como "12".
const esNumeroFinito = (valor) => typeof valor === "number" && Number.isFinite(valor);

// Redondea a dos decimales y conserva el tipo number.
// Number.EPSILON corrige casos como 1.005 que en binario es 1.00499999...
const redondear2 = (valor) => Math.round((valor + Number.EPSILON) * 100) / 100;

app.post("/api/estadisticas", (req, res) => {
  const cuerpo = req.body;

  if (typeof cuerpo !== "object" || cuerpo === null || Array.isArray(cuerpo)) {
    return res.status(400).json({ error: "El cuerpo debe ser un objeto JSON" });
  }

  const { mediciones, minimo, maximo } = cuerpo;
  const errores = [];

  // 1. Validamos el arreglo completo.
  if (!Array.isArray(mediciones)) {
    errores.push({ campo: "mediciones", motivo: "Es obligatorio y debe ser un arreglo" });
  } else if (mediciones.length === 0) {
    errores.push({ campo: "mediciones", motivo: "El arreglo no puede estar vacío" });
  } else {
    mediciones.forEach((valor, indice) => {
      if (!esNumeroFinito(valor)) {
        errores.push({ campo: "mediciones", indice, valor, motivo: "Debe ser un número finito" });
      }
    });
  }

  // Los límites son opcionales: solo se validan si están presentes.
  if (minimo !== undefined && !esNumeroFinito(minimo)) {
    errores.push({ campo: "minimo", valor: minimo, motivo: "Debe ser un número finito" });
  }
  if (maximo !== undefined && !esNumeroFinito(maximo)) {
    errores.push({ campo: "maximo", valor: maximo, motivo: "Debe ser un número finito" });
  }

  if (errores.length > 0) {
    return res.status(400).json({ error: "Datos inválidos", errores });
  }

  // Límites invertidos.
  if (minimo !== undefined && maximo !== undefined && minimo > maximo) {
    return res.status(400).json({ error: "minimo no puede ser mayor que maximo" });
  }

  // 2. filter crea un arreglo NUEVO: el arreglo recibido no se modifica.
  //    Un límite ausente no restringe ese extremo. Los límites son inclusivos.
  const seleccionadas = mediciones.filter(
    (m) => (minimo === undefined || m >= minimo) && (maximo === undefined || m <= maximo)
  );

  // 3. Sin coincidencias: no se divide entre cero.
  if (seleccionadas.length === 0) {
    return res.status(200).json({ cantidad: 0, promedio: null, minimo: null, maximo: null });
  }

  const suma = seleccionadas.reduce((acum, m) => acum + m, 0);
  // reduce en lugar de Math.min(...arr) para no depender del tamaño del arreglo.
  const menor = seleccionadas.reduce((a, b) => (b < a ? b : a));
  const mayor = seleccionadas.reduce((a, b) => (b > a ? b : a));

  return res.status(200).json({
    cantidad: seleccionadas.length,
    promedio: redondear2(suma / seleccionadas.length),
    minimo: menor,
    maximo: mayor,
  });
});

app.use((req, res) => {
  res.status(404).json({ error: "Ruta no encontrada" });
});

app.use((err, req, res, next) => {
  if (err.type === "entity.parse.failed") {
    return res.status(400).json({ error: "El cuerpo no es un JSON válido" });
  }
  console.error(err);
  res.status(500).json({ error: "Error interno del servidor" });
});

app.listen(PUERTO, () => {
  console.log(`Ejercicio 2 escuchando en http://localhost:${PUERTO}`);
});