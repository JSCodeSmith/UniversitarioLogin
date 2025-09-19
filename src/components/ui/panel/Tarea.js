import { useState } from "react";
import CalendarioExamen from "./CalendarioExamen";

export default function Tareas() {
  const [tareas, setTareas] = useState([
    { id: 1, titulo: "Math Homework", fecha: "2025-09-05", completada: false },
    {
      id: 2,
      titulo: "Physics Lab Report",
      fecha: "2025-09-07",
      completada: true,
    },
    {
      id: 3,
      titulo: "Literature Essay",
      fecha: "2025-09-10",
      completada: false,
    },
    {
      id: 4,
      titulo: "History Presentation",
      fecha: "2025-09-12",
      completada: false,
    },
  ]);

  const [nuevoTitulo, setNuevoTitulo] = useState("");
  const [nuevoFecha, setNuevoFecha] = useState("");
  const [nuevoCompletada, setNuevoCompletada] = useState(false);

  // --- Crear nueva tarea ---
  function agregarTarea() {
    if (nuevoTitulo.trim() === "" || nuevoFecha.trim() === "") return;
    const nuevaTarea = {
      id: Date.now() + Math.random() * 100,
      titulo: nuevoTitulo,
      fecha: nuevoFecha,
      completada: nuevoCompletada,
    };
    setTareas([...tareas, nuevaTarea]);
    setNuevoTitulo("");
    setNuevoFecha("");
    setNuevoCompletada(false);
  }

  // --- Toggle completada ---
  function toggleCompletada(id) {
    setTareas(
      tareas.map((tarea) =>
        tarea.id === id ? { ...tarea, completada: !tarea.completada } : tarea
      )
    );
  }

  // --- Eliminar tarea ---
  function eliminarTarea(id) {
    setTareas(tareas.filter((tarea) => tarea.id !== id));
  }

  return (
    <div className="p-6 min-h-screen bg-gray-100">
      <h1 className="text-3xl font-bold mb-6">Mis Tareas</h1>

      {/* Inputs para agregar */}
      <div className="mb-6 flex flex-wrap gap-2 items-center">
        <input
          type="text"
          placeholder="Título"
          value={nuevoTitulo}
          onChange={(e) => setNuevoTitulo(e.target.value)}
          className="px-2 py-1 rounded border"
        />
        <input
          type="date"
          value={nuevoFecha}
          onChange={(e) => setNuevoFecha(e.target.value)}
          className="px-2 py-1 rounded border"
        />
        <label className="flex items-center gap-1">
          <input
            type="checkbox"
            checked={nuevoCompletada}
            onChange={(e) => setNuevoCompletada(e.target.checked)}
          />
          Completada
        </label>
        <button
          onClick={agregarTarea}
          className="px-4 py-2 bg-indigo-500 text-white rounded-lg hover:bg-indigo-600"
        >
          Agregar
        </button>
      </div>

      {/* Lista de tareas */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {tareas.map((tarea) => (
          <div
            key={tarea.id}
            className={`bg-white rounded-xl shadow-lg p-6 transform transition-all duration-500 hover:scale-105 hover:shadow-2xl ${
              tarea.completada ? "opacity-60" : ""
            }`}
          >
            <h2 className="text-xl font-semibold mb-2">{tarea.titulo}</h2>
            <p className="text-gray-600 mb-4">Fecha: {tarea.fecha}</p>

            {/* Botones para toggle */}
            <div className="flex gap-2 mb-2">
              <button
                onClick={() => toggleCompletada(tarea.id)}
                className={`px-3 py-1 rounded-lg font-medium transition-all duration-300 ${
                  tarea.completada
                    ? "bg-green-500 text-white hover:bg-green-600"
                    : "bg-gray-300 text-gray-700 hover:bg-gray-400"
                }`}
              >
                {tarea.completada ? "Completada ✅" : "Marcar como completada"}
              </button>

              <button
                onClick={() => eliminarTarea(tarea.id)}
                className="px-3 py-1 bg-red-500 text-white rounded hover:bg-red-600"
              >
                Eliminar
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* ✅ Calendario como “footer” */}
      <section className="bg-gray-100 p-8 mt-16">
        {tareas.length > 0 && <CalendarioExamen eventos={tareas} />}
      </section>
    </div>
  );
}
