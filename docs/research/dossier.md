# Scaffold Research Dossier

**Purpose:** Cited fact base for the Scaffold corporate AI-training curriculum. Every claim carries a source URL, access date, and a volatility tag. `[CITE: ...]` markers in the curriculum resolve against this file.

**Access date for all sources unless noted: 2026-07-11.**

**Volatility tags:**
- **STABLE** — safe to teach for ~1 year without re-verification.
- **FAST-CHANGING** — needs a stated refresh cadence; re-verify before each delivery cycle.
- **CONTESTED** — sources disagree; both positions presented.

---

## Area 1 — What LLMs are and how they work (lay-level)

### 1.1 LLMs generate text by next-token prediction
- **CLAIM:** LLMs work by receiving a prompt, calculating what is most likely to come next, and producing a completion — then repeating: "Once the model has predicted one word, it simply keeps predicting what will come next after the text it has already produced" (autoregressive generation).
- **SOURCE:** https://cset.georgetown.edu/article/the-surprising-power-of-next-word-prediction-large-language-models-explained-part-1/ — accessed 2026-07-12
- **SOURCE TYPE:** Reputable third-party explainer (Georgetown CSET)
- **VOLATILITY:** STABLE.

### 1.1a Sampling and temperature — why repeated runs differ
- **CLAIM:** Generation samples from a probability distribution over candidate next tokens; a temperature parameter controls randomness. Anthropic's API docs: temperature is the "amount of randomness injected into the response," range 0.0–1.0, lower "for analytical / multiple choice," higher "for creative and generative tasks" — and "even with temperature of 0.0, the results will not be fully deterministic."
- **SOURCE:** https://platform.claude.com/docs/en/api/messages (temperature parameter) — accessed 2026-07-12 (directly fetched)
- **SOURCE TYPE:** Official Anthropic API documentation
- **VOLATILITY:** STABLE (mechanism and parameter semantics).

### 1.2 Sequential output does not mean purely local "thinking"
- **CLAIM:** Anthropic's interpretability research shows Claude "writes text one word at a time" yet plans ahead internally (e.g. choosing rhyming words in advance); models are not directly programmed — "they're trained on large amounts of data" and "learn their own strategies to solve problems."
- **SOURCE:** https://www.anthropic.com/research/tracing-thoughts-language-model — accessed 2026-07-12
- **SOURCE TYPE:** Provider research blog (Anthropic)
- **VOLATILITY:** STABLE.

### 1.3 Training vs inference
- **CLAIM:** Models learn to predict the next word through self-supervised pretraining on enormous text corpora (cycles of guessing, checking, and updating parameters via backpropagation); at runtime (inference) the trained model only predicts — it does not learn from your conversation. The context window "is different from the large corpus of data the language model was trained on, and instead represents a 'working memory' for the model."
- **SOURCES:** https://cset.georgetown.edu/article/the-surprising-power-of-next-word-prediction-large-language-models-explained-part-1/ ; https://platform.claude.com/docs/en/build-with-claude/context-windows — accessed 2026-07-11/12
- **SOURCE TYPE:** Reputable explainer + official Anthropic documentation
- **VOLATILITY:** STABLE.

### 1.4 Pretraining alone is not enough — instruction tuning / RLHF
- **CLAIM:** A model trained only on next-word prediction "won't reliably follow instructions"; a further alignment step is required. The canonical primary source: OpenAI's InstructGPT paper (Ouyang et al., 2022) showed that a 1.3B-parameter model fine-tuned with reinforcement learning from human feedback (RLHF) was preferred by humans over a 175B-parameter base model — establishing RLHF as the standard post-training step.
- **SOURCES:** https://cset.georgetown.edu/article/the-surprising-power-of-next-word-prediction-large-language-models-explained-part-1/ ; https://arxiv.org/abs/2203.02155 ("Training language models to follow instructions with human feedback," Ouyang et al., 2022) — accessed 2026-07-12
- **SOURCE TYPE:** Reputable explainer + primary research paper (OpenAI authors)
- **VOLATILITY:** STABLE.

### 1.5 Why LLMs hallucinate — statistical pressure
- **CLAIM:** Hallucinations arise naturally from the training objective, not as a bug of one model: "If incorrect statements cannot be distinguished from facts, then hallucinations in pretrained language models will arise through natural statistical pressures" (OpenAI research, "Why Language Models Hallucinate").
- **SOURCE:** https://arxiv.org/abs/2509.04664 (arXiv version; OpenAI's blog post at https://openai.com/index/why-language-models-hallucinate/ presents the same paper) — accessed 2026-07-12
- **SOURCE TYPE:** Primary research paper (OpenAI authors)
- **VOLATILITY:** STABLE (mechanism).

### 1.6 Why hallucinations persist — evaluation incentives
- **CLAIM:** The same paper argues hallucinations persist because benchmarks reward confident guessing over admitting uncertainty: "language models are optimized to be good test-takers, and guessing when uncertain improves test performance."
- **SOURCE:** https://arxiv.org/abs/2509.04664 — accessed 2026-07-12
- **SOURCE TYPE:** Primary research paper (OpenAI authors)
- **VOLATILITY:** CONTESTED (mildly) — this incentive framing coexists with the "no ground-truth database / plausible-continuation" explanation (see 1.7). Both are presented; they are complementary, not exclusive.

### 1.5a Sycophancy — documented behavioral tendency
- **CLAIM:** "Sycophancy is a general behavior of state-of-the-art AI assistants, likely driven in part by human preference judgments" — models tend to produce answers agreeing with the user's stated views/preferences; preference models sometimes favor convincingly-written sycophantic responses over accurate ones. (Sharma et al., Anthropic, "Towards Understanding Sycophancy in Language Models," 2023, ICLR 2024.)
- **SOURCE:** https://arxiv.org/abs/2310.13548 — accessed 2026-07-12 (directly fetched)
- **SOURCE TYPE:** Peer-reviewed paper (Anthropic authors)
- **VOLATILITY:** STABLE (documented tendency; mitigations improve but the finding stands). Practical countermeasure for teaching: ask questions agreement can't satisfy ("list the three weakest points").

### 1.6a Fabricated citations — canonical real-world case
- **CLAIM:** In Mata v. Avianca, Inc. (S.D.N.Y. 2023, 678 F. Supp. 3d 443), lawyers submitted a brief containing nonexistent cases with fabricated quotations generated by ChatGPT; Judge Castel sanctioned them $5,000. The canonical documented example that LLMs can fabricate citations that appear authentic.
- **SOURCES:** https://www.law.berkeley.edu/wp-content/uploads/archive/2025/12/Mata-v-Avianca-Inc.pdf (court opinion) ; https://www.cnn.com/2023/05/27/business/chat-gpt-avianca-mata-lawyers — accessed 2026-07-12
- **SOURCE TYPE:** Primary court document + reputable news
- **VOLATILITY:** STABLE (historical).

### 1.6b Documented image-understanding limitations
- **CLAIM:** Anthropic's official vision documentation lists explicit limitations: "Claude might hallucinate or make mistakes when interpreting low-quality, rotated, or very small images"; spatial reasoning "outputs are approximate"; "Claude can give approximate counts of objects in an image but might not always be precisely accurate, especially with large numbers of small objects"; and "Do not use Claude for tasks requiring perfect precision or sensitive image analysis without human oversight."
- **SOURCE:** https://platform.claude.com/docs/en/build-with-claude/vision (Limitations section) — accessed 2026-07-12 (directly fetched)
- **SOURCE TYPE:** Official Anthropic documentation
- **VOLATILITY:** STABLE (the caution); the specific capability level is FAST-CHANGING — re-check the Limitations section quarterly.

### 1.8 In-context learning and example-order sensitivity
- **CLAIM:** Few-shot prompting works via in-context learning: "GPT-3 is applied without any gradient updates or fine-tuning, with tasks and few-shot demonstrations specified purely via text interaction with the model" (Brown et al. 2020). Separately, few-shot performance is sensitive to example ORDER: "the order in which the samples are provided can make the difference between near state-of-the-art and random guess performance" (Lu et al., "Fantastically Ordered Prompts," ACL 2022).
- **SOURCES:** https://arxiv.org/abs/2005.14165 ; https://arxiv.org/abs/2104.08786 — accessed 2026-07-12 (directly fetched)
- **SOURCE TYPE:** Peer-reviewed papers
- **VOLATILITY:** STABLE (mechanism). NOTE: no verified source supports "examples work best when close to the task" as a positional claim — do not teach it; order sensitivity is the sourced alternative.

### 1.7 Models optimize for plausible-sounding output, not verified truth
- **CLAIM:** Anthropic's interpretability work found Claude can produce plausible-sounding arguments and, when given a hint about an answer, "sometimes works backwards, finding intermediate steps" — a lay-level illustration that an LLM has no internal ground-truth database; it predicts plausible continuations.
- **SOURCE:** https://www.anthropic.com/research/tracing-thoughts-language-model — accessed 2026-07-12
- **SOURCE TYPE:** Provider research blog (Anthropic)
- **VOLATILITY:** STABLE.

---

## Area 2 — Tokens and tokenization

### 2.1 What a token is; rule of thumb for text-to-tokens
- **CLAIM:** Tokens are pieces of text that models process. As a rough estimate, 1 token ≈ 4 characters or ≈ 0.75 words in English; the exact count varies by language and content type.
- **SOURCE:** https://platform.claude.com/docs/en/about-claude/pricing (FAQ: "How is token usage calculated?") — accessed 2026-07-11
- **SOURCE TYPE:** Official Anthropic documentation
- **VOLATILITY:** STABLE (the concept). NOTE: per-model tokenizers differ — see 2.4.

### 2.2 API pricing is token-based; output tokens cost more than input
- **CLAIM:** Claude API pricing is per million tokens (MTok), with separate input and output rates; output tokens are priced ~5x input across the current lineup (e.g. Fable 5: $10 input / $50 output per MTok; Opus 4.8: $5/$25; Sonnet 5: $2/$10 introductory through 2026-08-31, then $3/$15; Haiku 4.5: $1/$5).
- **SOURCE:** https://platform.claude.com/docs/en/about-claude/pricing — accessed 2026-07-11
- **SOURCE TYPE:** Official Anthropic documentation
- **VOLATILITY:** FAST-CHANGING (specific prices; note the scheduled Sonnet 5 price change 2026-09-01). Suggested cadence: quarterly, plus a diary entry for 2026-09-01. The *pattern* (per-token billing, output > input) is STABLE.

### 2.3 Cost-reduction mechanisms exist and are token-priced too
- **CLAIM:** Prompt caching bills cache reads at 0.1x the base input price (5-min cache writes at 1.25x, 1-hour at 2x); the Batch API gives a 50% discount on both input and output tokens for asynchronous workloads.
- **SOURCE:** https://platform.claude.com/docs/en/about-claude/pricing (Prompt caching; Batch processing) — accessed 2026-07-11
- **SOURCE TYPE:** Official Anthropic documentation
- **VOLATILITY:** FAST-CHANGING (multipliers could change). Suggested cadence: quarterly.

### 2.4 Tokenizers differ between models — even within one provider
- **CLAIM:** Claude Opus 4.7 and later, Fable 5, Mythos 5, and Sonnet 5 use a newer tokenizer that produces approximately 30% more tokens for the same text than earlier Claude models; the same text therefore maps to different token counts on different models.
- **SOURCE:** https://platform.claude.com/docs/en/about-claude/pricing (tokenizer note) and https://platform.claude.com/docs/en/about-claude/models/overview (context-window tooltip) — accessed 2026-07-11
- **SOURCE TYPE:** Official Anthropic documentation
- **VOLATILITY:** FAST-CHANGING (tied to model generations). Cadence: re-verify with each new model generation. Teaching point: never treat a chars-per-token ratio as universal.

### 2.4a Subword tokenization mechanism (BPE)
- **CLAIM:** Subword tokenizers (byte-pair encoding) build a fixed vocabulary of frequent character sequences from which any text can be assembled, so models never hit an unknown word; introduced by Sennrich, Haddow & Birch, "Neural Machine Translation of Rare Words with Subword Units" (2015/ACL 2016).
- **SOURCE:** https://arxiv.org/abs/1508.07909 — accessed 2026-07-12 (directly fetched)
- **SOURCE TYPE:** Peer-reviewed paper (canonical BPE reference)
- **VOLATILITY:** STABLE (mechanism). **NOTE on vocabulary size:** "tens of thousands" understates modern practice — publicly documented vocabularies range from ~50k (GPT-2) to ~100k–256k (current OpenAI/Llama/Gemini tokenizers); exact sizes per current frontier model are mostly not published. Teach "tens to hundreds of thousands" or omit the number.

### 2.5 OpenAI corroboration — token rule of thumb and pricing
- **CLAIM:** OpenAI's help center gives the same rule of thumb: ~1 token ≈ 4 characters ≈ 3/4 of a word in English; ~100 tokens ≈ 75 words.
- **SOURCE:** https://help.openai.com/en/articles/4936856-what-are-tokens-and-how-to-count-them — accessed 2026-07-12
- **SOURCE TYPE:** Official OpenAI help documentation
- **VOLATILITY:** STABLE. **NOTE:** This page returned HTTP 403 to automated fetch; figures were confirmed via search snippets of the page and independently corroborated by Anthropic's directly-fetched pricing FAQ (2.1). Confidence high; direct-fetch verification pending.

- **CLAIM:** OpenAI also prices per million tokens with output above input, e.g. gpt-5.6-sol $5.00 input / $30.00 output per 1M tokens; gpt-5.6-terra $2.50/$15.00; gpt-5.6-luna $1.00/$6.00; cached input is discounted ~90%.
- **SOURCE:** https://developers.openai.com/api/docs/pricing — accessed 2026-07-12 (directly fetched)
- **SOURCE TYPE:** Official OpenAI pricing documentation
- **VOLATILITY:** FAST-CHANGING — quarterly cadence minimum; monthly preferred. The *pattern* (token pricing, output > input, cache discounts) is STABLE across providers.

---

## Area 3 — Context windows

### 3.1 What a context window is
- **CLAIM:** The context window is all the text a model can reference when generating a response, *including the response itself* — a "working memory," distinct from the training corpus. The system prompt, all messages, tool results/definitions, images/documents, and the generated output (including thinking tokens) all count toward it.
- **SOURCE:** https://platform.claude.com/docs/en/build-with-claude/context-windows — accessed 2026-07-11
- **SOURCE TYPE:** Official Anthropic documentation
- **VOLATILITY:** STABLE (definition).

### 3.2 Bigger is not automatically better ("context rot")
- **CLAIM:** As token count grows, accuracy and recall degrade — a phenomenon Anthropic calls "context rot" — so curating what is in context matters as much as raw window size.
- **SOURCE:** https://platform.claude.com/docs/en/build-with-claude/context-windows (with deeper treatment at https://www.anthropic.com/engineering/effective-context-engineering-for-ai-agents) — accessed 2026-07-11
- **SOURCE TYPE:** Official Anthropic documentation / provider engineering blog
- **VOLATILITY:** STABLE (phenomenon); the mitigation feature set (compaction, context editing) is FAST-CHANGING.

### 3.3 Current Claude context window sizes
- **CLAIM:** Claude Fable 5, Opus 4.8, and Sonnet 5 each have a 1M-token context window (default, no beta header, standard pricing across the full window) with 128k max output tokens; Claude Haiku 4.5 has a 200k-token window with 64k max output. 1M tokens ≈ 555k words / ~2.5M characters on the current tokenizer.
- **SOURCE:** https://platform.claude.com/docs/en/about-claude/models/overview and https://platform.claude.com/docs/en/build-with-claude/context-windows — accessed 2026-07-11
- **SOURCE TYPE:** Official Anthropic documentation
- **VOLATILITY:** FAST-CHANGING. Suggested cadence: quarterly.

### 3.4 Current OpenAI context window sizes
- **CLAIM:** OpenAI's current GPT-5.6 family (gpt-5.6-sol, gpt-5.6-terra, gpt-5.6-luna) has a ~1,050,000-token context window and 128k max output tokens.
- **SOURCE:** https://developers.openai.com/api/docs/models — accessed 2026-07-12 (directly fetched)
- **SOURCE TYPE:** Official OpenAI documentation
- **VOLATILITY:** FAST-CHANGING — quarterly cadence. NOTE: earlier GPT-5 reportedly launched with a 400k window (third-party sources only; treat as legacy/low-confidence).

### 3.5 Current Google Gemini context window sizes
- **CLAIM:** "Gemini 3 models support a 1 million token input context window and up to 64k tokens of output" (applies to Gemini 3.1 Pro, Gemini 3 Flash, Gemini 3.1 Flash-Lite).
- **SOURCE:** https://ai.google.dev/gemini-api/docs/gemini-3 — accessed 2026-07-12 (directly fetched)
- **SOURCE TYPE:** Official Google documentation
- **VOLATILITY:** FAST-CHANGING — quarterly cadence. **NOTE — CONTESTED:** a third-party source claimed 2M tokens for Gemini 3.1 Pro; the official Google page says 1M input / 64k output. The dossier uses the official figure. (Prior-generation Gemini 1.5 Pro did reach 2M, which may explain the confusion.)

### 3.6a Position matters within long contexts ("lost in the middle")
- **CLAIM:** Language model "performance is often highest when relevant information occurs at the beginning or end of the input context, and significantly degrades when models must access relevant information in the middle" — even for long-context models.
- **SOURCE:** https://arxiv.org/abs/2307.03172 (Liu, Lin, Hewitt et al., "Lost in the Middle: How Language Models Use Long Contexts," 2023, published in TACL) — accessed 2026-07-12
- **SOURCE TYPE:** Peer-reviewed paper
- **VOLATILITY:** STABLE (finding, on 2023-era models); newer models mitigate but do not eliminate the effect — corroborated by Anthropic's "context rot" guidance (3.2). Teach as tendency, not law.

### 3.6 Headline takeaway for the curriculum
- **CLAIM:** As of mid-2026 the frontier models of all three major API providers (Anthropic Claude Fable 5/Opus 4.8/Sonnet 5; OpenAI GPT-5.6 family; Google Gemini 3) converge on roughly 1M-token context windows.
- **SOURCES:** Sections 3.3–3.5 above (official pages, accessed 2026-07-11/12)
- **VOLATILITY:** FAST-CHANGING — quarterly cadence.

---

## Area 4 — The model landscape (mid-2026)

> **Whole-area flag: FAST-CHANGING.** Every claim in Area 4 should be re-verified quarterly at minimum; provider lineups changed multiple times in the last 12 months. Each claim below is labeled **[SPEC]** (factual spec from official page), **[PROVIDER POSITIONING]** (the vendor's own claim about what it's best at), or **[THIRD-PARTY BENCHMARK]**.

### 4.1 Anthropic — Claude family (verified directly from official docs)

- **CLAIM [SPEC]:** Current lineup (as of 2026-07-11): **Claude Fable 5** (`claude-fable-5`), **Claude Opus 4.8** (`claude-opus-4-8`), **Claude Sonnet 5** (`claude-sonnet-5`), **Claude Haiku 4.5** (`claude-haiku-4-5`). **Claude Mythos 5** shares Fable 5's specs/pricing but is invitation-only (limited availability under Project Glasswing, for defensive cybersecurity workflows). Fable 5 became generally available 2026-06-09.
- **SOURCE:** https://platform.claude.com/docs/en/about-claude/models/overview — accessed 2026-07-11
- **VOLATILITY:** FAST-CHANGING — quarterly refresh.

- **CLAIM [PROVIDER POSITIONING]:** Anthropic's own positioning: Fable 5 = "Next-generation intelligence for long-running agents" (most capable widely released model); Opus 4.8 = "For complex agentic coding and enterprise work" (recommended default start); Sonnet 5 = "The best combination of speed and intelligence"; Haiku 4.5 = "The fastest model with near-frontier intelligence."
- **SOURCE:** https://platform.claude.com/docs/en/about-claude/models/overview — accessed 2026-07-11
- **VOLATILITY:** FAST-CHANGING — quarterly refresh.

- **CLAIM [SPEC]:** Specs: Fable 5 / Opus 4.8 / Sonnet 5: 1M-token context, 128k max output, reliable knowledge cutoff Jan 2026. Haiku 4.5: 200k context, 64k max output, reliable cutoff Feb 2025. Fable 5 uses always-on adaptive thinking; Opus 4.8 and Sonnet 5 support adaptive thinking (effort defaults to high); Haiku 4.5 uses classic extended thinking. All support text+image input, text output, multilingual, vision; available on Claude API, AWS (Bedrock + Claude Platform), Google Cloud, and Microsoft Foundry.
- **SOURCE:** https://platform.claude.com/docs/en/about-claude/models/overview — accessed 2026-07-11
- **VOLATILITY:** FAST-CHANGING — quarterly refresh.

- **CLAIM [SPEC]:** Pricing per MTok: Fable 5 $10/$50; Opus 4.8 $5/$25; Sonnet 5 $2/$10 (introductory through 2026-08-31; $3/$15 from 2026-09-01); Haiku 4.5 $1/$5. Claude Opus 4.1 is deprecated with retirement on 2026-08-05.
- **SOURCE:** https://platform.claude.com/docs/en/about-claude/pricing — accessed 2026-07-11
- **VOLATILITY:** FAST-CHANGING — quarterly refresh + diary entries 2026-08-05, 2026-08-31.

### 4.2 OpenAI — GPT family

- **CLAIM [SPEC + PROVIDER POSITIONING]:** Current API frontier lineup is the **GPT-5.6 family — Sol, Terra, Luna** (~1.05M-token context, 128k max output). OpenAI's positioning: Sol = "Frontier model for complex professional work"; Terra = balances intelligence and cost; Luna = optimized for cost-sensitive workloads. GPT-5.5 and the GPT-5.4 family (incl. mini/nano/pro) remain available alongside 5.6 — the lineup is co-existing tiers, not one clean generation.
- **SOURCE:** https://developers.openai.com/api/docs/models — accessed 2026-07-12 (directly fetched)
- **VOLATILITY:** FAST-CHANGING — refresh every 2–4 weeks for this section.

- **CLAIM [SPEC]:** Pricing per 1M tokens (input/output; cached input): gpt-5.6-sol $5.00/$30.00 ($0.50 cached); gpt-5.6-terra $2.50/$15.00; gpt-5.6-luna $1.00/$6.00; gpt-5.5 $5.00/$30.00; gpt-5.5-pro $30.00/$180.00; gpt-5.4 $2.50/$15.00; gpt-5.4-mini $0.75/$4.50; gpt-5.4-nano $0.20/$1.25. Multimodal lines: gpt-image-2, gpt-realtime-2.1 (audio), sora-2 (video, per-second pricing).
- **SOURCE:** https://developers.openai.com/api/docs/pricing — accessed 2026-07-12 (directly fetched)
- **VOLATILITY:** FAST-CHANGING — refresh every 2–4 weeks.

- **CLAIM [CONTESTED — absence-based inference]:** No standalone o-series reasoning models (o1/o3/o4) appear on OpenAI's current models page; reasoning appears unified into the GPT-5.x line. **This is an inference from absence, not an explicit OpenAI retirement statement — verify before teaching as fact.**
- **SOURCE:** https://developers.openai.com/api/docs/models — accessed 2026-07-12
- **VOLATILITY:** CONTESTED + FAST-CHANGING.

### 4.3 Google — Gemini family

- **CLAIM [SPEC + PROVIDER POSITIONING]:** Two live generations: **Gemini 3** (frontier) and **Gemini 2.5** (still available). Stable Gemini 3 models: **Gemini 3.5 Flash** ("Most intelligent model for sustained frontier performance on agentic and coding tasks") and **Gemini 3.1 Flash-Lite**; in preview: **Gemini 3.1 Pro** ("Advanced intelligence, complex problem-solving, powerful agentic capabilities") and **Gemini 3 Flash**. Note the non-linear naming: 3.5 Flash is newer than 3.1 Pro.
- **SOURCE:** https://ai.google.dev/gemini-api/docs/models — accessed 2026-07-12 (directly fetched)
- **VOLATILITY:** FAST-CHANGING — refresh every 2–4 weeks.

- **CLAIM [SPEC]:** Gemini API pricing per 1M tokens (input/output): Gemini 3.5 Flash $1.50/$9.00; 3.1 Flash-Lite $0.25/$1.50; 3.1 Pro Preview $2.00–4.00/$12.00–18.00 (tiered by prompt size); 3 Flash Preview $0.50/$3.00; 2.5 Pro $1.25–2.50/$10.00–15.00. Batch/Flex ~50% off. Context: 1M input / 64k output for Gemini 3 models (see 3.5).
- **SOURCES:** https://ai.google.dev/gemini-api/docs/pricing ; https://ai.google.dev/gemini-api/docs/gemini-3 — accessed 2026-07-12 (directly fetched)
- **VOLATILITY:** FAST-CHANGING — refresh every 2–4 weeks.

- **CLAIM [PROVIDER POSITIONING]:** Google's headline differentiators: large context, native multimodality (image/video/audio/music model lines: Nano Banana, Veo, Lyria), and Google Workspace integration.
- **SOURCE:** https://ai.google.dev/gemini-api/docs/models and https://ai.google.dev/gemini-api/docs/pricing — accessed 2026-07-12
- **VOLATILITY:** FAST-CHANGING.

### 4.4 Microsoft Copilot

- **CLAIM [SPEC]:** "Copilot" is a family of distinct products, not one product: **Microsoft 365 Copilot Chat** (web-grounded, included with M365 subscriptions); **Microsoft 365 Copilot** (paid add-on license, grounded in organizational data via Microsoft Graph, embedded in Word/Excel/PowerPoint/Outlook/Teams); **Microsoft Copilot** (free consumer); **GitHub Copilot** (coding); **Security Copilot**; **Copilot Studio** (low-code agent builder).
- **SOURCE:** https://learn.microsoft.com/en-us/microsoft-365/copilot/which-copilot-for-your-organization (ms.date 2026-03-24) — accessed 2026-07-12
- **SOURCE TYPE:** Official Microsoft documentation
- **VOLATILITY:** Product structure moderately stable; refresh quarterly.

- **CLAIM [SPEC]:** M365 Copilot is powered by multiple models: GPT models via Azure OpenAI Service **plus Anthropic Claude Opus and Claude Sonnet models**, with Anthropic and OpenAI operating as formally contracted "AI subprocessors" under Microsoft's Data Protection Addendum. Claude models power/are selectable in the Researcher agent, Copilot in Excel, and Copilot Cowork; xAI models are also available (hosted by xAI outside Microsoft).
- **SOURCES:** https://learn.microsoft.com/en-us/microsoft-365/copilot/copilot-subprocessor-overview (ms.date 2026-06-03, directly fetched) ; https://learn.microsoft.com/en-us/microsoft-365/copilot/copilot-anthropic-apps ; https://learn.microsoft.com/en-us/microsoft-365/copilot/microsoft-365-copilot-application-card — accessed 2026-07-12
- **SOURCE TYPE:** Official Microsoft documentation
- **VOLATILITY:** FAST-CHANGING (which models) — refresh every 2–4 weeks. The multi-model subprocessor *architecture* is more stable.

- **CLAIM [SPEC — medium confidence]:** GPT-5.6 became the "preferred model" in Microsoft 365 Copilot around 2026-07-09, per an OpenAI announcement. **NOTE:** the announcement page (https://openai.com/index/gpt-5-6-preferred-model-microsoft-365-copilot/) could not be fetched directly (HTTP 403); confirmed via title/snippet only. Teach the multi-model architecture as fact; treat the specific default-model version as needing verification at delivery time.
- **VOLATILITY:** FAST-CHANGING — refresh every 2–4 weeks.

- **CLAIM [SPEC]:** GitHub Copilot offers a multi-vendor model picker including OpenAI (GPT-5.4/5.5/5.6 families, GPT-5.3-Codex), Anthropic (Claude Fable 5, Opus 4.5–4.8, Sonnet 4.5/4.6/5, Haiku 4.5), Google (Gemini 2.5 Pro, 3 Flash, 3.1 Pro, 3.5 Flash), plus Microsoft MAI-Code-1-Flash and Moonshot Kimi-K2.7-Code.
- **SOURCE:** https://docs.github.com/en/copilot/reference/ai-models/supported-models — accessed 2026-07-12 (directly fetched)
- **SOURCE TYPE:** Official GitHub documentation
- **VOLATILITY:** FAST-CHANGING — refresh every 2–4 weeks.

### 4.5 Meta — Llama and Muse

- **CLAIM [SPEC + PROVIDER POSITIONING]:** Open-weight **Llama 4** herd (announced 2025-04-05): **Scout** (17B active params / 109B total, 10M-token context claim, runs on a single H100; positioned for long-document/codebase reasoning) and **Maverick** (17B active / 400B total, multimodal assistant). **Behemoth** (~2T total) was previewed as "still training."
- **SOURCE:** https://ai.meta.com/blog/llama-4-multimodal-intelligence/ — accessed 2026-07-12 (directly fetched)
- **SOURCE TYPE:** Official Meta announcement blog
- **VOLATILITY:** STABLE as a historical release; strategic position FAST-CHANGING (see next). **NOTE — CONTESTED:** third-party reporting says Behemoth was never publicly released; Meta has not officially confirmed this — do not teach as fact.

- **CLAIM [PROVIDER POSITIONING]:** Meta's frontier effort pivoted to a **closed-weight** model: **Muse Spark**, announced 2026-04-08 by Meta Superintelligence Labs — natively multimodal reasoning with tool use and multi-agent orchestration, positioned as "the first step toward a personal superintelligence," available via meta.ai and private API preview (no open weights). This is a major strategic shift: Meta's flagship is now closed, while Llama remains the open line.
- **SOURCES:** https://ai.meta.com/blog/introducing-muse-spark-msl/ ; https://about.fb.com/news/2026/04/introducing-muse-spark-meta-superintelligence-labs/ — accessed 2026-07-12 (directly fetched)
- **SOURCE TYPE:** Official Meta announcement blogs
- **VOLATILITY:** FAST-CHANGING — refresh every 2–4 weeks.

- **CLAIM [SPEC — weakly sourced]:** Muse Spark 1.1 shipped 2026-07-09 with agentic-workflow focus and a reported 1M-token context window. **NOTE:** news sources only (Fortune/Yahoo snippets); not confirmed on ai.meta.com. Verify before teaching the context figure.
- **VOLATILITY:** FAST-CHANGING + weak sourcing.

### 4.6 Other majors (brief)

- **xAI Grok [SPEC + POSITIONING]:** Current lineup: Grok 4.5 (flagship, "most intelligent and fastest model we've built," 500k context, $2.00/$6.00 per 1M), Grok 4.3 (1M context), Grok 4.20 variants, grok-build-0.1 (coding). SOURCE: https://docs.x.ai/developers/models — accessed 2026-07-12 (directly fetched). VOLATILITY: FAST-CHANGING.
- **Mistral AI [POSITIONING]:** Open-weight + European/sovereign positioning: Mistral Large 3 (flagship, open-weight, Dec 2025), Medium 3.5, Small 4 (Apache 2.0), Ministral 3 (edge), plus specialist OCR/voice/coding models (Codestral, Devstral 2). SOURCE: https://mistral.ai/models/ — accessed 2026-07-12. VOLATILITY: FAST-CHANGING.
- **Cohere [SPEC + POSITIONING]:** Enterprise/RAG/multilingual focus; flagship Command A+ (`command-a-plus-05-2026`, 218B sparse MoE, Apache 2.0, 48 languages). SOURCES: https://cohere.com/blog/command-a-plus ; https://docs.cohere.com/docs/models — accessed 2026-07-12. VOLATILITY: FAST-CHANGING.
- **Amazon Nova [SPEC]:** Bedrock-native family — Nova Premier (1M context), Pro (300k), Lite (300k), Micro (128k), plus Canvas/Reel/Sonic creative models; a **Nova 2** generation is rolling out and supersedes v1. SOURCE: https://docs.aws.amazon.com/nova/latest/userguide/what-is-nova.html — accessed 2026-07-12. VOLATILITY: FAST-CHANGING; re-verify against the Nova 2 guide.
- **DeepSeek — EXCLUDED (unverifiable):** Third-party aggregators describe a DeepSeek V4 lineup, but no official DeepSeek page could be fetched to confirm. Per the dossier's quality bar, DeepSeek claims are **not certified for teaching** until verified at api-docs.deepseek.com. VOLATILITY: n/a (unverified).

### 4.4a Microsoft 365 Copilot — privacy/permissions/accuracy anchor page
- **CLAIM [SPEC]:** From Microsoft's authoritative privacy page (ms.date 2026-07-09): (a) "Microsoft 365 Copilot only surfaces organizational data to which individual users have at least view permissions"; (b) "Prompts, responses, and data accessed through Microsoft Graph aren't used to train foundation LLMs"; (c) Copilot coordinates LLMs + Microsoft Graph content + M365 apps, generating "responses anchored in your organizational data"; (d) "The responses that generative AI produces aren't guaranteed to be 100% factual... users should still use their judgment when reviewing the output"; (e) Anthropic-subprocessor models are currently excluded from the EU Data Boundary.
- **SOURCE:** https://learn.microsoft.com/en-us/copilot/microsoft-365/microsoft-365-copilot-privacy — accessed 2026-07-12 (directly fetched)
- **SOURCE TYPE:** Official Microsoft documentation
- **VOLATILITY:** STABLE (commitments) — semi-annual verification; the model roster behind it is FAST-CHANGING.

- **CLAIM [SPEC]:** Copilot in Excel requires files saved to OneDrive/SharePoint with AutoSave on, and data "in a supported format such as a table" (ranges must meet specific requirements).
- **SOURCE:** https://support.microsoft.com/en-us/topic/format-data-for-copilot-in-excel-1604c8eb-57f1-4db1-8363-d53336228c65 — accessed 2026-07-12
- **SOURCE TYPE:** Official Microsoft support documentation
- **VOLATILITY:** FAST-CHANGING (page itself notes requirements may change) — quarterly.

### 4.1a Anthropic positioning (safety/steerability)
- **CLAIM [PROVIDER POSITIONING]:** Anthropic describes its purpose as building "reliable, interpretable, and steerable AI systems," treating "AI safety as a systematic science," organized as a Public Benefit Corporation for "the responsible development and maintenance of advanced AI for the long-term benefit of humanity."
- **SOURCE:** https://www.anthropic.com/company — accessed 2026-07-12 (directly fetched)
- **SOURCE TYPE:** Official Anthropic company page
- **VOLATILITY:** STABLE (positioning language) — annual check.

### 4.2a OpenAI/ChatGPT deployment scale
- **CLAIM:** ChatGPT reached 800 million weekly active users as of OpenAI's DevDay (announced by Sam Altman, 2025-10-06) — supporting "among the most widely deployed" AI products.
- **SOURCE:** https://techcrunch.com/2025/10/06/sam-altman-says-chatgpt-has-hit-800m-weekly-active-users/ — accessed 2026-07-12
- **SOURCE TYPE:** Reputable news reporting an official announcement
- **VOLATILITY:** FAST-CHANGING — figure grows continuously; teach as "hundreds of millions of weekly users (800M+ as of late 2025)" with quarterly refresh. Higher mid-2026 figures circulate but were not verified to a primary source in this pass.

### 4.7 Cross-cutting cautions for the curriculum (all FAST-CHANGING)
- Model naming is non-linear at every vendor (OpenAI Sol/Terra/Luna; Gemini 3.5 Flash newer than 3.1 Pro; Grok 4.20/4.3/4.5 co-existing). Do not teach "higher number = newer/better."
- The open-vs-closed line is blurring: Meta's frontier model is closed while Llama stays open; Mistral, Cohere, and (unverified) DeepSeek carry the open-weight banner.
- Nearly every "best at X" statement in this area is **provider positioning**, not independent benchmark evidence. An independent-benchmark pass (LMArena, provider-neutral evals, sourced from the benchmark operators) is a separate research task if the curriculum wants third-party rankings.

---

## Area 5 — Prompting best practices

> All Anthropic techniques cite the consolidated official reference: **https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/claude-prompting-best-practices** (Anthropic has merged its former per-technique sub-pages into this single living page; older URLs redirect). OpenAI guide: **https://developers.openai.com/api/docs/guides/prompt-engineering** (redirected from platform.openai.com). Google guide: **https://ai.google.dev/gemini-api/docs/prompting-strategies**. All accessed 2026-07-11/12.

### 5.1 Be clear and direct
- **TECHNIQUE:** State exactly what you want, including desired scope, format, and "above and beyond" behavior; give sequential numbered steps. Anthropic's golden rule: "Show your prompt to a colleague with minimal context on the task and ask them to follow it. If they'd be confused, Claude will be too."
- **SOURCES:** Anthropic best-practices page (section "Be clear and direct"); OpenAI guide (Strategy 1 "Write clear instructions"); Google guide ("Give clear and specific instructions").
- **VOLATILITY:** STABLE — corroborated by all three providers.

### 5.2 Assign a role via the system prompt
- **TECHNIQUE:** Set a role/persona in the system prompt to focus behavior and tone — "even a single sentence makes a difference" (Anthropic). OpenAI frames this via the `developer` (formerly system) message; Google treats persona as a core prompt component.
- **SOURCES:** Anthropic best-practices page ("Give Claude a role"); OpenAI guide ("Ask the model to adopt a persona"); Google prompting-strategies page.
- **VOLATILITY:** STABLE.

### 5.3 Provide context and motivation (tell the model why)
- **TECHNIQUE:** Explain the reason behind an instruction; the model generalizes from the explanation. Anthropic's canonical example: "NEVER use ellipses" fails; "your response will be read aloud by a text-to-speech engine, so never use ellipses" works.
- **SOURCES:** Anthropic best-practices page ("Add context to improve performance"); OpenAI guide (Strategy 2 "Provide reference text" — grounding analog); Google guide ("Add contextual information").
- **VOLATILITY:** STABLE.

### 5.4 Use examples (multishot / few-shot)
- **TECHNIQUE:** Include 3–5 relevant, diverse, structured examples (Anthropic recommends wrapping in `<example>` tags). Google: "We recommend to always include few-shot examples in your prompts" — but keep formatting consistent and beware overfitting to the example pattern.
- **SOURCES:** Anthropic best-practices page ("Use examples effectively"); OpenAI guide ("Provide examples"); Google guide ("Include few-shot examples").
- **VOLATILITY:** STABLE.

### 5.5 Specify constraints and output format
- **TECHNIQUE:** Tell the model what to do rather than what not to do; explicitly define structure (JSON, prose, table); match the prompt's style to the desired output. For hard schema guarantees, use the platform feature (Anthropic Structured Outputs) rather than prompting alone.
- **SOURCES:** Anthropic best-practices page ("Control the format of responses"; Structured Outputs at https://platform.claude.com/docs/en/build-with-claude/structured-outputs); OpenAI guide ("Specify the desired length/format"); Google guide (prefixes / output-format sections).
- **VOLATILITY:** STABLE (prompt-level guidance); the Structured Outputs feature surface is FAST-CHANGING.

### 5.6 Let the model think
- **TECHNIQUE:** Give the model room to reason before answering — via built-in thinking modes or manual step-by-step prompting (`<thinking>`/`<answer>` tags, "verify your answer against [criteria]"). Prefer general instructions ("think thoroughly") over prescriptive step lists on current models.
- **SOURCES:** Anthropic best-practices page ("Leverage thinking & interleaved thinking capabilities"); OpenAI guide (Strategy 4 "Give the model time to think"); Google guide (task decomposition; code-execution tool for arithmetic).
- **VOLATILITY:** **FAST-CHANGING / model-specific.** Anthropic's API moved from extended thinking (`budget_tokens`) to **adaptive thinking** with an `effort` parameter; `budget_tokens` now returns a 400 error on Opus 4.7+/Fable 5. OpenAI notes its reasoning models do better with high-level guidance than explicit CoT. Cadence: re-verify per model generation.

### 5.7 Iterate and test prompts
- **TECHNIQUE:** Treat prompts like code: define success criteria, build evals, re-test on every change and every model version; pin production apps to model snapshots (OpenAI). Anthropic's docs make success criteria + empirical tests a *precondition* of prompt engineering.
- **SOURCES:** Anthropic prompt-engineering overview (https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/overview, pointing to /docs/en/test-and-evaluate/develop-tests); OpenAI guide (Strategy 6 "Test changes systematically"); Google guide ("Iterate and improve").
- **VOLATILITY:** STABLE.

### 5.8 Structure prompts (XML tags / delimiters)
- **TECHNIQUE:** Wrap each content type in its own descriptive tag (`<instructions>`, `<context>`, `<input>`); nest naturally. For long documents (20k+ tokens), put the longform data at the top and the query at the end — Anthropic reports this can improve response quality by up to 30% — and ask the model to quote from the documents first.
- **SOURCES:** Anthropic best-practices page ("Structure prompts with XML tags"); OpenAI guide ("Use delimiters"); Google guide (Gemini 3 delimiter guidance).
- **VOLATILITY:** STABLE.

### 5.9 Chain prompts for multi-step pipelines
- **TECHNIQUE:** Break complex workflows into separate calls when you need to inspect intermediate outputs or enforce a pipeline; most common pattern is self-correction (draft → review against criteria → refine). Note: with adaptive thinking and subagents, much multi-step reasoning is now handled internally.
- **SOURCES:** Anthropic best-practices page ("Chain complex prompts"); OpenAI guide (Strategy 3 "Split complex tasks into simpler subtasks"); Google guide (break down prompts).
- **VOLATILITY:** STABLE (concept); the "handled internally" framing is FAST-CHANGING.

### 5.10 DEPRECATION CALLOUT — prefill is dead on current Claude models
- **CLAIM:** Prefilling the assistant's response — a classic older Claude prompting technique still taught in many third-party guides — is **no longer supported** on Claude 4.6+ / Fable 5; such requests return a 400 error. Official migration paths: Structured Outputs, direct "no preamble" instructions, or tool calling.
- **SOURCE:** https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/claude-prompting-best-practices (section "Migrating away from prefilled responses") — accessed 2026-07-11
- **VOLATILITY:** FAST-CHANGING — and a live example of why stale prompt guides are a curriculum risk.

---

## Area 6 — Governance and data safety

> **Core teaching pattern (corroborated across all four providers): consumer tiers may train on your inputs; API/enterprise tiers do not by default.** The tier you're on determines what happens to what you paste.

### 6.1 Anthropic — consumer tier (Claude.ai Free/Pro/Max)
- **CLAIM:** Per the 2025-08-28 update to Anthropic's Consumer Terms, consumer chats and coding sessions may be used to train Claude models when the user's training setting is enabled (explicit in-app choice, changeable in Privacy Settings; applies to new/resumed chats; deleted conversations excluded). With training on, retention extends to 5 years; with it off, the prior 30-day deletion window applies. This does NOT apply to Commercial Terms services (Claude for Work Team/Enterprise, Gov, Education, API incl. Bedrock/Vertex).
- **SOURCES:** https://www.anthropic.com/news/updates-to-our-consumer-terms ; https://privacy.claude.com/en/articles/10023548-how-long-do-you-store-my-data — accessed 2026-07-12
- **SOURCE TYPE:** Official Anthropic policy
- **VOLATILITY:** FAST-CHANGING — quarterly refresh (this update reversed the previous no-training-by-default posture).
- **NOTE — CONTESTED:** TechCrunch (2025-08-28, https://techcrunch.com/2025/08/28/anthropic-users-face-a-new-choice-opt-out-or-share-your-data-for-ai-training/) characterized the toggle as defaulting to ON for existing users; the official page does not state a default. Teach as press characterization only.

### 6.2 Anthropic — commercial/API/enterprise tier
- **CLAIM:** By default Anthropic does not train on inputs/outputs from commercial products (API, Claude for Work, Gov, Education). Exception: voluntarily submitted feedback (retained up to 5 years, de-linked; admins can disable). API default retention: deletion within ~30 days; Zero Data Retention (ZDR) available per organization (with exceptions: trust-and-safety flags up to 2 years; some models/features ZDR-ineligible); HIPAA/BAA available.
- **SOURCES:** https://privacy.claude.com/en/articles/7996868-is-my-data-used-for-model-training (page updated 2026-03-16) ; https://platform.claude.com/docs/en/manage-claude/api-and-data-retention ; https://privacy.claude.com/en/articles/7996866-how-long-do-you-store-my-organization-s-data — accessed 2026-07-12
- **SOURCE TYPE:** Official Anthropic policy
- **VOLATILITY:** STABLE — verify semi-annually (ZDR eligibility lists change).

### 6.3 OpenAI — API tier
- **CLAIM:** Since 2023-03-01, data sent to the OpenAI API is not used for training unless the customer opts in; abuse-monitoring logs retained up to 30 days; Zero Data Retention available on request for eligible endpoints.
- **SOURCE:** https://developers.openai.com/api/docs/guides/your-data — accessed 2026-07-12 (directly fetched; the only OpenAI policy page that permitted automated fetch)
- **SOURCE TYPE:** Official OpenAI documentation
- **VOLATILITY:** STABLE — verify ZDR endpoint eligibility semi-annually.

### 6.4 OpenAI — consumer and business tiers
- **CLAIM:** Consumer ChatGPT (Free/Plus/Pro) content may be used for training BY DEFAULT; opt out via Settings > Data Controls ("Improve the model for everyone"). Temporary Chats are never used for training and are deleted within 30 days. ChatGPT Team/Business/Enterprise are opted out of training by default; Enterprise admins control retention.
- **SOURCES:** https://help.openai.com/en/articles/7730893-data-controls-faq ; https://help.openai.com/en/articles/5722486-how-your-data-is-used-to-improve-model-performance ; https://openai.com/enterprise-privacy/ — accessed 2026-07-12
- **SOURCE TYPE:** Official OpenAI policy — **FLAGGED:** these pages return HTTP 403 to automated fetch; content corroborated via search snippets of the correct official URLs. Re-verify in a browser before publication.
- **VOLATILITY:** FAST-CHANGING (consumer) — quarterly; STABLE (enterprise) — semi-annually.
- **NOTE:** A "minimum 90-day custom workspace retention" figure circulating in third-party summaries could not be confirmed officially — omit.

### 6.5 OpenAI — litigation can override deletion promises (NYT v. OpenAI)
- **CLAIM:** A 2025-05-13 preservation order in NYT v. OpenAI required OpenAI to preserve output logs that would otherwise be deleted (ChatGPT Free/Plus/Pro/Team and non-ZDR API; Enterprise/Edu/ZDR excluded). The going-forward obligation was lifted in Oct 2025 (a defined Apr–Sep 2025 dataset remains preserved); in Nov 2025 the court ordered production of 20M de-identified logs.
- **SOURCES:** https://openai.com/index/response-to-nyt-data-demands/ (403 to automated fetch) ; https://cdn.arstechnica.net/wp-content/uploads/2025/06/NYT-v-OpenAI-Preservation-Order-5-13-25.pdf (primary order, not machine-parsed) — accessed 2026-07-12
- **SOURCE TYPE:** Official statement + primary court document — **FLAGGED:** specifics rest on press/legal summaries.
- **VOLATILITY:** CONTESTED + FAST-CHANGING — refresh monthly while litigation is active.
- **TEACHING POINT (robust regardless of specifics):** litigation holds can override providers' stated deletion windows; ZDR/enterprise arrangements were the exception.

### 6.6 Google — consumer tier (Gemini Apps)
- **CLAIM:** With "Keep Activity" on, Google uses consumer Gemini activity "to provide, develop, and improve its services (including training generative AI models)." Retention: 18 months by default (adjustable 3/36 months or off); 72 hours with the setting off or in temporary chats. A subset of chats is human-reviewed (even with Keep Activity off, for safety) and retained up to 3 YEARS, surviving user deletion.
- **SOURCE:** https://support.google.com/gemini/answer/13594961?hl=en (page last updated 2026-06-29) — accessed 2026-07-12
- **SOURCE TYPE:** Official Google policy
- **VOLATILITY:** FAST-CHANGING — quarterly (setting names/wording changed within the past year).
- **TEACHING POINT:** the 3-year human-review retention that survives deletion is the key consumer-Gemini nuance.

### 6.7 Google — Workspace and Cloud tiers
- **CLAIM:** Google does not use Workspace customer data (including prompts) to train generative AI models without prior permission; prompts are customer data under the Cloud Data Processing Addendum; no human review outside the domain. Vertex AI / Gemini for Google Cloud similarly does not use customer prompts/outputs to train foundation models by default.
- **SOURCES:** https://knowledge.workspace.google.com/admin/generative-ai/generative-ai-in-google-workspace-privacy-hub (updated 2026-05-26) ; https://docs.cloud.google.com/gemini/docs/discover/data-governance (updated 2026-07-10) ; https://cloud.google.com/transform/google-cloud-enterprise-ready-generative-ai — accessed 2026-07-12
- **SOURCE TYPE:** Official Google policy
- **VOLATILITY:** STABLE — semi-annual verification. NOTE: the dedicated Vertex data-governance page did not render to automated fetch; re-verify manually.

### 6.8 Microsoft — M365 Copilot and Copilot Chat (commercial)
- **CLAIM:** M365 Copilot prompts, responses, and Graph-accessed data are NOT used to train foundation models; usage is covered by the DPA/Product Terms with tenant isolation and encryption (Enterprise Data Protection). Copilot Chat with a work/school (Entra ID) account gets EDP automatically; prompts/responses are not available to or used to train OpenAI's models. Consumer Copilot (personal Microsoft account) is a separate product outside EDP.
- **SOURCES:** https://learn.microsoft.com/en-us/microsoft-365/copilot/enterprise-data-protection (ms.date 2026-05-29) ; https://support.microsoft.com/en-us/privacy/data-protection-when-using-microsoft-365-copilot-chat-for-work-or-school ; https://learn.microsoft.com/en-us/copilot/faq (ms.date 2026-02-04) — accessed 2026-07-12
- **SOURCE TYPE:** Official Microsoft policy
- **VOLATILITY:** STABLE — semi-annual verification.
- **CORRECTION CALLOUT:** the legacy "Bing Chat Enterprise doesn't save prompts" claim is SUPERSEDED — under current EDP, prompts/responses ARE logged and retained (audit/eDiscovery/Purview) while still not used for training. Also note the Bing boundary: web queries generated from Copilot prompts pass to Bing as a separate data controller, outside the DPA.
- **GAP:** affirmative consumer-Copilot training/retention terms (Microsoft Privacy Statement) not verified in this pass.

### 6.9 NIST AI Risk Management Framework
- **CLAIM:** NIST AI RMF 1.0 (NIST AI 100-1, published 2023-01-26) is voluntary guidance for managing AI risk. Its Core has four functions: **GOVERN** (culture, policies, accountability), **MAP** (context, intended purpose, foreseeable impacts), **MEASURE** (testing, evaluation, monitoring of trustworthiness), **MANAGE** (prioritize and respond to risks). A Generative AI Profile (NIST AI 600-1, 2024-07-26) is the genAI-specific companion.
- **SOURCES:** https://www.nist.gov/itl/ai-risk-management-framework ; https://airc.nist.gov/airmf-resources/airmf/5-sec-core/ ; https://nvlpubs.nist.gov/nistpubs/ai/nist.ai.100-1.pdf ; https://www.nist.gov/publications/artificial-intelligence-risk-management-framework-generative-artificial-intelligence — accessed 2026-07-12
- **SOURCE TYPE:** Official government framework
- **VOLATILITY:** STABLE.

### 6.10 ISO/IEC 42001 and the EU AI Act (context)
- **CLAIM:** ISO/IEC 42001:2023 (Dec 2023) is the first international AI management-system standard; GitHub Copilot and Microsoft 365 Copilot are ISO 42001-certified (live enterprise-adoption example). The EU AI Act (Regulation (EU) 2024/1689, in force 2024-08-01) is the first comprehensive AI law, with risk tiers (prohibited / high-risk / transparency / minimal) and phased application: bans from 2025-02-02, GPAI obligations from 2025-08-02, general applicability 2026-08-02.
- **SOURCES:** https://learn.microsoft.com/en-us/compliance/regulatory/offering-iso-42001 (iso.org 403s to automated fetch) ; https://eur-lex.europa.eu/legal-content/EN/TXT/?uri=CELEX:32024R1689 ; https://digital-strategy.ec.europa.eu/en/policies/regulatory-framework-ai — accessed 2026-07-12
- **SOURCE TYPE:** Official framework/gov (ISO description via fetched Microsoft compliance page)
- **VOLATILITY:** STABLE (existence/structure); FAST-CHANGING for the implementation timeline. **UPDATE 2026-07-14 (supersedes the provisional note):** the Digital Omnibus revision is now on the official EC page — high-risk obligations shifted to **2027-12-02** (biometrics, critical infrastructure, education, employment, migration/border) and **2028-08-02** (high-risk in regulated products); general applicability 2026-08-02 unchanged. See dossier-401.md §7.1. Appendix gap item 9 is RESOLVED.

### 6.11 Published corporate/university AI-use guidelines (real examples)
- **CLAIM:** USC's Generative AI General Policy gates AI use by data classification (public OK; internal-use only on enterprise tools; confidential/restricted requires advance written approval), mandates output verification, and requires reporting suspected unauthorized disclosure. University of Washington's guidelines permit only approved GenAI services with university data, tier by data classification levels, require privacy impact assessments for high-risk uses, and make users accountable for reviewing outputs and disclosing AI use.
- **SOURCES:** https://policy.usc.edu/generative-ai-general-policy/ (2026-01-09) ; https://it.uw.edu/guides/security-authentication/artificial-intelligence-guidelines/ (updated 2026-06-30) — accessed 2026-07-12
- **SOURCE TYPE:** Published institutional policies
- **VOLATILITY:** STABLE.
- **TEACHING POINT:** both embody the standard corporate-policy pattern: data-classification gating + approved-tool list + output-verification duty.

### 6.12 Incident — Samsung ChatGPT leak and ban (2023)
- **CLAIM:** Samsung banned employee use of generative AI tools (ChatGPT, Bard, Bing) from ~2023-05-01 after an engineer leaked sensitive internal source code by uploading it to ChatGPT in April 2023; Samsung's memo warned that data sent to external AI tools is stored on third-party servers with no way to retrieve or delete it; ~65% of surveyed staff considered genAI a security risk.
- **SOURCES:** https://techcrunch.com/2023/05/02/samsung-bans-use-of-generative-ai-tools-like-chatgpt-after-april-internal-data-leak/ ; https://www.forbes.com/sites/siladityaray/2023/05/02/samsung-bans-chatgpt-and-other-chatbots-for-employees-after-sensitive-code-leak/ — accessed 2026-07-12
- **SOURCE TYPE:** Reputable news (two independent outlets)
- **VOLATILITY:** STABLE (historical).
- **NOTE — CONTESTED:** the widely repeated "three separate incidents in 20 days" breakdown traces to Korean-language reporting amplified by blogs; top-tier English sources confirm only the source-code leak and the ban. Do not teach the three-incident detail as fact.

### 6.13 Incident context — scale of employee data-pasting and corporate bans
- **CLAIM:** Cyberhaven research (2023, ~1.6M monitored workers) found 11% of data pasted into ChatGPT was confidential; by June 2023, 8.6% of employees had pasted company data and 4.7% sensitive data. Its April 2025 follow-up found 34.8% of corporate data entered into AI tools was sensitive (up from 27.4% a year prior). Separately, 2023 saw a wave of corporate restrictions: Amazon (Jan), JPMorgan (Feb), Goldman Sachs/Citigroup/BofA/Wells Fargo/Deutsche Bank (Feb), Apple (May, incl. GitHub Copilot).
- **SOURCES:** https://www.cyberhaven.com/blog/4-2-of-workers-have-pasted-company-data-into-chatgpt ; https://www.cyberhaven.com/press-releases/cyberhaven-report-majority-of-corporate-ai-tools-present-critical-data-security-risks ; https://www.forbes.com/sites/brianbushard/2023/02/24/workers-chatgpt-use-restricted-at-more-banks-including-goldman-citigroup/ ; https://www.forbes.com/sites/siladityaray/2023/05/19/apple-joins-a-growing-list-of-companies-cracking-down-on-use-of-chatgpt-by-staffers-heres-why/ — accessed 2026-07-12
- **SOURCE TYPE:** Vendor research (attribute explicitly to Cyberhaven — widely cited but not independent journalism) + reputable news
- **VOLATILITY:** STABLE (2023 history); the Cyberhaven trend figures are FAST-CHANGING (annual refresh). NOTE: many 2023 bans were later relaxed as enterprise tiers matured — that evolution is not covered by these sources.

### 6.14 Data-protection law anchors (PII, sensitive categories)
- **CLAIM:** GDPR Article 9 defines "special categories of personal data" — including "data concerning health" — whose processing is prohibited absent specific conditions (e.g. explicit consent). The CCPA gives California residents rights to know, delete, correct, opt out of sale/sharing, and limit use of sensitive personal information, with corresponding business obligations. HIPAA's Privacy Rule protects individually identifiable health information (PHI) held by covered entities.
- **SOURCES:** https://gdpr-info.eu/art-9-gdpr/ (directly fetched; underlying law: Regulation (EU) 2016/679) ; https://oag.ca.gov/privacy/ccpa (directly fetched, California AG official) ; https://www.hhs.gov/hipaa/for-professionals/privacy/index.html (**FLAGGED:** hhs.gov returned 403 to automated fetch; canonical URL, content widely established — verify in a browser) — accessed 2026-07-12
- **SOURCE TYPE:** Official/gov legal references
- **VOLATILITY:** STABLE.

### 6.15 Trade secrets — definition and secrecy requirement
- **CLAIM:** Per the USPTO, a trade secret is information that "has either actual or potential independent economic value by virtue of not being generally known," derives value from others being unable to ascertain it through proper means, and is "subject to reasonable efforts to maintain such information secret" — all three elements must be present, and protection ceases if any is lost. Federal framework: Economic Espionage Act of 1996; Defend Trade Secrets Act of 2016.
- **SOURCE:** https://www.uspto.gov/ip-policy/trade-secret-policy — accessed 2026-07-14 (directly fetched)
- **SOURCE TYPE:** Official government (USPTO)
- **VOLATILITY:** STABLE. Teaching note: this grounds the "routine pasting of proprietary material into undefined-retention tools can undermine the 'reasonable measures' element" reasoning — teach as risk logic, not settled case law (where the line sits is case-by-case).

---

## Area 7 — AEC domain anchors (added for the AEC elective, 2026-07-12)

> Provider docs don't exist for construction-process definitions, and the authoritative bodies (CSI, CMAA, AIA) gate full standards behind membership. Anchors below combine official/government sources where available with widely-used industry references (rank-noted). The elective is separately SME-review-gated for realism.

### 7.1 RFI (Request for Information)
- **CLAIM:** An RFI is a formal process/document "used in construction to request clarification about documents, drawings, specifications or other project conditions," issued by contractors/subcontractors to the design team; it is "a contractual obligation" and becomes part of the project record.
- **SOURCE:** https://www.procore.com/library/rfi-construction — accessed 2026-07-12 (directly fetched)
- **SOURCE TYPE:** Industry vendor reference library (widely used; NOT an official standards body — SME/client may substitute CSI/CMAA member materials)
- **VOLATILITY:** STABLE.

### 7.2 Submittals
- **CLAIM:** Submittals (product data, shop drawings, samples) are sent by the contractor for design-team review/approval to confirm compliance with contract requirements *before* fabrication/installation. Official government anchor: UFGS Section 01 33 00 "Submittal Procedures" codifies the process for US federal work.
- **SOURCES:** https://www.procore.com/library/construction-submittals ; https://www.wbdg.org/FFC/DOD/UFGS/UFGS%2001%2033%2000.pdf (official UFGS spec, WBDG/NIBS) — accessed 2026-07-12
- **SOURCE TYPE:** Industry vendor reference + official government specification
- **VOLATILITY:** STABLE.

### 7.3 Transmittals
- **CLAIM:** Transmittals are "formal documents that track the distribution of key project information. They record what was sent, to whom, when, how and why," creating "a clear audit trail" for accountability and dispute resolution.
- **SOURCE:** https://www.procore.com/en-gb/library/construction-transmittals — accessed 2026-07-12 (directly fetched)
- **SOURCE TYPE:** Industry vendor reference library (rank note as 7.1)
- **VOLATILITY:** STABLE.

### 7.4 CSI MasterFormat and the three-part section structure
- **CLAIM:** MasterFormat is CSI's standardized classification system organizing construction specifications into work results; SectionFormat/PageFormat "gives guidance on organizing and formatting text for specification pages." The three-part section structure (Part 1 General / Part 2 Products / Part 3 Execution) is evidenced in public official specifications that follow it (e.g. UFGS sections).
- **SOURCES:** https://www.csiresources.org/standards/overview (directly fetched) ; https://www.wbdg.org/FFC/DOD/UFGS/UFGS%2001%2033%2000.pdf (public official spec exhibiting the Part 1/2/3 structure) — accessed 2026-07-12
- **SOURCE TYPE:** Official standards-body page + official government specification
- **VOLATILITY:** STABLE. NOTE: CSI's detailed SectionFormat document is member-gated; the Part 1/2/3 detail rests on the public-spec example — SME can confirm from member materials.

### 7.5 Change orders
- **CLAIM:** Per AIA A201-2017 (via AIA Contract Documents): a change order is "A written instrument prepared by the Architect and signed by the Owner, Contractor, and Architect stating their agreement upon all of the following: 1) the change in the Work; 2) the amount of the adjustment, if any, in the Contract Sum; and 3) the extent of the adjustment, if any, in the Contract Time" (implemented on form G701-2017).
- **SOURCES:** https://learn.aiacontracts.com/articles/6378493-the-fundamentals-of-change-orders-in-construction/ (directly fetched) ; https://aiacontracts.com/documents/g701-2017 — accessed 2026-07-12
- **SOURCE TYPE:** Official AIA Contract Documents materials
- **VOLATILITY:** STABLE.

### 7.6 PE seal and professional responsibility
- **CLAIM:** Per NCEES: "Only a licensed engineer can prepare, sign, seal, and submit engineering drawings"; licensure exists so practitioners "practice in a manner that protects the health, safety, and welfare of the public," with state boards enforcing standards.
- **SOURCE:** https://ncees.org/licensure/ — accessed 2026-07-12 (directly fetched)
- **SOURCE TYPE:** Official licensing-body page
- **VOLATILITY:** STABLE. NOTE: sealing/liability specifics vary by state — jurisdiction confirmation is on the SME track.

### 7.7 Bridge inspection standards (NBIS)
- **CLAIM:** The National Bridge Inspection Standards (23 CFR 650, Subpart C; FHWA) are the "standards established over the safety inspections of highway bridges on public roads throughout the United States," including inspector qualification requirements.
- **SOURCE:** https://www.fhwa.dot.gov/bridge/nbis.cfm — accessed 2026-07-12 (directly fetched)
- **SOURCE TYPE:** Official government (FHWA)
- **VOLATILITY:** STABLE. **SCOPE NOTE:** NBIS governs *highway* bridges on public roads; a private pedestrian footbridge may fall outside NBIS scope — supports a "national standards exist; this checklist is a non-authoritative aide" framing, not a claim that NBIS governs every footbridge.

---

## Appendix — Known verification gaps (do not teach until resolved)

1. OpenAI consumer/enterprise policy pages (403 to automated fetch — snippet-corroborated only): re-verify in a browser.
2. OpenAI "90-day custom workspace retention": unconfirmed — omit.
3. NYT v. OpenAI order specifics: press summaries only — monthly refresh.
4. M365 Copilot's current default model version (GPT-5.6 "preferred") — snippet-level confidence.
5. Samsung "three incidents" detail — CONTESTED.
6. DeepSeek lineup — no official source verified; excluded.
7. Meta Muse Spark 1.1's 1M-token context — news-only.
8. Consumer Microsoft Copilot affirmative training/retention terms — not verified.
9. EU AI Act post-2026 high-risk deadlines — provisional pending "Digital Omnibus" outcome.
10. Earlier GPT-5 400k context window — third-party only; treat as legacy note.
