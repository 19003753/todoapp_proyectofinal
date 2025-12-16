export default function TaskDetail({ task }) {
  return (
    <section className="card">
      <h2>Detalles de tarea</h2>

      {!task ? (
        <p className="muted">Selecciona una tarea para ver sus detalles.</p>
      ) : (
        <div className="detail">
          <div>
            <strong>Nombre:</strong> {task.name}
          </div>
          <div>
            <strong>Descripción:</strong> {task.desc}
          </div>
          <div>
            <strong>Tipo:</strong> {task.type}
          </div>
          <div>
            <strong>Estado:</strong> {task.done ? "Completada" : "Pendiente"}
          </div>
        </div>
      )}
    </section>
  );
}
