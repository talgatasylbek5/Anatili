// src/components/Timer.jsx
import { useEffect } from "react";

export default function Timer({ seconds, onTick }) {
  useEffect(() => {
    if (seconds <= 0) return;
    const t = setTimeout(() => {
      onTick(seconds - 1);
    }, 1000);
    return () => clearTimeout(t);
  }, [seconds, onTick]);

  const pct = Math.max(0, (seconds / 20) * 100);

  return (
    <div className="flex items-center gap-3">
      <div className="w-28">
        <div className="w-full bg-gray-200 rounded-full h-2">
          <div
            className="h-2 rounded-full bg-gradient-to-r from-green-400 to-red-400 transition-all"
            style={{ width: `${pct}%` }}
          />
        </div>
      </div>
      <div className="text-sm font-medium text-gray-700">{seconds}s</div>
    </div>
  );
}
