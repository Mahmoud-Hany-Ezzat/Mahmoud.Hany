/**
 * Captures a tall screenshot of every project's live site for the project
 * cards, saved as WebP in public/images/projects/, plus their sizes in
 * src/data/previews.json.
 *
 *   npm run capture            all projects
 *   npm run capture -- nova    just one (by id)
 *
 * Uses the Edge or Chrome already installed on this machine (puppeteer-core
 * downloads no browser). Set BROWSER_PATH to point at a different one.
 */
import { existsSync } from "node:fs";
import { mkdir, readFile, writeFile } from "node:fs/promises";
import { fileURLToPath } from "node:url";
import puppeteer from "puppeteer-core";
import sharp from "sharp";
import projects from "../src/data/projects.js";

const VIEWPORT = { width: 1440, height: 900 };
const MAX_SCREENS = 5; // the tour covers the top five screens of each site
const OUT_WIDTH = 960; // about 2x the card frame on desktop
const OUT_DIR = new URL("../public/images/projects/", import.meta.url);
const MANIFEST = new URL("../src/data/previews.json", import.meta.url);

const BROWSERS = [
  process.env.BROWSER_PATH,
  "C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe",
  "C:/Program Files/Microsoft/Edge/Application/msedge.exe",
  "C:/Program Files/Google/Chrome/Application/chrome.exe",
  "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome",
  "/usr/bin/google-chrome",
  "/usr/bin/chromium",
].filter(Boolean);

// Sites with a pinned (sticky) centrepiece, like Nova's 3D viewer: a single
// full-page shot draws it only once at the top, so these are captured one
// screen at a time and stacked, the way a visitor actually sees them.
const STITCHED = new Set(["nova"]);

const wait = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

async function stitch(page, height) {
  const shots = [];
  for (let top = 0; top < height; top += VIEWPORT.height) {
    await page.evaluate((y) => window.scrollTo(0, y), top);
    await wait(1500); // let the scroll-driven 3D camera settle
    if (top > 0) {
      // Pinned bars (a header, a sticky buy bar) would repeat in every
      // screen: show them only in the first.
      await page.evaluate(() => {
        for (const el of document.querySelectorAll("body *")) {
          const style = getComputedStyle(el);
          const rect = el.getBoundingClientRect();
          if ((style.position === "fixed" || style.position === "sticky") && rect.height < 150) {
            el.style.visibility = "hidden";
          }
        }
      });
    }
    const slice = Math.min(VIEWPORT.height, height - top);
    shots.push({
      // A plain viewport shot, trimmed when the last screen is partial.
      input: await sharp(await page.screenshot())
        .extract({ left: 0, top: 0, width: VIEWPORT.width, height: slice })
        .toBuffer(),
      top,
      left: 0,
    });
  }
  return sharp({
    create: { width: VIEWPORT.width, height, channels: 3, background: "#ffffff" },
  })
    .composite(shots)
    .png()
    .toBuffer();
}

async function capture(browser, project) {
  const page = await browser.newPage();
  await page.setViewport(VIEWPORT);
  // Reduced motion makes most sites show their final, fully revealed state.
  await page.emulateMediaFeatures([{ name: "prefers-reduced-motion", value: "reduce" }]);
  await page.goto(project.url, { waitUntil: "networkidle2", timeout: 60_000 });

  // Scroll down the captured stretch so lazy images and scroll reveals load.
  const limit = VIEWPORT.height * MAX_SCREENS;
  for (let y = 0; y < limit; y += VIEWPORT.height / 2) {
    await page.evaluate((top) => window.scrollTo(0, top), y);
    await wait(250);
  }
  await page.evaluate(() => window.scrollTo(0, 0));
  await wait(1200);

  const pageHeight = await page.evaluate(() => document.documentElement.scrollHeight);
  const height = Math.min(pageHeight, limit);
  const png = STITCHED.has(project.id)
    ? await stitch(page, height)
    : await page.screenshot({
        clip: { x: 0, y: 0, width: VIEWPORT.width, height },
        captureBeyondViewport: true,
      });
  await page.close();

  // Full size for desktop and a half-size copy for phones.
  const small = OUT_WIDTH / 2;
  let size;
  for (const [width, file] of [
    [OUT_WIDTH, `${project.id}.webp`],
    [small, `${project.id}-${small}.webp`],
  ]) {
    const info = await sharp(png)
      .resize({ width })
      .webp({ quality: 70, effort: 6 })
      .toFile(fileURLToPath(new URL(file, OUT_DIR)));
    size ??= { width: info.width, height: info.height };
  }
  return {
    src: `/images/projects/${project.id}.webp`,
    srcSmall: `/images/projects/${project.id}-${small}.webp`,
    ...size,
  };
}

const only = process.argv[2];
const targets = projects.filter((p) => p.url && (!only || p.id === only));
if (!targets.length) throw new Error(`No project with a url matches "${only}".`);

const executablePath = BROWSERS.find((path) => existsSync(path));
if (!executablePath) throw new Error("No Edge or Chrome found: set BROWSER_PATH.");

await mkdir(OUT_DIR, { recursive: true });
const manifest = existsSync(MANIFEST) ? JSON.parse(await readFile(MANIFEST, "utf8")) : {};
const browser = await puppeteer.launch({ executablePath, headless: true });
try {
  for (const project of targets) {
    process.stdout.write(`${project.id}: ${project.url} … `);
    manifest[project.id] = await capture(browser, project);
    console.log(`${manifest[project.id].width}x${manifest[project.id].height}`);
  }
} finally {
  await browser.close();
}
await writeFile(MANIFEST, `${JSON.stringify(manifest, null, 2)}\n`);
