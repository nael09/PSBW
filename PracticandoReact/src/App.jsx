import { useState } from "react";
import "./App.css";
import { materialesIniciales } from "./data/materiales.js";
import Encabezado from "./components/Encabezado.jsx";
import FormularioMaterial from "./components/FormularioMaterial.jsx";
import Filtros from "./components/Filtros.jsx";
import ListaMateriales from "./components/ListaMateriales.jsx";
import DetalleMaterial from "./components/DetalleMaterial.jsx";

// App es el componente que COORDINA la aplicación:
// guarda el arreglo de materiales en su estado y lo reparte por props.
function App() {
  // Estado principal. En el Ejercicio 8 lo cambiaremos para leer localStorage.
  const [materiales, setMateriales] = useState(materialesIniciales);

  return (
    <main className="app">
      <Encabezado />
      <div className="columnas">
        <div>
          <FormularioMaterial />
          <Filtros />
          <ListaMateriales materiales={materiales} />
        </div>
        <DetalleMaterial />
      </div>
    </main>
  );
}

export default App;