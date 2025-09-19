import { useState, useEffect } from "react";
import axios from "axios";
import { Link } from "react-router-dom";
import { useNavigate } from "react-router-dom";

export default function Login({ setIsLoggedIn }) {
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    console.log({ email, password });
    const exito = await consumirApi();
    console.log("Rediccion", exito);

    if (exito) {
      navigate("/dashboard");
      setIsLoggedIn(true);
    }
  };

  const consumirApi = async () => {
    try {
      setLoading(true);
      setError("");
      setSuccess(false);

      const response = await axios.post(
        "http://localhost:3005/api/users/login",
        {
          email,
          password,
        }
      );

      if (response.data.token) {
        setSuccess(response.data.msg); // "Login exitoso 🎉"
        return true;
      } else {
        // En caso raro que no haya token
        setError(response.data.msg || "Error desconocido");
        return false;
      }
    } catch (err) {
      setError(err.response?.data?.msg || "Error en la autenticación");

      return false;
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex items-center justify-center min-h-screen bg-gray-900 p-4">
      <div
        className={`relative bg-gradient-to-r from-purple-500 via-indigo-500 to-pink-500 rounded-3xl p-1 w-full max-w-md transform transition-all duration-500 animate-gradient ${
          error ? "animate-shake border-2 border-red-400" : ""
        } ${success ? "scale-105" : ""}`}
      >
        <div className="bg-gray-900 rounded-3xl p-8">
          <h2 className="text-2xl font-bold text-center mb-6 text-white">
            Iniciar Sesión
          </h2>

          {error && (
            <div className="mb-4 p-2 bg-red-100 text-red-700 rounded transition-opacity duration-300">
              {error}
            </div>
          )}

          {success && (
            <div className="mb-4 p-2 bg-green-100 text-green-700 rounded transition-opacity duration-300">
              {success}
            </div>
          )}

          <form onSubmit={handleSubmit} className="flex flex-col gap-6">
            <input
              type="text"
              placeholder="Correo electrónico"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="bg-transparent border-b-2 border-gray-600 placeholder-gray-400 text-white focus:border-purple-400 focus:outline-none transition-colors duration-300 py-2"
            />

            <input
              type="password"
              placeholder="Contraseña"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="bg-transparent border-b-2 border-gray-600 placeholder-gray-400 text-white focus:border-purple-400 focus:outline-none transition-colors duration-300 py-2"
            />

            <button
              type="submit"
              className={`p-3 rounded-lg bg-purple-500 text-white font-bold hover:bg-purple-600 transition-all duration-300 ${
                loading ? "opacity-70 cursor-not-allowed" : ""
              }`}
              disabled={loading}
            >
              {loading ? "Cargando..." : "Iniciar Sesión"}
            </button>
          </form>

          <p className="text-sm text-gray-400 mt-4 text-center">
            No tienes una cuenta{" "}
            <Link
              to="/"
              className="font-semibold text-blue-400 hover:text-blue-600"
            >
              Crea aquí
            </Link>
          </p>
        </div>
      </div>

      {/* Animación de degradado */}
      <style>
        {`
          @keyframes gradient {
              0% { background-position: 0% 50%; }
              50% { background-position: 100% 50%; }
              100% { background-position: 0% 50%; }
            }
            .animate-gradient {
              background-size: 300% 300%;
              animation: gradient 6s ease infinite;
            }
            @keyframes shake {
              0% { transform: translateX(0); }
              25% { transform: translateX(-5px); }
              50% { transform: translateX(5px); }
              75% { transform: translateX(-5px); }
              100% { transform: translateX(0); }
            }
            .animate-shake {
              animation: shake 0.5s;
          }
        `}
      </style>
    </div>
  );
}
