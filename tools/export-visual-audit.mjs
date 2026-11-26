import { execFileSync, spawn } from "node:child_process";
import fs from "node:fs";
import net from "node:net";
import os from "node:os";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { chromium } from "playwright-core";
import { PDFDocument, StandardFonts, rgb } from "pdf-lib";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const repoPdf = path.join(root, "docs", "solve-it-visual-audit.pdf");
const storePdf = process.env.AUDIT_PDF || "/cursor/stores/self/docs/solve-it-visual-audit-full.pdf";
const storeHtml = process.env.AUDIT_HTML || "/cursor/stores/self/docs/solve-it-rendered-bundle.html";
const chromePath = process.env.CHROME_PATH || "/usr/local/bin/google-chrome";
const JPEG_QUALITY = Number(process.env.AUDIT_JPEG_QUALITY || "45");
const DEVICE_SCALE = Number(process.env.AUDIT_DPR || "1");
const EMBED_MAX_WIDTH = Number(process.env.AUDIT_EMBED_WIDTH || "900");

const failures = [];
let pageCount = 0;
let pdf;
let font;

function log(message) {
  console.log(message);
}

function canListen(port) {
  return new Promise((resolve) => {
    const server = net.createServer();
    server.once("error", () => resolve(false));
    server.once("listening", () => server.close(() => resolve(true)));
    server.listen(port, "127.0.0.1");
  });
}

async function choosePort() {
  if (process.env.AUDIT_PORT) return Number(process.env.AUDIT_PORT);
  for (let port = 43123; port < 43140; port += 1) {
    if (await canListen(port)) return port;
  }
  throw new Error("no free port between 43123 and 43139");
}

async function waitForSite(base, child) {
  const deadline = Date.now() + 120000;
  while (Date.now() < deadline) {
    if (child.exitCode != null) throw new Error(`dev server exited with ${child.exitCode}`);
    try {
      const response = await fetch(base);
      if (response.ok) return;
    } catch {
      // still booting
    }
    await new Promise((resolve) => setTimeout(resolve, 400));
  }
  throw new Error(`site did not answer at ${base}`);
}

function startSite(port) {
  const child = spawn("npx", ["next", "dev", "--hostname", "127.0.0.1", "--port", String(port)], {
    cwd: root,
    stdio: ["ignore", "pipe", "pipe"],
    detached: true,
  });
  child.stdout.on("data", (chunk) => process.stdout.write(chunk));
  child.stderr.on("data", (chunk) => process.stderr.write(chunk));
  return child;
}

async function revealConstructions(scope) {
  const buttons = scope.locator("button");
  const count = await buttons.count();
  for (let index = 0; index < count; index += 1) {
    const button = buttons.nth(index);
    const text = await button.innerText().catch(() => "");
    if (!/在圖上動手|定位添線/.test(text)) continue;
    if (!(await button.isVisible().catch(() => false))) continue;
    const active = await button.evaluate((node) => getComputedStyle(node).backgroundColor === "rgb(220, 38, 38)");
    if (!active) await button.click();
  }
}

async function requireRed(scope, label) {
  const marked = await scope.locator("svg").evaluateAll((nodes) =>
    nodes.some((node) => /#dc2626|rgb\(220,\s*38,\s*38\)/i.test(node.innerHTML)),
  );
  if (!marked) throw new Error(`${label} did not show a red construction`);
}

async function prepare(page) {
  await page.addInitScript(() => {
    localStorage.setItem("solve-it.study-mode", "guide");
    localStorage.setItem("solve-it.locale", "zh-HK");
    const style = document.createElement("style");
    style.textContent = "nextjs-portal{display:none!important}";
    document.documentElement.appendChild(style);
  });
}

async function openPage(page, base, pathname) {
  await page.goto(`${base}${pathname}`, { waitUntil: "domcontentloaded", timeout: 60000 });
  await page.waitForTimeout(500);
}

function slimCss(css) {
  return css
    .replace(/@font-face\s*\{[^}]*\}/g, "")
    .replace(/url\(\s*(?:"|')?data:font\/woff2;base64,[^)"']+(?:"|')?\s*\)/g, "none")
    .trim();
}

function packJpeg(bytes) {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), "audit-shot-"));
  const src = path.join(dir, "shot.bin");
  const out = path.join(dir, "shot.jpg");
  fs.writeFileSync(src, bytes);
  execFileSync("python3", [
    "-c",
    `from PIL import Image
import sys
image = Image.open(sys.argv[1]).convert("RGB")
limit = int(sys.argv[3])
if image.width > limit:
    height = max(1, round(image.height * limit / image.width))
    image = image.resize((limit, height), Image.Resampling.LANCZOS)
image.save(sys.argv[2], "JPEG", quality=int(sys.argv[4]), optimize=True)
`,
    src,
    out,
    String(EMBED_MAX_WIDTH),
    String(JPEG_QUALITY),
  ]);
  const packed = fs.readFileSync(out);
  fs.rmSync(dir, { recursive: true, force: true });
  if (packed[0] !== 0xff || packed[1] !== 0xd8) {
    throw new Error(`packed jpeg missing SOI (${packed.length} bytes)`);
  }
  return packed;
}

async function addShot(label, bytes) {
  const packed = packJpeg(bytes);
  const image = await pdf.embedJpg(Uint8Array.from(packed));
  const width = image.width;
  const height = image.height;
  const caption = 32;
  const sheet = pdf.addPage([width, height + caption]);
  sheet.drawRectangle({ x: 0, y: height, width, height: caption, color: rgb(0.07, 0.09, 0.15) });
  sheet.drawText(label, { x: 16, y: height + 11, size: 12, font, color: rgb(1, 1, 1) });
  sheet.drawImage(image, { x: 0, y: 0, width, height });
  pageCount += 1;
  log(`page ${pageCount}: ${label}`);
}

async function captureRange(page, label, startY, endY, maxSlices = 4) {
  const viewport = page.viewportSize();
  const stickyHeaderHeight = 72;
  const step = Math.max(1, viewport.height - stickyHeaderHeight);
  const height = Math.max(1, endY - startY);
  let index = 0;
  const total = Math.min(maxSlices, Math.ceil(height / step));
  for (let offset = 0; offset < height && index < maxSlices; offset += step) {
    const top = startY + offset;
    await page.evaluate((value) => {
      const max = Math.max(0, document.documentElement.scrollHeight - window.innerHeight);
      window.scrollTo(0, Math.min(value, max));
    }, top);
    await page.evaluate((sliceIndex) => {
      const header = document.querySelector("header");
      if (header) header.style.position = sliceIndex > 0 ? "static" : "";
    }, index);
    await page.waitForTimeout(160);
    const visible = Math.min(viewport.height, startY + height - top);
    const clip = { x: 0, y: 0, width: viewport.width, height: Math.max(1, visible) };
    let shotError;
    for (let attempt = 0; attempt < 2; attempt += 1) {
      const bytes = await page.screenshot({
        type: "png",
        animations: "disabled",
        clip,
      });
      try {
        index += 1;
        await addShot(total > 1 ? `${label} (${index}/${total})` : label, bytes);
        shotError = null;
        break;
      } catch (error) {
        index -= 1;
        shotError = error;
        await page.waitForTimeout(200);
      }
    }
    if (shotError) throw shotError;
  }
  await page.evaluate(() => {
    const header = document.querySelector("header");
    if (header) header.style.position = "";
  });
}

async function captureSlider(page, label) {
  const slider = page.locator("input[type=range]").first();
  await slider.waitFor();
  await slider.evaluate((node) => {
    let current = node.parentElement;
    while (current && !current.querySelector("svg")) current = current.parentElement;
    if (!current) throw new Error("slider frame missing");
    current.setAttribute("data-audit", "slider");
  });
  await captureElement(page, label, "[data-audit=slider]", 2);
}

async function captureElement(page, label, selector, maxSlices = 4) {
  const locator = page.locator(selector);
  await locator.scrollIntoViewIfNeeded();
  await page.waitForTimeout(200);
  const box = await locator.evaluate((node) => {
    const rect = node.getBoundingClientRect();
    return { top: rect.top + window.scrollY, height: Math.max(rect.height, node.scrollHeight) };
  });
  await captureRange(page, label, Math.max(0, box.top - 8), box.top + box.height + 16, maxSlices);
}

async function writeRenderedBundle(browser, base) {
  const routes = [
    ["/", "page-home"],
    ["/topics/cp-04", "page-cp-04"],
    ["/topics/cp-08", "page-cp-08"],
    ["/topics/cp-09", "page-cp-09"],
    ["/topics/cp-14", "page-cp-14"],
    ["/methods", "page-methods"],
  ];
  const context = await browser.newContext({ viewport: { width: 1280, height: 900 }, locale: "zh-HK" });
  const page = await context.newPage();
  await prepare(page);
  const sections = [];
  for (const [pathname, id] of routes) {
    await openPage(page, base, pathname);
    const buttons = page.locator("button");
    const count = await buttons.count();
    for (let index = 0; index < count; index += 1) {
      const text = await buttons.nth(index).innerText().catch(() => "");
      if (!/在圖上動手|定位添線|提示/.test(text)) continue;
      if (await buttons.nth(index).isVisible().catch(() => false)) await buttons.nth(index).click().catch(() => {});
    }
    if (id === "page-cp-14") {
      const card = page.locator("#practice-cp-14-a");
      if (await card.count()) await card.locator("button", { hasText: /^1M$/ }).first().click().catch(() => {});
    }
    const html = await page.evaluate((sectionId) => {
      const clone = document.body.cloneNode(true);
      clone.querySelectorAll("script, link, noscript").forEach((node) => node.remove());
      return `<section id="${sectionId}">${clone.innerHTML}</section>`;
    }, id);
    sections.push(html);
    log(`${id} ${html.length}`);
  }
  const css = await page.evaluate(() =>
    [...document.styleSheets]
      .map((sheet) => {
        try {
          return [...sheet.cssRules].map((rule) => rule.cssText).join("\n");
        } catch {
          return "";
        }
      })
      .join("\n"),
  );
  await context.close();
  const style = slimCss(css).replace(/url\((?:"|')?http:\/\/127\.0\.0\.1:[^)"']*#ink-wobble(?:"|')?\)/g, "url(#ink-wobble)");
  if (/data:font\/woff2;base64,/.test(style)) throw new Error("rendered bundle still contains an embedded woff2");
  const documentHtml = `<!doctype html><html lang="zh-HK"><head><meta charset="utf-8"><title>解題坊 rendered bundle</title></head><body>${sections.join("\n")}</body><style>${style}</style></html>`;
  fs.mkdirSync(path.dirname(storeHtml), { recursive: true });
  fs.writeFileSync(storeHtml, documentHtml);
  log(`html chars ${documentHtml.length}`);
  log(`wrote ${storeHtml}`);
}

async function run() {
  fs.mkdirSync(path.dirname(repoPdf), { recursive: true });
  fs.mkdirSync(path.dirname(storePdf), { recursive: true });
  pdf = await PDFDocument.create();
  font = await pdf.embedFont(StandardFonts.Helvetica);

  const port = await choosePort();
  const base = process.env.AUDIT_BASE || `http://127.0.0.1:${port}`;
  log(`starting ${base}`);
  const child = process.env.AUDIT_BASE ? null : startSite(port);
  let browser;
  try {
    if (child) await waitForSite(base, child);
    browser = await chromium.launch({
      executablePath: chromePath,
      args: ["--no-sandbox", "--disable-dev-shm-usage"],
    });
    const desktop = await browser.newContext({
      viewport: { width: 1440, height: 900 },
      deviceScaleFactor: DEVICE_SCALE,
      locale: "zh-HK",
    });
    const page = await desktop.newPage();
    await prepare(page);

    const jobs = [
      {
        label: "1. Home / 1440",
        run: async () => {
          await openPage(page, base, "/");
          await page.getByRole("heading", { level: 1 }).waitFor();
          await captureRange(page, "1. Home / 1440", 0, 2700, 3);
        },
      },
      {
        label: "2. cp-08 linear programming",
        run: async () => {
          await openPage(page, base, "/topics/cp-08");
          await page.locator("input[type=range]").first().waitFor();
          await revealConstructions(page.locator("[data-testid=lesson-section]"));
          await captureSlider(page, "2. cp-08 feasible-region slider");
          const card = page.locator("#dse-2021-p1-q16");
          await card.waitFor();
          await revealConstructions(card);
          await card.getByText("第二節：計算").waitFor();
          await requireRed(card, "2021 P1 Q16");
          await captureElement(page, "2. 2021 P1 Q16 split view", "#dse-2021-p1-q16", 4);
        },
      },
      {
        label: "3. cp-09 parabola",
        run: async () => {
          await openPage(page, base, "/topics/cp-09");
          await page.getByRole("button", { name: "對 y 軸反射" }).waitFor();
          await revealConstructions(page.locator("[data-testid=lesson-section]"));
          await requireRed(page.locator("[data-testid=lesson-summary]"), "cp-09");
          await captureSlider(page, "3. cp-09 parabola slider");
          const example = page.locator("[data-testid=lesson-summary] h3", { hasText: "小例子" });
          await example.scrollIntoViewIfNeeded();
          const top = await example.evaluate((node) => Math.max(0, node.getBoundingClientRect().top + window.scrollY - 16));
          await captureRange(page, "3. cp-09 short example", top, top + 1800, 2);
        },
      },
      {
        label: "4. cp-14 desktop",
        run: async () => {
          await openPage(page, base, "/topics/cp-14");
          await page.locator("[data-testid=question-cp-14-area-example]").waitFor();
          await revealConstructions(page.locator("[data-testid=lesson-section]"));
          await requireRed(page.locator("[data-testid=question-cp-14-area-example]"), "cp-14 worked example");
          await captureSlider(page, "4. cp-14 area slider");
          await captureElement(page, "4. cp-14 worked example", "[data-testid=question-cp-14-area-example]", 3);
          const card = page.locator("#dse-2021-p1-q18");
          await card.waitFor();
          await revealConstructions(card);
          await card.getByText("第二節：計算").waitFor();
          await requireRed(card, "2021 P1 Q18");
          await captureElement(page, "4. 2021 P1 Q18 split view", "#dse-2021-p1-q18", 4);
        },
      },
      {
        label: "7. twin practice, trap, and self-score",
        run: async () => {
          await openPage(page, base, "/topics/cp-01");
          const card = page.locator("#practice-cp-01-a");
          await card.waitFor();
          await card.getByText("常捉陷阱 / 考生表現").waitFor();
          await card.locator("button", { hasText: /^1M$/ }).first().click();
          await card.getByTestId("self-score").filter({ hasText: /自評：1 \// }).waitFor();
          await captureElement(page, "7. cp-01 twin, trap, self-score", "#practice-cp-01-a", 4);
        },
      },
      {
        label: "8. geometry twin",
        run: async () => {
          await openPage(page, base, "/topics/cp-14");
          const card = page.locator("#practice-cp-14-a");
          await card.waitFor();
          await revealConstructions(card);
          await requireRed(card, "cp-14 twin");
          await card.getByText("常捉陷阱 / 考生表現").waitFor();
          await card.locator("button", { hasText: /^1A$/ }).first().click();
          await captureElement(page, "8. cp-14 twin figure and trap", "#practice-cp-14-a", 4);
        },
      },
      {
        label: "9. paper 2 distractor",
        run: async () => {
          await openPage(page, base, "/papers/2021/p2");
          const card = page.locator("#dse-2021-p2-q1");
          await card.scrollIntoViewIfNeeded();
          await card.waitFor();
          await card.getByRole("button", { name: /^A\./ }).click();
          await card.getByRole("button", { name: "打開完整計算" }).waitFor();
          await card.getByText("回到定位").first().waitFor();
          await captureElement(page, "9. 2021 P2 Q1 wrong option", "#dse-2021-p2-q1", 3);
        },
      },
    ];

    for (const job of jobs) {
      try {
        await job.run();
        log(`captured ${job.label}`);
      } catch (error) {
        failures.push(`${job.label}: ${error.message}`);
        log(`failed ${job.label}: ${error.message}`);
      }
    }
    await desktop.close();

    const phone = await browser.newContext({
      viewport: { width: 390, height: 844 },
      deviceScaleFactor: DEVICE_SCALE,
      locale: "zh-HK",
      isMobile: true,
      hasTouch: true,
    });
    const narrow = await phone.newPage();
    await prepare(narrow);
    try {
      await openPage(narrow, base, "/topics/cp-14");
      await narrow.getByRole("button", { name: /切換課題/ }).click();
      const closeDrawer = narrow.getByRole("button", { name: "收起分類" }).first();
      await closeDrawer.waitFor();
      await captureRange(narrow, "5. cp-14 390 drawer", 0, 844, 1);
      await narrow.locator(".absolute.inset-y-0").getByRole("button", { name: "收起分類" }).click();
      const card = narrow.locator("#dse-2021-p1-q18");
      await card.waitFor();
      await revealConstructions(card);
      await requireRed(card, "2021 P1 Q18 phone");
      await card.locator("svg").first().scrollIntoViewIfNeeded();
      await narrow.waitForTimeout(250);
      const top = await narrow.evaluate(() => window.scrollY);
      await captureRange(narrow, "5. cp-14 390 figure", top, top + 844, 1);
      log("captured 5. cp-14 phone");
    } catch (error) {
      failures.push(`5. cp-14 390: ${error.message}`);
      log(`failed 5. cp-14 390: ${error.message}`);
    }
    await phone.close();

    const searchContext = await browser.newContext({
      viewport: { width: 1440, height: 900 },
      deviceScaleFactor: DEVICE_SCALE,
      locale: "zh-HK",
    });
    const searchPage = await searchContext.newPage();
    await prepare(searchPage);
    try {
      await openPage(searchPage, base, "/methods?tag=three-perpendiculars");
      await searchPage.getByRole("heading", { name: "三垂線定理" }).waitFor();
      await captureRange(searchPage, "6. Method index expanded", 0, 2700, 3);
      await searchPage.evaluate(() => window.scrollTo(0, 0));
      await searchPage.getByRole("button", { name: /搜尋/ }).click();
      await searchPage.locator("form input").fill("三垂線");
      await searchPage.getByRole("button", { name: /2021 P1 Q18/ }).waitFor();
      await captureRange(searchPage, "6. Search expanded", 0, 900, 1);
      log("captured 6. methods and search");
    } catch (error) {
      failures.push(`6. methods / search: ${error.message}`);
      log(`failed 6. methods / search: ${error.message}`);
    }
    await searchContext.close();
    await writeRenderedBundle(browser, base);

    if (pageCount === 0) throw new Error("no pages captured");
    const required = ["7. twin practice, trap, and self-score", "8. geometry twin", "9. paper 2 distractor"];
    const missed = required.filter((label) => failures.some((failure) => failure.startsWith(label)));
    if (missed.length) throw new Error(`missing required screens: ${missed.join(", ")}`);
    const bytes = await pdf.save();
    fs.writeFileSync(repoPdf, bytes);
    fs.writeFileSync(storePdf, bytes);
    const encodedLength = Buffer.from(bytes).toString("base64").length;
    log(`pdf pages ${pageCount}`);
    log(`pdf bytes ${bytes.length}`);
    log(`pdf base64 ${encodedLength}`);
    log(`jpeg quality ${JPEG_QUALITY}, dpr ${DEVICE_SCALE}, embed width ${EMBED_MAX_WIDTH}`);
    if (bytes.length > 720 * 1024 || encodedLength > 980000) {
      throw new Error(`pdf exceeds the Drive cap: ${bytes.length} bytes, base64 ${encodedLength}`);
    }
    if (failures.length || pageCount !== 29) {
      throw new Error(`audit incomplete: ${pageCount} pages; ${failures.join(" | ") || "unexpected page count"}`);
    }
    log(`wrote ${storePdf}`);
    log(`wrote ${repoPdf}`);
    if (failures.length) {
      log("failures:");
      for (const failure of failures) log(`- ${failure}`);
    }
  } finally {
    await Promise.race([browser?.close().catch(() => {}), new Promise((resolve) => setTimeout(resolve, 4000))]);
    if (child?.pid) {
      try {
        process.kill(-child.pid, "SIGTERM");
      } catch {
        child.kill("SIGTERM");
      }
    }
  }
}

run().catch((error) => {
  console.error(error);
  process.exit(1);
});
