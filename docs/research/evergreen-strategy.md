# Evergreen Strategy — Keeping Scaffold's Facts Current

**Author: Research & Validation. Date: 2026-07-11.**

## What rots fastest (in order)

1. **Per-token model prices (pricing.md) — named explicitly: the fastest-rotting artifact in the product.** The curriculum now carries pricing screens that depend on exact per-MTok figures, which change per model launch and on announced schedules. **Cadence: monthly re-fetch of the three official pricing URLs listed in pricing.md**; recompute both worked examples on every change (never patch a single number); keep exact prices out of learner-facing body text — teach ratios/magnitudes there and confine numbers to one version-stamped appendix screen. **Half-life: weeks.**
2. **Model lineups, names, and "best at" positioning (Area 4)** — during this research window alone, GPT-5.6 became M365 Copilot's preferred model and Meta shipped Muse Spark 1.1 (both within ~5 days). Point releases land monthly or faster, and naming is non-linear across every vendor. **Half-life: weeks.**
3. **Context-window numbers and API mechanics (Areas 2–3)** — API techniques get deprecated (prefill now 400-errors on current Claude models; `budget_tokens` replaced by adaptive thinking). **Half-life: one quarter.**
4. **Provider data-handling policies (Area 6)** — tier structures (consumer vs API vs enterprise) are durable, but defaults and retention windows get revised with notice. **Half-life: ~6 months.**
5. **Prompting fundamentals and LLM concepts (Areas 1, 5)** — clarity, roles, examples, structure, iteration, next-token prediction, why-hallucination: corroborated across all three providers and stable for years. **Half-life: 1+ year.** Exception: model-specific thinking controls.

## Concrete strategy

- **Version-stamp every module.** Each curriculum module carries a `facts-verified: YYYY-MM-DD` stamp plus the dossier section IDs it depends on (e.g. `depends: 4.1, 4.2`). Any module depending on a FAST-CHANGING section shows a "verified as of" line to learners.
- **Tiered refresh cadence, driven by the dossier's volatility tags:**
  - FAST-CHANGING Area 4 claims: **monthly spot-check, full quarterly refresh** (re-fetch every official model/pricing page; ~half a day of work).
  - FAST-CHANGING Areas 2/3/6 claims: **quarterly refresh.**
  - STABLE claims: **annual audit.**
- **Diary the known expiry dates** already published by providers: 2026-08-05 (Claude Opus 4.1 retirement), 2026-08-31 → 09-01 (Sonnet 5 price change). Add each new announced deprecation to the diary as it appears.
- **Copilot add-on pack (copilot.md) — named explicitly: the fastest-rotting PACK in the catalog. Monthly re-check minimum.** Everything in it moved within the last year: naming (Bing Chat Enterprise → Copilot Chat/EDP; Copilot Pro → discontinued, replaced by Microsoft 365 Premium), prices (new $21/$18-promo Business segment beside the $30 enterprise seat), the multi-vendor model roster, and consumer-training defaults. Diary dates: 2026-08-01 (Copilot Pro non-renewal), 2026-09-30 (Business add-on promo ends). The refresh checklist is embedded in copilot.md §6.
- **Named fast-fact screens on the refresh list** (factsVersion-stamped in module-101): pricing snapshot + worked example (101-2-3/101-2-4 — monthly with pricing.md); **prompt-caching discount rate** (101-3-4 — the ~90% cache-read figure lives on the same Anthropic/OpenAI pricing pages, so the monthly pricing re-fetch covers it: check the multipliers, not just the prices); **long-context premium thresholds** (101-3-3 — Google's >200k tiering, same pricing pages); **Copilot model roster** (101-4-5 — re-check the Microsoft subprocessor page and GitHub supported-models page in the monthly Area 4 spot-check); vendor-positioning screens 101-4-2/4-3/4-4 (quarterly).
- **Architect for rot:** isolate all volatile facts (model names, numbers, prices) into a single "Current Landscape" appendix/slide set that modules reference, so a quarterly refresh touches one artifact instead of every module. Teach durable *patterns* in the module body (e.g. "output tokens cost ~5x input" as a pattern, with current numbers only in the appendix).
- **Never teach unverified claims:** items the dossier marks CONTESTED or weakly sourced (e.g. DeepSeek lineup, the specific M365 Copilot default model) stay out of the curriculum until verified; teach the verified architecture instead.
- **Refresh mechanics:** the sources.md URL list doubles as the refresh checklist — re-fetch each official URL, diff the claims, update dossier tags and the appendix, bump the version stamps.
