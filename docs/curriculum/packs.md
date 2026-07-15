# Scaffold — Content Packs

How Scaffold content composes into licensable units. Half-page spec.

## How packs compose

A **pack** is the unit a client company leases. Packs are declared by a manifest and
resolved into a learner's ladder at enrollment time. A pack may depend on other packs
via `prerequisites`; the platform will not serve a pack's screens until its
prerequisites are marked complete for that learner.

### Manifest schema

```json
{
  "id": "core-101",
  "title": "AI Foundations",
  "level": 101,
  "prerequisites": [],
  "modules": ["module-101"],
  "xp": 1200,
  "kind": "core"
}
```

| Field           | Meaning                                                                 |
| --------------- | ----------------------------------------------------------------------- |
| `id`            | Stable slug, unique across the catalog.                                 |
| `title`         | Display name.                                                           |
| `level`         | Ladder rung (101/201/301/401), or `null` for level-agnostic electives.  |
| `prerequisites` | List of pack `id`s that must be completed first.                        |
| `modules`       | Module files this pack serves.                                          |
| `xp`            | Total XP available in the pack (sum of its screens + bonuses).          |
| `kind`          | `core` \| `elective` \| `addon`.                                        |

Rules: a pack's `level` sets its default ladder position; `prerequisites` override
ordering when a pack needs a specific predecessor. Electives are level-agnostic and
attach to any learner who has cleared the stated prerequisite. Add-ons bundle onto a
core level and are billed as an upsell.

## Planned catalog

| id                   | kind     | level | prerequisites            | notes                                        |
| -------------------- | -------- | ----- | ------------------------ | -------------------------------------------- |
| `core-101`           | core     | 101   | —                        | AI Foundations (the MVP).                    |
| `core-201`           | core     | 201   | `core-101`               | Prompting Craft.                             |
| `core-301`           | core     | 301   | `core-101` (201 recommended) | Governance & Judgment — written to full depth (`module-301.md`, 30 screens, XP 510/735). |
| `core-401`           | core     | 401   | `core-301`               | Advanced Practice & Judgment — written to full depth (`module-401.md`, 31 screens, XP 540/765; reconciliation audit pending). |
| `elec-aec`           | elective | —     | `core-101`               | Industry examples for architecture/eng/construction. |
| `elec-fun`           | elective | —     | `core-101`               | Cars, bridges, trains — playful practice set. |
| `elec-genprog`       | elective | —     | `core-201`               | General programming with AI assistants.      |
| `addon-copilot`      | addon    | 101+  | `core-101`               | Microsoft Copilot deep-dive for M365 shops (see `addon-copilot-outline.md`). |

Governance note: the **governance mini-module** (`governance-mini.md`) was the early
slice of `core-301`, shipped ahead so clients got judgment training before the full 301
existed. **When `core-301` converts to live, the mini retires from the catalog** — all
11 of its audited screens fold into `module-301.md` with wording and sources intact
(reuse ledger in that file's coverage check). Clients mid-way through the mini at
cutover complete it; new enrollments get 301. The prerequisite for `core-301` is
`core-101` (201 recommended), so the judgment content stays reachable early in the
ladder.
