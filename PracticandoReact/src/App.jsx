import { useState } from "react";
import "./App.css";
import { materialesIniciales } from "./data/materiales.js";
import Encabezado from "./components/Encabezado.jsx";
import FormularioMaterial from "./components/FormularioMaterial.jsx";
import Filtros from "./components/Filtros.jsx";
import ListaMateriales from "./components/ListaMateriales.jsx";
import DetalleMaterial from "./components/DetalleMaterial.jsx";
  // Recibe un material nuevo desde el formulario y lo agrega al estado.
  // Usamos prev (el estado anterior) y creamos un ARREGLO NUEVO con spread:
  // [...prev, nuevo] copia todos los anteriores y añade el nuevo al final.
  // No usamos push() porque eso modificaría el arreglo original.
  const agregarMaterial = (nuevoMaterial) => {
    setMateriales((prev) => [...prev, nuevoMaterial]);
  };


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
          <FormularioMaterial materiales={materiales} onAgregar={agregarMaterial} />
          <Filtros />
          <ListaMateriales materiales={materiales} />
        </div>
        <DetalleMaterial />
      </div>
    </main>
  );
}

export default App;