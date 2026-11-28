import { useState } from "react";
import "./App.css";
import { materialesIniciales } from "./data/materiales.js";
import { estaDisponible, normalizarTexto } from "./utils/materiales.js";
import Encabezado from "./components/Encabezado.jsx";
import FormularioMaterial from "./components/FormularioMaterial.jsx";
import Filtros from "./components/Filtros.jsx";
import ListaMateriales from "./components/ListaMateriales.jsx";
import DetalleMaterial from "./components/DetalleMaterial.jsx";

function App() {
  // ----- ESTADO -----
  // Arreglo completo de materiales (nunca se le quitan elementos al filtrar).
  const [materiales, setMateriales] = useState(materialesIniciales);

  // Estado de los filtros (Ej. 4).
  const [busqueda, setBusqueda] = useState("");
  const [categoriaFiltro, setCategoriaFiltro] = useState("Todas");
  const [soloDisponibles, setSoloDisponibles] = useState(false);

  // ----- FUNCIONES QUE MODIFICAN EL ESTADO -----
  const agregarMaterial = (nuevoMaterial) => {
    setMateriales((prev) => [...prev, nuevoMaterial]);
  };

  // Regresa los tres controles a su valor inicial.
  const limpiarFiltros = () => {
    setBusqueda("");
    setCategoriaFiltro("Todas");
    setSoloDisponibles(false);
  };

  // ----- VALORES DERIVADOS (se calculan, no se guardan en estado) -----
  // Normalizamos la búsqueda una sola vez: sin espacios extremos y en minúsculas.
  const textoBuscado = normalizarTexto(busqueda);

  // filter crea un ARREGLO NUEVO con los que cumplen las tres condiciones.
  // "materiales" queda intacto.
  const materialesFiltrados = materiales.filter((material) => {
    // 1. includes() reconoce el fragmento en cualquier posición del nombre.
    //    Si la búsqueda está vacía, includes("") es true: no filtra nada.
    const coincideNombre = normalizarTexto(material.nombre).includes(textoBuscado);

    // 2. Si está en "Todas", cualquier categoría pasa.
    const coincideCategoria =
      categoriaFiltro === "Todas" || material.categoria === categoriaFiltro;

    // 3. Si la casilla está apagada, pasa cualquiera;
    //    si está encendida, solo los disponibles.
    const cumpleDisponibilidad = !soloDisponibles || estaDisponible(material);

    // Deben cumplirse las TRES al mismo tiempo (&&).
    return coincideNombre && coincideCategoria && cumpleDisponibilidad;
  });

  return (
    <main className="app">
      <Encabezado />
      <div className="columnas">
        <div>
          <FormularioMaterial materiales={materiales} onAgregar={agregarMaterial} />
          <Filtros
            busqueda={busqueda}
            setBusqueda={setBusqueda}
            categoriaFiltro={categoriaFiltro}
            setCategoriaFiltro={setCategoriaFiltro}
            soloDisponibles={soloDisponibles}
            setSoloDisponibles={setSoloDisponibles}
            onLimpiar={limpiarFiltros}
          />
          {/* A la lista le pasamos los FILTRADOS, no el arreglo completo */}
          <ListaMateriales materiales={materialesFiltrados} />
        </div>
        <DetalleMaterial />
      </div>
    </main>
  );
}

export default App;