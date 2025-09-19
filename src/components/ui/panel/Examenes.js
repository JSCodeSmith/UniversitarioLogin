import { useState } from "react";

export default function ExamenesCRUD() {
  const [examenes, setExamenes] = useState([
    { id: 1, nombre: "Matemáticas", fecha: "2025-09-12", estado: "Pendiente" },
    { id: 2, nombre: "Física", fecha: "2025-09-15", estado: "Pendiente" },
    { id: 3, nombre: "Literatura", fecha: "2025-09-20", estado: "Pendiente" },
    { id: 4, nombre: "Historia", fecha: "2025-09-22", estado: "Completado" },
  ]);

  const [nombre, setNombre] = useState("");
  const [fecha, setFecha] = useState("");
  const [estado, setEstado] = useState("Pendiente");

  const [busqueda, setBusqueda] = useState("");
  const [filtroEstado, setFiltroEstado] = useState("");
  const [editarId, setEditarId] = useState(null);

  // ---- Filtrado combinado ----
  const examenesFiltrados = examenes.filter((examen) => {
    const cumpleEstado =
      filtroEstado === "" ||
      examen.estado.toUpperCase() === filtroEstado.toUpperCase();
    const cumpleNombre = examen.nombre
      .toLowerCase()
      .includes(busqueda.toLowerCase());
    return cumpleEstado && cumpleNombre;
  });

  // ---- Crear o Actualizar ----
  const guardarExamen = () => {
    if (nombre.trim() === "" || fecha === "" || estado === "") return;

    if (editarId !== null) {
      // Actualizar
      setExamenes(
        examenes.map((examen) =>
          examen.id === editarId ? { ...examen, nombre, fecha, estado } : examen
        )
      );
      setEditarId(null);
    } else {
      // Crear
      const nuevoExamen = {
        id: Date.now() + Math.floor(Math.random() * 40),
        nombre,
        fecha,
        estado,
      };
      setExamenes([...examenes, nuevoExamen]);
    }

    // Reset campos
    setNombre("");
    setFecha("");
    setEstado("Pendiente");
  };

  // ---- Editar ----
  const editarExamen = (examen) => {
    setNombre(examen.nombre);
    setFecha(examen.fecha);
    setEstado(examen.estado);
    setEditarId(examen.id);
  };

  // ---- Eliminar ----
  const eliminarExamen = (id) => {
    setExamenes(examenes.filter((examen) => examen.id !== id));
  };

  return (
    <div className="p-6 min-h-screen bg-gray-100">
      <h1 className="text-3xl font-bold mb-6">Gestión de Exámenes</h1>

      {/* --- Formulario Crear/Editar --- */}
      <div className="bg-white p-6 rounded-xl shadow mb-8">
        <h2 className="text-2xl font-semibold mb-4">
          {editarId !== null ? "Editar Examen" : "Agregar Examen"}
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <input
            type="text"
            placeholder="Nombre del examen"
            value={nombre}
            onChange={(e) => setNombre(e.target.value)}
            className="border p-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-400"
          />
          <input
            type="date"
            value={fecha}
            onChange={(e) => setFecha(e.target.value)}
            className="border p-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-400"
          />
          <select
            value={estado}
            onChange={(e) => setEstado(e.target.value)}
            className="border p-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-400"
          >
            <option>Pendiente</option>
            <option>Completado</option>
          </select>
          <button
            onClick={guardarExamen}
            className="col-span-1 md:col-span-3 px-6 py-3 bg-indigo-500 text-white rounded-lg hover:bg-indigo-600 transition-all"
          >
            {editarId !== null ? "Actualizar" : "Guardar"}
          </button>
        </div>
      </div>

      {/* --- Filtros y búsqueda --- */}
      <div className="bg-white p-6 rounded-xl shadow mb-8 flex flex-col md:flex-row items-center gap-4">
        <input
          type="text"
          placeholder="Buscar examen"
          value={busqueda}
          onChange={(e) => setBusqueda(e.target.value)}
          className="border p-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-400 flex-1"
        />
        <select
          value={filtroEstado}
          onChange={(e) => setFiltroEstado(e.target.value)}
          className="border p-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-400"
        >
          <option value="">Todos</option>
          <option value="Pendiente">Pendiente</option>
          <option value="Completado">Completado</option>
        </select>
      </div>

      {/* --- Lista de exámenes --- */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {examenesFiltrados.map((examen) => (
          <div
            key={examen.id}
            className={`bg-white p-6 rounded-xl shadow hover:shadow-2xl transform transition-all duration-300 hover:scale-105 ${
              examen.estado === "Completado" ? "opacity-60" : ""
            }`}
          >
            <h3 className="text-xl font-semibold mb-2">{examen.nombre}</h3>
            <p className="text-gray-600 mb-2">Fecha: {examen.fecha}</p>
            <p
              className={`font-medium mb-4 ${
                examen.estado === "Completado"
                  ? "text-green-600"
                  : "text-yellow-600"
              }`}
            >
              {examen.estado}
            </p>
            <div className="flex gap-2">
              <button
                onClick={() => editarExamen(examen)}
                className="px-4 py-2 bg-yellow-400 text-white rounded-lg hover:bg-yellow-500 transition-all"
              >
                Editar
              </button>
              <button
                onClick={() => eliminarExamen(examen.id)}
                className="px-4 py-2 bg-red-500 text-white rounded-lg hover:bg-red-600 transition-all"
              >
                Eliminar
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
