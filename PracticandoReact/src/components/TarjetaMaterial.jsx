import { estaDisponible } from "../utils/materiales.js";

// Nueva prop: onCambiarDisponibilidad, función de App que reserva o libera.
function TarjetaMaterial({ material, onVerDetalle, onCambiarDisponibilidad }) {
  const { id, nombre, categoria, ubicacion } = material;
  const disponible = estaDisponible(material);

  return (
    <li className="tarjeta">
      <h3>{nombre}</h3>
      <p>Categoría: {categoria}</p>
      <p>Ubicación: {ubicacion}</p>
      <p>{disponible ? "✅ Disponible" : "⛔ Reservado"}</p>

      <button type="button" onClick={() => onVerDetalle(id)}>
        Ver detalle
      </button>

      {/* El texto del botón cambia según el estado (ternario).
          La tarjeta NO modifica el material: solo le avisa a App qué id cambiar. */}
      <button type="button" onClick={() => onCambiarDisponibilidad(id)}>
        {disponible ? "Reservar" : "Liberar"}
      </button>
    </li>
  );
}

export default TarjetaMaterial;