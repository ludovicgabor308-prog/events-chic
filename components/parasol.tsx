import { cn } from "@/lib/utils";

/** The striped parasol from the garden, seen from above. */
export function Parasol({ className, tone = "mauve" }: { className?: string; tone?: "mauve" | "light" | "plum" }) {
  const rings =
    tone === "light"
      ? { "--ring-a": "rgb(255 255 255 / 0.9)", "--ring-b": "rgb(255 255 255 / 0.12)" }
      : tone === "plum"
        ? { "--ring-a": "var(--plum)", "--ring-b": "var(--blush)" }
        : {};
  return (
    <div aria-hidden="true" className={className}>
      <div className="relative size-full">
        <div className="parasol absolute inset-0" style={rings as React.CSSProperties} />
        <span className="absolute top-1/2 left-1/2 size-[7%] -translate-1/2 rounded-full bg-plum" />
      </div>
    </div>
  );
}

/** Text that runs around a circle, for rotating badges. */
export function RingText({ text, id, className }: { text: string; id: string; className?: string }) {
  return (
    <svg viewBox="0 0 200 200" aria-hidden="true" className={cn("overflow-visible", className)}>
      <defs>
        <path id={id} d="M100,100 m-78,0 a78,78 0 1,1 156,0 a78,78 0 1,1 -156,0" />
      </defs>
      <text className="fill-current" style={{ fontSize: 14, textTransform: "uppercase", fontWeight: 500 }}>
        {/* Spread the letters so the text closes the circle exactly (2πr ≈ 490). */}
        <textPath href={`#${id}`} textLength={488} lengthAdjust="spacing">
          {text}
        </textPath>
      </text>
    </svg>
  );
}
