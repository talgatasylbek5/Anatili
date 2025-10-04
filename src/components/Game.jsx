// src/components/Game.jsx
import { useEffect, useState } from "react";
import QuestionCard from "./QuestionCard";
import Timer from "./Timer";
import ProgressBar from "./ProgressBar";
import { useUser } from "../context/UserContext";

const SAMPLE_QUESTIONS = [
  { en: "book", kz: "кітап", options: ["кітап", "мектеп", "күн"] },
  { en: "school", kz: "мектеп", options: ["кітап", "мектеп", "терезе"] },
  { en: "sun", kz: "күн", options: ["ай", "күн", "жер"] },
  { en: "apple", kz: "алма", options: ["алма", "келесі", "ата"] },
  { en: "water", kz: "су", options: ["жан", "су", "жер"] },
];

export default function Game() {
  const { state, dispatch } = useUser();
  const [questions] = useState(shuffleArray(SAMPLE_QUESTIONS));
  const [index, setIndex] = useState(0);
  const [score, setScore] = useState(0);
  const [lives, setLives] = useState(3);
  const [timeLeft, setTimeLeft] = useState(20);
  const [roundOver, setRoundOver] = useState(false);

  useEffect(() => {
    if (timeLeft === 0) {
      handleWrong();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [timeLeft]);

  function onCorrect() {
    setScore((s) => s + 10);
    dispatch({ type: "ADD_XP", payload: 10 });
    nextQuestion();
  }

  function handleWrong() {
    setLives((l) => l - 1);
    if (lives - 1 <= 0) {
      setRoundOver(true);
    } else {
      nextQuestion();
    }
  }

  function nextQuestion() {
    setTimeLeft(20);
    if (index + 1 < questions.length) {
      setIndex(index + 1);
    } else {
      setRoundOver(true);
    }
  }

  function restart() {
    setIndex(0);
    setScore(0);
    setLives(3);
    setTimeLeft(20);
    setRoundOver(false);
  }

  return (
    <div className="p-6">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-2xl font-bold text-gray-800">
          Ойын: Сөздерді сәйкестендіру
        </h2>
        <div className="flex items-center gap-4">
          <div className="text-sm text-gray-600">
            Ұпай: <span className="font-medium text-gray-900">{score}</span>
          </div>
          <div className="flex items-center gap-1">
            {Array.from({ length: lives }).map((_, i) => (
              <svg
                key={i}
                className="w-6 h-6 text-red-500"
                viewBox="0 0 24 24"
                fill="currentColor"
              >
                <path d="M12 21s-7-4.35-9.5-7.03C-0.5 9.98 4 4 8.5 6.5 11 8 12 11 12 11s1-3 3.5-4.5C20 4 24.5 9.98 21.5 13.97 19 16.65 12 21 12 21z" />
              </svg>
            ))}
            {lives === 0 && (
              <span className="text-sm text-gray-500 ml-2">Ойын бітті</span>
            )}
          </div>
        </div>
      </div>

      <ProgressBar progress={Math.round((index / questions.length) * 100)} />

      <div className="mt-6">
        {!roundOver ? (
          <>
            <div className="flex items-center justify-between mb-4">
              <div className="text-sm text-gray-600">
                Сұрақ {index + 1} / {questions.length}
              </div>
              <Timer seconds={timeLeft} onTick={(s) => setTimeLeft(s)} />
            </div>

            <QuestionCard
              key={index}
              q={questions[index]}
              onCorrect={() => onCorrect()}
              onWrong={() => handleWrong()}
            />
          </>
        ) : (
          <div className="bg-white rounded-xl p-6 shadow-lg text-center">
            <h3 className="text-2xl font-bold mb-2">Ойын аяқталды</h3>
            <p className="text-gray-600 mb-4">
              Сіздің ұпайыңыз: <span className="font-semibold">{score}</span>
            </p>
            <div className="flex justify-center gap-3">
              <button
                onClick={restart}
                className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition"
              >
                Қайта ойнау
              </button>
              <button
                onClick={() =>
                  dispatch({
                    type: "ADD_BADGE",
                    payload: `Ойынға қатысушы - ${score} ұпай`,
                  })
                }
                className="px-4 py-2 bg-green-500 text-white rounded-lg hover:bg-green-600 transition"
              >
                Бейдж қосу
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

// utility
function shuffleArray(arr) {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}
