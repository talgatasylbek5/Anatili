// src/components/Sidebar.jsx
import { Link } from "react-router-dom";

export default function Sidebar() {
  return (
    <aside className="w-64 bg-gradient-to-b from-indigo-600 to-blue-600 text-white min-h-screen p-6">
      <h3 className="text-lg font-bold mb-6">📚 AnaTili</h3>
      <nav className="space-y-3">
        <Link to="/" className="block px-3 py-2 rounded-lg hover:bg-indigo-500">
          Сабақтар
        </Link>
        <Link
          to="/game"
          className="block px-3 py-2 rounded-lg hover:bg-indigo-500"
        >
          Ойын
        </Link>
        <Link
          to="/animal"
          className="block px-3 py-2 rounded-lg hover:bg-indigo-500"
        >
          Жануарлар ойыны
        </Link>
        <Link
          to="/multiple-choice"
          className="block px-3 py-2 rounded-lg hover:bg-indigo-500"
        >
          Тест
        </Link>
        <Link
          to="/badges"
          className="block px-3 py-2 rounded-lg hover:bg-indigo-500"
        >
          Жетістіктер
        </Link>
        <Link
          to="/fill-blank"
          className="block px-3 py-2 rounded-lg hover:bg-indigo-500"
        >
          Сөйлемді толықтыр
        </Link>

        <Link
          to="/matching"
          className="block px-3 py-2 rounded-lg hover:bg-indigo-500"
        >
          Сәйкестендір
        </Link>

        <Link
          to="/timer-quiz"
          className="block px-3 py-2 rounded-lg hover:bg-indigo-500"
        >
          Таймер ойыны
        </Link>

        <Link to="/rules" className="block px-3 py-2 rounded-lg hover:bg-indigo-500">
           Ережелер
        </Link>
      </nav>
    </aside>
  );
}
