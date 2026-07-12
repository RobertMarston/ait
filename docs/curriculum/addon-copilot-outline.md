# Add-on Pack Outline — Microsoft Copilot for M365 Shops

**Positioning.** A bundleable add-on for clients whose staff already live in Microsoft
365. Core 101 teaches the model landscape at a neutral, honest level and mentions
Copilot; this add-on goes deep on *using* Copilot where the work already happens —
Word, Excel, Outlook, Teams, PowerPoint. Sold as an upsell on top of Core 101
(`prerequisites: ["core-101"]`, `kind: addon`).

**Why separate.** Copilot is a product surface, not a base model — it wraps underlying
models (Microsoft uses OpenAI GPT and Anthropic Claude models, among others) and adds
retrieval over your organization's own files and mail via Microsoft Graph. [1][2]
Keeping it out of the core keeps the core vendor-neutral and lets M365 clients pay only
for the surface they use.

`factsVersion: 2026-07` — which underlying models Copilot uses is fast-changing; refresh
with the add-on's release cycle.

## Scope (1 page)

### Lesson A — What Copilot actually is
- Copilot = models + your M365 content + the app you're already in. What that means
  for answers grounded in your own documents. [1]
- The permission model: Copilot only sees what you can already see. It does not widen
  access. [1] The honest caveat: this is only as good as your org's permission hygiene —
  over-shared SharePoint content *will* surface. [1]
- Where your prompts and data go: the **Enterprise Data Protection (EDP)** commitments
  that apply — your prompts and files are not used to train the foundation models, but
  prompts and responses *are* logged and retained under your organization's compliance
  controls (audit, eDiscovery, Purview). [3] Boundary note: web queries sent from
  Copilot to Bing fall outside these terms, with Bing acting as a separate data
  controller. [3]

### Lesson B — Copilot in the daily apps

`factsVersion: 2026-07` — app capabilities and requirements change frequently.

- **Word:** draft, rewrite, summarize a long doc, adjust tone.
- **Excel:** ask questions of a table, suggest formulas, spot trends. Its requirements:
  works best on data formatted as a proper table, and the file must live on
  OneDrive/SharePoint with AutoSave on — in practice the bigger stumbling block. [4]
- **Outlook:** summarize a thread, draft a reply, catch up on what you missed.
- **Teams:** meeting recap, action items, "what did I miss".
- **PowerPoint:** draft a deck from a doc; the "check it before you present" habit.

### Lesson C — Prompting Copilot well
- The same craft from Core 201, adapted: point Copilot at the right file/thread; be
  explicit about scope ("just the last week"); verify grounded citations.
- 2–3 prompt drills scored against Context / Specificity / Verification rubrics.

### Lesson D — Judgment for Copilot
- Reinforces the governance mini-module in the M365 context: Copilot grounding does
  **not** remove your responsibility to check outputs. Microsoft's own words: responses
  "aren't guaranteed to be 100% factual ... users should still use their judgment." [1]
- Client-data and PII rules still apply even inside the tenant.

**Format.** 4 lessons, ~5 screens each, ≥3 prompt drills, 1 quiz per lesson. Industry
flavor stays neutral; pair with an elective for sector-specific examples.

---

**Sources:**
- [1] Microsoft — M365 Copilot privacy (architecture, Graph grounding, permissions, accuracy caveat): https://learn.microsoft.com/en-us/copilot/microsoft-365/microsoft-365-copilot-privacy
- [2] Microsoft — Copilot AI subprocessors (OpenAI GPT and Anthropic Claude models): https://learn.microsoft.com/en-us/microsoft-365/copilot/copilot-subprocessor-overview
- [3] Microsoft — Enterprise Data Protection for Microsoft 365 Copilot: https://learn.microsoft.com/en-us/microsoft-365/copilot/enterprise-data-protection
- [4] Microsoft — Format data for Copilot in Excel: https://support.microsoft.com/en-us/topic/format-data-for-copilot-in-excel-1604c8eb-57f1-4db1-8363-d53336228c65
