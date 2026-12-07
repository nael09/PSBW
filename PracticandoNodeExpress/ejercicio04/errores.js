// Herramientas de error compartidas por las rutas del ejercicio 4.

// Error con codigo HTTP. Las rutas lo lanzan con throw y el middleware central lo responde.
class HttpError extends Error {
  constructor(status, mensaje) {
    super(mensaje);
    this.status = status;
  }
}

// Respuesta 404 para cualquier ruta que no coincidió.
function rutaNoEncontrada(req, res) {
  res.status(404).json({ error: "Ruta no encontrada" });
}

// Middleware CENTRAL de errores. Express lo reconoce por tener 4 parámetros.
// Todas las rutas le delegan sus errores, así no se repiten bloques de respuesta.
function manejadorErrores(err, req, res, next) {
  // Errores esperados (400, 422...) lanzados por nosotros.
  if (err instanceof HttpError) {
    return res.status(err.status).json({ error: err.message });
  }
  // JSON mal formado en el cuerpo.
  if (err.type === "entity.parse.failed") {
    return res.status(400).json({ error: "El cuerpo no es un JSON válido" });
  }
  // Cualquier otro error es inesperado: se registra en consola y
  // al cliente solo se le da un mensaje genérico (sin detalles internos).
  console.error("Error inesperado:", err);
  res.status(500).json({ error: "Error interno del servidor" });
}

module.exports = { HttpError, rutaNoEncontrada, manejadorErrores };