import { describirMaterial, estaDisponible } from "../utils/materiales.js";

// Props:
//  - seleccionadoId: id guardado en el estado de App (o null si no hay selección)
//  - material: resultado del find (o undefined si ese id ya no existe)
//  - onCerrar: función de App para quitar la selección
function DetalleMaterial({ seleccionadoId, material, onCerrar }) {
  // Caso 1: no hay selección.
  // Usamos "return temprano": cada caso devuelve su propio JSX.
  if (seleccionadoId === null) {
    return (
      <section className="detalle">
        <h2>Detalle</h2>
        <p>Selecciona un material para consultar sus datos</p>
      </section>
    );
  }

  // Caso 2: hay un id guardado, pero find no encontró ningún material con él.
  if (!material) {
    return (
      <section className="detalle">
        <h2>Detalle</h2>
        <p className="error">
          El material seleccionado ya no existe. Puede que se hayan restablecido los datos.
        </p>
        <button type="button" onClick={onCerrar}>
          Cerrar detalle
        </button>
      </section>
    );
  }

  // Caso 3: se encontró el material y mostramos TODOS sus datos.
  return (
    <section className="detalle">
      <h2>Detalle</h2>
      {/* Aquí usamos la función declarada del Ej. 1 */}
      <h3>{describirMaterial(material)}</h3>
      <dl>
        <dt>Id</dt>
        <dd>{material.id}</dd>
        <dt>Nombre</dt>
        <dd>{material.nombre}</dd>
        <dt>Descripción</dt>
        <dd>{material.descripcion}</dd>
        <dt>Categoría</dt>
        <dd>{material.categoria}</dd>
        <dt>Ubicación</dt>
        <dd>{material.ubicacion}</dd>
        <dt>Estado</dt>
        <dd>{estaDisponible(material) ? "Disponible" : "Reservado"}</dd>
      </dl>
      <button type="button" onClick={onCerrar}>
        Cerrar detalle
      </button>
    </section>
  );
}

export default DetalleMaterial;