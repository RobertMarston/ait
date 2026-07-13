# Verified Model Pricing — Curriculum Fact Base

**Access date: 2026-07-12. All prices fetched directly from official pricing pages on this date. All prices USD per million tokens (MTok) unless noted.**

> **Whole-file volatility: FAST-CHANGING — the fastest-rotting content in the product.** Recommended cadence: **monthly re-fetch of the three pricing URLs**, plus hard diary entries for known scheduled changes (2026-08-31 → 2026-09-01 Sonnet 5 price step). Never put these numbers in learner-facing text without a "verified as of" stamp; prefer teaching ratios and magnitudes, with exact numbers confined to a version-stamped appendix screen.

**Sources (official pricing pages, directly fetched 2026-07-12):**
- Anthropic: https://platform.claude.com/docs/en/about-claude/pricing
- OpenAI: https://developers.openai.com/api/docs/pricing
- Google: https://ai.google.dev/gemini-api/docs/pricing
- Consumer plans: https://claude.com/pricing ; https://chatgpt.com/pricing/ and https://help.openai.com/en/articles/6950777-what-is-chatgpt-plus (ChatGPT pages 403 automated fetch; $20/mo corroborated via official-page snippets)

---

## 1. Anthropic — Claude API (verified vs PM cross-check: NO DRIFT)

| Model | Input /MTok | Output /MTok | Ratio | Notes |
|---|---|---|---|---|
| Claude Fable 5 | $10.00 | $50.00 | **5.0x** | |
| Claude Opus 4.8 | $5.00 | $25.00 | **5.0x** | |
| Claude Sonnet 5 (intro, through 2026-08-31) | $2.00 | $10.00 | **5.0x** | Standard $3/$15 from 2026-09-01 |
| Claude Sonnet 5 (from 2026-09-01) | $3.00 | $15.00 | **5.0x** | Scheduled — diary this |
| Claude Haiku 4.5 | $1.00 | $5.00 | **5.0x** | |

**PM cross-check result:** the live page on 2026-07-12 matches the PM's 2026-06 numbers exactly ($10/$50, $5/$25, $3/$15 with $2/$10 intro through 2026-08-31, $1/$5). **No drift.**

Also on the official page (useful for cost-optimization screens): cache reads 0.1x input price; Batch API 50% off input and output; full 1M-token context billed at standard per-token rates (no long-context surcharge).

## 2. OpenAI — API

| Tier | Model | Input /MTok | Output /MTok | Ratio |
|---|---|---|---|---|
| Flagship | gpt-5.6-sol | $5.00 | $30.00 | **6.0x** |
| Mid | gpt-5.6-terra | $2.50 | $15.00 | **6.0x** |
| Small | gpt-5.6-luna | $1.00 | $6.00 | **6.0x** |
| (also current) | gpt-5.5 | $5.00 | $30.00 | 6.0x |
| (premium reasoning) | gpt-5.5-pro | $30.00 | $180.00 | 6.0x |
| (smaller/legacy-current) | gpt-5.4-mini | $0.75 | $4.50 | 6.0x |
| (smallest) | gpt-5.4-nano | $0.20 | $1.25 | **6.25x** |

Cached input is ~90% off (e.g. sol $0.50 cached vs $5.00 standard).

## 3. Google — Gemini API (paid tier)

| Tier | Model | Input /MTok | Output /MTok | Ratio |
|---|---|---|---|---|
| Flagship-adjacent (stable) | Gemini 3.5 Flash | $1.50 | $9.00 | **6.0x** |
| Flagship (preview) | Gemini 3.1 Pro, prompts ≤200k | $2.00 | $12.00 | **6.0x** |
| | Gemini 3.1 Pro, prompts >200k | $4.00 | $18.00 | **4.5x** |
| Small | Gemini 3.1 Flash-Lite | $0.25 (text) | $1.50 | **6.0x** |
| (preview) | Gemini 3 Flash | $0.50 (text) | $3.00 | 6.0x |
| (previous gen) | Gemini 2.5 Pro ≤200k | $1.25 | $10.00 | 8.0x |
| (previous gen) | Gemini 2.5 Flash | $0.30 (text) | $2.50 | 8.3x |

Gemini quirks worth knowing (not necessarily teaching): audio input priced higher than text; Pro models price *by prompt size* (long prompts cost more per token — unlike Anthropic, which explicitly charges flat rates across its 1M window).

## 4. Input:output ratio — does "output ~5–6x input" still hold?

**Yes — confirmed per model as of 2026-07-12:**
- **Anthropic: exactly 5.0x on every current model** (Fable 5, Opus 4.8, Sonnet 5 intro AND standard, Haiku 4.5).
- **OpenAI: 6.0x on every current model** except gpt-5.4-nano at 6.25x.
- **Google: 6.0x on all current-generation (Gemini 3.x) text pricing** with two outliers: Gemini 3.1 Pro's >200k-prompt tier is 4.5x, and previous-generation 2.5-series models run 8.0–8.3x.

**Verdict for the curriculum:** "output tokens typically cost ~5–6x input tokens" is accurate and can be taught, with the hedge "typically" retained (documented outliers range 4.5x–8.3x). The safest formulation: "at the major providers, output tokens currently cost five to six times more than input tokens." FAST-CHANGING: re-verify the ratio monthly along with the prices; the *direction* (output > input) has been stable across generations and is the durable teaching point.

## 5. Worked examples (arithmetic verified from the tables above)

**Example A — small chat request: 500-token prompt + 1,000-token response.**

| Model | Input cost | Output cost | Total |
|---|---|---|---|
| Claude Haiku 4.5 ($1/$5) | 500 × $1/1M = $0.0005 | 1,000 × $5/1M = $0.0050 | **$0.0055** |
| Claude Fable 5 ($10/$50) | 500 × $10/1M = $0.0050 | 1,000 × $50/1M = $0.0500 | **$0.0550** |
| gpt-5.4-nano ($0.20/$1.25) | $0.0001 | $0.00125 | **$0.00135** |
| gpt-5.6-sol ($5/$30) | $0.0025 | $0.0300 | **$0.0325** |

Teachable takeaways: (a) a routine request costs *fractions of a cent to a few cents*; (b) the flagship-vs-small gap is ~10x (Fable 5 vs Haiku 4.5: $0.0550 vs $0.0055 — exactly 10.0x); (c) in this request the output side dominates the bill even though output is only 2/3 of the tokens — because of the 5–6x ratio.

**Example B — "summarize this large document": 60,000-token document (~45k words) + 500-token summary, on Claude Sonnet 5 (intro $2/$10).**
- Input: 60,000 × $2/1M = **$0.120**
- Output: 500 × $10/1M = **$0.005**
- Total: **$0.125** — input is 96% of the cost.

Teachable takeaway: pasting big documents is where the money goes, even though output is per-token pricier — this is the arithmetic behind module-101's "the pasted report costs more than the one-line summary" quiz (101-2-6), now with verified numbers. (Same job on Haiku 4.5: $0.0625 — half the price; model choice is the other big lever.)

*(Arithmetic note: all examples computed by hand from the verified per-MTok prices; cost = tokens × price ÷ 1,000,000. If prices change at refresh, recompute both examples — do not patch one number.)*

## 6. Consumer subscription vs API pricing — the confusion to pre-empt

These are **two different products with two different pricing models, from the same providers**. Consumer subscriptions are flat monthly fees for a chat app with usage limits: Claude Pro is **$20/month** ($17/mo billed annually), Claude Max from $100/month, Claude Team $25–30/seat/month equivalent ($20 annual / $25 monthly, premium seats $100) — https://claude.com/pricing (directly fetched 2026-07-12). ChatGPT Plus is **$20/month** — https://chatgpt.com/pricing/ (official; 403 to automated fetch, corroborated via page snippets — browser-verify before ship). The **API**, by contrast, has no monthly fee: it bills per token consumed, at the tables above, and is what companies pay when they build AI into products and workflows. Teaching point: "the $20/month you may pay personally is a flat app subscription; the per-token prices in this lesson are what your company pays when AI is wired into its systems. Both exist side by side, and 'AI costs $20/month' is a category error in a business context." Anthropic's Enterprise plan even mixes the two models (seat price + usage at API rates — same claude.com/pricing page), which is worth one facilitator-note line. **FAST-CHANGING — verify subscription prices monthly along with API prices.**
