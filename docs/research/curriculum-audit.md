# Curriculum Citation Audit — [CITE] Marker Resolution

**Auditor:** Research & Validation. **Audit date:** 2026-07-12. **Basis:** `C:\ait\docs\research\dossier.md` (dossier section IDs referenced as §n.n) plus sources fetched during this audit and added to the dossier.

**Inventory note:** grep found 48 `[CITE:` occurrences across the five files. Three are authoring-template examples, not claims (module-101.md line 18 `[CITE: ...]`; content-model.md lines 44 and 162). **45 substantive markers audited below.** Verdicts: SUPPORTED / NEEDS REVISION / UNSUPPORTED / CONTESTED.

---

## module-101.md (28 markers)

### M1 — 101-1-1 (line 27)
- **Claim:** "large language models generate text by predicting the next token given the preceding tokens"
- **Verdict: SUPPORTED.** §1.1, §1.2. Sources: https://cset.georgetown.edu/article/the-surprising-power-of-next-word-prediction-large-language-models-explained-part-1/ ; https://www.anthropic.com/research/tracing-thoughts-language-model

### M2 — 101-1-2 (line 41)
- **Claim:** "LLMs are trained on large text corpora using next-token prediction with gradient-based optimization"
- **Verdict: SUPPORTED.** §1.3 (CSET explainer describes guess-check-update via backpropagation). Source: CSET URL above. The lesson's plain-language rendering ("adjusting itself each time it was wrong") is accurate.

### M3 — 101-1-2 (line 47)
- **Claim:** "LLMs have a training-data cutoff date after which they lack built-in knowledge"
- **Verdict: SUPPORTED.** §4.1 (Anthropic publishes per-model "reliable knowledge cutoff" and "training data cutoff"). Source: https://platform.claude.com/docs/en/about-claude/models/overview

### M4 — 101-1-3 (line 57)
- **Claim:** "LLMs can generate confident but factually incorrect output, commonly called hallucination"
- **Verdict: SUPPORTED.** §1.5 (OpenAI research: hallucinations "arise through natural statistical pressures" of training). Source: https://arxiv.org/abs/2509.04664. The lesson's "not a bug you can fully switch off — a direct result of how prediction works" matches the paper's thesis precisely.

### M5 — 101-1-6 (line 100)
- **Claim:** "LLMs can fabricate citations that appear authentic"
- **Verdict: SUPPORTED.** §1.6a — canonical documented case: Mata v. Avianca (S.D.N.Y. 2023), $5,000 sanctions for a ChatGPT-fabricated brief. Sources: https://www.law.berkeley.edu/wp-content/uploads/archive/2025/12/Mata-v-Avianca-Inc.pdf ; https://www.cnn.com/2023/05/27/business/chat-gpt-avianca-mata-lawyers. Optional enrichment: the case makes a memorable one-line example for this screen.

### M6 — 101-2-1 (line 112)
- **Claim:** "tokenizers split text into subword units; common words are often single tokens while rarer words split into multiple tokens"
- **Verdict: SUPPORTED.** §2.1, §2.5. Sources: https://platform.claude.com/docs/en/about-claude/pricing (FAQ) ; https://help.openai.com/en/articles/4936856-what-are-tokens-and-how-to-count-them (note: OpenAI page 403s to automated fetch; snippet-corroborated — browser-verify before ship).

### M7 — 101-2-1 (line 115) — **stakeholder-flagged item (1)**
- **Claim:** "for typical English text, one token corresponds to roughly 4 characters or about 0.75 words"
- **Verdict: SUPPORTED** — this is near-verbatim official language from both major providers. Anthropic: "1 token is approximately 4 characters or 0.75 words in English" (https://platform.claude.com/docs/en/about-claude/pricing, directly fetched); OpenAI: same figures (help URL above, snippet-corroborated). The lesson's "~100 words ≈ ~130 tokens" is arithmetically consistent (100/0.75 ≈ 133).
- **Tightening (recommended):** add one clause: the ratio varies by model and language — newer Claude models use a tokenizer producing ~30% more tokens for the same text than earlier ones (§2.4, same pricing page). This also underwrites the token-visualizer teaching points ("usually more tokens than words" — consistent with 0.75 words/token) and the content-model build requirement (see M44). Teach the ratio as "rule of thumb for English, varies by model," never as a constant.

### M8 — 101-2-3 (line 137, first marker)
- **Claim:** "major AI providers bill per token and price input and output tokens separately"
- **Verdict: SUPPORTED.** §2.2, §2.5, §4.3. Sources: https://platform.claude.com/docs/en/about-claude/pricing ; https://developers.openai.com/api/docs/pricing ; https://ai.google.dev/gemini-api/docs/pricing (all directly fetched).

### M9 — 101-2-3 (line 137, second marker) — **stakeholder-flagged item (2)**
- **Claim:** "for major providers, output tokens are typically priced higher per token than input tokens"
- **Verdict: SUPPORTED** — and stronger than "typically": it holds for every current frontier model at all three API providers as of 2026-07-11/12. Anthropic: 5x (e.g. Opus 4.8 $5/$25). OpenAI: 6x (gpt-5.6-sol $5/$30). Google: 6x (Gemini 3.5 Flash $1.50/$9.00). Same three pricing URLs as M9. Suggested tightened wording: "output tokens cost several times more than input tokens (currently ~5–6x at the major providers)." Volatility: the multiple is FAST-CHANGING; the direction (output > input) has been stable across generations.

### M10 — 101-2-4 (line 155)
- **Claim:** "in multi-turn chats, prior conversation is typically resent as input tokens on each request"
- **Verdict: SUPPORTED.** §3.1 — Anthropic: each turn's "input phase contains all previous conversation history plus the current user message"; progressive token accumulation. Source: https://platform.claude.com/docs/en/build-with-claude/context-windows. Nuance (optional, don't overload the screen): prompt caching can cut the *price* of resent history ~90% (§2.3), but the tokens still count — the lesson's cost intuition stands.

### M11 — 101-2-6 (line 179)
- **Claim:** "providers count input tokens including pasted documents, typically far exceeding a short summary's output tokens"
- **Verdict: SUPPORTED.** §3.1 (everything in the request counts as input, including documents) + pricing pages for the input/output split. Source: https://platform.claude.com/docs/en/build-with-claude/context-windows. The comparative ("far exceeding") is arithmetic given a long report vs a one-line summary.

### M12 — 101-3-1 (line 190)
- **Claim:** "a context window is the maximum number of tokens a model can process in a single request, covering prompt, inputs, and output together"
- **Verdict: SUPPORTED.** §3.1 — near-verbatim from Anthropic: "all the text a language model can reference when generating a response, including the response itself." Source: https://platform.claude.com/docs/en/build-with-claude/context-windows

### M13 — 101-3-2 (line 203)
- **Claim:** "content exceeding the context window is not available to the model; long conversations can lose earliest turns"
- **Verdict: SUPPORTED**, with a precision note. First half: directly supported (§3.1). Second half: supported for chat products — Anthropic documents that "chat interfaces such as claude.ai can manage the context window on a rolling 'first in, first out' basis" (same URL). Precision note for the author: behavior varies by surface — raw API calls *error* on overflow rather than silently dropping, and some products *summarize/compact* rather than drop. The lesson's advice (restate important early details) is correct in all three cases; suggested hedge already present ("can fall off").

### M14 — 101-3-3 (line 220)
- **Claim:** "current leading models offer context windows up to approximately 1 million tokens"
- **Verdict: SUPPORTED.** §3.3–3.6: Claude Fable 5/Opus 4.8/Sonnet 5 = 1M (official); OpenAI GPT-5.6 family ≈ 1.05M (official); Gemini 3 = 1M input (official). Sources: https://platform.claude.com/docs/en/about-claude/models/overview ; https://developers.openai.com/api/docs/models ; https://ai.google.dev/gemini-api/docs/gemini-3. FAST-CHANGING — quarterly refresh; version-stamp this screen.

### M15 — 101-3-3 (line 222)
- **Claim:** "models can attend less reliably to information located in the middle of very long inputs ('lost in the middle' effect)"
- **Verdict: SUPPORTED.** §3.6a: Liu et al. 2023 (TACL) — "performance is often highest when relevant information occurs at the beginning or end of the input context, and significantly degrades when models must access relevant information in the middle." Source: https://arxiv.org/abs/2307.03172. Corroborated by Anthropic's current "context rot" guidance (§3.2, https://platform.claude.com/docs/en/build-with-claude/context-windows). Note: the paper studied 2023-era models; newer models mitigate but Anthropic still documents degradation — the lesson's hedged wording ("can pay less attention") is exactly right.

### M16 — 101-3-5 (line 249)
- **Claim:** "content beyond the context window is not available to the model"
- **Verdict: SUPPORTED.** Same basis as M13.

### M17 — 101-4-1 (line 267)
- **Claim:** "Microsoft Copilot is an assistant built on top of large language models and integrated with Microsoft 365"
- **Verdict: SUPPORTED.** §4.4, §4.4a. Sources: https://learn.microsoft.com/en-us/copilot/microsoft-365/microsoft-365-copilot-privacy (ms.date 2026-07-09: Copilot coordinates "LLMs + Microsoft Graph content + M365 apps") ; https://learn.microsoft.com/en-us/microsoft-365/copilot/which-copilot-for-your-organization. **Enrichment (see escalation E1):** "large language models" plural is officially confirmed and worth making explicit — M365 Copilot runs Azure OpenAI GPT models *and* Anthropic Claude models (https://learn.microsoft.com/en-us/microsoft-365/copilot/copilot-subprocessor-overview).

### M18 — 101-4-1 (line 269)
- **Claim:** "Anthropic (Claude), OpenAI (GPT), Google (Gemini), and Microsoft (Copilot) are the major providers/model families in common professional use"
- **Verdict: SUPPORTED** as orientation framing, with tightening. Each is individually sourced (§4.1–4.4); their joint dominance in professional tooling is corroborated by GitHub Copilot's model picker offering exactly OpenAI + Anthropic + Google models (https://docs.github.com/en/copilot/reference/ai-models/supported-models). **Tightening:** avoid implying a measured market-share ranking; "the providers you'll most often meet at work" is defensible, "the major providers" as an exhaustive list is not (Meta, xAI, Mistral exist — §4.5–4.6). The lesson's "a small number of model families from a few providers" framing is fine.

### M19 — 101-4-2 (line 278) — **stakeholder-flagged item (3)**
- **Claim:** "Claude models are noted for strengths in writing, reasoning, long-context tasks, and coding"
- **Verdict: SUPPORTED as provider positioning — label it.** Anthropic's own docs claim "top-tier results in reasoning, coding, multilingual tasks, long-context handling, honesty, and image processing" and position the lineup for agentic coding/enterprise work/long-running agents; "engaging, rich, human-like" responses covers the writing claim. Source: https://platform.claude.com/docs/en/about-claude/models/overview. **Required labeling:** these are the vendor's claims, not independent benchmarks (dossier §4.7). Suggested wording: "Anthropic positions Claude for ... and it is widely used for ..." No independent benchmark was verified in this pass — if the team wants third-party rankings, that is a separate research task (see escalation E2).

### M20 — 101-4-2 (line 279)
- **Claim:** "Anthropic positions Claude around safety and steerability"
- **Verdict: SUPPORTED.** §4.1a — Anthropic's own language: "reliable, interpretable, and steerable AI systems"; "AI safety as a systematic science"; Public Benefit Corporation for "the responsible development and maintenance of advanced AI for the long-term benefit of humanity." Source: https://www.anthropic.com/company (directly fetched). Correctly framed as positioning in the lesson ("Anthropic emphasizes ... as design goals").

### M21 — 101-4-2 (line 282)
- **Claim:** "recent Claude models offer context windows up to approximately 1 million tokens"
- **Verdict: SUPPORTED**, with tightening. Fable 5, Opus 4.8, Sonnet 5: 1M official; but Haiku 4.5 (also current) is 200k. Source: https://platform.claude.com/docs/en/about-claude/models/overview. Suggested wording: "Anthropic's top-tier current models offer 1M-token context windows" (the lesson already says "newer Claude models," which is acceptable; "top-tier" is safer). FAST-CHANGING — quarterly.

### M22 — 101-4-3 (line 292) — **stakeholder-flagged item (3)**
- **Claim:** "OpenAI's GPT models are broadly capable generalists with a large surrounding ecosystem and multimodal features"
- **Verdict: SUPPORTED** (mixed spec + positioning — label the positioning part). Spec: the current lineup spans text (GPT-5.6 family), image (gpt-image-2), audio/realtime (gpt-realtime-2.1), and video (sora-2) — https://developers.openai.com/api/docs/pricing and /models (directly fetched). "Frontier model for complex professional work" is OpenAI's own positioning for gpt-5.6-sol. Ecosystem breadth is corroborated by third-party integration (e.g. GPT models inside GitHub Copilot and M365 Copilot — official Microsoft/GitHub pages in dossier §4.4).

### M23 — 101-4-3 (line 295)
- **Claim:** "GPT models are among the most widely deployed and integrated into third-party applications"
- **Verdict: NEEDS REVISION.** Directionally right but the comparative superlative lacks a comparative source. What IS sourced: ChatGPT hit 800M weekly active users (OpenAI DevDay announcement, 2025-10-06 — https://techcrunch.com/2025/10/06/sam-altman-says-chatgpt-has-hit-800m-weekly-active-users/), and GPT models power M365 Copilot and GitHub Copilot (official Microsoft/GitHub pages, dossier §4.4). **Corrected wording:** "ChatGPT reports hundreds of millions of weekly users (800M+ as of late 2025), and GPT models power major third-party products such as Microsoft 365 Copilot and GitHub Copilot." Drop or soften "among the *most* widely deployed" unless a comparative source is added. FAST-CHANGING — the user figure grows; quarterly refresh.

### M24 — 101-4-4 (line 305, first marker)
- **Claim:** "Google's Gemini is a multimodal model family integrated with Google Workspace"
- **Verdict: SUPPORTED.** §4.3 (multimodal lineup incl. image/video/audio lines) + §6.7 (Gemini in Google Workspace is an official product with its own privacy hub). Sources: https://ai.google.dev/gemini-api/docs/models ; https://knowledge.workspace.google.com/admin/generative-ai/generative-ai-in-google-workspace-privacy-hub

### M25 — 101-4-4 (line 305, second marker)
- **Claim:** "Gemini models have offered very large context windows, on the order of up to 1 million or more tokens"
- **Verdict: NEEDS REVISION.** The current official figure is exactly **1M input / 64k output** for Gemini 3 models (https://ai.google.dev/gemini-api/docs/gemini-3, directly fetched). The "or more" almost certainly traces to the previous-generation Gemini 1.5 Pro's 2M window, which is not on Google's current model pages and was not verified in this pass. **Corrected wording:** "Gemini's current models offer context windows of about 1 million tokens." Dossier §3.5 records this as a resolved CONTESTED point (a third-party source claimed 2M for Gemini 3.1 Pro; official page says 1M — teach the official number). FAST-CHANGING — quarterly.

### M26 — 101-4-5 (line 317)
- **Claim:** "Microsoft 365 Copilot is grounded in organizational Microsoft 365 content via Microsoft Graph"
- **Verdict: SUPPORTED.** §4.4a — official: Copilot "accesses content and context through Microsoft Graph" and generates "responses anchored in your organizational data." Source: https://learn.microsoft.com/en-us/copilot/microsoft-365/microsoft-365-copilot-privacy (ms.date 2026-07-09). **Enrichment (escalation E1):** the screen says Copilot "runs on underlying LLMs" — accurate; consider one clause noting those include both OpenAI GPT and Anthropic Claude models (officially documented), since learners will meet the model picker in real products.

### M27 — 101-4-6 (line 330)
- **Claim:** "leading AI models are updated frequently, changing relative capabilities over time"
- **Verdict: SUPPORTED.** §4.7 and the dossier's own audit trail (multiple lineup changes within weeks of the research window); Microsoft officially documents that "the AI models that power Microsoft 365 Copilot are regularly updated" (https://learn.microsoft.com/en-us/copilot/microsoft-365/microsoft-365-copilot-privacy). The lesson's aging disclaimer is exactly the right design — keep it.

### M28 — 101-4-7 (line 347)
- **Claim:** "Microsoft 365 Copilot grounds answers in the organization's M365 content"
- **Verdict: SUPPORTED.** Same basis as M26.

---

## governance-mini.md (8 markers)

### G1 — Screen G-1 (line 25)
- **Claim:** "consumer vs enterprise/business tiers of AI providers differ in data retention and whether inputs are used for model training"
- **Verdict: SUPPORTED** — this is the core, four-provider-corroborated pattern of dossier Area 6. Anthropic: consumer training setting + 5yr/30d retention split vs commercial no-training default (https://www.anthropic.com/news/updates-to-our-consumer-terms ; https://privacy.claude.com/en/articles/7996868-is-my-data-used-for-model-training). OpenAI: consumer trains by default, API/Enterprise does not (https://developers.openai.com/api/docs/guides/your-data ; https://openai.com/enterprise-privacy/ — latter 403-flagged, browser-verify). Google: Gemini Apps "Keep Activity" trains vs Workspace/Vertex no-training (https://support.google.com/gemini/answer/13594961 ; https://knowledge.workspace.google.com/admin/generative-ai/generative-ai-in-google-workspace-privacy-hub). Microsoft: EDP no-training for work accounts (https://learn.microsoft.com/en-us/microsoft-365/copilot/enterprise-data-protection). FAST-CHANGING (consumer tiers) — quarterly refresh.

### G2 — Screen G-2 (line 45)
- **Claim:** "PII is subject to data-protection regulations such as GDPR and CCPA that constrain processing and transfer"
- **Verdict: SUPPORTED.** §6.14. Sources: https://gdpr-info.eu/art-9-gdpr/ (directly fetched; Regulation (EU) 2016/679) ; https://oag.ca.gov/privacy/ccpa (directly fetched, California AG official).

### G3 — Scenario G-3 (line 69)
- **Claim:** "consumer AI chatbot tiers may retain inputs and use them for model training unless configured otherwise"
- **Verdict: SUPPORTED** — and well-hedged ("may ... unless configured"). ChatGPT consumer: trains by default, opt-out available (§6.4, 403-flagged official pages). Anthropic consumer: trains when the setting is enabled, 5-year retention (§6.1, directly fetched). Gemini Apps: trains with Keep Activity on; human-reviewed chats kept up to 3 years even after deletion (§6.6, directly fetched). The explanation's "deleting the chat afterward doesn't undo whatever storage or use already happened" is specifically supported by Google's 3-year human-review retention that survives user deletion, and by Samsung's memo point (§6.12). **Keep the hedged wording** — do not strengthen to "consumer tiers train by default" universally; Anthropic's official page frames it as a user choice (default value is CONTESTED press characterization, §6.1 note).

### G4 — Scenario G-4 (line 80)
- **Claim:** "enterprise AI agreements can contractually exclude customer inputs from training and set retention limits"
- **Verdict: SUPPORTED.** Anthropic commercial terms + ZDR (§6.2, https://privacy.claude.com/en/articles/7996868-is-my-data-used-for-model-training ; https://platform.claude.com/docs/en/manage-claude/api-and-data-retention); OpenAI Enterprise (§6.4); Microsoft DPA/EDP (§6.8); Google Workspace CDPA (§6.7). Optional nuance for a later 301: litigation holds can override stated deletion windows (NYT v. OpenAI, §6.5 — CONTESTED/monthly-refresh; do not add to this mini-module).

### G5 — Scenario G-5 (line 91)
- **Claim:** "PII such as job applicant data is regulated under laws like GDPR/CCPA"
- **Verdict: SUPPORTED.** Same basis as G2 (§6.14). Note: the explanation's re-identification point (employer + dates + school) and the bias/accountability point are presented as reasoning, not cited fact — acceptable as pedagogy. If the team wants a hard source for AI-in-hiring risk, NIST AI RMF's MAP/MEASURE functions and the UW policy's "high-risk uses (hiring, admissions) require a privacy impact assessment" (§6.11, https://it.uw.edu/guides/security-authentication/artificial-intelligence-guidelines/) both serve.

### G6 — Scenario G-8 (line 124)
- **Claim:** "LLMs can produce confident but incorrect statements ('hallucinations'), including about technical standards"
- **Verdict: SUPPORTED.** §1.5 (https://arxiv.org/abs/2509.04664). "Including about technical standards" is a straightforward instance of the general mechanism (the paper's point is that plausible-looking specifics are exactly what statistical pressure produces); no standards-specific study needed for this teaching level.

### G7 — Scenario G-9 (line 132)
- **Claim:** "LLMs can fabricate citations and specific figures that appear authoritative but are wrong"
- **Verdict: SUPPORTED.** §1.6a — Mata v. Avianca is the precise, documented instance (fabricated cases with fabricated quotations, professionally sanctioned). Sources: court opinion PDF + https://www.cnn.com/2023/05/27/business/chat-gpt-avianca-mata-lawyers. The scenario (engineer about to forward an AI-cited ASTM figure) is a strong analog of the real case; consider a one-line "this has really happened — lawyers were sanctioned for it in 2023" to anchor it.

### G8 — Scenario G-10 (line 143)
- **Claim:** "health information is treated as a special/sensitive category under regulations such as GDPR and HIPAA"
- **Verdict: SUPPORTED.** GDPR Art. 9 explicitly lists "data concerning health" among special categories with processing prohibited absent conditions (https://gdpr-info.eu/art-9-gdpr/, directly fetched). HIPAA Privacy Rule protects individually identifiable health information (https://www.hhs.gov/hipaa/for-professionals/privacy/index.html — **403-flagged:** canonical URL, content well-established, browser-verify before ship).

---

## addon-copilot-outline.md (6 markers)

### C1 — Positioning (line 11)
- **Claim:** "Microsoft Copilot is built on top of large language models and adds retrieval over Microsoft 365 organizational data (Microsoft Graph)"
- **Verdict: NEEDS REVISION (minor, but curriculum-relevant).** The Graph-retrieval half is fully supported (§4.4a). The surrounding prose says Copilot "wraps **an underlying model**" — singular is now officially wrong. Microsoft documents a multi-model architecture: Azure OpenAI GPT models plus Anthropic Claude Opus/Sonnet models as contracted AI subprocessors (Claude selectable in Researcher, Copilot in Excel, Copilot Cowork), plus xAI and Microsoft's own models. **Corrected wording:** "wraps underlying models — Microsoft uses OpenAI GPT and Anthropic Claude models, among others — and adds retrieval over your organization's files and mail via Microsoft Graph." Sources: https://learn.microsoft.com/en-us/microsoft-365/copilot/copilot-subprocessor-overview (ms.date 2026-06-03) ; https://learn.microsoft.com/en-us/copilot/microsoft-365/microsoft-365-copilot-privacy. FAST-CHANGING (which models) — refresh with the add-on's release cycle.

### C2 — Lesson A (line 18)
- **Claim:** "Microsoft 365 Copilot grounds responses in the user's Microsoft 365 content via Microsoft Graph"
- **Verdict: SUPPORTED.** §4.4a. Source: https://learn.microsoft.com/en-us/copilot/microsoft-365/microsoft-365-copilot-privacy ("accesses content and context through Microsoft Graph ... responses anchored in your organizational data").

### C3 — Lesson A (line 20)
- **Claim:** "Microsoft 365 Copilot respects existing user permissions and does not surface content a user lacks access to"
- **Verdict: SUPPORTED.** Official, near-verbatim: "Microsoft 365 Copilot only surfaces organizational data to which individual users have at least view permissions." Source: https://learn.microsoft.com/en-us/copilot/microsoft-365/microsoft-365-copilot-privacy (ms.date 2026-07-09, directly fetched). Teaching caveat worth one line: Microsoft's same page stresses this is only as good as the org's permission hygiene (over-shared SharePoint content WILL surface) — that's the real-world governance lesson.

### C4 — Lesson A (line 22)
- **Claim:** "Microsoft's enterprise data protection / commercial data protection terms for Microsoft 365 Copilot"
- **Verdict: NEEDS REVISION (terminology).** The substance is fully supported: prompts/responses/Graph data not used to train foundation LLMs; DPA coverage; encryption and tenant isolation (§6.8, https://learn.microsoft.com/en-us/microsoft-365/copilot/enterprise-data-protection, ms.date 2026-05-29). But **"commercial data protection" is superseded branding** (the old Bing Chat Enterprise term). Current official term: **Enterprise Data Protection (EDP)**. Also carry the dossier's correction: under EDP, prompts/responses ARE logged and retained for audit/eDiscovery/Purview — the old "prompts are not saved" claim is obsolete. And note the boundary: web queries from Copilot pass to Bing as a separate data controller outside the DPA. **Corrected wording:** "the Enterprise Data Protection commitments that apply (not used for training; logged and retained under your organization's compliance controls)."

### C5 — Lesson B (line 27)
- **Claim:** "Microsoft 365 Copilot in Excel works best on data formatted as a table"
- **Verdict: SUPPORTED.** Official support doc: data must be "in a supported format such as a table" (ranges must meet specific requirements), plus the file must be on OneDrive/SharePoint with AutoSave on. Source: https://support.microsoft.com/en-us/topic/format-data-for-copilot-in-excel-1604c8eb-57f1-4db1-8363-d53336228c65. Suggested addition: the OneDrive/AutoSave requirement is a bigger real-world stumbling block than table formatting — worth a bullet in the same lesson. FAST-CHANGING (page itself says requirements may change).

### C6 — Lesson D (line 40)
- **Claim:** "Microsoft 365 Copilot can still produce inaccurate or fabricated content despite grounding"
- **Verdict: SUPPORTED.** Microsoft's own words: "The responses that generative AI produces aren't guaranteed to be 100% factual ... users should still use their judgment when reviewing the output before sending them to others." Source: https://learn.microsoft.com/en-us/copilot/microsoft-365/microsoft-365-copilot-privacy (directly fetched). This is a vendor admitting the limitation — the strongest possible citation class for this claim.

---

## content-model.md (1 substantive marker; lines 44 and 162 are template examples — N/A)

### CM1 — token-visualizer build note (line 120)
- **Claim:** "different model families use different tokenizers, so token counts for the same text differ by model"
- **Verdict: SUPPORTED** — including *within* one provider: Anthropic officially documents that Claude Opus 4.7+/Fable 5/Sonnet 5 use a newer tokenizer producing ~30% more tokens for the same text than earlier Claude models (§2.4). Sources: https://platform.claude.com/docs/en/about-claude/pricing (tokenizer note) ; https://platform.claude.com/docs/en/about-claude/models/overview. This makes the build requirement (visualizer must use the target model's tokenizer) not just correct but load-bearing: a generic splitter could be off by 30%+ even between two Claude models.

---

## module-201.md (2 markers)

### T1 — 201-2-1 (line 84)
- **Claim:** "an LLM has access only to the text provided in the request plus in-window conversation history, not external files or prior sessions unless supplied"
- **Verdict: SUPPORTED.** §3.1 — the context window "represents a 'working memory' for the model," distinct from training data; everything the model sees is in the request. Source: https://platform.claude.com/docs/en/build-with-claude/context-windows. The "unless supplied" hedge correctly covers modern product features (memory tools, RAG, Copilot's Graph grounding) — those work precisely by *supplying* content into the window, so the claim survives them. Keep the hedge.

### T2 — 201-3-1 (line 137)
- **Claim:** "providing example input-output pairs in the prompt ('few-shot prompting') guides the model to follow a demonstrated pattern"
- **Verdict: SUPPORTED.** §5.4 — corroborated by all three providers' official guides. Sources: https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/claude-prompting-best-practices ("Use examples effectively") ; https://developers.openai.com/api/docs/guides/prompt-engineering ; https://ai.google.dev/gemini-api/docs/prompting-strategies ("Include few-shot examples").
- **Advisory (see escalation E3):** the surrounding lesson teaches "one or two examples" and screen 201-3-6 is titled "start with one or two; more isn't always better." Anthropic's official guidance recommends **3–5 examples** for best results; Google recommends always including examples and warns that too many cause overfitting. The curriculum's "start small" pedagogy is defensible and the overfitting caution matches Google, but it diverges from Anthropic's stated optimum — a deliberate call for the team, not a mechanical fix.

---

## Cross-checks requested by the coordinator

- **Prefill:** grep for `prefill|pre-fill` across all curriculum files: **zero matches.** Nothing teaches the deprecated technique. No action needed; keep it out (dossier §5.10 — prefill now 400-errors on current Claude models).
- **M365 Copilot multi-vendor (Claude inside Copilot):** curriculum never contradicts it but never states it. Addressed in C1 (NEEDS REVISION) and as enrichment notes on M17/M26. See escalation E1.
- **Anthropic Aug 2025 consumer-terms change / tier distinction:** the governance module's G-1, G-3, G-4 teach exactly the right tier-based pattern and are fully sourced (G1, G3, G4 above). The module wisely avoids naming per-provider defaults, which keeps it durable. No revision required; suggested optional footnote for the facilitator guide: the Anthropic consumer change (2025-08-28) is a live example that consumer-tier policies flip — cite https://www.anthropic.com/news/updates-to-our-consumer-terms.
- **Token rule of thumb / visualizers:** M7 and CM1 — supported verbatim by two providers; add the per-model-tokenizer caveat.
- **Output > input pricing:** M9 — supported at all three providers, currently 5–6x.
- **Per-model "best at":** M19–M25 — all resolvable, but every strength claim is provider positioning and must be labeled as such (escalation E2).

---

## Summary table

| Verdict | Count | Markers |
|---|---|---|
| SUPPORTED | 41 | M1–M18, M20–M22, M24, M26–M28, G1–G8, C2, C3, C5, C6, CM1, T1, T2 |
| NEEDS REVISION | 4 | M23 (GPT "most widely deployed"), M25 (Gemini "1M or more"), C1 ("an underlying model" — singular), C4 ("commercial data protection" — superseded term) |
| UNSUPPORTED | 0 | — |
| CONTESTED | 0 | (one resolved-contested noted inside M25; one inside G3's note on consumer defaults) |
| N/A — template examples, not claims | 3 | module-101.md line 18; content-model.md lines 44, 162 |
| **Total substantive** | **45** | |

**No marker required removal.** Four need wording/terminology fixes; roughly ten more carry optional tightenings or enrichment notes (flagged inline).

## PM-escalation-worthy items (judgment calls, not mechanical fixes)

- **E1 — Should Module 101 Lesson 4 name Copilot's underlying vendors?** Officially, M365 Copilot runs OpenAI GPT *and* Anthropic Claude models (and GitHub Copilot offers all three majors' models in a picker). Teaching "four families" without this risks learners misreading Copilot as a fourth *model*; teaching it adds complexity to an intro lesson. Curriculum-architecture call. (Sources in M17/C1.)
- **E2 — Attribution style for "best at" claims.** Every strengths claim in Lesson 4 is provider self-positioning; no independent benchmark was verified in this pass. Decide: (a) add "according to the vendor" phrasing in learner-facing text, (b) commission a third-party-benchmark research pass (LMArena etc.), or (c) accept the current soft framing plus the lesson's own aging disclaimer. Tone-vs-rigor tradeoff.
- **E3 — Few-shot count guidance.** Curriculum teaches "start with one or two examples"; Anthropic officially recommends 3–5. Deliberate pedagogical simplification vs vendor alignment — the stakeholder specifically wants Claude docs referenced, so this divergence should be a conscious choice.
- **E4 — Ship-blocker verification:** the governance module's OpenAI consumer/enterprise claims rest on official pages that 403 automated fetching (snippet-corroborated only), and the HIPAA hhs.gov page likewise. Someone must open ~5 URLs in a browser before publication (listed in G1, G8, and dossier Appendix items 1–2).
- **E5 — Refresh governance for Lesson 4 and pricing screens.** M14, M21, M23, M25, C1, C5 are all FAST-CHANGING with quarterly-or-faster cadence; they should carry the version-stamp mechanism from evergreen-strategy.md, including diary entries for 2026-08-31/09-01 (Sonnet 5 price change) if pricing numbers ever enter learner-facing text (currently they don't — keep it that way). *(Round 2 note: pricing numbers now DO enter learner-facing text in collapsed Go deeper blocks — see Round 2 below; the version-stamp + diary mechanism has been adopted by the Curriculum Architect and the numbers verified.)*

---

# Round 2 — Reconciliation audit of the revised curriculum (2026-07-12)

**Scope:** module-101.md (Lessons 1–2 as revised: resolved sources, new "Go deeper" blocks, new pricing content) and content-model.md (citation-lifecycle and visualizer-note revisions). **Verified pricing baseline:** `C:\ait\docs\research\pricing.md` (all three providers' official pricing pages re-fetched 2026-07-12; Anthropic shows no drift from the PM's 2026-06 cross-check).

**Positive findings first:** all Round 1 recommendations touching these files are adopted correctly (tokenizer caveat on the rule of thumb, "5–6x" phrasing, per-model visualizer counts, Avianca example, factsVersion stamps, pending-manual-verification tags, refresh diary for 2026-09-01). The inventory: **8 new substantive `[CITE]` markers** (at audit time: lines 57, 87, 116, 195, 249–250, 251, 252, 281–282) plus 2 template mentions (lines 19, 30 — N/A). Line numbers may drift; entries below key on screen IDs.

### R2-1 — 101-1-1 Go deeper (temperature/sampling)
- **Claim:** "at each generation step an LLM produces a probability distribution over candidate next tokens and typically samples from it; a temperature setting controls the randomness, so repeated runs can differ"
- **Verdict: SUPPORTED.** New source fetched and added to dossier (§1.1a): Anthropic Messages API reference — temperature is the "amount of randomness injected into the response" (0.0–1.0; lower for analytical, higher for creative), and "even with temperature of 0.0, the results will not be fully deterministic." Source: https://platform.claude.com/docs/en/api/messages. The non-determinism note actually *strengthens* the screen's "not a malfunction" point: runs can differ even at minimum temperature. Distribution-over-candidates mechanism corroborated by the CSET explainer already cited on the same screen.

### R2-2 — 101-1-2 Go deeper (instruction tuning / RLHF)
- **Claim:** "after pretraining, models undergo instruction fine-tuning and reinforcement learning from human feedback (RLHF) to follow instructions and behave as assistants"
- **Verdict: SUPPORTED.** Dossier §1.4: canonical primary source is the InstructGPT paper (Ouyang et al. 2022) — pretraining alone doesn't produce instruction-following; a 1.3B RLHF model was preferred over a 175B base model. Sources: https://arxiv.org/abs/2203.02155 ; CSET explainer (the "raw model continues with more questions" behavior). The knowledge-vs-manners split is pedagogical framing, not a cited fact — acceptable. Minor note: some labs (incl. Anthropic) also use AI-feedback variants (RLAIF/Constitutional AI); "refined using human feedback" is fine at this level.

### R2-3 — 101-1-3 Go deeper (benchmarks reward guessing)
- **Claim:** "hallucinations persist partly because training and evaluation benchmarks reward confident guessing over expressing uncertainty"
- **Verdict: SUPPORTED.** Dossier §1.6: OpenAI's hallucination paper — models "are optimized to be good test-takers, and guessing when uncertain improves test performance"; the exam-with-no-penalty analogy is the paper's own framing. Source: https://arxiv.org/abs/2509.04664 (already listed as [1] on this screen — marker resolves to the same source; no new Sources entry needed). The "partly because" hedge correctly reflects that this is one of two complementary explanations (dossier tags the pairing mildly CONTESTED); keep the hedge.

### R2-4 — 101-2-1 Go deeper (BPE subword tokenizers)
- **Claim:** "subword tokenizers (e.g., byte-pair encoding) build a fixed vocabulary of frequent character sequences, typically tens of thousands of entries, from which any text can be assembled"
- **Verdict: NEEDS REVISION (one number).** Mechanism fully supported — new source fetched and added to dossier (§2.4a): Sennrich, Haddow & Birch, "Neural Machine Translation of Rare Words with Subword Units" (ACL 2016), the canonical BPE paper: https://arxiv.org/abs/1508.07909. The open-vocabulary point ("never hits an unknown word") is exactly the paper's contribution. **The correction:** "tens of thousands of entries" understates modern vocabularies — publicly documented sizes run ~50k (GPT-2) up to ~100k–256k for current tokenizers, and most frontier vendors don't publish exact sizes. **Corrected wording:** "tens to hundreds of thousands of pieces" — or drop the number ("a fixed menu of pieces").

### R2-5 — 101-2-3 Go deeper, Anthropic pricing marker
- **Claim:** Haiku 4.5 $1/$5; Sonnet 5 $3/$15 with introductory $2/$10 through 2026-08-31; Opus 4.8 $5/$25 per MTok
- **Verdict: SUPPORTED — verified against the live official page 2026-07-12; no drift** (also matches the PM's 2026-06 cross-check exactly). Source: https://platform.claude.com/docs/en/about-claude/pricing (pricing.md §1). The table's presentation (standard price with intro noted inline) is the safest orientation given the 2026-09-01 step, and the module's refresh-diary entry for that date is in place. Resolve marker to: [Anthropic — Pricing, accessed 2026-07-12].

### R2-6 — 101-2-3 Go deeper, OpenAI pricing marker
- **Claim:** gpt-5.6-sol $5 input / $30 output per MTok
- **Verdict: SUPPORTED — verified 2026-07-12.** Source: https://developers.openai.com/api/docs/pricing (pricing.md §2). Ratio 6.0x, consistent with the screen's "5–6x" body text.

### R2-7 — 101-2-3 Go deeper, Google pricing marker
- **Claim:** Gemini 3.5 Flash $1.50 input / $9.00 output per MTok
- **Verdict: SUPPORTED — verified 2026-07-12.** Source: https://ai.google.dev/gemini-api/docs/pricing (pricing.md §3). Ratio 6.0x. Good model choice: 3.5 Flash is Google's current stable top model (3.1 Pro is preview with prompt-size-tiered pricing that would complicate the table).

### R2-8 — 101-2-4 Go deeper (worked cost arithmetic)
- **Claim:** 30-page report ≈ 15,000 words ≈ 20,000 input tokens; 200-word summary ≈ 270 output tokens; Haiku 4.5 ≈ 2 cents; Opus 4.8 ≈ 11 cents
- **Verdict: SUPPORTED — arithmetic independently recomputed and correct.** 15,000 ÷ 0.75 = 20,000 tokens (consistent with the taught rule of thumb); 200 ÷ 0.75 ≈ 267 ≈ 270. Haiku: 20,000 × $1/1M = 2.0¢; 270 × $5/1M = 0.135¢ ≈ 0.1¢; total ≈ 2.1¢ ✓. Opus 4.8: 20,000 × $5/1M = 10.0¢; 270 × $25/1M = 0.675¢ ≈ 0.7¢; total ≈ 10.7¢ ≈ 11¢ ✓. Sources: verified prices (pricing.md §1); parallel worked examples in pricing.md §5. The closing "prices age fast; the arithmetic method doesn't" is exactly the right evergreen posture. Refresh rule: if any price changes, recompute both tiers — never patch one number (same rule in pricing.md).

### R2-9 — Uncited prose claim inside 101-2-3 Go deeper (flag, not a marker)
- **Claim:** "a provider's fast tier vs flagship sit roughly 5x apart"
- **Verdict: NEEDS REVISION (minor).** Holds exactly for Anthropic (Haiku $1 → Opus 4.8 $5 = 5x) and OpenAI (luna $1 → sol $5 = 5x), but not for Google (Flash-Lite $0.25 → 3.1 Pro $2.00 = 8x), and Anthropic's true top-priced model, Fable 5 ($10/$50), makes the Anthropic spread 10x. **Corrected wording:** "a provider's fast tier and flagship typically sit roughly 5–10x apart." Same three pricing sources.

### R2-10 — 101-2-2 / 101-2-5 revised teaching points (illustrative chip counts; per-model counts)
- **Verdict: SUPPORTED.** The "the mismatch IS the lesson" treatment implements Round 1's M7/CM1 recommendation and is backed by dossier §2.4 (Anthropic's documented ~30% tokenizer shift). No new sources needed.

### R2-11 — content-model.md revisions (citation lifecycle §2.1, voice rule 9, visualizer note now cited)
- **Verdict: SUPPORTED / process-conformant.** The visualizer note's [1][2] resolve correctly (Anthropic pricing tokenizer note + models overview — dossier §2.4); the two `[CITE: short description]` strings are explicitly labeled documentation examples (N/A). The lifecycle text (pending-manual-verification tags, factsVersion stamps, provider-positioning attribution with visible "as of" dates) operationalizes Round 1's E5 and the evergreen strategy. No factual claims to source.

### Round 2 corrections list for the Curriculum Architect
1. **101-2-1 Go deeper:** "tens of thousands of entries" → "tens to hundreds of thousands" (or drop the number). Add source: https://arxiv.org/abs/1508.07909 (Sennrich et al., BPE).
2. **101-2-3 Go deeper:** "fast tier vs flagship sit roughly 5x apart" → "roughly 5–10x apart."
3. **101-1-1 Go deeper:** resolve the temperature marker to https://platform.claude.com/docs/en/api/messages — optionally add its bonus fact: even temperature 0.0 is not fully deterministic.
4. **101-1-2 Go deeper:** resolve the RLHF marker to https://arxiv.org/abs/2203.02155 (Ouyang et al., InstructGPT) + the existing CSET source.
5. **101-1-3 Go deeper:** resolve the guessing-incentive marker to the already-listed [1] (https://arxiv.org/abs/2509.04664) — no new Sources entry needed.
6. **101-2-3 / 101-2-4 pricing markers:** resolve to the three official pricing URLs with access date 2026-07-12 — all numbers verified, none need changing. Consider updating the snapshot caption from "June–July 2026" to "verified 2026-07-12."

### Round 2 summary table

| Verdict | Count | Items |
|---|---|---|
| SUPPORTED | 7 of 8 markers (+2 revision checks) | R2-1, R2-2, R2-3, R2-5, R2-6, R2-7, R2-8; R2-10, R2-11 |
| NEEDS REVISION | 1 marker + 1 uncited prose claim | R2-4 (vocab-size number), R2-9 ("~5x apart" prose) |
| UNSUPPORTED / CONTESTED | 0 | — |
| N/A (template) | 2 | module-101.md lines 19, 30 |

**No pricing number in the curriculum disagrees with the verified figures — zero numeric corrections.** The two revisions are a magnitude wording and a ratio range.

### Round 2 escalation items
- **E6 (minor, judgment call):** the pricing table omits Claude Fable 5 ($10/$50), Anthropic's most capable and priciest model. Defensible — Anthropic itself says start with Opus 4.8 — but learners will see Fable in claude.ai's model picker; a one-line footnote would pre-empt "why isn't the best one listed?" questions. Architect's call.
- **E7 (process):** module-101.md was edited *while this audit ran* (line numbers shifted between reads mid-audit). Round 2 verdicts reflect the file state at audit close; any Architect changes after that point need a delta check. Recommend an edit-freeze convention during audit passes.
- **Carry-over from Round 1:** E4 (browser-verify the URLs that 403 automated fetch) remains the only ship-blocker — now including https://chatgpt.com/pricing/ used by pricing.md §6 and the OpenAI token-help page tagged *(pending manual verification)* on screens 101-2-1/2-2.

---

# Round 3 — Go deeper extension to Lessons 3–5 (2026-07-12)

**Scope:** module-101.md Lessons 3–5 as revised (E7 edit freeze active — file state stable during this pass). **9 new substantive `[CITE]` markers.** The Architect's pre-identified resolutions were verified, not assumed; two claims required fresh primary sources, both fetched and added to the dossier (§1.5a sycophancy; Llama 4 re-verification note on §4.5).

### R3-1 — 101-3-1 Go deeper (context-overflow behavior by surface)
- **Claim:** "behavior at context overflow differs by surface — API requests over the limit return an error, while chat interfaces may drop oldest turns (FIFO) or summarize/compact earlier conversation"
- **Verdict: SUPPORTED** — Architect's pre-identified source confirmed correct. One directly-fetched Anthropic page documents all three behaviors: "If the input alone already exceeds the model's context window, the API returns a 400 `invalid_request_error` ('prompt is too long')"; "chat interfaces such as claude.ai can manage the context window on a rolling 'first in, first out' basis"; and server-side compaction "automatically summarizes earlier parts of the conversation... so the conversation can continue past the context window limit." Source: https://platform.claude.com/docs/en/build-with-claude/context-windows (dossier §3.1–3.2). Resolve marker to this URL. The "if unsure, assume the oldest material is gone" advice is sound pedagogy on top.

### R3-2 — 101-3-3 Go deeper (premium rates above a context-size threshold)
- **Claim:** "some providers charge premium per-token rates for requests above a size threshold, e.g. higher input/output pricing beyond 200k tokens on 1M-context models"
- **Verdict: SUPPORTED, with a valuable contrast note.** Verified on Google's official pricing page (re-fetched 2026-07-12, pricing.md §3): Gemini 3.1 Pro charges $2.00→$4.00 input and $12.00→$18.00 output above 200k-token prompts (2.5 Pro similarly tiered). The "some providers" hedge is exactly right, because the practice is NOT universal: Anthropic explicitly charges standard rates across the full 1M window ("a 900k-token request is billed at the same per-token rate as a 9k-token request" — https://platform.claude.com/docs/en/about-claude/pricing, long-context pricing section), and OpenAI's current page shows no long-context premium. **Sources to attach:** https://ai.google.dev/gemini-api/docs/pricing (the example) + the Anthropic long-context pricing anchor (the counter-example). Optional one-clause enrichment: "…while others explicitly charge flat rates across the whole window — check your provider." FAST-CHANGING (factsVersion stamp already present — correct).

### R3-3 — 101-3-4 Go deeper (prompt caching ~90% cache-read discount)
- **Claim:** "prompt caching lets repeated input content be reprocessed at a large discount, commonly ~90% off for cache reads"
- **Verdict: SUPPORTED — the ~90% figure is verified at both major providers on pages re-fetched 2026-07-12.** Anthropic: cache reads cost 0.1x the base input price (= 90% off), with cache-write premiums of 1.25x/2x — https://platform.claude.com/docs/en/about-claude/pricing (prompt caching section; deeper docs at /docs/en/build-with-claude/prompt-caching). OpenAI: cached input ~90% off standard input (e.g. gpt-5.6-sol $0.50 cached vs $5.00) — https://developers.openai.com/api/docs/pricing. Dossier §2.3. Two accuracy nudges (not blockers): (a) "the provider can recognize the repeat" — on Anthropic caching is enabled via a `cache_control` field (automatic *management* once enabled), while OpenAI applies caching automatically; the current "can" hedge keeps the sentence true. (b) The stable-content-first habit the screen teaches is precisely how prefix caching works — well aligned with the official docs. The screen also correctly says "the tokens still count; they're just cheaper" (matches dossier §3.1: caching changes what you pay, not what counts toward the window).

### R3-4 — 101-4-1 Go deeper (Llama open weights / self-hosting)
- **Claim:** "Meta's Llama models are released with downloadable weights that organizations can self-host, in contrast to API-only hosted frontier models"
- **Verdict: SUPPORTED — re-verified directly on Meta's official announcement 2026-07-12:** "Download the Llama 4 Scout and Llama 4 Maverick models today on llama.com and Hugging Face"; Scout "fits in a single NVIDIA H100 GPU" (self-hosting on own hardware). Source: https://ai.meta.com/blog/llama-4-multimodal-intelligence/ (dossier §4.5). The screen's trade-off framing (hosting burden, typical capability gap vs hosted frontier) is reasonable characterization; the capability-gap clause is opinion-adjacent — the "typically some capability gap" hedge keeps it defensible. One currency note for the facilitator guide, not the learner screen: Meta's own frontier model (Muse Spark) is now closed-weight — Llama remains the open line (dossier §4.5, FAST-CHANGING).

### R3-5 — 101-4-4 Go deeper (multimodal: understanding vs generating)
- **Claim:** "multimodal model families include both models that accept non-text inputs (images, audio) for analysis and distinct variants that generate images, audio, or video"
- **Verdict: SUPPORTED** — cleanly provable from three directly-fetched official pages. Understanding side: every current Claude model supports "text and image input, text output" (https://platform.claude.com/docs/en/about-claude/models/overview) — which also proves the input/output asymmetry in one line: Claude reads images but doesn't generate them. Generating side as distinct variants: OpenAI's lineup prices gpt-image-2 (image gen), gpt-realtime-2.1 (audio), sora-2 (video) as separate models alongside the GPT-5.6 text family (https://developers.openai.com/api/docs/pricing); Google similarly ships separate generation lines (image/video/audio) alongside multimodal-input Gemini models (https://ai.google.dev/gemini-api/docs/models). The screen's closing verification point ("a model can misread an image exactly as confidently as it can misstate a fact") is a sound extension of §1.5 at pedagogy level.

### R3-6 — 101-4-5 Go deeper (Claude in specific M365 Copilot surfaces)
- **Claim:** "Microsoft documents Anthropic Claude models as selectable in specific M365 Copilot surfaces (e.g., Researcher, Copilot in Excel), alongside Azure OpenAI GPT models"
- **Verdict: SUPPORTED** — near-verbatim from the already-anchored official page (ms.date 2026-06-03, directly fetched): "Researcher agent in Microsoft 365 Copilot supports working with Claude AI models from Anthropic"; "Copilot in Excel, enterprise users can choose Claude models... after Anthropic is enabled in the Microsoft 365 admin center"; Copilot Cowork "uses Anthropic models." Source: https://learn.microsoft.com/en-us/microsoft-365/copilot/copilot-subprocessor-overview (+ the M365 privacy page's Anthropic/OpenAI subprocessor pointers, ms.date 2026-07-09). One admin-relevant nuance available if the add-on pack wants it: Anthropic-subprocessor models are currently excluded from the EU Data Boundary (same privacy page). FAST-CHANGING roster — factsVersion stamp present, now on the named evergreen refresh list.

### R3-7 — 101-4-5 Go deeper (GitHub Copilot model picker)
- **Claim:** "GitHub Copilot's model picker offers OpenAI, Anthropic, and Google models"
- **Verdict: SUPPORTED** — Architect's pre-identified source confirmed: https://docs.github.com/en/copilot/reference/ai-models/supported-models (directly fetched) lists OpenAI (GPT-5.4/5.5/5.6 families), Anthropic (Fable 5, Opus 4.5–4.8, Sonnet, Haiku), and Google (Gemini 2.5/3.x) models. The marker's wording is accurate (it doesn't claim exclusivity). **However — related correction on 101-4-1:** that screen's Sources annotation [1] says the picker "offers *exactly* OpenAI, Anthropic, Google models," which is wrong — the same page also lists Microsoft's MAI-Code-1-Flash and Moonshot's Kimi-K2.7-Code. Fix the annotation: "offers OpenAI, Anthropic, and Google models, among others."

### R3-8 — 101-5-1 Go deeper (clear/direct/specific across provider guides)
- **Claim:** "official provider prompting guides recommend clear, direct, specific instructions over vague or padded phrasing"
- **Verdict: SUPPORTED** — Architect's pre-identified sources confirmed; this is dossier §5.1, corroborated by all three official guides: Anthropic ("Be clear and direct" — golden rule: a colleague with minimal context should be able to follow it) https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/claude-prompting-best-practices ; OpenAI (Strategy 1 "Write clear instructions") https://developers.openai.com/api/docs/guides/prompt-engineering ; Google ("Give clear and specific instructions") https://ai.google.dev/gemini-api/docs/prompting-strategies. STABLE. The "politeness doesn't steer" framing is pedagogical gloss — fine. Resolve marker to all three URLs.

### R3-9 — 101-5-3 Go deeper (sycophancy)
- **Verdict: SUPPORTED — with the strong source the coordinator asked for, now fetched and in the dossier (§1.5a).** Sharma et al. (Anthropic), "Towards Understanding Sycophancy in Language Models" (arXiv 2310.13548, ICLR 2024): "sycophancy is a general behavior of state-of-the-art AI assistants, likely driven in part by human preference judgments" — peer-reviewed, Anthropic-authored, and it studies exactly the claimed behavior (agreeing with the user's stated views/apparent preferences). The screen's countermeasure ("ask for the three weakest points" — a question agreement can't satisfy) is a sound practical application. Resolve marker to https://arxiv.org/abs/2310.13548. STABLE. Note the "documented tendency" wording in the claim is precisely right — keep it; do not strengthen to "always."

### Fast-fact spot-checks requested
- **101-3-4 caching discount (factsVersion: 2026-07):** figure verified today at 0.1x/~90% for Anthropic and OpenAI. Added to evergreen-strategy.md's named refresh list — covered by the monthly pricing re-fetch (instruction added: check the multipliers, not just the prices).
- **101-4-5 Copilot model roster (factsVersion: 2026-07):** verified today against the Microsoft subprocessor page and GitHub supported-models page. Added to the named refresh list under the monthly Area 4 spot-check.
- (Also stamped and verified: 101-3-3's >200k premium tiering — same pricing pages, same monthly cadence; added to the list.)

### Round 3 corrections list for the Curriculum Architect
1. **101-4-1 Sources annotation [1]:** delete "exactly" — the GitHub picker also includes Microsoft (MAI-Code-1-Flash) and Moonshot (Kimi-K2.7-Code) models. Suggested: "offers OpenAI, Anthropic, and Google models, among others."
2. **101-3-3 Go deeper:** attach sources — https://ai.google.dev/gemini-api/docs/pricing (the >200k example) and optionally add the contrast clause: "…while others (e.g. Anthropic) explicitly charge flat rates across the whole window" (https://platform.claude.com/docs/en/about-claude/pricing, long-context section). Strengthens accuracy and teaches "check your provider."
3. **Marker resolutions (no wording changes needed):** R3-1 → Anthropic context-windows URL; R3-3 → Anthropic pricing (prompt-caching section) + OpenAI pricing; R3-4 → Meta Llama 4 announcement; R3-5 → Anthropic models overview + OpenAI pricing + Google models; R3-6 → Microsoft subprocessor-overview (+ M365 privacy); R3-7 → GitHub supported-models; R3-8 → the three provider prompting-guide URLs; R3-9 → arXiv 2310.13548.

### Round 3 summary table

| Verdict | Count | Items |
|---|---|---|
| SUPPORTED | 9 of 9 markers | R3-1 through R3-9 |
| NEEDS REVISION | 0 markers (2 adjacent fixes: one Sources annotation on 101-4-1; one recommended source-attach + optional clause on 101-3-3) | see corrections list |
| UNSUPPORTED / CONTESTED | 0 | — |

### Round 3 escalation items
- **None new.** All nine claims resolved to official or peer-reviewed sources; the two corrections are mechanical. Carry-overs: E4 (browser-verify 403'd URLs) remains the ship-blocker; E6 (Fable 5 table footnote) still awaits the Architect's call. E7's edit freeze worked — no mid-audit drift this round; recommend keeping the convention.

---

# Round 4 — module-201 rewrite + AEC elective (2026-07-12)

**Scope:** (1) module-201.md full rewrite, 33 screens, 10 new `[CITE]` markers; (2) elective-aec.md, 16 screens, 13 markers + 1 author-self-flagged uncited claim. Both write-frozen during this pass. New primary sources fetched this round are in dossier §1.6b, §1.8, and the new **Area 7 (AEC domain anchors)**; sources.md has a Round 4 section.

## Document 1 — module-201.md

**Reuse spot-checks (per coordinator instruction, not full re-verification):** 201-3-1/201-3-6 (3–5 examples + Google overfitting caution) — consistent with the Round 1 §5.4 audit, and the authoring note on 201-3-5 explicitly resolves escalation **E3** (the 1–2-vs-3–5 divergence is now a deliberate, labeled nuance: 3–5 taught as the guidance, single-example drill framed as format-locking). 201-5-3 sycophancy [1] — matches R3-9. Reuse verdict: consistent; E3 can be closed.

### R4-1 — 201-1-1 Go deeper (system prompt as home for the role)
- **Verdict: SUPPORTED.** Dossier §5.2, all three providers: Anthropic — set the role via the `system` parameter ("Give Claude a role," best-practices page); OpenAI — role/tone guidance in the `developer` (formerly system) message (prompt-engineering guide); Google — system instructions/persona as a prompt component (prompting-strategies). Resolve to the three guide URLs. The claim's "applied across the conversation" matches the standing-instruction semantics of system prompts.

### R4-2 — 201-1-3 (role prompting improves performance/tone — Anthropic)
- **Verdict: SUPPORTED.** Anthropic best-practices "Give Claude a role" (via `system` parameter): role prompting to focus behavior and tune tone; "even a single sentence makes a difference" (Round 1 audit M/5.2). Resolve to https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/claude-prompting-best-practices.

### R4-3 — 201-2-1 Go deeper (retrieval/memory insert text into the context window)
- **Verdict: SUPPORTED.** Anthropic context-windows page: everything in the request counts toward the window — "the system prompt, every message... including tool results, images, and documents"; retrieval/memory features work by supplying such content at request time (see also the memory-tool docs referenced there). Corroborated by OpenAI's guide Strategy 2 ("Provide reference text"). Resolve to https://platform.claude.com/docs/en/build-with-claude/context-windows + the OpenAI guide. The "you can outperform the machinery" advice is pedagogy — fine.

### R4-4 — 201-2-2 Go deeper (quote-first technique) — **Architect priority (b)**
- **Verdict: SUPPORTED — live page re-fetched 2026-07-12; wording matches near-verbatim.** Current official text: "**Ground responses in quotes:** For long document tasks, ask Claude to quote relevant parts of the documents first before carrying out its task. This helps Claude cut through the noise of the rest of the document's contents." The curriculum's two claimed benefits (grounding + verifiability) are a faithful extension; the grounding benefit is Anthropic's own rationale. **One resolution note:** the marker says "Anthropic's long-context guidance" — the technique now lives as a section of the consolidated best-practices page, not a separate long-context page. Resolve to https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/claude-prompting-best-practices (section "Ground responses in quotes").

### R4-5 — 201-2-3 Go deeper (XML tags + delimiters across providers)
- **Verdict: SUPPORTED.** Dossier §5.8: Anthropic "Structure prompts with XML tags"; OpenAI "Use delimiters to clearly indicate distinct parts" (triple quotes, headings, XML); Google Gemini 3 delimiter guidance. Resolve to the three guide URLs.

### R4-6 — 201-2-6 (state the purpose/motivation) — **Architect priority (a)**
- **Verdict: SUPPORTED — standalone citation justified; do NOT fold into clear-instructions.** Live page re-fetched 2026-07-12: Anthropic has a dedicated section "**Add context to improve performance**": "Providing context or motivation behind your instructions, such as explaining to Claude why such behavior is important, can help Claude better understand your goals and deliver more targeted responses," with the ellipses/text-to-speech worked example and "Claude is smart enough to generalize from the explanation." Google corroborates ("Add contextual information"). Wording nudge (optional): Anthropic says "more targeted responses"; the curriculum's "more relevant results" is a fair paraphrase — matching "targeted" would be verbatim-safe. Resolve to the best-practices URL (section "Add context to improve performance") + Google guide.

### R4-7 — 201-3-3 (consistent formatting, varied examples, edge cases)
- **Verdict: SUPPORTED.** Dossier §5.4: Anthropic — examples should be Relevant, **Diverse** (cover edge cases, avoid unintended patterns), Structured; Google — keep formatting consistent across examples, beware overfitting. Resolve to the Anthropic best-practices + Google guide URLs.

### R4-8 — 201-3-3 Go deeper (in-context learning) — **Architect priority (c)**
- **Verdict: NEEDS REVISION (one clause).** The ICL core is fully anchored: Brown et al. 2020 (fetched) — "GPT-3 is applied **without any gradient updates or fine-tuning**, with tasks and few-shot demonstrations specified purely via text interaction with the model" — precisely the no-retraining, gone-when-the-conversation-ends behavior the screen teaches (dossier §1.8). **The unsupported clause:** "it's strongest when the examples sit close to the task." No verified source supports proximity-to-task as the operative variable; Brown et al. doesn't address it. **Recommendation: cut it** — or, if a third behavior is wanted, substitute the *sourced* phenomenon: "and it can be surprisingly sensitive to the *order* of the examples" — Lu et al. (ACL 2022, fetched): "the order in which the samples are provided can make the difference between near state-of-the-art and random guess performance" (https://arxiv.org/abs/2104.08786). Resolve the marker to https://arxiv.org/abs/2005.14165 (+ Lu et al. if the substitute is used).

### R4-9 — 201-4-2 (positive phrasing)
- **Verdict: SUPPORTED.** Dossier §5.5: Anthropic — "tell Claude what to do instead of what not to do" ("Control the format of responses"). Resolve to the best-practices URL.

### R4-10 — 201-4-3 Go deeper (structured-output modes)
- **Verdict: SUPPORTED.** Two providers verified directly: Anthropic Structured Outputs (https://platform.claude.com/docs/en/build-with-claude/structured-outputs, referenced from the audited best-practices page) and Google (fetched 2026-07-12): "You can configure Gemini models to generate responses that adhere to a provided JSON Schema" (https://ai.google.dev/gemini-api/docs/structured-output). "Major providers offer" is thereby supported (OpenAI also documents structured outputs; not separately fetched — two verified providers suffice for the plural). factsVersion stamp on this screen is appropriate (feature surfaces change). Resolve to the Anthropic + Google URLs.

### Module-201 corrections list
1. **201-3-3 Go deeper:** cut "and it's strongest when the examples sit close to the task," or replace with the sourced order-sensitivity clause (Lu et al., https://arxiv.org/abs/2104.08786). Only substantive fix in the document.
2. **201-2-6:** optional verbatim alignment — "more targeted responses" per Anthropic's wording.
3. **201-2-2 Go deeper marker resolution:** cite the best-practices page (section "Ground responses in quotes"), not a separate "long-context page."
4. Marker resolutions for R4-1/2/3/5/6/7/9/10 as listed above (no wording changes).

**Module-201 verdict count: 9 of 10 SUPPORTED, 1 NEEDS REVISION (R4-8, single clause), 0 UNSUPPORTED/CONTESTED.**

## Document 2 — elective-aec.md

**Lane note:** verdicts below cover factual/citable claims only; workflow realism is the SME track. **Governance-consistency check (claimed reuse): PASSES** — aec-3-2/3-3/3-4 and the pack-head note reproduce the audited governance-mini framing accurately (consumer-may-retain/train, enterprise excludes by default, retention-survives-deletion, redact-then-ask), with no contradictions of dossier Area 6.

### R4-11 — aec-1-1 (RFI definition)
- **Verdict: SUPPORTED** (industry reference). Procore library (fetched): an RFI is "a business process used in construction to request clarification about documents, drawings, specifications or other project conditions," issued by contractors/subs to the design team, "a contractual obligation," part of the project record — matches the screen. **Source-rank note:** the marker suggested CMAA/CSI; their definitional materials are member-gated, so the resolution uses a widely-used vendor reference (dossier §7.1) — flagged for the SME/client to substitute member materials if preferred. Resolve to https://www.procore.com/library/rfi-construction.

### R4-12 — aec-1-1 (submittal review process)
- **Verdict: SUPPORTED.** Contractor-proposed product data/shop drawings/samples reviewed and approved by the design team *before* fabrication/installation — Procore submittals guide + the official **UFGS 01 33 00 "Submittal Procedures"** government spec as the stronger anchor (dossier §7.2). Resolve to both URLs.

### R4-13 — aec-1-3 (transmittal)
- **Verdict: SUPPORTED** (industry reference). Procore (fetched): transmittals are "formal documents that track the distribution of key project information. They record what was sent, to whom, when, how and why," creating "a clear audit trail" — matches the screen's "tracked hand-off, not a casual email." Same source-rank note as R4-11. Resolve to https://www.procore.com/en-gb/library/construction-transmittals (dossier §7.3).

### R4-14 — aec-1-5 (hallucination laundered into a project record)
- **Verdict: SUPPORTED.** Dossier §1.5 (https://arxiv.org/abs/2509.04664). The "laundering" framing is pedagogy on top of the sourced mechanism — apt, keep.

### R4-15 — aec-2-1 (MasterFormat + three-part section structure)
- **Verdict: SUPPORTED, with a source-attach requirement.** CSI's official standards page (fetched) confirms MasterFormat as the classification standard and SectionFormat/PageFormat as "guidance on organizing and formatting text for specification pages" — but the public page does not spell out Part 1/2/3. The three-part structure is evidenced in public *official* specifications that follow it (UFGS sections, e.g. 01 33 00 on wbdg.org). **Resolve to BOTH:** https://www.csiresources.org/standards/overview + the UFGS example (dossier §7.4), and note CSI's detailed SectionFormat doc is member-gated (SME can confirm from member materials). The screen's hedge "each section *tends to* follow" is exactly right — keep.

### R4-16 — aec-2-3 (drawings: image-understanding limits)
- **Verdict: SUPPORTED — strongly, by the provider's own documentation.** Anthropic vision docs, Limitations section (fetched, dossier §1.6b): hallucination on low-quality/small images; "spatial reasoning... outputs are approximate"; counting "might not always be precisely accurate, especially with large numbers of small objects"; "Do not use Claude for tasks requiring perfect precision... without human oversight." This maps onto exactly the failure modes the screen names (dimensions, symbols, counts). Resolve to https://platform.claude.com/docs/en/build-with-claude/vision.

### R4-17 — aec-2-4 (rebar-count quiz: limits + hallucination)
- **Verdict: SUPPORTED.** Same vision-limitations source — the official counting limitation is almost purpose-built for this scenario — plus §1.5 for confident wrongness. The "double-check itself often just produces a second confident answer" line is consistent with §1.5a's sycophancy finding (optional extra citation). Resolve to the vision URL + arXiv 2509.04664.

### R4-18 — aec-2-5 (change-order definition)
- **Verdict: SUPPORTED — official AIA definition, near-verbatim.** A201-2017 via AIA Contract Documents (fetched): "A written instrument... agreement upon... 1) the change in the Work; 2) the amount of the adjustment... in the Contract Sum; and 3) the extent of the adjustment... in the Contract Time" (form G701-2017). The screen's "scope, price, or time" tracks the three elements exactly. Resolve to https://learn.aiacontracts.com/articles/6378493-the-fundamentals-of-change-orders-in-construction/ + https://aiacontracts.com/documents/g701-2017 (dossier §7.5).

### R4-19 — aec-3-1 (PE seal / professional responsibility)
- **Verdict: SUPPORTED.** NCEES (fetched): "Only a licensed engineer can prepare, sign, seal, and submit engineering drawings"; licensure's public-protection mandate (dossier §7.6). The screen's "legal declaration of professional responsibility — personally accountable" is a fair synthesis; state-by-state specifics are already on the SME track (author's own flag #4 — correctly placed). Resolve to https://ncees.org/licensure/.

### R4-20 — aec-3-2 (consumer-tier retention/training defaults)
- **Verdict: SUPPORTED + CONSISTENT** with governance-mini (dossier §6.1/6.4/6.6): hedged wording ("may retain... unless configured otherwise") preserved — correct, keep the hedge (Anthropic consumer default is press-CONTESTED). Resolve to the tier sources used in the governance audit (G1/G3).

### R4-21 — aec-3-2 (human-reviewed chats kept up to 3 years, surviving deletion)
- **Verdict: SUPPORTED — matches the audited claim exactly.** Google Gemini Apps privacy hub (dossier §6.6, page updated 2026-06-29): human-reviewed conversations retained up to 3 years and not deleted when the user deletes activity. The curriculum's "some consumer services" scoping is precisely right — it's a Google-documented practice, not industry-wide. Resolve to https://support.google.com/gemini/answer/13594961.

### R4-22 — aec-3-3 (enterprise no-training default)
- **Verdict: SUPPORTED + CONSISTENT** (dossier §6.2/6.4/6.7/6.8). One wording nudge: "exclude training by default **and contract retention**" is compressed — suggest "and set retention limits by contract" for clarity. Resolve per governance audit G4 sources.

### R4-23 — aec-3-3 (confident wrong number)
- **Verdict: SUPPORTED.** §1.5. The go/no-go's core distinction (data-safety settled ≠ correctness/responsibility settled) is the pack's best screen — no changes.

### R4-24 — aec-2-6 self-flagged item (uncited: "formal bridge inspection is governed by national standards")
- **Decision: YES — add a source to the screen's Sources list**, per the drill-scenario convention (no inline cite, but the Sources list should carry it since the statement is factual and load-bearing for the drill's safety framing. **Anchor:** FHWA National Bridge Inspection Standards, 23 CFR 650 Subpart C — "safety inspections of highway bridges on public roads throughout the United States" (https://www.fhwa.dot.gov/bridge/nbis.cfm, fetched; dossier §7.7). **Precision tweak recommended:** NBIS governs *highway* bridges on public roads; a private pedestrian footbridge may sit outside NBIS scope. Suggested wording: "formal bridge inspection is governed by national standards (in the US, the FHWA's NBIS for public highway bridges) and performed by qualified inspectors." This makes the sentence strictly true AND reinforces the drill's own "generic aide, not the governing standard" framing. The scope question is a good add to the SME list (it's adjacent to the author's flag #1).

### AEC corrections list
1. **aec-2-6:** add the FHWA NBIS source to the screen's Sources list and apply the precision tweak ("in the US, the FHWA's NBIS for public highway bridges").
2. **aec-2-1:** attach both sources (CSI overview + UFGS example) to the MasterFormat/three-part marker; keep the "tends to" hedge.
3. **aec-3-3:** minor wording — "set retention limits by contract."
4. **Source-rank disclosures:** RFI (R4-11) and transmittal (R4-13) resolve to a widely-used industry vendor library rather than CSI/CMAA member materials — note this in the per-screen Sources lists ("industry reference") so the client's SME can substitute member-official citations if desired.
5. Marker resolutions R4-11…R4-23 as listed (no other wording changes).

## Round 4 summary table

| Document | SUPPORTED | NEEDS REVISION | UNSUPPORTED / CONTESTED | Notes |
|---|---|---|---|---|
| module-201.md (10 markers) | 9 | 1 (R4-8 — one unsourced clause; cut or substitute Lu et al.) | 0 | Both Architect priorities (a) and (b) verified against the LIVE page verbatim; reuse spot-checks consistent; E3 resolved by the 201-3-5 authoring note |
| elective-aec.md (13 markers + 1 flagged) | 13 | 0 markers (1 flagged addition: NBIS source + precision tweak on aec-2-6) | 0 | Governance-consistency check passes; 3 markers resolve to rank-noted industry references |

## Round 4 escalation items
- **E8 (minor, sourcing-rank):** three AEC definitional claims (RFI, transmittal, and the submittal definition's vendor half) rest on a widely-used industry vendor library because CSI/CMAA/AIA definitional materials are member-gated. This sits below the dossier's "official outranks vendor" bar but is the best public sourcing available in this domain; the UFGS/AIA/NCEES/FHWA anchors cover the higher-stakes claims with official sources. Recommend: accept for the SME-review-pending draft, and ask the client's SME to supply member-official citations at review. PM sign-off requested on that posture.
- **Closed this round: E3** (few-shot count divergence — resolved by design in 201-3-1/3-5/3-6).
- **Carry-overs:** E4 (browser-verify 403'd URLs — no new additions this round) remains the ship-blocker; E6 (Fable 5 footnote) still open.

---

# Round 5 — module-301 + addon-copilot (2026-07-14)

**Scope:** (1) module-301.md, 30 screens, 8 new `[CITE]` markers, governance-mini folded in; (2) addon-copilot.md, 16 screens, 25 markers, audited against the fresh `copilot.md` fact sheet. Both write-frozen. New sources this round: dossier §6.15 (USPTO trade secrets); copilot.md §5a (citations, file referencing, PowerPoint-from-file, entitlement precision).

## Document 1 — module-301.md

**Reuse-ledger spot-check (not full re-verification):** G-3→301-1-4 and G-9→301-3-3 compared — audited wording and sources intact; 301-3-3 carries the Round 1 Avianca enrichment correctly; 301-2-6's "three categories"→"four categories" edit is a deliberate, internally-consistent change for the new Lesson 2 taxonomy (flag to the Architect only as a diff-note, not an error). Ledger PASSES.

### R5-1 — 301-1-3 (zero-data-retention options) — **Architect uncertainty (1)**
- **Verdict: SUPPORTED — and the "some providers" wording can stand, because TWO providers' ZDR is verified from official docs,** not just Anthropic's: Anthropic — Zero Data Retention available per-organization for the API (https://platform.claude.com/docs/en/manage-claude/api-and-data-retention, dossier §6.2, directly fetched); OpenAI — "Zero Data Retention available on request for eligible endpoints" (https://developers.openai.com/api/docs/guides/your-data, §6.3, directly fetched). Resolve the marker to both URLs. Precision note worth one clause: both providers carve out exceptions (Anthropic: trust-and-safety flags may be retained; some models/features ZDR-ineligible; OpenAI: eligibility by endpoint) — suggested tightened tail: "…where prompts aren't stored at rest (with narrow safety-screening exceptions)."

### R5-2 — 301-2-2 (trade-secret definition) — **Architect uncertainty (2)**
- **Verdict: SUPPORTED — anchored, new official source fetched.** USPTO (https://www.uspto.gov/ip-policy/trade-secret-policy, dossier §6.15): a trade secret has "actual or potential independent economic value by virtue of not being generally known" and is "subject to reasonable efforts to maintain such information secret" — all elements required, protection ceases if any is lost; DTSA 2016 named on the page. The curriculum's wording maps element-for-element. **Go deeper framing call:** anchor + one light softening. The screen already hedges ("argued case by case"); recommend softening "isn't just a leak risk — it's the kind of behavior opposing counsel points at" → "can become evidence in exactly that argument — the kind opposing counsel looks for." Teach as risk logic, not settled doctrine (per §6.15 teaching note). With that tweak, the framing is sound and sourced.

### R5-3 — 301-2-2 (Samsung 2023)
- **Verdict: SUPPORTED.** Dossier §6.12 (TechCrunch + Forbes, two independent outlets). The screen's wording — restriction after "employees pasted confidential source code" — stays inside the confirmed facts and correctly avoids the CONTESTED "three incidents" detail. Resolve to both news URLs.

### R5-4 — 301-3-5 Go deeper (NIST: human oversight/accountability)
- **Verdict: SUPPORTED.** §6.9 — the AI RMF's GOVERN function covers accountability structures, defined roles/responsibility, and risk culture; MANAGE covers response proportionate to impact. The claim's summary ("human oversight, accountability, and defined roles as core elements of governing AI risk") is a fair rendering of Govern. Resolve to https://airc.nist.gov/airmf-resources/airmf/5-sec-core/ + https://www.nist.gov/itl/ai-risk-management-framework. The "Govern function at the scale of one team" framing is apt pedagogy.

### R5-5 — 301-4-1 (2023 corporate-restrictions wave)
- **Verdict: SUPPORTED.** §6.13/§6.12: JPMorgan and the bank wave (Forbes 2023-02-24), Apple (Forbes 2023-05-19, orig. WSJ), Samsung (TechCrunch/Forbes). Resolve to those three URLs. Keep the dossier's caveat available for facilitators: many 2023 bans later relaxed as enterprise tiers matured.

### R5-6 — 301-4-1 Go deeper (Cyberhaven statistics) — **Architect uncertainty (3)**
- **Verdict: SUPPORTED, with the two directed corrections applied.** (a) **Pin the figure:** "grown to over a third" → "grown to over a third (34.8%, up from 27.4% a year earlier)" per the dossier's §6.13 anchor (https://www.cyberhaven.com/press-releases/cyberhaven-report-majority-of-corporate-ai-tools-present-critical-data-security-risks; 2023 figures: https://www.cyberhaven.com/blog/4-2-of-workers-have-pasted-company-data-into-chatgpt). (b) **E8-style rank disclosure:** the body already attributes to Cyberhaven — add to the Sources list: "(industry research by Cyberhaven, a data-security vendor — widely cited; not independent journalism)." The 2025 figure is FAST-CHANGING (annual refresh; the vendor publishes updates).

### R5-7 — 301-4-3 (NIST four functions)
- **Verdict: SUPPORTED.** §6.9 — Govern/Map/Measure/Manage, near-verbatim. Resolve to the airc.nist.gov Core page + NIST hub (+ optionally NIST AI 100-1 PDF).

### R5-8 — 301-4-3 (ISO/IEC 42001)
- **Verdict: SUPPORTED.** §6.10 — first international AI management-system standard, AIMS requirements. Resolve to https://learn.microsoft.com/en-us/compliance/regulatory/offering-iso-42001 with the standing note that iso.org itself 403s automated fetch (E4 list).

### Module-301 corrections list
1. **301-4-1 Go deeper:** pin "over a third" to "(34.8%, up from 27.4%)" and add the vendor-research rank disclosure to the Sources list.
2. **301-2-2 Go deeper:** apply the light softening ("can become evidence in exactly that argument"); add USPTO source to the screen's Sources list.
3. **301-1-3:** resolve to BOTH ZDR URLs (Anthropic + OpenAI); optionally add the "(with narrow safety-screening exceptions)" clause.
4. Marker resolutions R5-3/4/5/7/8 as listed (no wording changes).

**Module-301 verdict count: 8 of 8 SUPPORTED (3 with directed corrections), 0 NEEDS REVISION, 0 UNSUPPORTED/CONTESTED.**

## Document 2 — addon-copilot.md (25 markers, audited against copilot.md)

**Bulk resolutions (SUPPORTED, sources per copilot.md §§1–5a; only exceptions and priority items broken out below):**
- cop-1-1: which-Copilot family (§1); M365 Copilot licensing + Graph grounding (§3a); consumer Copilot as distinct product (§1/§2a); Go deeper product family — GitHub/Security/Copilot Studio, separately licensed (§3b + which-copilot page). **Copilot Pro check (coordinator item 4): PASSES — nothing in the pack references Pro as current.** Optional enrichment: one sentence in the same Go deeper noting the consumer paid tier is now Microsoft 365 Premium ($19.99/mo), replacing the discontinued Copilot Pro (non-renewal date pending manual verification) — recommended, since learners with old Pro subscriptions will ask.
- cop-1-2: multi-vendor subprocessors (§3a); models regularly updated (§3a); Go deeper per-surface roster incl. Researcher/Excel/Cowork (§3a, R3-6) and the EU Data Boundary exclusion (§3a). All SUPPORTED — this screen is exemplary use of the factsVersion mechanism.
- cop-1-3: no-training (§2b); logged/retained under EDP (§2b); Bing separate-controller boundary (§2b); consumer outside EDP (§2a). All SUPPORTED.
- cop-1-4 / cop-1-5: EDP-via-Entra and no-training-vs-logging distinction (§2b) — SUPPORTED; cop-1-5's "vanish after each session is superseded" explicitly implements the Round 2 C4 correction. 
- cop-2-1: Graph grounding + "at least view permissions" model (§3a; near-verbatim from the privacy page) — SUPPORTED; the permission-hygiene caveat matches R4-C3's teaching note.
- cop-2-2 Go deeper + cop-2-6: Excel OneDrive/SharePoint + AutoSave + table format (§4.4a/R3, format-data support page) — SUPPORTED. **PowerPoint draft-from-Word (least-certain #5): verified current** — official support doc "Create a new presentation with Copilot in PowerPoint" ("Create presentation from file"; <24 MB Word docs; human review required) — copilot.md §5a; content via search corroboration, browser-verify per E4.
- cop-2-3 second marker (grounded answers link their sources): SUPPORTED with a strong official anchor — the M365 privacy page states stored interactions include "citations to any information used to ground Copilot's response," and the Copilot Chat FAQ says responses provide "linked citations" (§5a).
- cop-3-1 body: Copilot Chat included capabilities (§2b features list) — SUPPORTED. cop-3-1 Go deeper licensing-requirement marker: "paid per-user add-on on a qualifying Microsoft 365 subscription" — SUPPORTED verbatim from the enterprise page (§3a).

### R5-9 — cop-1-1 (Copilot Chat entitlement scope) — **coordinator item 2 / author least-certain #2**
- **Verdict: NEEDS REVISION (one qualifier).** "Included with Microsoft 365 subscriptions at no extra per-seat cost" is close but under-scoped: Microsoft's pricing page scopes inclusion to "**eligible Microsoft 365 business and enterprise customers**," and some features carry **Standard vs Priority access** usage limits (file upload, image generation). **Corrected wording:** "included with eligible Microsoft 365 business and enterprise subscriptions at no extra per-seat cost (some features have usage limits)." Sources: copilot.md §5a (learn FAQ + pricing page + standard-vs-priority support page).

### R5-10 — cop-2-3 first marker (referencing files/meetings) — **author least-certain #1**
- **Verdict: SUPPORTED, with an E4 tag.** The feature is documented on official Microsoft pages — reference files/emails/meetings in prompts (up to 20 items, "/" syntax, OneDrive/SharePoint files under the user's permissions; paid license required) — but the specific support pages resisted clean automated fetch; resolution carries *(pending manual verification)*. Sources: copilot.md §5a (Insider blog + support URLs). The screen's hedged wording ("referencing features let you attach or point to a specific file or meeting") is exactly the right altitude — keep it; do not name the "/" mechanism in learner text (it's the most changeable detail).

### R5-11 — cop-3-1 Go deeper ([SEAT PRICE]) — **coordinator item 1: a single price is wrong by design**
- **Verdict: NEEDS REVISION (by design — placeholder awaiting this resolution).** The verified state is **segmented pricing**; direct the Architect to replace the placeholder with a mini-table, verbatim from copilot.md §3a:
  | Segment | Price (annual commitment) | Source, access date |
  |---|---|---|
  | Enterprise | **$30.00/user/mo** ($31.50 monthly-billed) | microsoft.com/…/copilot/enterprise, 2026-07-14 |
  | Business (SMB add-on) | **$21.00/user/mo — promo $18.00 through 2026-09-30** ($25.20 monthly-billed) | microsoft.com/…/copilot/business + /pricing, 2026-07-12/14 |
  | (Bundles exist) | Business Premium w/ Copilot $32.00; Business Standard w/ Copilot $23.50 | same pricing page |
  Plus the block's existing re-verify-before-delivery rule (keep) and the diary date 2026-09-30. **Worked-example direction:** the cop-3-1 body's arithmetic should name ONE tier explicitly — recommend the enterprise seat: "$30/month seat (enterprise list price, verified 2026-07-14)" → against ~$240/month of time saved, break-even ≈ **23 minutes of genuinely licensed-feature time savings per month** at $80/h ($30 ÷ $80 = 0.375 h). At the SMB $21 price, break-even ≈ 16 minutes. The cop-3-5 drill's `[SEAT PRICE]` placeholder should reference the same labeled tier.

### R5-12 — cop-1-3 / cop-1-4 (consumer delta) — **coordinator item 3: the strengthening**
- **Verdict: current markers SUPPORTED; STRENGTHENING RECOMMENDED.** The pack deliberately asserts only "outside workplace protections," respecting the dossier's old gap. That gap is now closed with an official source (copilot.md §2a): **consumer Copilot uses conversations for AI training by default**, with opt-out controls, and — the teachable jewel — **signing in with an Entra ID work account automatically excludes you from training, license or no license.** Recommended upgrades: (a) cop-1-3 third bullet → "Consumer Copilot (personal account): Microsoft uses consumer conversations for AI training by default (an opt-out exists); work-account sign-in is automatically excluded. Treat it as public until verified." (b) cop-1-4's explanation gains one sentence: "The same product trains on the personal account's conversations by default — the Entra sign-in is what flips it off." Sources: https://support.microsoft.com/en-us/microsoft-copilot/privacy-faq-for-microsoft-copilot + privacy-controls page. This is the single sharpest free-vs-work fact in the pack — teaching it makes cop-1-4's quiz land twice as hard.

### R5-13 — cop-3-4 (paste vs in-place grounding) — **coordinator item 5**
- **Verdict: SUPPORTED as pedagogy, consistent with documented mechanics — with one tightening.** The underlying facts hold: both destinations carry EDP (no-training, logged), so the tier logic alone doesn't distinguish B from C — the screen correctly says so. What makes C a "bigger exposure decision" is documentable: in-place grounding reads the contract under its **existing SharePoint permissions** (permission-trimmed at source), while pasting/uploading creates a **copy outside the access-controlled location** (uploaded files are stored to the user's OneDrive; chat content persists under chat retention) — the original document's ACL no longer governs the copy. Suggested tightened clause: "pasting creates a copy outside the contract's access-controlled home — the licensed tier reads it in place, under the document's own permissions." Sources: M365 privacy page (permission model) + learn FAQ (uploads stored in the user's OneDrive). The "your firm's policy governs" deferral stays — correct, and matches the author's least-certain #4 note (client-policy confirmation is a delivery-time step, not an audit item).

### R5-14 — Copilot Studio metered-agents honesty note — **coordinator item 6**
- **Decision: YES — one line, in cop-1-1's Go deeper** (it already introduces Copilot Studio, so the note lands where the reader meets the name): "One honest wrinkle: some agents inside the *free* Copilot Chat bill separately through metered Copilot Studio consumption — they're off by default, but 'included' has a metered edge." Source: https://learn.microsoft.com/en-us/copilot/faq (agents "billed based on metered consumption," off by default; admins must set up a Copilot Studio subscription). L3 needs no change — cop-3-1's free-tier framing ("general questions, web-grounded drafting") stays accurate.

### Addon-copilot corrections list
1. **cop-3-1 Go deeper:** replace [SEAT PRICE] with the segmented mini-table (R5-11); label the worked example's tier (enterprise $30; break-even ≈ 23 min/month at $80/h) and align cop-3-5's placeholder.
2. **cop-1-1:** entitlement qualifier — "eligible Microsoft 365 business and enterprise subscriptions… (some features have usage limits)" (R5-9).
3. **cop-1-3 + cop-1-4:** strengthen with the consumer-trains-by-default fact and the Entra-sign-in flip (R5-12) — recommended, not blocking.
4. **cop-1-1 Go deeper:** add the Copilot Studio metered-edge line (R5-14); optionally add the M365-Premium-replaces-Copilot-Pro sentence.
5. **cop-3-4:** tighten the option-C reasoning to name the mechanism — copy leaves the access-controlled location (R5-13).
6. **cop-2-3:** referencing-feature marker resolves with *(pending manual verification)* (R5-10); citations marker resolves to the privacy page + FAQ.
7. Remaining marker resolutions per the bulk list above (no wording changes).

## Round 5 summary table

| Document | SUPPORTED | NEEDS REVISION | UNSUPPORTED / CONTESTED | Notes |
|---|---|---|---|---|
| module-301.md (8 markers) | 8 (3 with directed corrections) | 0 | 0 | Both ZDR providers verified official — "some providers" stands; trade secrets anchored to USPTO; Cyberhaven pinned + rank-disclosed; reuse ledger passes |
| addon-copilot.md (25 markers) | 23 | 2 (R5-9 entitlement qualifier; R5-11 seat-price placeholder → segmented table, by design) | 0 | Consumer-training strengthening recommended (R5-12); metered-agents note added (R5-14); Copilot Pro check clean; pricing-rule discipline held perfectly — no stale price anywhere |

## Round 5 escalation items
- **E9 (recommendation requiring Architect/PM buy-in):** the R5-12 consumer-training strengthening changes the pack's governance posture from "unknown, treat as public" to "known: trains by default, Entra flips it off." Strictly better teaching and now fully sourced — but it makes a vendor-behavior claim learners may repeat to IT departments, so the pack team should consciously adopt it (with the monthly refresh guard) rather than have it slipped in by audit.
- **Carry-overs:** E4 grows by three browser-verify items (PowerPoint-from-file support page; Word referencing Insider blog/support pages; plus the standing OpenAI/HIPAA/chatgpt.com set). E6 (Fable 5 footnote) still open. E8 (AEC vendor-reference posture) still awaiting PM sign-off. E7 freeze held for both documents this round.

---

# Round 6 — module-401 (2026-07-14)

**Scope:** module-401.md, 31 screens, write-frozen. **21 new `[CITE]` markers**, mapped to dossier-401.md (which the author could not anchor to — mapping done this round; new anchors added as dossier-401 §R6-A…R6-K). Checks (a)–(d) from the coordinator covered at the end.

## The author's three flagged uncertainties

### R6-1 — 401-3-6 (the "trifecta") — **flag 1**
- **Verdict: NEEDS REVISION (attribution + one leg).** My call: **attribute by name** — the framing has a specific, verifiable author: security researcher **Simon Willison**, "the lethal trifecta" (2025-06-16, fetched — dossier-401 §R6-F). Two corrections: (a) the screen's "security practitioners have converged on flagging exactly that combination" becomes "security researcher Simon Willison coined the 'lethal trifecta' for exactly this combination, and the framing is now widely used"; (b) **align the third leg** — Willison's canonical trifecta is private-data access + untrusted-content exposure + **the ability to externally communicate (exfiltrate)**, not generic "ability to act." Suggested combined wording: "untrusted input + access to things worth stealing + a channel to send them out." The screen's Rule 2 ("break the trifecta") survives unchanged and matches Willison's own advice. Source: https://simonwillison.net/2025/Jun/16/the-lethal-trifecta/. Do NOT present as standards-body consensus — though OWASP's LLM01 mitigations (least privilege, human approval, content segregation) point the same direction and can be cited alongside (dossier-401 §1.2).

### R6-2 — 401-4-3 (slopsquatting) — **flag 2**
- **Verdict: NEEDS REVISION (soften one verb, per the verified record).** The strongest available sourcing, now fetched (dossier-401 §R6-G): **peer-reviewed** — Spracklen et al., USENIX Security 2025: ≥5.2% (commercial) / 21.7% (open-source) of generated package references hallucinated; 205,474 unique hallucinated names; "a novel form of package confusion attack" (https://arxiv.org/abs/2406.10279). **Registration evidence** — a security researcher (Bar Lanyado, Lasso Security) registered the hallucinated `huggingface-cli` as a benign PoC; it drew 15,000+ downloads and was referenced by an Alibaba repo — but The Register (2024-03-28) records no known *actual malicious* use at publication. **Corrected wording:** "models can hallucinate package names and APIs that don't exist; researchers have demonstrated registering such names — one hallucinated package drew 15,000+ downloads — and security teams warn attackers can do the same, a supply-chain risk dubbed slopsquatting." The Go deeper's "verify each dependency exists in the official registry AND is the package I think it is" check is exactly right — keep.

### R6-3 — 401-1-1 Go deeper prose ("reasoning tokens billed like output even when hidden") — **flag 3**
- **Verdict: VERIFIED at both major providers, near-verbatim — no per-provider qualification needed, but attach sources.** OpenAI (fetched): "While reasoning tokens are not visible via the API, they still occupy space in the model's context window and **are billed as output tokens**." Anthropic (dossier-401 §3.2): full thinking billed as output even when display is summarized/omitted ("You are billed for the full thinking process, not the thinking content visible in the response"). "Usually" can stay or tighten to "at the major providers." Sources: https://developers.openai.com/api/docs/guides/reasoning ; https://platform.claude.com/docs/en/build-with-claude/adaptive-thinking.

## Remaining markers

### R6-4 — 401-1-1 (reasoning modes exist; latency/cost trade)
- **Verdict: SUPPORTED.** Anthropic adaptive-thinking docs (§3.1–3.2: thinking "adds latency and should only be used when it will meaningfully improve answer quality, typically for problems that require multi-step reasoning") + OpenAI reasoning guide ("lower effort favors speed and lower token usage… at higher effort the model thinks more completely"). Resolve to both URLs.

### R6-5 — 401-1-1 Go deeper (provider snapshot)
- **Verdict: NEEDS REVISION — the snapshot is stale on two of three clauses.** (a) "Anthropic exposes extended thinking with a configurable token budget" — **outdated:** `budget_tokens` is deprecated and 400-errors on current models; current state is **adaptive thinking + effort levels** (§3.1). (b) "OpenAI ships dedicated reasoning models" — imprecise: reasoning is **integrated into the GPT-5.x line** via `reasoning.effort` (none→xhigh) and `reasoning.mode: "pro"` (§R6-D), not separate models. (c) Google clause fine directionally; resolve to https://ai.google.dev/gemini-api/docs/thinking with an E4 tag (official URL; not machine-verified this pass). **Corrected snapshot:** "Anthropic's current models use adaptive thinking with an effort dial; OpenAI's GPT-5.x line has a reasoning-effort setting (plus a 'pro' mode); Gemini offers thinking configuration." The block's own "names and knobs rot fast" disclaimer is doing its job — this is exactly the rot it predicted, caught at audit.

### R6-6 — 401-1-2 (chain-of-thought improves multi-step performance)
- **Verdict: SUPPORTED.** Wei et al. 2022 fetched (dossier-401 §R6-A): "generating a chain of thought… significantly improves the ability of large language models to perform complex reasoning." Resolve to https://arxiv.org/abs/2201.11903. Consistent with dossier §5.6's audited caveats (current models often reason natively; general instructions can beat prescriptive step lists).

### R6-7 — 401-1-2 (stated reasoning can be unfaithful)
- **Verdict: SUPPORTED — with Anthropic's own research, fetched (§R6-B).** "Reasoning models don't always say what they think" (2025-04-03): models mentioned decisive hints ~25% of the time (Claude 3.7 Sonnet); "a substantial majority of answers, then, were unfaithful." Resolve to https://www.anthropic.com/research/reasoning-models-dont-say-think. Keep percentages out of learner text (model-generation-specific); the screen's "review material, not proof" framing matches the research's conclusion precisely.

### R6-8 / R6-9 — 401-2-2 + Go deeper (RAG mechanics; embeddings)
- **Verdict: SUPPORTED.** Anthropic's contextual-retrieval post (fetched, §R6-C) describes exactly the taught pipeline: chunking, "vector embeddings that encode meaning," semantic-similarity retrieval, relevant chunks "added to the prompt." Resolve both markers to https://www.anthropic.com/news/contextual-retrieval (+ the audited context-windows reuse already on-screen). The three failure modes are sound pedagogy consistent with the source's own motivation (traditional RAG's retrieval misses).

### R6-10 — 401-2-3 (agentic systems; elevated oversight)
- **Verdict: SUPPORTED.** Dossier-401 §2.1–2.2: Anthropic's official agents-vs-workflows definition, checkpoints/guardrails/sandboxing, compounding errors; OWASP "human approval for high-risk actions" (§1.2). Resolve to https://www.anthropic.com/engineering/building-effective-agents + the OWASP page.

### R6-11 — 401-2-3 Go deeper (current agent surfaces)
- **Verdict: SUPPORTED (composite of officials).** Computer/browser-use: Anthropic computer-use tool docs (referenced in the audited pricing fetch); coding agents: GitHub Copilot coding agent responsible-use docs (R5/dossier-401 §4.1 family); connector/workflow agents: M365 Copilot agents (copilot.md/learn FAQ). The "what can it do without me seeing it first" classifier is pedagogy — apt.

### R6-12 — 401-3-1 (OWASP ranks injection #1)
- **Verdict: SUPPORTED.** LLM01:2025 — literally the first-ranked risk (dossier-401 §1.1). Resolve to https://genai.owasp.org/llmrisk/llm01-prompt-injection/.

### R6-13 — 401-3-1 Go deeper (shared channel; no reliable escaping)
- **Verdict: SUPPORTED.** OWASP: inputs work "as long as the model parses them," no fool-proof prevention (§1.3); Greshake: applications "blur the line between data and instructions" (§1.4); NCSC: "there is only ever 'next token'" (§R6-E). The SQL-injection contrast is the NCSC's own explicit comparison — strengthen the resolution by citing it.

### R6-14 — 401-3-2 (indirect injection documented)
- **Verdict: SUPPORTED.** OWASP (indirect definition) + Greshake et al. (canonical paper, demonstrated against production Bing Chat) + NCSC advisory. Resolve to all three (NCSC with E4 tag).

### R6-15 — 401-3-2 Go deeper (demonstrated attacks + vendor responses)
- **Verdict: SUPPORTED.** Greshake demonstrated the class against real products; OWASP documents provider mitigations as a defense layer; NCSC's 2025 advisory confirms ongoing vendor/agency response. The screen wisely avoids naming specific patched incidents ("specific incidents age quickly") — keep that design. Resolve to Greshake + OWASP + NCSC.

### R6-16 — 401-3-3 (cannot be fully prevented; layered mitigations)
- **Verdict: SUPPORTED.** OWASP verbatim ("unclear if there are fool-proof methods of prevention") — direct fetch; NCSC "may never be totally mitigated… reduce the risk and impact instead," and — worth adding to the screen's honesty — NCSC's sharpest line: if residual risk is intolerable, "it may not be a good use case for LLMs." NCSC primary URL on the E4 browser-verify list; position corroborated by four independent outlets.

### R6-17 — 401-4-1 (leaderboards measure general preference)
- **Verdict: SUPPORTED, with a naming update.** Arena's own methodology page (fetched): crowdsourced pairwise votes on anonymous side-by-side responses, aggregated into rankings — general human preference by construction. **Correction: LMArena has rebranded — lmarena.ai now 301-redirects to arena.ai.** Suggested text: "e.g. Arena (formerly LMArena)." The "may not predict your task" caution is the contrapositive of Anthropic's audited task-specific eval guidance (dossier-401 §6.1). Resolve to https://arena.ai/how-it-works.

### R6-18 — 401-4-1 Go deeper (benchmark contamination)
- **Verdict: SUPPORTED.** Zhou et al. 2023 (fetched, §R6-H): benchmark leakage "can dramatically boost the evaluation results… unreliable assessment of model performance." Resolve to https://arxiv.org/abs/2311.01964. (Goodhart's-law clause is standard framing — pedagogy, no cite needed.)

### R6-19 — 401-5-1 (SOC 2 / ISO 27001 as standard diligence artifacts)
- **Verdict: SUPPORTED — thinnest anchor of the round, wording already appropriately modest.** AICPA SOC 2 (canonical URL, E4 browser-verify) + ISO/IEC 27001 via Microsoft's official compliance page + the M365 Copilot privacy page's own compliance list as a live example (dossier-401 §R6-K). The claim is a professional-practice statement, not a spec — the screen's "standard artifacts to request" phrasing is right-sized; do not strengthen.

### R6-20 — 401-5-2 (GDPR Art. 33, 72 hours)
- **Verdict: SUPPORTED — verbatim.** "Without undue delay and, where feasible, not later than 72 hours after having become aware of it" (https://gdpr-info.eu/art-33-gdpr/, fetched). The screen's paraphrase is accurate, including the "where feasible" nuance being fairly compressed to "clocks can be short."

### R6-21 / R6-22 — 401-5-3 + Go deeper (EU AI Act)
- **Verdict: SUPPORTED.** In force 2024, first comprehensive AI law, phased, risk-tiered — dossier §6.10 + dossier-401 §7.1 (Digital Omnibus now official). The Go deeper's tier structure matches the official page. **Currency check (coordinator item b): PASSES gracefully** — the module states *no dates at all*, so 2026-08-02's arrival next month cannot stale it; the Go deeper's "deadlines and guidance documents are still landing" is accurate. Optional (not required): a facilitator-note pointing at dossier-401 §7.1's dated timeline (2026-08-02 general applicability; 2027-12-02/2028-08-02 high-risk waves) for delivery-time Q&A. Resolve to https://digital-strategy.ec.europa.eu/en/policies/regulatory-framework-ai (+ eur-lex).

## Coordinator checks
- **(a) Incident-response lesson (401-5-2): PASSES the thin-source constraint.** The practice-guidance label is present and prominent; the only hard factual claim is GDPR Art. 33 (verified verbatim). NIST is not claimed on-screen — correct. Optional: add "informed by standard incident-response practice (e.g. NIST SP 800-61r3)" to a facilitator note, not learner text.
- **(b) EU AI Act currency:** passes — see R6-21/22.
- **(c) Reused audited sources spot-check: PASSES** — 401-1-3 structured outputs (R4-10 ✓), 401-2-2 context windows (R4-3 ✓), 401-2-4 NIST RMF Core (R5-4 ✓), 401-4-3 hallucination paper (R1 ✓); all URLs and framings intact.
- **(d) Evergreen:** the four factsVersion Go deepers (401-1-1, 401-2-3, 401-3-2, 401-5-3) added to evergreen-strategy.md's named list, plus an Arena-rebrand monitoring note.

## Round 6 corrections list
1. **401-3-6:** attribute the trifecta to Simon Willison by name (with URL) and align the third leg to external-communication/exfiltration ability (R6-1).
2. **401-4-3:** soften "attackers have begun registering" → "researchers have demonstrated registering… and security teams warn attackers can do the same" with the USENIX + The Register sources (R6-2).
3. **401-1-1 Go deeper:** replace the stale provider snapshot — Anthropic adaptive thinking + effort (not token budgets); OpenAI reasoning integrated in GPT-5.x via reasoning.effort (not dedicated models); Gemini clause keeps with E4-tagged URL (R6-5). Attach the two billing sources for the reasoning-tokens sentence (R6-3).
4. **401-4-1:** "LMArena" → "Arena (formerly LMArena)" with https://arena.ai/how-it-works (R6-17).
5. **401-3-3 (optional strengthening):** add NCSC's "may not be a good use case for LLMs" line (R6-16).
6. Marker resolutions for all SUPPORTED items as listed (no other wording changes).

## Round 6 summary table

| Verdict | Count | Items |
|---|---|---|
| SUPPORTED | 18 of 21 | R6-4, R6-6…R6-22 (excl. below) |
| NEEDS REVISION | 3 | R6-1 (trifecta attribution + third leg), R6-2 (slopsquatting verb), R6-5 (stale provider snapshot) |
| UNSUPPORTED / CONTESTED | 0 | — |

**Notable:** the author's three flagged uncertainties were exactly the three NEEDS REVISION items plus one verified-clean (billing) — good self-calibration. The 401-1-1 Go deeper going stale *before first audit* (budget_tokens → adaptive thinking) is the strongest evidence yet for the factsVersion mechanism: it was written weeks after the API change and still carried the old surface.

## Round 6 escalation items
- **None new.** All three corrections are directed and mechanical. Carry-overs: **E4** grows by three (NCSC advisory primary URL; AICPA SOC 2 page; ai.google.dev thinking page) on top of the standing set; E6, E8, E9 still awaiting their respective calls; E7 freeze held.
