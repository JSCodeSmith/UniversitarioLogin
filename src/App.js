import { useState } from "react";
import {
  createBrowserRouter,
  RouterProvider,
  Navigate,
} from "react-router-dom";

import Register from "./components/ui/Registrate";
import Login from "./components/ui/Login";
import Dashboard from "./components/ui/panel/Dashboard";
import Examenes from "./components/ui/panel/Examenes";
import Materia from "./components/ui/panel/Materia";
import Perfil from "./components/ui/panel/Perfil";
import Tarea from "./components/ui/panel/Tarea";

function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  const ProtectedRoute = ({ children }) => {
    if (!isLoggedIn) return <Navigate to="/" replace />;
    return children;
  };

  const router = createBrowserRouter([
    { path: "/", element: <Register /> },
    { path: "login", element: <Login setIsLoggedIn={setIsLoggedIn} /> },

    {
      path: "dashboard",
      element: (
        <ProtectedRoute>
          <Dashboard />
        </ProtectedRoute>
      ),
      children: [
        // 🔹 Cuando entres a /dashboard redirige a /dashboard/materia
        { index: true, element: <Navigate to="materia" replace /> },

        { path: "examenes", element: <Examenes /> },
        { path: "tarea", element: <Tarea /> },
        { path: "materia", element: <Materia /> },
        { path: "perfil", element: <Perfil /> },
      ],
    },
  ]);

  return <RouterProvider router={router} />;
}

export default App;
