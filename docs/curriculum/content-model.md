# Scaffold — Content Model & Authoring Conventions

This is the authoring contract for everyone writing Scaffold curriculum. It defines
how a module decomposes into lessons and screens, the screen kinds you may use, the
word/format budgets for each, and the XP economy. Follow it so that every module
feels like one product, not a pile of documents.

Audience reminder (applies to every screen you write): smart adult professionals —
mechanical, electrical, and structural engineers — who are new-to-intermediate with
AI. Write in plain language for intelligent adults. Zero hype. Zero condescension.
Core modules stay industry-neutral; industry flavor lives in elective packs (see
`packs.md`).

---

## 1. The hierarchy

```
Pack  →  Module  →  Lesson  →  Screen
```

- **Pack** — a licensable bundle (e.g. "Core 101", "AEC elective"). Defined in `packs.md`.
- **Module** — one rung of the ladder (101, 201, a 301 slice). Has a level, a set of
  learning objectives, and prerequisites.
- **Lesson** — a themed group of screens covering one topic. Target **4–8 screens**.
  A lesson should be completable in one 5–15 minute sitting.
- **Screen** — the atomic unit. One concept per screen. One interaction per screen.

### Sizing rule of thumb
A module = **4–6 lessons**. A lesson = **4–8 screens**. If a lesson exceeds 8 screens,
split it. If it drops below 4, fold it into a neighbor.

---

## 2. Screen kinds

You have exactly five screen kinds. Do not invent new ones without updating this file.

### 2.1 `lesson`
Plain teaching screen. Markdown body, **≤150 words**. One idea. May include a short
bulleted list, a two-column comparison, or a single small code/prompt block. No more
than one visual device per screen — prose OR a list OR a table, not all three.

**Citation lifecycle.** While drafting, every factual claim that needs external backing
carries an inline marker — the literal template is `[CITE: short description]` (that
string here is a documentation example, not a claim). Pedagogical framing and analogies
do not. After the Research & Validation audit, markers are **resolved**: the prose gets a
numbered reference `[n]` and the screen gains a **Sources** list (`[n] Short name — URL`)
at its end. Sources lists do not count against the 150-word budget and render as a
footnote panel, not inline. Any source that could not be machine-verified is tagged
*(pending manual verification)* and goes on the pre-publication checklist. Screens whose
facts change quickly (model specs, pricing multiples, product capabilities) carry a
`factsVersion: YYYY-MM` stamp in their metadata line and sit on the quarterly refresh
list; learner-facing vendor-strength claims are attributed as provider positioning with a
visible "as of" date.

**Depth mechanism (2026-07, stakeholder round 2).** A lesson screen may additionally
carry:
- An optional **`goDeeper`** section — a titled, collapsed-by-default expandable
  (markdown, **≤150 words**, may contain one small table). Strictly opt-in depth for
  the curious: the screen must teach its one concept completely without it. Opening it
  earns **no XP** — paying XP for expanding a panel would train clicking, not learning.
  New factual claims inside `goDeeper` follow the same citation lifecycle as the body.
- One **inline worked example** integral to the concept. Only when a worked example is
  integral may the core body stretch to **≤180 words**; otherwise ≤150 stands.

Fast-rotting facts (prices, model specs) belong in `goDeeper`, never in the core body,
so core screens stay evergreen while the dated material is contained, stamped with
`factsVersion`, and honestly labeled for learners as fast-changing.

```
{
  "kind": "lesson",
  "id": "101-1-2",
  "title": "Short, plain title",
  "body": "Markdown, <=150 words (<=180 only with an integral worked example).",
  "goDeeper": {
    "title": "Go deeper — short, curiosity-hooking title",
    "body": "Markdown, <=150 words. Optional. Collapsed by default. No XP."
  },
  "xp": 10
}
```

### 2.2 `quiz`
One question. **3–4 choices.** Exactly one correct. Every choice list includes at
least one plausible distractor (not a joke answer). Provide an `explanation` for the
correct answer that also says, in one line, why the tempting wrong answer is wrong.

```
{
  "kind": "quiz",
  "id": "101-1-q1",
  "question": "One clear question.",
  "choices": ["A", "B", "C", "D"],
  "answerIndex": 2,
  "explanation": "Why C is right; and why B is the trap.",
  "xp": 20
}
```

### 2.3 `prompt-drill`
A hands-on writing exercise scored by an LLM judge against a rubric. Contains:
- `scenario` — the situation the learner is prompting for.
- `instructions` — what to produce.
- `rubric` — **3–4 weighted dimensions** (a capstone drill may use 5), weights summing
  to 100. Draw from Clarity, Context, Constraints, Specificity, Role, Format, Safety —
  plus a lesson-specific dimension where the skill demands it (e.g. Task, Examples,
  Diagnosis). Each dimension gets a one-line description of what "strong" looks like.
- `exampleStrongPrompt` — one worked example of a high-scoring answer.

```
{
  "kind": "prompt-drill",
  "id": "201-2-d1",
  "scenario": "...",
  "instructions": "...",
  "rubric": [
    {"dimension": "Context", "weight": 30, "strong": "..."},
    {"dimension": "Constraints", "weight": 30, "strong": "..."},
    {"dimension": "Specificity", "weight": 40, "strong": "..."}
  ],
  "exampleStrongPrompt": "...",
  "xp": 40
}
```

The judge scores each dimension 0–100, multiplies by weight, and sums to a final
0–100. Passing is **70**. Below 70 the learner may retry; the example prompt unlocks
after two attempts so learners try before they copy.

### 2.4 `token-visualizer`
Interactive screen where the learner sees text broken into tokens. Contains
`startingText` and **2–4 teachingPoints** — short callouts the UI surfaces as the
learner hovers or steps through tokens.

```
{
  "kind": "token-visualizer",
  "id": "101-2-v1",
  "startingText": "The text to tokenize.",
  "teachingPoints": ["...", "...", "..."],
  "xp": 25
}
```

**Count-derivation rule (stakeholder round 2).** The primary token count shown MUST be
derived from the chips displayed — what you see is what you count. When a live model
connection exists, show the target model's real count as a secondary, clearly-labeled
comparison (e.g. "Claude counts 11 tokens for this text"). The two may legitimately
differ; surface that as a teaching moment — tokenizers differ per model — never as an
unexplained discrepancy. Teaching points on visualizer screens should support this
framing.

Note for the build team: ideally the visualizer tokenizes with the **same tokenizer the
target model uses**, not a generic word splitter; where the display split is
illustrative, the count-derivation rule above applies. Different
model families use different tokenizers — and even within one provider counts shift:
Anthropic documents that its newer Claude models produce ~30% more tokens from the same
text than earlier Claude models. A generic splitter could be off by 30%+ even between
two Claude models, so this requirement is load-bearing. [1][2]

**Sources:**
- [1] Anthropic — Pricing (tokenizer-change note): https://platform.claude.com/docs/en/about-claude/pricing
- [2] Anthropic — Models overview: https://platform.claude.com/docs/en/about-claude/models/overview

### 2.5 (reserved)
No fifth kind today. If a future need appears (e.g. a drag-to-order exercise),
propose it here first.

---

## 3. XP economy

XP rewards effort and interaction. Quizzes and drills earn more than passive reading.
Suggested baseline values:

| Screen kind        | XP  | Rationale                                        |
| ------------------ | --- | ------------------------------------------------ |
| `lesson`           | 10  | Reading + comprehension.                         |
| `token-visualizer` | 25  | Active exploration.                              |
| `quiz`             | 20  | Recall under a small stakes.                     |
| `prompt-drill`     | 40  | Production + judged feedback; the hardest work.  |

Modifiers:
- **First-try quiz bonus:** +5 XP for a correct answer with no retries.
- **Drill mastery bonus:** +15 XP for a drill score ≥90.
- **Lesson-completion bonus:** +25 XP for finishing all screens in a lesson.
- **Module-completion bonus:** +100 XP.

XP is for motivation and pacing, not gatekeeping. A learner advances rungs by
completing modules and passing drills, not by hitting an XP threshold. (Pedagogical
choice — no citation needed.)

---

## 4. Voice & formatting rules

1. **One concept per screen.** If you're using "and also" to add a second idea, split.
2. **Lead with the point.** First sentence answers "what do I need to know?"
3. **Concrete over abstract.** Prefer a worked example to a definition.
4. **No hype words.** Avoid "revolutionary", "game-changing", "magic", "unlock the
   power of". State what the thing does.
5. **Honest about limits.** When a model can't do something reliably, say so.
6. **Neutral examples in core modules.** Use generic professional scenarios (a report,
   an email, a spec summary). Save bridges/cars/trains for the fun elective pack.
7. **Mark every external fact** with `[CITE: short description]` while drafting (the
   marker text here is a documentation example). When in doubt, mark it. After audit,
   markers resolve to numbered Sources per §2.1's citation lifecycle.
8. **Second person.** Address the learner as "you".
9. **Depth is opt-in.** The core body carries exactly one concept; extra substance goes
   into the `goDeeper` section, not into a longer core. Never hide anything *required*
   in a `goDeeper` — later screens must not depend on it.

---

## 5. Definition of done for a module

- [ ] 4–6 lessons, each 4–8 screens.
- [ ] Learning objectives stated at the module head.
- [ ] At least one `quiz` per lesson.
- [ ] Module contains at least one `token-visualizer` and at least two `prompt-drill`s
      (101 requirement; 201 is drill-heavy).
- [ ] Every drill has a 3–4 dimension weighted rubric summing to 100 and one example.
- [ ] Every factual claim carries a draft `[CITE]` marker (template example) or, post-audit,
      a resolved numbered source — or is clearly pedagogical opinion.
- [ ] Fast-changing screens carry `factsVersion`; vendor-strength claims are attributed
      with a visible "as of" date; *(pending manual verification)* sources are on the
      pre-publication checklist.
- [ ] Word budgets respected (`lesson` core ≤150 words; ≤180 only with an integral
      inline worked example; `goDeeper` ≤150 words, opt-in, no XP).
- [ ] Fast-rotting facts (prices, specs) live only in `goDeeper` blocks, stamped and
      entered in the refresh diary.
