export default function ProgressBar({ progress }) {
  return (
    <div className="w-full bg-gray-200 rounded-full h-3 overflow-hidden">
      <div
        className="bg-gradient-to-r from-green-400 to-blue-500 h-3 transition-all duration-500"
        style={{ width: `${progress}%` }}
      ></div>
    </div>
  );
}
