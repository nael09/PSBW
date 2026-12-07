// Middleware propio: valida el cuerpo ANTES de que llegue al manejador de la ruta.
// Si hay errores responde 400 y NO llama a next(): el manejador de éxito no se ejecuta.

const RANGOS = {
  latitud: { min: -90, max: 90 },
  longitud: { min: -180, max: 180 },
};

// Revisa un campo y devuelve el motivo del error, o null si es valido.
function revisarCampo(cuerpo, campo) {
  const valor = cuerpo[campo];
  const { min, max } = RANGOS[campo];

  if (valor === undefined) return "Es obligatorio";
  // No convertimos cadenas: "19.5" se rechaza.
  if (typeof valor !== "number") return `Debe ser un número, se recibió ${valor === null ? "null" : typeof valor}`;
  if (!Number.isFinite(valor)) return "Debe ser un número finito";
  // Extremos incluidos: -90 y 90 son válidos.
  if (valor < min || valor > max) return `Debe estar entre ${min} y ${max}`;
  return null;
}

function validarCoordenadas(req, res, next) {
  const cuerpo = req.body;

  if (typeof cuerpo !== "object" || cuerpo === null || Array.isArray(cuerpo)) {
    return res.status(400).json({
      errores: [{ campo: "cuerpo", motivo: "Debe ser un objeto JSON con latitud y longitud" }],
    });
  }

  // Acumulamos los errores de AMBOS campos (no nos detenemos en el primero).
  const errores = [];
  for (const campo of ["latitud", "longitud"]) {
    const motivo = revisarCampo(cuerpo, campo);
    if (motivo !== null) {
      errores.push({ campo, motivo });
    }
  }

  if (errores.length > 0) {
    return res.status(400).json({ errores });
  }

  // Datos correctos: pasamos el control al siguiente manejador (la ruta).
  next();
}

module.exports = validarCoordenadas;