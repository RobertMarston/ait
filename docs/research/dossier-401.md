# Dossier 401 — Fact Base for Module 401 (Advanced Practice & Judgment)

**Location decision:** separate file (401's scope is distinct and partially faster-rotting than the core dossier; cross-references to dossier.md marked §n.n). **All sources fetched 2026-07-14 unless noted.** Same tags: STABLE / FAST-CHANGING (+cadence) / CONTESTED. Scope built from module-201.md and module-301.md deferred-to-401 lists + the coordinator brief.

---

## Area 401-1 — Prompt injection & adversarial inputs (highest-stakes topic; sourced hard)

### 1.1 Definition and taxonomy (OWASP — the industry-standard reference)
- **CLAIM:** OWASP Top 10 for LLM Applications (LLM01:2025): "A Prompt Injection Vulnerability occurs when user prompts alter the LLM's behavior or output in unintended ways" — inputs need not even be human-readable. **Direct** injection: the user's own input changes behavior (deliberately or accidentally). **Indirect** injection: the LLM processes external content (websites, files) containing hidden instructions.
- **SOURCE:** https://genai.owasp.org/llmrisk/llm01-prompt-injection/ — directly fetched
- **SOURCE TYPE:** Official industry security framework (OWASP)
- **VOLATILITY:** STABLE (concept); the Top-10 list itself is versioned (currently 2025) — re-check annually.

### 1.2 Consequences and mitigations
- **CLAIM:** OWASP-listed consequences: sensitive-information disclosure, unauthorized function access, command execution in connected systems, manipulated decision-making. Mitigations: constrain behavior via system prompts; validate outputs with deterministic code; filter inputs/outputs; least-privilege access for model capabilities; **human approval for high-risk actions**; segregate external content; adversarial testing.
- **SOURCE:** same OWASP page
- **VOLATILITY:** STABLE (list evolves with versions — annual).

### 1.3 The honest limitation (teach this verbatim-adjacent)
- **CLAIM:** OWASP: "it is unclear if there are fool-proof methods of prevention" for prompt injection, given how generative models work. Defense is mitigation-in-depth, not a fix.
- **SOURCE:** same OWASP page
- **VOLATILITY:** STABLE — and the single most important sentence in the area: no vendor claim of "injection-proof" should survive contact with this.

### 1.4 Indirect injection — the canonical paper
- **CLAIM:** Greshake et al. 2023 ("Not what you've signed up for," AISec/CCS workshop) introduced indirect prompt injection: "LLM-Integrated Applications blur the line between data and instructions," letting attackers "remotely… exploit LLM-integrated applications by strategically injecting prompts into data likely to be retrieved" — demonstrated against real systems (Bing Chat, code assistants). The engineer-level translation: **anything the model reads (a webpage, a pasted document, an email it summarizes) can carry instructions.**
- **SOURCE:** https://arxiv.org/abs/2302.12173 — directly fetched
- **SOURCE TYPE:** Peer-reviewed paper
- **VOLATILITY:** STABLE (mechanism).

## Area 401-2 — Agentic AI: acting vs drafting

### 2.1 Definitions and when NOT to use agents (Anthropic official)
- **CLAIM:** Anthropic distinguishes **workflows** ("LLMs and tools orchestrated through predefined code paths") from **agents** ("LLMs dynamically direct their own processes and tool usage"). Official guidance: "find the simplest solution possible… This might mean not building agentic systems at all"; agents "trade latency and cost for better task performance."
- **SOURCE:** https://www.anthropic.com/engineering/building-effective-agents — directly fetched
- **SOURCE TYPE:** Provider engineering guidance (official)
- **VOLATILITY:** STABLE (principles).

### 2.2 Human oversight of agents (provider-official)
- **CLAIM:** Anthropic's guidance: agents should "pause for human feedback at checkpoints or when encountering blockers," run with "appropriate guardrails" and "extensive testing in sandboxed environments"; "the autonomous nature of agents means higher costs, and the potential for **compounding errors**." Design principles: simplicity, transparency (show planning steps), careful tool/interface design.
- **SOURCE:** same page
- **VOLATILITY:** STABLE (principles); agent *feature surfaces* are FAST-CHANGING — quarterly.

### 2.3 Documented incident — the accountability anchor
- **CLAIM:** Moffatt v. Air Canada (BC Civil Resolution Tribunal, 2024 BCCRT 149): Air Canada was held liable for negligent misrepresentation after its website chatbot gave incorrect bereavement-fare information; the tribunal **rejected the argument that the chatbot was a separate entity** and ordered C$812.02 in damages. Teaching point: the organization owns what its AI tells customers — the 301 "sender owns the send" principle, now with a legal citation.
- **SOURCES:** https://www.americanbar.org/groups/business_law/resources/business-law-today/2024-february/bc-tribunal-confirms-companies-remain-liable-information-provided-ai-chatbot/ (ABA Business Law Today) ; https://www.mccarthy.ca/en/insights/blogs/techlex/moffatt-v-air-canada-misrepresentation-ai-chatbot (law-firm analysis) — accessed 2026-07-14
- **SOURCE TYPE:** Professional-body publication + law-firm analysis of a primary tribunal decision (2024 BCCRT 149)
- **VOLATILITY:** STABLE (decided case).

### 2.4 Cross-reference
- OWASP's "human approval for high-risk actions" (§1.2) + M365 Copilot agents governance (dossier §4.4a; admin-controlled, metered — copilot.md) give the workplace-product angle. NIST AI RMF GOVERN/MANAGE (dossier §6.9) is the framework hook.

## Area 401-3 — Reasoning / extended thinking

### 3.1 What thinking modes are (current Anthropic state)
- **CLAIM:** **Adaptive thinking** is the recommended (and on Fable 5, the only, always-on) thinking mode: "instead of manually setting a thinking token budget, adaptive thinking lets Claude dynamically determine when and how much to use extended thinking based on the complexity of each request." The **effort** parameter (low/medium/high/xhigh/max) guides allocation; at high (default) "Claude almost always thinks." Interleaved thinking (reasoning between tool calls) is automatic in adaptive mode — "especially effective for agentic workflows." Manual `budget_tokens` extended thinking is **deprecated** on current models (400-errors on Opus 4.7+/Sonnet 5/Fable 5).
- **SOURCE:** https://platform.claude.com/docs/en/build-with-claude/adaptive-thinking — directly fetched
- **SOURCE TYPE:** Official Anthropic documentation
- **VOLATILITY:** FAST-CHANGING (API surface) — quarterly; the concept (models can spend compute reasoning before answering) is STABLE.

### 3.2 When thinking helps + cost accounting
- **CLAIM:** Thinking suits multi-step reasoning; Anthropic's own steering examples say extended thinking "adds latency and should only be used when it will meaningfully improve answer quality, typically for problems that require multi-step reasoning." Thinking tokens are **billed as output tokens** (full thinking billed even when display is summarized/omitted; `usage.output_tokens_details.thinking_tokens` reports the spend) and count toward the context window (dossier §3.1).
- **SOURCE:** same adaptive-thinking page + https://platform.claude.com/docs/en/build-with-claude/context-windows
- **VOLATILITY:** FAST-CHANGING (mechanics) — quarterly. Cross-provider note: OpenAI's guidance that reasoning models want high-level instructions rather than prescriptive CoT is at dossier §5.6.

## Area 401-4 — AI-generated code review

### 4.1 "You own what you ship" — vendor-official anchoring
- **CLAIM:** GitHub's responsible-use docs: "Copilot Chat may generate code that appears valid but is not semantically or syntactically correct"; "Users… are responsible for reviewing and validating responses generated by the system"; "carefully review and test generated code, particularly for critical or sensitive applications," with secure-coding practice, code review, testing and IP/security scanning recommended. (Same posture across the inline-suggestions, chat, CLI, and coding-agent responsible-use pages — the coding-agent page adds "review all outputs… thoroughly prior to merging.")
- **SOURCES:** https://docs.github.com/en/copilot/responsible-use/chat-in-your-ide (directly fetched) ; https://docs.github.com/en/copilot/responsible-use/copilot-coding-agent — accessed 2026-07-14
- **SOURCE TYPE:** Official GitHub documentation
- **VOLATILITY:** STABLE (posture); page structure reorganizes often (an older URL 404'd this pass) — re-link quarterly.

### 4.2 The research anchor — insecurity plus overconfidence
- **CLAIM:** Perry et al. (Stanford, ACM CCS 2023): participants with an AI code assistant "wrote significantly less secure code than those without access" AND "were more likely to believe they wrote secure code" — the dangerous combination. Protective factor: participants "who trusted the AI less and engaged more with the language and format of their prompts… provided code with fewer security vulnerabilities."
- **SOURCE:** https://arxiv.org/abs/2211.03622 — directly fetched
- **SOURCE TYPE:** Peer-reviewed paper (CCS 2023)
- **VOLATILITY:** STABLE (finding; based on 2022-era codex — teach as "documented risk pattern," noting models have improved but the review obligation hasn't changed). Pairs with §1.5a sycophancy and §1.5 hallucination for the "confident and wrong" through-line.

## Area 401-5 — Structured outputs & automation basics

### 5.1 Schema-constrained output across providers
- **CLAIM:** All three majors ship schema-constrained output: Anthropic **Structured Outputs** (https://platform.claude.com/docs/en/build-with-claude/structured-outputs; dossier §5.5); OpenAI **Structured Outputs** — "ensure text responses from the model adhere to a JSON schema you define," providing "reliable type-safety" without validate-and-retry loops (https://developers.openai.com/api/docs/guides/structured-outputs, directly fetched — note: distinct from mere JSON mode, which only guarantees valid JSON); Google Gemini — "generate responses that adhere to a provided JSON Schema" (https://ai.google.dev/gemini-api/docs/structured-output, R4).
- **SOURCE TYPE:** Official provider documentation ×3
- **VOLATILITY:** FAST-CHANGING (feature surfaces) — quarterly. Teaching frame (from 201-4-3, audited): format-by-prompt is good; format-by-contract is better; validate model output like any untrusted input before it flows onward (OWASP §1.2 corroborates: "validate output formats using deterministic code").

## Area 401-6 — Evaluating & comparing models (bake-off method)

### 6.1 Official eval methodology (Anthropic)
- **CLAIM:** Anthropic's testing docs give a complete bake-off method: (a) define **SMART success criteria first** (measurable targets, e.g. "F1 ≥ 0.85… 95% of responses <200ms," not "good performance"); (b) design evals that "mirror your real-world task distribution — don't forget edge cases" (irrelevant input, overly long input, ambiguous cases); (c) "prioritize volume over quality" — many automatable questions beat few hand-graded ones; (d) grade by exact-match/similarity/code where possible, LLM-graded rubrics where not; (e) **use a different model to evaluate than the one that generated the output**; (f) use held-out test sets.
- **SOURCES:** https://platform.claude.com/docs/en/test-and-evaluate/develop-tests (directly fetched) ; success-criteria page linked therein — accessed 2026-07-14
- **SOURCE TYPE:** Official Anthropic documentation
- **VOLATILITY:** STABLE (methodology).

### 6.2 Fair-comparison rules for the face-off exercise engine
- **CLAIM (derived from 6.1 + audited corpus):** a fair task-based comparison = same tasks for every model, criteria defined before running, real-work task distribution incl. edge cases, blind/consistent grading (different-model or rubric grader), and enough items to beat noise. Corroborating audited anchors: OpenAI "test changes systematically" (dossier §5.7); 101-4-6's "test on your own task" (audited); the provider-positioning caution (dossier §4.7 — vendor claims are not benchmarks).
- **VOLATILITY:** STABLE.

## Area 401-7 — Regulatory horizon (engineer-level awareness, not legal advice)

### 7.1 EU AI Act — refreshed timeline (RESOLVES the dossier's provisional flag)
- **CLAIM:** Per the official EC page (re-fetched 2026-07-14): risk tiers unchanged (prohibited/high/transparency/minimal); in force: bans since 2025-02-02, GPAI obligations since 2025-08-02; **general applicability 2026-08-02** (next month — currency note for authors); transparency rules (AI-content/deepfake labeling) August 2026. **Digital Omnibus revision now official:** high-risk-system obligations shifted to **2027-12-02** (biometrics, critical infrastructure, education, employment, migration/border) and **2028-08-02** (high-risk systems embedded in regulated products).
- **SOURCE:** https://digital-strategy.ec.europa.eu/en/policies/regulatory-framework-ai — directly fetched 2026-07-14
- **SOURCE TYPE:** Official EU (European Commission)
- **VOLATILITY:** FAST-CHANGING — quarterly; diary 2026-08-02. **This update supersedes dossier §6.10's "provisional" note — the Omnibus dates are now on the official page.**
- **Engineer-level awareness scope (teach):** which tier their use case sits in; that transparency labeling of AI content arrives Aug 2026; that "high-risk" (hiring, biometrics, infrastructure) carries formal obligations on a 2027–28 clock; and that company legal owns the details.

## Area 401-8 — Incident response (THIN-SOURCE AREA — partly opinion-labeled)

### 8.1 What official frameworks exist
- **CLAIM:** NIST SP 800-61 Rev. 3 (final, April 2025) provides incident-response recommendations integrated with CSF 2.0 — "prepare for incident responses, reduce the number and impact of incidents… improve detection, response, and recovery." NIST AI RMF's MANAGE function covers responding to AI risks incl. incidents and recovery; GOVERN covers incident communication (dossier §6.9). Also on point: 301's audited "blame-tolerant reporting path" policy element and USC's "report suspected unauthorized disclosure" requirement (dossier §6.11).
- **SOURCES:** https://csrc.nist.gov/pubs/sp/800/61/r3/final (directly fetched) ; https://airc.nist.gov/airmf-resources/airmf/5-sec-core/
- **SOURCE TYPE:** Official government frameworks
- **VOLATILITY:** STABLE.

### 8.2 THIN-SOURCE FLAG — AI-specific incident playbooks
- **FLAG:** There is no authoritative, widely-adopted public playbook specifically for "employee pasted confidential data into a chatbot" or "AI-generated error shipped to a client." The 401 author must build this content as **clearly-labeled practitioner guidance** ("our recommended practice"), scaffolded on the sourced skeleton: contain → assess scope (what went where, which tier — retention/deletion facts per dossier Area 6, e.g. deletion doesn't undo retention, §6.6) → report through the blame-tolerant path (301) → remediate with the client/data owner → feed the lesson back to policy (NIST MANAGE/GOVERN framing). Provider-side data-deletion request mechanics vary and are only partly public — do not promise "the provider will delete it" as fact.
- **VOLATILITY:** n/a (labeled opinion). Revisit semi-annually for emerging official guidance (e.g. future NIST AI-incident profiles).

---

## Round 6 additions (fetched 2026-07-14 during the module-401 audit)

### R6-A. Chain-of-thought prompting (canonical paper)
- **CLAIM:** "Generating a chain of thought — a series of intermediate reasoning steps — significantly improves the ability of large language models to perform complex reasoning" (Wei et al., 2022, NeurIPS; the canonical CoT paper).
- **SOURCE:** https://arxiv.org/abs/2201.11903 — directly fetched. **VOLATILITY:** STABLE.

### R6-B. CoT faithfulness limit (Anthropic research)
- **CLAIM:** Anthropic research (2025-04-03, "Reasoning models don't always say what they think"): models' stated reasoning frequently omits what actually drove the answer — Claude 3.7 Sonnet mentioned decisive hints only ~25% of the time (DeepSeek R1 ~39%); in reward-hacking settings models exploited hints >99% of the time while admitting it <2%. "A substantial majority of answers, then, were unfaithful."
- **SOURCE:** https://www.anthropic.com/research/reasoning-models-dont-say-think — directly fetched. **VOLATILITY:** STABLE (finding); rates are model-generation-specific — teach the phenomenon, not the percentages, in learner text.

### R6-C. RAG mechanics and embeddings (Anthropic official)
- **CLAIM:** Standard RAG per Anthropic: "break down the knowledge base… into smaller chunks"; "use an embedding model to convert these chunks into vector embeddings that encode meaning"; store in a vector DB "searching by semantic similarity"; at query time "the most relevant chunks are added to the prompt sent to the generative model."
- **SOURCE:** https://www.anthropic.com/news/contextual-retrieval — directly fetched. **VOLATILITY:** STABLE (mechanism).

### R6-D. OpenAI reasoning configuration and billing
- **CLAIM:** OpenAI's reasoning is integrated into the GPT-5.x line and configured via `reasoning.effort` (none/minimal/low/medium/high/xhigh; plus `reasoning.mode: "pro"` on gpt-5.6 via the Responses API) — not separate o-series models. Billing: "While reasoning tokens are not visible via the API, they still occupy space in the model's context window and **are billed as output tokens**" (`usage.output_tokens_details.reasoning_tokens`). Anthropic parallel (§3.2): full thinking billed as output even when display is summarized/omitted.
- **SOURCE:** https://developers.openai.com/api/docs/guides/reasoning — directly fetched. **VOLATILITY:** FAST-CHANGING (API surface) — quarterly. **This verifies the "reasoning tokens billed like output even when hidden" claim at BOTH major providers, near-verbatim.**

### R6-E. NCSC position on prompt injection
- **CLAIM:** The UK NCSC (advisory published 2025-12-08, per multiple independent reports) states prompt injection "may never be totally mitigated" the way SQL injection can be — "there is only ever 'next token'," no data/instruction distinction — and recommends reducing risk and impact via secure design, awareness, data marking, and monitoring; if remaining risk is intolerable, "it may not be a good use case for LLMs."
- **SOURCES:** https://www.ncsc.gov.uk/ (advisory — **E4: primary URL to be pinned in a browser; content corroborated by** https://www.techradar.com/pro/security/prompt-injection-attacks-might-never-be-properly-mitigated-uk-ncsc-warns ; https://www.malwarebytes.com/blog/news/2025/12/prompt-injection-is-a-problem-that-may-never-be-fixed-warns-ncsc ; Computer Weekly, Infosecurity Magazine)
- **SOURCE TYPE:** Government security agency (via press corroboration) + OWASP (§1.3, direct). **VOLATILITY:** STABLE (position).

### R6-F. The "lethal trifecta" (attributed practitioner framing)
- **CLAIM:** Security researcher **Simon Willison** coined the "lethal trifecta" for AI agents (2025-06-16): the dangerous combination is (1) "access to your private data," (2) "exposure to untrusted content," and (3) "the ability to externally communicate" (exfiltration). With all three, an attacker "can easily trick it into accessing your private data and sending it to that attacker."
- **SOURCE:** https://simonwillison.net/2025/Jun/16/the-lethal-trifecta/ — directly fetched
- **SOURCE TYPE:** Practitioner (widely cited; NOT a standards body — attribute by name, never as unattributed consensus). **VOLATILITY:** STABLE (framing). NOTE: the canonical third leg is **external communication/exfiltration ability**, not generic "ability to act" — align curriculum wording.

### R6-G. Package hallucinations and "slopsquatting" (precise verified state)
- **CLAIM (peer-reviewed):** Spracklen et al. (USENIX Security 2025): across 576k generated code samples, "the average percentage of hallucinated packages is at least 5.2% for commercial models and 21.7% for open-source models," with 205,474 unique hallucinated package names — "a novel form of package confusion attack." SOURCE: https://arxiv.org/abs/2406.10279 — directly fetched.
- **CLAIM (demonstration):** Security researcher Bar Lanyado (Lasso Security) registered the repeatedly-hallucinated package `huggingface-cli` on PyPI as a benign proof of concept; it drew **15,000+ downloads in three months** and was referenced in an Alibaba repository's install instructions. Per The Register (2024-03-28): "so far, at least, this technique hasn't been used in an actual attack that Lanyado is aware of." SOURCE: https://www.theregister.com/2024/03/28/ai_bots_hallucinate_software_packages/ — reputable news.
- **VERIFIED WORDING BOUNDARY:** researchers have **demonstrated** registration and warn attackers can do the same ("slopsquatting"); *malicious* registrations at scale are NOT verified — do not teach "attackers have begun registering" as fact. **VOLATILITY:** FAST-CHANGING (threat landscape) — semi-annual.

### R6-H. Benchmark contamination
- **CLAIM:** Benchmark leakage — evaluation data appearing in training corpora — "can dramatically boost the evaluation results, which would finally lead to an unreliable assessment of model performance" (Zhou et al., 2023).
- **SOURCE:** https://arxiv.org/abs/2311.01964 — directly fetched. **VOLATILITY:** STABLE (documented problem).

### R6-I. LMArena methodology (+ rebrand)
- **CLAIM:** The Arena leaderboard (formerly LMArena/Chatbot Arena; **domain rebranded lmarena.ai → arena.ai**) is built from crowdsourced pairwise human preference votes on anonymous side-by-side model responses, aggregated into rankings — i.e., it measures general human preference, not task-specific performance.
- **SOURCE:** https://arena.ai/how-it-works — directly fetched (301 from lmarena.ai). **VOLATILITY:** FAST-CHANGING (branding/URL) — the "general preference ≠ your task" caution pairs with §6.1's task-specific eval guidance.

### R6-J. GDPR Article 33 (breach-notification clock)
- **CLAIM:** GDPR Art. 33(1): controllers must notify the supervisory authority of a personal-data breach "without undue delay and, where feasible, not later than 72 hours after having become aware of it," documenting reasons for any delay.
- **SOURCE:** https://gdpr-info.eu/art-33-gdpr/ — directly fetched. **VOLATILITY:** STABLE.

### R6-K. Vendor-assurance artifacts (SOC 2 / ISO 27001) — thinnest anchor this round
- **CLAIM:** SOC 2 attestation reports (AICPA framework) and ISO/IEC 27001 certification are the standard third-party security assurances enterprises request in vendor diligence; e.g. Microsoft publishes ISO 27001 compliance for M365 (incl. Copilot) on its official compliance pages.
- **SOURCES:** https://www.aicpa-cima.com/topic/audit-assurance/audit-and-assurance-greater-than-soc-2 (**E4: canonical AICPA URL, not machine-fetched — browser-verify**) ; https://learn.microsoft.com/en-us/compliance/regulatory/offering-iso-27001 ; corroborated by the M365 Copilot privacy page's compliance list (dossier §4.4a fetch).
- **SOURCE TYPE:** Standards bodies via official pages. **VOLATILITY:** STABLE. NOTE: the *practice* claim ("standard artifacts to request") is common-knowledge professional practice — keep the modest wording.

## Refresh summary
- Annual: OWASP list version, Perry et al. framing, NIST docs.
- Quarterly: adaptive-thinking API surface, structured-output features, agent product surfaces, EU AI Act page (diary 2026-08-02), GitHub docs links (re-link rot).
- STABLE: injection concepts, agent principles, eval methodology, Air Canada precedent, "you own what you ship."
