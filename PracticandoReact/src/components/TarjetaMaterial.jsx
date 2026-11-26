import { estaDisponible } from "../utils/materiales.js";

// Desestructuración de props: en lugar de recibir (props) y escribir
// props.material, extraemos "material" directamente en los parámetros.
function TarjetaMaterial({ material }) {
  // Desestructuramos el objeto para usar sus propiedades más cómodamente.
  // Solo LEEMOS los datos: nunca hacemos material.algo = ...
  const { nombre, categoria, ubicacion } = material;

  return (
    <li className="tarjeta">
      <h3>{nombre}</h3>
      <p>Categoría: {categoria}</p>
      <p>Ubicación: {ubicacion}</p>
      {/* Usamos la función flecha de retorno implícito del Ej. 1 */}
      <p>{estaDisponible(material) ? "✅ Disponible" : "⛔ Reservado"}</p>
    </li>
  );
}

export default TarjetaMaterial;