# Scaffold — Manager UI

> Deliberately minimal. Per the stakeholder: *"dashboards are dashboards."* One
> screen. The manager's job here is to confirm the cohort is engaged and to spot
> anyone quietly stuck — not to micromanage. Same tokens as the learner app
> ([`tokens.css`](./tokens.css)); same dual-theme + AA rules.

---

## The single screen: Team Progress

One page, three bands: a headline **team-build echo** (the same structure the team
is constructing, so managers share the learners' language), a **cohort KPI row**,
and a **roster table**.

```
┌──────────────────────────────────────────────────────────────────────────────┐
│  ▚ SCAFFOLD · MANAGER      Team: Bridge Div. East        This week ▾   [ ⤓ CSV ]│
├──────────────────────────────────────────────────────────────────────────────┤
│  "Kingsway Bridge"   ▟▙═══╪═══╪═══  Stage 3 of 6 · Deck                        │
│   ████████░░░░  62% to next stage      Team XP 12,480 / 14,000                  │  ← build echo
├──────────────────────────────────────────────────────────────────────────────┤
│  ┌─ ACTIVE (7d) ─┐ ┌─ MODULES DONE ─┐ ┌─ AVG PROMPT Q ─┐ ┌─ MEDIAN TIME ─┐     │
│  │   18 / 22     │ │      146       │ │   72  ▲ +6      │ │   9 min / wk   │     │  ← KPI row
│  │   82% present │ │   this week 31 │ │   vs last wk    │ │   per learner  │     │
│  └───────────────┘ └────────────────┘ └────────────────┘ └───────────────┘     │
├──────────────────────────────────────────────────────────────────────────────┤
│  ROSTER                                        sort: activity ▾                 │
│  Name            Track        Progress      Best PQS   Last active   Contrib.   │
│  ───────────────────────────────────────────────────────────────────────────   │
│  A. Okafor       Prompting    ▓▓▓▓▓▓░ 62%     81        today          1,240 XP  │
│  R. Marston      Governance   ▓▓▓░░░░ 34%     74        today            980 XP  │
│  L. Chen         Foundations  ▓▓▓▓▓▓▓ 88%     69        2 days ago       860 XP  │
│  D. Priya        Prompting    ▓▓░░░░░ 21%     58        6 days ago  ◈    340 XP  │  ← gentle "reach out" flag
│  ...                                                                            │
└──────────────────────────────────────────────────────────────────────────────┘
```

**Design notes**

- **The build echo up top** shows managers the exact structure their team is
  raising. It reframes the dashboard from surveillance to shared goal — the manager
  roots for the build, not for compliance metrics. This is the one non-generic
  move; everything else is a conventional dashboard on purpose.
- **KPIs favor engagement over completion policing.** "Present" (active days) and
  "Avg Prompt Quality ▲ trend" lead, because presence and skill growth are what the
  program is optimizing. Trends (`▲ +6`) beat raw numbers — managers act on
  direction.
- **The stuck-learner flag (`◈`) is quiet and non-punitive**, mirroring the learner
  side: it appears next to someone inactive a while as a neutral "worth a check-in"
  cue (uses `--ink-muted`, an icon + tooltip — never `--danger`, never a red row).
  It nudges support, not blame. *No individual is ever ranked/shamed against peers;
  the roster default sort is activity, not a leaderboard.*
- **Export (CSV) and a time-range selector** are the only real controls. No drill
  authoring, no per-learner management — that scope is intentionally absent for MVP.
- **Accessibility & theming:** identical contract to the learner app — AA on every
  pairing, light + dark first-class, focus rings, keyboard-navigable sortable table,
  KPI deltas carry an icon + text (never color-only). Progress bars expose
  `role="progressbar"` with values.

That's the whole surface. A dashboard is a dashboard.
