"use client";

import type { Question } from "@/lib/questions";
import type { AnswerState } from "./Quiz";

const MODULE_COLORS: Record<string, string> = {
  brand: "bg-brand-50 text-brand-700 border-brand-100",
  teal:  "bg-teal-50 text-teal-600 border-teal-100",
  amber: "bg-amber-50 text-amber-600 border-amber-100",
  rose:  "bg-rose-50 text-rose-600 border-rose-100",
};

const LABELS = ["A", "B", "C", "D"];

function OptionButton({
  label,
  text,
  state,
  onClick,
}: {
  label: string;
  text: string;
  state: "default" | "selected" | "correct" | "wrong" | "dimmed";
  onClick: () => void;
}) {
  const base =
    "w-full flex items-start gap-3 px-4 py-3.5 rounded-xl border text-left transition-all duration-150 cursor-pointer group";

  const styles = {
    default:
      "border-gray-200 bg-white hover:border-brand-300 hover:bg-brand-50/50 hover:shadow-sm",
    selected:
      "border-brand-400 bg-brand-50 shadow-sm",
    correct:
      "border-emerald-400 bg-emerald-50 shadow-sm animate-pop",
    wrong:
      "border-rose-300 bg-rose-50",
    dimmed:
      "border-gray-100 bg-white opacity-50",
  };

  const labelStyles = {
    default:  "text-gray-400 group-hover:text-brand-500",
    selected: "text-brand-500",
    correct:  "text-emerald-600",
    wrong:    "text-rose-400",
    dimmed:   "text-gray-300",
  };

  const textStyles = {
    default:  "text-gray-700 group-hover:text-gray-900",
    selected: "text-gray-800",
    correct:  "text-emerald-800",
    wrong:    "text-rose-700",
    dimmed:   "text-gray-400",
  };

  return (
    <button className={`${base} ${styles[state]}`} onClick={onClick}>
      <span
        className={`shrink-0 w-6 h-6 rounded-md border font-mono text-xs font-medium flex items-center justify-center mt-0.5 transition-colors ${
          state === "correct"
            ? "border-emerald-400 bg-emerald-100 text-emerald-700"
            : state === "wrong"
            ? "border-rose-300 bg-rose-100 text-rose-500"
            : state === "selected"
            ? "border-brand-400 bg-brand-100 text-brand-600"
            : `border-gray-200 bg-gray-50 ${labelStyles[state]}`
        }`}
      >
        {state === "correct" ? (
          <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
            <path d="M2 6L5 9L10 3" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
        ) : state === "wrong" ? (
          <svg width="10" height="10" viewBox="0 0 10 10" fill="none">
            <path d="M2 2L8 8M8 2L2 8" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
          </svg>
        ) : (
          label
        )}
      </span>
      <span className={`text-sm leading-relaxed ${textStyles[state]}`}>{text}</span>
    </button>
  );
}

export default function QuestionCard({
  question,
  answerState,
  questionNumber,
  onAnswer,
}: {
  question: Question;
  answerState: AnswerState;
  questionNumber: number;
  onAnswer: (idx: number) => void;
}) {
  const locked = answerState.locked;
  const selected = answerState.selected;

  function getState(idx: number): "default" | "selected" | "correct" | "wrong" | "dimmed" {
    if (!locked) return selected === idx ? "selected" : "default";
    if (idx === question.answer) return "correct";
    if (idx === selected) return "wrong";
    return "dimmed";
  }

  return (
    <div className="animate-slide-up">
      {/* Module badge */}
      <div className="mb-4">
        <span
          className={`inline-block text-xs font-medium px-2.5 py-1 rounded-full border ${
            MODULE_COLORS[question.moduleColor]
          }`}
        >
          {question.module}
        </span>
      </div>

      {/* Question */}
      <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6 mb-4">
        <p className="text-base font-medium text-gray-900 leading-relaxed">
          {question.question}
        </p>
      </div>

      {/* Options */}
      <div className="flex flex-col gap-2.5 mb-4">
        {question.options.map((opt, i) => (
          <OptionButton
            key={i}
            label={LABELS[i]}
            text={opt}
            state={getState(i)}
            onClick={() => onAnswer(i)}
          />
        ))}
      </div>

      {/* Explanation */}
      {locked && (
        <div className="animate-fade-in bg-white rounded-xl border border-gray-100 px-5 py-4">
          <div className="flex items-start gap-3">
            <div
              className={`shrink-0 w-5 h-5 rounded-full flex items-center justify-center mt-0.5 ${
                selected === question.answer ? "bg-emerald-100" : "bg-rose-100"
              }`}
            >
              {selected === question.answer ? (
                <svg width="10" height="10" viewBox="0 0 10 10" fill="none">
                  <path d="M2 5L4.5 7.5L8.5 2.5" stroke="#059669" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              ) : (
                <svg width="8" height="8" viewBox="0 0 8 8" fill="none">
                  <path d="M1.5 1.5L6.5 6.5M6.5 1.5L1.5 6.5" stroke="#e11d48" strokeWidth="1.5" strokeLinecap="round"/>
                </svg>
              )}
            </div>
            <div>
              <p className="text-xs font-medium text-gray-500 mb-1">
                {selected === question.answer ? "Correct" : "Incorrect"} — explanation
              </p>
              <p className="text-sm text-gray-600 leading-relaxed">{question.explanation}</p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
