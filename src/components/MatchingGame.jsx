import { useState } from "react";

const WORDS = [
  { kz: "Кітап", en: "Book" },
  { kz: "Үй", en: "House" },
  { kz: "Дос", en: "Friend" },
  { kz: "Мектеп", en: "School" },
];

export default function MatchingGame() {
  const [selectedKz, setSelectedKz] = useState(null);
  const [matched, setMatched] = useState([]);
  const [score, setScore] = useState(0);

  function handleSelect(kzWord, enWord) {
    if (!selectedKz) {
      setSelectedKz(kzWord);
    } else {
      if (WORDS.find((w) => w.kz === selectedKz)?.en === enWord) {
        setMatched([...matched, selectedKz]);
        setScore(score + 1);
      }
      setSelectedKz(null);
    }
  }

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gradient-to-br from-pink-500 to-red-500 text-white">
      <div className="bg-white text-gray-800 p-6 rounded-2xl shadow-xl w-full max-w-3xl">
        <h2 className="text-2xl font-bold mb-4">🔗 Сөздерді сәйкестендір</h2>
        <div className="grid grid-cols-2 gap-6">
          {/* Қазақша сөздер */}
          <div className="flex flex-col gap-3">
            {WORDS.map((w, i) => (
              <button
                key={i}
                disabled={matched.includes(w.kz)}
                onClick={() => setSelectedKz(w.kz)}
                className={`px-4 py-2 rounded-xl font-medium transition ${
                  matched.includes(w.kz)
                    ? "bg-green-400 text-white"
                    : selectedKz === w.kz
                    ? "bg-yellow-400"
                    : "bg-indigo-500 hover:bg-indigo-600 text-white"
                }`}
              >
                {w.kz}
              </button>
            ))}
          </div>

          {/* Ағылшынша сөздер */}
          <div className="flex flex-col gap-3">
            {WORDS.map((w, i) => (
              <button
                key={i}
                disabled={matched.includes(w.kz)}
                onClick={() => handleSelect(selectedKz, w.en)}
                className="px-4 py-2 rounded-xl bg-purple-500 text-white font-medium hover:bg-purple-600 transition"
              >
                {w.en}
              </button>
            ))}
          </div>
        </div>

        <p className="mt-6 text-lg font-semibold">Ұпай: {score}</p>
      </div>
    </div>
  );
}
