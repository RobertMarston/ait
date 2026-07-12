# Evergreen Strategy — Keeping Scaffold's Facts Current

**Author: Research & Validation. Date: 2026-07-11.**

## What rots fastest (in order)

1. **Model lineups, names, and "best at" positioning (Area 4)** — the single fastest-rotting layer. During this research window alone, GPT-5.6 became M365 Copilot's preferred model and Meta shipped Muse Spark 1.1 (both within ~5 days). Point releases now land monthly or faster, and naming is non-linear across every vendor. **Half-life: weeks.**
2. **Prices, context-window numbers, and API mechanics (Areas 2–3)** — prices change on announced schedules (e.g. Claude Sonnet 5's introductory pricing ends 2026-08-31) and per launch; API techniques get deprecated (prefill now 400-errors on current Claude models; `budget_tokens` replaced by adaptive thinking). **Half-life: one quarter.**
3. **Provider data-handling policies (Area 6)** — tier structures (consumer vs API vs enterprise) are durable, but defaults and retention windows get revised with notice. **Half-life: ~6 months.**
4. **Prompting fundamentals and LLM concepts (Areas 1, 5)** — clarity, roles, examples, structure, iteration, next-token prediction, why-hallucination: corroborated across all three providers and stable for years. **Half-life: 1+ year.** Exception: model-specific thinking controls.

## Concrete strategy

- **Version-stamp every module.** Each curriculum module carries a `facts-verified: YYYY-MM-DD` stamp plus the dossier section IDs it depends on (e.g. `depends: 4.1, 4.2`). Any module depending on a FAST-CHANGING section shows a "verified as of" line to learners.
- **Tiered refresh cadence, driven by the dossier's volatility tags:**
  - FAST-CHANGING Area 4 claims: **monthly spot-check, full quarterly refresh** (re-fetch every official model/pricing page; ~half a day of work).
  - FAST-CHANGING Areas 2/3/6 claims: **quarterly refresh.**
  - STABLE claims: **annual audit.**
- **Diary the known expiry dates** already published by providers: 2026-08-05 (Claude Opus 4.1 retirement), 2026-08-31 → 09-01 (Sonnet 5 price change). Add each new announced deprecation to the diary as it appears.
- **Architect for rot:** isolate all volatile facts (model names, numbers, prices) into a single "Current Landscape" appendix/slide set that modules reference, so a quarterly refresh touches one artifact instead of every module. Teach durable *patterns* in the module body (e.g. "output tokens cost ~5x input" as a pattern, with current numbers only in the appendix).
- **Never teach unverified claims:** items the dossier marks CONTESTED or weakly sourced (e.g. DeepSeek lineup, the specific M365 Copilot default model) stay out of the curriculum until verified; teach the verified architecture instead.
- **Refresh mechanics:** the sources.md URL list doubles as the refresh checklist — re-fetch each official URL, diff the claims, update dossier tags and the appendix, bump the version stamps.
