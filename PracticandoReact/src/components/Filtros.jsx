import { categorias } from "../data/materiales.js";

// Componente controlado "desde afuera": no tiene estado propio.
// Los valores y las funciones para cambiarlos vienen de App por props.
function Filtros({
  busqueda,
  setBusqueda,
  categoriaFiltro,
  setCategoriaFiltro,
  soloDisponibles,
  setSoloDisponibles,
  onLimpiar,
}) {
  return (
    <section>
      <h2>Buscar y filtrar</h2>
      <div className="filtros">
        <label htmlFor="busqueda">Buscar por nombre</label>
        <input
          id="busqueda"
          type="search"
          value={busqueda}
          onChange={(e) => setBusqueda(e.target.value)}
          placeholder="Ej. cart"
        />

        <label htmlFor="categoriaFiltro">Categoría</label>
        <select
          id="categoriaFiltro"
          value={categoriaFiltro}
          onChange={(e) => setCategoriaFiltro(e.target.value)}
        >
          <option value="Todas">Todas</option>
          {categorias.map((cat) => (
            <option key={cat} value={cat}>
              {cat}
            </option>
          ))}
        </select>

        {/* En un checkbox el valor se lee con e.target.checked (true/false),
            no con e.target.value */}
        <label className="casilla">
          <input
            type="checkbox"
            checked={soloDisponibles}
            onChange={(e) => setSoloDisponibles(e.target.checked)}
          />
          Solo disponibles
        </label>

        <button type="button" onClick={onLimpiar}>
          Limpiar filtros
        </button>
      </div>
    </section>
  );
}

export default Filtros;