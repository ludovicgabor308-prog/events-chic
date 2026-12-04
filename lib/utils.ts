/** Joins CSS classes, skipping empty ones. */
export function cn(...parts: Array<string | false | null | undefined>) {
  return parts.filter(Boolean).join(" ");
}

/** Two-digit index: 1 becomes "01". */
export function pad(n: number) {
  return String(n).padStart(2, "0");
}
