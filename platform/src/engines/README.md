# Exercise Engines

Each **engine** is a React component that renders one kind of content-pack
screen (see the discriminated union in `src/lib/content/schema.ts`) and reports
the XP earned back to the app. The engine chosen for a screen is determined by
its `kind` field.

Five engines are planned:

1. **lesson** — renders a markdown teaching screen (`kind: "lesson"`).
2. **quiz** — multiple-choice knowledge check (`kind: "quiz"`).
3. **prompt-drill** — live prompting exercise scored by the LLM judge
   (`kind: "prompt-drill"`, via `judge()` in `src/lib/ai`).
4. **token-visualizer** — interactive tokenizer view
   (`kind: "token-visualizer"`, via `countTokens()` in `src/lib/ai`).
5. **model-faceoff** — compare two models' answers side by side. (No content
   schema screen kind yet; to be designed with the curriculum team.)

Engines live here as they are built. The design system (styling, animation,
XP/progress chrome) arrives later — engines should stay presentation-light for
now and read all their data from the validated content pack.
