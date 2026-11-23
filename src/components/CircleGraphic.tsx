import { useQuestionStore } from "../store";

export function CircleGraphic() {
  const total = useQuestionStore(state => state.questions).length;
  const correct = useQuestionStore(state => state.correct);
  const incorrect = useQuestionStore(state => state.incorrect);

  if (total === 0) return null;
  const unanswered = Math.max(total - correct - incorrect, 0);

  const radius = 40;
  const circumference = 2 * Math.PI * radius;

  const unansweredLen = (unanswered / total) * circumference;
  const correctLen = (correct / total) * circumference;
  const incorrectLen = (incorrect / total) * circumference;

  return (
    <div className="flex items-center gap-5 p-4 rounded-2xl bg-slate-900/70 border border-white/10">
      {/* Gráfico circular (donut) */}
      <div className="relative w-28 h-28 shrink-0 flex items-center justify-center">
        <svg viewBox="0 0 100 100" className="w-full h-full -rotate-90">
          {/* 1. No respondidas */}
          <circle
            cx="50"
            cy="50"
            r={radius}
            fill="none"
            stroke="currentColor"
            strokeWidth="12"
            className="text-slate-700 transition-all duration-300"
            strokeDasharray={`${unansweredLen} ${circumference}`}
            strokeDashoffset={0}
          />

          {/* 2. Correctas */}
          <circle
            cx="50"
            cy="50"
            r={radius}
            fill="none"
            stroke="currentColor"
            strokeWidth="12"
            className="text-green-500 transition-all duration-300"
            strokeDasharray={`${correctLen} ${circumference}`}
            strokeDashoffset={-unansweredLen}
          />

          {/* 3. Incorrectas */}
          <circle
            cx="50"
            cy="50"
            r={radius}
            fill="none"
            stroke="currentColor"
            strokeWidth="12"
            className="text-red-500 transition-all duration-300"
            strokeDasharray={`${incorrectLen} ${circumference}`}
            strokeDashoffset={-(unansweredLen + correctLen)}
          />
        </svg>

        {/* Texto central */}
        {/* <div className="absolute flex flex-col items-center leading-tight">
          <span className="text-base font-bold text-white">{correct}</span>
          <span className="text-xs text-slate-400">de {total}</span>
        </div> */}
      </div>

      {/* Leyenda */}
      <ul className="text-sm space-y-1.5 text-slate-200">
        <li className="flex items-center gap-2">
          <span className="w-3 h-3 rounded-full bg-green-500 inline-block" />
          <span>Correctas:</span>
          <strong className="ml-auto">{correct}</strong>
        </li>
        <li className="flex items-center gap-2">
          <span className="w-3 h-3 rounded-full bg-red-500 inline-block" />
          <span>Incorrectas:</span>
          <strong className="ml-auto">{incorrect}</strong>
        </li>
        <li className="flex items-center gap-2">
          <span className="w-3 h-3 rounded-full bg-slate-700 inline-block" />
          <span>Sin responder:</span>
          <strong className="ml-auto">{unanswered}</strong>
        </li>
      </ul>
    </div>
  );
}