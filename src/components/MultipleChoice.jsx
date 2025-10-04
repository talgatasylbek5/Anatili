import { useState } from "react";

export default function MultipleChoice() {
  const questions = [
    {
      q: "Қазақша 'book' сөзі?",
      options: ["кітап", "мектеп", "күн"],
      correct: "кітап",
    },
    {
      q: "Қазақша 'school' сөзі?",
      options: ["кітап", "мектеп", "терезе"],
      correct: "мектеп",
    },
  ];

  const [score, setScore] = useState(0);

  function checkAnswer(ans, correct) {
    if (ans === correct) {
      setScore(score + 1);
    }
  }

  return (
    <div>
      <h2 className="text-3xl font-bold mb-6 text-gray-800">📝 Тест</h2>
      <div className="space-y-6">
        {questions.map((item, i) => (
          <div
            key={i}
            className="p-6 bg-white rounded-xl shadow hover:shadow-lg transition"
          >
            <p className="text-lg font-medium text-gray-700 mb-4">{item.q}</p>
            <div className="grid grid-cols-2 gap-3">
              {item.options.map((opt, j) => (
                <button
                  key={j}
                  onClick={() => checkAnswer(opt, item.correct)}
                  className="px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition"
                >
                  {opt}
                </button>
              ))}
            </div>
          </div>
        ))}
      </div>
      <h3 className="mt-6 font-semibold text-lg">Ұпай: {score}</h3>
    </div>
  );
}
