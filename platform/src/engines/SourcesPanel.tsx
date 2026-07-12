import { CardLabel } from "@/components/ui";
import type { Source } from "@/lib/content/schema";

/**
 * Footnote panel for a screen's resolved Sources, plus optional freshness
 * stamps (`asOf`, `factsVersion`). Rendered beneath lesson prose and quiz
 * explanations — the citation lifecycle from content-model.md §2.1. Does not
 * count against the lesson word budget; it is chrome, not content.
 */
export function SourcesPanel({
  sources,
  asOf,
  factsVersion,
}: {
  sources?: Source[];
  asOf?: string;
  factsVersion?: string;
}) {
  const hasSources = sources && sources.length > 0;
  if (!hasSources && !asOf && !factsVersion) return null;

  return (
    <div className="mt-2 flex flex-col gap-2 rounded-md border border-border bg-surface-sunken/60 p-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <CardLabel>Sources</CardLabel>
        {factsVersion && (
          <span className="font-mono text-2xs text-ink-subtle">
            Facts as of {factsVersion}
          </span>
        )}
      </div>

      {asOf && <p className="text-xs text-ink-subtle">{asOf}</p>}

      {hasSources && (
        <ol className="flex flex-col gap-1.5">
          {sources!.map((s) => (
            <li key={s.n} className="text-xs text-ink-muted">
              <span className="font-mono text-ink-subtle">[{s.n}]</span>{" "}
              <a
                href={s.url}
                target="_blank"
                rel="noreferrer"
                className="text-accent underline decoration-border-strong underline-offset-2 hover:decoration-accent"
              >
                {s.name}
              </a>
              {s.pendingVerification && (
                <span className="text-ink-subtle">
                  {" "}
                  (pending manual verification)
                </span>
              )}
            </li>
          ))}
        </ol>
      )}
    </div>
  );
}

export default SourcesPanel;
