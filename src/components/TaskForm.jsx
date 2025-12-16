import { TASK_TYPES } from "../data/taskTypes";

export default function TaskForm({ onAdd }) {
  function handleSubmit(e) {
    e.preventDefault();

    const form = e.target;
    const name = form.name.value.trim();
    const desc = form.desc.value.trim();
    const type = form.type.value;

    if (!name || !desc || !type) return;

    onAdd({
      name,
      desc,
      type,
    });

    form.reset();
    form.type.value = "trabajo";
  }

  return (
    <section className="card">
      <h2>Agregar tareas</h2>

      <form className="form" onSubmit={handleSubmit}>
        <label>
          Nombre
          <input
            type="text"
            name="name"
            placeholder="Ej: Estudiar parcial"
            required
          />
        </label>

        <label>
          Descripción
          <textarea
            name="desc"
            placeholder="Ej: Repasar unidades 1–3"
            required
          />
        </label>

        <label>
          Tipo
          <select name="type" defaultValue="trabajo">
            {TASK_TYPES.map((t) => (
              <option key={t.value} value={t.value}>
                {t.label}
              </option>
            ))}
          </select>
        </label>

        <button className="btn" type="submit">
          Guardar tarea
        </button>
      </form>
    </section>
  );
}
