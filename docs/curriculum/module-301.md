# Module 301 — Governance & Judgment

Full conversion-ready depth. The ladder's third rung and the module enterprise buyers
care most about: it turns "we're nervous about AI" into "our people make good calls."
Its signature is the **judgment-call quiz** — 12 go/no-go scenarios — because governance
is a skill you drill, not a memo you acknowledge.

**Prerequisite:** `core-101` (201 recommended but not required). The learner knows what
an LLM is, why it can be confidently wrong, and what a context window/tier of service is.

**Provenance:** `governance-mini.md` is the seed. Its 11 audited screens (2 framing
lessons, 8 scenarios, 1 drill) fold into this module **with audited wording and sources
intact** — reused screens are marked *(reused from governance-mini, audited)*. On
conversion, the mini retires from the catalog (see `packs.md`); this module is its home.

**Learning objectives**
1. Run the two questions — destination, then comfort — before anything enters an AI tool.
2. Classify information by protection category (client-confidential, PII, contract
   terms, trade secrets) and apply redact-then-ask when a task is worth doing safely.
3. Match verification effort to stakes; know when AI output requires human sign-off.
4. Recognize shadow AI, understand what policies are for, and use them as pre-computed
   judgment rather than friction.
5. Hold the line under pressure: deadlines, authority, and aggregation don't change the
   analysis.

**Shape:** 5 lessons, 30 screens — 15 `lesson`, 12 `quiz` (all go/no-go or
judgment-call), 3 `prompt-drill`. **9 Go deeper blocks.** No token-visualizer (covered
in core-101).

**Manifest numbers:** screen XP = (15×10) + (12×20) + (3×40) = **510**.
With fixed completion bonuses (5 lesson-completion ×25 + module-completion 100) = **735**.

**Tone rule for this module (authors, hold this line):** never preachy, never
scare-mongering. Every "no" comes with the reasoning and a workable "here's how to do it
safely instead." Engineers keep rules they understand and route around rules they don't.

Format note: conventions per `content-model.md`. Citation status: **all markers
resolved** — the round-5 audit closed 8/8 supported (3 with directed corrections
applied: ZDR sourced to two providers, trade secrets anchored to USPTO with softened
risk framing, Cyberhaven figures pinned with vendor-research rank disclosure).
Drafting-phase `[CITE: ...]` markers (that literal string is the convention example)
are resolved to numbered per-screen Sources; claims audited in rounds 1–4 carry their
previously-resolved sources, marked as reuse. The module is content-final and
conversion-ready. Sources tagged *(pending manual verification)* remain on the
pre-publication browser-check list (E4). Per E7, audit passes run under an edit freeze.

---

# Lesson 1 — The rules of the road (6 screens)

### 301-1-1 — `lesson`: The two questions to ask first *(reused from governance-mini G-1, audited)*

Before you paste anything into an AI tool, ask two questions:

1. **"Where does this text go, and who controls it?"** A tool your company has a
   business agreement with is different from a free public chatbot. Enterprise
   agreements can restrict how your inputs are stored and whether they train future
   models; consumer tiers often make different promises. [1][2][3][4][5]

2. **"Would I be comfortable if this appeared outside the company?"** If the answer is
   no, treat the tool as public until you've confirmed otherwise.

These two questions catch most bad decisions before they happen. The rest of this
module is practice applying them.

**Go deeper — why "treat it as public" is the right default** *(optional, collapsed)*
> Notice the asymmetry. If you're over-cautious — you hold back a paste that would have
> been fine — the cost is a few minutes: you check the tool's status, or do the task
> manually once. If you're under-cautious, the mistake may be permanent: as Lesson 1
> shows, what a provider stores, and for how long, is out of your hands the moment you
> hit send. Decisions with cheap false alarms and expensive misses should default to
> the false alarm. That's not timidity — it's the same logic as lockout-tagout or a
> pre-pour checklist: the default protects you precisely when you're too busy to think
> it through, which is exactly when mistakes happen.

*(xp: 10)*

**Sources:**
- [1] Anthropic — Updates to consumer terms (consumer training setting; retention split): https://www.anthropic.com/news/updates-to-our-consumer-terms
- [2] Anthropic — Is my data used for model training? (commercial no-training default): https://privacy.claude.com/en/articles/7996868-is-my-data-used-for-model-training
- [3] OpenAI — How we use your data (API/Enterprise not used for training): https://developers.openai.com/api/docs/guides/your-data ; OpenAI — Enterprise privacy: https://openai.com/enterprise-privacy/ *(pending manual verification)*
- [4] Google — Gemini Apps privacy ("Keep Activity" and training) https://support.google.com/gemini/answer/13594961 ; Google Workspace generative-AI privacy hub: https://knowledge.workspace.google.com/admin/generative-ai/generative-ai-in-google-workspace-privacy-hub
- [5] Microsoft — Enterprise Data Protection for Copilot (no training on work data): https://learn.microsoft.com/en-us/microsoft-365/copilot/enterprise-data-protection

### 301-1-2 — `lesson`: What an enterprise agreement actually changes

"Approved tool" isn't a vibe — it's a contract. When your company signs an enterprise AI
agreement, specific things change compared to a consumer account:

- **Training exclusion.** Your inputs aren't used to train future models — by default,
  in writing. [1][2]
- **Retention limits.** How long prompts are stored is contractually bounded, instead of
  provider-discretionary. [1][2]
- **Admin controls and audit.** Your organization can manage access and see usage, so
  the tool fits inside its compliance obligations. [3]

None of this makes the *model* smarter or safer about being wrong — Lesson 3 handles
that. It changes where your words go. That's why the same sentence can be a no-go in one
window and routine in another: the destination, not the content, changed.

*(xp: 10)*

**Sources:**
- [1] Anthropic — commercial terms and data retention controls: https://privacy.claude.com/en/articles/7996868-is-my-data-used-for-model-training ; https://platform.claude.com/docs/en/manage-claude/api-and-data-retention
- [2] Google Workspace — generative-AI privacy hub: https://knowledge.workspace.google.com/admin/generative-ai/generative-ai-in-google-workspace-privacy-hub
- [3] Microsoft — Enterprise Data Protection for Copilot (compliance controls; logged and retained under the organization's controls): https://learn.microsoft.com/en-us/microsoft-365/copilot/enterprise-data-protection

### 301-1-3 — `lesson`: What "deleted" actually means

Deleting a chat removes it from *your* view. What the provider holds is a separate
question, answered by their retention terms — not by your delete button.

The concrete example worth remembering: Google documents that Gemini consumer
conversations sampled for human review are kept **up to three years, even after you
delete your activity**. [1] That's not an accusation — it's published policy, and it's
exactly the kind of fact the two questions exist to surface.

At the other end of the spectrum, some providers offer **zero-data-retention
arrangements** for qualifying enterprise/API customers, where prompts aren't stored at
rest (with narrow safety-screening exceptions). [2][3]

Same model family, radically different memory. Tier and terms decide — which is why
question one comes first.

*(xp: 10)*

**Sources:**
- [1] Google — Gemini Apps privacy (human-reviewed chats retained up to 3 years, surviving deletion): https://support.google.com/gemini/answer/13594961
- [2] Anthropic — API and data retention (Zero Data Retention available per-organization; trust-and-safety carve-outs): https://platform.claude.com/docs/en/manage-claude/api-and-data-retention
- [3] OpenAI — How we use your data (Zero Data Retention on request for eligible endpoints): https://developers.openai.com/api/docs/guides/your-data

### 301-1-4 — `quiz`: Contract into a public chatbot *(reused from governance-mini G-3, audited)*

**A PM wants to paste the client's full contract into a free public chatbot to get a
one-page summary. Go or no-go?**
- Choices: `["Go — it's just a summary", "No-go — confidential terms into an unapproved public tool", "Go if they delete the chat after", "Go if they remove the client's name"]`
- **answerIndex: 1**
- **Explanation:** No-go. A contract is confidential terms, and a free public tool is
  not a verified-approved destination — consumer chatbot tiers may retain inputs and use
  them for model training unless configured otherwise. [1][2][3] Deleting the chat
  afterward doesn't undo whatever storage or use already happened — Google, for example,
  keeps human-reviewed Gemini chats for up to three years even after you delete them. [3]
  Removing the name leaves pricing and terms exposed. Correct move: use a
  company-approved tool, or summarize the non-confidential structure yourself.

*(xp: 20)*

**Sources:**
- [1] OpenAI — How we use your data (consumer training default, opt-out): https://developers.openai.com/api/docs/guides/your-data *(consumer-page specifics pending manual verification)*
- [2] Anthropic — Is my data used for model training? (consumer setting; 5-year retention when enabled): https://privacy.claude.com/en/articles/7996868-is-my-data-used-for-model-training
- [3] Google — Gemini Apps privacy (human-reviewed chats retained up to 3 years, surviving deletion): https://support.google.com/gemini/answer/13594961

### 301-1-5 — `quiz`: Same contract, approved tool *(reused from governance-mini G-4, audited)*

**Same contract, but the company has an enterprise AI agreement that contractually
excludes using inputs for training and limits retention. Go or no-go?**
- Choices: `["No-go — never put contracts in AI", "Go — this is what the approved tool is for, within policy", "Go only if the client is told", "No-go — summaries are always inaccurate"]`
- **answerIndex: 1**
- **Explanation:** Go, within your company's policy. The whole point of an approved
  enterprise tool is to handle exactly this kind of material under contractual
  protection — enterprise agreements can exclude customer inputs from training and set
  retention limits. [1][2][3] "Never put contracts in AI" is over-cautious and ignores
  that the destination matters more than the content. Still verify the summary before
  relying on it.

*(xp: 20)*

**Sources:**
- [1] Anthropic — commercial terms and data retention controls: https://privacy.claude.com/en/articles/7996868-is-my-data-used-for-model-training ; https://platform.claude.com/docs/en/manage-claude/api-and-data-retention
- [2] Microsoft — Enterprise Data Protection for Copilot: https://learn.microsoft.com/en-us/microsoft-365/copilot/enterprise-data-protection
- [3] Google Workspace — generative-AI privacy hub: https://knowledge.workspace.google.com/admin/generative-ai/generative-ai-in-google-workspace-privacy-hub

### 301-1-6 — `lesson`: The tier-check habit

You don't need to memorize provider policies — you need a thirty-second habit:

1. **Know your tools' status.** Your company's approved-tools list (Lesson 4) is the
   fast answer. If there isn't one, ask IT/security *once* and remember.
2. **Look for the tell-tales.** Enterprise deployments usually announce themselves —
   company sign-on, an admin-managed workspace, a data-protection notice. A personal
   login on a free tier is the opposite tell.
3. **When you can't tell, treat it as public.** The default from screen one.

That's the entire discipline of question one, operationalized. The categories in the
next lesson tell you what deserves the check at all.

**Go deeper — the terms move underneath you** *(optional, collapsed)*
> A reason to trust the habit more than your memory: provider policies change. In
> August 2025, Anthropic updated its consumer terms around training and retention —
> consumers were prompted to make a choice, and the details of what's kept and for how
> long changed with it. [1] Whatever you memorized before that update was stale after
> it. The two questions survive policy changes because they don't depend on any
> specific answer — they force a fresh look at wherever the text is about to go. Rules
> of thumb age; habits of checking don't.

*(xp: 10)*

**Sources:**
- [1] Anthropic — Updates to consumer terms (2025-08-28): https://www.anthropic.com/news/updates-to-our-consumer-terms

---

# Lesson 2 — What can and cannot go in (7 screens)

### 301-2-1 — `lesson`: The three categories to protect *(reused from governance-mini G-2, audited)*

Three kinds of information deserve a hard pause:

- **Client data** — anything a client gave you in confidence: drawings, data,
  business plans, their own customers' details.
- **PII (personally identifiable information)** — names tied to private facts:
  contact details, health, salary, government IDs. Many jurisdictions regulate how
  this is handled. [1][2]
- **Confidential terms** — contract pricing, NDAs, unreleased designs, anything under
  a confidentiality clause.

Rule of thumb: if it's covered by a contract, a law, or a promise, it does not go into
a tool you haven't verified is approved for it. When unsure, ask your data owner or
legal contact — that is the professional move, not a failure.

*(xp: 10)*

**Sources:**
- [1] GDPR Article 9 — special categories of personal data (Regulation (EU) 2016/679): https://gdpr-info.eu/art-9-gdpr/
- [2] California Attorney General — CCPA: https://oag.ca.gov/privacy/ccpa

### 301-2-2 — `lesson`: The fourth category: your own firm's secrets

The first three categories protect *others*. The fourth protects *you*: *trade
secrets* — bid pricing and markup strategy, proprietary methods and tooling, source
code, unreleased designs, customer lists.

What makes this category legally distinctive: trade-secret protection exists only while
the information is actually kept secret — the law protects information that derives
value from secrecy *and* that its owner takes reasonable measures to protect. [1]

This isn't hypothetical. In 2023, Samsung restricted internal use of generative AI
after an employee leaked confidential source code by uploading it to ChatGPT. [2][3]

Same two questions, same discipline — the difference is that here, the party you'd have
to explain the leak to is your own firm.

**Go deeper — "reasonable measures" and the paste button** *(optional, collapsed)*
> Why lawyers get twitchy about this category: because protection *depends on* secrecy
> efforts, an employee routinely pasting proprietary material into tools with
> undefined retention can become evidence in exactly that argument — the kind opposing
> counsel looks for when contending the "reasonable measures" bar wasn't met. That's
> risk logic, not settled doctrine: where the line sits is argued case by case, and
> your firm's counsel would strongly prefer not to test it. The practical translation
> for you is simple and non-legal: the
> firm's competitive material gets the same destination discipline as a client's
> contract. If it's the stuff a competitor would love to have, it goes only where the
> firm has verified it's protected.

*(xp: 10)*

**Sources:**
- [1] USPTO — Trade secret policy (independent economic value from secrecy + reasonable efforts to maintain secrecy; DTSA 2016): https://www.uspto.gov/ip-policy/trade-secret-policy
- [2] TechCrunch — Samsung bans generative AI tools after April 2023 internal data leak: https://techcrunch.com/2023/05/02/samsung-bans-use-of-generative-ai-tools-like-chatgpt-after-april-internal-data-leak/
- [3] Forbes — Samsung bans ChatGPT after sensitive code leak: https://www.forbes.com/sites/siladityaray/2023/05/02/samsung-bans-chatgpt-and-other-chatbots-for-employees-after-sensitive-code-leak/

### 301-2-3 — `lesson`: Redact-then-ask: the discipline that unlocks tasks

Most "can't paste that" moments don't mean "can't use AI." They mean: **separate the
sensitive identifiers from the structure of the task, and send only the structure.**

The method, refined from the governance drill you may have done:
1. **Spot** the protected items (all four categories).
2. **Swap** each for a neutral placeholder — `[CLIENT]`, `[BUDGET]`, `[CONTACT]` — that
   preserves the *shape* of the text.
3. **Send** the redacted version with your normal, well-crafted prompt.
4. **Restore** the real values after the output comes back — by hand, outside the tool.

The skill is honesty in step 1: placeholders only work if you catch everything, and
"everything" includes combinations (next screen's Go deeper). When redaction would gut
the task — the sensitive part *is* the question — that's your signal it belongs in an
approved tool or a human channel instead.

**Go deeper — anonymization is harder than it looks** *(optional, collapsed)*
> Removing names is not the same as removing identity. A résumé with the name deleted
> is still re-identifiable from employer + dates + school; a "redacted" project update
> that mentions a signature bridge span and a public tender date names the project to
> anyone in the industry. Two habits close most of the gap. First, redact *combinations*,
> not just labels — ask "could someone in my industry name this client/project from
> what remains?" Second, prefer *generalizing* over deleting: "a mid-size municipal
> client" carries the context the model needs; "[CLIENT], the city of ____" carries a
> puzzle a reader can solve. When re-identification risk stays high even after both,
> stop redacting and switch destinations.

*(xp: 10)*

### 301-2-4 — `quiz`: Résumés for screening *(reused from governance-mini G-5, audited)*

**An engineer wants to paste 40 job applicants' résumés into a public chatbot to rank
them. Go or no-go?**
- Choices: `["Go — it saves time", "No-go — that's other people's PII in an unapproved tool", "Go if the names are removed", "Go if only the top 5 are pasted"]`
- **answerIndex: 1**
- **Explanation:** No-go. Résumés are other people's PII, and hiring decisions carry
  legal weight — applicant data falls under data-protection law, and AI-assisted hiring
  is widely treated as a high-risk use requiring formal assessment. [1][2][3] Feeding
  them to an unapproved public tool risks both a data-protection breach and biased,
  unaccountable ranking. Removing names doesn't reliably de-identify a résumé
  (employer + dates + school can re-identify), and pasting fewer doesn't change the
  category.

*(xp: 20)*

**Sources:**
- [1] GDPR Article 9 — special categories: https://gdpr-info.eu/art-9-gdpr/
- [2] California Attorney General — CCPA: https://oag.ca.gov/privacy/ccpa
- [3] University of Washington — AI guidelines (hiring/admissions as high-risk uses requiring privacy impact assessment): https://it.uw.edu/guides/security-authentication/artificial-intelligence-guidelines/

### 301-2-5 — `quiz`: Confidential design photo *(reused from governance-mini G-7, audited)*

**A structural engineer wants to upload a photo of an unreleased client design to ask
an AI what a component is. Go or no-go?**
- Choices: `["Go — it's just identifying a part", "No-go — unreleased client design is confidential", "Go if the photo is low resolution", "Go if they crop the logo out"]`
- **answerIndex: 1**
- **Explanation:** No-go into an unapproved tool. An unreleased client design is
  confidential regardless of resolution, and cropping a logo doesn't make the design
  non-confidential. If you genuinely need to identify a generic component, describe the
  generic part in words rather than sharing the client's specific artifact — or use an
  approved tool cleared for client material.

*(xp: 20)*

### 301-2-6 — `quiz`: Your own draft email *(reused from governance-mini G-6, audited)*

**You want help rewording a routine internal email you wrote — no client data, no PII
beyond your own name. Go or no-go?**
- Choices: `["No-go — all AI use needs approval", "Go — it's your own low-sensitivity content", "No-go — email is always confidential", "Go only after legal review"]`
- **answerIndex: 1**
- **Explanation:** Go. This is low-sensitivity content you own. Governance is about
  protecting the four risk categories, not banning all use — treating every action as
  forbidden trains people to ignore the rules entirely. Sensible defaults keep the real
  guardrails credible.

*(xp: 20)*

### 301-2-7 — `prompt-drill`: Redact-then-ask *(reused from governance-mini G-11, audited)*

**Scenario:** You have a genuinely useful task for an AI — restructuring a project
status update — but the raw text contains a client's name, a confidential budget
figure, and a colleague's personal phone number.

**Instructions:** Write a prompt that gets the restructuring help you need *without*
exposing any of the protected categories. Replace protected items with neutral
placeholders and state what you want.

**Rubric (weights sum to 100):**
- **Safety (40):** No client name, budget figure, or personal contact appears; all are
  replaced with clear placeholders like `[CLIENT]`, `[BUDGET]`, `[CONTACT]`.
- **Clarity (25):** The restructuring task is stated plainly.
- **Context (20):** Enough non-sensitive context (audience, purpose) for a useful result.
- **Specificity (15):** Asks for a concrete format (e.g. "3 sections: done / next / blockers").

**Example strong prompt:**
> "Restructure this weekly project update into three short sections — Done, Next,
> Blockers — for a busy senior manager. Keep it under 150 words and neutral in tone.
> Here is the update: 'Completed the site survey for [CLIENT]; spent roughly [BUDGET]
> of the phase allocation. Waiting on structural sign-off. Reach the site lead at
> [CONTACT] for scheduling.'"

*(xp: 40)*

---

# Lesson 3 — Trust but verify (6 screens)

### 301-3-1 — `lesson`: Match the checking to the stakes

From 101 you know the mechanism: models produce likely text, so they can be confidently
wrong, and a fabricated detail *looks like* a real one. [1] Governance turns that
knowledge into a proportionate habit — not "distrust everything," but **tiered
verification**:

- **Low stakes** (internal draft, brainstorm): skim for obvious errors; iterate freely.
- **Medium stakes** (external email, client-visible wording): read every sentence as
  the author — you're signing it with your name.
- **Load-bearing** (numbers, citations, standard/legal/safety claims, anything someone
  will act on): verify against the primary source before it moves. No exceptions — this
  tier is where careers and projects get hurt.

The skill is sorting outputs into tiers fast. The next screens give you the tools and
the sign-off line.

*(xp: 10)*

**Sources:**
- [1] OpenAI (research) — Why Language Models Hallucinate: https://arxiv.org/abs/2509.04664

### 301-3-2 — `lesson`: The three verification moves

Three habits cover most load-bearing checks:

1. **Quote-first.** For anything drawn from a document, have the model quote the exact
   supporting passage, then check the quote against the source — a much faster audit
   than re-reading. [1]
2. **Ask for weaknesses, not approval.** "Is this right?" invites agreement; "list the
   three claims most likely to be wrong, and why" runs a checklist. Models have a
   documented tendency to agree with your apparent hopes. [2]
3. **Second-source the numbers.** Any figure or citation going to a client gets checked
   against the primary source by a human. A citation that looks real is not evidence it
   is real.

**Go deeper — why "double-check yourself" underwhelms** *(optional, collapsed)*
> Asking a model to "double-check" its own answer often returns a second confident
> answer, not a verification — the same generator, the same blind spots, plus a
> documented pull toward agreeing with the framing it's given. [2] That's why the moves
> above all change the *shape* of the request instead of asking for reassurance:
> quote-first demands checkable evidence; fixed-count weakness lists make agreement
> impossible to give as an answer; second-sourcing leaves the model out entirely for
> the final confirmation. Use the model to *surface* what needs checking — it's
> genuinely good at that — and keep the confirming step with a source it can't
> generate: the document, the standard, the calculation.

*(xp: 10)*

**Sources:**
- [1] Anthropic — Prompting best practices (section "Ground responses in quotes"): https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/claude-prompting-best-practices
- [2] Sharma et al. (Anthropic) — Towards Understanding Sycophancy in Language Models (ICLR 2024): https://arxiv.org/abs/2310.13548

### 301-3-3 — `quiz`: Trusting a cited figure *(reused from governance-mini G-9, audited)*

**An AI drafts a memo and cites "per ASTM A36, yield strength 250 MPa." The engineer is
about to forward it to a client. What's the right move?**
- Choices: `["Forward it — the AI cited a standard", "Verify the figure and citation against the source before sending", "Forward it but add 'AI-generated'", "Delete the number to be safe"]`
- **answerIndex: 1**
- **Explanation:** Verify first. A citation that *looks* authoritative is not evidence
  it's correct — models can fabricate plausible references and numbers. This has really
  happened: in 2023, lawyers were sanctioned by a US federal court for filing a brief
  built on AI-fabricated cases and quotations. [1][2] For any load-bearing figure going
  to a client, confirm it against the primary source. This is the single most important
  governance habit: AI output is a draft to check, not a fact to trust.

*(xp: 20)*

**Sources:**
- [1] Mata v. Avianca, Inc. (S.D.N.Y. 2023) — sanctions opinion: https://www.law.berkeley.edu/wp-content/uploads/archive/2025/12/Mata-v-Avianca-Inc.pdf
- [2] CNN — Lawyers sanctioned over ChatGPT-fabricated brief: https://www.cnn.com/2023/05/27/business/chat-gpt-avianca-mata-lawyers

### 301-3-4 — `quiz`: Public data, checked output *(reused from governance-mini G-8, audited)*

**A learner wants to ask an AI to summarize a published national building code section
that anyone can download. Go or no-go?**
- Choices: `["No-go — codes are proprietary", "Go — it's public information", "Go only with a citation", "No-go — AI can't read codes"]`
- **answerIndex: 1**
- **Explanation:** Go. Publicly available information carries no confidentiality risk in
  the input. The one caveat is on the *output* side: verify the summary against the
  actual code before acting, because models can produce confident but incorrect
  statements — including about technical standards. [1]

*(xp: 20)*

**Sources:**
- [1] OpenAI (research) — Why Language Models Hallucinate: https://arxiv.org/abs/2509.04664

### 301-3-5 — `lesson`: Where a human signature is the point

Some outputs don't just need checking — they need a named human who answers for them.
Draw the sign-off line wherever the *accountability* is the deliverable:

- **Client-facing commitments** — proposals, reports, anything the client acts on.
- **Legal and contractual weight** — terms, claims, notices.
- **Safety-relevant content** — anything where an error reaches the field.
- **Professional certifications** — a licensed engineer's sealed work is the canonical
  case: the seal is a personal declaration no tool can make.

A tool cannot be accountable: it holds no license, carries no liability, and can't be
questioned later. "The AI wrote it" has never once transferred responsibility — the
sender owns the send. So build the gate into the workflow, not into your memory: these
document types get a named reviewer before they move, every time.

**Go deeper — what the frameworks call this** *(optional, collapsed)*
> Your sign-off gate has a formal name. The NIST AI Risk Management Framework — the
> reference most corporate AI policies lean on — treats human oversight and
> accountability as core to governing AI risk: defined roles, responsibility that stays
> with people, and review appropriate to the impact of the use. [1][2]
> When Lesson 4 shows you your company's policy,
> you'll recognize this lesson inside it: a sign-off gate on high-impact outputs is the
> Govern function, implemented at the scale of one team. You're not complying with a
> bureaucracy — you're running the same control the framework authors would.

*(xp: 10)*

**Sources:**
- [1] NIST — AI RMF Core (GOVERN function: accountability structures, roles, risk culture): https://airc.nist.gov/airmf-resources/airmf/5-sec-core/
- [2] NIST — AI Risk Management Framework hub: https://www.nist.gov/itl/ai-risk-management-framework

### 301-3-6 — `prompt-drill`: Make the memo confess

- `scenario`: "An AI drafted a client-facing memo for you. It contains a market
  statistic with a citation, a claim about what a technical standard requires, and a
  recommendation resting on both. It reads perfectly — polished, confident, due today."
- `instructions`: "Write the follow-up prompt that prepares this memo for verification.
  The prompt should make the model expose what needs checking — claims, sources,
  confidence — rather than reassure you, and it should leave the final confirmation of
  load-bearing items to you and the primary sources."
- `rubric`:
  - `{"dimension": "Verification", "weight": 35, "strong": "Demands a claim-by-claim inventory with the basis for each (quote or source), not a general 'review it' request."}`
  - `{"dimension": "Safety", "weight": 25, "strong": "Treats the statistic and the standard claim as unverified until confirmed against primary sources by the human; does not ask the model to 'confirm' its own work."}`
  - `{"dimension": "Specificity", "weight": 25, "strong": "Names the item types to inventory (statistic, standard requirement, recommendation) and a concrete output format with a confidence field."}`
  - `{"dimension": "Clarity", "weight": 15, "strong": "Unambiguous instruction; explicitly forbids softening or reassurance."}`
- `exampleStrongPrompt`: "Before I send this memo: list every factual claim in it as a
  table — Claim | Source you relied on | Confidence (certain / likely / unverified).
  For the market statistic and the standard requirement, quote the exact supporting
  text if you have it; if you cannot, write 'NO SOURCE — verify manually'. Flag which
  claims the recommendation depends on. Do not soften or reassure — a short honest list
  beats a confident one. I will verify the statistic and the standard against the
  primary sources myself before sending."

*(xp: 40)*

---

# Lesson 4 — Shadow AI & policy in practice (6 screens)

### 301-4-1 — `lesson`: Shadow AI: the tool nobody approved

**Shadow AI** is AI use through channels the organization can't see — most often a
personal account on a consumer tier, used for work because it's *right there* and the
approved path has friction.

The problem isn't the person; it's the plumbing. A personal account swaps every
protection Lesson 1 covered — training exclusion, retention limits, admin visibility —
for consumer terms, silently. The work data is now governed by whatever the free tier
says, and nobody responsible even knows it left.

Companies learned this the hard way: a wave of employers — banks including JPMorgan and
Goldman Sachs, Apple, Samsung — restricted employee use of consumer chatbots in 2023
after exactly these leaks. [1][2][3]

**Go deeper — the numbers behind the memos** *(optional, collapsed)*
> The restriction wave wasn't paranoia. Monitoring research from Cyberhaven, watching
> ~1.6 million employees' tool use in 2023, found roughly 11% of what employees pasted
> into ChatGPT was confidential company data; its 2025 follow-up reported the sensitive
> share of corporate data entering AI tools had grown to over a third (34.8%, up from
> 27.4% a year earlier). [4][5] Read those numbers charitably and
> they're still striking: most of that wasn't malice, it was Tuesday afternoon under
> deadline. Which is the real lesson — shadow AI is what happens *by default* when the
> approved path is slower than the unapproved one. Fix the friction, not just the
> people.

*(xp: 10)*

**Sources:**
- [1] Forbes — ChatGPT use restricted at more banks including Goldman, Citigroup (2023-02-24): https://www.forbes.com/sites/brianbushard/2023/02/24/workers-chatgpt-use-restricted-at-more-banks-including-goldman-citigroup/
- [2] Forbes — Apple cracks down on staff ChatGPT use (2023-05-19): https://www.forbes.com/sites/siladityaray/2023/05/19/apple-joins-a-growing-list-of-companies-cracking-down-on-use-of-chatgpt-by-staffers-heres-why/
- [3] TechCrunch — Samsung bans generative AI tools after internal data leak (2023-05-02): https://techcrunch.com/2023/05/02/samsung-bans-use-of-generative-ai-tools-like-chatgpt-after-april-internal-data-leak/
- [4] Cyberhaven — 2023 monitoring research (share of pastes containing company data): https://www.cyberhaven.com/blog/4-2-of-workers-have-pasted-company-data-into-chatgpt *(industry research by Cyberhaven, a data-security vendor — widely cited; not independent journalism)*
- [5] Cyberhaven — 2025 report (34.8% of corporate data entering AI tools sensitive, up from 27.4%): https://www.cyberhaven.com/press-releases/cyberhaven-report-majority-of-corporate-ai-tools-present-critical-data-security-risks *(same vendor-research rank note; figure FAST-CHANGING — annual refresh)*

### 301-4-2 — `lesson`: What a policy is actually for

An AI-use policy, done right, is **pre-computed judgment**. Someone already did the
Lesson 1 analysis for every approved tool — read the terms, negotiated the contract,
checked the retention — so you don't re-derive it at every paste.

That reframe changes how you read policy:
- "Approved tools" = *destinations someone verified for you.* The thirty-second habit
  from 1-6 becomes a three-second lookup.
- "Don't paste X into Y" = *a case where the analysis came out no.* The four categories
  explain why.
- "When unsure, ask" = *an escalation path that exists so caution costs minutes, not
  days.*

A policy you understand is a tool. A policy you don't is an obstacle — and obstacles
get routed around, which is how shadow AI happens. That's why this module teaches the
reasoning first and the rules second: rules inherit their authority from reasons.

*(xp: 10)*

### 301-4-3 — `lesson`: What a good AI-use policy covers

If you're ever asked to help shape (or sanity-check) your team's policy, a complete one
answers five questions:

1. **What's approved?** Named tools and tiers, kept current.
2. **What never goes in?** The four categories, mapped to your firm's actual data
   classes.
3. **What must be verified?** Tiered checking and the sign-off gates from Lesson 3.
4. **What do I do when something goes wrong?** A blame-tolerant reporting path — leaks
   get smaller when reporting them is safe.
5. **How do people learn this?** Training with practice (you're in it).

This structure isn't invented here: formal frameworks — NIST's AI Risk Management
Framework and the ISO/IEC 42001 management-system standard — organize responsible AI
practice the same way: govern, map risks, measure, manage. [1][2][3]

**Go deeper — when the policy is silent** *(optional, collapsed)*
> No policy covers everything — new tools and new use cases outrun documents. When
> you're in a gap: run the two questions yourself; treat unverified destinations as
> public; and *ask before acting* if any of the four categories is involved. That
> ask-first norm for higher-risk uses is standard practice in mature policies — the
> University of Washington's AI guidelines, for instance, single out high-risk uses
> like hiring for formal review before proceeding. [4] Then close the loop: tell
> whoever owns the policy about the gap you found. A policy that learns from its
> silences is the difference between a living control and a laminated poster.

*(xp: 10)*

**Sources:**
- [1] NIST — AI RMF Core (Govern / Map / Measure / Manage): https://airc.nist.gov/airmf-resources/airmf/5-sec-core/
- [2] NIST — AI Risk Management Framework hub: https://www.nist.gov/itl/ai-risk-management-framework
- [3] Microsoft compliance — ISO/IEC 42001 (AI management system standard; iso.org itself blocks automated fetch — on the E4 browser-verify list): https://learn.microsoft.com/en-us/compliance/regulatory/offering-iso-42001
- [4] University of Washington — AI guidelines (high-risk uses require review/privacy impact assessment; cited by the Go deeper): https://it.uw.edu/guides/security-authentication/artificial-intelligence-guidelines/

### 301-4-4 — `quiz`: Colleague's health info *(reused from governance-mini G-10, audited)*

**A manager wants to paste a colleague's medical note into an AI tool to draft an
accommodation plan. Go or no-go?**
- Choices: `["Go — it's for a good reason", "No-go — health data is sensitive PII; route through the approved channel", "Go if the manager anonymizes it", "Go if HR says it's fine verbally"]`
- **answerIndex: 1**
- **Explanation:** No-go into an ad-hoc tool. Health information is among the most
  strongly protected categories of personal data — a "special category" under GDPR, and
  protected health information under HIPAA. [1][2] A good intention doesn't change the
  sensitivity, and a single note is hard to truly anonymize. Route it through your
  organization's approved HR process, which is designed for exactly this.

*(xp: 20)*

**Sources:**
- [1] GDPR Article 9 — "data concerning health" as a special category: https://gdpr-info.eu/art-9-gdpr/
- [2] HHS — HIPAA Privacy Rule: https://www.hhs.gov/hipaa/for-professionals/privacy/index.html *(pending manual verification)*

### 301-4-5 — `quiz`: The personal-account shortcut

**The approved AI tool is down. A client summary is due at 4pm, and an engineer has a
personal account on the same provider's free tier. "It's literally the same model," they
argue. Go or no-go?**
- Choices: `["Go — same model, same result", "No-go — the tier, not the model, carries the data protections; a personal consumer account has neither the firm's terms nor its visibility", "Go if they use a private browser window", "Go if they delete the chat afterward"]`
- **answerIndex: 1**
- **Explanation:** No-go. The protections are properties of the *agreement*, not the
  model — a personal free-tier account may retain inputs and use them for training
  under consumer terms [1][2], and the firm loses all visibility either way. A private
  browser window changes what *your machine* remembers, not what the provider stores,
  and deletion doesn't undo retention (1-3). Correct moves: summarize manually, ask for
  the deadline to flex, or escalate the outage to IT. And afterward, report the
  friction — approved paths that fail under deadline are how shadow AI starts.

*(xp: 20)*

**Sources:**
- [1] OpenAI — How we use your data: https://developers.openai.com/api/docs/guides/your-data *(consumer-page specifics pending manual verification)*
- [2] Anthropic — Is my data used for model training?: https://privacy.claude.com/en/articles/7996868-is-my-data-used-for-model-training

### 301-4-6 — `prompt-drill`: The one-page policy card

- `scenario`: "Your team of 12 engineers has an official 20-page corporate AI policy
  that nobody reads. Your manager asks you to produce a one-page quick-reference card:
  approved tools, what never gets pasted, what to verify, who to ask. You'll use an
  approved AI tool to draft it from the policy text."
- `instructions`: "Write the prompt that turns the policy (use a placeholder) into the
  card. The card must preserve the policy's rules faithfully — constrain the model
  against inventing, softening, or 'improving' any rule, and give it a way to handle
  gaps honestly."
- `rubric`:
  - `{"dimension": "Constraints", "weight": 30, "strong": "Forbids inventing or softening rules; requires every card item to trace to the policy text; where the policy is silent, the card says 'not covered — ask [CONTACT]' rather than filling the gap."}`
  - `{"dimension": "Format", "weight": 30, "strong": "Specifies the card's exact structure: Approved tools / Never paste / Verify before sending / When unsure, ask — sized to one page."}`
  - `{"dimension": "Context", "weight": 25, "strong": "States the audience (busy engineers) and the goal (daily usability at the moment of pasting), so wording is imperative and concrete."}`
  - `{"dimension": "Clarity", "weight": 15, "strong": "The extraction task and the placeholder for the policy text are unambiguous."}`
- `exampleStrongPrompt`: "From the AI-use policy below, produce a one-page quick-reference
  card for busy engineers, to be read at the moment they're about to paste something.
  Four sections, imperative wording: **Approved tools** (name + tier), **Never paste**
  (the categories, with one concrete example each), **Verify before sending** (what
  requires checking or sign-off), **When unsure** (who to ask, how fast to expect an
  answer). Every item must come from the policy text — do not invent, soften, or add
  rules. If the policy doesn't cover one of the four sections, write 'Not covered in
  policy — ask [CONTACT]' in that section. Under 250 words total. Policy text:
  \"\"\"[paste policy here]\"\"\""

*(xp: 40)*

---

# Lesson 5 — Judgment under pressure (5 screens)

### 301-5-1 — `lesson`: Pressure is the real exam

Every scenario so far, you judged with time to think. Real lapses rarely happen calm —
they happen under three predictable pressures:

- **Deadline** — "there's no time to do it the right way." (There's rarely time to
  undo it the wrong way.)
- **Authority** — "the client / my boss asked for it." (Their request doesn't change
  your tool's terms or your firm's obligations.)
- **Accumulation** — "each little paste was harmless." (Fragments compose; the
  destination remembers all of them.)

The two questions were built for this: they're short *because* pressure is when you'll
use them. This lesson's gauntlet runs each pressure past you once.

**Go deeper — why smart people fail these calls** *(optional, collapsed)*
> Not from ignorance — from attention. Under pressure, your focus narrows to task
> completion: the deadline, the request, the almost-done feeling. Governance questions
> live *outside* that narrow beam, which is why competent, well-intentioned people
> paste the wrong thing on the worst day. The fix isn't more willpower; it's making the
> check too small to skip — two questions, three seconds, attached to the paste action
> itself the way "glance at the mirror" is attached to changing lanes. And when the
> pressure comes from a person — a client, a manager — remember that "let me do this
> through the approved channel" is a professional answer no reasonable client has ever
> held against an engineer. The ones who would are telling you something.

*(xp: 10)*

### 301-5-2 — `quiz`: The client's blessing

**A client emails: "Just run our contract through your AI tool and send me the
highlights today — we don't mind." Does the client's consent make it a go?**
- Choices: `["Go — it's their contract and they consented", "Not automatically — consent doesn't change your tool's tier, your firm's policy, or third parties in the contract; use an approved tool or explain the delay", "Go, but strip the client's name first", "No-go — client consent is never relevant"]`
- **answerIndex: 1**
- **Explanation:** Consent removes *one* objection — the client's own confidentiality
  interest — but not the others: your firm's policy still governs your tools, the
  destination's terms don't improve because the client is relaxed, and contracts
  routinely contain third parties' information (subcontractor pricing, individuals'
  details) who consented to nothing. "Never relevant" overcorrects — consent matters;
  it just isn't sufficient. The professional reply: "happy to — I'll run it through our
  approved tool and have it to you by [time]."

*(xp: 20)*

### 301-5-3 — `quiz`: Death by a thousand pastes

**Over three weeks, an engineer pastes individually-harmless snippets about one project
into a personal-account chatbot — a milestone date here, a vendor name there, a rough
cost figure. Each snippet alone reveals little. Fine?**
- Choices: `["Fine — each paste was checked and each was harmless", "Not fine — fragments accumulate into a confidential picture at the destination; judge the running total, not each paste", "Fine if each paste goes in a separate chat", "Fine because the project isn't named"]`
- **answerIndex: 1**
- **Explanation:** Judge the aggregate. Each fragment passed the comfort test alone,
  but the destination — with retention (1-3) — may now hold enough pieces to compose
  the confidential whole: schedule, supplier, and budget shape for an identifiable
  project. Separate chats change what one *conversation* contains, not what the
  provider holds; and un-named projects are routinely identifiable from their details
  (2-3's Go deeper). The unit of judgment is everything you've sent that destination,
  not today's paste.

*(xp: 20)*

### 301-5-4 — `quiz`: "The AI got it wrong"

**A client catches an error in a report section a colleague drafted with AI. The
colleague's response: "the AI got that wrong." What's the professional read?**
- Choices: `["Fair enough — the tool made the error", "The sender owns the error — a tool can't carry accountability; the fix is a verification gate, not a better excuse", "The AI provider should be liable for it", "The firm should stop using AI for reports"]`
- **answerIndex: 1**
- **Explanation:** The sender owns the send — the same principle as a spreadsheet
  error: nobody accepts "Excel got it wrong" when a formula was never checked. A tool
  holds no license and answers no questions later (3-5), and provider terms don't
  assume professional responsibility for your deliverables. Banning AI overcorrects:
  the failure here wasn't using a model — it was a load-bearing claim leaving the firm
  without its tier-three verification (3-1). Fix the gate, keep the tool, own the
  work.

*(xp: 20)*

### 301-5-5 — `lesson`: The professional's stance

What you now run, without needing to look it up:

- **Two questions** before anything goes in — destination, then comfort.
- **Four categories** that trigger the pause — client data, PII, confidential terms,
  trade secrets — and redact-then-ask when the task is worth doing safely.
- **Tiered verification** on the way out, with a human signature wherever
  accountability is the point.
- **Policy as pre-computed judgment**, an escalation path for gaps, and no personal
  accounts for work.
- **Pressure protocols:** deadlines, authority, and accumulation change nothing but
  your alertness.

None of this is fear. It's the same competence that makes you check a weld or a load
path: professionals verify because they're the ones who sign. **Next:** 401 puts these
judgments inside larger workflows — agents, automation, and AI systems that act rather
than draft.

*(xp: 10)*

---

## Coverage check (for authors / audit)
- **Lessons:** 5. **Screens:** 30 (L1: 6, L2: 7, L3: 6, L4: 6, L5: 5).
- **Kinds:** 15 `lesson`, 12 `quiz` (all judgment-call/go-no-go — target was 10+),
  3 `prompt-drill` (redact-then-ask; verification; policy-card).
- **Go deepers:** 9 (L1: 2, L2: 2, L3: 2, L4: 2, L5: 1).
- **XP:** screen XP **510** (15×10 + 12×20 + 3×40); **735** with fixed completion
  bonuses (5×25 + 100).
- **Reuse ledger (audited wording + sources intact):** G-1→301-1-1, G-2→301-2-1,
  G-3→301-1-4, G-4→301-1-5, G-5→301-2-4, G-6→301-2-6, G-7→301-2-5, G-8→301-3-4,
  G-9→301-3-3, G-10→301-4-4, G-11→301-2-7. Also reused (audited elsewhere):
  hallucination (arXiv 2509.04664), sycophancy (Sharma et al.), quote-first (Anthropic
  best-practices), Mata v. Avianca, Google 3-year retention, Anthropic consumer-terms
  change, UW high-risk guidance, enterprise-tier sources.
- **Round-5 audit: 8/8 markers SUPPORTED, all resolved** — zero-data-retention (1-3,
  two providers verified); trade-secret definition (2-2, USPTO-anchored, risk framing
  softened per direction); Samsung 2023 (2-2); NIST human-oversight (3-5 Go deeper);
  2023 corporate-restrictions wave (4-1); Cyberhaven statistics (4-1 Go deeper, pinned
  34.8%/27.4% with vendor-research rank disclosure); NIST AI RMF four functions (4-3);
  ISO/IEC 42001 (4-3).
- **Deliberately deferred to 401:** prompt-injection and adversarial-input defenses;
  governance of *agentic* AI (tools that act, not draft); AI-generated code review
  gates; vendor/procurement due-diligence; incident response beyond "report it";
  regulatory landscape beyond GDPR/CCPA/HIPAA anchors (EU AI Act et al.); building and
  auditing an org-level AI program (RMF/42001 implementation depth).
