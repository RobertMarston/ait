"use client";

import { useMemo, useState, type ReactNode } from "react";
import Link from "next/link";
import {
  BUILD_STAGES,
  Card,
  CardLabel,
  ProgressBar,
  TeamBuildPanel,
  useToast,
} from "@/components/ui";
import { useProgress } from "@/lib/progress/ProgressProvider";
import {
  TEAM_TODAY_BASELINE,
  buildRoster,
  cohortKpis,
  packCompletion,
  type PathPackInfo,
  type RosterRow,
} from "@/lib/progress";
import { ManagerHeader, type TimeRange } from "./ManagerHeader";
import { Roster } from "./Roster";

/** Cohort name (spec header). The *structure* they build keeps its learner name. */
const TEAM_NAME = "Bridge Div. East";
const STRUCTURE_NAME = "Kingsway Bridge";

function lastActiveLabel(daysAgo: number): string {
  if (daysAgo <= 0) return "today";
  if (daysAgo === 1) return "yesterday";
  return `${daysAgo} days ago`;
}

function csvCell(value: string | number): string {
  const s = String(value);
  return /[",\r\n]/.test(s) ? `"${s.replace(/"/g, '""')}"` : s;
}

function buildCsv(rows: RosterRow[]): string {
  const header = [
    "Name",
    "Track",
    "Overall %",
    "Best PQS",
    "Last active",
    "Present days",
    "Screens done",
    "Contribution XP",
  ];
  const body = rows.map((r) => [
    r.isYou ? `${r.name} (you)` : r.name,
    r.track,
    Math.round(r.overallPct),
    r.bestPqs ?? "",
    lastActiveLabel(r.lastActiveDaysAgo),
    r.presentDays,
    r.screensComplete,
    r.totalXp,
  ]);
  return [header, ...body]
    .map((row) => row.map(csvCell).join(","))
    .join("\r\n");
}

/** One KPI tile. Deltas pair an arrow glyph + text so they never rely on color. */
function Kpi({
  label,
  value,
  detail,
}: {
  label: string;
  value: ReactNode;
  detail: ReactNode;
}) {
  return (
    <Card className="flex flex-col gap-1">
      <CardLabel>{label}</CardLabel>
      <span className="text-2xl font-bold tabular-nums text-ink">{value}</span>
      <span className="text-xs text-ink-muted">{detail}</span>
    </Card>
  );
}

/**
 * The single manager screen (manager-ui.md): a team-build echo, a cohort KPI row,
 * a per-pack completion band, and the roster. Everything is derived from the same
 * read-model the learner app uses (live "You" numbers) plus the seeded cohort, so
 * the roster and the build echo always tell one story. Deliberately lightweight:
 * a dashboard is a dashboard — the product is the training.
 */
export function TeamProgress({
  packs,
  youName,
}: {
  packs: PathPackInfo[];
  youName: string;
}) {
  const { state, team } = useProgress();
  const { toast } = useToast();
  const [timeRange, setTimeRange] = useState<TimeRange>("week");

  const rows = useMemo(
    () => buildRoster(state, packs, youName),
    [state, packs, youName],
  );
  const kpis = useMemo(() => cohortKpis(rows), [rows]);
  const packsComp = useMemo(() => packCompletion(rows, packs), [rows, packs]);

  const teamToday = TEAM_TODAY_BASELINE + state.today.xp;

  function exportCsv() {
    try {
      const csv = buildCsv(rows);
      const blob = new Blob([csv], { type: "text/csv;charset=utf-8" });
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = `scaffold-team-${timeRange}.csv`;
      document.body.appendChild(a);
      a.click();
      a.remove();
      URL.revokeObjectURL(url);
      toast({
        tone: "success",
        title: "Roster exported",
        description: `${rows.length} members written to CSV.`,
      });
    } catch {
      toast({
        tone: "info",
        title: "Export unavailable",
        description: "CSV download isn't supported in this browser.",
      });
    }
  }

  return (
    <>
      <ManagerHeader
        teamName={TEAM_NAME}
        timeRange={timeRange}
        onTimeRangeChange={setTimeRange}
        onExportCsv={exportCsv}
      />

      <main className="mx-auto flex w-full max-w-7xl flex-1 flex-col gap-8 px-4 py-6">
        <div className="flex flex-col gap-2">
          <Link
            href="/"
            className="w-fit rounded-sm font-mono text-2xs uppercase tracking-[0.08em] text-ink-subtle hover:text-ink"
          >
            ← Back to training
          </Link>
          <h1 className="text-xl font-bold text-ink">Team progress</h1>
          <p className="max-w-prose text-sm text-ink-muted">
            A snapshot of {TEAM_NAME}. Confirm the cohort is engaged and spot
            anyone quietly stuck — the job here isn&rsquo;t to micromanage.
          </p>
        </div>

        {/* Band 1 — the team-build echo. The same structure the team is raising,
            so the manager shares the learners' language and roots for the build,
            not for compliance metrics. This is the one non-generic move. */}
        <section
          className="grid grid-cols-1 gap-6 xl:grid-cols-[340px_1fr]"
          aria-label="Team build echo"
        >
          <TeamBuildPanel
            name={STRUCTURE_NAME}
            stage={team.stage}
            progressToNext={team.progressToNext}
            teamXp={{ value: team.value, max: team.max }}
            todayGain={teamToday.toLocaleString()}
            onStageUp={(s) =>
              toast({
                tone: "celebrate",
                title: "Stage up!",
                description: `The team reached stage ${s} — ${BUILD_STAGES[s]}.`,
                duration: 6000,
              })
            }
          />
          <Card className="flex flex-col justify-center gap-3">
            <CardLabel>What the team is building</CardLabel>
            <p className="text-md text-ink">
              Your cohort is raising &ldquo;{STRUCTURE_NAME}&rdquo; — currently{" "}
              <span className="font-semibold">
                stage {team.stage} of 6, {BUILD_STAGES[team.stage]}
              </span>
              . Every activity a learner completes adds to it.
            </p>
            <p className="max-w-prose text-sm text-ink-muted">
              The structure is the shared goal. When presence and prompt quality
              climb, the build rises with them — that&rsquo;s the number worth
              watching.
            </p>
          </Card>
        </section>

        {/* Band 2 — cohort KPI row. Engagement + learning over completion-
            policing: presence and skill growth lead; the improvement delta
            (first drill try → best) measures learning, not activity. */}
        <section
          className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4"
          aria-label="Cohort metrics"
        >
          <Kpi
            label="Active · 7 days"
            value={`${kpis.activeCount} / ${kpis.memberCount}`}
            detail={`${kpis.presentPct}% present`}
          />
          <Kpi
            label="Screens done"
            value={kpis.screensDone.toLocaleString()}
            detail={`this week ${kpis.screensThisWeek}`}
          />
          <Kpi
            label="Improvement"
            value={
              kpis.improvementDelta != null ? (
                <span className="text-success">
                  <span aria-hidden>▲</span> +{kpis.improvementDelta}
                </span>
              ) : (
                "—"
              )
            }
            detail={
              kpis.improvementDelta != null
                ? `avg PQS gain, first try → best · team avg ${kpis.avgPqs}`
                : "no scored drills yet"
            }
          />
          <Kpi
            label="Governance readiness"
            value={`${kpis.govCompleteCount} / ${kpis.memberCount}`}
            detail={
              kpis.govAccuracyPct != null
                ? `pack complete · ${kpis.govAccuracyPct}% go/no-go first-try`
                : "pack complete · go/no-go not yet attempted"
            }
          />
        </section>

        {/* Band 2b — per-pack completion across the team. */}
        <section aria-label="Per-pack completion">
          <Card className="flex flex-col gap-4">
            <CardLabel>Per-pack completion · team</CardLabel>
            <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
              {packsComp.map((p) => (
                <ProgressBar
                  key={p.id}
                  label={`${p.title} — team completion`}
                  value={p.pct}
                  seedFill={4}
                  tone={p.pct >= 100 ? "success" : "accent"}
                  valueLabel={`${p.title} · ${Math.round(p.pct)}%`}
                />
              ))}
            </div>
          </Card>
        </section>

        {/* Band 3 — the roster. */}
        <Roster rows={rows} />
      </main>
    </>
  );
}

export default TeamProgress;
