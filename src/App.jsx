import { useMemo, useState } from "react";
import Header from "./components/Header";
import Stats from "./components/Stats";
import TaskForm from "./components/TaskForm";
import TaskList from "./components/TaskList";
import TaskDetail from "./components/TaskDetail";

export default function App() {
  const [tasks, setTasks] = useState([]);
  const [selectedId, setSelectedId] = useState(null);

  function addTask({ name, desc, type }) {
    const newTask = {
      id: crypto.randomUUID(),
      name,
      desc,
      type,
      done: false,
    };
    setTasks((prev) => [newTask, ...prev]);
    setSelectedId(newTask.id);
  }

  function toggleDone(id) {
    setTasks((prev) =>
      prev.map((t) => (t.id === id ? { ...t, done: !t.done } : t))
    );
  }

  function deleteTask(id) {
    setTasks((prev) => prev.filter((t) => t.id !== id));
    setSelectedId((prev) => (prev === id ? null : prev));
  }

  const pending = useMemo(() => tasks.filter((t) => !t.done).length, [tasks]);
  const done = useMemo(() => tasks.filter((t) => t.done).length, [tasks]);
  const selectedTask = tasks.find((t) => t.id === selectedId) || null;

  return (
    <>
      <Header />

      <main className="container">
        <Stats pending={pending} done={done} />
        <TaskForm onAdd={addTask} />

        <TaskList
          tasks={tasks}
          onSelect={setSelectedId}
          onToggleDone={toggleDone}
          onDelete={deleteTask}
        />

        <TaskDetail task={selectedTask} />
      </main>
    </>
  );
}
