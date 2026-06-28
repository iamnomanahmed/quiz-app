"use client";

import { useState, useCallback, useEffect } from "react";
import { QUESTIONS, type Question } from "@/lib/questions";
import StartScreen from "./StartScreen";
import QuestionCard from "./QuestionCard";
import ResultsScreen from "./ResultsScreen";

type Phase = "start" | "quiz" | "results";

function shuffleArray<T>(arr: T[]): T[] {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

export type AnswerState = {
  selected: number | null;
  locked: boolean;
};

export default function Quiz() {
  const [phase, setPhase] = useState<Phase>("start");
  const [questions, setQuestions] = useState<Question[]>([]);
  const [current, setCurrent] = useState(0);
  const [answers, setAnswers] = useState<AnswerState[]>([]);
  const [score, setScore] = useState(0);

  const initQuiz = useCallback(() => {
    const shuffled = shuffleArray(QUESTIONS);
    setQuestions(shuffled);
    setAnswers(shuffled.map(() => ({ selected: null, locked: false })));
    setCurrent(0);
    setScore(0);
    setPhase("quiz");
  }, []);

  const handleAnswer = useCallback(
    (idx: number) => {
      if (answers[current]?.locked) return;
      const correct = idx === questions[current].answer;
      setAnswers((prev) => {
        const next = [...prev];
        next[current] = { selected: idx, locked: true };
        return next;
      });
      if (correct) setScore((s) => s + 1);
    },
    [answers, current, questions]
  );

  const handleNext = useCallback(() => {
    if (current < questions.length - 1) {
      setCurrent((c) => c + 1);
    } else {
      setPhase("results");
    }
  }, [current, questions.length]);

  const handlePrev = useCallback(() => {
    if (current > 0) setCurrent((c) => c - 1);
  }, [current]);

  // Keyboard navigation
  useEffect(() => {
    if (phase !== "quiz") return;
    const handler = (e: KeyboardEvent) => {
      if (e.key === "ArrowRight" && answers[current]?.locked) handleNext();
      if (e.key === "ArrowLeft") handlePrev();
      if (["1", "2", "3", "4"].includes(e.key) && !answers[current]?.locked) {
        handleAnswer(Number(e.key) - 1);
      }
    };
    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, [phase, current, answers, handleNext, handlePrev, handleAnswer]);

  if (phase === "start") return <StartScreen onStart={initQuiz} total={QUESTIONS.length} />;

  if (phase === "results")
    return (
      <ResultsScreen
        questions={questions}
        answers={answers}
        score={score}
        onRestart={initQuiz}
      />
    );

  const q = questions[current];
  const a = answers[current];
  const progress = ((current + 1) / questions.length) * 100;
  const answeredCount = answers.filter((a) => a.locked).length;

  return (
    <div className="min-h-screen bg-[#f8f9fc] flex flex-col">
      {/* Top bar */}
      <header className="sticky top-0 z-10 bg-white/80 backdrop-blur border-b border-gray-100">
        <div className="max-w-2xl mx-auto px-4 py-3 flex items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <span className="text-sm font-mono font-medium text-gray-400">
              {current + 1}
              <span className="text-gray-300"> / </span>
              {questions.length}
            </span>
          </div>
          <div className="flex-1 max-w-xs">
            <div className="h-1.5 bg-gray-100 rounded-full overflow-hidden">
              <div
                className="h-full bg-brand-500 rounded-full transition-all duration-500 ease-out"
                style={{ width: `${progress}%` }}
              />
            </div>
          </div>
          <div className="flex items-center gap-1.5">
            <span className="text-xs font-medium text-emerald-600 bg-emerald-50 px-2.5 py-1 rounded-full">
              {score} correct
            </span>
          </div>
        </div>
      </header>

      {/* Question */}
      <div className="flex-1 max-w-2xl w-full mx-auto px-4 py-8">
        <QuestionCard
          key={q.id}
          question={q}
          answerState={a}
          questionNumber={current + 1}
          onAnswer={handleAnswer}
        />

        {/* Navigation */}
        <div className="flex items-center justify-between mt-6">
          <button
            onClick={handlePrev}
            disabled={current === 0}
            className="flex items-center gap-1.5 text-sm text-gray-400 hover:text-gray-700 disabled:opacity-30 disabled:cursor-not-allowed transition-colors py-2 px-3 rounded-lg hover:bg-gray-100"
          >
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
              <path d="M10 12L6 8L10 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
            Back
          </button>

          <span className="text-xs text-gray-300 hidden sm:block">
            ← → arrow keys to navigate · 1–4 to answer
          </span>

          <button
            onClick={handleNext}
            disabled={!a?.locked}
            className={`flex items-center gap-1.5 text-sm font-medium px-4 py-2 rounded-lg transition-all ${
              a?.locked
                ? "bg-brand-500 text-white hover:bg-brand-600 shadow-sm"
                : "bg-gray-100 text-gray-300 cursor-not-allowed"
            }`}
          >
            {current === questions.length - 1 ? "See results" : "Next"}
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
              <path d="M6 4L10 8L6 12" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </button>
        </div>
      </div>
    </div>
  );
}
