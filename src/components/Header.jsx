// src/components/Header.jsx
import { useUser } from "../context/UserContext";

export default function Header() {
  const { state } = useUser();
  return (
    <header className="bg-white border-b">
      <div className="max-w-6xl mx-auto px-4 py-3 flex items-center justify-between">
        <div className="flex items-center gap-4">
          <div className="text-2xl font-bold text-indigo-600">AnaTili.kz</div>
          <div className="text-sm text-gray-500">
            Қазақ тілін ойын арқылы үйрен
          </div>
        </div>
        <div className="flex items-center gap-4">
          <div className="text-sm text-gray-600">{state.username}</div>
          <div className="text-sm font-medium text-gray-900">{state.xp} XP</div>
        </div>
      </div>
    </header>
  );
}
