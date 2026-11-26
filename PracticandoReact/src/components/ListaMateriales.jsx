import TarjetaMaterial from "./TarjetaMaterial.jsx";

// Recibe el arreglo de materiales por props (desestructurado).
// Usa map para generar una TarjetaMaterial por cada material.
function ListaMateriales({ materiales }) {
  return (
    <section>
      <h2>Materiales</h2>
      <ul className="lista">
        {materiales.map((material) => (
          // key estable: usamos el id del material, NO el índice del map.
          // Si usáramos el índice, al filtrar o agregar materiales React
          // podría confundir qué tarjeta es cuál.
          <TarjetaMaterial key={material.id} material={material} />
        ))}
      </ul>
    </section>
  );
}

export default ListaMateriales;