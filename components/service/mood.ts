import type { Mood } from "@/lib/services";

/** Background, text and accent colours for each page mood. */
export const moods: Record<Mood, { bg: string; fg: string; accent: string; soft: string; dark: boolean }> = {
  blush: { bg: "bg-blush", fg: "text-plum", accent: "text-mauve", soft: "bg-blush/50", dark: false },
  aqua: { bg: "bg-aqua-soft", fg: "text-plum", accent: "text-mauve", soft: "bg-aqua-soft/50", dark: false },
  sage: { bg: "bg-sage-soft", fg: "text-plum", accent: "text-mauve", soft: "bg-sage-soft/60", dark: false },
  lilac: { bg: "bg-lilac-soft", fg: "text-plum", accent: "text-mauve", soft: "bg-lilac-soft/60", dark: false },
  champagne: { bg: "bg-champagne-soft", fg: "text-plum", accent: "text-mauve", soft: "bg-champagne-soft/60", dark: false },
  plum: { bg: "bg-plum", fg: "text-paper", accent: "text-rose", soft: "bg-blush/50", dark: true },
};
