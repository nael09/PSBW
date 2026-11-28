import { useState } from "react";
import { categorias } from "../data/materiales.js";
import { normalizarTexto } from "../utils/materiales.js";

// Props:
//  - materiales: arreglo actual (solo lo LEEMOS para detectar duplicados)
//  - onAgregar: función de App que agrega el material al estado
function FormularioMaterial({ materiales, onAgregar }) {
  // Un estado por cada campo: esto los vuelve "campos controlados".
  // El valor que se ve en el input SIEMPRE sale del estado.
  const [nombre, setNombre] = useState("");
  const [descripcion, setDescripcion] = useState("");
  const [categoria, setCategoria] = useState("");
  const [ubicacion, setUbicacion] = useState("");

  // Mensajes que se muestran dentro de la interfaz (no usamos alert()).
  const [error, setError] = useState("");
  const [exito, setExito] = useState("");

  const enviar = (e) => {
    // 1. Evita que el navegador recargue la página al enviar el formulario.
    e.preventDefault();

    // Quitamos espacios al inicio y al final de cada campo.
    // Si alguien escribe "    ", después del trim queda "" (texto vacío).
    const nombreLimpio = nombre.trim();
    const descripcionLimpia = descripcion.trim();
    const ubicacionLimpia = ubicacion.trim();

    // 2 y 3. Todos los campos con información y no solo espacios.
    // Un texto vacío "" es falsy, por eso !nombreLimpio es true si está vacío.
    if (!nombreLimpio || !descripcionLimpia || !categoria || !ubicacionLimpia) {
      setError("Completa todos los campos. No se aceptan campos con solo espacios.");
      setExito("");
      return; // Salimos SIN limpiar el formulario: se conservan los datos.
    }

    // 4. Duplicados: mismo nombre Y misma ubicación, sin importar
    // mayúsculas ni espacios. some() devuelve true si al menos uno coincide.
    const duplicado = materiales.some(
      (material) =>
        normalizarTexto(material.nombre) === normalizarTexto(nombreLimpio) &&
        normalizarTexto(material.ubicacion) === normalizarTexto(ubicacionLimpia)
    );

    if (duplicado) {
      setError(`Ya existe "${nombreLimpio}" en "${ubicacionLimpia}".`);
      setExito("");
      return;
    }

    // 5. Datos válidos: armamos el nuevo objeto.
    // Date.now() da los milisegundos actuales, así el id es único y no cambia después.
    const nuevoMaterial = {
      id: `mat-${Date.now()}`,
      nombre: nombreLimpio,
      descripcion: descripcionLimpia,
      categoria,
      ubicacion: ubicacionLimpia,
      reservado: false,
    };

    // Le pedimos a App que lo agregue (el hijo no toca el arreglo).
    onAgregar(nuevoMaterial);

    // 6. Limpiamos el formulario y mostramos confirmación.
    setNombre("");
    setDescripcion("");
    setCategoria("");
    setUbicacion("");
    setError("");
    setExito(`"${nombreLimpio}" se registró correctamente.`);
  };

  return (
    <section>
      <h2>Registrar material</h2>
      <form onSubmit={enviar} className="formulario">
        <label htmlFor="nombre">Nombre</label>
        <input
          id="nombre"
          value={nombre}
          onChange={(e) => setNombre(e.target.value)}
        />

        <label htmlFor="descripcion">Descripción</label>
        <input
          id="descripcion"
          value={descripcion}
          onChange={(e) => setDescripcion(e.target.value)}
        />

        <label htmlFor="categoria">Categoría</label>
        <select
          id="categoria"
          value={categoria}
          onChange={(e) => setCategoria(e.target.value)}
        >
          {/* Opción vacía para obligar a elegir una categoría */}
          <option value="">Selecciona una categoría</option>
          {categorias.map((cat) => (
            <option key={cat} value={cat}>
              {cat}
            </option>
          ))}
        </select>

        <label htmlFor="ubicacion">Ubicación</label>
        <input
          id="ubicacion"
          value={ubicacion}
          onChange={(e) => setUbicacion(e.target.value)}
        />

        <button type="submit">Registrar</button>
      </form>

      {/* Renderizado condicional con &&: solo aparece si hay mensaje */}
      {error && <p role="alert" className="error">{error}</p>}
      {exito && <p role="status" className="exito">{exito}</p>}
    </section>
  );
}

export default FormularioMaterial;