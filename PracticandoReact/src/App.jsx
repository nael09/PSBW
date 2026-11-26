import './App.css'
import { materialesIniciales } from './data/materiales.js'
import { describirMaterial, estaDisponible, normalizarTexto } from './utils/materiales.js'

function App() {
  return (
    <main>
      <h1>Segunda Vida: banco de materiales para maquetas</h1>
      <p>{normalizarTexto("   PRUEBA De Texto   ")}</p>
      <ul>
        {materialesIniciales.map((material) => (
          <li key={material.id}>
            {describirMaterial(material)} - {estaDisponible(material) ? "Disponible" : "Reservado"}
          </li>
        ))}
      </ul>
    </main>
  )
}

export default App