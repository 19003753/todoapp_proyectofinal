export default function TaskList({ tasks, onSelect, onToggleDone, onDelete }) {
  return (
    <section className="card">
      <h2>Lista de tareas</h2>

      {tasks.length === 0 ? (
        <p className="muted">No hay tareas todavía. Agrega una arriba.</p>
      ) : (
        <ul className="list">
          {tasks.map((t) => (
            <li key={t.id} className="item">
              <div className="item__top">
                <div>
                  <div className={t.done ? "title done" : "title"}>
                    {t.name}
                  </div>
                  <div className="muted">{t.desc}</div>
                </div>

                <span className="badge">{t.type}</span>
              </div>

              <div className="row">
                <button
                  className="smallbtn"
                  type="button"
                  onClick={() => onSelect(t.id)}
                >
                  Ver
                </button>

                <button
                  className="smallbtn"
                  type="button"
                  onClick={() => onToggleDone(t.id)}
                >
                  {t.done ? "Desmarcar" : "Completar"}
                </button>

                <button
                  className="smallbtn"
                  type="button"
                  onClick={() => onDelete(t.id)}
                >
                  Eliminar
                </button>
              </div>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}
