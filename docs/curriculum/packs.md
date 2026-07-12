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
| `core-301`           | core     | 301   | `core-201`               | Governance & judgment (full 301; the mini-module ships inside 201/301 as a bridge). |
| `core-401`           | core     | 401   | `core-301`               | Advanced/agentic workflows (planned).        |
| `elec-aec`           | elective | —     | `core-101`               | Industry examples for architecture/eng/construction. |
| `elec-fun`           | elective | —     | `core-101`               | Cars, bridges, trains — playful practice set. |
| `elec-genprog`       | elective | —     | `core-201`               | General programming with AI assistants.      |
| `addon-copilot`      | addon    | 101+  | `core-101`               | Microsoft Copilot deep-dive for M365 shops (see `addon-copilot-outline.md`). |

Governance note: the **governance mini-module** (`governance-mini.md`) is a slice of the
eventual `core-301`. It ships early — bundled into the 201 experience or as a short
standalone — so clients get judgment training before the full 301 exists.
