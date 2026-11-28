import { estaDisponible } from "../utils/materiales.js";

// Nueva prop: onVerDetalle, función de App que guarda el id seleccionado.
function TarjetaMaterial({ material, onVerDetalle }) {
  const { id, nombre, categoria, ubicacion } = material;

  return (
    <li className="tarjeta">
      <h3>{nombre}</h3>
      <p>Categoría: {categoria}</p>
      <p>Ubicación: {ubicacion}</p>
      <p>{estaDisponible(material) ? "✅ Disponible" : "⛔ Reservado"}</p>

      {/* Usamos una función flecha para no ejecutar onVerDetalle al renderizar:
          solo se ejecuta cuando se hace clic, y le manda el id de ESTA tarjeta. */}
      <button type="button" onClick={() => onVerDetalle(id)}>
        Ver detalle
      </button>
    </li>
  );
}

export default TarjetaMaterial;