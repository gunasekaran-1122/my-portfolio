import puppeteer from "puppeteer-core";
import { mkdirSync } from "node:fs";

const CHROME = "C:/Program Files/Google/Chrome/Application/chrome.exe";
const OUT = "C:/Users/Admin/AppData/Local/Temp/opencode/shots";
const URL = process.env.URL || "http://127.0.0.1:5173";
const width = Number(process.env.W || 1440);
const height = Number(process.env.H || 900);

mkdirSync(OUT, { recursive: true });

const browser = await puppeteer.launch({
  executablePath: CHROME,
  headless: "new",
  args: ["--force-device-scale-factor=1", "--hide-scrollbars", "--font-render-hinting=none"],
});

const page = await browser.newPage();
await page.setViewport({ width, height, deviceScaleFactor: 1 });
await page.goto(URL, { waitUntil: "networkidle2", timeout: 60000 });
await page.evaluate(() => document.fonts.ready);
await new Promise((r) => setTimeout(r, 1200));

const targets = [
  ["01-home", "#home"],
  ["02-about", "#about"],
  ["03-experience", "#experience"],
  ["04-skills", "#skills"],
  ["05-cta", "#cta"],
  ["06-projects", "#projects"],
  ["07-github", "#github"],
  ["08-contact", "#contact"],
  ["09-footer", "footer"],
];

for (const [name, sel] of targets) {
  await page.evaluate((s) => {
    const el = document.querySelector(s);
    if (!el) return;
    window.scrollTo({ top: el.getBoundingClientRect().top + window.scrollY - 92, behavior: "instant" });
  }, sel);
  await new Promise((r) => setTimeout(r, 1000));
  await page.screenshot({ path: `${OUT}/${name}.png` });
}

// extra: bottom of page
await page.evaluate(() => window.scrollTo({ top: document.body.scrollHeight, behavior: "instant" }));
await new Promise((r) => setTimeout(r, 900));
await page.screenshot({ path: `${OUT}/10-bottom.png` });

const dims = await page.evaluate(() => ({
  scrollHeight: document.documentElement.scrollHeight,
  sections: [...document.querySelectorAll("section, footer")].map((s) => ({
    id: s.id || s.tagName,
    top: Math.round(s.getBoundingClientRect().top + window.scrollY),
    height: Math.round(s.getBoundingClientRect().height),
  })),
}));
console.log(JSON.stringify(dims, null, 2));

await browser.close();
