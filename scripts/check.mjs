import puppeteer from "puppeteer-core";
import { mkdirSync } from "node:fs";

const CHROME = "C:/Program Files/Google/Chrome/Application/chrome.exe";
const OUT = "C:/Users/Admin/AppData/Local/Temp/opencode/shots";
const URL = process.env.URL || "http://127.0.0.1:5173";
mkdirSync(OUT, { recursive: true });

const browser = await puppeteer.launch({
  executablePath: CHROME,
  headless: "new",
  args: ["--force-device-scale-factor=1", "--hide-scrollbars"],
});

const report = {};

/* ---------------- mobile menu ---------------- */
{
  const page = await browser.newPage();
  const errors = [];
  page.on("console", (m) => m.type() === "error" && errors.push(m.text()));
  page.on("pageerror", (e) => errors.push(String(e)));
  await page.setViewport({ width: 390, height: 844, deviceScaleFactor: 1 });
  await page.goto(URL, { waitUntil: "networkidle2" });
  await page.evaluate(() => document.fonts.ready);
  await new Promise((r) => setTimeout(r, 800));

  await page.click('button[aria-label="Open menu"]');
  await new Promise((r) => setTimeout(r, 600));
  await page.screenshot({ path: `${OUT}/menu-open.png` });

  report.mobile = await page.evaluate(() => ({
    scrollWidth: document.documentElement.scrollWidth,
    innerWidth: window.innerWidth,
    overflow: document.documentElement.scrollWidth > window.innerWidth,
    menuVisible: Boolean(document.querySelector('a[href="#contact"]')),
    bodyLocked: document.body.style.overflow,
  }));
  report.mobile.errors = errors;
  await page.close();
}

/* ---------------- desktop ---------------- */
{
  const page = await browser.newPage();
  const errors = [];
  page.on("console", (m) => m.type() === "error" && errors.push(m.text()));
  page.on("pageerror", (e) => errors.push(String(e)));
  await page.setViewport({ width: 1440, height: 900, deviceScaleFactor: 1 });
  await page.goto(URL, { waitUntil: "networkidle2" });
  await page.evaluate(() => document.fonts.ready);
  await new Promise((r) => setTimeout(r, 1000));

  // scroll through the page so every reveal fires and lazy images load
  await page.evaluate(async () => {
    for (let y = 0; y < document.body.scrollHeight; y += 400) {
      window.scrollTo(0, y);
      await new Promise((r) => setTimeout(r, 80));
    }
  });
  // pause on the projects section so lazy covers finish loading
  await page.evaluate(() => {
    const el = document.querySelector("#projects");
    if (el) window.scrollTo(0, el.getBoundingClientRect().top + window.scrollY - 92);
  });
  await new Promise((r) => setTimeout(r, 1500));
  await page.evaluate(() => window.scrollTo(0, 0));
  await new Promise((r) => setTimeout(r, 300));

  report.desktop = await page.evaluate(() => {
    const hidden = [...document.querySelectorAll("section, footer")].filter(
      (s) => s.getBoundingClientRect().height === 0
    ).length;
    const anchors = [...document.querySelectorAll('a[href^="#"]')].map((a) => a.getAttribute("href"));
    const brokenAnchors = anchors.filter((h) => h !== "#" && !document.querySelector(h));
    const chips = document.querySelectorAll(".chip").length;
    const images = [...document.images].map((i) => ({
      src: i.currentSrc.split("/").pop(),
      ok: i.complete && i.naturalWidth > 0,
    }));
    return {
      scrollWidth: document.documentElement.scrollWidth,
      innerWidth: window.innerWidth,
      overflow: document.documentElement.scrollWidth > window.innerWidth,
      zeroHeightSections: hidden,
      brokenAnchors,
      chips,
      images,
      title: document.title,
      navLinks: [...document.querySelectorAll("header nav a")].length,
    };
  });
  report.desktop.errors = errors;
  await page.close();
}

console.log(JSON.stringify(report, null, 2));
await browser.close();
