import { useState } from "react";

export default function FillBlank() {
  const [answer, setAnswer] = useState("");
  const correctAnswer = "кітап";

  function check() {
    if (answer.trim().toLowerCase() === correctAnswer) {
      alert("✅ Дұрыс!");
    } else {
      alert("❌ Қате!");
    }
  }

  return (
    <div>
      <h2 className="text-2xl font-bold mb-4">✏️ Бос орынды толтыр</h2>
      <p>"book" сөзі қазақша қалай?</p>
      <input
        type="text"
        className="border p-2 rounded mr-2"
        value={answer}
        onChange={(e) => setAnswer(e.target.value)}
      />
      <button
        className="bg-green-500 text-white px-3 py-1 rounded"
        onClick={check}
      >
        Тексеру
      </button>
    </div>
  );
}
