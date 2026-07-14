# Add-on Pack — Microsoft Copilot: Free Tier vs the Paid Seat

> **STATUS: DRAFT — CITATION AUDIT PENDING.** External claims carry inline
> `[CITE: ...]` markers. A dedicated research fact-sheet (`docs/research/copilot.md`)
> is being compiled in parallel; it did not exist when this draft was written, so the
> audit should reconcile every marker against it (and against the already-audited
> findings in `docs/research/dossier.md` §4.4, §4.4a, §6.8, which this draft is
> consistent with).
>
> **VOLATILITY WARNING: this is the fastest-rotting pack in the catalog.** It teaches a
> living commercial product — Microsoft renames Copilot products, changes which models
> power them, and moves feature lists and prices frequently. All pricing and per-app
> feature lists live **only in `goDeeper` blocks with `factsVersion` stamps**, never in
> core bodies. Refresh cadence: **quarterly at minimum; re-verify before every client
> delivery.** Pack-wide `factsVersion: 2026-07`.
>
> **No license price is stated as fact anywhere in this draft.** The one place a price
> belongs (c-3-1 Go deeper) carries a placeholder and a `[CITE]` marker for research to
> pin the current number.

**Pack manifest (per `packs.md`):**
```json
{
  "id": "addon-copilot",
  "title": "Microsoft Copilot: the Free Tier and the Paid Seat",
  "level": "101+",
  "prerequisites": ["core-101"],
  "modules": ["addon-copilot"],
  "xp": 375,
  "kind": "addon"
}
```

**Prerequisite:** `core-101`. Assumes the learner knows what an LLM is (and that it can
be confidently wrong), what tokens and context windows are, and the assistant-vs-model
distinction from the 101 landscape lesson (101-4-5). Pairs naturally with the
governance mini-module and an industry elective for sector-flavored examples.

**Commercial framing (stakeholder brief):** this pack informs a real purchasing
decision. By the end, a learner — and their manager — can say what the **free/included
Copilot tiers** actually do and what their data-protection story is, what the **paid
Microsoft 365 Copilot license** adds, and **when a paid seat pays for itself, role by
role.**

**Learning objectives**
1. Distinguish the Copilot products you'll actually meet at work — the included
   Copilot Chat, the paid Microsoft 365 Copilot seat, and the consumer Copilot — and
   which data protections apply to each.
2. Use the licensed Copilot effectively inside Word, Excel, Outlook, and Teams,
   including how its Microsoft Graph grounding changes what good prompting looks like.
3. Decide, with a worked framework, whether a paid seat is worth it for a given role —
   and apply the governance judgment each tier requires.

**Shape:** 3 lessons, 16 screens (5 / 6 / 5). Eight `lesson` screens (4 with
`goDeeper`), five `quiz`es (one a go/no-go judgment call), three `prompt-drill`s.
No `token-visualizer` (covered in core-101).

**Relationship to the outline:** `addon-copilot-outline.md` (kept untouched for
history) sketched 4 lessons; this draft compresses to 3 per the revised commercial
angle — the outline's Lesson A maps to Lesson 1 here, B+C merge into Lesson 2, and D's
judgment content anchors Lesson 3 alongside the new seat-value material.

**Governance-consistency note:** every data-protection claim here uses the same audited
framing as `governance-mini.md` — the tier determines what happens to what you type;
enterprise protections exclude training by default; unverified tools are treated as
public. One dossier-flagged gap is respected: consumer Copilot's affirmative
training/retention terms are **not** asserted — only that it sits outside workplace
protections.

---

# Lesson 1 — The two Copilots (5 screens)

*Same brand name, very different products. Knowing which one you're typing into is the
whole game.*

### cop-1-1 — `lesson`: "Copilot" is several products, not one
Microsoft ships multiple distinct products under the Copilot name. [CITE: Microsoft —
which Copilot for your organization] At work, two matter:

- **Microsoft 365 Copilot Chat** — a web-grounded AI chat **included with Microsoft 365
  subscriptions** at no extra per-seat cost. When you're signed in with your work
  (Entra ID) account, it gets enterprise data protection automatically. [CITE:
  Microsoft — Copilot Chat availability and EDP with Entra ID sign-in]
- **Microsoft 365 Copilot** — a **paid add-on license** that embeds in Word, Excel,
  Outlook, Teams, and PowerPoint, and grounds its answers in *your organization's own*
  mail, files, and meetings via Microsoft Graph. [CITE: Microsoft — M365 Copilot
  licensing and Graph grounding]

There's also a **consumer Copilot** on personal Microsoft accounts — a separate product
outside workplace protections. [CITE: Microsoft — consumer Copilot as distinct product]

This pack's question: what does the included tier already give you, and what exactly
does the paid seat add?

**Go deeper — the wider Copilot family** *(optional, collapsed)*
> Beyond the two workplace tiers, the brand also covers **GitHub Copilot** (coding
> assistant), **Security Copilot** (for security teams), and **Copilot Studio** (a
> low-code builder for custom agents). [CITE: Microsoft — Copilot product family]
> None of these come with the M365 Copilot seat — each is licensed separately. If a
> vendor or colleague says "we have Copilot," the professional follow-up is: *which
> one, on which account?* The rest of this pack gives you the vocabulary to ask that
> precisely.

*(xp: 10 · factsVersion: 2026-07)*

### cop-1-2 — `lesson`: What's under the hood (it isn't one secret model)
Recall from core-101: Copilot is an *assistant product*, not a base model. Microsoft's
own documentation lists **multiple vendors' models** powering Microsoft 365 Copilot —
OpenAI GPT models via Azure, and **Anthropic Claude models** — operating as formally
contracted subprocessors under Microsoft's Data Protection Addendum. [CITE: Microsoft —
Copilot AI subprocessors] Microsoft also notes the underlying models are regularly
updated. [CITE: Microsoft — M365 Copilot privacy, models regularly updated]

The practical takeaway: Copilot's value isn't a secret superior engine. It's the
**integration** — the same class of frontier models you've already learned about, wired
into your apps and your organization's data, under enterprise contracts. That's what
you'd be paying for, which is why the rest of this pack focuses on the wiring, not the
engine.

**Go deeper — which model answers you, today** *(optional, collapsed)*
> As of this stamp: Claude models are selectable or active in specific surfaces —
> Microsoft documents them in the Researcher agent, Copilot in Excel, and Copilot
> Cowork — alongside Azure-hosted GPT models elsewhere. [CITE: Microsoft — Copilot
> subprocessor overview, per-surface model list] One compliance nuance your IT team may
> care about: Microsoft notes Anthropic-subprocessor models are currently excluded from
> the EU Data Boundary. [CITE: Microsoft — M365 Copilot privacy, EU Data Boundary note]
> This roster changes faster than any other fact in this pack — treat this block as a
> snapshot, never as current truth.

*(xp: 10 · factsVersion: 2026-07)*

### cop-1-3 — `lesson`: Where your words go, tier by tier
The tier you're typing into determines what happens to what you type — the same rule
you learned in the governance module, applied to one brand:

- **Work tiers (Copilot Chat with a work account, and the paid M365 Copilot):** your
  prompts, responses, and any Graph-accessed data are **not used to train** the
  foundation models. [CITE: Microsoft — M365 Copilot privacy, no-training commitment]
  But "not trained on" is not "not stored": prompts and responses **are logged and
  retained** under your organization's compliance controls — audit, eDiscovery,
  retention policies. [CITE: Microsoft — Enterprise Data Protection for Copilot]
- **Boundary case:** when Copilot sends a web query, that query goes to Bing as a
  **separate data controller**, outside the enterprise agreement. [CITE: Microsoft —
  EDP, Bing boundary]
- **Consumer Copilot (personal account):** outside these protections entirely. [CITE:
  Microsoft — consumer Copilot outside EDP] Per your governance training: treat it as
  public until verified.

*(xp: 10)*

### cop-1-4 — `quiz`: Which Copilot is this?
**An engineer at home opens copilot.microsoft.com on a personal laptop, signed in with
a personal Microsoft account, and pastes an internal project schedule to get a summary.
Which protection applies?**
- Choices: `["Enterprise Data Protection — it's still Copilot", "None of the workplace protections — that's the consumer product on a personal account", "Protection applies because the content is work-related", "Protection applies if they delete the chat afterward"]`
- **answerIndex: 1**
- **Explanation:** The protections follow the **account and product tier**, not the
  brand name or the content. Signed in with a personal account, this is consumer
  Copilot — a separate product outside Enterprise Data Protection. [CITE: Microsoft —
  EDP applies via work/school Entra ID accounts] The trap is the first answer: same
  name, different product. Signed into the same site with a work account, the included
  Copilot Chat tier with EDP would apply — which is exactly why "which account am I
  signed into?" is the first thing to check.

*(xp: 20)*

### cop-1-5 — `quiz`: "Not trained on" vs "not stored"
**A colleague says: "Copilot doesn't save our prompts — Microsoft says our data isn't
used, so nobody can see what I asked it." What's the accurate correction?**
- Choices: `["They're right — work prompts vanish after each session", "Prompts aren't used to train the models, but they ARE logged and retained under company compliance controls", "Everything typed into Copilot trains the models", "Only prompts containing files are stored"]`
- **answerIndex: 1**
- **Explanation:** Two different promises. Microsoft commits that work-tier prompts and
  responses aren't used to **train** foundation models — and separately documents that
  they **are** logged and retained under the organization's compliance controls (audit,
  eDiscovery). [CITE: Microsoft — EDP: no-training commitment AND logging/retention]
  The "vanish after each session" belief is a leftover from an older product era and is
  the tempting trap — it's superseded. Practically: your Copilot use at work is
  appropriate to the tier, but it isn't invisible, and that traceability is a
  governance feature, not a bug.

*(xp: 20)*

---

# Lesson 2 — The licensed Copilot at work (6 screens)

*What the paid seat actually does all day — and how to prompt a grounded assistant.*

### cop-2-1 — `lesson`: Graph grounding — it can see what you can see
The paid seat's defining feature: answers **anchored in your organization's own
content** — your mail, calendar, meetings, and files — retrieved via Microsoft Graph.
[CITE: Microsoft — M365 Copilot privacy, Graph grounding] Ask "what did I commit to
this week?" and it reads *your* actual threads and meetings, not the open web.

The permission model matters just as much: Copilot only surfaces content you already
have **at least view permission** for. It does not widen your access. [CITE: Microsoft
— M365 Copilot privacy, permissions model]

The honest caveat: that guarantee is only as good as your organization's permission
hygiene. A sensitive file overshared to "everyone" years ago was always technically
visible — Copilot makes it *findable*, surfacing it in a fluent answer. The tool didn't
create the exposure; it revealed it. Expect your IT team to care about this before a
rollout, and mention it if you see it.

*(xp: 10)*

### cop-2-2 — `lesson`: The daily wins, app by app
Where licensed Copilot earns its keep is unglamorous and daily:

- **Outlook** — summarize a long thread; draft a reply; catch up on an inbox after
  time away.
- **Teams** — meeting recap with decisions and action items; "what did I miss?" for a
  meeting you skipped.
- **Word** — first drafts from a blank page or *from an existing document*; rewrite
  for tone or length; summarize a long doc.
- **Excel** — ask questions of a table in plain language; suggest formulas. The
  catch: it has real formatting and file-location requirements, which trip people
  more than anything else (see Go deeper).

Notice the pattern from core-101: you supply the substance — the thread, the meeting,
the document — and Copilot reshapes it. Every output is a draft to review.

**Go deeper — the Excel fine print (and friends)** *(optional, collapsed)*
> As of this stamp, Copilot in Excel expects the file saved to **OneDrive or
> SharePoint with AutoSave on**, and works best on data formatted as a **proper
> table**. [CITE: Microsoft — Format data for Copilot in Excel] A local `.xlsx` on
> your desktop is the most common reason Copilot appears greyed-out or unhelpful.
> PowerPoint can draft a deck from a Word document — useful, with the obvious "check
> every slide before presenting" habit. App capabilities and requirements on this
> screen change frequently; re-verify against Microsoft's current documentation before
> teaching or troubleshooting from this list.

*(xp: 10 · factsVersion: 2026-07)*

### cop-2-3 — `lesson`: Prompting Copilot — 201 skills, one new twist
Everything from Prompting Craft transfers: state the task, give context, set format
and constraints, iterate. What's new with a *grounded* assistant is that context
includes **pointing at the right source**:

- **Name the source.** "Summarize [the specific document / this thread / yesterday's
  design review]" beats "summarize the project." Copilot's referencing features let
  you attach or point to a specific file or meeting. [CITE: Microsoft — Copilot
  prompting guidance, referencing files/meetings]
- **Scope explicitly.** "Emails from the last two weeks about the pump procurement" —
  otherwise it decides scope for you.
- **Verify via its citations.** Grounded answers typically link the source documents
  they drew from. [CITE: Microsoft — Copilot responses include references to sources]
  Click through before you rely on or forward anything — grounding reduces guessing;
  it doesn't guarantee correctness.

*(xp: 10)*

### cop-2-4 — `prompt-drill`: Catch up and reply in Outlook
- `scenario`: "You're back from three days out. A 22-message thread — 'Fictional
  project: Alder Yard equipment delivery' — ran without you, with a disagreement about
  a delivery date and a question directed at you near the end. You have licensed
  Copilot in Outlook and ten minutes."
- `instructions`: "Write the prompt you'd give Copilot in Outlook to (a) catch you up
  on this specific thread and (b) draft a reply that answers the question directed at
  you. Use placeholders for any specifics. The prompt must keep Copilot inside the
  thread's actual content."
- `rubric`:
  - `{"dimension": "Context", "weight": 30, "strong": "Points Copilot at the specific thread and states the situation (been away, need the disagreement and the direct question surfaced)."}`
  - `{"dimension": "Specificity", "weight": 30, "strong": "Names exactly what the catch-up must extract (positions in the disagreement, the question aimed at me, any deadlines) rather than 'summarize this'."}`
  - `{"dimension": "Constraints", "weight": 25, "strong": "Instructs Copilot to use only what's in the thread — no invented commitments or dates — and to mark anything unclear as a question for me."}`
  - `{"dimension": "Format", "weight": 15, "strong": "Sets the shape: e.g. a 5-bullet catch-up, then a short draft reply under a stated length."}`
- `exampleStrongPrompt`: "Using only the messages in this thread, catch me up in five
  bullets: (1) the two positions in the delivery-date disagreement and who holds them,
  (2) the question directed at me, (3) any dates or deadlines stated, (4) decisions
  already made, (5) anything still open. Do not infer commitments that aren't written
  in the thread — if something is ambiguous, list it as a question for me. Then draft
  a reply from me that answers the question directed at me using [MY ANSWER], keeps a
  cooperative tone, and stays under 120 words."

*(xp: 40)*

### cop-2-5 — `prompt-drill`: The meeting you missed in Teams
- `scenario`: "You missed this morning's coordination meeting for the fictional
  Alder Yard project — it was recorded and transcribed in Teams. You need what
  matters: decisions, your action items, and anything that changed the schedule.
  You'll skim the recap in five minutes between site calls."
- `instructions`: "Write the prompt you'd give Copilot in Teams against that specific
  meeting. It must produce a recap you can act on without watching the recording, and
  it must not let Copilot paper over gaps in the transcript."
- `rubric`:
  - `{"dimension": "Context", "weight": 25, "strong": "Targets the specific meeting and says why: absent attendee who needs to act, not a general summary."}`
  - `{"dimension": "Specificity", "weight": 30, "strong": "Asks for the concrete categories — decisions, action items with owners (mine flagged), schedule changes, open questions — not 'a recap'."}`
  - `{"dimension": "Constraints", "weight": 30, "strong": "Requires transcript-only content: unclear or garbled points marked 'unclear in transcript' rather than smoothed over; no invented owners or dates."}`
  - `{"dimension": "Format", "weight": 15, "strong": "Skimmable shape with a length cap, e.g. four labeled sections, under 200 words."}`
- `exampleStrongPrompt`: "From this meeting's transcript only, give me a recap in four
  labeled sections, under 200 words total: Decisions; Action items (owner — task —
  due, and flag any assigned to me first); Schedule changes; Open questions. If the
  transcript is unclear or a name/date is ambiguous, write 'unclear in transcript' —
  do not guess owners or dates. I missed the meeting and will act on this without
  watching the recording."

*(xp: 40)*

### cop-2-6 — `quiz`: Why is Copilot ignoring my spreadsheet?
**Copilot in Excel is greyed out / unhelpful on a cost-tracking file a colleague keeps
on their desktop. Most likely fix?**
- Choices: `["Buy a higher Copilot tier", "Save the file to OneDrive/SharePoint with AutoSave on, and format the data as a table", "Shorten the file name", "Restart Excel to clear the AI cache"]`
- **answerIndex: 1**
- **Explanation:** Copilot in Excel expects the file to live on OneDrive or SharePoint
  with AutoSave on, and works best on data formatted as a proper table — a local
  desktop file is the classic stumbling block. [CITE: Microsoft — Format data for
  Copilot in Excel] "Buy a higher tier" is the tempting trap when a licensed feature
  misbehaves, but this is a file-location and formatting requirement, not a licensing
  gap. (Requirements like these change — check current Microsoft documentation when
  troubleshooting.)

*(xp: 20)*

---

# Lesson 3 — Is the seat worth it? (5 screens)

*The purchasing decision this pack exists to inform — and the judgment each tier
requires.*

### cop-3-1 — `lesson`: The seat-value equation
The paid seat is worth it when it saves enough time **on work only it can do** — the
Graph-grounded, in-app work from Lesson 2. Time saved in the free tier's lane (general
questions, web-grounded drafting) doesn't justify a license; the included Copilot Chat
already does that. [CITE: Microsoft — Copilot Chat included capabilities]

The method is plain arithmetic. Worked example, with deliberately illustrative
numbers: a coordination-heavy engineer saves 45 minutes a week via meeting recaps and
inbox catch-up. At a fully loaded cost of $80/hour, that's ~$60/week — roughly
$240/month against a per-seat price of [SEAT PRICE]. The break-even question for any
role is: *does this person lose at least [break-even hours] per month to work the
licensed features demonstrably speed up?*

Your numbers will differ — the method is the takeaway. Estimate honestly, pilot before
committing (screen cop-3-5), and re-run the math when prices or features change.

**Go deeper — the current price of a seat** *(optional, collapsed)*
> [SEAT PRICE — do not publish until research pins this. CITE: Microsoft 365 Copilot
> official pricing page, with access date.] Microsoft licenses Microsoft 365 Copilot
> as a paid per-user, per-month add-on on top of a qualifying Microsoft 365
> subscription. [CITE: Microsoft — M365 Copilot licensing requirements] Prices and
> bundling change and can vary by region, agreement, and term — this block is the
> single place in the pack a number belongs, and it must be re-verified against
> Microsoft's live pricing page before every client delivery. When the number changes,
> recompute the worked example's break-even on the previous screen; never patch one
> figure alone.

*(xp: 10 · factsVersion: 2026-07)*

### cop-3-2 — `lesson`: Role by role — who pays back first
Run the equation across roles and a pattern appears:

**Strong cases** — people whose day lives inside M365:
- **Meeting-heavy roles** (PMs, coordinators): recaps, catch-ups, action tracking.
- **Inbox-heavy roles** (managers, client leads): thread triage and drafting.
- **Document producers** (proposal writers, report authors): drafts from existing
  files, restructuring, tone passes.

**Weak cases** — people whose work Graph can't see:
- **Field-heavy roles** rarely at a desk or in Office apps.
- **Specialist-tool roles** whose real work lives in CAD, analysis, or scheduling
  software outside the tenant. Copilot can't ground in what Microsoft Graph doesn't
  hold.

The honest rule for a manager: buy seats where the *work already lives in M365*, not
uniformly across the org chart. A license adds nothing to work it can't see.

*(xp: 10)*

### cop-3-3 — `quiz`: Spending the pilot seats
**Your firm gets a handful of pilot licenses. Based on the seat-value logic, who's the
WEAKEST first pick?**
- Choices: `["A project coordinator in eight Teams meetings a week", "A site engineer who spends 90% of their day in CAD and field apps, rarely in Office", "A proposals manager drafting Word documents from prior project files daily", "A client-facing lead triaging a heavy Outlook inbox"]`
- **answerIndex: 1**
- **Explanation:** The site engineer — their work lives outside Microsoft 365, so
  Graph-grounded features have almost nothing to ground in; the free included tier
  covers their occasional general-AI needs. The trap is picking by seniority or by
  "who's most excited" — the coordinator, proposals manager, and client lead all do
  daily work in exactly the apps and content the license accelerates, which is what
  should drive seat allocation.

*(xp: 20)*

### cop-3-4 — `quiz`: Client contract, three destinations (go/no-go)
**A PM needs a summary of a client's confidential contract, stored on the project's
access-controlled SharePoint. Consider three moves: (A) paste it into consumer Copilot
on a personal account; (B) ask licensed M365 Copilot to summarize it in place; (C)
paste it into the work-account Copilot Chat. Which is right?**
- Choices: `["A — Copilot is Copilot, any tier works", "B — the licensed, Graph-grounded tier within company policy; then verify the summary", "None — client contracts can never touch any AI tool", "B or C are automatically fine because both carry enterprise protection"]`
- **answerIndex: 1**
- **Explanation:** B, within your company's policy. The licensed tier reads the
  contract *in place* under existing tenant permissions, with the work-tier
  protections — no training on your data, logged under compliance controls. [CITE:
  Microsoft — M365 Copilot privacy and EDP] A is the governance-module no-go:
  confidential terms into an unverified consumer tool. "Never any AI" is over-broad —
  the destination and tier determine the answer, per your governance training. The
  last option is the subtle trap: C *does* carry EDP with a work account, but pasting
  a confidential document is a bigger exposure decision than in-place grounding, and
  your firm's policy — not tier logic alone — governs it. And in every case: verify
  the summary before relying on it.

*(xp: 20)*

### cop-3-5 — `prompt-drill`: The pilot verdict memo
- `scenario`: "Your firm ran an 8-week Copilot pilot with 10 licensed users (fictional
  data throughout). You have rough notes: usage varied widely, meeting-heavy staff
  raved, two CAD-centric users barely opened it, and you logged rough
  time-saved-per-week estimates per person. Leadership wants a one-page
  recommendation on wider licensing. You'll draft it in Word — with Copilot's help."
- `instructions`: "Write the prompt you'd give Copilot in Word to turn your rough
  pilot notes into a one-page recommendation memo. Use placeholders or synthetic
  figures only. The memo must present the role-based pattern honestly — including the
  weak cases — and must not let Copilot inflate or invent results."
- `rubric`:
  - `{"dimension": "Context", "weight": 25, "strong": "States the audience (leadership deciding on licenses), the pilot's shape (8 weeks, 10 users), and points at the notes as the only source."}`
  - `{"dimension": "Constraints", "weight": 30, "strong": "Requires notes-only content: no invented statistics or testimonials, gaps marked 'not measured', and the weak results included, not smoothed away."}`
  - `{"dimension": "Format", "weight": 25, "strong": "Specifies the one-page shape: e.g. summary verdict, results by role group, costs vs estimated savings, recommendation with seat counts, risks/caveats."}`
  - `{"dimension": "Specificity", "weight": 20, "strong": "Asks for the recommendation in role-based terms (which roles get seats and why) rather than a blanket yes/no."}`
- `exampleStrongPrompt`: "Draft a one-page recommendation memo for our leadership team,
  who will decide whether to expand Microsoft 365 Copilot licensing after our 8-week,
  10-user pilot. Use ONLY the pilot notes below — do not invent numbers, quotes, or
  results; where something wasn't measured, write 'not measured'. Structure: (1)
  two-sentence verdict; (2) results by role group, including the two low-usage CAD
  users — do not downplay them; (3) estimated monthly time savings vs seat cost using
  [SEAT PRICE] as the per-seat figure; (4) recommendation as specific roles to license
  and roles to skip, with reasoning; (5) risks and caveats, including that savings
  estimates are self-reported. Neutral, factual tone; fits on one page. Notes: [paste
  synthetic pilot notes]."

*(xp: 40)*

---

## Coverage check (for authors / audit)
- **Lessons:** 3. **Screens:** 16 (L1: 5, L2: 6, L3: 5).
- **Screen kinds:** 8 `lesson` (4 with `goDeeper`), 5 `quiz` (incl. one go/no-go:
  cop-3-4), 3 `prompt-drill`. No `token-visualizer` (core-101 covers it).
- **Drills (3):** cop-2-4 (Outlook catch-up + reply — the stakeholder's "prompt Copilot
  to draft the email" drill), cop-2-5 (Teams meeting recap), cop-3-5 (pilot verdict
  memo — the commercial capstone). Each has a 3–4 dimension weighted rubric summing to
  100 and one example prompt.
- **Go deepers (4, all fast-rotting, all stamped `factsVersion: 2026-07`):** cop-1-1
  (product family), cop-1-2 (per-surface model roster incl. Claude; EU Data Boundary),
  cop-2-2 (Excel requirements / app capabilities), cop-3-1 (seat pricing —
  placeholder, research to pin).
- **Base screen XP:** 300 (8×10 + 5×20 + 3×40). With lesson-completion bonuses
  (+25 ×3), baseline available XP = **375** (manifest value); first-try quiz (+5) and
  drill-mastery (+15) bonuses are additional.
- **Pricing rule honored:** no license price stated as fact anywhere; the only price
  slot is the cop-3-1 `goDeeper` placeholder with a `[CITE]` for research; the worked
  example in cop-3-1's body uses `[SEAT PRICE]` and labeled-illustrative numbers only.
- **Governance consistency:** cop-1-3 / cop-1-4 / cop-1-5 / cop-3-4 use
  `governance-mini.md`'s audited framing (tier determines treatment; no-training vs
  retention distinction; treat unverified tools as public). The dossier's flagged gap
  on consumer-Copilot training/retention terms is respected — never asserted.

## Least-certain claims (priority for the copilot.md fact-sheet reconciliation)
1. **cop-2-3 — Copilot referencing features** ("attach or point to a specific file or
   meeting") and **grounded answers linking their sources** — believed correct from
   Microsoft's Copilot documentation, but the exact mechanism names and current
   behavior need pinning to a live Microsoft page.
2. **cop-1-1 — Copilot Chat "included at no extra per-seat cost"** — the dossier
   supports "included with M365 subscriptions"; the precise entitlement (which
   subscriptions qualify, what usage limits apply) shifts and must be pinned.
3. **cop-3-1 Go deeper — seat price and qualifying-subscription requirements** —
   deliberately left as a placeholder; research must supply number, source URL, and
   access date.
4. **cop-3-4 — option C reasoning** (pasting into work-account Copilot Chat as "bigger
   exposure than in-place grounding") — the EDP claim is audited; the *policy* framing
   is pedagogical judgment. Confirm it matches the client's actual policy stance
   before delivery.
5. **cop-2-2 Go deeper — PowerPoint draft-from-Word capability** — widely documented
   historically, but feature surfaces move; verify current behavior.
