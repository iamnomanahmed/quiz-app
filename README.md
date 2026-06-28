# Mid Term Exam — AI Agent Factory

A Next.js 14 quiz web app for the Panaversity AI Agent Factory course, covering Modules 1–7 of the Foundations curriculum.

## Features

- **30 questions** across all 7 modules (Orientation, Foundations, What AI Is, Prompting, Markdown/HTML, Code without Coding, Skills & Connectors)
- Questions shuffled on every attempt
- Instant feedback with detailed explanations after each answer
- Per-module score breakdown on the results screen
- Review of missed questions at the end
- Keyboard navigation (1–4 to answer, ← → to move between questions)
- Fully responsive — works on mobile and desktop

## Tech Stack

- **Next.js 14** (App Router)
- **TypeScript**
- **Tailwind CSS**
- No external state libraries — pure React `useState`

## Getting Started

```bash
# Install dependencies
npm install

# Run development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Build for Production

```bash
npm run build
npm start
```

## Project Structure

```
quiz-app/
├── app/
│   ├── globals.css      # Global styles + Tailwind
│   ├── layout.tsx       # Root layout with metadata
│   └── page.tsx         # Home page
├── components/
│   ├── Quiz.tsx          # Main quiz state machine
│   ├── StartScreen.tsx   # Welcome / intro screen
│   ├── QuestionCard.tsx  # Individual question + options
│   └── ResultsScreen.tsx # Score, breakdown, review
└── lib/
    └── questions.ts      # All 30 questions with explanations
```

## Adding More Questions

Edit `lib/questions.ts` — each question follows the `Question` type:

```ts
{
  id: number;
  module: string;              // e.g. "M1 – Orientation"
  moduleColor: "brand" | "teal" | "amber" | "rose";
  question: string;
  options: string[];           // exactly 4 options
  answer: number;              // 0-indexed index of correct option
  explanation: string;
}
```

## Modules Covered

| Module | Topic |
|--------|-------|
| M1 | Orientation — Digital FTEs, AI-Native Companies, Two Modes |
| M2 | Foundations — browser-first learning path |
| M3 | What AI Actually Is — 9 ideas: prediction, tokens, hallucination, context window, jagged frontier, agents |
| M4 | AI Prompting in 2026 — statelessness, briefing, sycophancy, deep research |
| M5 | Markdown In, HTML Out |
| M6 | Code You Never Write |
| M7 | Skills & Connectors — SKILL.md, portability, connectors |
