// The sample month shown on the home page heatmap (and, as a static copy, on the
// link preview card in scripts/og/og-card.html).
//
// Rules (see PRODUCT.md and DESIGN.md):
// - Invented, harmless entries. No real spending, no employer, store or place names.
// - Never show or announce a month name or year. Days read as "Thursday the 12th".
// - The heatmap is gold only. Category colors appear only on the dots in the day card.
//
// The layout is a 30-day month that starts on a Sunday. Day 30 is the sample "today".

export const CATEGORY_COLORS = {
  // Same values as Category.defaultCategories() in the iOS app.
  Food: "#E8847A",
  Groceries: "#C97D5A",
  Transport: "#7AA8C9",
  Shopping: "#D48AA8",
  Entertainment: "#8B7AB8",
  Bills: "#6B7A8C",
  Health: "#7BA88A",
} as const;

export type Category = keyof typeof CATEGORY_COLORS;
export type Entry = { category: Category; note: string; cents: number };

export const DAYS_IN_MONTH = 30;
export const FIRST_WEEKDAY = 0; // 0 = Sunday
export const TODAY = 30;

const e = (category: Category, note: string, cents: number): Entry => ({ category, note, cents });

export const ENTRIES: Readonly<Record<number, readonly Entry[]>> = {
  1: [e("Groceries", "Weekly groceries", 5420), e("Food", "Coffee", 475)],
  2: [e("Food", "Coffee", 475), e("Food", "Lunch", 1350)],
  4: [e("Transport", "Gas", 4130)],
  5: [e("Food", "Coffee", 475), e("Food", "Bakery", 620)],
  6: [e("Food", "Dinner out", 3860), e("Transport", "Bus fare", 275)],
  7: [e("Shopping", "A book", 1899), e("Food", "Coffee", 525)],
  8: [e("Groceries", "Weekly groceries", 6185)],
  10: [e("Food", "Lunch", 1280), e("Food", "Coffee", 475)],
  11: [e("Bills", "Phone bill", 3500)],
  12: [e("Food", "Coffee", 475), e("Groceries", "Fruit and bread", 915), e("Food", "Lunch", 1350)],
  13: [e("Entertainment", "Movie ticket", 1400), e("Food", "Popcorn", 650)],
  14: [e("Groceries", "Big grocery run", 5840), e("Transport", "Gas", 3800), e("Food", "Coffee", 475)],
  15: [e("Food", "Coffee", 475)],
  16: [e("Food", "Lunch", 1190), e("Food", "Coffee", 475)],
  18: [e("Health", "Pharmacy", 1240), e("Food", "Coffee", 475)],
  19: [e("Food", "Lunch", 1350)],
  20: [e("Food", "Takeout", 2680), e("Food", "Coffee", 475)],
  21: [e("Shopping", "Birthday gift", 3200), e("Food", "Brunch", 2140)],
  23: [e("Groceries", "Weekly groceries", 5730), e("Food", "Coffee", 475)],
  24: [e("Transport", "Gas", 4010)],
  26: [e("Food", "Coffee", 475), e("Food", "Lunch", 1225)],
  27: [e("Entertainment", "Concert ticket", 4500)],
  28: [e("Food", "Coffee", 525), e("Shopping", "A book", 1650), e("Food", "Bakery", 710)],
  29: [e("Groceries", "Weekly groceries", 4975)],
};

export const entriesFor = (day: number): readonly Entry[] => ENTRIES[day] ?? [];
export const dayTotal = (day: number) => entriesFor(day).reduce((sum, x) => sum + x.cents, 0);

const MAX_TOTAL = Math.max(...Array.from({ length: DAYS_IN_MONTH }, (_, i) => dayTotal(i + 1)));

/** The day with the most spending (selected by default). */
export const BRIGHTEST_DAY =
  Array.from({ length: DAYS_IN_MONTH }, (_, i) => i + 1).find((d) => dayTotal(d) === MAX_TOTAL) ?? 1;

/** Same rule as the app's HeatmapCardView: total / max(biggest day, $50). */
export function intensity(day: number): number {
  const scaleMax = Math.max(MAX_TOTAL / 100, 50);
  return Math.min(1, dayTotal(day) / 100 / scaleMax);
}

/** Gold used for the sample "today" once someone joins the waitlist. */
export const JOINED_INTENSITY = 0.5;

const GOLD_MID = "#8B6F45";
const GOLD_STANDARD = "#C9986A";
const GOLD_BRIGHT = "#F5C98A";

function mix(a: string, b: string, t: number): string {
  const pa = [1, 3, 5].map((i) => parseInt(a.slice(i, i + 2), 16));
  const pb = [1, 3, 5].map((i) => parseInt(b.slice(i, i + 2), 16));
  return `rgb(${pa.map((v, i) => Math.round(v + (pb[i] - v) * t)).join(", ")})`;
}

/** The app's ramp: 0 → mid, 0.5 → standard, 1 → bright. */
export function goldRamp(t: number): string {
  const c = Math.min(Math.max(t, 0), 1);
  return c <= 0.5 ? mix(GOLD_MID, GOLD_STANDARD, c / 0.5) : mix(GOLD_STANDARD, GOLD_BRIGHT, (c - 0.5) / 0.5);
}

const WEEKDAYS = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];

export const weekday = (day: number) => WEEKDAYS[(FIRST_WEEKDAY + day - 1) % 7];

function ordinal(n: number): string {
  const rem100 = n % 100;
  if (rem100 >= 11 && rem100 <= 13) return `${n}th`;
  return `${n}${({ 1: "st", 2: "nd", 3: "rd" } as Record<number, string>)[n % 10] ?? "th"}`;
}

/** "Thursday the 12th". Never a month name or year. */
export const dayName = (day: number) => `${weekday(day)} the ${ordinal(day)}`;

const money = new Intl.NumberFormat("en-US", { style: "currency", currency: "USD" });
export const formatMoney = (cents: number) => money.format(cents / 100);
