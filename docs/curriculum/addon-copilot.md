# Add-on Pack — Microsoft Copilot: Free Tier vs the Paid Seat

> **STATUS: CONTENT-FINAL — round-5 citation audit complete** (23/25 supported + 2
> directed revisions applied). All drafting-phase `[CITE: ...]` markers (that literal
> string is the convention example) are resolved to numbered per-screen Sources,
> reconciled against `docs/research/copilot.md` and dossier §4.4/§4.4a/§6.8. Sources
> tagged *(pending manual verification)* are on the E4 browser-check list.
>
> **VOLATILITY WARNING: this is the fastest-rotting pack in the catalog.** It teaches a
> living commercial product — Microsoft renames Copilot products, changes which models
> power them, and moves feature lists and prices frequently. All pricing and per-app
> feature lists live **only in `goDeeper` blocks with `factsVersion` stamps**, never in
> core bodies. Refresh cadence: **monthly per copilot.md; re-verify before every client
> delivery.** Pack-wide `factsVersion: 2026-07`. Diary dates: **2026-08-01** (Copilot
> Pro subscriptions stop renewing), **2026-09-30** (Business add-on $18 promo ends →
> $21).
>
> **Prices live only in the cop-3-1 Go deeper** — a verified segmented table with
> per-source access dates. The worked example names its tier explicitly. When any
> price changes, recompute the break-even; never patch one figure alone.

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
public. **Round-5 update (E9, PM-adopted):** the dossier's former gap on consumer
Copilot is closed with an official source — the pack now teaches the consumer-training
delta explicitly (cop-1-3, cop-1-4): consumer conversations train Microsoft's models by
default (opt-out available); an Entra work-account sign-in flips training off
automatically. Guarded by the monthly refresh.

---

# Lesson 1 — The two Copilots (5 screens)

*Same brand name, very different products. Knowing which one you're typing into is the
whole game.*

### cop-1-1 — `lesson`: "Copilot" is several products, not one
Microsoft ships multiple distinct products under the Copilot name. [1] At work, two
matter:

- **Microsoft 365 Copilot Chat** — a web-grounded AI chat **included with eligible
  Microsoft 365 business and enterprise subscriptions** at no extra per-seat cost (some
  features have usage limits). When you're signed in with your work (Entra ID) account,
  it gets enterprise data protection automatically. [1][2]
- **Microsoft 365 Copilot** — a **paid add-on license** that embeds in Word, Excel,
  Outlook, Teams, and PowerPoint, and grounds its answers in *your organization's own*
  mail, files, and meetings via Microsoft Graph. [3]

There's also a **consumer Copilot** on personal Microsoft accounts — a separate product
outside workplace protections. [1][4]

This pack's question: what does the included tier already give you, and what exactly
does the paid seat add?

**Go deeper — the wider Copilot family** *(optional, collapsed)*
> Beyond the two workplace tiers, the brand also covers **GitHub Copilot** (coding
> assistant), **Security Copilot** (for security teams), and **Copilot Studio** (a
> low-code builder for custom agents). [5] None of these come with the M365 Copilot
> seat — each is licensed separately. One honest wrinkle: some agents inside the *free*
> Copilot Chat bill separately through metered Copilot Studio consumption — they're off
> by default, but "included" has a metered edge. [1] On the consumer side, the paid
> tier is now **Microsoft 365 Premium** ($19.99/mo), which replaced the discontinued
> Copilot Pro — existing Pro subscriptions stop renewing after 2026-08-01. [6] If a
> vendor or colleague says "we have Copilot," the professional follow-up is: *which
> one, on which account?* The rest of this pack gives you the vocabulary to ask that
> precisely.

*(xp: 10 · factsVersion: 2026-07)*

**Sources:**
- [1] Microsoft — Copilot FAQ (the three-way product split; Chat inclusion; metered Copilot Studio agents, off by default): https://learn.microsoft.com/en-us/copilot/faq
- [2] Microsoft — M365 Copilot pricing page (Chat included for "eligible Microsoft 365 business and enterprise customers"): https://www.microsoft.com/en-us/microsoft-365/copilot/pricing ; Standard vs Priority access usage limits: https://support.microsoft.com/topic/standard-versus-priority-access-in-microsoft-365-copilot-chat-12c8d9f8-db32-4f99-8ebe-d8d85879137f
- [3] Microsoft — M365 Copilot enterprise page (paid per-user license): https://www.microsoft.com/en-us/microsoft-365/copilot/enterprise ; M365 Copilot privacy (Graph grounding): https://learn.microsoft.com/en-us/copilot/microsoft-365/microsoft-365-copilot-privacy
- [4] Microsoft — Copilot privacy FAQ (consumer product): https://support.microsoft.com/en-us/microsoft-copilot/privacy-faq-for-microsoft-copilot
- [5] Microsoft — Which Copilot for your organization: https://learn.microsoft.com/en-us/microsoft-365/copilot/which-copilot-for-your-organization
- [6] Microsoft — Microsoft 365 Premium product page: https://www.microsoft.com/en-us/microsoft-365/p/microsoft-365-Premium/cfq7ttc11z3q ; launch announcement: https://www.microsoft.com/en-us/microsoft-365/blog/2025/10/01/meet-microsoft-365-premium-your-ai-and-productivity-powerhouse/ *(the 2026-08-01 Pro non-renewal date is pending manual verification)*

### cop-1-2 — `lesson`: What's under the hood (it isn't one secret model)
Recall from core-101: Copilot is an *assistant product*, not a base model. Microsoft's
own documentation lists **multiple vendors' models** powering Microsoft 365 Copilot —
OpenAI GPT models via Azure, and **Anthropic Claude models** — operating as formally
contracted subprocessors under Microsoft's Data Protection Addendum. [1] Microsoft also
notes the underlying models are regularly updated. [2]

The practical takeaway: Copilot's value isn't a secret superior engine. It's the
**integration** — the same class of frontier models you've already learned about, wired
into your apps and your organization's data, under enterprise contracts. That's what
you'd be paying for, which is why the rest of this pack focuses on the wiring, not the
engine.

**Go deeper — which model answers you, today** *(optional, collapsed)*
> As of this stamp: Claude models are selectable or active in specific surfaces —
> Microsoft documents them in the Researcher agent, Copilot in Excel, and Copilot
> Cowork — alongside Azure-hosted GPT models elsewhere. [1] One compliance nuance your
> IT team may care about: Microsoft notes Anthropic-subprocessor models are currently
> excluded from the EU Data Boundary. [1][2]
> This roster changes faster than any other fact in this pack — treat this block as a
> snapshot, never as current truth.

*(xp: 10 · factsVersion: 2026-07)*

**Sources:**
- [1] Microsoft — Copilot AI subprocessors (multi-vendor roster; per-surface Claude availability; EU Data Boundary note): https://learn.microsoft.com/en-us/microsoft-365/copilot/copilot-subprocessor-overview
- [2] Microsoft — M365 Copilot privacy (models regularly updated; subprocessor pointers): https://learn.microsoft.com/en-us/copilot/microsoft-365/microsoft-365-copilot-privacy

### cop-1-3 — `lesson`: Where your words go, tier by tier
The tier you're typing into determines what happens to what you type — the same rule
you learned in the governance module, applied to one brand:

- **Work tiers (Copilot Chat with a work account, and the paid M365 Copilot):** your
  prompts, responses, and any Graph-accessed data are **not used to train** the
  foundation models. [1] But "not trained on" is not "not stored": prompts and
  responses **are logged and retained** under your organization's compliance controls —
  audit, eDiscovery, retention policies. [2]
- **Boundary case:** when Copilot sends a web query, that query goes to Bing as a
  **separate data controller**, outside the enterprise agreement. [2]
- **Consumer Copilot (personal account):** Microsoft uses consumer conversations for
  **AI training by default** (an opt-out exists) — and signing in with an Entra work
  account automatically excludes you from training, license or no license. [3] Per
  your governance training: treat the personal account as public until verified.

*(xp: 10)*

**Sources:**
- [1] Microsoft — M365 Copilot privacy (no-training commitment): https://learn.microsoft.com/en-us/copilot/microsoft-365/microsoft-365-copilot-privacy
- [2] Microsoft — Enterprise Data Protection for Copilot (logging/retention; Bing as separate controller): https://learn.microsoft.com/en-us/microsoft-365/copilot/enterprise-data-protection
- [3] Microsoft — Copilot privacy FAQ (consumer conversations used for AI training; opt-out; Entra ID accounts automatically excluded): https://support.microsoft.com/en-us/microsoft-copilot/privacy-faq-for-microsoft-copilot ; privacy controls: https://support.microsoft.com/en-us/microsoft-copilot/microsoft-copilot-privacy-controls

### cop-1-4 — `quiz`: Which Copilot is this?
**An engineer at home opens copilot.microsoft.com on a personal laptop, signed in with
a personal Microsoft account, and pastes an internal project schedule to get a summary.
Which protection applies?**
- Choices: `["Enterprise Data Protection — it's still Copilot", "None of the workplace protections — that's the consumer product on a personal account", "Protection applies because the content is work-related", "Protection applies if they delete the chat afterward"]`
- **answerIndex: 1**
- **Explanation:** The protections follow the **account and product tier**, not the
  brand name or the content. Signed in with a personal account, this is consumer
  Copilot — a separate product outside Enterprise Data Protection. [1] In fact, the
  same product trains on the personal account's conversations by default — the Entra
  sign-in is what flips it off. [2] The trap is the first answer: same name, different
  product. Signed into the same site with a work account, the included Copilot Chat
  tier with EDP would apply — which is exactly why "which account am I signed into?"
  is the first thing to check.

*(xp: 20)*

**Sources:**
- [1] Microsoft — Enterprise Data Protection for Copilot (EDP via work/school Entra ID sign-in): https://learn.microsoft.com/en-us/microsoft-365/copilot/enterprise-data-protection
- [2] Microsoft — Copilot privacy FAQ (consumer training default; Entra accounts automatically excluded): https://support.microsoft.com/en-us/microsoft-copilot/privacy-faq-for-microsoft-copilot

### cop-1-5 — `quiz`: "Not trained on" vs "not stored"
**A colleague says: "Copilot doesn't save our prompts — Microsoft says our data isn't
used, so nobody can see what I asked it." What's the accurate correction?**
- Choices: `["They're right — work prompts vanish after each session", "Prompts aren't used to train the models, but they ARE logged and retained under company compliance controls", "Everything typed into Copilot trains the models", "Only prompts containing files are stored"]`
- **answerIndex: 1**
- **Explanation:** Two different promises. Microsoft commits that work-tier prompts and
  responses aren't used to **train** foundation models — and separately documents that
  they **are** logged and retained under the organization's compliance controls (audit,
  eDiscovery). [1] The "vanish after each session" belief is a leftover from an older
  product era and is the tempting trap — it's superseded. Practically: your Copilot use
  at work is appropriate to the tier, but it isn't invisible, and that traceability is
  a governance feature, not a bug.

*(xp: 20)*

**Sources:**
- [1] Microsoft — Enterprise Data Protection for Copilot (no-training commitment and logging/retention under compliance controls): https://learn.microsoft.com/en-us/microsoft-365/copilot/enterprise-data-protection

---

# Lesson 2 — The licensed Copilot at work (6 screens)

*What the paid seat actually does all day — and how to prompt a grounded assistant.*

### cop-2-1 — `lesson`: Graph grounding — it can see what you can see
The paid seat's defining feature: answers **anchored in your organization's own
content** — your mail, calendar, meetings, and files — retrieved via Microsoft Graph.
[1] Ask "what did I commit to this week?" and it reads *your* actual threads and
meetings, not the open web.

The permission model matters just as much: Copilot only surfaces content you already
have **at least view permission** for. It does not widen your access. [1]

The honest caveat: that guarantee is only as good as your organization's permission
hygiene. A sensitive file overshared to "everyone" years ago was always technically
visible — Copilot makes it *findable*, surfacing it in a fluent answer. The tool didn't
create the exposure; it revealed it. Expect your IT team to care about this before a
rollout, and mention it if you see it.

*(xp: 10)*

**Sources:**
- [1] Microsoft — M365 Copilot privacy (Graph grounding; "only surfaces organizational data to which individual users have at least view permissions"): https://learn.microsoft.com/en-us/copilot/microsoft-365/microsoft-365-copilot-privacy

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
> table**. [1] A local `.xlsx` on
> your desktop is the most common reason Copilot appears greyed-out or unhelpful.
> PowerPoint can draft a deck from a Word document (best under 24 MB; review every
> slide before presenting). [2] App capabilities and requirements on this
> screen change frequently; re-verify against Microsoft's current documentation before
> teaching or troubleshooting from this list.

*(xp: 10 · factsVersion: 2026-07)*

**Sources:**
- [1] Microsoft — Format data for Copilot in Excel (table format; OneDrive/SharePoint + AutoSave): https://support.microsoft.com/en-us/topic/format-data-for-copilot-in-excel-1604c8eb-57f1-4db1-8363-d53336228c65
- [2] Microsoft — Create a new presentation with Copilot in PowerPoint ("Create presentation from file"; Word docs <24 MB; human review required): https://support.microsoft.com/en-us/powerpoint/copilot/create-a-new-presentation-with-copilot-in-powerpoint *(pending manual verification)*

### cop-2-3 — `lesson`: Prompting Copilot — 201 skills, one new twist
Everything from Prompting Craft transfers: state the task, give context, set format
and constraints, iterate. What's new with a *grounded* assistant is that context
includes **pointing at the right source**:

- **Name the source.** "Summarize [the specific document / this thread / yesterday's
  design review]" beats "summarize the project." Copilot's referencing features let
  you attach or point to a specific file or meeting. [1][2]
- **Scope explicitly.** "Emails from the last two weeks about the pump procurement" —
  otherwise it decides scope for you.
- **Verify via its citations.** Grounded answers typically link the source documents
  they drew from. [3][4]
  Click through before you rely on or forward anything — grounding reduces guessing;
  it doesn't guarantee correctness.

*(xp: 10)*

**Sources:**
- [1] Microsoft 365 Insider blog — Expanding reference capabilities with Microsoft 365 Copilot in Word: https://techcommunity.microsoft.com/blog/microsoft365insiderblog/expanding-reference-capabilities-with-microsoft-365-copilot-in-word/4406054 *(pending manual verification)*
- [2] Microsoft — Get started with prompts in Microsoft 365 Copilot Chat (referencing files/meetings/people): https://support.microsoft.com/en-us/topic/get-started-with-prompts-in-microsoft-365-copilot-chat-1eb6ad6b-3ccc-48aa-b788-47955e053b20 *(pending manual verification)*
- [3] Microsoft — M365 Copilot privacy (stored interactions include "citations to any information used to ground Copilot's response"): https://learn.microsoft.com/en-us/copilot/microsoft-365/microsoft-365-copilot-privacy
- [4] Microsoft — Copilot FAQ (responses provide linked citations): https://learn.microsoft.com/en-us/copilot/faq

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
  desktop file is the classic stumbling block. [1] "Buy a higher tier" is the tempting
  trap when a licensed feature misbehaves, but this is a file-location and formatting
  requirement, not a licensing gap. (Requirements like these change — check current
  Microsoft documentation when troubleshooting.)

*(xp: 20)*

**Sources:**
- [1] Microsoft — Format data for Copilot in Excel: https://support.microsoft.com/en-us/topic/format-data-for-copilot-in-excel-1604c8eb-57f1-4db1-8363-d53336228c65

---

# Lesson 3 — Is the seat worth it? (5 screens)

*The purchasing decision this pack exists to inform — and the judgment each tier
requires.*

### cop-3-1 — `lesson`: The seat-value equation
The paid seat is worth it when it saves enough time **on work only it can do** — the
Graph-grounded, in-app work from Lesson 2. Time saved in the free tier's lane (general
questions, web-grounded drafting) doesn't justify a license; the included Copilot Chat
already does that. [1]

The method is plain arithmetic. Worked example: a coordination-heavy engineer saves 45
minutes a week via meeting recaps and inbox catch-up. At a fully loaded cost of
$80/hour, that's ~$60/week — roughly $240/month against a **$30/month enterprise seat**
(list price, verified 2026-07-14; full segmented pricing in the Go deeper). [2]
Break-even at that price: about **23 minutes per month of genuinely licensed-feature
time savings** ($30 ÷ $80 ≈ 0.38 h). At the Business add-on price ($21), about **16
minutes**. The break-even question for any role: *does this person lose at least that
much time per month to work the licensed features demonstrably speed up?*

Your numbers will differ — the method is the takeaway. Estimate honestly, pilot before
committing (screen cop-3-5), and re-run the math when prices or features change.

**Go deeper — the current price of a seat** *(optional, collapsed)*
> Verified segmented pricing (annual commitment; access dates per source):
>
> | Segment | Price |
> |---|---|
> | Enterprise | **$30.00/user/mo** ($31.50 if billed monthly) |
> | Business (SMB add-on) | **$21.00/user/mo** — promo **$18.00** through 2026-09-30 ($25.20 monthly-billed) |
> | Bundles (exist) | Business Premium w/ Copilot $32.00; Business Standard w/ Copilot $23.50 |
>
> [2][3][4] Microsoft licenses Microsoft 365 Copilot as a paid per-user, per-month
> add-on on top of a qualifying Microsoft 365 subscription. [2] Prices and bundling
> change and can vary by region, agreement, and term — this block is the single place
> in the pack a number belongs, and it must be re-verified against Microsoft's live
> pricing page before every client delivery. Diary: **2026-09-30**, the SMB promo
> ends. When any number changes, recompute the worked example's break-even on this
> screen; never patch one figure alone.

*(xp: 10 · factsVersion: 2026-07)*

**Sources:**
- [1] Microsoft — Copilot FAQ (Copilot Chat included capabilities): https://learn.microsoft.com/en-us/copilot/faq
- [2] Microsoft — Microsoft 365 Copilot enterprise page ($30/user/mo annual; licensing requirement): https://www.microsoft.com/en-us/microsoft-365/copilot/enterprise *(accessed 2026-07-14)*
- [3] Microsoft — Microsoft 365 Copilot business page (Business add-on $21; promo $18 to 2026-09-30): https://www.microsoft.com/en-us/microsoft-365/copilot/business *(accessed 2026-07-12)*
- [4] Microsoft — Microsoft 365 Copilot pricing page (segments and bundles): https://www.microsoft.com/en-us/microsoft-365/copilot/pricing *(accessed 2026-07-14)*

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
  protections — no training on your data, logged under compliance controls. [1][2]
  A is the governance-module no-go: confidential terms into an unverified consumer
  tool. "Never any AI" is over-broad — the destination and tier determine the answer,
  per your governance training. The last option is the subtle trap: C *does* carry EDP
  with a work account, but pasting creates a **copy outside the contract's
  access-controlled home** (uploads land in the user's OneDrive; chat content persists
  under chat retention) — the licensed tier reads it in place, under the document's
  own permissions. [1][2] That makes C a bigger exposure decision, and your firm's
  policy — not tier logic alone — governs it. And in every case: verify the summary
  before relying on it.

*(xp: 20)*

**Sources:**
- [1] Microsoft — M365 Copilot privacy (permission-trimmed Graph grounding): https://learn.microsoft.com/en-us/copilot/microsoft-365/microsoft-365-copilot-privacy
- [2] Microsoft — Copilot FAQ (uploaded files stored in the user's OneDrive) + Enterprise Data Protection (retention under compliance controls): https://learn.microsoft.com/en-us/copilot/faq ; https://learn.microsoft.com/en-us/microsoft-365/copilot/enterprise-data-protection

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
  [SEAT PRICE — the enterprise-tier figure from cop-3-1's Go deeper, re-verified at
  delivery] as the per-seat figure; (4) recommendation as specific roles to license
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
- **Pricing rule honored (round-5 state):** prices appear only in the cop-3-1
  `goDeeper` — the verified segmented table (enterprise $30 / business $21 with $18
  promo to 2026-09-30 / bundles), with per-source access dates. The cop-3-1 body's
  worked example names its tier explicitly (enterprise $30, verified 2026-07-14;
  break-even ≈ 23 min/month at $80/h, ≈ 16 min at the SMB price); cop-3-5's
  placeholder points at the same labeled tier.
- **Governance consistency:** cop-1-3 / cop-1-4 / cop-1-5 / cop-3-4 use
  `governance-mini.md`'s audited framing (tier determines treatment; no-training vs
  retention distinction; treat unverified tools as public). The dossier's flagged gap
  on consumer-Copilot training/retention terms is respected — never asserted.

## Least-certain claims (as flagged at draft time)

*Round-5 resolution note: items 1, 2, 3, and 5 were resolved by the copilot.md audit —
sources now sit on the respective screens (item 1 and item 5 carry pending-manual-
verification tags per E4). Item 4 remains what it always was: a delivery-time check
against the client's actual policy, not an audit item.*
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
