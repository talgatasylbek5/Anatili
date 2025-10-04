// src/components/AnimalGame.jsx
import { useState } from "react";

const ITEMS = [
  { id: 1, name: "қызғылт краб", color: "bg-pink-400", type: "🦀" },
  { id: 2, name: "жасыл тышқан", color: "bg-green-500", type: "🐭" },
  { id: 3, name: "сары краб", color: "bg-yellow-400", type: "🦀" }, 
  { id: 4, name: "көк краб", color: "bg-blue-400", type: "🦀" },
  { id: 5, name: "күлгін құс", color: "bg-purple-500", type: "🐦" },
  { id: 6, name: "қызғылт құс", color: "bg-pink-300", type: "🐦" },
];

export default function AnimalGame() {
  const [task, setTask] = useState("қызғылт краб");
  const [score, setScore] = useState(0);
  const [stars, setStars] = useState(1);

  function handleClick(item) {
    if (item.name === task) {
      setScore(score + 1);
      setStars(Math.min(stars + 1, 10));
      // Жаңа кездейсоқ тапсырма таңдау
      const next = ITEMS[Math.floor(Math.random() * ITEMS.length)];
      setTask(next.name);
    } else {
      setStars(Math.max(stars - 1, 0));
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-indigo-900 to-indigo-800 text-white relative overflow-hidden">
      {/* Үстіңгі панель */}
      <div className="flex justify-between items-center px-6 py-4">
        <div className="text-lg font-semibold">🎮 Ойын ережесі</div>
        <div className="flex gap-1">
          {Array.from({ length: 10 }).map((_, i) => (
            <span
              key={i}
              className={i < stars ? "text-yellow-400" : "text-gray-500"}
            >
              ★
            </span>
          ))}
        </div>
      </div>

      {/* Тапсырма */}
      <div className="flex justify-center mt-4">
        <div className="bg-indigo-600 px-6 py-3 rounded-xl shadow-lg flex items-center gap-2">
          <span className="text-orange-400">🔊</span>
          <span className="font-medium">Тапсырма: {task}</span>
        </div>
      </div>

      {/* Ойын алаңы */}
      <div className="grid grid-cols-3 gap-6 px-8 mt-10">
        {ITEMS.map((item) => (
          <button
            key={item.id}
            onClick={() => handleClick(item)}
            className={`flex flex-col items-center justify-center p-6 rounded-2xl shadow-lg hover:scale-105 transition transform ${item.color}`}
          >
            <div className="text-5xl">{item.type}</div>
            {/* <div className="mt-2 text-sm font-semibold">{item.name}</div> */}
          </button>
        ))}
      </div>

      {/* Төменгі панель */}
      <div className="flex justify-center gap-4 mt-10">
        <button className="px-6 py-3 bg-indigo-700 rounded-lg hover:bg-indigo-600 transition">
          ⬅ Қайту
        </button>
        <button className="px-6 py-3 bg-pink-600 rounded-lg hover:bg-pink-500 transition">
          ✅ Нәтижені көру
        </button>
      </div>
    </div>
  );
}
