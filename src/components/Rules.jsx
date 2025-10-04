export default function Rules() {
  const rules = [
    {
      title: "Зат есім",
      content:
        "Заттың, құбылыстың атауын білдіреді. Мысалы: кітап, мектеп, адам.",
    },
    {
      title: "Сын есім",
      content: "Заттың сынын, сапасын білдіреді. Мысалы: үлкен үй, жақсы бала.",
    },
    {
      title: "Етістік",
      content: "Қимылды, іс-әрекетті білдіреді. Мысалы: жүгіру, бару, оқу.",
    },
    {
      title: "Сан есім",
      content: "Заттың санын, мөлшерін білдіреді. Мысалы: үш бала, бес кітап.",
    },
    {
      title: "Есімдік",
      content:
        "Заттың атын атамай, оның орнына жұмсалады. Мысалы: ол, бұл, мен.",
    },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-b from-indigo-100 to-white flex flex-col items-center py-12">
      <div className="max-w-4xl w-full bg-white p-8 rounded-2xl shadow-lg">
        <h1 className="text-3xl font-bold text-indigo-700 mb-6">
          📘 Қазақ тілі ережелері
        </h1>

        <div className="space-y-6">
          {rules.map((rule, i) => (
            <div
              key={i}
              className="p-6 border-l-4 border-indigo-500 bg-indigo-50 rounded-md shadow-sm"
            >
              <h2 className="text-xl font-semibold text-indigo-600">
                {rule.title}
              </h2>
              <p className="text-gray-700 mt-2">{rule.content}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
