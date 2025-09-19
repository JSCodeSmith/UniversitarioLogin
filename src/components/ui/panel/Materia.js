import { useState } from "react";

export default function Materias() {
  const [materias, setMaterias] = useState([
    { id: 1, nombre: "Matemáticas", progreso: 80, color: "bg-blue-500" },
    { id: 2, nombre: "Física", progreso: 65, color: "bg-green-500" },
    { id: 3, nombre: "Literatura", progreso: 90, color: "bg-purple-500" },
    { id: 4, nombre: "Historia", progreso: 75, color: "bg-yellow-500" },
  ]);

  // --- Inputs para agregar ---
  const [nuevoNombre, setNuevoNombre] = useState("");
  const [nuevoProgreso, setNuevoProgreso] = useState("");
  const [nuevoColor, setNuevoColor] = useState("bg-blue-500");

  // --- Filtrado y búsqueda ---
  const [busqueda, setBusqueda] = useState("");
  const [filtroProgreso, setFiltroProgreso] = useState("");

  // --- Modal de edición ---
  const [modalVisible, setModalVisible] = useState(false);
  const [editarMateriaId, setEditarMateriaId] = useState(null);
  const [editarNombre, setEditarNombre] = useState("");
  const [editarProgreso, setEditarProgreso] = useState("");
  const [editarColor, setEditarColor] = useState("bg-blue-500");

  // --- Crear ---
  function agregarMateria() {
    if (!nuevoNombre.trim() || !nuevoProgreso || !nuevoColor) return;
    const nuevaMateria = {
      id: Date.now() + Math.random() * 40,
      nombre: nuevoNombre,
      progreso: Number(nuevoProgreso),
      color: nuevoColor,
    };
    setMaterias([...materias, nuevaMateria]);
    setNuevoNombre("");
    setNuevoProgreso("");
  }

  // --- Abrir modal para editar ---
  function abrirModal(materia) {
    setEditarMateriaId(materia.id);
    setEditarNombre(materia.nombre);
    setEditarProgreso(materia.progreso);
    setEditarColor(materia.color);
    setModalVisible(true);
  }

  // --- Actualizar ---
  function actualizarMateria() {
    setMaterias(
      materias.map((m) =>
        m.id === editarMateriaId
          ? {
              ...m,
              nombre: editarNombre,
              progreso: Number(editarProgreso),
              color: editarColor,
            }
          : m
      )
    );
    setModalVisible(false);
  }

  // --- Eliminar ---
  function eliminarMateria(id) {
    setMaterias(materias.filter((m) => m.id !== id));
  }

  // --- Filtrado y búsqueda ---
  const materiasFiltradas = materias
    .filter((m) => m.nombre.toLowerCase().includes(busqueda.toLowerCase()))
    .filter((m) =>
      filtroProgreso === ""
        ? true
        : filtroProgreso === "mayor50"
        ? m.progreso > 50
        : m.progreso <= 50
    );

  // --- Ordenar ---
  const materiasOrdenadas = [...materiasFiltradas].sort(
    (a, b) => b.progreso - a.progreso
  );

  return (
    <div className="p-6 min-h-screen bg-gray-100">
      <h1 className="text-3xl font-bold mb-6">Mis Materias</h1>

      {/* --- Agregar nueva materia --- */}
      <div className="mb-6 flex flex-wrap gap-2 items-center">
        <input
          type="text"
          placeholder="Nombre"
          value={nuevoNombre}
          onChange={(e) => setNuevoNombre(e.target.value)}
          className="px-2 py-1 rounded border"
        />
        <input
          type="number"
          placeholder="Progreso %"
          value={nuevoProgreso}
          onChange={(e) => setNuevoProgreso(e.target.value)}
          className="px-2 py-1 rounded border w-24"
        />
        <select
          value={nuevoColor}
          onChange={(e) => setNuevoColor(e.target.value)}
          className="px-2 py-1 rounded border"
        >
          <option value="bg-blue-500">Azul</option>
          <option value="bg-green-500">Verde</option>
          <option value="bg-purple-500">Morado</option>
          <option value="bg-yellow-500">Amarillo</option>
          <option value="bg-red-500">Rojo</option>
        </select>
        <button
          onClick={agregarMateria}
          className="px-4 py-2 bg-indigo-500 text-white rounded-lg hover:bg-indigo-600"
        >
          Agregar
        </button>
      </div>

      {/* --- Filtrado y búsqueda --- */}
      <div className="mb-6 flex gap-2">
        <input
          type="text"
          placeholder="Buscar materia..."
          value={busqueda}
          onChange={(e) => setBusqueda(e.target.value)}
          className="px-2 py-1 rounded border"
        />
        <select
          value={filtroProgreso}
          onChange={(e) => setFiltroProgreso(e.target.value)}
          className="px-2 py-1 rounded border"
        >
          <option value="">Todos</option>
          <option value="mayor50">Progreso 50%</option>
          <option value="menor50">Progreso ≤ 50%</option>
        </select>
      </div>

      {/* --- Tarjetas de materias --- */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-2 xl:grid-cols-3 gap-6">
        {materiasOrdenadas.map((materia) => (
          <div
            key={materia.id}
            className={`bg-white rounded-xl shadow-lg p-6 transform transition-all duration-500 hover:scale-105 hover:shadow-2xl`}
          >
            <h2 className="text-xl font-semibold mb-4">{materia.nombre}</h2>
            <div className="w-full bg-gray-200 rounded-full h-4 mb-2 overflow-hidden">
              <div
                className={`${materia.color} h-4 rounded-full transition-all duration-700`}
                style={{ width: `${materia.progreso}%` }}
              ></div>
            </div>
            <p className="text-gray-700 font-medium">
              Progreso: {materia.progreso}%
            </p>

            {/* Botones CRUD */}
            <div className="mt-4 flex gap-2">
              <button
                onClick={() => abrirModal(materia)}
                className="px-3 py-1 bg-green-500 text-white rounded hover:bg-green-600"
              >
                Editar
              </button>
              <button
                onClick={() => eliminarMateria(materia.id)}
                className="px-3 py-1 bg-red-500 text-white rounded hover:bg-red-600"
              >
                Eliminar
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* --- Modal de edición --- */}
      {modalVisible && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex justify-center items-center">
          <div className="bg-white p-6 rounded-lg w-96">
            <h2 className="text-xl font-bold mb-4">Editar Materia</h2>
            <input
              type="text"
              placeholder="Nombre"
              value={editarNombre}
              onChange={(e) => setEditarNombre(e.target.value)}
              className="px-2 py-1 rounded border w-full mb-2"
            />
            <input
              type="number"
              placeholder="Progreso %"
              value={editarProgreso}
              onChange={(e) => setEditarProgreso(e.target.value)}
              className="px-2 py-1 rounded border w-full mb-2"
            />
            <select
              value={editarColor}
              onChange={(e) => setEditarColor(e.target.value)}
              className="px-2 py-1 rounded border w-full mb-4"
            >
              <option value="bg-blue-500">Azul</option>
              <option value="bg-green-500">Verde</option>
              <option value="bg-purple-500">Morado</option>
              <option value="bg-yellow-500">Amarillo</option>
              <option value="bg-red-500">Rojo</option>
            </select>
            <div className="flex justify-end gap-2">
              <button
                onClick={() => setModalVisible(false)}
                className="px-4 py-2 bg-gray-300 rounded hover:bg-gray-400"
              >
                Cancelar
              </button>
              <button
                onClick={actualizarMateria}
                className="px-4 py-2 bg-green-500 text-white rounded hover:bg-green-600"
              >
                Guardar
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
