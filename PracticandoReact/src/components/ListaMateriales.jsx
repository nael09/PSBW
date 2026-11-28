import TarjetaMaterial from "./TarjetaMaterial.jsx";

// Recibe YA FILTRADOS los materiales que debe mostrar.
function ListaMateriales({ materiales }) {
  return (
    <section>
      <h2>Materiales</h2>
      {/* Ternario: si no hay materiales, mensaje; si hay, la lista */}
      {materiales.length === 0 ? (
        <p>No hay materiales que coincidan con los filtros</p>
      ) : (
        <ul className="lista">
          {materiales.map((material) => (
            <TarjetaMaterial key={material.id} material={material} />
          ))}
        </ul>
      )}
    </section>
  );
}

export default ListaMateriales;