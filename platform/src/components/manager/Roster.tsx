"use client";

import { useMemo, useState } from "react";
import { CardLabel, ProgressBar } from "@/components/ui";
import { DiamondIcon } from "@/components/ui/Icons";
import { cn } from "@/lib/cn";
import type { RosterRow } from "@/lib/progress";

type SortKey =
  | "name"
  | "track"
  | "progress"
  | "pqs"
  | "activity"
  | "contrib";
type Dir = "asc" | "desc";

interface Column {
  key: SortKey;
  label: string;
  /** Numeric columns default to descending (high-first); text to ascending. */
  numeric: boolean;
  align: "left" | "right";
}

const COLUMNS: Column[] = [
  { key: "name", label: "Name", numeric: false, align: "left" },
  { key: "track", label: "Track", numeric: false, align: "left" },
  { key: "progress", label: "Progress", numeric: true, align: "left" },
  { key: "pqs", label: "Best PQS", numeric: true, align: "right" },
  { key: "activity", label: "Last active", numeric: true, align: "left" },
  { key: "contrib", label: "Contrib.", numeric: true, align: "right" },
];

function lastActiveLabel(daysAgo: number): string {
  if (daysAgo <= 0) return "today";
  if (daysAgo === 1) return "yesterday";
  return `${daysAgo} days ago`;
}

function compare(a: RosterRow, b: RosterRow, key: SortKey): number {
  switch (key) {
    case "name":
      return a.name.localeCompare(b.name);
    case "track":
      return a.track.localeCompare(b.track);
    case "progress":
      return a.overallPct - b.overallPct;
    case "pqs":
      return (a.bestPqs ?? -1) - (b.bestPqs ?? -1);
    case "activity":
      // Fewer days-ago = more recent. Ascending here reads "most active first".
      return a.lastActiveDaysAgo - b.lastActiveDaysAgo;
    case "contrib":
      return a.totalXp - b.totalXp;
  }
}

/**
 * The cohort roster (manager-ui.md band 3). Sortable, keyboard-navigable table.
 * Default sort is **activity**, never a leaderboard — no one is ranked or shamed
 * against peers (spec requirement). The quiet "worth a check-in" flag (◈) rides
 * on inactivity only, uses `--ink-muted` (never `--danger`, never a red row), and
 * carries an icon + text label so it is never color-only.
 */
export function Roster({ rows }: { rows: RosterRow[] }) {
  const [sortKey, setSortKey] = useState<SortKey>("activity");
  const [dir, setDir] = useState<Dir>("asc");

  const sorted = useMemo(() => {
    const out = [...rows].sort((a, b) => compare(a, b, sortKey));
    if (dir === "desc") out.reverse();
    return out;
  }, [rows, sortKey, dir]);

  function toggle(col: Column) {
    if (col.key === sortKey) {
      setDir((d) => (d === "asc" ? "desc" : "asc"));
    } else {
      setSortKey(col.key);
      // Activity defaults to most-recent-first (asc); other numerics high-first.
      setDir(col.key === "activity" || !col.numeric ? "asc" : "desc");
    }
  }

  return (
    <section className="flex flex-col gap-3" aria-label="Team roster">
      <div className="flex items-center justify-between">
        <CardLabel>Roster · {rows.length} members</CardLabel>
        <span className="font-mono text-2xs text-ink-subtle">
          sorted by {COLUMNS.find((c) => c.key === sortKey)?.label.toLowerCase()}
        </span>
      </div>

      <div className="overflow-x-auto rounded-lg border border-border bg-surface shadow-elev-1">
        <table className="w-full border-collapse text-sm">
          <caption className="sr-only">
            Team roster — per-member progress, best prompt quality score, last
            active, and XP contribution. Sortable by column.
          </caption>
          <thead>
            <tr className="border-b border-border">
              {COLUMNS.map((col) => {
                const active = col.key === sortKey;
                return (
                  <th
                    key={col.key}
                    scope="col"
                    aria-sort={
                      active
                        ? dir === "asc"
                          ? "ascending"
                          : "descending"
                        : "none"
                    }
                    className={cn(
                      "px-4 py-2.5 font-mono text-2xs uppercase tracking-[0.08em] text-ink-subtle",
                      col.align === "right" ? "text-right" : "text-left",
                    )}
                  >
                    <button
                      type="button"
                      onClick={() => toggle(col)}
                      className={cn(
                        "inline-flex items-center gap-1 rounded-sm hover:text-ink",
                        col.align === "right" && "flex-row-reverse",
                        active && "text-ink",
                      )}
                    >
                      {col.label}
                      <span aria-hidden className="text-[0.7em]">
                        {active ? (dir === "asc" ? "▲" : "▼") : "↕"}
                      </span>
                    </button>
                  </th>
                );
              })}
            </tr>
          </thead>
          <tbody>
            {sorted.map((r) => (
              <tr
                key={r.id}
                className={cn(
                  "border-b border-border last:border-b-0",
                  r.isYou && "bg-surface-sunken",
                )}
              >
                {/* Name */}
                <th
                  scope="row"
                  className="px-4 py-3 text-left font-medium text-ink"
                >
                  <span className="flex items-center gap-2">
                    {r.name}
                    {r.isYou && (
                      <span className="rounded-pill border border-accent px-1.5 py-0.5 font-mono text-2xs uppercase tracking-[0.08em] text-accent">
                        You
                      </span>
                    )}
                  </span>
                </th>

                {/* Track */}
                <td className="px-4 py-3 text-ink-muted">{r.track}</td>

                {/* Progress */}
                <td className="px-4 py-3">
                  <div className="flex items-center gap-2">
                    <ProgressBar
                      className="w-24 min-w-16"
                      label={`${r.name} — overall progress`}
                      value={r.overallPct}
                      seedFill={r.isYou ? 0 : 4}
                      tone={r.overallPct >= 100 ? "success" : "accent"}
                    />
                    <span className="w-9 shrink-0 text-right font-mono text-2xs tabular-nums text-ink-muted">
                      {Math.round(r.overallPct)}%
                    </span>
                  </div>
                </td>

                {/* Best PQS */}
                <td className="px-4 py-3 text-right font-mono tabular-nums text-ink">
                  {r.bestPqs ?? "—"}
                </td>

                {/* Last active (+ gentle check-in flag) */}
                <td className="px-4 py-3 text-ink-muted">
                  <span className="flex items-center gap-1.5">
                    {lastActiveLabel(r.lastActiveDaysAgo)}
                    {r.flagged && (
                      <span
                        className="inline-flex items-center text-ink-muted"
                        title="Quiet for a while — worth a check-in"
                      >
                        <DiamondIcon size={14} aria-hidden />
                        <span className="sr-only">
                          quiet for a while — worth a check-in
                        </span>
                      </span>
                    )}
                  </span>
                </td>

                {/* Contribution XP */}
                <td className="px-4 py-3 text-right font-mono tabular-nums text-ink">
                  {r.totalXp.toLocaleString()} XP
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <p className="font-mono text-2xs text-ink-subtle">
        <span aria-hidden>◈</span> A quiet flag, not a red one — it marks someone
        worth a check-in, never a ranking.
      </p>
    </section>
  );
}

export default Roster;
