export default function Stats({ pending, done }) {
  return (
    <section className="card">
      <h2>Pantalla de inicio</h2>
      <div className="stats">
        <div className="stat">
          <span className="stat__label">Pendientes</span>
          <span className="stat__value">{pending}</span>
        </div>
        <div className="stat">
          <span className="stat__label">Completadas</span>
          <span className="stat__value">{done}</span>
        </div>
      </div>
    </section>
  );
}
