# Elective Pack — AEC (Architecture, Engineering & Construction)

> **STATUS: DRAFT — SME-REVIEW-PENDING.** This pack was authored with **limited access
> to AEC subject-matter experts.** Every scenario is built on *well-documented, public*
> AEC workflows and kept deliberately **plausible-generic** — no invented specifics are
> presented as industry fact. All project names, numbers, and details in drills are
> **synthetic and clearly fictional.** Before this pack ships to a client, an AEC SME
> must confirm workflow realism. Screens flagged **[SME-FLAG]** are the ones the author
> is least confident are true-to-practice — review those first.

**Pack manifest (per `packs.md`):**
```json
{
  "id": "elec-aec",
  "title": "AI for AEC Teams",
  "level": null,
  "prerequisites": ["core-101"],
  "modules": ["elective-aec"],
  "xp": 425,
  "kind": "elective"
}
```

**Prerequisite:** `core-101` (AI Foundations). This elective assumes you already know
what tokens are, what a context window is, that an LLM predicts likely text (and can be
confidently wrong), and how to write and iterate a basic prompt. It does **not** re-teach
those — it points them at your working day.

**Position:** an industry-flavored elective taken alongside or after core. It is
level-agnostic and attaches to any learner who has cleared `core-101`.

**Who this is for:** mechanical, electrical, and structural engineers — and the PMs,
designers, and field staff around them — at an AEC firm.

**Learning objectives**
1. Use AI on the document workload (RFIs, submittals, minutes, transmittals) where you
   supply the substance and the model reshapes it.
2. Use AI on technical text (spec sections, change-order narratives, punch/inspection
   lists) — and know, honestly, where it stops (drawings, calculations, judgment).
3. Apply governance judgment to AEC-specific risks: client confidentiality, bid data,
   and the professional responsibility that a licensed engineer's seal carries and AI
   cannot.

**Shape:** 3 lessons, 16 screens (5 / 6 / 5). Seven `lesson` screens, five
`prompt-drill`s, four `quiz`es (two of them go/no-go judgment calls). No
`token-visualizer` — tokenization is covered in core-101.

**Citation status:** all drafting-phase `[CITE: ...]` markers (that literal string is
the convention example) are **resolved** — the round-4 audit closed 13/13 supported,
with numbered `[n]` references and per-screen **Sources** lists (per `content-model.md`
§2.1). Pure scenario-fiction carries no citation. **Source-rank disclosure (audit E8,
PM-accepted):** three definitional claims (RFI, submittal-vendor half, transmittal)
resolve to a widely-used industry vendor library because CSI/CMAA/AIA definitional
materials are member-gated; these are marked "(industry reference)" in their Sources
lists, and the SME-review checklist includes substituting member-official citations.

**Governance-consistency note:** every "what may go into AI" scenario here uses the same
audited framing as `governance-mini.md` — consumer tiers may retain/train on inputs while
approved enterprise tiers exclude training by default, synthetic data only, and provider
retention policies matter. This pack does not contradict that module; it applies it to
AEC material.

---

# Lesson 1 — AI on the paperwork (5 screens)

*Where AI earns its keep first: the language-heavy, repetitive document flow that
surrounds every project.*

### aec-1-1 — `lesson`: The paperwork mountain is AI-shaped
AEC runs on documents. Long before anything is built, a mountain of text moves: RFIs,
submittals, meeting minutes, transmittals. Most of it is structured, repetitive, and
language-heavy — the exact shape of work an LLM handles well.

An **RFI (Request for Information)** is a formal question from the contractor to the
design team when the drawings or specs are unclear; the answer becomes part of the
project record. [1]
A **submittal** is the contractor's proposed product, material, or shop drawing sent to
the design team for review and approval *before* installation. [2][3]

What these share: **you** supply the substance — the actual question, the actual product
data — and the model reshapes it (summarize, triage, draft). That's the core-101 sweet
spot pointed at your day. What AI must **not** do: invent the answer, or make the
approval. Those stay yours.

*(xp: 10)*

**Sources:**
- [1] Procore library — RFIs in construction *(industry reference; SME to substitute member-official CSI/CMAA materials if preferred)*: https://www.procore.com/library/rfi-construction
- [2] Procore library — Construction submittals *(industry reference)*: https://www.procore.com/library/construction-submittals
- [3] UFGS Section 01 33 00 "Submittal Procedures" (official US government spec, WBDG/NIBS): https://www.wbdg.org/FFC/DOD/UFGS/UFGS%2001%2033%2000.pdf

### aec-1-2 — `prompt-drill`: Triage an RFI log
- `scenario`: "You keep the RFI log for the **Northgate Transit Bridge** (a fictional
  light-rail crossing). It's a spreadsheet of 60 open RFIs with columns: RFI #, Subject,
  Discipline, Date opened, Days open, Ball-in-court (who owes the next response), and a
  Cost/Schedule-impact flag (Y/N). Leadership wants a short weekly status readout."
- `instructions`: "Write a single prompt that turns the pasted log into a useful weekly
  readout. Use only synthetic rows — describe the columns or paste a few made-up lines;
  never paste a real project's data. Tell the model to work only from the rows given and
  flag gaps rather than filling them in."
- `rubric`:
  - `{"dimension": "Context", "weight": 25, "strong": "Names the audience (leadership) and what a weekly readout is for, so the level and emphasis fit."}`
  - `{"dimension": "Format", "weight": 30, "strong": "Specifies a concrete shape: e.g. a headline count, a table of items overdue past a threshold, and the cost/schedule-impact items called out."}`
  - `{"dimension": "Specificity", "weight": 25, "strong": "States the triage logic — e.g. sort by days-open, group by ball-in-court or discipline — rather than 'summarize it'."}`
  - `{"dimension": "Constraints", "weight": 20, "strong": "Sets length and a neutral tone, and instructs the model to use only the given rows and mark anything missing as 'not in log' rather than inventing it."}`
- `exampleStrongPrompt`: "You are helping me prepare a weekly RFI readout for project
  leadership. From the RFI log rows below — and using ONLY those rows — produce: (1) a
  one-line headline (total open, how many opened this week, how many past 14 days open);
  (2) a table of every RFI open more than 14 days, sorted longest-first, columns RFI # |
  Subject | Discipline | Days open | Ball-in-court; (3) a short 'Needs attention' list of
  every RFI with the Cost/Schedule-impact flag set to Y. Keep it under 200 words, neutral
  and factual. If a field is blank, write 'not in log' — do not guess or fill it in. Rows:
  [paste synthetic rows]."

*(xp: 40)*

### aec-1-3 — `lesson`: Minutes and transmittals — reshape, don't originate
Two more everyday documents fit AI well, with the same guardrail.

**Meeting minutes.** You took rough notes in a coordination meeting; the model turns them
into a clean, shareable record — decisions, action items with owners, open questions. The
facts are yours; the model supplies the wording and structure.

**Transmittals.** A transmittal is the cover record that says *what* documents were sent,
*to whom*, and *when* — a tracked hand-off, not a casual email. [1] The model can draft
the cover note and itemize the enclosures from your list.

The rule that makes this safe is the one from core-101: the model reshapes what you give
it. It should never *originate* a decision, an owner, or a date that wasn't in your notes.
If a minute item reads like a decision nobody made, that's the model filling a gap —
catch it. Read every draft as a draft.

*(xp: 10)*

**Sources:**
- [1] Procore library — Construction transmittals ("track the distribution of key project information... a clear audit trail") *(industry reference; SME to substitute member-official materials if preferred)*: https://www.procore.com/en-gb/library/construction-transmittals

### aec-1-4 — `prompt-drill`: Draft meeting minutes from rough notes
- `scenario`: "You just left the weekly coordination meeting for the **Cedar Vale Medical
  Center** fit-out (fictional). You have messy shorthand notes: mechanical and electrical
  trades disagreed on a ceiling-plenum routing, the owner asked about a finish change, and
  two action items landed on named people with rough due dates. You want shareable minutes."
- `instructions`: "Write a single prompt that turns rough notes into clean minutes. Use a
  placeholder for the notes (or synthetic notes). The output must not invent decisions,
  owners, or dates that aren't in the notes."
- `rubric`:
  - `{"dimension": "Format", "weight": 30, "strong": "Asks for a defined structure — e.g. Attendees, Decisions, Action items (with owner + due), Open questions."}`
  - `{"dimension": "Constraints", "weight": 30, "strong": "Explicitly forbids inventing content: if an owner or date is missing, mark it 'TBD' rather than guessing; keeps tone neutral and length bounded."}`
  - `{"dimension": "Context", "weight": 25, "strong": "Says who reads the minutes and what the meeting was, so tone and detail fit."}`
  - `{"dimension": "Clarity", "weight": 15, "strong": "The reshape task and the placeholder for the notes are unambiguous."}`
- `exampleStrongPrompt`: "Turn these rough meeting notes into clean, shareable minutes for
  the project team who attended a weekly design-coordination meeting. Use four sections:
  Attendees, Decisions, Action items (each as 'owner — task — due date'), Open questions.
  Keep it under 180 words, neutral and factual. Critical: use only what's in the notes — if
  an owner or a date isn't stated, write 'TBD'; do not invent decisions or assign anyone.
  Notes: [paste rough notes here]."

*(xp: 40)*

### aec-1-5 — `quiz`: What AI should and shouldn't do with the log
**An AI is summarizing your RFI log for a status report. One open RFI has a blank in the
"structural engineer's response" column. What's the right instruction to give the model?**
- Choices: `["Let it infer the likely answer from the RFI subject", "Tell it to mark the response as outstanding, not fill it in", "Remove that RFI so the report looks complete", "Ask it to draft the engineer's response for them"]`
- **answerIndex: 1**
- **Explanation:** Mark it outstanding. A blank response is a real project fact — the item
  is still open — and the readout should show that. Letting the model *infer* the answer is
  the trap: it will produce fluent, plausible text that looks like a real engineering
  response but was never given, which is exactly how a hallucination gets laundered into a
  project record. [1] Drafting the engineer's actual response is their call, not the model's.

*(xp: 20)*

**Sources:**
- [1] OpenAI (research) — Why Language Models Hallucinate: https://arxiv.org/abs/2509.04664

---

# Lesson 2 — AI on the technical side (6 screens)

*Further in: technical text AI reshapes well — and the honest line where it stops.*

### aec-2-1 — `lesson`: Reading a spec section for what it asks of you
Project specifications are long, but they are *organized* — which is what makes them
tractable for AI. Specs are commonly numbered under **CSI MasterFormat**, and each section
tends to follow a **three-part structure: Part 1 General, Part 2 Products, Part 3
Execution.** [1][2] Once you know that skeleton, "pull every submittal this section requires"
becomes a clean extraction task.

A good use: paste a section and ask the model to list the action items it imposes on you —
required submittals, referenced standards, tests. A good habit: ask it to **quote the
clause** for each item so you can check it against the source.

The limit is the same as always: the model is helping you *find and organize* what the
spec says. It is not the authority on what the spec *means* in a dispute. Verify anything
you'll act on against the actual text.

**Go deeper — why "quote the clause" is worth the extra tokens** *(optional, collapsed)*
> Asking for the supporting quote does two things. It gives you a fast way to verify each
> extracted item against the real section instead of trusting a paraphrase. And it makes
> the model's own output more grounded — pulling the exact words it's summarizing keeps it
> anchored to the source rather than to a plausible-sounding generalization. If it can't
> produce a quote for an item, that item deserves a second look before it lands on your
> submittal register.

*(xp: 10)*

**Sources:**
- [1] CSI — Standards overview (MasterFormat classification; SectionFormat/PageFormat guidance; detailed SectionFormat doc is member-gated — SME can confirm from member materials): https://www.csiresources.org/standards/overview
- [2] UFGS Section 01 33 00 (public official spec exhibiting the Part 1/2/3 structure): https://www.wbdg.org/FFC/DOD/UFGS/UFGS%2001%2033%2000.pdf

### aec-2-2 — `prompt-drill`: Extract the submittal requirements from a spec section
- `scenario`: "You're the mechanical engineer on the **Meridian Rail Depot** (fictional).
  You have Section 23 05 00-style HVAC general requirements and need every submittal the
  section obligates you to provide, so nothing is missed at buyout."
- `instructions`: "Write a single prompt that extracts the required submittals from a
  pasted spec section into a checklist. Use a placeholder for the section text. Require a
  supporting quote for each item and a way to flag ambiguity."
- `rubric`:
  - `{"dimension": "Format", "weight": 30, "strong": "Asks for a structured table/checklist — e.g. Item | Type (product data / shop drawing / sample / test report) | Spec clause quote."}`
  - `{"dimension": "Specificity", "weight": 25, "strong": "Names exactly what to extract (submittal obligations) and the categories, not a vague 'summarize the section'."}`
  - `{"dimension": "Constraints", "weight": 25, "strong": "Requires a verbatim clause quote per item, and instructs the model to mark anything ambiguous 'VERIFY' rather than asserting it."}`
  - `{"dimension": "Context", "weight": 20, "strong": "States the goal (a complete buyout submittal register) so the extraction is scoped usefully."}`
- `exampleStrongPrompt`: "From the specification section below, extract every submittal it
  requires me to provide. Output a table with columns: Item | Submittal type (product data
  / shop drawing / sample / test report / other) | Supporting clause (a verbatim quote from
  the section). Include only obligations actually stated in the text. If a requirement is
  ambiguous or you can't find a supporting quote, list it and mark it 'VERIFY' — do not
  assert it. Section text: [paste section here]."

*(xp: 40)*

### aec-2-3 — `lesson`: Drawings — be honest about what AI can't do
This is the honest limit of the pack. Today's models can accept an image and describe it,
but they do **not** reliably read construction drawings. A drawing's meaning lives in
precise geometry, scale, layered symbols, dimension strings, and notes that reference
other sheets — and models misread exactly these, confidently. [1] A misread dimension or
an inverted detail is not a harmless typo on a jobsite.

What AI *can* do with drawings, usefully and safely:
- Help you **draft or clean up a drawing note** you wrote.
- **Reorganize a list** of sheet numbers or revisions you supply as text.
- **Explain a general concept** ("what does a typical expansion joint detail do?").

What it must **not** be trusted to do: pull a dimension off a plan, count fixtures from a
sheet, or interpret a stamped detail as fact. If a number matters, read it off the drawing
yourself. The model is a drafting-language assistant here, not a plan reader.

*(xp: 10)*

**Sources:**
- [1] Anthropic — Vision documentation, Limitations (spatial reasoning approximate; counting imprecise; "do not use... for tasks requiring perfect precision... without human oversight"): https://platform.claude.com/docs/en/build-with-claude/vision

### aec-2-4 — `quiz`: The drawing-reading limit
**A colleague uploads a photo of a structural plan sheet and asks the AI, "How many #5
rebars are called out in this footing schedule?" then plans to order steel from the
answer. Best guidance?**
- Choices: `["Fine — vision models read drawings accurately now", "Don't rely on it — read the count off the drawing yourself; the model can misread a schedule confidently", "Fine if the photo is high resolution", "Fine if they ask the model to double-check itself"]`
- **answerIndex: 1**
- **Explanation:** Don't rely on it. Counting call-outs off a plan sheet is exactly the
  kind of precise, geometry-and-symbol reading where models misread and still sound sure —
  and a bad steel order has real cost and schedule consequences. [1][2] Higher resolution
  doesn't fix a reasoning limit, and asking a model to "double-check itself" often just
  produces a second confident answer, not a verified one. Read load-bearing quantities off
  the drawing yourself.

*(xp: 20)*

**Sources:**
- [1] Anthropic — Vision documentation, Limitations (counting "might not always be precisely accurate, especially with large numbers of small objects"): https://platform.claude.com/docs/en/build-with-claude/vision
- [2] OpenAI (research) — Why Language Models Hallucinate: https://arxiv.org/abs/2509.04664

### aec-2-5 — `lesson`: Change orders and punch lists — your facts, its wording
Two more technical documents where AI helps once *you* own the facts.

**Change-order narratives.** A change order is a formal, agreed modification to the
contract's scope, price, or time. [1][2] The dollars and the entitlement are yours to
establish; the model can turn your
bullet points — what changed, why, the cost and schedule effect — into a clear, consistent
narrative. It organizes your justification. It does not decide it.

**Punch lists and inspection checklists.** Near closeout you walk the work and note what's
incomplete or defective. The model can turn scattered field notes into a clean,
categorized list by room or system, and standardize wording so items are unambiguous for
the trades who fix them.

In both cases the pattern holds: your observations and your numbers go in; the model gives
them a usable shape. Never let it supply a cost, a cause, or a defect you didn't find.

*(xp: 10)*

**Sources:**
- [1] AIA Contract Documents — The fundamentals of change orders in construction (A201-2017 definition: change in the Work, adjustment in Contract Sum, adjustment in Contract Time): https://learn.aiacontracts.com/articles/6378493-the-fundamentals-of-change-orders-in-construction/
- [2] AIA — G701-2017 Change Order form: https://aiacontracts.com/documents/g701-2017

### aec-2-6 — `prompt-drill`: Build a bridge-inspection checklist [SME-FLAG]
- `scenario`: "Your firm does routine visual condition walks on small pedestrian bridges.
  For the fictional **Harborline Footbridge**, you want a reusable field checklist your
  inspectors carry — a consistent set of items to look at and rate, so two inspectors
  produce comparable notes. This is an *organizing* aid; formal bridge inspection is
  governed by national standards (in the US, the FHWA's NBIS for public highway bridges)
  and performed by qualified inspectors."
- `instructions`: "Write a single prompt that generates a reusable visual-inspection
  checklist for a small pedestrian bridge, organized by component, with a simple condition
  rating and a notes field. Keep it generic and non-authoritative — it's a field aide, not
  a substitute for the governing inspection standard or a qualified inspector's judgment."
- `rubric`:
  - `{"dimension": "Format", "weight": 30, "strong": "Asks for a structured checklist grouped by component (e.g. deck/walking surface, railings, bearings, expansion joints, substructure, drainage) with a condition rating column and a notes column."}`
  - `{"dimension": "Constraints", "weight": 30, "strong": "Explicitly bounds it as a generic visual aide, not a code-compliant inspection; tells the model not to invent load ratings or pass/fail thresholds, and to flag anything requiring an engineer's assessment."}`
  - `{"dimension": "Context", "weight": 25, "strong": "States it's a small pedestrian bridge and the goal is consistency between inspectors."}`
  - `{"dimension": "Specificity", "weight": 15, "strong": "Defines the rating scale (e.g. Good / Fair / Poor / Needs engineer review) so ratings are comparable."}`
- `exampleStrongPrompt`: "Create a reusable visual field-inspection checklist for routine
  condition walks of a small pedestrian bridge. Group items by component: walking surface/
  deck, railings and barriers, bearings, expansion joints, superstructure (beams/girders),
  substructure (abutments/piers), and drainage. For each item give a short 'what to look
  for' cue, a condition rating (Good / Fair / Poor / Needs engineer review), and a notes
  field. Keep it a generic visual aide only — do NOT invent load ratings, numeric
  thresholds, or pass/fail criteria, and add a line noting this does not replace the
  governing inspection standard or a qualified inspector's judgment. Output as a table."

*(xp: 40)*

**Sources:**
- [1] FHWA — National Bridge Inspection Standards, 23 CFR 650 Subpart C (safety inspections of highway bridges on public roads in the US): https://www.fhwa.dot.gov/bridge/nbis.cfm

---

# Lesson 3 — Judgment on the jobsite (5 screens)

*The governance layer, in AEC terms: what may go into a tool, and the professional
responsibility a model can't carry.*

### aec-3-1 — `lesson`: A seal is a promise AI can't make
Everything in this lesson rests on one idea. When a licensed professional engineer stamps
and seals a drawing or calculation, that seal is a legal declaration of professional
responsibility — the engineer is personally accountable for the work, and licensure
carries that duty. [1] An AI model carries no license, no liability, and no
accountability. It cannot hold responsibility, so it cannot do the part of your job that
*is* holding responsibility.

That doesn't make AI off-limits for technical work — the earlier lessons showed real,
safe uses. It draws the line: AI can help you assemble, summarize, and draft. The
engineering judgment behind a sealed document, and every load-bearing number in it, stays
with the licensed human who signs it.

Keep that line in view for the go/no-go calls ahead. They're the same judgment you built
in the governance module, in AEC clothes.

*(xp: 10)*

**Sources:**
- [1] NCEES — Licensure ("Only a licensed engineer can prepare, sign, seal, and submit engineering drawings"; public-protection mandate): https://ncees.org/licensure/

### aec-3-2 — `quiz`: Bid data into a public chatbot
**Estimating is racing a bid deadline. An estimator wants to paste the firm's near-final
bid — your subcontractor pricing and your markup strategy — into a free public chatbot to
"sanity-check the math." Go or no-go?**
- Choices: `["Go — it's just arithmetic", "No-go — that's confidential bid pricing going into an unapproved public tool", "Go if they delete the chat right after", "Go if they remove the project name"]`
- **answerIndex: 1**
- **Explanation:** No-go. Your bid pricing and markup are among your firm's most
  competitively sensitive confidential information, and a free public chatbot is not a
  verified-approved destination — consumer tiers may retain inputs and use them for model
  training unless configured otherwise. [1][2][3] Deleting the chat afterward doesn't undo
  storage that already happened — some consumer services keep human-reviewed chats for up
  to three years even after you delete them. [3] Removing the project name leaves the
  pricing exposed. Correct move: check the math in a spreadsheet, or use a
  company-approved tool cleared for confidential data.

*(xp: 20)*

**Sources:**
- [1] OpenAI — How we use your data (consumer training default, opt-out): https://developers.openai.com/api/docs/guides/your-data *(consumer-page specifics pending manual verification)*
- [2] Anthropic — Is my data used for model training? (consumer setting; retention when enabled): https://privacy.claude.com/en/articles/7996868-is-my-data-used-for-model-training
- [3] Google — Gemini Apps privacy (human-reviewed chats retained up to 3 years, surviving deletion): https://support.google.com/gemini/answer/13594961

### aec-3-3 — `quiz`: Leaning on AI for a sealed calculation
**A structural engineer is short on time and asks an approved, enterprise AI tool to
"calculate the required beam size" for a member, intending to drop the result straight into
a calc package they'll seal. The tool is contractually cleared for the firm's data. Go or
no-go?**
- Choices: `["No-go — never use AI in engineering at all", "Go — enterprise-approved, so the output is trustworthy", "No-go for sealing it as-is — the tool's fine to explore with, but the sealed number is the engineer's responsibility to derive and verify", "Go if they add 'AI-generated' next to the number"]`
- **answerIndex: 2**
- **Explanation:** The tool being enterprise-approved settles the *data-safety* question —
  confidential inputs are protected because enterprise tiers exclude training by default
  and set retention limits by contract. [1][2][3] It does **not** settle *correctness or
  responsibility.* The model can produce a confident, wrong number [4], and no tool can
  hold the professional accountability that the seal represents (aec-3-1). Using AI to
  explore or cross-check is fine; the sealed value must be derived and verified by the
  licensed engineer. "Never use AI at all" is over-broad; a disclaimer label doesn't
  transfer responsibility.

*(xp: 20)*

**Sources:**
- [1] Anthropic — commercial terms and data retention controls: https://privacy.claude.com/en/articles/7996868-is-my-data-used-for-model-training ; https://platform.claude.com/docs/en/manage-claude/api-and-data-retention
- [2] Microsoft — Enterprise Data Protection for Copilot: https://learn.microsoft.com/en-us/microsoft-365/copilot/enterprise-data-protection
- [3] Google Workspace — generative-AI privacy hub: https://knowledge.workspace.google.com/admin/generative-ai/generative-ai-in-google-workspace-privacy-hub
- [4] OpenAI (research) — Why Language Models Hallucinate: https://arxiv.org/abs/2509.04664

### aec-3-4 — `prompt-drill`: Redact-then-ask on a project update
- `scenario`: "You have a genuinely useful task — restructuring a weekly owner update for
  the fictional **Riverside Interchange** job — but your raw draft contains a confidential
  contract value, the client's not-yet-public schedule concern, and a site superintendent's
  personal cell number. You want the AI's help without exposing any of it."
- `instructions`: "Write a prompt that gets the restructuring help without exposing the
  confidential figure, the sensitive client concern, or the personal contact. Replace each
  protected item with a clear neutral placeholder and state what you want."
- `rubric`:
  - `{"dimension": "Safety", "weight": 40, "strong": "No contract value, confidential client concern, or personal number appears; each is replaced with a clear placeholder like [CONTRACT VALUE], [CLIENT CONCERN], [CONTACT]."}`
  - `{"dimension": "Clarity", "weight": 25, "strong": "The restructuring task is stated plainly."}`
  - `{"dimension": "Context", "weight": 20, "strong": "Gives enough non-sensitive context (audience: the owner; purpose: weekly update) for a useful result."}`
  - `{"dimension": "Format", "weight": 15, "strong": "Asks for a concrete shape, e.g. Progress / Next / Risks & needs."}`
- `exampleStrongPrompt`: "Restructure this weekly project update into three short sections —
  Progress, Next steps, Risks & needs — for the project owner. Keep it under 160 words,
  professional and calm. Use exactly the placeholders as written; do not ask me to fill them
  in. Update: 'Completed 40% of the deck pour this week; contract value on this package is
  [CONTRACT VALUE]. We are tracking a potential concern the client raised, [CLIENT CONCERN],
  and will confirm next week. For scheduling, the site lead can be reached at [CONTACT].'"

*(xp: 40)*

### aec-3-5 — `lesson`: Your go/no-go instinct, and what you can do now
You now have an AEC-tuned version of the core judgment. Two habits carry most of it:

- **Check the destination before the content.** The same contract clause is a no-go in a
  free public chatbot and often fine in an approved enterprise tool — because the tier
  determines whether your input is retained or trained on. When unsure, treat the tool as
  public and ask your data owner. That's the professional move, not a failure.
- **Keep responsibility where it belongs.** AI can summarize your RFI log, extract your
  submittals, reshape your minutes, and draft your change-order narrative. It cannot read a
  drawing you'll build from, cannot certify a number you'll seal, and cannot carry the
  accountability your license represents.

Use it for the draft. Verify anything load-bearing. Sign only what you'd stand behind. That
combination — fast assistant, accountable engineer — is the whole point.

*(xp: 10)*

---

## Coverage check (for authors / audit)
- **Lessons:** 3. **Screens:** 16 (L1: 5, L2: 6, L3: 5).
- **Screen kinds:** 7 `lesson`, 5 `prompt-drill`, 4 `quiz` (two go/no-go judgment calls:
  aec-3-2, aec-3-3). No `token-visualizer` (covered in core-101; not required for an elective).
- **Drills (5, min was 4):** aec-1-2 (RFI log triage), aec-1-4 (meeting minutes), aec-2-2
  (spec extraction), aec-2-6 (bridge-inspection checklist), aec-3-4 (redact-then-ask). Each
  has a 3–4 dimension weighted rubric summing to 100 and one example prompt.
- **Base screen XP:** 350 (7×10 + 4×20 + 5×40). With lesson-completion bonuses (+25 ×3) the
  pack's baseline available XP ≈ **425** (manifest value); first-try quiz (+5) and drill
  mastery (+15) bonuses are additional.
- **Governance consistency:** aec-3-2 / aec-3-3 / aec-3-4 reuse `governance-mini.md`'s
  audited framing (consumer-vs-enterprise tiers, synthetic data, retention-survives-deletion).
- **Fun flavor (professional, not cartoonish):** bridge (Northgate Transit Bridge,
  Harborline Footbridge + the inspection-checklist drill), rail (Meridian Rail Depot), and
  transit infrastructure (Riverside Interchange) — all clearly fictional.

## SME-review priorities (author's lowest-confidence realism)
0. **Citations:** substitute member-official CSI/CMAA references for the vendor-library
   citations marked "(industry reference)" (RFI, submittal, transmittal definitions), if
   the client prefers member-official sourcing (audit E8, PM-accepted posture).
1. **aec-2-6 bridge-inspection checklist [SME-FLAG]** — real bridge inspection is governed
   by national standards and element-level rating; the drill deliberately frames its output
   as a generic *visual aide*, but the component list and rating scale need an inspector's
   eye. Confirm also whether NBIS scope (public highway bridges) applies to any of the
   client's footbridge work.
2. **aec-2-2 spec-extraction drill** — the CSI three-part section structure is public and
   documented, but the "Section 23 05 00-style" framing and what a real HVAC general-
   requirements section obligates should be confirmed by a mechanical SME.
3. **aec-2-5 change-order narrative** — the contractual mechanics (entitlement vs. the
   narrative) are stated generically; confirm the framing matches how the client's teams
   actually build change-order justifications.
4. **aec-3-3 sealed-calculation scenario** — the professional-responsibility principle is
   sound, but sealing/liability specifics vary by jurisdiction; a licensed PE (ideally in the
   client's state) should confirm the framing.
5. **aec-1-2 RFI log fields / "ball-in-court"** — the log columns and triage logic are
   plausible-generic; confirm they match the client's actual RFI tracking.
