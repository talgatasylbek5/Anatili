import ProgressBar from "./ProgressBar";

export default function LessonView() {
  const lessons = [
    { title: "Әліпби", progress: 100 },
    { title: "Сөздер", progress: 70 },
    { title: "Сөйлемдер", progress: 30 },
  ];

  return (
    <div>
      <h2 className="text-3xl font-bold mb-6 text-gray-800">
        📖 Қазақ тілі сабақтары
      </h2>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {lessons.map((lesson, i) => (
          <div
            key={i}
            className="p-6 bg-white rounded-xl shadow-md hover:shadow-lg transition"
          >
            <h3 className="text-xl font-semibold mb-2 text-blue-600">
              {lesson.title}
            </h3>
            <ProgressBar progress={lesson.progress} />
            <p className="text-sm text-gray-500 mt-2">
              {lesson.progress}% аяқталды
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}
