import { useState, useEffect } from "react";

export default function Perfil() {
  const [usuario, setUsuario] = useState({
    nombre: "",
    carrera: "",
    semestre: 1,
    correo: "",
    avatar: "",
  });
  const [editMode, setEditMode] = useState(false);
  const [formData, setFormData] = useState({ ...usuario });

  // --- Inicializar IndexedDB ---
  useEffect(() => {
    const request = window.indexedDB.open("PerfilDB", 1);

    request.onupgradeneeded = (event) => {
      const db = event.target.result;
      if (!db.objectStoreNames.contains("usuarios")) {
        const store = db.createObjectStore("usuarios", { keyPath: "id" });
        store.createIndex("nombre", "nombre", { unique: false });
      }
    };

    request.onsuccess = (event) => {
      const db = event.target.result;
      const transaction = db.transaction("usuarios", "readonly");
      const store = transaction.objectStore("usuarios");
      const getRequest = store.get(1); // siempre id=1 para el usuario actual

      getRequest.onsuccess = () => {
        if (getRequest.result) {
          setUsuario(getRequest.result);
          setFormData(getRequest.result);
        }
      };

      getRequest.onerror = () => console.error("Error al obtener usuario");
    };

    request.onerror = () => console.error("Error al abrir la DB");
  }, []);

  // --- Manejo de inputs ---
  const handleChange = (e) => {
    const { name, value, files } = e.target;
    if (name === "avatar" && files && files[0]) {
      const reader = new FileReader();
      reader.onload = () => {
        setFormData({ ...formData, avatar: reader.result });
      };
      reader.readAsDataURL(files[0]);
    } else {
      setFormData({ ...formData, [name]: value });
    }
  };

  // --- Guardar en IndexedDB ---
  const handleSave = () => {
    if (formData.nombre.trim() === "" || formData.carrera.trim() === "") {
      alert("Nombre y carrera no pueden estar vacíos");
      return;
    }

    const regexCorreo = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!formData.correo.includes("@") || !regexCorreo.test(formData.correo)) {
      alert("Correo inválido");
      return;
    }

    setUsuario({ ...formData });
    setEditMode(false);

    const request = window.indexedDB.open("PerfilDB", 1);
    request.onsuccess = (event) => {
      const db = event.target.result;
      const transaction = db.transaction("usuarios", "readwrite");
      const store = transaction.objectStore("usuarios");
      const putRequest = store.put({ ...formData, id: 1 });

      putRequest.onsuccess = () => console.log("Usuario guardado en IndexedDB");
      putRequest.onerror = () => console.error("Error guardando usuario");
    };
  };

  const handleCancel = () => {
    setFormData({ ...usuario });
    setEditMode(false);
  };

  return (
    <div className="p-6 min-h-screen bg-gray-100">
      <h1 className="text-3xl font-bold mb-6">Perfil de Usuario</h1>

      <div className="bg-white rounded-xl shadow-lg p-6 max-w-3xl mx-auto transform transition-all duration-500 hover:scale-102">
        <div className="flex items-center mb-6">
          <img
            src={usuario.avatar || "https://i.pravatar.cc/150?img=3"}
            alt="Avatar"
            className="w-24 h-24 rounded-full border-4 border-indigo-500 mr-6 transition-all duration-500 hover:scale-105"
          />
          <div>
            {editMode ? (
              <>
                <input
                  type="file"
                  name="avatar"
                  onChange={handleChange}
                  className="mb-2"
                />
                <input
                  type="text"
                  name="nombre"
                  value={formData.nombre}
                  onChange={handleChange}
                  className="border px-2 py-1 rounded w-full mb-1"
                  placeholder="Nombre"
                />
                <input
                  type="text"
                  name="carrera"
                  value={formData.carrera}
                  onChange={handleChange}
                  className="border px-2 py-1 rounded w-full mb-1"
                  placeholder="Carrera"
                />
                <input
                  type="number"
                  name="semestre"
                  value={formData.semestre}
                  onChange={handleChange}
                  className="border px-2 py-1 rounded w-full mb-1"
                  placeholder="Semestre"
                />
                <input
                  type="email"
                  name="correo"
                  value={formData.correo}
                  onChange={handleChange}
                  className="border px-2 py-1 rounded w-full mb-1"
                  placeholder="Correo"
                />
              </>
            ) : (
              <>
                <h2 className="text-2xl font-bold">{usuario.nombre}</h2>
                <p className="text-gray-600">{usuario.carrera}</p>
                <p className="text-gray-500">Semestre: {usuario.semestre}</p>
                <p className="text-gray-700">{usuario.correo}</p>
              </>
            )}
          </div>
        </div>

        <div className="flex space-x-4 mt-4">
          {editMode ? (
            <>
              <button
                onClick={handleSave}
                className="px-4 py-2 bg-green-500 text-white rounded-lg hover:bg-green-600 transition-all duration-300"
              >
                Guardar
              </button>
              <button
                onClick={handleCancel}
                className="px-4 py-2 bg-gray-300 text-gray-700 rounded-lg hover:bg-gray-400 transition-all duration-300"
              >
                Cancelar
              </button>
            </>
          ) : (
            <button
              onClick={() => setEditMode(true)}
              className="px-4 py-2 bg-indigo-500 text-white rounded-lg hover:bg-indigo-600 transition-all duration-300"
            >
              Editar Perfil
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
