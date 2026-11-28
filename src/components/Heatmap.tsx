// A static example month, drawn the way the iPhone app draws it
// (HeatmapCardView.swift): gold only, brighter = more spent, no numbers.
// Category colors never appear here.

const GOLD_MID = "#8B6F45";
const GOLD_STANDARD = "#C9986A";
const GOLD_BRIGHT = "#F5C98A";

const WEEKDAYS = ["S", "M", "T", "W", "T", "F", "S"];

// The month starts on a Wednesday and has 30 days. 0 = nothing logged that day.
const LEADING_BLANKS = 3;
const DAYS: number[] = [
  0.35, 0.2, 0.55, 0.7, // Wed–Sat
  0, 0.3, 0.25, 0.4, 0.45, 0, 0.95,
  0.5, 0.2, 0.4, 0.3, 0.35, 0.25, 0.6,
  0, 0.45, 0, 0, 0.3, 0.35, 0.55,
  0.4, 0.25, 0.3, 0, 0.5,
];

function mix(a: string, b: string, t: number): string {
  const pa = [1, 3, 5].map((i) => parseInt(a.slice(i, i + 2), 16));
  const pb = [1, 3, 5].map((i) => parseInt(b.slice(i, i + 2), 16));
  const out = pa.map((v, i) => Math.round(v + (pb[i] - v) * t));
  return `rgb(${out.join(", ")})`;
}

// Same ramp as the app: 0 → mid, 0.5 → standard, 1 → bright.
function goldRamp(t: number): string {
  const c = Math.min(Math.max(t, 0), 1);
  return c <= 0.5
    ? mix(GOLD_MID, GOLD_STANDARD, c / 0.5)
    : mix(GOLD_STANDARD, GOLD_BRIGHT, (c - 0.5) / 0.5);
}

// Soft top light and bottom shade, as on the app's lit cells.
const CELL_SHEEN =
  "linear-gradient(to bottom, rgba(255,255,255,0.08) 0%, rgba(255,255,255,0) 30%, rgba(0,0,0,0) 70%, rgba(0,0,0,0.06) 100%)";

type Cell = { kind: "outside" } | { kind: "day"; intensity: number };

const cells: Cell[] = [
  ...Array.from({ length: LEADING_BLANKS }, () => ({ kind: "outside" as const })),
  ...DAYS.map((intensity) => ({ kind: "day" as const, intensity })),
];
while (cells.length % 7 !== 0) cells.push({ kind: "outside" });

export function Heatmap({ className = "" }: { className?: string }) {
  return (
    <div
      role="img"
      aria-label="An example month in Coinote. Each day is a small square; brighter gold means more was spent that day."
      className={`rounded-[20px] bg-surface p-5 [--cell:2rem] sm:p-6 sm:[--cell:2.25rem] ${className}`}
    >
      <div className="grid grid-cols-[repeat(7,var(--cell))] gap-x-1" aria-hidden="true">
        {WEEKDAYS.map((d, i) => (
          <span key={i} className="text-center text-micro font-medium text-tertiary">
            {d}
          </span>
        ))}
      </div>
      <div className="mt-2 grid grid-cols-[repeat(7,var(--cell))] gap-1" aria-hidden="true">
        {cells.map((cell, i) => {
          if (cell.kind === "outside") {
            // Page color, so these read as gaps in the card rather than extra days.
            return <span key={i} className="aspect-square rounded-[7px] bg-background" />;
          }
          if (cell.intensity === 0) {
            return <span key={i} className="aspect-square rounded-[7px] bg-cell-empty" />;
          }
          return (
            <span
              key={i}
              className="aspect-square rounded-[7px]"
              style={{
                backgroundColor: goldRamp(cell.intensity),
                backgroundImage: CELL_SHEEN,
                boxShadow:
                  cell.intensity > 0.85 ? "0 0 12px rgba(201, 152, 106, 0.2)" : undefined,
              }}
            />
          );
        })}
      </div>
    </div>
  );
}
