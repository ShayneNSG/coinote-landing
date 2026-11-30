"use client";

// The sample month, drawn the way the iPhone app draws it (HeatmapCardView.swift):
// gold only, brighter = more spent. Each day is a button; the selected day's entries
// show in an inline card (beside the grid on desktop, below it on phones).
// Never shows or announces a month name or year. See src/lib/sampleMonth.ts.

import { useEffect, useRef, useState, type CSSProperties, type KeyboardEvent } from "react";
import { WAITLIST_JOINED_EVENT } from "@/lib/events";
import {
  BRIGHTEST_DAY,
  CATEGORY_COLORS,
  DAYS_IN_MONTH,
  FIRST_WEEKDAY,
  JOINED_INTENSITY,
  TODAY,
  dayName,
  dayTotal,
  entriesFor,
  formatMoney,
  goldRamp,
  intensity,
  weekday,
} from "@/lib/sampleMonth";

const WEEKDAY_INITIALS = ["S", "M", "T", "W", "T", "F", "S"];
const DAYS = Array.from({ length: DAYS_IN_MONTH }, (_, i) => i + 1);
const TRAILING_BLANKS = (7 - ((FIRST_WEEKDAY + DAYS_IN_MONTH) % 7)) % 7;

// Soft top light and bottom shade, as on the app's lit cells.
const CELL_SHEEN =
  "linear-gradient(to bottom, rgba(255,255,255,0.08) 0%, rgba(255,255,255,0) 30%, rgba(0,0,0,0) 70%, rgba(0,0,0,0.06) 100%)";

// The month fills in once, day by day, like a month being logged. It starts after the
// card has mostly arrived (the page entrance puts the card at 200ms) and spans ~1s.
// Gaps shrink from ~52ms to ~13ms so it reads as a wave, not a metronome.
const FILL_START_MS = 450;
const FILL_SPAN_MS = 950;
function fillDelay(day: number): number {
  const x = (day - 1) / (DAYS_IN_MONTH - 1);
  return Math.round(FILL_START_MS + FILL_SPAN_MS * (0.4 * x + 0.6 * (1 - (1 - x) ** 2)));
}

function cellLabel(day: number, joined: boolean): string {
  if (day === TODAY) {
    return `${weekday(day)}, today, ${joined ? "you joined the waitlist" : "nothing logged"}`;
  }
  const count = entriesFor(day).length;
  if (count === 0) return `${dayName(day)}, nothing logged`;
  return `${dayName(day)}, ${formatMoney(dayTotal(day))}, ${count} ${count === 1 ? "entry" : "entries"}`;
}

const KEY_STEPS: Record<string, number> = { ArrowLeft: -1, ArrowRight: 1, ArrowUp: -7, ArrowDown: 7 };

type WithDelay = CSSProperties & { "--fill-delay"?: string };

export function Heatmap() {
  const [selected, setSelected] = useState(BRIGHTEST_DAY);
  const [interacted, setInteracted] = useState(false);
  // The day card fades in on a tap or click, and swaps instantly on arrow keys:
  // keyboard navigation repeats quickly and shouldn't wait on animation.
  const [swapAnimated, setSwapAnimated] = useState(false);
  const [joined, setJoined] = useState(false);
  const buttons = useRef<Record<number, HTMLButtonElement | null>>({});

  useEffect(() => {
    const onJoined = () => setJoined(true);
    window.addEventListener(WAITLIST_JOINED_EVENT, onJoined);
    return () => window.removeEventListener(WAITLIST_JOINED_EVENT, onJoined);
  }, []);

  const select = (day: number, via: "pointer" | "keyboard") => {
    setSelected(day);
    setInteracted(true);
    setSwapAnimated(via === "pointer");
  };

  // One tab stop for the whole grid; arrow keys move between days and select them.
  const onKeyDown = (event: KeyboardEvent<HTMLButtonElement>) => {
    let next: number;
    if (event.key in KEY_STEPS) next = selected + KEY_STEPS[event.key];
    else if (event.key === "Home") next = 1;
    else if (event.key === "End") next = DAYS_IN_MONTH;
    else return;
    event.preventDefault();
    if (next < 1 || next > DAYS_IN_MONTH) return;
    select(next, "keyboard");
    buttons.current[next]?.focus();
  };

  return (
    <div className="rounded-[20px] bg-surface p-4 text-left sm:p-6 md:grid md:grid-cols-[auto_1fr] md:gap-6 md:p-5">
      <div className="mx-auto w-max">
        <div className="mb-3 flex items-baseline justify-between text-caption text-tertiary">
          <span>Sample month</span>
          <span
            aria-hidden="true"
            className={`transition-opacity duration-150 ease-[var(--ease-out)] ${interacted ? "opacity-0" : ""}`}
          >
            <span className="hint-touch">Tap a day</span>
            <span className="hint-pointer">Click a day</span>
          </span>
        </div>

        <div className="grid grid-cols-[repeat(7,var(--pitch))]" aria-hidden="true">
          {WEEKDAY_INITIALS.map((d, i) => (
            <span key={i} className="text-center text-micro font-medium text-tertiary">
              {d}
            </span>
          ))}
        </div>

        <div
          role="group"
          aria-label="Sample month. Choose a day to see what was logged."
          className="mt-1.5 grid grid-cols-[repeat(7,var(--pitch))]"
        >
          {Array.from({ length: FIRST_WEEKDAY }, (_, i) => (
            <span key={`lead-${i}`} aria-hidden="true" className="blank-slot" />
          ))}

          {DAYS.map((day) => {
            const isToday = day === TODAY;
            const isSelected = day === selected;
            const lit = isToday ? joined : dayTotal(day) > 0;
            const t = isToday ? JOINED_INTENSITY : intensity(day);
            const goldStyle: WithDelay = {
              backgroundColor: goldRamp(t),
              backgroundImage: CELL_SHEEN,
              boxShadow: t > 0.85 ? "0 0 8px rgba(201, 152, 106, 0.2)" : undefined,
              "--fill-delay": `${fillDelay(day)}ms`,
            };
            // The default selection's ring arrives with its cell instead of before it.
            const ringIntro = isSelected && !interacted;

            return (
              <button
                key={day}
                ref={(el) => {
                  buttons.current[day] = el;
                }}
                type="button"
                tabIndex={isSelected ? 0 : -1}
                aria-pressed={isSelected}
                aria-label={cellLabel(day, joined)}
                aria-controls="sample-day"
                // detail === 0 means Enter/Space on a focused button, not a tap or click.
                onClick={(event) => select(day, event.detail === 0 ? "keyboard" : "pointer")}
                onKeyDown={onKeyDown}
                className="cell-btn group relative h-[var(--pitch)] w-[var(--pitch)] rounded-[10px] p-0.5 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-[3px] focus-visible:outline-accent"
              >
                <span className="cell-face relative block h-full w-full rounded-[7px] bg-cell-empty">
                  {lit && (
                    <span
                      aria-hidden="true"
                      data-joined={isToday ? "" : undefined}
                      className="cell-gold absolute inset-0 rounded-[7px]"
                      style={goldStyle}
                    />
                  )}
                  {isToday && (
                    <span
                      aria-hidden="true"
                      className="absolute inset-px rounded-[6px] border border-gold-standard"
                    />
                  )}
                </span>
                <span
                  aria-hidden="true"
                  data-selected={isSelected ? "" : undefined}
                  className={`cell-ring pointer-events-none absolute inset-[-1px] rounded-[10px] border-[1.5px] border-gold-bright ${
                    ringIntro ? "cell-ring-intro" : ""
                  }`}
                  style={ringIntro ? ({ "--fill-delay": `${fillDelay(day)}ms` } as WithDelay) : undefined}
                />
              </button>
            );
          })}

          {Array.from({ length: TRAILING_BLANKS }, (_, i) => (
            <span key={`trail-${i}`} aria-hidden="true" className="blank-slot" />
          ))}
        </div>
      </div>

      <DayCard day={selected} joined={joined} animate={swapAnimated} />
    </div>
  );
}

function DayCard({ day, joined, animate }: { day: number; joined: boolean; animate: boolean }) {
  const isToday = day === TODAY;
  const entries = isToday ? [] : entriesFor(day);
  const message = isToday && joined ? "You joined the waitlist." : "Nothing logged.";

  return (
    <div
      id="sample-day"
      // Reserves three rows (1px border + 16px padding + 24px date + 4px + 3 × 52px = 201px)
      // so choosing a different day never moves the page.
      className="mt-4 min-h-[201px] border-t border-divider pt-4 md:mt-0 md:min-h-0 md:border-l md:border-t-0 md:pl-6 md:pt-0.5"
    >
      {/* Keyed so a new selection (or a signup on today) swaps the content in place. */}
      <div key={`${day}-${joined}`} className={animate ? "day-swap" : undefined}>
        <div className="flex items-baseline justify-between gap-4">
          <p className="text-row font-semibold leading-6 text-primary">
            {isToday ? `${weekday(day)} · Today` : dayName(day)}
          </p>
          {entries.length > 0 && (
            <p className="text-amount font-semibold tabular-nums text-primary">
              {formatMoney(dayTotal(day))}
            </p>
          )}
        </div>

        {entries.length > 0 ? (
          <ul className="mt-1">
            {entries.map((entry, i) => (
              <li
                key={i}
                className="flex h-[3.25rem] items-center gap-3 border-b border-divider last:border-b-0"
              >
                <span
                  aria-hidden="true"
                  className="h-2 w-2 shrink-0 rounded-full"
                  style={{ backgroundColor: CATEGORY_COLORS[entry.category] }}
                />
                <span className="min-w-0 flex-1">
                  <span className="block truncate text-row font-semibold leading-tight text-primary">
                    {entry.category}
                  </span>
                  <span className="block truncate text-fine text-tertiary">{entry.note}</span>
                </span>
                <span className="text-row font-semibold tabular-nums text-primary">
                  {formatMoney(entry.cents)}
                </span>
              </li>
            ))}
          </ul>
        ) : (
          <p className="pt-3 text-body text-tertiary">{message}</p>
        )}
      </div>
    </div>
  );
}
