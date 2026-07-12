# Module 201 — Prompting Craft

Outline + samples depth. This document gives the **full lesson/screen structure** (every
screen titled with a one-line summary) and **two fully-written sample screens per lesson**.
Drills are the heart of 201, so the samples include **four complete prompt-drills with
rubrics** (exceeding the three-drill minimum).

**Prerequisite:** Module 101.

**Learning objectives**
1. Assign a **role** to steer tone and expertise.
2. Supply **context** deliberately — the right material, well-labeled.
3. Use **examples** (few-shot) to lock in a format or style.
4. Set **constraints and format** so the output is usable as-is.
5. **Iterate** methodically instead of hoping the first try lands.

**Shape:** 5 lessons, ~6 screens each. Full structure below; sample screens marked
**[SAMPLE — fully written]**.

---

# Lesson 1 — Role: telling the model who to be

**Screen structure**
- `201-1-1` `lesson` — "Why a role helps": a role primes tone, depth, and vocabulary. *(one-liner)*
- `201-1-2` `lesson` — "Role vs task": a role is *who* is answering; the task is *what* they do.
- `201-1-3` `lesson` — "Good roles are specific": "a patient tutor for a beginner" beats "an expert."
- `201-1-4` `quiz` — pick the role that best fits a described goal.
- `201-1-5` `prompt-drill` — write a prompt that uses a role to reshape an explanation.
- `201-1-6` `lesson` — "Don't over-role": roles steer style, not truth; verify facts regardless.

### 201-1-1 — `lesson` **[SAMPLE — fully written]**
**Why a role helps**

Telling the model *who to be* changes *how it answers*. "Explain load paths" and "You are a
patient tutor explaining load paths to a first-year apprentice" produce very different
replies — same facts, different pitch, vocabulary, and pacing.

A role works because the model predicts text that fits the frame you set. Ask for a "senior
editor" and you get concise, critical feedback. Ask for a "friendly onboarding buddy" and
you get warmth and encouragement.

Use a role when the *style, depth, or perspective* of the answer matters — which is most of
the time. Skip it for trivial one-offs. The rest of this lesson is about choosing roles that
actually steer, and not expecting a role to make the model more truthful than it is.

*(xp: 10)*

### 201-1-5 — `prompt-drill` **[SAMPLE — fully written]**
- `scenario`: "You have a dense, jargon-heavy paragraph explaining a technical process. You
  want it re-explained so a brand-new hire with no background can follow it — without dumbing
  it down inaccurately."
- `instructions`: "Write a prompt that assigns a clear role and asks it to re-explain the
  paragraph for a beginner. Use a placeholder for the paragraph."
- `rubric`:
  - `{"dimension": "Role", "weight": 35, "strong": "Assigns a specific, fitting role (e.g. 'a patient mentor who explains things to newcomers without condescending')."}`
  - `{"dimension": "Context", "weight": 25, "strong": "States the audience (a brand-new hire, no background) so the level is calibrated."}`
  - `{"dimension": "Constraints", "weight": 25, "strong": "Sets guardrails like 'keep it accurate', 'define any unavoidable jargon', a length or reading level."}`
  - `{"dimension": "Clarity", "weight": 15, "strong": "The re-explain task and the placeholder for the source text are unambiguous."}`
- `exampleStrongPrompt`: "You are a patient mentor who explains technical topics to newcomers
  clearly and without condescension. Re-explain the paragraph below for a brand-new hire with
  no background in the field. Keep every fact accurate, define any term you can't avoid in one
  short phrase, and aim for about 120 words at a plain reading level. Paragraph: [paste here]."

*(xp: 40)*

---

# Lesson 2 — Context: giving the model what it needs

**Screen structure**
- `201-2-1` `lesson` — "The model only knows what you tell it": no access to your files or intent unless supplied.
- `201-2-2` `lesson` — "Right material, not all material": relevant excerpt beats the whole manual (ties to 101 tokens/context).
- `201-2-3` `lesson` — "Label your context": mark what's the instruction vs the source material.
- `201-2-4` `token-visualizer` — see how a big pasted block dwarfs the instruction in tokens.
- `201-2-5` `quiz` — choose the best-contextualized version of a prompt.
- `201-2-6` `lesson` — "State the goal behind the task": telling the model *why* improves relevance.

### 201-2-1 — `lesson` **[SAMPLE — fully written]**
**The model only knows what you tell it**

The model can't see your project, your inbox, or what's in your head. Within a single
request it knows only two things: what you type now, and whatever conversation still fits in
the context window (Module 101) — unless a product feature (memory, retrieval, Copilot's
Graph grounding) explicitly supplies more into that window. [1]

So the most common cause of a weak answer isn't a weak model — it's missing context. If you
ask it to "improve this section" without saying what the document is for or who reads it, it
has to guess, and it guesses generically.

The fix is a habit: before you send, ask "what does it need to know that only I know?" Then
supply that — the audience, the purpose, the constraints, the actual material. Context is the
highest-leverage thing you control.

*(xp: 10)*

**Sources:**
- [1] Anthropic — Context windows (the window as the model's "working memory"): https://platform.claude.com/docs/en/build-with-claude/context-windows

### 201-2-3 — `lesson` **[SAMPLE — fully written]**
**Label your context**

When you paste material alongside an instruction, tell the model which is which. A wall of
text where the request and the source blur together invites the model to mistake one for the
other.

Simple labeling works well:

```
Task: Summarize the section below into 3 bullet points for a busy manager.

Source text:
"""
[paste the section here]
"""
```

The triple quotes and the "Task:/Source text:" labels make the boundary obvious. This small
habit prevents a surprising number of "it summarized my instructions instead of the document"
mistakes, and it scales — the more material you include, the more the labels earn their keep.

*(xp: 10)*

---

# Lesson 3 — Examples: showing instead of telling

**Screen structure**
- `201-3-1` `lesson` — "Few-shot prompting": a few worked examples teach a pattern fast.
- `201-3-2` `lesson` — "When examples beat instructions": for a specific format or style, show it.
- `201-3-3` `lesson` — "Quality of examples matters": the model imitates what you give, flaws and all.
- `201-3-4` `quiz` — identify when a few-shot example would fix a formatting problem.
- `201-3-5` `prompt-drill` — write a few-shot prompt that enforces a table format.
- `201-3-6` `lesson` — "How many examples": official guidance suggests 3–5 well-chosen examples; too many similar ones can over-fit the model to their quirks.

### 201-3-1 — `lesson` **[SAMPLE — fully written]**
**Few-shot prompting: show the pattern**

Sometimes describing what you want is harder than just showing it. **Few-shot prompting**
means including worked examples in your prompt so the model imitates the pattern — all
three major providers' guides recommend it, and Anthropic suggests 3–5 well-chosen
examples for best results (even one helps; too many near-identical ones can over-fit the
model to their quirks). [1][2][3]

Say you want product notes formatted a specific way. Instead of describing the format in
prose, show one:

```
Format each item like this example:
- Name: Widget A | Status: In stock | Note: reorder at 20 units

Now format these items: [your items]
```

The model latches onto the shape — the fields, the separators, the order — far more reliably
than from a paragraph of instructions. When a format keeps coming out wrong, an example is
usually the fastest fix — and if one isn't enough, add more varied ones, up to a handful.

*(xp: 10)*

**Sources:**
- [1] Anthropic — Prompting best practices ("Use examples effectively"; 3–5 examples): https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/claude-prompting-best-practices
- [2] OpenAI — Prompt engineering guide: https://developers.openai.com/api/docs/guides/prompt-engineering
- [3] Google — Gemini prompting strategies ("Include few-shot examples"; overfitting caution): https://ai.google.dev/gemini-api/docs/prompting-strategies

### 201-3-5 — `prompt-drill` **[SAMPLE — fully written]**
- `scenario`: "You keep getting inconsistent output when you ask an AI to convert messy notes
  into a status table. Sometimes it's prose, sometimes the columns move around."
- `instructions`: "Write a few-shot prompt that uses one worked example to lock in a
  consistent table format, then asks the model to apply it to new notes (use a placeholder)."
- `rubric`:
  - `{"dimension": "Examples", "weight": 40, "strong": "Includes at least one concrete, correctly-formatted example row/table demonstrating the exact columns and layout."}`
  - `{"dimension": "Format", "weight": 30, "strong": "Explicitly names the columns/structure so the example and instruction reinforce each other."}`
  - `{"dimension": "Clarity", "weight": 20, "strong": "Clearly separates the example from the new material to be formatted."}`
  - `{"dimension": "Constraints", "weight": 10, "strong": "Handles edge cases, e.g. 'if a field is unknown, write TBD'."}`
- `exampleStrongPrompt`: "Convert notes into a table with exactly these columns: Task | Owner
  | Status | Due. Follow this example format exactly:\n\n| Task | Owner | Status | Due |\n|
  Site survey | A. Lee | In progress | Fri |\n\nIf a field is unknown, write TBD. Now format
  these notes into the same table: [paste notes here]."

*(xp: 40)*

---

# Lesson 4 — Constraints & format: making output usable

**Screen structure**
- `201-4-1` `lesson` — "Constraints make output usable": length, tone, format, what to avoid.
- `201-4-2` `lesson` — "Be positive and specific": "use plain language" beats "don't be technical."
- `201-4-3` `lesson` — "Format is a constraint too": ask for the exact shape you'll use.
- `201-4-4` `quiz` — pick the constraint set that yields a ready-to-use result.
- `201-4-5` `prompt-drill` — write a fully-constrained prompt for a real deliverable.
- `201-4-6` `lesson` — "Over-constraining": too many rules can fight each other; prioritize.

### 201-4-2 — `lesson` **[SAMPLE — fully written]**
**Be positive and specific**

Constraints steer better when they say what *to* do, not just what to avoid. "Don't be too
technical" leaves the target vague — how technical is too technical? "Use plain language a
non-specialist could follow; define any unavoidable term in one phrase" gives the model
something concrete to aim at.

The same goes for length and tone. "Keep it short" is weaker than "3 bullets, under 60 words
total." "Be professional" is weaker than "warm but businesslike, no slang."

Positive, specific constraints do two things: they make the first output closer to what you
want, and they give you precise dials to turn when you iterate. Vague constraints produce
vague results and vague fixes.

*(xp: 10)*

### 201-4-5 — `prompt-drill` **[SAMPLE — fully written]**
- `scenario`: "You need a short internal announcement that a shared tool will be down for
  maintenance this weekend. You want it usable as-is, with no editing."
- `instructions`: "Write a single prompt that fully constrains the output — task, audience,
  format, length, tone — so the result could be posted directly. Use placeholders for any
  specifics."
- `rubric`:
  - `{"dimension": "Constraints", "weight": 35, "strong": "Sets length, tone, and what to include/exclude concretely (e.g. 'under 80 words', 'calm and factual')."}`
  - `{"dimension": "Format", "weight": 30, "strong": "Specifies the exact shape (e.g. a subject line + 2 short sentences + one action line)."}`
  - `{"dimension": "Context", "weight": 20, "strong": "Says who the audience is and what they must know (downtime window, impact, what to do)."}`
  - `{"dimension": "Specificity", "weight": 15, "strong": "Task is unambiguous and placeholders mark the variable details."}`
- `exampleStrongPrompt`: "Write an internal announcement that [TOOL] will be unavailable for
  maintenance on [DATE] from [START] to [END]. Audience: all staff who use it. Format: a short
  subject line, then two sentences (what's happening + the impact), then one line telling
  people what to do if they need help. Under 80 words, calm and factual, no apology padding."

*(xp: 40)*

---

# Lesson 5 — Iteration: steering to a good result

**Screen structure**
- `201-5-1` `lesson` — "First draft is a starting point": expect to refine, not one-shot.
- `201-5-2` `lesson` — "Change one thing at a time": isolate what to adjust so you learn what worked.
- `201-5-3` `lesson` — "Diagnose the gap": name *how* the output missed, then target that.
- `201-5-4` `prompt-drill` — given a flawed output, write the follow-up that fixes it.
- `201-5-5` `quiz` — choose the most effective iteration step.
- `201-5-6` `lesson` — "Save what works": reuse your good prompts as templates.

### 201-5-2 — `lesson` **[SAMPLE — fully written]**
**Change one thing at a time**

When an output is close but not right, resist the urge to rewrite the whole prompt. Change
one variable — the length, the tone, the format, one added constraint — and see what that
does. If you change five things at once and the result improves, you don't know which change
helped, so you can't repeat it.

Single-variable iteration turns prompting from guesswork into a skill you actually build. Over
a few rounds you learn how *this* model responds to *your* kinds of tasks: which constraints
it honors, which it ignores, how it reacts to a role or an example.

That accumulated feel — not any one clever prompt — is what makes an experienced AI user fast.

*(xp: 10)*

### 201-5-4 — `prompt-drill` **[SAMPLE — fully written]**
- `scenario`: "You asked for a summary of a report and got one that's accurate but written in
  dense, formal prose. The content is right; the *style* is wrong for your audience of busy
  field staff, and it's about twice as long as you want."
- `instructions`: "Write the follow-up prompt (a continuation of the same chat) that fixes
  exactly the two problems — style and length — without discarding the correct content."
- `rubric`:
  - `{"dimension": "Diagnosis", "weight": 35, "strong": "Names the two specific gaps — too formal/dense and too long — rather than restarting from scratch."}`
  - `{"dimension": "Specificity", "weight": 30, "strong": "Gives concrete targets: a plain/direct tone and a real length limit."}`
  - `{"dimension": "Constraints", "weight": 20, "strong": "Preserves the correct content ('keep the same facts, just...') so accuracy isn't lost."}`
  - `{"dimension": "Clarity", "weight": 15, "strong": "Reads as a clean single-variable-ish adjustment, easy for the model to apply."}`
- `exampleStrongPrompt`: "Good — the facts are right. Now rewrite that same summary for busy
  field staff: plain, direct language (no formal phrasing), and cut it to about half the
  length — aim for under 90 words. Keep exactly the same facts and points; just change the
  tone and length."

*(xp: 40)*

---

## Coverage check (for authors)
- Role: Lesson 1 (+ drill 201-1-5).
- Context: Lesson 2 (+ token-visualizer 201-2-4).
- Examples: Lesson 3 (+ drill 201-3-5).
- Constraints/format: Lesson 4 (+ drill 201-4-5).
- Iteration: Lesson 5 (+ drill 201-5-4).
- Four fully-written drills total (min was three); one token-visualizer; a quiz per lesson.
When expanding to full depth, write the remaining `lesson`/`quiz` screens from the one-line
summaries above, keeping each `lesson` ≤150 words and each quiz to 3–4 choices with a
correct-answer explanation that also names the trap.
