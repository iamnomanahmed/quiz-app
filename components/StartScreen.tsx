"use client";

const MODULES = [
  { code: "M1", name: "Orientation", color: "bg-brand-50 text-brand-700 border-brand-100" },
  { code: "M2", name: "Foundations", color: "bg-teal-50 text-teal-600 border-teal-100" },
  { code: "M3", name: "What AI Is", color: "bg-amber-50 text-amber-600 border-amber-100" },
  { code: "M4", name: "Prompting", color: "bg-rose-50 text-rose-600 border-rose-100" },
  { code: "M5", name: "Markdown & HTML", color: "bg-teal-50 text-teal-600 border-teal-100" },
  { code: "M6", name: "Code without Coding", color: "bg-brand-50 text-brand-700 border-brand-100" },
  { code: "M7", name: "Skills & Connectors", color: "bg-amber-50 text-amber-600 border-amber-100" },
];

export default function StartScreen({
  onStart,
  total,
}: {
  onStart: () => void;
  total: number;
}) {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center px-4 py-12">
      <div className="w-full max-w-lg animate-fade-in">
        {/* Logo / wordmark */}
        <div className="text-center mb-8">
          <div className="inline-flex items-center gap-2 mb-5">
            <div className="w-9 h-9 rounded-xl bg-brand-500 flex items-center justify-center">
              <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
                <path d="M10 3L17 7V13L10 17L3 13V7L10 3Z" stroke="white" strokeWidth="1.5" strokeLinejoin="round"/>
                <path d="M10 3V17M3 7L17 13M17 7L3 13" stroke="white" strokeWidth="1" strokeOpacity="0.5" strokeLinejoin="round"/>
              </svg>
            </div>
            <span className="text-sm font-medium text-gray-500 tracking-wide uppercase">
              AI Agent Factory · Mid Term Exam
            </span>
          </div>

          <h1 className="text-3xl font-semibold text-gray-900 mb-2">Mid Term Exam</h1>
          <p className="text-gray-500 text-base leading-relaxed">
            {total} questions across 7 modules — shuffled every attempt.
            <br />Select an answer to unlock the explanation.
          </p>
        </div>

        {/* Module grid */}
        <div className="grid grid-cols-2 gap-2 mb-8">
          {MODULES.map((m) => (
            <div
              key={m.code}
              className={`flex items-center gap-2.5 px-3 py-2.5 rounded-lg border text-sm ${m.color}`}
            >
              <span className="font-mono font-medium text-xs opacity-70">{m.code}</span>
              <span className="font-medium">{m.name}</span>
            </div>
          ))}
        </div>

        {/* Info row */}
        <div className="flex items-center justify-center gap-6 mb-8 text-sm text-gray-400">
          <div className="flex items-center gap-1.5">
            <svg width="15" height="15" viewBox="0 0 15 15" fill="none">
              <circle cx="7.5" cy="7.5" r="6" stroke="currentColor" strokeWidth="1.2"/>
              <path d="M7.5 4.5V8L9.5 9.5" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round"/>
            </svg>
            ~15 min
          </div>
          <div className="flex items-center gap-1.5">
            <svg width="15" height="15" viewBox="0 0 15 15" fill="none">
              <path d="M2 4h11M2 7.5h11M2 11h7" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round"/>
            </svg>
            {total} questions
          </div>
          <div className="flex items-center gap-1.5">
            <svg width="15" height="15" viewBox="0 0 15 15" fill="none">
              <path d="M7.5 2L9.3 5.7L13.5 6.3L10.5 9.2L11.1 13.5L7.5 11.6L3.9 13.5L4.5 9.2L1.5 6.3L5.7 5.7L7.5 2Z" stroke="currentColor" strokeWidth="1.2" strokeLinejoin="round"/>
            </svg>
            Shuffled
          </div>
        </div>

        {/* CTA */}
        <button
          onClick={onStart}
          className="w-full py-3.5 bg-brand-500 hover:bg-brand-600 text-white text-base font-medium rounded-xl transition-all shadow-sm hover:shadow active:scale-[0.98]"
        >
          Start exam →
        </button>

        <p className="text-center text-xs text-gray-300 mt-4">
          Use keyboard 1–4 to answer · ← → to navigate
        </p>
      </div>
    </div>
  );
}
