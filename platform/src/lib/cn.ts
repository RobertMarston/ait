/**
 * Tiny class-merge utility. Joins truthy class values into a single string.
 * Deliberately dependency-free (no clsx/tailwind-merge) — for this design system
 * components own their own class composition and we never need conflict-resolution
 * merging, just conditional joining.
 */
export type ClassValue =
  | string
  | number
  | null
  | false
  | undefined
  | ClassValue[];

export function cn(...values: ClassValue[]): string {
  const out: string[] = [];
  for (const v of values) {
    if (!v && v !== 0) continue;
    if (Array.isArray(v)) {
      const nested = cn(...v);
      if (nested) out.push(nested);
    } else if (typeof v === "string" || typeof v === "number") {
      out.push(String(v));
    }
  }
  return out.join(" ");
}

export default cn;
