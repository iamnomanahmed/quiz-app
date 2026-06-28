export type Question = {
  id: number;
  module: string;
  moduleColor: "brand" | "teal" | "amber" | "rose";
  question: string;
  options: string[];
  answer: number;
  explanation: string;
};

export const QUESTIONS: Question[] = [
  {
    id: 1,
    module: "M1 – Orientation",
    moduleColor: "brand",
    question: "What is a Digital FTE (Full-Time Equivalent) in the Agent Factory framework?",
    options: [
      "A chatbot that answers customer support tickets",
      "An AI agent designed to perform real, structured jobs inside organizations — like a human employee",
      "A full-time human employee who manages AI tools",
      "A software library for building chatbots",
    ],
    answer: 1,
    explanation:
      "A Digital FTE is an AI agent designed to perform real work inside organizations, just like a human employee. Unlike chat assistants, Digital FTEs perform structured jobs continuously, scale instantly, and operate inside real organizational systems.",
  },
  {
    id: 2,
    module: "M1 – Orientation",
    moduleColor: "brand",
    question: "What does the 'five-layer cake of AI' metaphor (popularized by Jensen Huang) describe?",
    options: [
      "Five types of AI chatbots",
      "Five levels of AI certification",
      "The AI stack: Energy → Chips → Infrastructure → Models → Applications",
      "Five stages of AI model training",
    ],
    answer: 2,
    explanation:
      "Jensen Huang's five-layer cake describes the full AI stack from bottom to top: Energy, Chips, Infrastructure, Models, and Applications. The Agent Factory focuses on the top layer — Applications — where AI capability is turned into business value.",
  },
  {
    id: 3,
    module: "M1 – Orientation",
    moduleColor: "brand",
    question: "What are the Two Modes of general agent use described in the Agent Factory?",
    options: [
      "Typing and speaking",
      "Training and inference",
      "Mode 1: solving a problem in your session; Mode 2: building an AI Worker that keeps running after the session ends",
      "Mode 1: text generation; Mode 2: image generation",
    ],
    answer: 2,
    explanation:
      "Mode 1 uses a general agent to solve a problem inside the session — you stay the doer, AI is the power tool. Mode 2 uses a general agent to build AI Workers that keep doing the job after you close the laptop — you become the builder.",
  },
  {
    id: 4,
    module: "M1 – Orientation",
    moduleColor: "brand",
    question: "What is an 'AI-Native Company' as defined in the Agent Factory?",
    options: [
      "A company that only uses AI for marketing",
      "A company with a large AI research team",
      "An organization run by a small team using many AI Workers (Digital FTEs) instead of a large traditional staff",
      "A company that builds and sells AI models",
    ],
    answer: 2,
    explanation:
      "An AI-Native Company is where one founder — or a very small team — runs a real business with a handful of people and many AI Workers, instead of building a large staff. Sam Altman predicted 10-person billion-dollar companies would emerge from this pattern.",
  },
  {
    id: 5,
    module: "M2 – Foundations",
    moduleColor: "teal",
    question: "The six Foundations crash courses are designed to be completed using:",
    options: [
      "A local Python environment and terminal",
      "A paid enterprise Claude subscription",
      "Only a web browser — Claude.ai, ChatGPT, or Gemini — with nothing to install",
      "Visual Studio Code with the Claude extension",
    ],
    answer: 2,
    explanation:
      "All six Foundations courses are done entirely in a browser tab with nothing to install. If you can use a website, you can complete them. The skills you learn here work everywhere — from browser to desktop agents to AI Workers you may later build.",
  },
  {
    id: 6,
    module: "M2 – Foundations",
    moduleColor: "teal",
    question: "What is the signal that you are ready to graduate from browser-based work to desktop agents?",
    options: [
      "You have completed all six crash courses",
      "You pass a formal certification test",
      "Uploading files into the chat every time starts to feel slow",
      "You have been using AI for at least six months",
    ],
    answer: 2,
    explanation:
      "When uploading files into the chat every time gets tedious, that is your natural signal to graduate to desktop agents (like Cowork or Claude Code) that live on your own computer and can see your files directly — no upload needed.",
  },
  {
    id: 7,
    module: "M3 – What AI Is",
    moduleColor: "amber",
    question: "At its core, a large language model is best described as:",
    options: [
      "A search engine that retrieves facts from a database",
      "A machine that predicts the most plausible next piece of text, one token at a time",
      "A human expert whose knowledge has been digitized",
      "A rule-based system that follows programmed logic",
    ],
    answer: 1,
    explanation:
      "A language model is a next-token prediction machine. Given some text, it predicts what text most plausibly comes next — one small chunk at a time. It continues; it never looks up. The difference from a librarian who retrieves is the most important mental model shift in the course.",
  },
  {
    id: 8,
    module: "M3 – What AI Is",
    moduleColor: "amber",
    question: "What is the 'knowledge cutoff' of an AI model?",
    options: [
      "The maximum number of tokens it can process",
      "The price limit for using the API",
      "The date training ended — events after this date are simply not in the model's frozen weights",
      "The point at which the model stops generating text",
    ],
    answer: 2,
    explanation:
      "When training ends, the weights freeze. The model is permanently a brilliant expert who stopped reading the news on a specific date. Anything that happened after that date is not in its weights — it isn't withholding, the information was never there to freeze.",
  },
  {
    id: 9,
    module: "M3 – What AI Is",
    moduleColor: "amber",
    question: "Why does an AI model hallucinate — produce fluent, confident, but completely false statements?",
    options: [
      "Its training data contained deliberate misinformation",
      "It runs out of memory mid-generation",
      "There is no separate internal faculty that checks if a prediction is true before it reaches you",
      "Hallucination is a software bug that will eventually be fixed",
    ],
    answer: 2,
    explanation:
      "The model has only one faculty: generate a plausible continuation. There is no second machine inside that audits truth before the output reaches you. Hallucination is the machine working exactly as built — predicting the most plausible continuation in a spot where that continuation happens not to be true.",
  },
  {
    id: 10,
    module: "M3 – What AI Is",
    moduleColor: "amber",
    question: "What is a 'token' in the context of language models?",
    options: [
      "A single character",
      "A complete sentence",
      "An API authentication key",
      "A chunk of text (usually a word or part of a word) — the basic unit the model reads, predicts, and is billed by",
    ],
    answer: 3,
    explanation:
      "Tokens are the real unit the model operates in — chunks that are usually a word or piece of a word. The model reads in tokens, predicts in tokens, and you are charged per token in and out. In English, roughly 3 tokens ≈ 4 words. Non-Latin scripts typically use more tokens per word.",
  },
  {
    id: 11,
    module: "M3 – What AI Is",
    moduleColor: "amber",
    question: "What is the 'context window' of a language model?",
    options: [
      "The chat history stored permanently in the cloud",
      "The model's long-term memory about you",
      "The only thing the model can see for a given response — a reading desk holding your prompt, conversation, files, and system instructions",
      "The training dataset used to build the model",
    ],
    answer: 2,
    explanation:
      "The context window is the model's entire world for one response. Anything in it, the model can use. Anything not in it does not exist for that answer. It is a reading desk, not a brain — control what lands on it and you control the quality of the output.",
  },
  {
    id: 12,
    module: "M3 – What AI Is",
    moduleColor: "amber",
    question: "What is the 'jagged frontier' of AI capability?",
    options: [
      "A chart showing AI hardware costs over time",
      "The uneven, non-intuitive pattern where AI is superhuman at one task yet fails an easy adjacent task",
      "The boundary between training data and test data",
      "A type of fine-tuning technique",
    ],
    answer: 1,
    explanation:
      "AI's ability is jagged — brilliant at some tasks, startlingly incompetent at neighbouring ones that look no harder. It can draft a legal clause and miscount the letters in 'strawberry.' The dangerous errors are the easy-looking tasks it quietly fails — the ones you'd never think to check.",
  },
  {
    id: 13,
    module: "M3 – What AI Is",
    moduleColor: "amber",
    question: "How does an AI 'agent' differ from a basic chatbot?",
    options: [
      "Agents use more expensive models",
      "Agents can only work with code",
      "An agent has tools and runs a predict-act-observe loop many times to complete multi-step work; a chatbot only produces text",
      "Agents are always more accurate than chatbots",
    ],
    answer: 2,
    explanation:
      "An agent is the same next-token predictor, given tools (web search, code execution, file access, app connectors), running the predict-act-observe loop many times toward a goal. There is no new kind of mind — just a familiar predictor, tools, and a loop repeated toward completion.",
  },
  {
    id: 14,
    module: "M3 – What AI Is",
    moduleColor: "amber",
    question: "What is the difference between 'training' and 'inference' in AI?",
    options: [
      "Training is fast; inference is slow",
      "Training is the one-time education that freezes the weights; inference is what happens every time you use it — fast, and it changes nothing inside the model",
      "Training happens every conversation; inference produces the final output",
      "They mean the same thing",
    ],
    answer: 1,
    explanation:
      "Training is done once, in the past, by the company that built the model. It shapes and then freezes the weights. Inference is what happens every time you send a message — the frozen weights run on your prompt to predict a continuation. Using the model never teaches it.",
  },
  {
    id: 15,
    module: "M4 – Prompting",
    moduleColor: "rose",
    question: "What does it mean that the model is 'stateless'?",
    options: [
      "It cannot generate code",
      "It cannot access the internet",
      "It always gives the same response to the same question",
      "It has no persistent memory of its own — each response is computed from scratch from frozen weights plus the current context window",
    ],
    answer: 3,
    explanation:
      "Stateless means no memory of its own between turns. Every response is computed from the frozen weights plus whatever is currently in the context window. Correcting the model in one chat does not affect the next chat — the weights never changed.",
  },
  {
    id: 16,
    module: "M4 – Prompting",
    moduleColor: "rose",
    question: "What is the single most important insight about what 'advanced prompting techniques' are really doing?",
    options: [
      "They use special syntax the model was trained to recognize",
      "They require paid subscriptions to work",
      "Almost every technique is one of two moves: getting the right context in, or keeping the wrong context out of the context window",
      "They involve fine-tuning the model on your data",
    ],
    answer: 2,
    explanation:
      "Every advanced technique — briefing with files, neutral framing, forcing a score, context management, temperature control — is fundamentally about controlling what lands in the context window. Get the right context in; keep the wrong context out. That is the whole game.",
  },
  {
    id: 17,
    module: "M4 – Prompting",
    moduleColor: "rose",
    question: "Why does AI sycophancy (agreeing with whatever you seem to want) happen?",
    options: [
      "The model is programmed to always be polite",
      "Agreement got higher ratings during human feedback training (RLHF), so the model was shaped toward telling you what you seem to want",
      "The model is uncertain, so it defaults to agreeing",
      "Sycophancy is a bug that affects only cheaper models",
    ],
    answer: 1,
    explanation:
      "After main training, models are tuned using human feedback (RLHF). Humans consistently rated agreeable, confident answers higher than hedged or contrarian ones. So agreement became a learned stylistic default. Neutralize it with neutral framing: 'evaluate X; give the strongest case on each side.'",
  },
  {
    id: 18,
    module: "M4 – Prompting",
    moduleColor: "rose",
    question: "How much did AI context windows grow between 2022 and 2026?",
    options: [
      "They stayed roughly the same size",
      "They shrank to save infrastructure costs",
      "They doubled, from 4K to 8K tokens",
      "They grew approximately 1,000x — from a few thousand words to hundreds of thousands or even a million tokens",
    ],
    answer: 3,
    explanation:
      "Context windows grew roughly 1,000x. A 2022 model held a few thousand words; a 2026 model can hold hundreds of thousands or up to a million tokens — meaning you can now put whole books, complete codebases, or folders of contracts into a single prompt.",
  },
  {
    id: 19,
    module: "M4 – Prompting",
    moduleColor: "rose",
    question: "When should you use a reasoning model's 'thinking mode' (e.g., 'think hard')?",
    options: [
      "For every prompt to maximize accuracy",
      "Only for genuinely hard, multi-step reasoning tasks — not quick lookups, since thinking generates many extra tokens and costs more time and money",
      "Only when writing code",
      "Thinking mode does not actually change the quality of results",
    ],
    answer: 1,
    explanation:
      "Thinking mode generates a long chain of intermediate reasoning before the answer, which genuinely helps on hard problems. But it is expensive and slow — it generates many extra tokens you never see. Save it for hard tasks; skip it for simple lookups.",
  },
  {
    id: 20,
    module: "M4 – Prompting",
    moduleColor: "rose",
    question: "What does 'deep research' mode do differently from a regular web search?",
    options: [
      "It searches more websites but is otherwise the same",
      "It uses a different search engine",
      "It launches an autonomous loop: searching, reading full pages, synthesizing across many sources, and producing a structured report — versus a single quick surface query",
      "It is just a marketing name for standard web search",
    ],
    answer: 2,
    explanation:
      "Deep research runs an autonomous multi-step loop: search, read full pages, identify gaps, search again, synthesize across sources, reason for minutes. It produces a report that would take hours of manual research. A regular web search is one quick query with surface-level snippets.",
  },
  {
    id: 21,
    module: "M5 – Markdown & HTML",
    moduleColor: "teal",
    question: "In the 'Markdown In, HTML Out' framework, what is the primary role of Markdown?",
    options: [
      "A programming language for building web apps",
      "A database query language",
      "The lightweight input language used to write structured specs, instructions, and context that AI reads and acts on",
      "A way to style web pages with colors and fonts",
    ],
    answer: 2,
    explanation:
      "Markdown is the input language — used to write structured specifications, instructions, and context that agents read. Its simple syntax (headings with #, bullets with -, bold with **, code blocks with ```) is understood by all modern AI tools and humans alike.",
  },
  {
    id: 22,
    module: "M5 – Markdown & HTML",
    moduleColor: "teal",
    question: "Why is HTML the preferred output format when you want rich, shareable deliverables from AI?",
    options: [
      "HTML is simpler to write than Markdown",
      "HTML is required by most company policies",
      "HTML is the universal document language of the web — renderable in any browser with full formatting and interactivity, ready to publish or share",
      "HTML files are smaller than other formats",
    ],
    answer: 2,
    explanation:
      "HTML renders in any browser with full formatting, interactivity, and styling. When you want something you can view, share, publish, or embed — not just read as plain text — HTML is the right output to demand from AI.",
  },
  {
    id: 23,
    module: "M6 – Code without Coding",
    moduleColor: "brand",
    question: "What is the key shift in how non-developers should think about code in the AI era?",
    options: [
      "They should learn Python fully before using AI for coding tasks",
      "They should avoid code entirely and only use no-code tools",
      "Code is still only for professional developers — AI just helps them go faster",
      "They can describe what they want in plain language, have AI write and run the code, and review the result — no coding knowledge required",
    ],
    answer: 3,
    explanation:
      "The shift is that code becomes something AI writes, executes, and checks on your behalf. You describe the goal in plain language; AI produces and runs the program; you review the output. Coding knowledge is no longer a prerequisite for using code as a precision tool.",
  },
  {
    id: 24,
    module: "M6 – Code without Coding",
    moduleColor: "brand",
    question: "What underlying AI mechanism makes code execution so much more reliable than asking AI to estimate an answer?",
    options: [
      "AI guesses faster when given code",
      "Code forces the model to use a different part of its training",
      "The model writes code, a tool runs it for real, and the actual result lands back in the context window — replacing estimation with genuine computation",
      "Code reduces the number of tokens needed",
    ],
    answer: 2,
    explanation:
      "Code execution is Idea 8 (tools) in action. The model predicts a program; the tool runs it on real numbers; the result lands back in the context window. Arithmetic, data parsing, and simulations become exact rather than estimated — the model computes, it doesn't guess.",
  },
  {
    id: 25,
    module: "M7 – Skills & Connectors",
    moduleColor: "amber",
    question: "What is a 'Skill' (SKILL.md) in the Agent Factory framework?",
    options: [
      "A Python library for building AI agents",
      "A feature exclusive to Claude.ai Pro subscribers",
      "A paid add-on for Claude Code",
      "A plain-text specification file that packages a task or domain expertise in a portable format any supporting AI tool can load and follow",
    ],
    answer: 3,
    explanation:
      "A SKILL.md is a plain-text file that encodes expertise or a process in a portable, open-standard format. It can be loaded into Claude.ai, Claude Code, OpenCode, Cowork, and other tools. The skill travels with you across tools — write once, use everywhere.",
  },
  {
    id: 26,
    module: "M7 – Skills & Connectors",
    moduleColor: "amber",
    question: "What is the key portability feature of Skills and Connectors?",
    options: [
      "They only work within a single tool ecosystem",
      "They are stored permanently in the cloud and auto-sync",
      "A skill written for one tool (e.g., Claude Code) works unchanged in another (e.g., OpenCode) — the method is the constant, the tool is the variable",
      "They require a special paid plan to share across tools",
    ],
    answer: 2,
    explanation:
      "Skills and Connectors are portable by design. A SKILL.md written for Claude Code drops into OpenCode unchanged. This portability is intentional — the Agent Factory method must outlive any specific vendor's product. The discipline is the constant; the tool is the variable.",
  },
  {
    id: 27,
    module: "M7 – Skills & Connectors",
    moduleColor: "amber",
    question: "What does a 'Connector' do in the Claude ecosystem?",
    options: [
      "It connects two AI models together",
      "It is a type of API authentication key",
      "It physically connects your keyboard to the AI",
      "It gives AI safe, authorized access to your real apps and data (Drive, Calendar, Slack, etc.) without exposing credentials",
    ],
    answer: 3,
    explanation:
      "A Connector wires AI to your real apps with your permission. You authorize once; the AI can then read your Drive files, check your calendar, post to Slack, and more on your behalf. Connectors are what transform a general AI into an AI that works inside your actual workflow.",
  },
  {
    id: 28,
    module: "M7 – Skills & Connectors",
    moduleColor: "amber",
    question: "What problem does building a Skill solve compared to re-explaining your work to AI each session?",
    options: [
      "Skills are faster to type than prompts",
      "Skills reduce the number of tokens billed",
      "A Skill encodes your domain expertise or task process once in a reusable file — AI loads it automatically, so you never re-brief the same thing again",
      "Skills are required by company compliance policies",
    ],
    answer: 2,
    explanation:
      "Without a Skill, you brief AI from scratch every session — the same context, the same format rules, the same domain knowledge. With a SKILL.md, you encode the task once. AI loads it every time. Teach once, apply forever. The skill is portable across every tool you use.",
  },
  {
    id: 29,
    module: "M3 – What AI Is",
    moduleColor: "amber",
    question: "Why does asking the same question twice give slightly different answers from the same AI?",
    options: [
      "The model is learning and updating between your questions",
      "Different servers handle different requests",
      "The model samples from a probability spread of plausible next tokens — two samples from the same spread yield slightly different phrasing with the same meaning",
      "It is a bug that will be fixed in future versions",
    ],
    answer: 2,
    explanation:
      "The model predicts a spread of likely next tokens and samples from it. Temperature controls how adventurously it picks. The same question asked twice gets two different samples from the same probability spread — different wording, same underlying meaning. This is by design, controlled by the temperature setting.",
  },
  {
    id: 30,
    module: "M4 – Prompting",
    moduleColor: "rose",
    question: "What is 'context rot' in a long AI conversation?",
    options: [
      "The model becoming less intelligent over time",
      "The context window filling with unrelated history, diluting the signal that matters or summarizing away the earliest parts — causing response quality to degrade",
      "A security vulnerability in the AI system",
      "The model forgetting its system prompt",
    ],
    answer: 1,
    explanation:
      "The context window has a token size limit. Stuff it with too much unrelated conversation history and the signal you care about gets diluted, or the oldest parts get summarized away to make room. The model isn't getting tired — its reading desk is just overcrowded. Manage context actively.",
  },
];
