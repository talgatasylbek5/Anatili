// src/components/Login.jsx
import { useState } from "react";

export default function Login({ onLogin }) {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();

   
    if (username === "admin" && password === "1234") {
      onLogin(username);
    } else {
      setError("❌ Логин немесе құпиясөз дұрыс емес!");
    }
  };

  return (
    <div
      className="min-h-screen flex items-center justify-center bg-cover bg-center"
      style={{
        backgroundImage:
          "url('https://images.unsplash.com/photo-1508780709619-79562169bc64?auto=format&fit=crop&w=1600&q=80')",
      }}
    >
      <div className="bg-white/80 backdrop-blur-md p-8 rounded-2xl shadow-2xl w-96 border border-white/40">
       
        <div className="flex justify-center mb-6">
          <img
            src="https://cdn-icons-png.flaticon.com/512/847/847969.png"
            alt="User Icon"
            className="w-20 h-20 rounded-full border-4 border-indigo-500 shadow-md"
          />
        </div>

        <h2 className="text-3xl font-bold text-center mb-6 text-indigo-700">
          Қош келдіңіз!
        </h2>

        <form onSubmit={handleSubmit} className="flex flex-col gap-4">
          <input
            type="text"
            placeholder="Логин"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            className="border p-3 rounded-lg focus:ring-2 focus:ring-indigo-400 outline-none shadow-sm"
          />
          <input
            type="password"
            placeholder="Құпиясөз"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="border p-3 rounded-lg focus:ring-2 focus:ring-indigo-400 outline-none shadow-sm"
          />

          {error && (
            <p className="text-red-500 text-sm font-semibold text-center">
              {error}
            </p>
          )}

          <button
            type="submit"
            className="bg-gradient-to-r from-indigo-500 to-purple-600 text-white py-3 rounded-lg font-semibold hover:from-indigo-600 hover:to-purple-700 shadow-lg transition"
          >
            🚀 Кіру
          </button>
        </form>

        <p className="text-sm text-center text-gray-600 mt-4">
          Тест үшін: <b>admin / 1234</b>
        </p>
      </div>
    </div>
  );
}
