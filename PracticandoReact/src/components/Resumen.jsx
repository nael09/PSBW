// Componente de presentación: recibe los totales ya calculados por props.
function Resumen({ total, disponibles, reservados, resultados }) {
  return (
    <section className="resumen">
      <h2>Resumen</h2>
      <ul>
        <li>Total registrados: <strong>{total}</strong></li>
        <li>Disponibles: <strong>{disponibles}</strong></li>
        <li>Reservados: <strong>{reservados}</strong></li>
        <li>Resultados con los filtros actuales: <strong>{resultados}</strong></li>
      </ul>

      {/* TERNARIO: alterna entre DOS salidas según una condición */}
      <p>
        {resultados === total
          ? "Se muestran todos los materiales."
          : `Se muestran ${resultados} de ${total} materiales.`}
      </p>

      {/* && : muestra el aviso SOLO si la condición es verdadera.
          Si disponibles no es 0, no se renderiza nada. */}
      {disponibles === 0 && (
        <p role="alert" className="error">
          No hay materiales disponibles: todos están reservados.
        </p>
      )}
    </section>
  );
}

export default Resumen;