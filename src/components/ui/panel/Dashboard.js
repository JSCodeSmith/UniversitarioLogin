import { useState } from "react";
import { Link, Outlet } from "react-router-dom";

export default function Dashboard() {
  const [sidebarOpen, setSidebarOpen] = useState(true);

  return (
    <div className="flex min-h-screen bg-gray-100">
      {/* Sidebar */}
      <div
        className={`bg-white shadow-lg transition-all duration-300 ${
          sidebarOpen ? "w-64" : "w-16"
        }`}
      >
        <div className="p-4 font-bold text-xl border-b">Universitario</div>
        <ul className="mt-4 space-y-2">
          <li>{sidebarOpen ? <Link to="materia">Materias</Link> : "M"}</li>
          <li>{sidebarOpen ? <Link to="tarea">Tareas</Link> : "T"}</li>
          <li>{sidebarOpen ? <Link to="examenes">Exámenes</Link> : "E"}</li>
          <li>{sidebarOpen ? <Link to="perfil">Perfil</Link> : "P"}</li>
        </ul>
      </div>

      {/* Main content */}
      <div className="flex-1 p-6">
        <h1 className="text-3xl font-bold mb-6">Bienvenido al Dashboard</h1>

        {/* Aquí se renderizan las rutas hijas */}
        <div className="bg-white p-6 rounded shadow">
          <Outlet />
        </div>
      </div>
    </div>
  );
}
