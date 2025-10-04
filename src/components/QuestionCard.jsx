// src/components/QuestionCard.jsx
import { useState } from "react";

export default function QuestionCard({ q, onCorrect, onWrong }) {
  const [locked, setLocked] = useState(false);
  const [selected, setSelected] = useState(null);

  function choose(opt) {
    if (locked) return;
    setSelected(opt);
    setLocked(true);
    setTimeout(() => {
      if (opt === q.kz) {
        onCorrect();
      } else {
        onWrong();
      }
      setLocked(false);
      setSelected(null);
    }, 700);
  }

  return (
    <div className="bg-white rounded-2xl p-6 shadow-md">
      <div className="mb-4">
        <div className="text-sm text-gray-500">Ағылшынша сөз</div>
        <div className="text-3xl font-extrabold text-indigo-600 mt-2">
          {q.en}
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
        {q.options.map((opt, i) => (
          <button
            key={i}
            onClick={() => choose(opt)}
            className={
              "py-3 px-4 rounded-xl text-sm font-medium shadow-sm transition transform " +
              (selected === opt
                ? opt === q.kz
                  ? "bg-green-500 text-white scale-105"
                  : "bg-red-500 text-white scale-95"
                : "bg-white hover:bg-indigo-50")
            }
            disabled={locked}
          >
            {opt}
          </button>
        ))}
      </div>
    </div>
  );
}
