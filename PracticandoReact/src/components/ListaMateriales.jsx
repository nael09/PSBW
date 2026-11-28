import TarjetaMaterial from "./TarjetaMaterial.jsx";

// Solo pasa las funciones de App a cada tarjeta.
function ListaMateriales({ materiales, onVerDetalle, onCambiarDisponibilidad }) {
  return (
    <section>
      <h2>Materiales</h2>
      {materiales.length === 0 ? (
        <p>No hay materiales que coincidan con los filtros</p>
      ) : (
        <ul className="lista">
          {materiales.map((material) => (
            <TarjetaMaterial
              key={material.id}
              material={material}
              onVerDetalle={onVerDetalle}
              onCambiarDisponibilidad={onCambiarDisponibilidad}
            />
          ))}
        </ul>
      )}
    </section>
  );
}

export default ListaMateriales;