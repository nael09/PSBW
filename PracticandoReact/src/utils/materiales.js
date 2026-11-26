// Funciones auxiliares. El ejercicio pide tres formas distintas de escribir una función.

// 1) Función DECLARADA con la palabra function.
// Recibe un material y devuelve un texto con su nombre y ubicación.
// Desestructuramos el objeto para tomar solo las propiedades que necesitamos.
export function describirMaterial({ nombre, ubicacion }) {
  return `${nombre} (${ubicacion})`;
}

// 2) Función FLECHA con RETORNO IMPLÍCITO.
// No lleva llaves ni la palabra return: el resultado de la expresión se devuelve solo.
// Un material está disponible cuando NO está reservado.
export const estaDisponible = (material) => !material.reservado;

// 3) Función FLECHA con BLOQUE y RETURN EXPLÍCITO.
// Lleva llaves { }, así que hay que escribir return.
// trim() quita los espacios del inicio y del final; toLowerCase() pasa todo a minúsculas.
// Ejemplo: "  Cartón Corrugado " -> "cartón corrugado"
export const normalizarTexto = (texto) => {
  const resultado = texto.trim().toLowerCase();
  return resultado;
};