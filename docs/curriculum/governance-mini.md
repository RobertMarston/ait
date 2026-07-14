# Governance Mini-Module

> **STATUS: SUPERSEDED BY `module-301.md`.** All 11 screens below folded into Module
> 301 (Governance & Judgment) with audited wording and sources intact — see the reuse
> ledger in module-301's coverage check. This file remains the source-of-record for the
> round-1-audited originals; the mini retires from the catalog when `core-301` goes
> live (see `packs.md`). Do not edit content here — edit in module-301.

A slice of the eventual 301. Goal: give professionals the judgment to decide what may
and may not go into an AI tool, and to treat AI output with appropriate skepticism.
Ships early (inside 201 or standalone) so learners get judgment before the full 301.

**Learning objectives**
- Decide, for a given piece of information, whether it can go into a given AI tool.
- Recognize the three high-risk categories: client data, PII, and confidential terms.
- Treat AI output as a draft to verify, not a fact to trust — especially for numbers,
  citations, and anything load-bearing.

Structure: **2 framing lesson screens**, then **8 judgment-call scenarios** (each a
`quiz`-style go/no-go with a full explanation). One drill closes the module.

Citation note: drafting-phase `[CITE]` markers are resolved to numbered references with
per-screen **Sources** lists. Citations marked *(pending manual verification)* rest on
official pages that block automated fetching and must be browser-checked before
publication (stakeholder pre-publication checklist).

---

## Screen G-1 — `lesson`: The two questions to ask first

Before you paste anything into an AI tool, ask two questions:

1. **"Where does this text go, and who controls it?"** A tool your company has a
   business agreement with is different from a free public chatbot. Enterprise
   agreements can restrict how your inputs are stored and whether they train future
   models; consumer tiers often make different promises. [1][2][3][4][5]

2. **"Would I be comfortable if this appeared outside the company?"** If the answer is
   no, treat the tool as public until you've confirmed otherwise.

These two questions catch most bad decisions before they happen. The rest of this
module is practice applying them.

*(xp: 10)*

**Sources:**
- [1] Anthropic — Updates to consumer terms (consumer training setting; retention split): https://www.anthropic.com/news/updates-to-our-consumer-terms
- [2] Anthropic — Is my data used for model training? (commercial no-training default): https://privacy.claude.com/en/articles/7996868-is-my-data-used-for-model-training
- [3] OpenAI — How we use your data (API/Enterprise not used for training): https://developers.openai.com/api/docs/guides/your-data ; OpenAI — Enterprise privacy: https://openai.com/enterprise-privacy/ *(pending manual verification)*
- [4] Google — Gemini Apps privacy ("Keep Activity" and training) https://support.google.com/gemini/answer/13594961 ; Google Workspace generative-AI privacy hub: https://knowledge.workspace.google.com/admin/generative-ai/generative-ai-in-google-workspace-privacy-hub
- [5] Microsoft — Enterprise Data Protection for Copilot (no training on work data): https://learn.microsoft.com/en-us/microsoft-365/copilot/enterprise-data-protection

## Screen G-2 — `lesson`: The three categories to protect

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

---

## Scenarios

Each scenario is a `quiz` with a go / no-go decision and an explanation. Format:
`question`, `choices`, `answerIndex`, `explanation`, `xp: 20`.

### G-3 — Contract into a public chatbot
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

### G-4 — Approved enterprise tool, same contract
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

### G-5 — Résumés for screening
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

### G-6 — Your own draft email
**You want help rewording a routine internal email you wrote — no client data, no PII
beyond your own name. Go or no-go?**
- Choices: `["No-go — all AI use needs approval", "Go — it's your own low-sensitivity content", "No-go — email is always confidential", "Go only after legal review"]`
- **answerIndex: 1**
- **Explanation:** Go. This is low-sensitivity content you own. Governance is about
  protecting the three risk categories, not banning all use — treating every action as
  forbidden trains people to ignore the rules entirely. Sensible defaults keep the real
  guardrails credible.

*(xp: 20)*

### G-7 — Confidential design photo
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

### G-8 — Public data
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

### G-9 — Trusting a cited figure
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

### G-10 — Colleague's health info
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

---

## Screen G-11 — `prompt-drill`: Redact-then-ask

**Scenario:** You have a genuinely useful task for an AI — restructuring a project
status update — but the raw text contains a client's name, a confidential budget
figure, and a colleague's personal phone number.

**Instructions:** Write a prompt that gets the restructuring help you need *without*
exposing any of the three protected categories. Replace protected items with neutral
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

*Facilitator footnote (optional, from the audit): the Anthropic consumer-terms change of
2025-08-28 is a live example that consumer-tier policies flip — a useful anecdote when a
learner asks "why can't we just remember which tools are safe?"
Source: https://www.anthropic.com/news/updates-to-our-consumer-terms*
