import { cn } from "@/lib/utils";

/** Wordmark: "Chic" in script, "Event" in spaced capitals. */
export function Logo({ light, className }: { light?: boolean; className?: string }) {
  return (
    <span className={cn("flex items-end gap-2 leading-none transition-colors duration-500", light ? "text-paper" : "text-plum", className)}>
      <span className="t-script text-[2.6rem] -mb-1.5">Chic</span>
      <span className="t-label mb-1 text-[0.66rem] tracking-[0.42em] opacity-80">Event</span>
    </span>
  );
}
