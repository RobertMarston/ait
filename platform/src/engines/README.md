# Exercise Engines

Each **engine** is a React component that renders one kind of content-pack
screen (see the discriminated union in `src/lib/content/schema.ts`) and reports
the XP earned back to the app. The engine chosen for a screen is determined by
its `kind` field.

Built engines (one per content schema screen kind):

1. **LessonScreen** (`kind: "lesson"`) — rendered markdown body (via the
   dependency-free `markdown.tsx` renderer — no `dangerouslySetInnerHTML`), an
   `asOf` stamp and a `SourcesPanel` footnote when present, one forward action.
2. **QuizScreen** (`kind: "quiz"`) — `OptionGroup` with immediate, non-punitive
   feedback (✔ correct / neutral ◈ incorrect), explanation + sources reveal,
   free retry, and a first-try flag for the +5 XP bonus.
3. **TokenVisualizerScreen** (`kind: "token-visualizer"`) — live `TokenChips`
   plus a debounced running count from `/api/count-tokens` (the `countTokens()`
   seam). Chips are a teaching-only display split; the count is authoritative.
4. **PromptDrillScreen** (`kind: "prompt-drill"`) — the Mavis-Beacon loop:
   prompt editor → `/api/judge` (the `judge()` seam) → `ScoreDial` + per-
   dimension bars with deltas vs the last attempt, one-strength/one-lift framing,
   best-score persistence, retry, and an example that unlocks after a scored
   attempt.

`model-faceoff` is still unbuilt — there is no content schema screen kind for it
yet (to be designed with the curriculum team).

Engines are presentation components: they render a validated screen and report
completion/score back to the player (`src/components/learner/Player.tsx`), which
owns XP awards (via `src/lib/progress`) and navigation. They read all their data
from the validated content pack and never touch the store directly.
