export default function BadgeList() {
  const badges = [
    { title: "🎯 Алғашқы сабақ", color: "from-purple-400 to-pink-500" },
    { title: "🔥 5 сабақ қатарынан", color: "from-orange-400 to-red-500" },
    { title: "⭐ 100 ұпай", color: "from-blue-400 to-green-500" },
  ];

  return (
    <div>
      <h2 className="text-3xl font-bold mb-6 text-gray-800">🎖 Жетістіктер</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {badges.map((badge, i) => (
          <div
            key={i}
            className={`p-6 rounded-xl shadow-lg text-white text-center bg-gradient-to-r ${badge.color} hover:scale-105 transition`}
          >
            <p className="text-lg font-semibold">{badge.title}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
