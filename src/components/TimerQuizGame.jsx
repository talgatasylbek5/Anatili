import { useState, useEffect } from "react";

const QUESTIONS = [
  {
    q: "«Үй» сөзінің ағылшынша аудармасы?",
    options: ["House", "Book", "School"],
    answer: "House",
  },
  {
    q: "«Кітап» сөзінің ағылшынша аудармасы?",
    options: ["Friend", "Book", "Tree"],
    answer: "Book",
  },
  {
    q: "«Дос» сөзінің ағылшынша аудармасы?",
    options: ["School", "Friend", "Car"],
    answer: "Friend",
  },
];

export default function TimerQuizGame() {
  const [index, setIndex] = useState(0);
  const [score, setScore] = useState(0);
  const [time, setTime] = useState(10); 

  const question = QUESTIONS[index];

  useEffect(() => {
    if (time === 0) {
      handleAnswer(null);
    }
    const timer = setInterval(() => {
      setTime((t) => (t > 0 ? t - 1 : 0));
    }, 1000);
    return () => clearInterval(timer);
  }, [time]);

  function handleAnswer(option) {
    if (option === question.answer) {
      setScore(score + 1);
    }
    if (index < QUESTIONS.length - 1) {
      setIndex(index + 1);
      setTime(10);
    } else {
      alert(
        `Ойын аяқталды! Ұпай: ${score + (option === question.answer ? 1 : 0)}/${
          QUESTIONS.length
        }`
      );
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-r from-green-600 to-emerald-400 flex flex-col items-center justify-center text-white">
      <div className="bg-white text-gray-800 p-6 rounded-xl shadow-xl max-w-lg w-full text-center">
        <h2 className="text-2xl font-bold mb-4">⏱ Таймер ойыны</h2>
        <p className="mb-4 text-lg">{question.q}</p>
        <div className="flex flex-col gap-3">
          {question.options.map((opt, i) => (
            <button
              key={i}
              onClick={() => handleAnswer(opt)}
              className="px-4 py-2 rounded-xl bg-indigo-500 hover:bg-indigo-600 text-white transition"
            >
              {opt}
            </button>
          ))}
        </div>
        <p className="mt-4 text-lg">Уақыт: {time} сек</p>
        <p className="mt-2 text-lg font-semibold">Ұпай: {score}</p>
      </div>
    </div>
  );
}
