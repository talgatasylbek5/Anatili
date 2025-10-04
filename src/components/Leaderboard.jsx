export default function Leaderboard() {
  const players = [
    { name: "Айгерім", score: 120 },
    { name: "Нұржан", score: 100 },
    { name: "Ермек", score: 80 },
  ];

  return (
    <div>
      <h2 className="text-2xl font-bold mb-4">🏆 Рейтинг</h2>
      <ul className="space-y-2">
        {players.map((p, i) => (
          <li
            key={i}
            className="bg-white p-3 rounded shadow flex justify-between"
          >
            <span>{p.name}</span>
            <span>{p.score} ұпай</span>
          </li>
        ))}
      </ul>
    </div>
  );
}
