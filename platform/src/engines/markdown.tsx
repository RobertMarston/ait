import { type ReactNode } from "react";

/**
 * Tiny, safe markdown renderer for lesson bodies.
 *
 * Builds React elements directly (never `dangerouslySetInnerHTML`), so there is
 * no HTML-injection surface. Supports exactly what the curriculum authoring
 * conventions allow in a `lesson` body (content-model.md §2.1): paragraphs,
 * unordered (`- `) and ordered (`1. `) lists, and inline **bold**, *italic* and
 * `code`. Numbered citation markers like `[1]` are left as plain text (they pair
 * with the Sources footnote panel). Anything else renders as literal text.
 */

let keySeq = 0;
function nextKey(): string {
  return `md-${keySeq++}`;
}

/** Parse inline **bold**, *italic*, `code` within a single line of text. */
function renderInline(text: string): ReactNode[] {
  const nodes: ReactNode[] = [];
  // Order matters: match code first, then bold (**), then italic (*).
  const pattern = /(`[^`]+`|\*\*[^*]+\*\*|\*[^*]+\*)/g;
  let last = 0;
  let m: RegExpExecArray | null;
  while ((m = pattern.exec(text)) !== null) {
    if (m.index > last) nodes.push(text.slice(last, m.index));
    const token = m[0];
    if (token.startsWith("`")) {
      nodes.push(
        <code
          key={nextKey()}
          className="rounded-sm bg-surface-sunken px-1 py-0.5 font-mono text-sm text-ink"
        >
          {token.slice(1, -1)}
        </code>,
      );
    } else if (token.startsWith("**")) {
      nodes.push(
        <strong key={nextKey()} className="font-semibold text-ink">
          {token.slice(2, -2)}
        </strong>,
      );
    } else {
      nodes.push(
        <em key={nextKey()} className="italic">
          {token.slice(1, -1)}
        </em>,
      );
    }
    last = m.index + token.length;
  }
  if (last < text.length) nodes.push(text.slice(last));
  return nodes;
}

type Block =
  | { type: "p"; lines: string[] }
  | { type: "ul"; items: string[] }
  | { type: "ol"; items: string[] };

/** Group lines into paragraph / unordered / ordered blocks. */
function toBlocks(body: string): Block[] {
  const blocks: Block[] = [];
  let para: string[] = [];

  const flushPara = () => {
    if (para.length) {
      blocks.push({ type: "p", lines: para });
      para = [];
    }
  };

  for (const rawLine of body.split("\n")) {
    const line = rawLine.trimEnd();
    if (!line.trim()) {
      flushPara();
      continue;
    }
    const ul = /^\s*[-*]\s+(.*)$/.exec(line);
    const ol = /^\s*\d+\.\s+(.*)$/.exec(line);
    if (ul) {
      flushPara();
      const prev = blocks[blocks.length - 1];
      if (prev && prev.type === "ul") prev.items.push(ul[1]);
      else blocks.push({ type: "ul", items: [ul[1]] });
    } else if (ol) {
      flushPara();
      const prev = blocks[blocks.length - 1];
      if (prev && prev.type === "ol") prev.items.push(ol[1]);
      else blocks.push({ type: "ol", items: [ol[1]] });
    } else {
      para.push(line);
    }
  }
  flushPara();
  return blocks;
}

/** Render a markdown lesson body as themed React elements. */
export function Markdown({ body }: { body: string }) {
  const blocks = toBlocks(body);
  return (
    <div className="flex flex-col gap-4 text-base leading-normal text-ink-muted">
      {blocks.map((block) => {
        if (block.type === "p") {
          return (
            <p key={nextKey()} className="max-w-prose">
              {renderInline(block.lines.join(" "))}
            </p>
          );
        }
        const Tag = block.type === "ul" ? "ul" : "ol";
        return (
          <Tag
            key={nextKey()}
            className={
              "flex max-w-prose list-outside flex-col gap-1.5 pl-5 " +
              (block.type === "ul" ? "list-disc" : "list-decimal")
            }
          >
            {block.items.map((item) => (
              <li key={nextKey()} className="pl-1">
                {renderInline(item)}
              </li>
            ))}
          </Tag>
        );
      })}
    </div>
  );
}

export default Markdown;
