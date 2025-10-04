
import { useState } from "react";

const QUESTIONS = [
  {
    sentence: "Менің атым _____.",
    answer: "Айжан",
    options: ["Айжан", "Кітап", "Қала"],
  },
  {
    sentence: "Ол мектепке _____.",
    answer: "барды",
    options: ["жеді", "барды", "ойнады"],
  },
  {
    sentence: "Бұл - ____ үй.",
    answer: "үлкен",
    options: ["кіші", "үлкен", "жақсы"],
  },
];

export default function FillBlankGame() {
  const [index, setIndex] = useState(0);
  const [score, setScore] = useState(0);
  const [feedback, setFeedback] = useState("");

  const question = QUESTIONS[index];

  function handleAnswer(option) {
    if (option === question.answer) {
      setScore(score + 1);
      setFeedback("✅ Дұрыс!");
    } else {
      setFeedback("❌ Қате!");
    }

   
    setTimeout(() => {
      if (index < QUESTIONS.length - 1) {
        setIndex(index + 1);
        setFeedback("");
      } else {
        setFeedback(
          `Ойын аяқталды! Ұпай: ${
            score + (option === question.answer ? 1 : 0)
          }/${QUESTIONS.length}`
        );
      }
    }, 1000);
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-purple-900 to-indigo-800 text-white flex flex-col items-center justify-center">
      <div className="bg-white text-gray-800 p-8 rounded-2xl shadow-2xl w-full max-w-xl text-center">
        <h2 className="text-2xl font-bold mb-6">✏️ Сөйлемді толықтыр</h2>

        <p className="text-lg mb-6">
          {question.sentence.replace("_____", "______")}
        </p>

        <div className="grid grid-cols-3 gap-4">
          {question.options.map((opt, i) => (
            <button
              key={i}
              onClick={() => handleAnswer(opt)}
              className="px-4 py-2 rounded-xl bg-indigo-500 text-white font-medium hover:bg-indigo-600 transition"
            >
              {opt}
            </button>
          ))}
        </div>

        {feedback && <p className="mt-6 text-lg font-semibold">{feedback}</p>}
      </div>

      <div className="mt-6">
        <p className="text-lg font-medium">Ұпай: {score}</p>
      </div>
    </div>
  );
}
