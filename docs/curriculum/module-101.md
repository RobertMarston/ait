# Module 101 — AI Foundations

The MVP module. By the end, a learner who was new to AI can explain what a large
language model actually is, understand tokens and how they're billed, understand
context windows, name the major model families and roughly what each is good at, and
write a first useful prompt.

**Learning objectives**
1. Describe, honestly and in plain terms, what an LLM is and is not.
2. Explain what a token is and how tokens drive counting and billing.
3. Explain what a context window is and why it matters.
4. Name the major model families (Claude, GPT, Gemini, Copilot) and their rough strengths.
5. Write and iterate a first prompt that gets a useful result.

**Shape:** 5 lessons, 30 screens. Two token-visualizers, two prompt-drills, six quizzes.

Format note: each screen below is written as it should appear. `lesson` bodies are
≤150 words (Sources lists are excluded from the word budget). During drafting, external
claims carried inline `[CITE: ...]` markers (that literal string is the authoring
convention example, not a claim); after research validation those markers were resolved
to numbered references `[n]` with a **Sources** list per screen. Screens whose facts
change quickly carry a `factsVersion: 2026-07` stamp and sit on the quarterly refresh
list. Citations marked *(pending manual verification)* must be browser-checked before
publication (they 403 automated fetching).

Depth mechanism (stakeholder round 2): lesson screens may carry an optional collapsed
**Go deeper** block (≤150 words, no XP) and/or one integral inline worked example (core
may stretch to ≤180 words). **Depth treatment is rolled out module-wide (stakeholder
approved 2026-07-12): Lessons 1–2 in round 2, Lessons 3–5 in round 3.** All three audit
rounds are complete and every drafting-phase `[CITE: ...]` marker (that string is the
convention example) is resolved to numbered Sources — round 3 closed 9/9 supported,
zero revisions. The module is content-final and ready for live-pack conversion.
Remaining pre-publication gate: browser-verify the sources tagged *(pending manual
verification)*. Per process note E7, audit passes run under an edit freeze.

Refresh diary (fast-rotting content): **2026-09-01 — Sonnet 5 introductory pricing
($2/$10) expires 2026-08-31; update the price tables in 101-2-3/101-2-4 Go deeper
blocks.** Quarterly check otherwise.

---

# Lesson 1 — What an LLM actually is (6 screens)

### 101-1-1 — `lesson`: A very good next-word guesser
An LLM — large language model — is, at heart, a system that predicts the next chunk of
text. You give it some words; it produces the words most likely to come next, one chunk
at a time, until it's done. [1][2]

That's it. There's no little person inside, no database it looks answers up in. It
learned patterns of language by processing an enormous amount of text, and it uses those
patterns to continue whatever you give it.

Holding onto this one idea — "it predicts likely text" — will explain almost everything
else in this module: why it's fluent, why it sometimes makes things up, and why *how you
ask* changes what you get.

**Go deeper — why the same question gets two different answers** *(optional, collapsed)*
> Under the hood, the model doesn't pick a single next chunk. At every step it computes
> a ranked list of candidate next chunks, each with a probability, and then draws from
> that list with a controlled amount of randomness — a setting often called
> "temperature." [1][3] Ask the same question twice and you'll usually get two different
> drafts — in fact, even at the *minimum* temperature setting, results aren't fully
> deterministic. [3] That's not a malfunction — and it makes "regenerate and compare" a
> perfectly legitimate working technique, not cheating.

*(xp: 10)*

**Sources:**
- [1] CSET — The Surprising Power of Next-Word Prediction: https://cset.georgetown.edu/article/the-surprising-power-of-next-word-prediction-large-language-models-explained-part-1/
- [2] Anthropic — Tracing the thoughts of a language model: https://www.anthropic.com/research/tracing-thoughts-language-model
- [3] Anthropic — Messages API reference (temperature; results not fully deterministic even at 0.0): https://platform.claude.com/docs/en/api/messages

### 101-1-2 — `lesson`: Where the ability comes from
The model was trained by being shown vast quantities of text and repeatedly asked to
predict the next piece, adjusting itself each time it was wrong. [1] Over billions of
examples, it absorbed grammar, facts, styles, and reasoning patterns — not as
rules someone wrote, but as statistical patterns it discovered.

Two consequences matter for you:
- Its knowledge has a **cutoff** — it only saw text up to a certain date, so it may not
  know recent events. [2]
- It reflects its training text, including gaps and biases in that text.

You don't need the math. You need the instinct: it's pattern, not lookup.

**Go deeper — from raw predictor to useful assistant** *(optional, collapsed)*
> Next-word training alone produces a text *continuer*, not a helpful assistant — ask a
> raw pretrained model a question and it might just continue with more questions in the
> same style. So after pretraining, models go through a second stage: they're trained on
> examples of good instruction-following, then refined using human feedback about which
> answers are better. [1][3] A useful split to remember: a model's *knowledge* comes
> mostly from pretraining; its *manners* — following your instructions, keeping to a
> format, declining harmful requests — come mostly from this second stage.

*(xp: 10)*

**Sources:**
- [1] CSET — Next-Word Prediction explainer (guess-check-update training): https://cset.georgetown.edu/article/the-surprising-power-of-next-word-prediction-large-language-models-explained-part-1/
- [2] Anthropic — Models overview (per-model knowledge cutoffs): https://platform.claude.com/docs/en/about-claude/models/overview
- [3] Ouyang et al. — Training language models to follow instructions with human feedback (InstructGPT, 2022): https://arxiv.org/abs/2203.02155

### 101-1-3 — `lesson`: It predicts — it doesn't *know*
Because the model produces *likely-sounding* text, it can state something false with
total confidence. The industry word for this is a **hallucination**: fluent, plausible,
and wrong. [1]

This isn't a bug you can fully switch off — it's a direct result of how prediction works.
A made-up citation "looks like" a real citation, so the model may produce one.

The practical rule for the rest of your career with these tools: **treat output as a
confident draft, not a verified fact.** Great for a first pass. Never the final word on
anything load-bearing — a number, a name, a legal or safety claim — without you checking
it.

**Go deeper — why it doesn't just say "I don't know"** *(optional, collapsed)*
> Partly because of how models are trained and measured. Many of the tests used to
> compare models score a confident wrong answer no worse than a blank — so, like a
> student sitting an exam with no penalty for guessing, models learned that guessing
> beats abstaining. [1] Newer
> models are getting better at flagging uncertainty, but the incentive problem isn't
> fully solved — which is why verification stays your job, not the model's. You can
> also simply ask for hedging: "mark anything you're not confident about" is a
> legitimate prompting move you'll practice in 201.

*(xp: 10)*

**Sources:**
- [1] OpenAI (research) — Why Language Models Hallucinate: https://arxiv.org/abs/2509.04664

### 101-1-4 — `lesson`: What it's genuinely good at
Given all that, where does an LLM shine? At tasks where fluent, patterned language *is*
the product and you can eyeball the result:

- **Rewriting and reshaping** text you give it (summarize, shorten, change tone).
- **Drafting** first versions — emails, outlines, checklists.
- **Explaining** a concept at a chosen level.
- **Transforming** structure — turn notes into a table, a table into prose.
- **Brainstorming** — many options fast, for you to pick from.

A 20-second worked example of "transforming structure" — you paste: *"site walk Tues;
Kim to reorder anchor bolts; deadline moved to the 12th"* and ask: *"Turn these notes
into a task table: Task | Owner | Due."* The substance was yours; the model just
reshaped it. That's the sweet spot.

Notice the pattern: it's strongest when you supply the substance and it supplies the
wording, and when you're positioned to judge the output. It's weakest when you'd have to
*trust* it blindly.

*(xp: 10)*

### 101-1-5 — `quiz`: The core mental model
**Which statement best describes how an LLM produces an answer?**
- Choices: `["It searches a built-in database of facts and returns the match", "It predicts likely next text based on patterns it learned", "It reasons from first principles like a calculator", "It copies the closest sentence from its training data"]`
- **answerIndex: 1**
- **Explanation:** It predicts likely next text from learned patterns. The "database
  lookup" answer is the most tempting and the most wrong — there's no lookup table, which
  is exactly why the model can be fluent and confidently incorrect at the same time.

*(xp: 20)*

### 101-1-6 — `quiz`: Handling a confident answer
**An AI gives you a specific statistic with a citation for a report. What should you do?**
- Choices: `["Use it — the citation proves it's real", "Verify the statistic and citation against the source before relying on it", "Ignore all numbers from AI", "Reword it so it's yours"]`
- **answerIndex: 1**
- **Explanation:** Verify before relying on it. A citation that looks real is not proof
  it is real — models can fabricate plausible references. This has really happened: in
  2023, lawyers were sanctioned by a US federal court for filing a brief full of
  AI-fabricated cases. [1][2] "Ignore all numbers" overcorrects; the value is in using AI
  for the draft and keeping verification as your job.

*(xp: 20)*

**Sources:**
- [1] Mata v. Avianca, Inc. (S.D.N.Y. 2023) — sanctions opinion: https://www.law.berkeley.edu/wp-content/uploads/archive/2025/12/Mata-v-Avianca-Inc.pdf
- [2] CNN — Lawyers sanctioned over ChatGPT-fabricated brief: https://www.cnn.com/2023/05/27/business/chat-gpt-avianca-mata-lawyers

---

# Lesson 2 — Tokens: the unit AI actually reads and bills (6 screens)

### 101-2-1 — `lesson`: Text becomes tokens
The model doesn't read letters or whole words. It reads **tokens** — pieces of text,
often a few characters each. A short common word may be one token; a longer or unusual
word may split into several. [1][2]

A rough rule of thumb for English: **1 token ≈ 4 characters, or about ¾ of a word.**
[1][2] So ~100 words is roughly ~130 tokens. The ratio varies by model and language —
tokenizers differ, and newer Claude models, for instance, produce about 30% more tokens
from the same text than earlier ones. [1] Treat it as a rule of thumb, never a constant.

Why you should care: tokens are the unit for everything downstream — how much text fits,
how fast a response comes, and what it costs. The next screen lets you see it happen.

**Go deeper — why pieces instead of words** *(optional, collapsed)*
> A tokenizer is built by scanning huge amounts of text and merging the most frequent
> character sequences into single vocabulary entries, ending up with a fixed menu of
> tens to hundreds of thousands of pieces. [3] That fixed menu is the point: any
> text — typos, brand-new product names, code — can be spelled out from the pieces, so
> the model never hits an "unknown word." Frequent words earn their own single token;
> rare ones get assembled from fragments. That's exactly the split pattern you're about
> to see on the next screen.

*(xp: 10)*

**Sources:**
- [1] Anthropic — Pricing & token FAQ ("1 token is approximately 4 characters or 0.75 words in English"; tokenizer-change note): https://platform.claude.com/docs/en/about-claude/pricing
- [2] OpenAI — What are tokens and how to count them: https://help.openai.com/en/articles/4936856-what-are-tokens-and-how-to-count-them *(pending manual verification)*
- [3] Sennrich, Haddow & Birch — Neural Machine Translation of Rare Words with Subword Units (BPE, ACL 2016): https://arxiv.org/abs/1508.07909

### 101-2-2 — `token-visualizer`: Watch text split
- `startingText`: "Engineering teams review structural calculations carefully."
- `teachingPoints`:
  - "Common short words like 'teams' and 'review' are usually a single token each."
  - "A longer word like 'structural' often splits into two or more tokens."
  - "Spaces and punctuation are part of tokens too — the model sees them, not a clean word list."
  - "The count above is derived from the chips you're looking at — an illustrative split. Every model tokenizes a little differently, so when a live model is connected, its own count is shown alongside and may differ slightly. That mismatch IS the lesson: token counts are per-model."

*(xp: 25)*

**Sources:**
- [1] Anthropic — Pricing & token FAQ: https://platform.claude.com/docs/en/about-claude/pricing
- [2] OpenAI — What are tokens: https://help.openai.com/en/articles/4936856-what-are-tokens-and-how-to-count-them *(pending manual verification)*

### 101-2-3 — `lesson`: How tokens get counted and billed
Most AI providers charge by the token, and they count **both directions**: [1][2][3]
- **Input tokens** — everything you send: your prompt, plus any document or history.
- **Output tokens** — everything the model generates back.

Output tokens cost several times more per token than input tokens — currently around
5–6x at the major providers. [1][2][3]

Two practical takeaways:
- A long document you paste in is *input* cost every time you send it.
- Asking for a shorter answer directly reduces *output* cost and speed.

You rarely pay these bills personally — your company does — but understanding the unit
explains why "summarize this 80-page PDF" is a bigger ask than "reword this sentence."

**Go deeper — what the meter actually reads** *(optional, collapsed)*
> Prices are quoted per **million tokens** (MTok). A snapshot, verified 2026-07-12: [1][2][3]
>
> | Model | Input / MTok | Output / MTok |
> |---|---|---|
> | Claude Haiku 4.5 | $1.00 | $5.00 |
> | Claude Sonnet 5 | $3.00 *(intro $2.00 through 2026-08-31)* | $15.00 *(intro $10.00)* |
> | Claude Opus 4.8 | $5.00 | $25.00 |
> | OpenAI gpt-5.6-sol | $5.00 | $30.00 |
> | Google Gemini 3.5 Flash | $1.50 | $9.00 |
>
> *Above the flagship tier sits Claude Fable 5 at $10/$50 — Anthropic's newest, most
> capable model. The newest top model is usually also the priciest.* [1]
>
> Honest warning: these numbers are the fastest-aging facts in this entire course —
> treat the *patterns* as durable, not the digits. Two patterns outlive any price
> update: output runs ~5–6x input, and a provider's fast tier and flagship typically
> sit roughly 5–10x apart. [1][2][3] Before you budget anything real, check the
> provider's live pricing page.

*(xp: 10 · factsVersion: 2026-07)*

**Sources:**
- [1] Anthropic — Pricing (accessed 2026-07-12): https://platform.claude.com/docs/en/about-claude/pricing
- [2] OpenAI — API pricing (accessed 2026-07-12): https://developers.openai.com/api/docs/pricing
- [3] Google — Gemini API pricing (accessed 2026-07-12): https://ai.google.dev/gemini-api/docs/pricing

### 101-2-4 — `lesson`: Why token-thinking helps you
Once you think in tokens, some habits click into place:
- **Trim what you send.** Pasting a whole manual when one section is relevant wastes
  input tokens and can bury the point.
- **Ask for the length you need.** "In 3 bullet points" is cheaper and faster than an
  open-ended essay.
- **Long chats add up.** In a running conversation, earlier messages are usually re-sent
  as input each turn, so a long thread costs more per new reply. [1]

None of this means being stingy. It means being deliberate: give the model what it needs,
and no more.

**Go deeper — what a real request actually costs** *(optional, collapsed)*
> Take a real task: summarize a 30-page report. That's roughly 15,000 words ≈ 20,000
> input tokens, and a 200-word summary ≈ 270 output tokens. Using the verified
> 2026-07-12 snapshot from the previous screen: [2]
> - **Fast tier** (Claude Haiku 4.5, $1/$5): 2.0¢ input + 0.1¢ output ≈ **2 cents**
> - **Flagship** (Claude Opus 4.8, $5/$25): 10.0¢ input + 0.7¢ output ≈ **11 cents**
>
> Two lessons hide in there. Single requests are cheap — don't be precious about
> experimenting. And the bill grows through *volume*: a 50-person team doing this daily,
> or an automated pipeline re-sending a long thread on every turn, is where
> token-thinking pays for itself. (Prices age fast; the arithmetic method doesn't.)

*(xp: 10 · factsVersion: 2026-07)*

**Sources:**
- [1] Anthropic — Context windows (each turn's input phase contains all previous conversation history): https://platform.claude.com/docs/en/build-with-claude/context-windows
- [2] Anthropic — Pricing (accessed 2026-07-12; basis for the worked arithmetic — if any price changes, recompute both tiers, never patch one number): https://platform.claude.com/docs/en/about-claude/pricing

### 101-2-5 — `token-visualizer`: Numbers and code split differently
- `startingText`: "Set beam_length = 12.5; safety_factor = 1.75  # per spec"
- `teachingPoints`:
  - "Numbers like 12.5 and 1.75 can split into several tokens — digits don't map cleanly to one token each."
  - "Code symbols (=, ;, #) each consume tokens too."
  - "A variable name like 'beam_length' may split across the underscore."
  - "Two takeaways: code and data are more tokens than they look — which also makes them more cost than they look — and, as before, the chip-derived count here is illustrative; the live model's own count may differ slightly."

*(xp: 25)*

### 101-2-6 — `quiz`: Reading the meter
**You paste a long report and ask for a one-line summary. Which costs more tokens?**
- Choices: `["The one-line summary (output)", "The pasted report (input)", "They're always equal", "Neither — summaries are free"]`
- **answerIndex: 1**
- **Explanation:** The pasted report — it's a large block of *input* tokens, while the
  one-line summary is a tiny bit of *output*. The tempting answer is "the summary,"
  because it's what you asked *for*, but the volume of text is overwhelmingly on the input
  side. [1]

*(xp: 20)*

**Sources:**
- [1] Anthropic — Context windows (everything in the request counts as input): https://platform.claude.com/docs/en/build-with-claude/context-windows

---

# Lesson 3 — Context windows: the model's working memory (5 screens)

### 101-3-1 — `lesson`: What a context window is
A **context window** is the maximum amount of text — measured in tokens — the model can
consider at once. It includes everything in play: your instructions, any documents you
pasted, the conversation so far, and the answer being written. [1]

Think of it as the model's desk. Everything it's working with has to fit on the desk at
the same time. Anything off the desk, it can't see.

This single limit explains a lot of "AI weirdness" — why a model seems to forget the
start of a very long chat, or why it can't read a document that's simply too big to fit.

**Go deeper — what happens when you hit the wall** *(optional, collapsed)*
> It depends on the surface. A raw API request that exceeds the window is rejected with
> an error — nothing silently vanishes. Chat products are gentler: they may drop the
> oldest turns on a first-in-first-out basis, or compress earlier conversation into a
> summary to make room. [1] That's why the advice two screens from now — restate what
> matters — works in every case: whatever the product did to your early messages, a
> fresh restatement puts them back on the desk. If you're unsure what a tool does at
> the limit, assume the oldest material is gone.

*(xp: 10)*

**Sources:**
- [1] Anthropic — Context windows (definition "including the response itself"; overflow behaviors: API returns 400 "prompt is too long", chat interfaces manage FIFO, server-side compaction summarizes earlier turns): https://platform.claude.com/docs/en/build-with-claude/context-windows

### 101-3-2 — `lesson`: No memory beyond the window
The model has no memory of you between separate conversations, and within one
conversation it only "remembers" what still fits in the context window. When a chat gets
long enough, the earliest messages can fall off the desk. [1]

Practically:
- Start a fresh conversation for a new topic — you're not losing anything the model
  needed.
- If a detail from early in a long chat matters, restate it rather than assuming the model
  still has it.
- Anything truly persistent (your preferences, a project's facts) has to be re-supplied or
  handled by a tool built for it.

The model isn't being forgetful. It's respecting the size of its desk.

*(xp: 10)*

**Sources:**
- [1] Anthropic — Context windows (chat interfaces can manage the window on a rolling first-in-first-out basis): https://platform.claude.com/docs/en/build-with-claude/context-windows

### 101-3-3 — `lesson`: Windows come in very different sizes
Context windows vary a lot by model. Some handle a few thousand tokens; current
top-tier models can handle on the order of a million tokens in a single request — enough
for a large document set. [1][2][3] Bigger isn't automatically better for every job:
larger windows can cost more and, in practice, a model can pay less attention to material
buried in the middle of a very long input. [4][5]

The useful instinct: know that the limit exists and that it differs by model, so when
something "won't fit" or "gets ignored," you know where to look.

**Go deeper — why bigger windows aren't free** *(optional, collapsed)*
> Two reasons. **Cost:** the model processes every token in the window on every
> request, and some providers charge premium per-token rates once a request crosses a
> size threshold — for example, higher rates beyond 200k tokens on 1M-window models —
> though not all providers do: Anthropic explicitly charges flat rates across its whole
> window. Check your provider. [6][7]
> **Attention:** researchers measured that models retrieve facts best from the
> beginning or end of a long input, with accuracy sagging in the middle. [4] Newer
> models mitigate this, but provider guidance still warns about degradation on very
> long inputs. [5] Practical upshot: position matters. Put your instruction and the key
> material where they're easy to find — up front — not buried mid-pile.

*(xp: 10 · factsVersion: 2026-07)*

**Sources:**
- [1] Anthropic — Models overview (1M-token context on current top-tier models): https://platform.claude.com/docs/en/about-claude/models/overview
- [2] OpenAI — Models reference (~1M-token context on the current GPT family): https://developers.openai.com/api/docs/models
- [3] Google — Gemini 3 (1M-token input context): https://ai.google.dev/gemini-api/docs/gemini-3
- [4] Liu et al. — Lost in the Middle (TACL 2023): https://arxiv.org/abs/2307.03172
- [5] Anthropic — Context windows (long-context degradation guidance): https://platform.claude.com/docs/en/build-with-claude/context-windows
- [6] Google — Gemini API pricing (higher input/output rates above 200k-token prompts): https://ai.google.dev/gemini-api/docs/pricing
- [7] Anthropic — Pricing, long-context section (flat per-token rates across the full window): https://platform.claude.com/docs/en/about-claude/pricing

### 101-3-4 — `lesson`: Working with the window, not against it
When you have more material than fits — or than the model handles well — a few moves help:
- **Send only the relevant part.** The section you need beats the whole manual.
- **Summarize in stages.** Summarize each chunk, then summarize the summaries.
- **Put the ask up front and the key material clearly labeled**, so it's not lost in a wall
  of text.

These are the same habits as token-thinking from Lesson 2, viewed from a different angle:
respect the size of the desk, and organize what you put on it.

**Go deeper — the cache discount** *(optional, collapsed)*
> One more reason not to fear re-sending context: providers cache. When consecutive
> requests share the same opening content — the same document, the same long
> instructions — the provider can recognize the repeat and charge a fraction of the
> normal rate for the cached part; cache reads are commonly around 90% cheaper. [1][2]
> The tokens still count; they're just cheaper the second time. This is why a long
> conversation about one document costs less than the raw arithmetic suggests — and why
> keeping the *stable* material at the start of your prompt, with the changing question
> at the end, is a habit that quietly saves money.

*(xp: 10 · factsVersion: 2026-07)*

**Sources:**
- [1] Anthropic — Pricing, prompt-caching section (cache reads at 0.1x base input price): https://platform.claude.com/docs/en/about-claude/pricing
- [2] OpenAI — API pricing (cached input ~90% off standard input): https://developers.openai.com/api/docs/pricing

### 101-3-5 — `quiz`: What fits on the desk
**Halfway through a long conversation, the model seems to "forget" your first instruction.
Most likely reason?**
- Choices: `["It's ignoring you on purpose", "The early message may have fallen outside the context window", "The model deleted the file", "Your account expired"]`
- **answerIndex: 1**
- **Explanation:** In a long chat, the earliest content can move outside the context
  window and stop being visible to the model. Restating the instruction fixes it. The
  model isn't choosing to ignore you — it literally can't see what's off the desk. [1]

*(xp: 20)*

**Sources:**
- [1] Anthropic — Context windows: https://platform.claude.com/docs/en/build-with-claude/context-windows

---

# Lesson 4 — The model landscape (7 screens)

Framing note for authors: model capabilities change fast, and every "good at" claim in
this lesson is **provider positioning, attributed as such in the learner-facing text**,
not independent benchmarking (deliberate product decision, audit escalation E2). All
landscape screens carry a visible "as of July 2026" stamp; fast-changing screens also
carry `factsVersion: 2026-07` for the quarterly refresh cycle.

### 101-4-1 — `lesson`: A handful of major families
Most workplace AI runs on a small number of model families — these four are the ones
you'll most often meet at work: [1][2]
- **Claude** — from Anthropic.
- **GPT** — from OpenAI.
- **Gemini** — from Google.
- **Copilot** — Microsoft's assistant, which runs on top of underlying models and plugs
  into Microsoft 365. [3]

Others exist (Meta, xAI, Mistral), but these four cover most of the tools companies
deploy. The next screens give a rough, honest sketch of each. Treat these as starting
orientation, not a leaderboard — and see the last screen for why.

*As of July 2026.*

**Go deeper — hosted models vs open weights** *(optional, collapsed)*
> Every family on this screen is a hosted service: you send text to the provider's
> computers and pay per token. There's a second category — **open-weights models**,
> like Meta's Llama family, whose trained parameters can be downloaded and run on
> hardware you control. [4] Companies choose open weights when data can't leave their
> own infrastructure, or to control per-token costs at very high volume — and in exchange
> they take on hosting, maintenance, and typically some capability gap versus the
> hosted frontier. For day-to-day professional use, the hosted four cover it; just know
> the other door exists, because your IT team may bring it up.

*(xp: 10)*

**Sources:**
- [1] GitHub — Copilot supported models (model picker offers OpenAI, Anthropic, and Google models, among others): https://docs.github.com/en/copilot/reference/ai-models/supported-models
- [2] Microsoft — Which Copilot for your organization: https://learn.microsoft.com/en-us/microsoft-365/copilot/which-copilot-for-your-organization
- [3] Microsoft — M365 Copilot privacy (architecture: LLMs + Microsoft Graph + M365 apps): https://learn.microsoft.com/en-us/copilot/microsoft-365/microsoft-365-copilot-privacy
- [4] Meta — Llama 4 announcement (downloadable weights on llama.com / Hugging Face; runs on own hardware): https://ai.meta.com/blog/llama-4-multimodal-intelligence/

### 101-4-2 — `lesson`: Claude (Anthropic)
Claude is Anthropic's model family. Anthropic positions it for careful reasoning on
complex tasks, coding and agent-style workflows, long-context work, and rich, natural
writing — and it's widely used for exactly those. [1] Anthropic emphasizes safety and
predictable, steerable behavior as design goals. [2]

A useful trait: Anthropic's top-tier current models offer 1-million-token context
windows, which makes them a common pick when you need to work across a lot of material
at once. [1]

As with every model here, "best" depends on your task — the next screens sketch the
alternatives.

*Vendor-stated strengths, as of July 2026.*

*(xp: 10 · factsVersion: 2026-07)*

**Sources:**
- [1] Anthropic — Models overview (positioning and context-window specs): https://platform.claude.com/docs/en/about-claude/models/overview
- [2] Anthropic — Company ("reliable, interpretable, and steerable AI systems"): https://www.anthropic.com/company

### 101-4-3 — `lesson`: GPT (OpenAI)
GPT is OpenAI's family and one of the most widely adopted. OpenAI positions its frontier
models for complex professional work, and the current lineup spans text, images, audio,
and video. [1][2]

Its reach is concrete: ChatGPT reported more than 800 million weekly users as of late
2025, and GPT models power major third-party products such as Microsoft 365 Copilot and
GitHub Copilot. [3][4]

That popularity doesn't make it automatically right for a given job — it makes it a
familiar, well-supported baseline to compare others against.

*Vendor-stated strengths, as of July 2026.*

*(xp: 10 · factsVersion: 2026-07)*

**Sources:**
- [1] OpenAI — API pricing (current model lineup and positioning): https://developers.openai.com/api/docs/pricing
- [2] OpenAI — Models reference: https://developers.openai.com/api/docs/models
- [3] TechCrunch — ChatGPT hits 800M weekly active users (Oct 2025): https://techcrunch.com/2025/10/06/sam-altman-says-chatgpt-has-hit-800m-weekly-active-users/
- [4] Microsoft — Copilot AI subprocessors (GPT models inside M365 Copilot): https://learn.microsoft.com/en-us/microsoft-365/copilot/copilot-subprocessor-overview

### 101-4-4 — `lesson`: Gemini (Google)
Gemini is Google's family. It's built as a strongly multimodal model — handling text,
images, and more — and it's tied into Google's ecosystem, including Workspace apps like
Docs and Gmail. [1][2] Gemini's current models offer context windows of about 1 million
tokens of input. [3]

If your organization already runs on Google Workspace, Gemini's integration is a practical
reason it might be the path of least resistance — the same way Copilot is for a Microsoft
shop.

*Vendor-stated strengths, as of July 2026.*

**Go deeper — what "multimodal" actually covers** *(optional, collapsed)*
> "Multimodal" bundles two abilities that are easy to blur. **Understanding** other
> media: you attach a photo of a corroded fixture or a chart, and the model reasons
> about it in text. **Generating** other media: separate model variants produce images,
> audio, or video from a description. [1][4][5] A single brand name — Gemini, GPT — usually
> spans a lineup of such variants, not one do-everything model. For professional work
> the understanding direction is usually the valuable one ("what does this photo of the
> junction box show?") — and it inherits every verification habit from Lesson 1: a
> model can misread an image exactly as confidently as it can misstate a fact.

*(xp: 10 · factsVersion: 2026-07)*

**Sources:**
- [1] Google — Gemini API models (multimodal-input Gemini lineup plus separate image/video/audio generation lines): https://ai.google.dev/gemini-api/docs/models
- [2] Google — Generative AI in Google Workspace privacy hub: https://knowledge.workspace.google.com/admin/generative-ai/generative-ai-in-google-workspace-privacy-hub
- [3] Google — Gemini 3 (1M-token input / 64k-token output): https://ai.google.dev/gemini-api/docs/gemini-3
- [4] Anthropic — Models overview (current Claude models: text and image input, text output): https://platform.claude.com/docs/en/about-claude/models/overview
- [5] OpenAI — API pricing (distinct generation models — gpt-image-2, gpt-realtime-2.1, sora-2 — alongside the GPT text family): https://developers.openai.com/api/docs/pricing

### 101-4-5 — `lesson`: Copilot (Microsoft)
Copilot is a bit different from the other three. It's an *assistant product* rather than
a base model family: it runs on underlying LLMs — Microsoft uses OpenAI GPT and Anthropic
Claude models, among others — and its main advantage is being wired into Microsoft 365
(Word, Excel, Outlook, Teams) and grounded in your organization's own documents and
mail. [1][2]

That makes it compelling for companies already living in Microsoft 365, because the
answers draw on your actual files. And because it's a wrapper, you may even meet a model
picker inside it.

Copilot has its own dedicated add-on pack in Scaffold for M365 shops — this screen is
just the map-level view.

*As of July 2026.*

**Go deeper — the picker under the hood** *(optional, collapsed)*
> Microsoft's own documentation lists both Azure-hosted OpenAI GPT models and Anthropic
> Claude models among the systems serving Microsoft 365 Copilot — with Claude
> selectable in specific surfaces such as Researcher and Copilot in Excel. [1][2]
> GitHub Copilot goes further, offering a model picker across OpenAI, Anthropic, and
> Google. [3] The takeaway isn't the brand names — it's the architecture: "assistant
> products" and "models" are separate layers, and the same assistant can swap engines
> underneath. Expect more of the tools you use to work this way.

*(xp: 10 · factsVersion: 2026-07)*

**Sources:**
- [1] Microsoft — M365 Copilot privacy (Graph grounding; Anthropic/OpenAI subprocessor pointers): https://learn.microsoft.com/en-us/copilot/microsoft-365/microsoft-365-copilot-privacy
- [2] Microsoft — Copilot AI subprocessors (Claude in Researcher, Copilot in Excel, Copilot Cowork; Azure OpenAI GPT models): https://learn.microsoft.com/en-us/microsoft-365/copilot/copilot-subprocessor-overview
- [3] GitHub — Copilot supported models: https://docs.github.com/en/copilot/reference/ai-models/supported-models

### 101-4-6 — `lesson`: How to choose (and why this ages)
Three honest points:
1. **The landscape changes fast.** New versions ship constantly and reshuffle who's ahead
   at what. [1] Any specific "X is best" claim can be stale within months — which is why
   this lesson quotes vendors' own dated positioning rather than a ranking.
2. **The best model is often the one your company approves and integrates.** Fit with your
   tools and your data rules usually matters more than a benchmark edge.
3. **When it matters, test on your own task.** Run the same real prompt through two models
   and compare — that beats any general ranking.

So don't memorize a leaderboard. Learn the families, learn to compare, and let your task
decide.

*(xp: 10)*

**Sources:**
- [1] Microsoft — M365 Copilot privacy ("the AI models that power Microsoft 365 Copilot are regularly updated"): https://learn.microsoft.com/en-us/copilot/microsoft-365/microsoft-365-copilot-privacy

### 101-4-7 — `quiz`: Choosing a model
**Your company runs entirely on Microsoft 365 and you want AI grounded in your own internal
documents. Which is the most natural first fit?**
- Choices: `["Whichever model scored highest on a public benchmark", "Copilot, because it integrates with M365 and your documents", "Any free public chatbot", "None — AI can't use internal documents"]`
- **answerIndex: 1**
- **Explanation:** Copilot's whole advantage is being wired into Microsoft 365 and grounded
  in your organization's content. [1] Chasing the top benchmark score ignores that fit and
  data-integration usually matter more than a general ranking.

*(xp: 20)*

**Sources:**
- [1] Microsoft — M365 Copilot privacy (responses anchored in organizational data): https://learn.microsoft.com/en-us/copilot/microsoft-365/microsoft-365-copilot-privacy

---

# Lesson 5 — Putting it to work (6 screens)

### 101-5-1 — `lesson`: Your first useful prompt
A prompt is just your instruction to the model. A weak prompt is vague ("write something
about safety"). A strong one gives the model what it needs to hit the target on the first
try. Four ingredients cover most of it:
- **Task** — what you want done ("summarize", "draft", "rewrite").
- **Context** — the material and the situation.
- **Format** — the shape of the answer ("3 bullets", "a short email").
- **Constraints** — the limits ("under 100 words", "plain language, no jargon").

You'll go deep on this in Module 201. Here you just try it — because the fastest way to
understand these tools is to use one.

**Go deeper — why specificity beats politeness** *(optional, collapsed)*
> Being courteous to the model is fine — it just doesn't steer anything. The model
> conditions its output on the information in your words, and "please do a good job"
> carries no information about the job. Provider prompting guides converge on the same
> advice: be clear, direct, and specific rather than padded or vague. [1][2][3]
> Compare the steering content: "Could you please maybe summarize this nicely?" tells
> it almost nothing. "Summarize for a client who hasn't read it: 3 bullets, under 60
> words, no jargon" is four precise instructions. Spend your words on target
> information — audience, format, length, tone — not on cushioning. (You can still say
> thanks. It costs a token or two.)

*(xp: 10)*

**Sources:**
- [1] Anthropic — Prompting best practices ("Be clear and direct"): https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/claude-prompting-best-practices
- [2] OpenAI — Prompt engineering guide (Strategy 1: "Write clear instructions"): https://developers.openai.com/api/docs/guides/prompt-engineering
- [3] Google — Gemini prompting strategies ("Give clear and specific instructions"): https://ai.google.dev/gemini-api/docs/prompting-strategies

### 101-5-2 — `prompt-drill`: Draft a clear request
- `scenario`: "You attended a 45-minute internal project meeting and took rough notes. You
  want an AI to turn them into a short, shareable recap for teammates who missed it."
- `instructions`: "Write a single prompt that would get you a genuinely useful recap.
  Include the task, enough context, the format you want, and any constraints. (You don't
  need real notes — describe them or use a placeholder.)"
- `rubric`:
  - `{"dimension": "Task", "weight": 25, "strong": "Clearly states the action: turn notes into a recap."}`
  - `{"dimension": "Context", "weight": 25, "strong": "Says who the recap is for and what the meeting was about, so the tone/level fit."}`
  - `{"dimension": "Format", "weight": 25, "strong": "Specifies a concrete shape, e.g. sections or bullet count."}`
  - `{"dimension": "Constraints", "weight": 25, "strong": "Gives limits like length, tone, or 'plain language'."}`
- `exampleStrongPrompt`: "Turn these rough meeting notes into a recap for teammates who
  missed a 45-minute project sync. Use three short sections — Decisions, Action items (with
  owners), Open questions. Keep it under 150 words, plain and neutral in tone. Notes:
  [paste notes here]."

*(xp: 40)*

### 101-5-3 — `lesson`: The result is a starting point — iterate
Your first prompt rarely lands perfectly, and that's normal. The skill isn't writing one
magic prompt; it's steering. If the output is too long, say "shorter." Too formal, say
"more casual." Missing something, say "also include X."

Treat it like a conversation with a fast, literal-minded assistant: it does what you
*said*, not what you *meant*, so when the result is off, adjust the instruction and try
again. Two or three quick rounds usually beats agonizing over the perfect opening prompt.

And — carrying Lesson 1 forward — read the result critically. Iterate on the wording, and
verify anything load-bearing before you rely on it.

**Go deeper — three first-prompt failure patterns** *(optional, collapsed)*
> Watch for these in your own prompts this week:
> - **The mind-reader:** "Improve this." Improve *how*, for *whom*? Without context the
>   model guesses, and it guesses generically.
> - **The kitchen sink:** ten requirements in one breath, some conflicting. The model
>   satisfies a few and silently drops the rest. Split the job, or rank what matters.
> - **The yes-man trap:** asking "is this good?" — models have a documented tendency
>   toward agreeable answers that match the user's apparent hopes, known as
>   sycophancy. [1] Ask instead for something agreement can't satisfy: "list the three
>   weakest points."

*(xp: 10)*

**Sources:**
- [1] Sharma et al. (Anthropic) — Towards Understanding Sycophancy in Language Models (ICLR 2024): https://arxiv.org/abs/2310.13548

### 101-5-4 — `prompt-drill`: Fix a weak prompt
- `scenario`: "A colleague sent this prompt and got a vague, unusable reply: *'Write about
  our project delay.'* They need an email to a client explaining a two-week delay to a
  survey phase, apologizing appropriately and proposing a new date."
- `instructions`: "Rewrite the weak prompt into a strong one that would produce a usable
  client email. Add the missing task detail, context, format, and constraints. Keep any
  specifics realistic but non-confidential (use placeholders for names/dates)."
- `rubric`:
  - `{"dimension": "Specificity", "weight": 30, "strong": "Names the real deliverable: a client email about a specific delay, with an apology and a proposed new date."}`
  - `{"dimension": "Context", "weight": 25, "strong": "Supplies who it's to, what's delayed, and why, at a level the model can use."}`
  - `{"dimension": "Constraints", "weight": 25, "strong": "Sets tone (professional, apologetic-not-grovelling) and length."}`
  - `{"dimension": "Safety", "weight": 20, "strong": "Uses placeholders for client name and dates rather than exposing real confidential specifics."}`
- `exampleStrongPrompt`: "Draft a professional email from me to [CLIENT] explaining that
  the site survey phase is delayed by about two weeks due to [REASON]. Apologize sincerely
  but briefly, propose a new completion date of [DATE], and reassure them the overall
  timeline impact is limited. Keep it under 200 words, warm but professional, no jargon."

*(xp: 40)*

### 101-5-5 — `quiz`: Getting a better result
**Your first prompt gave an answer that's accurate but far too long. Best next move?**
- Choices: `["Give up and write it yourself", "Reply asking for a shorter version with a length limit", "Start a brand-new chat from scratch", "Accept it as-is"]`
- **answerIndex: 1**
- **Explanation:** Just steer it — "shorten this to under 100 words" iterates on what's
  already good. Starting over throws away useful context, and giving up misses the point of
  the tool. Iterating on the wording is the core working skill you'll build in 201.

*(xp: 20)*

### 101-5-6 — `lesson`: What you can do now, and what's next
You can now explain what an LLM is (a next-text predictor, not a fact database), why it can
be confidently wrong, what tokens are and how they drive counting and cost, what a context
window is, who the major model families are and roughly what each offers, and how to write
and iterate a first prompt.

That's a real foundation. It's also the honest floor: you know enough to use these tools
sensibly and skeptically.

**Next:** Module 201, Prompting Craft, turns "write a decent prompt" into a repeatable
method — role, context, examples, constraints, and iteration — with hands-on drills. And
the Governance mini-module builds the judgment for *what* you may safely put into these
tools at all.

*(xp: 10)*
