import { useState, useEffect } from "react";
import "./App.css";
import { materialesIniciales } from "./data/materiales.js";
import { estaDisponible, normalizarTexto } from "./utils/materiales.js";
import Encabezado from "./components/Encabezado.jsx";
import Resumen from "./components/Resumen.jsx";
import FormularioMaterial from "./components/FormularioMaterial.jsx";
import Filtros from "./components/Filtros.jsx";
import ListaMateriales from "./components/ListaMateriales.jsx";
import DetalleMaterial from "./components/DetalleMaterial.jsx";

// Nombre de la "llave" con la que guardamos los datos en localStorage.
const CLAVE_STORAGE = "segunda-vida-materiales";

// Lee los materiales guardados. Si no hay nada (o el dato está dañado),
// devuelve los seis materiales iniciales.
function cargarMateriales() {
  const guardados = localStorage.getItem(CLAVE_STORAGE);

  // getItem devuelve null si la llave no existe (primera vez que se abre la app).
  if (guardados === null) {
    return materialesIniciales;
  }

  // JSON.parse convierte el texto guardado de vuelta a un arreglo de objetos.
  // try/catch evita que la app se rompa si alguien dejó un texto inválido.
  try {
    return JSON.parse(guardados);
  } catch {
    return materialesIniciales;
  }
}

function App() {
  // ----- ESTADO -----
  // INICIALIZACIÓN PEREZOSA: le pasamos la FUNCIÓN (sin paréntesis),
  // y React la ejecuta solo en el primer render.
  // Así el estado arranca con lo guardado ANTES de que el useEffect guarde algo.
  const [materiales, setMateriales] = useState(cargarMateriales);

  // Filtros (Ej. 4)
  const [busqueda, setBusqueda] = useState("");
  const [categoriaFiltro, setCategoriaFiltro] = useState("Todas");
  const [soloDisponibles, setSoloDisponibles] = useState(false);

  // Selección (Ej. 5)
  const [seleccionadoId, setSeleccionadoId] = useState(null);

  // Contador que usamos como key del formulario para "reiniciarlo" (Ej. 8).
  const [versionFormulario, setVersionFormulario] = useState(0);

  // ----- PERSISTENCIA (Ej. 8) -----
  // Se ejecuta después de cada render en el que "materiales" haya cambiado.
  // JSON.stringify convierte el arreglo a texto, porque localStorage solo guarda texto.
  useEffect(() => {
    localStorage.setItem(CLAVE_STORAGE, JSON.stringify(materiales));
  }, [materiales]); // Dependencia: solo se vuelve a ejecutar cuando cambia materiales.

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

  const cambiarDisponibilidad = (id) => {
    setMateriales((prev) =>
      prev.map((material) =>
        material.id === id
          ? { ...material, reservado: !material.reservado }
          : material
      )
    );
  };

  // Restablecer datos iniciales (Ej. 8).
  const restablecerDatos = () => {
    // Copia de los 6 originales (todos con reservado: false).
    // Esto también elimina los materiales que se habían agregado.
    // Al cambiar "materiales", el useEffect lo guarda en localStorage.
    setMateriales(materialesIniciales.map((material) => ({ ...material })));
    setSeleccionadoId(null);   // limpia la selección
    limpiarFiltros();          // limpia los filtros
    setVersionFormulario((v) => v + 1); // nueva key: el formulario se reinicia con sus mensajes en blanco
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

  const materialSeleccionado = materiales.find(
    (material) => material.id === seleccionadoId
  );

  const total = materiales.length;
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
      <button type="button" className="restablecer" onClick={restablecerDatos}>
        Restablecer datos iniciales
      </button>

      <div className="columnas">
        <div>
          <FormularioMaterial
            key={versionFormulario}
            materiales={materiales}
            onAgregar={agregarMaterial}
          />
          <Filtros
            busqueda={busqueda}
            setBusqueda={setBusqueda}
            categoriaFiltro={categoriaFiltro}
            setCategoriaFiltro={setCategoriaFiltro}
            soloDisponibles={soloDisponibles}
            setSoloDisponibles={setSoloDisponibles}
            onLimpiar={limpiarFiltros}
          />
          <ListaMateriales
            materiales={materialesFiltrados}
            onVerDetalle={verDetalle}
            onCambiarDisponibilidad={cambiarDisponibilidad}
          />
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