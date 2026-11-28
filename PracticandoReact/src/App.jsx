import { useState } from "react";
import "./App.css";
import { materialesIniciales } from "./data/materiales.js";
import { estaDisponible, normalizarTexto } from "./utils/materiales.js";
import Encabezado from "./components/Encabezado.jsx";
import FormularioMaterial from "./components/FormularioMaterial.jsx";
import Filtros from "./components/Filtros.jsx";
import ListaMateriales from "./components/ListaMateriales.jsx";
import DetalleMaterial from "./components/DetalleMaterial.jsx";
import Resumen from "./components/Resumen.jsx";

function App() {
  // ----- ESTADO -----
  const [materiales, setMateriales] = useState(materialesIniciales);

  // Filtros (Ej. 4)
  const [busqueda, setBusqueda] = useState("");
  const [categoriaFiltro, setCategoriaFiltro] = useState("Todas");
  const [soloDisponibles, setSoloDisponibles] = useState(false);

  // Selección (Ej. 5): solo el id; null = nada seleccionado
  const [seleccionadoId, setSeleccionadoId] = useState(null);

  // ----- FUNCIONES QUE MODIFICAN EL ESTADO -----
  const agregarMaterial = (nuevoMaterial) => {
    setMateriales((prev) => [...prev, nuevoMaterial]);
  };

  const limpiarFiltros = () => {
    setBusqueda("");
    setCategoriaFiltro("Todas");
    setSoloDisponibles(false);
  };

  const verDetalle = (id) => {
    setSeleccionadoId(id);
  };

  const cerrarDetalle = () => {
    setSeleccionadoId(null);
  };

    // Reserva o libera un material SIN modificar el estado directamente.
  const cambiarDisponibilidad = (id) => {
    setMateriales((prev) =>
      // map crea un ARREGLO NUEVO del mismo tamaño.
      prev.map((material) =>
        material.id === id
          ? // Al que coincide: OBJETO NUEVO con spread.
            // ...material copia id, nombre, descripción, etc.
            // y después sobrescribimos solo "reservado" con su valor contrario.
            { ...material, reservado: !material.reservado }
          : // A los demás los devolvemos sin cambios.
            material
      )
    );
  };

  // ----- VALORES DERIVADOS (se calculan en cada render) -----
  const textoBuscado = normalizarTexto(busqueda);

  const materialesFiltrados = materiales.filter((material) => {
    const coincideNombre = normalizarTexto(material.nombre).includes(textoBuscado);
    const coincideCategoria =
      categoriaFiltro === "Todas" || material.categoria === categoriaFiltro;
    const cumpleDisponibilidad = !soloDisponibles || estaDisponible(material);
    return coincideNombre && coincideCategoria && cumpleDisponibilidad;
  });

  // Se busca en el arreglo COMPLETO para que el detalle no dependa de los filtros.
  const materialSeleccionado = materiales.find(
    (material) => material.id === seleccionadoId
  );

    // Resumen (Ej. 7): valores DERIVADOS, se calculan en cada render.
  const total = materiales.length;
  // Pasamos estaDisponible directamente a filter: filter la llama con cada material.
  const disponibles = materiales.filter(estaDisponible).length;
  const reservados = total - disponibles;
  const resultados = materialesFiltrados.length;

  // ----- INTERFAZ -----
  return (
    <main className="app">
      <Encabezado />
      <Resumen
        total={total}
        disponibles={disponibles}
        reservados={reservados}
        resultados={resultados}
      />
      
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
          <ListaMateriales materiales={materialesFiltrados} onVerDetalle={verDetalle} onCambiarDisponibilidad={cambiarDisponibilidad} />
        </div>
        <DetalleMaterial
          seleccionadoId={seleccionadoId}
          material={materialSeleccionado}
          onCerrar={cerrarDetalle}
        />
      </div>
    </main>
  );
}

export default App;