"use client";

import type { Question } from "@/lib/questions";
import type { AnswerState } from "./Quiz";

const MODULE_ORDER = [
  "M1 – Orientation",
  "M2 – Foundations",
  "M3 – What AI Is",
  "M4 – Prompting",
  "M5 – Markdown & HTML",
  "M6 – Code without Coding",
  "M7 – Skills & Connectors",
];

const MODULE_COLORS: Record<string, { bar: string; bg: string; text: string }> = {
  "M1 – Orientation":       { bar: "bg-brand-500",  bg: "bg-brand-50",  text: "text-brand-700" },
  "M2 – Foundations":       { bar: "bg-teal-400",   bg: "bg-teal-50",   text: "text-teal-700" },
  "M3 – What AI Is":        { bar: "bg-amber-400",  bg: "bg-amber-50",  text: "text-amber-700" },
  "M4 – Prompting":         { bar: "bg-rose-400",   bg: "bg-rose-50",   text: "text-rose-700" },
  "M5 – Markdown & HTML":   { bar: "bg-teal-400",   bg: "bg-teal-50",   text: "text-teal-700" },
  "M6 – Code without Coding": { bar: "bg-brand-500", bg: "bg-brand-50", text: "text-brand-700" },
  "M7 – Skills & Connectors": { bar: "bg-amber-400", bg: "bg-amber-50", text: "text-amber-700" },
};

function getGrade(pct: number): { label: string; color: string; emoji: string } {
  if (pct >= 90) return { label: "Excellent", color: "text-emerald-600", emoji: "🌟" };
  if (pct >= 75) return { label: "Good job",  color: "text-brand-600",   emoji: "👍" };
  if (pct >= 60) return { label: "Keep studying", color: "text-amber-600", emoji: "📚" };
  return           { label: "Needs review",  color: "text-rose-600",   emoji: "💪" };
}

export default function ResultsScreen({
  questions,
  answers,
  score,
  onRestart,
}: {
  questions: Question[];
  answers: AnswerState[];
  score: number;
  onRestart: () => void;
}) {
  const total = questions.length;
  const pct = Math.round((score / total) * 100);
  const grade = getGrade(pct);

  // Per-module breakdown
  const breakdown: Record<string, { correct: number; total: number }> = {};
  questions.forEach((q, i) => {
    if (!breakdown[q.module]) breakdown[q.module] = { correct: 0, total: 0 };
    breakdown[q.module].total++;
    if (answers[i]?.selected === q.answer) breakdown[q.module].correct++;
  });

  const sortedModules = MODULE_ORDER.filter((m) => breakdown[m]);

  // Missed questions
  const missed = questions.filter((q, i) => answers[i]?.selected !== q.answer);

  return (
    <div className="min-h-screen bg-[#f8f9fc] py-12 px-4 animate-fade-in">
      <div className="max-w-lg mx-auto">
        {/* Score hero */}
        <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-8 mb-5 text-center">
          <div className="text-5xl mb-3">{grade.emoji}</div>
          <div className={`text-6xl font-semibold mb-1 ${grade.color}`}>{pct}%</div>
          <div className="text-gray-400 text-sm mb-3">
            {score} out of {total} correct
          </div>
          <div className={`text-lg font-medium ${grade.color}`}>{grade.label}</div>
        </div>

        {/* Module breakdown */}
        <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-5 mb-5">
          <h2 className="text-sm font-medium text-gray-500 mb-4">Score by module</h2>
          <div className="flex flex-col gap-3">
            {sortedModules.map((mod) => {
              const { correct, total: t } = breakdown[mod];
              const modPct = Math.round((correct / t) * 100);
              const colors = MODULE_COLORS[mod] ?? { bar: "bg-gray-400", bg: "bg-gray-50", text: "text-gray-600" };
              return (
                <div key={mod}>
                  <div className="flex items-center justify-between mb-1.5">
                    <span className="text-xs font-medium text-gray-600">{mod}</span>
                    <span className="text-xs font-mono text-gray-400">
                      {correct}/{t}
                    </span>
                  </div>
                  <div className="h-1.5 bg-gray-100 rounded-full overflow-hidden">
                    <div
                      className={`h-full rounded-full transition-all duration-700 ${colors.bar}`}
                      style={{ width: `${modPct}%` }}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Missed questions */}
        {missed.length > 0 && (
          <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-5 mb-5">
            <h2 className="text-sm font-medium text-gray-500 mb-4">
              Review — {missed.length} missed
            </h2>
            <div className="flex flex-col gap-4">
              {missed.map((q) => {
                const colors = MODULE_COLORS[q.module] ?? { bg: "bg-gray-50", text: "text-gray-600", bar: "" };
                return (
                  <div key={q.id} className="text-sm">
                    <div className="flex items-start gap-2 mb-2">
                      <span
                        className={`shrink-0 text-xs font-medium px-2 py-0.5 rounded-full ${colors.bg} ${colors.text} mt-0.5`}
                      >
                        {q.module}
                      </span>
                    </div>
                    <p className="text-gray-700 font-medium leading-snug mb-1.5">{q.question}</p>
                    <p className="text-xs text-gray-500 leading-relaxed">
                      <span className="font-medium text-emerald-600">Correct answer: </span>
                      {q.options[q.answer]}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* Actions */}
        <div className="flex flex-col gap-2">
          <button
            onClick={onRestart}
            className="w-full py-3.5 bg-brand-500 hover:bg-brand-600 text-white text-base font-medium rounded-xl transition-all shadow-sm hover:shadow active:scale-[0.98]"
          >
            Retake quiz →
          </button>
          <a
            href="https://agentfactory.panaversity.org/docs/getting-started"
            target="_blank"
            rel="noopener noreferrer"
            className="w-full py-3 text-center text-sm text-gray-400 hover:text-brand-600 transition-colors"
          >
            Back to course material ↗
          </a>
        </div>
      </div>
    </div>
  );
}
