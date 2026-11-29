// Renders scripts/og/og-card.html to the 1200 x 630 link preview images.
// Usage: node scripts/og/render.mjs
// Needs Google Chrome. Set CHROME to its binary if it isn't in the default place.
// The page loads Instrument Serif and Inter from Google Fonts, so it needs a network connection.
import { execFileSync } from "node:child_process";
import { copyFileSync, mkdtempSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { dirname, join } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const root = join(here, "..", "..");
const chrome =
  process.env.CHROME ?? "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome";
const out = join(root, "src", "app", "opengraph-image.png");
const profile = mkdtempSync(join(tmpdir(), "og-chrome-"));

try {
  execFileSync(chrome, [
    "--headless=new",
    "--disable-gpu",
    "--hide-scrollbars",
    "--no-first-run",
    `--user-data-dir=${profile}`,
    "--force-device-scale-factor=1",
    "--window-size=1200,630",
    "--virtual-time-budget=8000",
    `--screenshot=${out}`,
    pathToFileURL(join(here, "og-card.html")).href,
  ]);
  copyFileSync(out, join(root, "src", "app", "twitter-image.png"));
  console.log("Wrote src/app/opengraph-image.png and src/app/twitter-image.png");
} finally {
  rmSync(profile, { recursive: true, force: true });
}
