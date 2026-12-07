import { spawn } from "node:child_process";
import fs from "node:fs";
import http from "node:http";
import net from "node:net";
import path from "node:path";
import process from "node:process";
import { chromium } from "playwright-core";

const GUIDED_QUESTIONS = [
  { label: "2026 P2 Q38", slug: "2026-p2-q38" },
  { label: "2026 P2 Q18", slug: "2026-p2-q18" },
  { label: "2026 P2 Q25", slug: "2026-p2-q25" },
  { label: "2026 P2 Q20", slug: "2026-p2-q20" },
  { label: "2025 P2 Q38", slug: "2025-p2-q38" },
  { label: "2025 P2 Q22", slug: "2025-p2-q22" },
  { label: "2025 P2 Q21", slug: "2025-p2-q21" },
  { label: "2025 P2 Q18", slug: "2025-p2-q18" },
  { label: "2024 P2 Q38", slug: "2024-p2-q38" },
  { label: "2024 P2 Q22", slug: "2024-p2-q22" },
  { label: "2024 P2 Q17", slug: "2024-p2-q17" },
  { label: "2024 P2 Q18", slug: "2024-p2-q18" },
  { label: "2023 P2 Q38", slug: "2023-p2-q38" },
  { label: "2023 P2 Q22", slug: "2023-p2-q22" },
  { label: "2023 P2 Q17", slug: "2023-p2-q17" },
  { label: "2023 P2 Q20", slug: "2023-p2-q20" },
  { label: "2022 P2 Q38", slug: "2022-p2-q38" },
  { label: "2022 P2 Q21", slug: "2022-p2-q21" },
  { label: "2022 P2 Q17", slug: "2022-p2-q17" },
  { label: "2022 P2 Q19", slug: "2022-p2-q19" },
  { label: "2021 P2 Q39", slug: "2021-p2-q39" },
  { label: "2021 P2 Q22", slug: "2021-p2-q22" },
  { label: "2021 P2 Q20", slug: "2021-p2-q20" },
  { label: "2021 P2 Q18", slug: "2021-p2-q18" },
  { label: "2020 P2 Q39", slug: "2020-p2-q39" },
  { label: "2020 P2 Q22", slug: "2020-p2-q22" },
  { label: "2020 P2 Q20", slug: "2020-p2-q20" },
  { label: "2020 P2 Q18", slug: "2020-p2-q18" },
  { label: "2019 P2 Q39", slug: "2019-p2-q39" },
  { label: "2019 P2 Q21", slug: "2019-p2-q21" },
  { label: "2019 P2 Q16", slug: "2019-p2-q16" },
  { label: "2019 P2 Q20", slug: "2019-p2-q20" },
  { label: "2018 P2 Q39", slug: "2018-p2-q39" },
  { label: "2018 P2 Q22", slug: "2018-p2-q22" },
  { label: "2018 P2 Q16", slug: "2018-p2-q16" },
  { label: "2018 P2 Q18", slug: "2018-p2-q18" },
  { label: "2017 P2 Q40", slug: "2017-p2-q40" },
  { label: "2017 P2 Q21", slug: "2017-p2-q21" },
  { label: "2017 P2 Q16", slug: "2017-p2-q16" },
  { label: "2017 P2 Q17", slug: "2017-p2-q17" },
  { label: "2016 P2 Q40", slug: "2016-p2-q40" },
  { label: "2016 P2 Q22", slug: "2016-p2-q22" },
  { label: "2016 P2 Q20", slug: "2016-p2-q20" },
  { label: "2016 P2 Q16", slug: "2016-p2-q16" },
  { label: "2015 P2 Q40", slug: "2015-p2-q40" },
  { label: "2015 P2 Q20", slug: "2015-p2-q20" },
  { label: "2015 P2 Q17", slug: "2015-p2-q17" },
  { label: "2015 P2 Q15", slug: "2015-p2-q15" },
  { label: "2014 P2 Q41", slug: "2014-p2-q41" },
  { label: "2014 P2 Q20", slug: "2014-p2-q20" },
  { label: "2014 P2 Q17", slug: "2014-p2-q17" },
  { label: "2014 P2 Q16", slug: "2014-p2-q16" },
  { label: "2013 P2 Q41", slug: "2013-p2-q41" },
  { label: "2013 P2 Q19", slug: "2013-p2-q19" },
  { label: "2013 P2 Q18", slug: "2013-p2-q18" },
  { label: "2013 P2 Q20", slug: "2013-p2-q20" },
  { label: "2012 P2 Q41", slug: "2012-p2-q41" },
  { label: "2012 P2 Q21", slug: "2012-p2-q21" },
  { label: "2012 P2 Q20", slug: "2012-p2-q20" },
  { label: "2012 P2 Q17", slug: "2012-p2-q17" },
  { label: "2012 P2 Q15", slug: "2012-p2-q15" },
  { label: "2022 P2 Q22", slug: "2022-p2-q22" },
  { label: "2020 P2 Q21", slug: "2020-p2-q21" },
  { label: "2014 P2 Q21", slug: "2014-p2-q21" },
];

function parseArgs(argv) {
  let targetUrl = process.env.VERIFY_URL || "";
  let outDir = path.resolve(process.cwd(), ".visual-audit");
  let only = "";
  let domOnly = false;

  for (let i = 0; i < argv.length; i += 1) {
    const arg = argv[i];
    if (arg.startsWith("--url=")) {
      targetUrl = arg.slice("--url=".length).trim();
    } else if (arg === "--url" && argv[i + 1]) {
      targetUrl = argv[++i].trim();
    } else if (arg.startsWith("--out=")) {
      outDir = path.resolve(arg.slice("--out=".length).trim());
    } else if (arg === "--out" && argv[i + 1]) {
      outDir = path.resolve(argv[++i].trim());
    } else if (arg.startsWith("--only=")) {
      only = arg.slice("--only=".length).trim();
    } else if (arg === "--only" && argv[i + 1]) {
      only = argv[++i].trim();
    } else if (arg === "--dom-only") {
      domOnly = true;
    }
  }

  const onlySet = only
    ? new Set(
        only
          .split(",")
          .map((s) => s.trim().toLowerCase())
          .filter(Boolean),
      )
    : null;

  return {
    targetUrl: targetUrl.replace(/\/+$/, ""),
    outDir,
    onlySet,
    domOnly,
  };
}

function resolveExecutablePath() {
  const candidates = [
    process.env.PLAYWRIGHT_EXECUTABLE_PATH,
    "/usr/bin/google-chrome",
    "/usr/bin/chromium",
    "/usr/bin/chromium-browser",
  ].filter(Boolean);
  for (const candidate of candidates) {
    if (fs.existsSync(candidate)) return candidate;
  }
  return undefined;
}

function getFreePort() {
  return new Promise((resolve, reject) => {
    const server = net.createServer();
    server.unref();
    server.on("error", reject);
    server.listen(0, "127.0.0.1", () => {
      const address = server.address();
      const port = typeof address === "object" && address ? address.port : 0;
      server.close((err) => {
        if (err) reject(err);
        else resolve(port);
      });
    });
  });
}

function httpGetStatus(url) {
  return new Promise((resolve, reject) => {
    const req = http.get(url, (res) => {
      res.resume();
      resolve(res.statusCode || 0);
    });
    req.on("error", reject);
    req.setTimeout(2000, () => {
      req.destroy(new Error("timeout"));
    });
  });
}

async function waitForServer(url, proc, timeoutMs = 30000) {
  const start = Date.now();
  while (Date.now() - start < timeoutMs) {
    if (proc.exitCode !== null) {
      throw new Error(`Local Next.js server exited early with code ${proc.exitCode}`);
    }
    try {
      const status = await httpGetStatus(url);
      if (status === 200) return;
    } catch {
      // Server still booting
    }
    await new Promise((r) => setTimeout(r, 400));
  }
  throw new Error(`Timed out waiting ${timeoutMs}ms for ${url}`);
}

function startLocalServer(port) {
  const nextBin = path.join(process.cwd(), "node_modules", "next", "dist", "bin", "next");
  const useNode = fs.existsSync(nextBin);
  const cmd = useNode ? process.execPath : "npx";
  const args = useNode
    ? [nextBin, "start", "-H", "127.0.0.1", "-p", String(port)]
    : ["next", "start", "-H", "127.0.0.1", "-p", String(port)];

  const proc = spawn(cmd, args, {
    cwd: process.cwd(),
    stdio: ["ignore", "pipe", "pipe"],
    detached: true,
    env: { ...process.env, NODE_ENV: "production" },
  });
  let stderr = "";
  proc.stderr.on("data", (chunk) => {
    stderr += chunk.toString();
  });
  proc.stdout.resume();
  return { proc, getStderr: () => stderr };
}

function escapeHtml(text) {
  return String(text || "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

async function measureCollisions(page) {
  return page.evaluate(() => {
    const stage = document.querySelector(".lab-figure-stage");
    const baseSvg = stage?.querySelector(".lab-base-svg svg");
    if (!stage || !baseSvg) {
      return { clipped: [], overlaps: [], svgNan: ["missing .lab-base-svg svg"] };
    }

    const svgRect = baseSvg.getBoundingClientRect();
    const toBox = (r) => ({
      left: r.left,
      right: r.right,
      top: r.top,
      bottom: r.bottom,
      width: r.width,
      height: r.height,
    });

    const baseLabels = [];
    for (const textEl of baseSvg.querySelectorAll("text")) {
      const text = (textEl.textContent || "").trim();
      if (!text) continue;
      const r = textEl.getBoundingClientRect();
      if (r.width <= 0 || r.height <= 0) continue;
      baseLabels.push({
        layer: "base",
        label: `base:${text}`,
        rect: toBox(r),
      });
    }

    const overlayLabels = [];
    const layerSelectors = [
      ["persist", ".lab-persistent-layer text"],
      ["hl", ".lab-hl-layer text"],
    ];
    for (const [layer, selector] of layerSelectors) {
      for (const textEl of stage.querySelectorAll(selector)) {
        const text = (textEl.textContent || "").trim();
        if (!text) continue;
        const prev = textEl.previousElementSibling;
        const boxEl = prev && prev.tagName.toLowerCase() === "rect" ? prev : textEl;
        const r = boxEl.getBoundingClientRect();
        if (r.width <= 0 || r.height <= 0) continue;
        overlayLabels.push({
          layer,
          label: `${layer}:${text}`,
          rect: toBox(r),
        });
      }
    }

    const clipped = [];
    for (const item of overlayLabels) {
      const r = item.rect;
      const dxLeft = svgRect.left - r.left;
      const dxRight = r.right - svgRect.right;
      const dyTop = svgRect.top - r.top;
      const dyBottom = r.bottom - svgRect.bottom;
      if (dxLeft > 4 || dxRight > 4 || dyTop > 4 || dyBottom > 4) {
        clipped.push({
          label: item.label,
          dxLeft: Math.round(dxLeft),
          dxRight: Math.round(dxRight),
          dyTop: Math.round(dyTop),
          dyBottom: Math.round(dyBottom),
        });
      }
    }

    const overlaps = [];
    function checkPair(a, b) {
      const w = Math.min(a.rect.right, b.rect.right) - Math.max(a.rect.left, b.rect.left);
      const h = Math.min(a.rect.bottom, b.rect.bottom) - Math.max(a.rect.top, b.rect.top);
      if (w >= 2 && h >= 2 && w * h >= 12) {
        overlaps.push({
          a: a.label,
          b: b.label,
          w: Math.round(w),
          h: Math.round(h),
          area: Math.round(w * h),
        });
      }
    }

    for (let i = 0; i < overlayLabels.length; i += 1) {
      for (const base of baseLabels) {
        checkPair(overlayLabels[i], base);
      }
      for (let j = i + 1; j < overlayLabels.length; j += 1) {
        checkPair(overlayLabels[i], overlayLabels[j]);
      }
    }

    const nanAttrs = ["d", "x", "y", "x1", "y1", "x2", "y2", "cx", "cy", "r", "points"];
    const svgNan = [];
    for (const el of stage.querySelectorAll("svg, svg *")) {
      for (const attr of nanAttrs) {
        const val = el.getAttribute(attr);
        if (val && /\bNaN\b/i.test(val)) {
          svgNan.push(`<${el.tagName} ${attr}="${val}">`);
        }
      }
    }

    return { clipped, overlaps, svgNan };
  });
}

async function getHlSignature(page) {
  return page.evaluate(() => {
    const hl = document.querySelector(".lab-figure-stage .lab-hl-layer");
    return hl ? hl.innerHTML : "";
  });
}

async function renderContactSheets(sheetPage, question, tiles, outDir) {
  const chunkSize = 8;
  const sheetFiles = [];

  for (let start = 0; start < tiles.length; start += chunkSize) {
    const sheetIndex = Math.floor(start / chunkSize) + 1;
    const chunk = tiles.slice(start, start + chunkSize);
    const filename = `${question.slug}-sheet${sheetIndex}.png`;
    const filePath = path.join(outDir, filename);

    const cardsHtml = chunk
      .map((tile) => {
        const { clipped, overlaps, svgNan } = tile.collisions;
        const issueCount = clipped.length + overlaps.length + svgNan.length;
        const badgeClass = issueCount > 0 ? "badge-warn" : "badge-ok";
        const issueParts = [];
        for (const o of overlaps) issueParts.push(`${o.a} × ${o.b} (${o.w}×${o.h})`);
        for (const c of clipped) issueParts.push(`CLIP ${c.label}`);
        for (const n of svgNan) issueParts.push(`NaN ${n}`);
        const badgeText = issueCount > 0 ? `⚠ ${issueParts.join("; ")}` : "✓ 0 overlaps";

        return `
          <div class="tile">
            <div class="tile-head">
              <div class="tile-title">
                <span class="code">${escapeHtml(tile.code)}</span>
                <span class="name">${escapeHtml(tile.title)}</span>
              </div>
              <span class="badge ${badgeClass}">${escapeHtml(badgeText)}</span>
            </div>
            <img src="data:image/png;base64,${tile.pngBase64}" alt="${escapeHtml(tile.code)}" />
          </div>
        `;
      })
      .join("\n");

    const html = `<!DOCTYPE html>
<html lang="zh-HK">
<head>
<meta charset="utf-8" />
<style>
  * { box-sizing: border-box; }
  body {
    margin: 0;
    padding: 18px;
    background: #f1f5f9;
    font-family: -apple-system, BlinkMacSystemFont, "Noto Sans HK", "Segoe UI", sans-serif;
    color: #0f172a;
  }
  h1 {
    margin: 0 0 14px 0;
    font-size: 20px;
    font-weight: 700;
  }
  .grid {
    display: grid;
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 16px;
    align-items: start;
  }
  .tile {
    background: #ffffff;
    border: 1px solid #cbd5e1;
    border-radius: 10px;
    overflow: hidden;
    box-shadow: 0 1px 3px rgba(0, 0, 0, 0.08);
  }
  .tile-head {
    background: #0f172a;
    color: #f8fafc;
    padding: 8px 12px;
    display: flex;
    flex-direction: column;
    gap: 4px;
  }
  .tile-title {
    display: flex;
    align-items: baseline;
    gap: 8px;
    font-size: 13px;
    line-height: 1.35;
  }
  .code {
    background: #334155;
    color: #ffffff;
    border-radius: 4px;
    padding: 1px 6px;
    font-weight: 700;
    font-family: ui-monospace, monospace;
    flex-shrink: 0;
  }
  .name {
    font-weight: 600;
    word-break: break-word;
  }
  .badge {
    font-size: 11px;
    font-weight: 600;
    padding: 2px 6px;
    border-radius: 4px;
    align-self: flex-start;
    word-break: break-word;
  }
  .badge-ok { background: #065f46; color: #d1fae5; }
  .badge-warn { background: #991b1b; color: #fee2e2; }
  img {
    display: block;
    width: 100%;
    height: auto;
    background: #ffffff;
  }
</style>
</head>
<body>
  <h1>${escapeHtml(question.label)} · Visual Audit Sheet ${sheetIndex} (${start + 1}–${start + chunk.length} of ${tiles.length})</h1>
  <div class="grid">${cardsHtml}</div>
</body>
</html>`;

    await sheetPage.setContent(html, { waitUntil: "load" });
    await sheetPage.screenshot({ path: filePath, fullPage: true });
    sheetFiles.push(filePath);
  }

  return sheetFiles;
}

async function runAudit(baseUrl, outDir, onlySet, domOnly = false) {
  fs.mkdirSync(outDir, { recursive: true });
  const questions = onlySet
    ? GUIDED_QUESTIONS.filter(
        (q) => onlySet.has(q.label.toLowerCase()) || onlySet.has(q.slug.toLowerCase()),
      )
    : GUIDED_QUESTIONS;

  if (questions.length === 0) {
    throw new Error("No guided questions matched --only filter");
  }

  const executablePath = resolveExecutablePath();
  const browser = await chromium.launch({
    ...(executablePath ? { executablePath } : {}),
    headless: true,
    args: ["--no-sandbox", "--disable-setuid-sandbox"],
  });

  const report = [];

  try {
    const context = await browser.newContext({ viewport: { width: 1440, height: 1180 } });
    const page = await context.newPage();
    page.setDefaultTimeout(15000);

    const sheetContext = domOnly
      ? null
      : await browser.newContext({ viewport: { width: 1660, height: 900 } });
    const sheetPage = sheetContext ? await sheetContext.newPage() : null;

    await page.goto(`${baseUrl}/lab`, { waitUntil: "load" });
    await page.locator('[data-testid="lab-drawer-panel"][aria-hidden="true"]').waitFor({ state: "attached" });

    for (const q of questions) {
      await page.evaluate(() => window.scrollTo(0, 0));
      await page.mouse.move(5, 5);
      const drawerPanel = page.locator('[data-testid="lab-drawer-panel"]');
      if ((await drawerPanel.getAttribute("aria-hidden")) !== "false") {
        await page.getByTestId("lab-drawer-trigger").click();
        await page.locator('[data-testid="lab-drawer-panel"][aria-hidden="false"]').waitFor({ state: "visible" });
      }
      const selectorBtn = drawerPanel.locator(".grid button").filter({ hasText: q.label });
      await selectorBtn.click();
      await page.locator('[data-testid="lab-drawer-panel"][aria-hidden="true"]').waitFor({ state: "attached" });
      await page.mouse.move(5, 5);
      await page.locator(".lab-base-svg svg").waitFor({ state: "visible" });
      await page.waitForTimeout(80);

      const tiles = [];

      async function captureTile(code, title) {
        await page.waitForTimeout(60);
        const box = await page.locator(".lab-figure-stage").boundingBox();
        if (!box) {
          throw new Error(`[${q.label}] ${code}: .lab-figure-stage boundingBox() is null`);
        }
        const headerBottom = await page.evaluate(
          () => document.querySelector("header")?.getBoundingClientRect().bottom ?? 0,
        );
        if (box.y < headerBottom - 2) {
          throw new Error(
            `[${q.label}] ${code}: sticky stage overlaps SiteHeader (box.y=${box.y.toFixed(1)} < headerBottom=${headerBottom.toFixed(1)})`,
          );
        }
        const collisions = await measureCollisions(page);
        let pngBase64 = "";
        if (!domOnly) {
          const clip = {
            x: Math.max(0, Math.floor(box.x)),
            y: Math.max(0, Math.floor(box.y)),
            width: Math.ceil(box.width),
            height: Math.ceil(box.height),
          };
          const buf = await page.screenshot({ clip });
          pngBase64 = buf.toString("base64");
        }
        tiles.push({
          code,
          title,
          collisions,
          pngBase64,
        });
      }

      async function hoverElement(locator, contextLabel) {
        await locator.evaluate((el) => el.scrollIntoView({ block: "center", behavior: "instant" }));
        await page.waitForTimeout(40);
        await page.mouse.move(5, 5);
        await page.waitForTimeout(40);
        await locator.hover();
        await page.waitForTimeout(80);
        const hlChildren = await page.locator(".lab-figure-stage .lab-hl-layer > *").count();
        if (hlChildren === 0) {
          throw new Error(`[${q.label}] ${contextLabel}: hover produced 0 .lab-hl-layer elements`);
        }
      }

      const stageSection = page.locator("section.space-y-4 > section").first();

      // Stage 1: Mark direct data
      await page.getByRole("tab", { name: /① 標出資料/ }).click();
      const s1Cards = stageSection.locator("article");
      const s1Count = await s1Cards.count();
      for (let i = 0; i < s1Count; i += 1) {
        const card = s1Cards.nth(i);
        await hoverElement(card, `S1-${i + 1}`);
        const heading = (await card.locator("p").first().innerText()).replace(/\s+/g, " ").trim();
        await captureTile(`S1-${i + 1}`, heading);
      }
      await page.getByRole("button", { name: "一鍵全部標上圖" }).click();
      await page.evaluate(() => window.scrollTo(0, 0));
      await page.mouse.move(5, 5);
      await captureTile("S1-ALL", "全部直接資料標上圖");

      // Stage 2: Translate cues
      await page.getByRole("tab", { name: /② 審題翻譯/ }).click();
      const s2Cards = stageSection.locator("article");
      const s2Count = await s2Cards.count();
      for (let i = 0; i < s2Count; i += 1) {
        const card = s2Cards.nth(i);
        await hoverElement(card, `S2-${i + 1}`);
        const cardHl = await getHlSignature(page);
        const heading = (await card.locator("p").first().innerText()).replace(/\s+/g, " ").trim();
        await captureTile(`S2-${i + 1}`, heading);

        const chips = card.locator("div.mt-2\\.5 button");
        const chipCount = await chips.count();
        for (let j = 0; j < chipCount; j += 1) {
          const chip = chips.nth(j);
          await hoverElement(chip, `S2-${i + 1}-c${j + 1}`);
          const chipHl = await getHlSignature(page);
          if (chipHl && chipHl !== cardHl) {
            const chipLabel = (await chip.innerText()).replace(/\s+/g, " ").trim();
            await captureTile(`S2-${i + 1}-c${j + 1}`, chipLabel);
          }
        }
      }

      // Stage 3: Backward reasoning layer by layer
      await page.getByRole("tab", { name: /③ 從所求倒推/ }).click();
      const s3Reset = page.getByRole("button", { name: /重置/ });
      if ((await s3Reset.count()) > 0) {
        await s3Reset.click();
      }
      for (let layerIdx = 0; layerIdx < 10; layerIdx += 1) {
        const layerDiv = stageSection.locator("div.space-y-3 > div.space-y-2\\.5").nth(layerIdx);
        if ((await layerDiv.count()) === 0) break;
        const cards = layerDiv.locator("article");
        const cardCount = await cards.count();
        for (let k = 0; k < cardCount; k += 1) {
          const card = cards.nth(k);
          await hoverElement(card, `S3-L${layerIdx}-${k + 1}`);
          const cardHl = await getHlSignature(page);
          const heading = (await card.locator("h3").innerText()).replace(/\s+/g, " ").trim();
          await captureTile(`S3-L${layerIdx}-${k + 1}`, heading);

          const chips = card.locator("div.mt-2\\.5 button");
          const chipCount = await chips.count();
          for (let j = 0; j < chipCount; j += 1) {
            const chip = chips.nth(j);
            await hoverElement(chip, `S3-L${layerIdx}-${k + 1}-c${j + 1}`);
            const chipHl = await getHlSignature(page);
            if (chipHl && chipHl !== cardHl) {
              const chipLabel = (await chip.innerText()).replace(/\s+/g, " ").trim();
              await captureTile(`S3-L${layerIdx}-${k + 1}-c${j + 1}`, chipLabel);
            }
          }
        }

        const nextBtn = page.getByRole("button", { name: /再倒推一層/ }).first();
        if ((await nextBtn.count()) === 0) break;
        await nextBtn.evaluate((el) => el.scrollIntoView({ block: "center", behavior: "instant" }));
        await nextBtn.click();
      }

      // Stage 4: Forward calculation & all pinned composite
      const goFwdBtn = page.getByRole("button", { name: /進入 ④ 順向計算與滿分步驟/ });
      if ((await goFwdBtn.count()) > 0) {
        await goFwdBtn.evaluate((el) => el.scrollIntoView({ block: "center", behavior: "instant" }));
        await goFwdBtn.click();
      } else {
        await page.getByRole("tab", { name: /④ 順向計算/ }).click();
      }
      await page.mouse.move(5, 5);

      const s4Cards = stageSection.locator("article");
      const s4Count = await s4Cards.count();
      for (let i = 0; i < s4Count; i += 1) {
        const card = s4Cards.nth(i);
        await hoverElement(card, `S4-${i + 1}`);
        const cardHl = await getHlSignature(page);
        const heading = (await card.locator("h3").innerText()).replace(/\s+/g, " ").trim();
        await captureTile(`S4-${i + 1}`, heading);

        const chips = card.locator("div.mt-2\\.5 button");
        const chipCount = await chips.count();
        for (let j = 0; j < chipCount; j += 1) {
          const chip = chips.nth(j);
          await hoverElement(chip, `S4-${i + 1}-c${j + 1}`);
          const chipHl = await getHlSignature(page);
          if (chipHl && chipHl !== cardHl) {
            const chipLabel = (await chip.innerText()).replace(/\s+/g, " ").trim();
            await captureTile(`S4-${i + 1}-c${j + 1}`, chipLabel);
          }
        }
      }

      for (let step = 0; step < 12; step += 1) {
        const pinBtn = page.getByRole("button", { name: /^訂選數值$/ }).first();
        if ((await pinBtn.count()) === 0) break;
        await pinBtn.evaluate((el) => el.scrollIntoView({ block: "center", behavior: "instant" }));
        await pinBtn.click();
      }
      await page.evaluate(() => window.scrollTo(0, 0));
      await page.mouse.move(5, 5);
      await captureTile("S4-ALL-PIN", "全部步驟累積訂選");

      const sheetFiles =
        domOnly || !sheetPage ? [] : await renderContactSheets(sheetPage, q, tiles, outDir);
      const tileSummaries = tiles.map(({ code, title, collisions }) => ({
        code,
        title,
        ...collisions,
      }));
      const overlapTiles = tileSummaries.filter(
        (t) => t.overlaps.length > 0 || t.clipped.length > 0 || t.svgNan.length > 0,
      );

      report.push({
        label: q.label,
        slug: q.slug,
        tileCount: tiles.length,
        sheetFiles,
        issueTileCount: overlapTiles.length,
        tiles: tileSummaries,
      });

      console.log(
        domOnly
          ? `[${q.label}] DOM-only checked ${tiles.length} tiles | DOM collision/clip tiles: ${overlapTiles.length}`
          : `[${q.label}] captured ${tiles.length} tiles -> ${sheetFiles.length} sheet(s) | DOM collision/clip tiles: ${overlapTiles.length}`,
      );
      for (const t of overlapTiles) {
        const details = [
          ...t.overlaps.map((o) => `${o.a} x ${o.b} (${o.w}x${o.h}px)`),
          ...t.clipped.map((c) => `CLIP ${c.label}`),
          ...t.svgNan.map((n) => `NaN ${n}`),
        ].join(" | ");
        console.log(`  - ${t.code}: ${details}`);
      }
    }
  } finally {
    await browser.close();
  }

  fs.mkdirSync(outDir, { recursive: true });
  const reportPath = path.join(outDir, "report.json");
  fs.writeFileSync(reportPath, JSON.stringify(report, null, 2));
  console.log(`\nVisual audit report written to ${reportPath}`);
}

async function main() {
  const { targetUrl, outDir, onlySet, domOnly } = parseArgs(process.argv.slice(2));
  let serverInfo = null;
  let effectiveUrl = targetUrl;

  try {
    if (!effectiveUrl) {
      const port = await getFreePort();
      effectiveUrl = `http://127.0.0.1:${port}`;
      console.log(`Starting local Next.js server at ${effectiveUrl} ...`);
      serverInfo = startLocalServer(port);
      try {
        await waitForServer(effectiveUrl, serverInfo.proc);
      } catch (err) {
        const stderr = serverInfo.getStderr();
        throw new Error(`${err.message}${stderr ? `\nServer stderr:\n${stderr}` : ""}`);
      }
    } else {
      console.log(`Running visual audit${domOnly ? " (DOM-only)" : ""} against ${effectiveUrl} ...`);
    }

    await runAudit(effectiveUrl, outDir, onlySet, domOnly);
  } finally {
    const proc = serverInfo?.proc;
    if (proc) {
      try {
        if (proc.pid && proc.exitCode === null) {
          process.kill(-proc.pid, "SIGTERM");
          await new Promise((r) => setTimeout(r, 400));
          if (proc.exitCode === null) {
            process.kill(-proc.pid, "SIGKILL");
          }
        }
      } catch {
        // Process already exited
      }
      proc.stdout?.destroy();
      proc.stderr?.destroy();
      proc.unref();
    }
  }
}

main().catch((err) => {
  console.error(`\nPlaywright visual audit FAILED:\n${err.stack || err.message}`);
  process.exit(1);
});
