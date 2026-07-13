# Module 201 — Prompting Craft

Full conversion-ready depth (stakeholder-approved standard, matching module-101). Every
screen fully written. Drills are the heart of this module: **7 prompt-drills**, at least
one per lesson, plus a capstone that combines all five skills.

**Prerequisite:** Module 101 (`core-101`). The learner understands tokens, context
windows, and the model landscape — screens reference that literacy freely.

**Learning objectives**
1. Assign a **role** to steer tone, depth, and perspective.
2. Supply **context** deliberately — the right material, well-labeled, with the goal stated.
3. Use **examples** (few-shot) to lock in a format or style.
4. Set **constraints and format** so the output is usable as-is.
5. **Iterate** methodically — diagnose the gap, change one thing, keep what works.

**Shape:** 5 lessons, 33 screens — 20 `lesson`, 5 `quiz`, 7 `prompt-drill`,
1 `token-visualizer`. **11 Go deeper blocks.**

**Manifest numbers:** screen XP = (20×10) + (5×20) + (7×40) + (1×25) = **605**.
With fixed completion bonuses (5 lesson-completion ×25 + module-completion 100) = **830**.

Format note: conventions per `content-model.md` — `lesson` core ≤150 words (≤180 with an
integral worked example), optional collapsed **Go deeper** ≤150 words (no XP), one
concept per screen. Citation status: **all markers resolved.** The round-4 audit closed
9/10 supported as written, 1 clause revised (example-order sensitivity per Lu et al.
substituted for an unsourced proximity claim); drafting-phase `[CITE: ...]` markers
(that literal string is the convention example) are resolved to numbered per-screen
Sources. Claims audited in earlier rounds (3–5 examples, sycophancy, lost-in-the-middle,
context-window mechanics) carry their previously-resolved sources. The module is
content-final and conversion-ready. Per E7, audit passes run under an edit freeze.

---

# Lesson 1 — Role: telling the model who to be (6 screens)

### 201-1-1 — `lesson`: Why a role helps

Telling the model *who to be* changes *how it answers*. "Explain load paths" and "You are a
patient tutor explaining load paths to a first-year apprentice" produce very different
replies — same facts, different pitch, vocabulary, and pacing.

A role works because the model predicts text that fits the frame you set. Ask for a "senior
editor" and you get concise, critical feedback. Ask for a "friendly onboarding buddy" and
you get warmth and encouragement.

Use a role when the *style, depth, or perspective* of the answer matters — which is most of
the time. Skip it for trivial one-offs. The rest of this lesson is about choosing roles that
actually steer, and not expecting a role to make the model more truthful than it is.

**Go deeper — where the role actually lives** *(optional, collapsed)*
> In a plain chat you just type the role at the top of your message, and that works. But
> most AI tools also have a dedicated home for it: a **system prompt** — a standing
> instruction the model treats as its operating brief for the whole conversation. [1][2][3]
> Chat products expose this as "custom instructions," project settings, or a persona field.
> Put the role there once and every turn inherits it — no re-typing, and no risk of the
> role falling off the desk in a long chat the way early messages can (Module 101,
> Lesson 3).

*(xp: 10)*

**Sources:**
- [1] Anthropic — Prompting best practices ("Give Claude a role" via the system parameter): https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/claude-prompting-best-practices
- [2] OpenAI — Prompt engineering guide (role/tone via the developer message): https://developers.openai.com/api/docs/guides/prompt-engineering
- [3] Google — Gemini prompting strategies (system instructions/persona): https://ai.google.dev/gemini-api/docs/prompting-strategies

### 201-1-2 — `lesson`: Role vs task

Keep two things separate in your head: the **role** is *who is answering*; the **task** is
*what they must do*. A complete prompt usually needs both.

Same task, two roles:

> *Task:* "Review this handover note."
> *Role A:* "You are a meticulous quality reviewer — flag anything ambiguous or missing."
> *Role B:* "You are a plain-language editor — make it readable for a new starter."

Role A returns a defect list. Role B returns a rewrite. The task didn't change; the role
decided what "review" meant.

That's the practical power: when a task word is ambiguous — "review," "improve,"
"check" — the role disambiguates it. If you can't decide on a role, that's often a sign
you haven't decided what you actually want back.

*(xp: 10)*

### 201-1-3 — `lesson`: Good roles are specific

"You are an expert" is the weakest role you can write — it names prestige, not behavior.
A role steers when it specifies three things:

- **Expertise:** what field, what kind of practitioner.
- **Audience:** who the answer is for.
- **Manner:** how it should come across.

Compare: "You are an expert engineer" vs "You are a site supervisor explaining a schedule
change to a subcontractor crew — direct, respectful, no corporate phrasing." The second
tells the model exactly which register to predict in.

Provider guidance agrees: assigning a well-chosen role is a documented technique for
improving response quality and tuning tone, not just decoration — Anthropic's guide notes
even a single role sentence makes a difference. [1]

Pattern to reuse: **"You are a [practitioner] helping [audience] to [goal], in a [manner]
way."**

*(xp: 10)*

**Sources:**
- [1] Anthropic — Prompting best practices ("Give Claude a role"): https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/claude-prompting-best-practices

### 201-1-4 — `quiz`: Picking a role that steers

**You need an explanation of thermal expansion joints for a brand-new apprentice. Which
role assignment will most improve the answer?**
- Choices: `["You are the world's smartest engineer", "You are a patient trainer who explains fundamentals to first-year apprentices, defining any unavoidable jargon", "You are an AI assistant. Answer correctly.", "You are a professor with 40 years of experience and many awards"]`
- **answerIndex: 1**
- **Explanation:** The second role specifies expertise, audience, and manner — all three
  levers that actually change the output. The professor is the trap: it sounds
  authoritative but names prestige rather than behavior — it doesn't tell the model who
  the answer is *for* or how to pitch it. "Smartest" and "answer correctly" add zero
  steering information.

*(xp: 20)*

### 201-1-5 — `prompt-drill`: Reshape an explanation with a role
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

### 201-1-6 — `lesson`: Don't over-role

A role steers *style*, not *truth*. "You are a senior structural engineer" does not add
one fact the model didn't already have — it changes the register the answer is written
in. That cuts both ways: a strong role makes output sound more authoritative, including
when it's wrong. You learned in 101 that fluency isn't accuracy; a role turns the fluency
up.

Two habits keep roles honest:
- **Match the role to the audience and manner you need** — not to the confidence you
  wish the content had.
- **Keep verification separate from the role.** The reviewer role drafts; you still
  check anything load-bearing against the source.

**Go deeper — the impressive-role trap** *(optional, collapsed)*
> Superlative roles — "world-class," "genius," "the best" — are the junk food of
> prompting. They feel like they should help, but they specify nothing: no field, no
> audience, no manner. What they reliably change is *tone*, pushing answers toward
> confident, polished assertion — the exact style that makes an unverified claim hardest
> to spot. If you catch yourself reaching for a superlative, replace it with a
> specific: instead of "world-class safety expert," try "a safety officer preparing
> toolbox-talk notes for a mixed-experience crew." Specific roles give the model a
> behavior to imitate. Superlatives only give it a swagger.

*(xp: 10)*

---

# Lesson 2 — Context: giving the model what it needs (7 screens)

### 201-2-1 — `lesson`: The model only knows what you tell it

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

**Go deeper — how tools sneak context in** *(optional, collapsed)*
> When a workplace AI "knows" your documents, no magic is involved: features like
> retrieval and memory work by fetching stored text and inserting it into the model's
> context window alongside your prompt, at request time. [1][2] That has two practical
> consequences. First, everything from
> 101 still applies — inserted context consumes window space and input tokens like
> anything else. Second, you can outperform the machinery: retrieved snippets are the
> tool's best guess at relevance, while the paragraph *you* choose to paste is certain
> to be relevant. When precision matters, supply the material yourself.

*(xp: 10)*

**Sources:**
- [1] Anthropic — Context windows (everything in the request counts toward the window — system prompt, messages, tool results, documents): https://platform.claude.com/docs/en/build-with-claude/context-windows
- [2] OpenAI — Prompt engineering guide (Strategy: "Provide reference text"): https://developers.openai.com/api/docs/guides/prompt-engineering

### 201-2-2 — `lesson`: Right material, not all material

More context is not better context. You learned in 101 why: everything you paste costs
input tokens, and models can under-attend to material buried in the middle of very long
inputs. [1]

Selection is the skill:
- **The section beats the document.** If the question is about clause 7, paste clause 7
  (and its definitions), not the whole contract.
- **Summaries of the rest.** One line — "this comes from a 40-page maintenance manual" —
  orients the model without the 40 pages.
- **Cut the duplicates.** Three near-identical status emails teach the model nothing the
  best one doesn't.

The test: could a capable colleague answer well from what you've included — nothing more,
nothing less? That's the packet to send.

**Go deeper — the quote-first technique** *(optional, collapsed)*
> When you *must* work with a long document, there's a documented technique for keeping
> the model honest: ask it to first extract the exact quotes relevant to your question,
> and then answer using only those quotes. [2] Two things improve at once. Grounding: the
> answer is anchored to text you can check, instead of a vague gist. Verifiability: you
> can spot-check the quotes against the source in seconds — a much faster audit than
> re-reading the document. It costs a little more output; for anything load-bearing,
> it's worth it.

*(xp: 10)*

**Sources:**
- [1] Liu et al. — Lost in the Middle (TACL 2023; audited in module-101 Lesson 3): https://arxiv.org/abs/2307.03172
- [2] Anthropic — Prompting best practices (section "Ground responses in quotes"): https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/claude-prompting-best-practices

### 201-2-3 — `lesson`: Label your context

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

**Go deeper — this is official advice, not folklore** *(optional, collapsed)*
> Delimiting is one of the few techniques every major provider's guide teaches
> explicitly. Anthropic recommends XML-style tags — `<instructions>`, `<document>`,
> `<example>` — to mark out the parts of a prompt; OpenAI and Google recommend
> delimiters such as triple quotes or headings for the same purpose. [1][2][3]
> Any clear convention works — tags, quotes, labeled headings — and the
> models don't need it to be pretty, just unambiguous. Pick one style, use it every
> time, and your prompts become skimmable to humans too: your teammates can read your
> prompt library the way they read a form.

*(xp: 10)*

**Sources:**
- [1] Anthropic — Prompting best practices ("Structure prompts with XML tags"): https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/claude-prompting-best-practices
- [2] OpenAI — Prompt engineering guide (use delimiters to indicate distinct parts): https://developers.openai.com/api/docs/guides/prompt-engineering
- [3] Google — Gemini prompting strategies (delimiter guidance): https://ai.google.dev/gemini-api/docs/prompting-strategies

### 201-2-4 — `token-visualizer`: The instruction is the cheap part
- `startingText`: "Summarize the inspection findings below in 3 bullets for the client.\n\nFindings: The east elevation shows hairline cracking consistent with thermal movement. Sealant at the parapet junctions has degraded and requires replacement within 12 months. No evidence of structural distress was observed at any inspection point."
- `teachingPoints`:
  - "Look at the split: the instruction line is a couple of dozen tokens; the pasted findings dominate the count — and real documents are far bigger than this sample."
  - "From 101: the pasted block is billed as input every time it's re-sent in a conversation. The instruction is never your cost problem; the material is."
  - "Labels like 'Findings:' cost a token or two and prevent the model from blending your instruction into the source text — the cheapest clarity you can buy."
  - "As always, the chip count here is derived from the chips you see — an illustrative split; the live model's own count may differ slightly."

*(xp: 25)*

### 201-2-5 — `quiz`: Spot the well-fed prompt

**A crew has used the old version of a pump-maintenance procedure for years. You want AI
help reviewing the updated version. Which prompt gives the model what it needs?**
- Choices: `["Review this procedure. [paste]", "Task: Review the procedure below for a crew that has used the previous version for years — flag which steps changed and any safety implications of the changes. Procedure: \"\"\"[paste]\"\"\"", "You are an expert. Very carefully and thoroughly review this extremely important procedure. [paste]", "Review this procedure, rewrite it, translate it to Spanish, and make a checklist. [paste]"]`
- **answerIndex: 1**
- **Explanation:** The second prompt supplies the situation (crew knows the old version),
  the purpose (flag changes and safety implications), and labels the source. The third is
  the trap: "very carefully" and "extremely important" *feel* like context but carry no
  information — emphasis words don't tell the model what to look for. The fourth stacks
  four tasks with no priority (Lesson 4 covers why that fails).

*(xp: 20)*

### 201-2-6 — `lesson`: State the goal behind the task

There's one piece of context people forget most: *why* you're asking. The task says what
to produce; the goal says what it's for — and the goal changes what a good answer looks
like.

"Summarize this incident report" produces a generic summary. "Summarize this incident
report — the goal is a toolbox talk, so the crew hears what to do differently" produces
emphasis on causes and actions, not paperwork detail.

Provider guidance backs this up: explaining the purpose or motivation behind your
instructions is a documented way to get more targeted responses. [1][2]

Cheap habit, big return: add one clause — "the goal is …" — to any prompt whose output
someone else will use.

*(xp: 10)*

**Sources:**
- [1] Anthropic — Prompting best practices (section "Add context to improve performance"): https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/claude-prompting-best-practices
- [2] Google — Gemini prompting strategies ("Add contextual information"): https://ai.google.dev/gemini-api/docs/prompting-strategies

### 201-2-7 — `prompt-drill`: Brief the stranger
- `scenario`: "Your team is changing a site-access procedure: from next month, all visitors
  must be inducted online *before* arrival instead of on the day. You want an AI to draft
  the notice announcing this — but the AI knows nothing about your site, the old procedure,
  or who reads notices."
- `instructions`: "Write a prompt that supplies everything a total stranger would need to
  draft a usable notice: the situation (old way vs new way), the audience, the goal of the
  notice, and the source details clearly labeled. Use placeholders for site-specific
  names/dates."
- `rubric`:
  - `{"dimension": "Context", "weight": 35, "strong": "Supplies the change (old procedure vs new), who the notice is for, and when it takes effect — the things only the author knows."}`
  - `{"dimension": "Clarity", "weight": 25, "strong": "Instruction and source details are clearly separated (labels/delimiters); the drafting task is unambiguous."}`
  - `{"dimension": "Format", "weight": 20, "strong": "Specifies the notice's shape (e.g. heading + what's changing + what readers must do + who to contact)."}`
  - `{"dimension": "Specificity", "weight": 20, "strong": "States the goal ('so visitors arrive already inducted') and concrete limits like length and tone."}`
- `exampleStrongPrompt`: "Task: Draft a site notice announcing a change to visitor access.
  Goal: visitors arrive already inducted, so gate staff stop running same-day inductions.
  Audience: contractors and visitors who read notices quickly — plain language. Format:
  bold one-line heading; 'What's changing' (2 sentences, old way vs new way); 'What you
  must do' (1–2 sentences); a contact line. Under 120 words total. Details: \"\"\"From
  [DATE], all visitors to [SITE] must complete the online induction at [LINK] before
  arrival. Until then, the current on-arrival induction still runs. Questions: [CONTACT].\"\"\""

*(xp: 40)*

---

# Lesson 3 — Examples: showing instead of telling (6 screens)

### 201-3-1 — `lesson`: Few-shot prompting: show the pattern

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

### 201-3-2 — `lesson`: When examples beat instructions

A simple decision rule: **if describing the shape takes more than two sentences, show it
instead.**

Instructions win when the requirement is simple and nameable: "under 100 words," "no
jargon," "three bullets." Examples win when the requirement is a *pattern*:

- A format with several fields in a fixed order.
- A house style — how your team phrases risk levels, sign-offs, headings.
- A judgment boundary — one example of "flag this" next to one of "don't flag this"
  teaches a line that's hard to define in words.

The two combine well: a one-line instruction says what the example is *for* ("Format each
finding like this example:"), and the example carries the detail. Instruction as caption,
example as payload.

**Go deeper — showing what NOT to do** *(optional, collapsed)*
> It's tempting to include a bad example — "don't write it like this." Handle with care:
> everything you put in the prompt becomes material the model can imitate, and a
> vividly-written bad example is still a vivid pattern sitting in the context. If you
> use one at all: label the pair unmistakably ("GOOD example:" / "BAD example — avoid
> this pattern:"), never let the bad example outnumber or outshine the good ones, and
> say *what* makes it bad in one clause, so the model imitates the judgment rather than
> the sample. When in doubt, skip the bad example and add one more good one — positive
> patterns are simply easier to steer with (Lesson 4 makes the same point about
> instructions).

*(xp: 10)*

### 201-3-3 — `lesson`: The model imitates everything — including your flaws

Examples are powerful because the model copies them faithfully. That faithfulness has no
quality filter: typos, inconsistent field order, a stray informal phrase in an otherwise
formal sample — all of it gets learned as "the pattern."

Provider guidance is specific on this: keep example formatting consistent from example to
example, and make the *content* varied enough to show the range of cases — including an
edge case if the real inputs will have them. [1][2]

Practical checklist before you send: same structure in every example? realistic variety
between them? one edge case if the real data has edge cases? nothing in them you'd be
unhappy to see repeated forty times?

**Go deeper — why this works without any training** *(optional, collapsed)*
> Nothing is being retrained when you give examples. The model's weights don't change —
> it's doing what researchers call **in-context learning**: recognizing the pattern in
> your prompt and continuing it, on the fly, within that single request. [3] This
> explains the behavior you'll observe: the learned pattern is gone the moment the
> conversation ends (it was never stored), it competes with everything else in the
> context window — and it can be surprisingly sensitive to the *order* of your
> examples: researchers found ordering alone can make the difference between near
> state-of-the-art and near-random performance. [4] It also explains why examples are so
> cheap to iterate: changing an example — or just reordering them — changes the
> "training" instantly.

*(xp: 10)*

**Sources:**
- [1] Anthropic — Prompting best practices (examples: relevant, diverse, structured): https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/claude-prompting-best-practices
- [2] Google — Gemini prompting strategies (consistent example formatting; overfitting caution): https://ai.google.dev/gemini-api/docs/prompting-strategies
- [3] Brown et al. — Language Models are Few-Shot Learners (GPT-3, 2020; "without any gradient updates or fine-tuning"): https://arxiv.org/abs/2005.14165
- [4] Lu et al. — Fantastically Ordered Prompts (ACL 2022; example order can swing performance from near state-of-the-art to random-guess): https://arxiv.org/abs/2104.08786

### 201-3-4 — `quiz`: The fastest format fix

**Every time you ask for a status table, the columns come out in a different order.
What's the fastest reliable fix?**
- Choices: `["Ask more forcefully: 'ALWAYS use the same columns'", "Include one worked example showing the exact table, and say 'follow this format exactly'", "Start a fresh chat each time", "Ask for the table twice and pick the better one"]`
- **answerIndex: 1**
- **Explanation:** A worked example pins the pattern — fields, order, separators — far
  more reliably than a description or emphasis. The forceful instruction is the trap:
  capital letters add pressure, not information; the model still has to guess which
  column order you meant. A fresh chat just re-rolls the same ambiguity.

*(xp: 20)*

### 201-3-5 — `prompt-drill`: Lock a format with one example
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

*Authoring note (agreed nuance): this drill deliberately asks for ONE example — it
teaches format-locking, where a single exemplar suffices. The general 3–5 guidance is
taught in 201-3-1 and 201-3-6; the two coexist on purpose.*

*(xp: 40)*

### 201-3-6 — `lesson`: How many examples?

The honest answer, per the official guidance you can check yourself: **3–5 well-chosen
examples** is Anthropic's recommendation for best results; Google's guide says always
include examples and warns that too many similar ones cause over-fitting — the model
starts copying your examples' quirks instead of their point. [1][3]

A practical ladder:
- **One example** — enough to lock a simple format (as in the drill you just did).
- **Three to five varied examples** — for style, judgment lines, or data with real
  variety.
- **More than five** — rarely; only when the cases genuinely differ, and never
  near-duplicates.

Cost footnote from 101: examples ride along as input tokens on *every* request that
includes them. Five short examples beat three bloated ones.

*(xp: 10)*

**Sources:**
- [1] Anthropic — Prompting best practices (3–5 examples): https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/claude-prompting-best-practices
- [3] Google — Gemini prompting strategies (always include examples; overfitting caution): https://ai.google.dev/gemini-api/docs/prompting-strategies

---

# Lesson 4 — Constraints & format: making output usable (7 screens)

### 201-4-1 — `lesson`: Constraints turn "an answer" into "your answer"

Without constraints, the model produces *an* answer — usually a competent, generic,
slightly-too-long one. Constraints are how you make it *the* answer: the one that fits
your channel, your reader, and your next step without editing.

Four dials cover most work:
- **Length** — "under 80 words," "one page," "3 bullets."
- **Tone** — "plain and direct," "warm but businesslike."
- **Format** — the exact shape (next screen).
- **Exclusions** — "no jargon," "don't speculate beyond the data."

The bar to aim at: *usable as-is*. If you routinely trim, reformat, or re-tone the
output afterward, that's not a model failure — it's a constraint you know but didn't
state. Move your editing habits into the prompt and they run for free.

*(xp: 10)*

### 201-4-2 — `lesson`: Be positive and specific

Constraints steer better when they say what *to* do, not just what to avoid. "Don't be too
technical" leaves the target vague — how technical is too technical? "Use plain language a
non-specialist could follow; define any unavoidable term in one phrase" gives the model
something concrete to aim at.

This isn't just intuition — provider guidance explicitly recommends telling the model what
to do rather than only what not to do. [1]

The same goes for length and tone. "Keep it short" is weaker than "3 bullets, under 60 words
total." "Be professional" is weaker than "warm but businesslike, no slang."

Positive, specific constraints do two things: they make the first output closer to what you
want, and they give you precise dials to turn when you iterate.

*(xp: 10)*

**Sources:**
- [1] Anthropic — Prompting best practices ("tell Claude what to do instead of what not to do", Control the format of responses): https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/claude-prompting-best-practices

### 201-4-3 — `lesson`: Format is a constraint too

Ask for the exact shape you'll use, in the words you'd use to describe it to a person:

```
Format:
- Subject line (max 8 words)
- "Situation" — 2 sentences
- "Action needed" — bullet list, each starting with a verb
- "Deadline" — one bold line
```

A format spec like this does three jobs at once: it prevents the shape from drifting
between requests, it makes outputs comparable week to week, and it lets you paste the
result straight into its destination. If the format matters *and* is fiddly, combine this
with Lesson 3: spec plus one worked example is the strongest lock available.

**Go deeper — when a machine reads the output** *(optional, collapsed)*
> If the output feeds a spreadsheet, script, or another tool — not a human — ask for a
> machine-readable format: CSV rows, or JSON with named fields ("return JSON with keys
> task, owner, due"). Two cautions from the field. First, treat model-produced data like
> any untrusted input: check it parses before it flows onward. Second, if your team uses
> the API rather than a chat window, most providers now offer **structured-output
> modes** that constrain the response to a declared schema — stronger than asking
> nicely. [1][2] That's builder territory, but knowing it
> exists tells you the ceiling: format-by-prompt is good; format-by-contract is better.

*(xp: 10 · factsVersion: 2026-07)*

**Sources:**
- [1] Anthropic — Structured outputs: https://platform.claude.com/docs/en/build-with-claude/structured-outputs
- [2] Google — Gemini structured output (responses adhering to a provided JSON Schema): https://ai.google.dev/gemini-api/docs/structured-output

### 201-4-4 — `quiz`: Constraints that finish the job

**You need a maintenance-window notice you can post without editing. Which constraint set
gets you there?**
- Choices: `["Make it good and professional and not too long", "Audience: all staff. Format: one-line heading, 2 sentences on impact, 1 line on what to do. Under 80 words, calm and factual.", "Under 80 words. Also comprehensive. Formal but friendly and casual. Cover all systems and keep it brief but detailed.", "No constraints — the model knows what a notice looks like"]`
- **answerIndex: 1**
- **Explanation:** The second set is specific, positive, and consistent — audience, shape,
  length, tone, each stated once. The third is the trap: it *looks* thorough but the
  constraints fight each other (comprehensive vs 80 words, formal vs casual), so the model
  will silently satisfy some and drop the rest. Vague ("good") and absent constraints both
  return the generic default.

*(xp: 20)*

### 201-4-5 — `prompt-drill`: The post-it-as-is announcement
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

### 201-4-6 — `lesson`: Over-constraining: when rules fight

More constraints aren't automatically better. Past a point, they start colliding —
"comprehensive but under 50 words," "formal but chatty" — and the model resolves the
collision *silently*: it satisfies the constraints it can and drops the rest, without
telling you which lost.

The discipline:
- **Separate musts from preferences.** Two or three musts, stated hard; preferences
  listed as "where possible."
- **Read your constraint list as a checklist.** Could one output satisfy all of them at
  once? If not, you've delegated a decision you should have made.
- **Cut constraints that restate each other.** "Concise," "brief," and "under 100 words"
  are one constraint wearing three hats — keep the measurable one.

**Go deeper — tell it which rule wins** *(optional, collapsed)*
> Sometimes tension between constraints is genuine — completeness vs brevity is the
> classic. Instead of hoping, name the priority: "If completeness and the word limit
> conflict, respect the word limit and end with one line listing what was omitted."
> That single sentence does three things: it resolves the conflict *your* way instead of
> the model's way; it makes the trade-off visible in the output (the omissions line
> tells you what got cut); and it turns a silent failure into an inspectable decision.
> The general move — "when X and Y conflict, prefer X and say so" — works for any pair
> of rules, and it's a habit that transfers directly to writing good instructions for
> people, too.

*(xp: 10)*

### 201-4-7 — `prompt-drill`: Constraint triage
- `scenario`: "A colleague's prompt keeps failing. It reads: *'Write a comprehensive but
  brief summary of the attached audit, formal but conversational, covering every finding
  in detail, under 50 words, thorough, punchy, suitable for the board and also for new
  hires, with all technical specifics but no jargon.'* The outputs are a mess — different
  failures every time."
- `instructions`: "Rewrite the prompt with a triaged constraint set: pick a primary
  audience, keep at most five constraints that can all be satisfied at once, mark any
  genuine trade-off with an explicit priority rule, and drop or demote the rest. Use a
  placeholder for the audit."
- `rubric`:
  - `{"dimension": "Constraints", "weight": 35, "strong": "Final set is mutually satisfiable, ≤5 items, with duplicates merged (e.g. brief/punchy/under-50 → one length rule) and conflicts resolved or explicitly prioritized."}`
  - `{"dimension": "Specificity", "weight": 25, "strong": "One audience chosen (or a two-output split proposed); vague words replaced with measurable targets."}`
  - `{"dimension": "Clarity", "weight": 25, "strong": "The rewritten prompt reads as an unambiguous, followable instruction — a stranger could execute it."}`
  - `{"dimension": "Format", "weight": 15, "strong": "Specifies the output shape so 'summary' isn't left to chance."}`
- `exampleStrongPrompt`: "Summarize the audit below for the board. Format: 3 bullets —
  biggest risk, overall trend, recommended action. Under 80 words, plain language, no
  technical jargon. If detail and the word limit conflict, respect the limit and end with
  one line: 'Omitted: [topics]'. (A separate new-hire version can follow — don't blend
  the two audiences.) Audit: \"\"\"[paste audit here]\"\"\""

*(xp: 40)*

---

# Lesson 5 — Iteration: steering to a good result (7 screens)

### 201-5-1 — `lesson`: Plan for round two

In 101 you learned the instinct: the first output is a draft, so steer. This lesson turns
the instinct into a method.

Budget two to three rounds for anything that matters. Round one: send your best prompt,
built from Lessons 1–4. Round two: fix the *largest* gap — not every gap. Round three:
polish. If round three still misses, stop patching: the prompt has a structural problem
(usually missing context), and a rebuilt prompt beats a fifth patch.

Know the difference between the two moves available to you:
- **Follow-up** — keeps everything in the conversation and adjusts. Right when content is
  close.
- **Fresh start with a better prompt** — right when the model has anchored on a wrong
  interpretation and each fix drags the old misreading along.

*(xp: 10)*

### 201-5-2 — `lesson`: Change one thing at a time

When an output is close but not right, resist the urge to rewrite the whole prompt. Change
one variable — the length, the tone, the format, one added constraint — and see what that
does. If you change five things at once and the result improves, you don't know which change
helped, so you can't repeat it.

Single-variable iteration turns prompting from guesswork into a skill you actually build. Over
a few rounds you learn how *this* model responds to *your* kinds of tasks: which constraints
it honors, which it ignores, how it reacts to a role or an example.

That accumulated feel — not any one clever prompt — is what makes an experienced AI user fast.

*(xp: 10)*

### 201-5-3 — `lesson`: Diagnose before you steer

"It's not right" isn't a diagnosis. Name *how* it missed, and the fix usually names
itself — each gap maps to a lesson you've already done:

| The gap | The fix |
|---|---|
| Wrong or missing content | Add **context** — the model didn't know (L2) |
| Right content, wrong shape | Tighten **format** — spec or example (L3/L4) |
| Right content, wrong voice or level | Adjust **role** or tone constraints (L1/L4) |
| Did a different task than you meant | Rewrite the **task sentence** itself |

Thirty seconds of naming the gap beats five rounds of "try again but better." And it
keeps your follow-up surgical: one gap, one change, per Lesson 5's method.

**Go deeper — asking the model to critique itself** *(optional, collapsed)*
> A useful iteration move: before fixing, ask "list the three weakest parts of this
> draft against the original instructions." One caution, carried over from 101: models
> have a documented tendency toward agreeable answers that match the user's apparent
> hopes — sycophancy — so *how* you ask matters. [1] "Is this good?" invites a yes.
> Structured critique requests dodge the trap: name a fixed number of weaknesses,
> critique against explicit criteria ("check it against each constraint in my prompt"),
> or ask for a comparison ("which of these two versions follows the format spec more
> closely, and where does each deviate?"). You're not asking for its opinion of the
> work — you're asking it to run a checklist. Checklists don't flatter.

*(xp: 10)*

**Sources:**
- [1] Sharma et al. (Anthropic) — Towards Understanding Sycophancy in Language Models (ICLR 2024; audited in module-101): https://arxiv.org/abs/2310.13548

### 201-5-4 — `prompt-drill`: Write the surgical follow-up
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

### 201-5-5 — `quiz`: The right next move

**The output has exactly the right content, but the tone is stiff and it's twice the
length you need. What's the best next move?**
- Choices: `["Rewrite the whole prompt from scratch and resend", "Reply naming both gaps with concrete targets: 'same facts, plain direct tone, under 90 words'", "Hit regenerate and hope", "Switch to a different model"]`
- **answerIndex: 1**
- **Explanation:** The content is right, so keep it and fix the two named gaps with
  measurable targets — a surgical follow-up. Regenerate is the trap: it re-rolls the same
  instruction, so you get a *different* draft with the same stiff-and-long tendencies, not
  a corrected one. Restarting or switching models throws away content that was already
  correct.

*(xp: 20)*

### 201-5-6 — `lesson`: Save what works

A prompt that took three rounds to get right is an asset. Don't let it evaporate in a
chat history.

- **Templatize it.** Replace the specifics with placeholders — `[AUDIENCE]`, `[SOURCE]`,
  `[DATE]` — and keep the role, format spec, and constraints that earned their place.
- **Name it by the job.** "Weekly client status — 3-section format," not "prompt v7".
- **Share it.** A team prompt library turns one person's three rounds of iteration into
  everyone's first-try result. Your labeled-context habit from Lesson 2 pays off here:
  well-structured prompts read like forms, so teammates can fill them in safely.

This is also how you get honest about what matters: the parts of a prompt worth saving
are exactly the parts this module taught — role, context, examples, constraints.

**Go deeper — templates go stale** *(optional, collapsed)*
> Two maintenance notes for a prompt library. First, from 101: the landscape shifts —
> models are updated and swapped underneath the tools you use, and a template tuned to
> one model's habits may behave differently on its successor. Retest your key templates
> when your organization changes tools or a major update lands; keep the template if it
> still passes, adjust the failing constraint if it doesn't. Second, templates rot for
> human reasons too: audiences change, formats accrete sections nobody reads. A light
> touch works — date each template, and when one produces output you edit heavily
> *again*, that's the signal to re-run this lesson's loop on the template itself.

*(xp: 10)*

### 201-5-7 — `prompt-drill`: Capstone — the full-stack prompt
- `scenario`: "Every Friday you send a project status update to a client contact who is
  senior, busy, and reads on a phone. You've been writing it manually from your team's
  rough internal notes. Build the reusable prompt that does it — this is the prompt you'd
  save in the team library and use every week."
- `instructions`: "Write one complete prompt using everything from this module: a role, the
  context a stranger would need (audience, purpose), at least one worked example of the
  output format, and a triaged constraint set. Use placeholders for the weekly notes and
  any names."
- `rubric`:
  - `{"dimension": "Role", "weight": 15, "strong": "Assigns a fitting role (e.g. 'a project manager writing a client-facing status update — candid but professional')."}`
  - `{"dimension": "Context", "weight": 25, "strong": "States who the reader is (senior, busy, phone), the goal of the update, and labels the source notes clearly."}`
  - `{"dimension": "Examples", "weight": 20, "strong": "Includes at least one worked example of the output format (a realistic mini-update), consistent with the spec."}`
  - `{"dimension": "Constraints", "weight": 20, "strong": "Mutually satisfiable set: length, tone, format shape, and a priority rule for the completeness-vs-brevity trade-off."}`
  - `{"dimension": "Specificity", "weight": 20, "strong": "Reusable as a template: placeholders marked, nothing left for the weekly user to guess."}`
- `exampleStrongPrompt`: "You are a project manager writing a weekly client-facing status
  update — candid but professional. Reader: [CLIENT CONTACT], senior and busy, reads on a
  phone; goal: they know status, next steps, and anything needing their action in under a
  minute. Format — follow this example exactly:\n\n**[PROJECT] — week of [DATE]**\nOn
  track: foundations complete, sign-off received.\nWatch: steel delivery slipped 3 days —
  absorbing within float.\nNeeds you: approve revised drawing D-104 by Wed.\n\nUnder 100
  words, plain language, no internal jargon or team names. If completeness and length
  conflict, keep the length and end with 'More detail available on: [topics]'. Notes:
  \"\"\"[paste this week's rough notes]\"\"\""

*(xp: 40)*

---

## Coverage check (for authors)
- Role: L1 — 4 lessons, 1 quiz, 1 drill, 2 Go deepers.
- Context: L2 — 4 lessons, 1 visualizer, 1 quiz, 1 drill, 3 Go deepers.
- Examples: L3 — 4 lessons, 1 quiz, 1 drill (single-example nuance preserved), 2 Go deepers.
- Constraints/format: L4 — 4 lessons, 1 quiz, 2 drills, 2 Go deepers.
- Iteration: L5 — 4 lessons, 1 quiz, 2 drills, 2 Go deepers.
- Totals: **33 screens** (20 lesson / 5 quiz / 7 drill / 1 visualizer), **11 Go deepers**,
  screen XP **605** (830 with fixed completion bonuses).
- Deliberately deferred to 301/401: chain-of-thought and extended-thinking techniques,
  prompt-injection defenses, agentic/tool-use prompting, RAG design, model-comparison
  bake-off methodology, structured-output engineering beyond the 4-3 Go deeper mention.
