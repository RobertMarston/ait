# Scaffold Dossier — Source List

All sources accessed 2026-07-11 or 2026-07-12. Credibility legend: **[OFFICIAL]** provider/gov documentation or policy page; **[BLOG]** provider engineering/research blog; **[PAPER]** peer-reviewed or primary research paper; **[NEWS]** reputable news outlet; **[REF]** reputable third-party reference/explainer.

## Anthropic (official docs — primary anchor set)
- https://platform.claude.com/docs/en/about-claude/models/overview — **[OFFICIAL]** Current Claude lineup, specs, positioning, cutoffs. Directly fetched.
- https://platform.claude.com/docs/en/about-claude/pricing — **[OFFICIAL]** Per-MTok pricing, caching/batch multipliers, tokenizer note, token FAQ. Directly fetched.
- https://platform.claude.com/docs/en/build-with-claude/context-windows — **[OFFICIAL]** Context-window definition, sizes, context rot, thinking-token accounting. Directly fetched.
- https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/overview — **[OFFICIAL]** Prompt-engineering entry point; success-criteria precondition. Directly fetched.
- https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/claude-prompting-best-practices — **[OFFICIAL]** Consolidated living reference for all Claude prompting techniques (former sub-pages redirect here). Directly fetched.
- https://platform.claude.com/docs/en/build-with-claude/structured-outputs — **[OFFICIAL]** Schema-guaranteed output feature (referenced from best-practices).
- https://www.anthropic.com/research/tracing-thoughts-language-model — **[BLOG]** Anthropic interpretability research; planning-ahead and motivated-reasoning findings. Directly fetched.
- https://www.anthropic.com/engineering/effective-context-engineering-for-ai-agents — **[BLOG]** Context-rot mechanics and mitigation (linked from official docs).

## OpenAI
- https://developers.openai.com/api/docs/models — **[OFFICIAL]** Current GPT lineup (GPT-5.6 Sol/Terra/Luna; 1.05M context). Directly fetched.
- https://developers.openai.com/api/docs/pricing — **[OFFICIAL]** Token pricing for all current models. Directly fetched.
- https://developers.openai.com/api/docs/guides/prompt-engineering — **[OFFICIAL]** OpenAI prompt-engineering guide (six strategies). Directly fetched (redirect from platform.openai.com).
- https://help.openai.com/en/articles/4936856-what-are-tokens-and-how-to-count-them — **[OFFICIAL]** Token rule of thumb. NOTE: 403 to automated fetch; confirmed via snippets + Anthropic corroboration.
- https://arxiv.org/abs/2509.04664 — **[PAPER]** "Why Language Models Hallucinate" (Kalai, Nachum et al., OpenAI). Directly fetched (arXiv mirror of the OpenAI publication).
- https://arxiv.org/abs/2203.02155 — **[PAPER]** InstructGPT / RLHF (Ouyang et al., 2022). Directly fetched.
- https://openai.com/index/gpt-5-6-preferred-model-microsoft-365-copilot/ — **[BLOG]** GPT-5.6 as M365 Copilot preferred model. NOTE: 403 to fetch; title/snippet only — medium confidence.

## Google
- https://ai.google.dev/gemini-api/docs/models — **[OFFICIAL]** Gemini lineup and positioning. Directly fetched.
- https://ai.google.dev/gemini-api/docs/gemini-3 — **[OFFICIAL]** Gemini 3 context window (1M in / 64k out). Directly fetched.
- https://ai.google.dev/gemini-api/docs/pricing — **[OFFICIAL]** Gemini API pricing. Directly fetched.
- https://ai.google.dev/gemini-api/docs/prompting-strategies — **[OFFICIAL]** Gemini prompt-design strategies guide. Directly fetched.

## Microsoft / GitHub
- https://learn.microsoft.com/en-us/microsoft-365/copilot/which-copilot-for-your-organization — **[OFFICIAL]** Copilot product family map (ms.date 2026-03-24). Directly fetched.
- https://learn.microsoft.com/en-us/microsoft-365/copilot/copilot-subprocessor-overview — **[OFFICIAL]** AI-subprocessor architecture; Anthropic Claude in Researcher/Excel/Cowork (ms.date 2026-06-03). Directly fetched.
- https://learn.microsoft.com/en-us/microsoft-365/copilot/copilot-anthropic-apps — **[OFFICIAL]** Claude models in M365 Copilot apps.
- https://learn.microsoft.com/en-us/microsoft-365/copilot/microsoft-365-copilot-application-card — **[OFFICIAL]** M365 Copilot model composition (Azure OpenAI GPT + Anthropic Claude).
- https://docs.github.com/en/copilot/reference/ai-models/supported-models — **[OFFICIAL]** GitHub Copilot multi-vendor model list. Directly fetched.

## Meta
- https://ai.meta.com/blog/llama-4-multimodal-intelligence/ — **[BLOG/OFFICIAL]** Llama 4 announcement (Scout/Maverick/Behemoth). Directly fetched.
- https://ai.meta.com/blog/introducing-muse-spark-msl/ — **[BLOG/OFFICIAL]** Muse Spark announcement (closed-weight frontier pivot). Directly fetched.
- https://about.fb.com/news/2026/04/introducing-muse-spark-meta-superintelligence-labs/ — **[BLOG/OFFICIAL]** Corporate announcement of Muse Spark / MSL. Directly fetched.

## Other providers
- https://docs.x.ai/developers/models — **[OFFICIAL]** xAI Grok lineup/specs/pricing. Directly fetched.
- https://mistral.ai/models/ — **[OFFICIAL]** Mistral model family and positioning. Directly fetched.
- https://cohere.com/blog/command-a-plus — **[BLOG/OFFICIAL]** Command A+ announcement. Directly fetched.
- https://docs.cohere.com/docs/models — **[OFFICIAL]** Cohere model docs. Directly fetched.
- https://docs.aws.amazon.com/nova/latest/userguide/what-is-nova.html — **[OFFICIAL]** Amazon Nova family (v1 guide; Nova 2 flagged). Directly fetched.
- DeepSeek — **NO OFFICIAL SOURCE VERIFIED.** Third-party aggregators only; excluded from teachable claims.

## Explainers (Area 1)
- https://cset.georgetown.edu/article/the-surprising-power-of-next-word-prediction-large-language-models-explained-part-1/ — **[REF]** Georgetown CSET lay explainer of next-token prediction, pretraining, and the instruction-tuning gap. Directly fetched.

## Added during curriculum audit (2026-07-12)
- https://arxiv.org/abs/2307.03172 — **[PAPER]** "Lost in the Middle" (Liu et al., 2023, TACL): mid-context information degradation. Directly fetched.
- https://www.law.berkeley.edu/wp-content/uploads/archive/2025/12/Mata-v-Avianca-Inc.pdf — **[PRIMARY/court]** Mata v. Avianca opinion (fabricated ChatGPT citations, sanctions).
- https://www.cnn.com/2023/05/27/business/chat-gpt-avianca-mata-lawyers — **[NEWS]** Contemporary coverage of the Avianca fake-citations case.
- https://learn.microsoft.com/en-us/copilot/microsoft-365/microsoft-365-copilot-privacy — **[OFFICIAL]** M365 Copilot privacy/permissions/no-training/accuracy page (ms.date 2026-07-09). Directly fetched. Anchor for five audit items.
- https://support.microsoft.com/en-us/topic/format-data-for-copilot-in-excel-1604c8eb-57f1-4db1-8363-d53336228c65 — **[OFFICIAL]** Copilot in Excel data-format requirements (table format).
- https://www.anthropic.com/company — **[OFFICIAL]** Anthropic positioning: "reliable, interpretable, and steerable AI systems." Directly fetched.
- https://techcrunch.com/2025/10/06/sam-altman-says-chatgpt-has-hit-800m-weekly-active-users/ — **[NEWS]** ChatGPT 800M weekly active users (OpenAI DevDay announcement, 2025-10-06).
- https://gdpr-info.eu/art-9-gdpr/ — **[REF/official-law mirror]** GDPR Art. 9 special categories incl. health data. Directly fetched.
- https://oag.ca.gov/privacy/ccpa — **[OFFICIAL/gov]** California AG CCPA page. Directly fetched.
- https://www.hhs.gov/hipaa/for-professionals/privacy/index.html — **[OFFICIAL/gov]** HIPAA Privacy Rule. 403 to automated fetch; canonical URL, verify in browser.

## Added for pricing.md (2026-07-12)
- https://platform.claude.com/docs/en/about-claude/pricing — **[OFFICIAL]** Anthropic API pricing. Re-fetched 2026-07-12 for pricing.md; matches PM 2026-06 cross-check, no drift.
- https://developers.openai.com/api/docs/pricing — **[OFFICIAL]** OpenAI API pricing. Re-fetched 2026-07-12 (GPT-5.6/5.5/5.4 families incl. cached-input rates).
- https://ai.google.dev/gemini-api/docs/pricing — **[OFFICIAL]** Gemini API pricing. Re-fetched 2026-07-12 (incl. prompt-size tiering on Pro models).
- https://claude.com/pricing — **[OFFICIAL]** Claude consumer/team subscription plans (Pro $20/mo, Max from $100/mo, Team seats, Enterprise seat+usage). Directly fetched 2026-07-12.
- https://chatgpt.com/pricing/ — **[OFFICIAL]** ChatGPT plan pricing (Plus $20/mo). 403 to automated fetch; snippet-corroborated — browser-verify.
- https://help.openai.com/en/articles/6950777-what-is-chatgpt-plus — **[OFFICIAL]** ChatGPT Plus description. 403 to automated fetch; snippet-corroborated.

## Added during Round 2 curriculum audit (2026-07-12)
- https://platform.claude.com/docs/en/api/messages — **[OFFICIAL]** Anthropic Messages API reference: temperature parameter semantics; non-determinism note. Directly fetched.
- https://arxiv.org/abs/1508.07909 — **[PAPER]** Sennrich et al., canonical byte-pair-encoding subword tokenization paper (ACL 2016). Directly fetched.

## Added during Round 3 curriculum audit (2026-07-12)
- https://arxiv.org/abs/2310.13548 — **[PAPER]** Sharma et al. (Anthropic), "Towards Understanding Sycophancy in Language Models" (ICLR 2024): sycophancy is a general behavior of state-of-the-art assistants, linked to human-preference training. Directly fetched.
- https://ai.meta.com/blog/llama-4-multimodal-intelligence/ — **[BLOG/OFFICIAL]** Re-verified by lead auditor 2026-07-12: Llama 4 weights downloadable on llama.com/Hugging Face; Scout fits a single H100 (self-hosting). Directly fetched.

## Added during Round 4 curriculum audit (2026-07-12)

### Module 201 (prompting)
- https://arxiv.org/abs/2005.14165 — **[PAPER]** Brown et al. 2020, "Language Models are Few-Shot Learners" — in-context learning without gradient updates. Directly fetched.
- https://arxiv.org/abs/2104.08786 — **[PAPER]** Lu et al., "Fantastically Ordered Prompts" (ACL 2022) — few-shot example-order sensitivity. Directly fetched.
- https://ai.google.dev/gemini-api/docs/structured-output — **[OFFICIAL]** Gemini structured output: responses constrained to a caller-supplied JSON Schema. Directly fetched.
- (Live re-verification) https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/claude-prompting-best-practices — **[OFFICIAL]** Re-fetched 2026-07-12: "Ground responses in quotes" long-document technique and "Add context to improve performance" (motivation) sections confirmed verbatim.

### AEC elective (Area 7)
- https://platform.claude.com/docs/en/build-with-claude/vision — **[OFFICIAL]** Claude vision docs incl. Limitations (hallucination on low-quality/small images; approximate spatial reasoning and counting). Directly fetched.
- https://ncees.org/licensure/ — **[OFFICIAL body]** NCEES: only licensed engineers may prepare/sign/seal engineering drawings; public-protection mandate. Directly fetched.
- https://www.fhwa.dot.gov/bridge/nbis.cfm — **[OFFICIAL/gov]** FHWA National Bridge Inspection Standards (23 CFR 650 Subpart C; highway bridges on public roads). Directly fetched.
- https://www.csiresources.org/standards/overview — **[OFFICIAL body]** CSI standards overview: MasterFormat; SectionFormat/PageFormat. Directly fetched. (Detailed SectionFormat doc is member-gated.)
- https://www.wbdg.org/FFC/DOD/UFGS/UFGS%2001%2033%2000.pdf — **[OFFICIAL/gov spec]** UFGS 01 33 00 Submittal Procedures; public official spec exhibiting the Part 1/2/3 section structure. (PDF; not machine-parsed in full.)
- https://learn.aiacontracts.com/articles/6378493-the-fundamentals-of-change-orders-in-construction/ — **[OFFICIAL body]** AIA Contract Documents: A201-2017 change-order definition; G701. Directly fetched.
- https://aiacontracts.com/documents/g701-2017 — **[OFFICIAL body]** AIA G701-2017 Change Order form page.
- https://www.procore.com/library/rfi-construction — **[Industry vendor reference]** RFI definition/process. Directly fetched. Not a standards body — SME may substitute CSI/CMAA member materials.
- https://www.procore.com/library/construction-submittals — **[Industry vendor reference]** Submittals definition/review process.
- https://www.procore.com/en-gb/library/construction-transmittals — **[Industry vendor reference]** Transmittal definition/audit-trail function. Directly fetched.

## Added during Round 6 curriculum audit (2026-07-14)
- https://arxiv.org/abs/2201.11903 — **[PAPER]** Wei et al. 2022, canonical chain-of-thought paper. Directly fetched.
- https://www.anthropic.com/research/reasoning-models-dont-say-think — **[BLOG/OFFICIAL research]** Anthropic CoT-faithfulness study (2025-04-03): stated reasoning frequently unfaithful (hints mentioned ~25%). Directly fetched.
- https://www.anthropic.com/news/contextual-retrieval — **[BLOG/OFFICIAL]** Anthropic: standard RAG mechanics (chunking, embeddings, semantic retrieval). Directly fetched.
- https://developers.openai.com/api/docs/guides/reasoning — **[OFFICIAL]** OpenAI reasoning: effort levels, mode:pro; reasoning tokens "billed as output tokens" though invisible. Directly fetched.
- https://simonwillison.net/2025/Jun/16/the-lethal-trifecta/ — **[Practitioner]** Simon Willison's "lethal trifecta" (private data + untrusted content + external communication). Widely cited; attribute by name, not as standards-body consensus. Directly fetched.
- https://arxiv.org/abs/2406.10279 — **[PAPER]** Spracklen et al. (USENIX Sec 2025): package-hallucination rates (5.2% commercial / 21.7% open-source; 205k unique names). Directly fetched.
- https://www.theregister.com/2024/03/28/ai_bots_hallucinate_software_packages/ — **[NEWS]** Lanyado/Lasso `huggingface-cli` PoC registration, 15k+ downloads; no known malicious attack at publication.
- https://arxiv.org/abs/2311.01964 — **[PAPER]** Zhou et al.: benchmark leakage "can dramatically boost the evaluation results." Directly fetched.
- https://arena.ai/how-it-works — **[OFFICIAL product]** Arena (ex-LMArena; lmarena.ai 301-redirects) crowdsourced pairwise-preference methodology. Directly fetched.
- https://gdpr-info.eu/art-33-gdpr/ — **[REF/official-law mirror]** GDPR Art. 33: 72-hour authority notification. Directly fetched.
- https://www.ncsc.gov.uk/ — **[OFFICIAL/gov]** NCSC prompt-injection advisory (2025-12-08): "may never be totally mitigated." Primary URL to pin in browser (E4); corroborated by TechRadar, Malwarebytes, Computer Weekly, Infosecurity Magazine.
- https://www.aicpa-cima.com/topic/audit-assurance/audit-and-assurance-greater-than-soc-2 — **[OFFICIAL body]** AICPA SOC 2. Not machine-fetched — browser-verify (E4).
- https://learn.microsoft.com/en-us/compliance/regulatory/offering-iso-27001 — **[OFFICIAL]** ISO/IEC 27001 compliance offering (vendor-assurance anchor).

## Added for dossier-401.md (2026-07-14)
- https://genai.owasp.org/llmrisk/llm01-prompt-injection/ — **[OFFICIAL framework]** OWASP LLM01:2025 Prompt Injection: definition, direct/indirect, mitigations, "no fool-proof prevention." Directly fetched.
- https://arxiv.org/abs/2302.12173 — **[PAPER]** Greshake et al. 2023, canonical indirect prompt injection paper. Directly fetched.
- https://www.anthropic.com/engineering/building-effective-agents — **[BLOG/OFFICIAL]** Anthropic: agents vs workflows; checkpoints, guardrails, compounding errors; start simple. Directly fetched.
- https://platform.claude.com/docs/en/build-with-claude/adaptive-thinking — **[OFFICIAL]** Adaptive thinking, effort levels, budget_tokens deprecation, thinking-token billing. Directly fetched.
- https://www.americanbar.org/groups/business_law/resources/business-law-today/2024-february/bc-tribunal-confirms-companies-remain-liable-information-provided-ai-chatbot/ — **[Professional body]** ABA coverage of Moffatt v. Air Canada (2024 BCCRT 149) — company liable for chatbot misinformation.
- https://www.mccarthy.ca/en/insights/blogs/techlex/moffatt-v-air-canada-misrepresentation-ai-chatbot — **[Law-firm analysis]** Moffatt v. Air Canada case analysis.
- https://docs.github.com/en/copilot/responsible-use/chat-in-your-ide — **[OFFICIAL]** GitHub responsible-use: review/validate responsibility, may-be-invalid code warning. Directly fetched. (Older responsible-use URL 404'd — link rot; re-link quarterly.)
- https://arxiv.org/abs/2211.03622 — **[PAPER]** Perry et al. (CCS 2023): AI-assisted participants wrote less secure code AND were more confident it was secure. Directly fetched.
- https://developers.openai.com/api/docs/guides/structured-outputs — **[OFFICIAL]** OpenAI Structured Outputs: schema adherence, type-safety; distinct from JSON mode. Directly fetched.
- https://platform.claude.com/docs/en/test-and-evaluate/develop-tests — **[OFFICIAL]** Anthropic eval methodology: SMART criteria, task distribution + edge cases, grading methods, different-model grader, held-out sets. Directly fetched.
- https://digital-strategy.ec.europa.eu/en/policies/regulatory-framework-ai — **[OFFICIAL/gov]** EU AI Act — RE-FETCHED 2026-07-14: Digital Omnibus high-risk timeline now official (2027-12-02 / 2028-08-02). Resolves dossier appendix gap 9.
- https://csrc.nist.gov/pubs/sp/800/61/r3/final — **[OFFICIAL/gov]** NIST SP 800-61r3 (April 2025, final): incident-response recommendations aligned to CSF 2.0. Directly fetched.

## Added during Round 5 curriculum audit (2026-07-14)
- https://www.uspto.gov/ip-policy/trade-secret-policy — **[OFFICIAL/gov]** USPTO trade-secret definition (three elements incl. reasonable secrecy efforts; EEA 1996, DTSA 2016). Directly fetched.
- https://support.microsoft.com/en-us/powerpoint/copilot/create-a-new-presentation-with-copilot-in-powerpoint — **[OFFICIAL]** PowerPoint "create presentation from file" (Word doc <24 MB; human review). Content via search corroboration — browser-verify (E4).
- https://techcommunity.microsoft.com/blog/microsoft365insiderblog/expanding-reference-capabilities-with-microsoft-365-copilot-in-word/4406054 — **[OFFICIAL blog]** File/email/meeting referencing in Copilot in Word (up to 20 items). Page body resisted automated fetch — browser-verify (E4).
- https://support.microsoft.com/topic/standard-versus-priority-access-in-microsoft-365-copilot-chat-12c8d9f8-db32-4f99-8ebe-d8d85879137f — **[OFFICIAL]** Standard vs Priority access limits in Copilot Chat (entitlement precision).

## Added for copilot.md (2026-07-12/14)
- https://learn.microsoft.com/en-us/copilot/faq — **[OFFICIAL]** M365 Copilot Chat FAQ: three-product naming, EDP no-training + logging, free-tier features, agent metering (ms.date 2026-02-04, updated 2026-05-01). Directly fetched 2026-07-12.
- https://support.microsoft.com/en-us/microsoft-copilot/privacy-faq-for-microsoft-copilot — **[OFFICIAL]** Consumer Copilot privacy FAQ: trains on consumer conversations by default, opt-out, exclusions (Entra ID, under-18, six countries), de-identification. Directly fetched 2026-07-14.
- https://support.microsoft.com/en-us/microsoft-copilot/microsoft-copilot-privacy-controls — **[OFFICIAL]** Consumer training opt-out controls.
- https://www.microsoft.com/en-us/microsoft-365/copilot/enterprise — **[OFFICIAL]** Enterprise price: $30/user/mo annual ($31.50 monthly-billed); license contents. Directly fetched 2026-07-14.
- https://www.microsoft.com/en-us/microsoft-365/copilot/business — **[OFFICIAL]** Business add-on: $21, promo $18 through 2026-09-30; bundles. Directly fetched 2026-07-12.
- https://www.microsoft.com/en-us/microsoft-365/copilot/pricing — **[OFFICIAL]** Segment pricing overview incl. promo terms. Directly fetched 2026-07-14.
- https://www.microsoft.com/en-us/microsoft-365/p/microsoft-365-Premium/cfq7ttc11z3q — **[OFFICIAL]** Microsoft 365 Premium $19.99/mo (consumer; replaces Copilot Pro).
- https://www.microsoft.com/en-us/microsoft-365/blog/2025/10/01/meet-microsoft-365-premium-your-ai-and-productivity-powerhouse/ — **[OFFICIAL blog]** M365 Premium launch. NOTE: the Copilot Pro 2026-08-01 non-renewal date is secondary-corroborated — pending manual verification (E4 list).
- https://github.com/features/copilot/plans — **[OFFICIAL]** GitHub Copilot tiers: Free / Pro $10 / Pro+ $39 / Max $100 + Business/Enterprise (sales-quoted). Directly fetched 2026-07-14.

## Governance & data safety (Area 6)

### Provider data policies
- https://www.anthropic.com/news/updates-to-our-consumer-terms — **[OFFICIAL]** Anthropic consumer training/retention change (2025-08-28). Directly fetched.
- https://privacy.claude.com/en/articles/7996868-is-my-data-used-for-model-training — **[OFFICIAL]** Anthropic commercial no-training default (updated 2026-03-16). Directly fetched.
- https://privacy.claude.com/en/articles/10023548-how-long-do-you-store-my-data — **[OFFICIAL]** Anthropic consumer retention. Directly fetched.
- https://privacy.claude.com/en/articles/7996866-how-long-do-you-store-my-organization-s-data — **[OFFICIAL]** Anthropic org retention. Directly fetched.
- https://platform.claude.com/docs/en/manage-claude/api-and-data-retention — **[OFFICIAL]** Anthropic API retention / ZDR. Directly fetched.
- https://developers.openai.com/api/docs/guides/your-data — **[OFFICIAL]** OpenAI API no-training default, 30-day abuse logs, ZDR. Directly fetched.
- https://help.openai.com/en/articles/7730893-data-controls-faq — **[OFFICIAL]** ChatGPT consumer data controls. 403 to fetch; snippet-corroborated.
- https://help.openai.com/en/articles/5722486-how-your-data-is-used-to-improve-model-performance — **[OFFICIAL]** ChatGPT consumer training default. 403 to fetch; snippet-corroborated.
- https://openai.com/enterprise-privacy/ — **[OFFICIAL]** OpenAI business-tier privacy. 403 to fetch; snippet-corroborated.
- https://openai.com/index/response-to-nyt-data-demands/ — **[OFFICIAL]** OpenAI statement on NYT litigation retention. 403 to fetch.
- https://cdn.arstechnica.net/wp-content/uploads/2025/06/NYT-v-OpenAI-Preservation-Order-5-13-25.pdf — **[PRIMARY/court]** Preservation order PDF (not machine-parsed).
- https://support.google.com/gemini/answer/13594961?hl=en — **[OFFICIAL]** Gemini Apps activity/training/retention (updated 2026-06-29). Directly fetched.
- https://knowledge.workspace.google.com/admin/generative-ai/generative-ai-in-google-workspace-privacy-hub — **[OFFICIAL]** Workspace genAI privacy hub (updated 2026-05-26). Directly fetched.
- https://docs.cloud.google.com/gemini/docs/discover/data-governance — **[OFFICIAL]** Gemini for Google Cloud data governance (updated 2026-07-10). Directly fetched.
- https://cloud.google.com/transform/google-cloud-enterprise-ready-generative-ai — **[OFFICIAL]** Google Cloud enterprise genAI commitments (2023). Directly fetched.
- https://learn.microsoft.com/en-us/microsoft-365/copilot/enterprise-data-protection — **[OFFICIAL]** M365 Copilot Enterprise Data Protection (ms.date 2026-05-29). Directly fetched.
- https://support.microsoft.com/en-us/privacy/data-protection-when-using-microsoft-365-copilot-chat-for-work-or-school — **[OFFICIAL]** Copilot Chat EDP. Directly fetched.
- https://learn.microsoft.com/en-us/copilot/faq — **[OFFICIAL]** Copilot FAQ, consumer vs commercial boundary (ms.date 2026-02-04). Directly fetched.

### Frameworks
- https://www.nist.gov/itl/ai-risk-management-framework — **[OFFICIAL/gov]** NIST AI RMF hub. Directly fetched.
- https://airc.nist.gov/airmf-resources/airmf/5-sec-core/ — **[OFFICIAL/gov]** AI RMF Core (Govern/Map/Measure/Manage). Directly fetched.
- https://nvlpubs.nist.gov/nistpubs/ai/nist.ai.100-1.pdf — **[OFFICIAL/gov]** AI RMF 1.0 PDF.
- https://www.nist.gov/publications/artificial-intelligence-risk-management-framework-generative-artificial-intelligence — **[OFFICIAL/gov]** Generative AI Profile (NIST AI 600-1).
- https://learn.microsoft.com/en-us/compliance/regulatory/offering-iso-42001 — **[OFFICIAL]** ISO/IEC 42001 description + Microsoft AI certifications (iso.org itself 403s). Directly fetched.
- https://eur-lex.europa.eu/legal-content/EN/TXT/?uri=CELEX:32024R1689 — **[OFFICIAL/gov]** EU AI Act text.
- https://digital-strategy.ec.europa.eu/en/policies/regulatory-framework-ai — **[OFFICIAL/gov]** EU AI Act framework overview. Directly fetched.

### Published corporate/university policies
- https://policy.usc.edu/generative-ai-general-policy/ — **[Published policy]** USC Generative AI General Policy (2026-01-09). Directly fetched.
- https://it.uw.edu/guides/security-authentication/artificial-intelligence-guidelines/ — **[Published policy]** UW GenAI use guidelines (updated 2026-06-30). Directly fetched.

### Incidents
- https://techcrunch.com/2023/05/02/samsung-bans-use-of-generative-ai-tools-like-chatgpt-after-april-internal-data-leak/ — **[NEWS]** Samsung ban after source-code leak. Directly fetched.
- https://www.forbes.com/sites/siladityaray/2023/05/02/samsung-bans-chatgpt-and-other-chatbots-for-employees-after-sensitive-code-leak/ — **[NEWS]** Independent corroboration of Samsung ban.
- https://techcrunch.com/2025/08/28/anthropic-users-face-a-new-choice-opt-out-or-share-your-data-for-ai-training/ — **[NEWS]** Press characterization of Anthropic consumer toggle default (CONTESTED vs official page).
- https://www.cyberhaven.com/blog/4-2-of-workers-have-pasted-company-data-into-chatgpt — **[Vendor research]** 2023 data-pasting prevalence; attribute to Cyberhaven explicitly.
- https://www.cyberhaven.com/press-releases/cyberhaven-report-majority-of-corporate-ai-tools-present-critical-data-security-risks — **[Vendor research]** 2025 sensitive-data trend figure.
- https://www.forbes.com/sites/brianbushard/2023/02/24/workers-chatgpt-use-restricted-at-more-banks-including-goldman-citigroup/ — **[NEWS]** Bank restrictions wave (Feb 2023).
- https://www.forbes.com/sites/siladityaray/2023/05/19/apple-joins-a-growing-list-of-companies-cracking-down-on-use-of-chatgpt-by-staffers-heres-why/ — **[NEWS]** Apple restriction (May 2023; original break by WSJ).
