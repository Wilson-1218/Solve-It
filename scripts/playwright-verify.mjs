import { spawn } from "node:child_process";
import fs from "node:fs";
import http from "node:http";
import net from "node:net";
import path from "node:path";
import process from "node:process";
import { chromium } from "playwright-core";

const WAVE_LABELS = [
  "2026 P2 Q38",
  "2026 P2 Q18",
  "2026 P2 Q25",
  "2026 P2 Q20",
  "2025 P2 Q38",
  "2025 P2 Q22",
  "2025 P2 Q21",
  "2025 P2 Q18",
  "2024 P2 Q38",
  "2024 P2 Q22",
  "2024 P2 Q17",
  "2024 P2 Q18",
  "2023 P2 Q38",
  "2023 P2 Q22",
  "2023 P2 Q17",
  "2023 P2 Q20",
  "2022 P2 Q38",
  "2022 P2 Q21",
  "2022 P2 Q17",
  "2022 P2 Q19",
  "2021 P2 Q39",
  "2021 P2 Q22",
  "2021 P2 Q20",
  "2021 P2 Q18",
  "2020 P2 Q39",
  "2020 P2 Q22",
  "2020 P2 Q20",
  "2020 P2 Q18",
  "2019 P2 Q39",
  "2019 P2 Q21",
  "2019 P2 Q16",
  "2019 P2 Q20",
  "2018 P2 Q39",
  "2018 P2 Q22",
  "2018 P2 Q16",
  "2018 P2 Q18",
  "2017 P2 Q40",
  "2017 P2 Q21",
  "2017 P2 Q16",
  "2017 P2 Q17",
  "2016 P2 Q40",
  "2016 P2 Q22",
  "2016 P2 Q20",
  "2016 P2 Q16",
  "2015 P2 Q40",
  "2015 P2 Q20",
  "2015 P2 Q17",
  "2015 P2 Q15",
  "2014 P2 Q41",
  "2014 P2 Q20",
  "2014 P2 Q17",
  "2014 P2 Q16",
  "2013 P2 Q41",
  "2013 P2 Q19",
  "2013 P2 Q18",
  "2013 P2 Q20",
  "2012 P2 Q41",
  "2012 P2 Q21",
  "2012 P2 Q20",
  "2012 P2 Q17",
  "2012 P2 Q15",
  "2022 P2 Q22",
  "2020 P2 Q21",
  "2014 P2 Q21",
];

const SMOKE_LABELS = ["2026 P2 Q38", "2023 P2 Q22", "2017 P2 Q40"];

function labelToSlug(label) {
  return label.toLowerCase().replace(/\s+/g, "-");
}

const SCREENSHOT_SLUGS = new Map([
  ["2026 P2 Q38", "2026-p2-q38"],
  ["2017 P2 Q40", "2017-p2-q40"],
  ["2025 P2 Q21", "2025-p2-q21"],
  ["2024 P2 Q38", "2024-p2-q38"],
  ["2023 P2 Q20", "2023-p2-q20"],
]);

function parseArgs(argv) {
  let targetUrl = process.env.VERIFY_URL || "";
  let screenshotDir = "";
  let smoke = false;
  let only = "";
  for (let i = 0; i < argv.length; i += 1) {
    const arg = argv[i];
    if (arg.startsWith("--url=")) {
      targetUrl = arg.slice("--url=".length).trim();
    } else if (arg === "--url" && argv[i + 1]) {
      targetUrl = argv[++i].trim();
    } else if (arg.startsWith("--screenshots=")) {
      screenshotDir = arg.slice("--screenshots=".length).trim();
    } else if (arg === "--screenshots" && argv[i + 1]) {
      screenshotDir = argv[++i].trim();
    } else if (arg === "--smoke") {
      smoke = true;
    } else if (arg.startsWith("--only=")) {
      only = arg.slice("--only=".length).trim();
    } else if (arg === "--only" && argv[i + 1]) {
      only = argv[++i].trim();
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
    screenshotDir,
    smoke,
    onlySet,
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

function assert(condition, message) {
  if (!condition) {
    throw new Error(message);
  }
}

async function maybeScreenshot(page, screenshotDir, filename) {
  if (!screenshotDir) return;
  fs.mkdirSync(screenshotDir, { recursive: true });
  await page.screenshot({ path: path.join(screenshotDir, filename), fullPage: false });
}

async function assertPageHealth(page, label) {
  const diagnostics = await page.evaluate(() => {
    const katexErrors = document.querySelectorAll(".katex-error").length;
    const katexRedFallback = document.querySelectorAll(
      '.katex [style*="#cc0000"], .katex [style*="rgb(204, 0, 0)"]',
    ).length;
    const bodyText = document.body?.innerText || "";
    const hasBannedTerm = bodyText.includes("弦切角");

    const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT, {
      acceptNode(node) {
        const parent = node.parentElement;
        if (!parent) return NodeFilter.FILTER_REJECT;
        if (
          parent.closest(
            ".katex-mathml, .katex, script, style, noscript, svg, textarea, code, pre",
          )
        ) {
          return NodeFilter.FILTER_REJECT;
        }
        return NodeFilter.FILTER_ACCEPT;
      },
    });
    let visibleProse = "";
    let current = walker.nextNode();
    while (current) {
      visibleProse += `${current.nodeValue || ""} `;
      current = walker.nextNode();
    }
    const rawLatexMatch = visibleProse.match(
      /(?:\\angle|\\triangle|\\dfrac|\\frac|\\circ|\\sqrt|\\parallel|\\perp)/,
    );

    const overflow = document.documentElement.scrollWidth - window.innerWidth;

    const attrs = ["d", "x", "y", "x1", "y1", "x2", "y2", "cx", "cy", "r", "points"];
    const svgNanHits = [];
    for (const el of document.querySelectorAll("svg, svg *")) {
      for (const attr of attrs) {
        const val = el.getAttribute(attr);
        if (val && /\bNaN\b/i.test(val)) {
          svgNanHits.push(`<${el.tagName} ${attr}="${val}">`);
        }
      }
    }

    return {
      katexErrors,
      katexRedFallback,
      hasBannedTerm,
      rawLatex: rawLatexMatch ? rawLatexMatch[0] : null,
      scrollWidth: document.documentElement.scrollWidth,
      innerWidth: window.innerWidth,
      overflow,
      svgNanHits,
    };
  });

  assert(
    diagnostics.katexErrors === 0,
    `[${label}] Found ${diagnostics.katexErrors} .katex-error element(s)`,
  );
  assert(
    diagnostics.katexRedFallback === 0,
    `[${label}] Found ${diagnostics.katexRedFallback} KaTeX #cc0000 fallback element(s)`,
  );
  assert(!diagnostics.hasBannedTerm, `[${label}] Found forbidden term "弦切角" in page text`);
  assert(
    !diagnostics.rawLatex,
    `[${label}] Found raw leaked LaTeX command "${diagnostics.rawLatex}" in visible prose`,
  );
  assert(
    diagnostics.overflow <= 2,
    `[${label}] Horizontal overflow detected: scrollWidth=${diagnostics.scrollWidth}, innerWidth=${diagnostics.innerWidth}`,
  );
  assert(
    diagnostics.svgNanHits.length === 0,
    `[${label}] SVG NaN attributes found: ${diagnostics.svgNanHits.slice(0, 5).join(", ")}`,
  );
}

async function assertDrawerAndStickyGeometry(page, { triggerTestId, checkSticky, context }) {
  await page.locator(`[data-testid="${triggerTestId}"]`).waitFor({ state: "visible" });
  const checkGeom = () =>
    page.evaluate((tid) => {
      const header = document.querySelector("header[data-site-header]");
      const trigger = document.querySelector(`[data-testid="${tid}"]`);
      const fig = document.querySelector(".lab-figure-stage");
      const scrollPane = document.querySelector('[data-lab-scroll-pane="true"]');
      const hRect = header ? header.getBoundingClientRect() : null;
      const tRect = trigger ? trigger.getBoundingClientRect() : null;
      const fRect = fig ? fig.getBoundingClientRect() : null;
      return {
        scrollY: window.scrollY,
        docScrollHeight: document.documentElement.scrollHeight,
        innerHeight: window.innerHeight,
        headerTop: hRect ? hRect.top : null,
        headerBottom: hRect ? hRect.bottom : null,
        triggerTop: tRect ? tRect.top : null,
        triggerBottom: tRect ? tRect.bottom : null,
        figTop: fRect ? fRect.top : null,
        figBottom: fRect ? fRect.bottom : null,
        paneExists: Boolean(scrollPane),
        paneScrollHeight: scrollPane ? scrollPane.scrollHeight : null,
        paneClientHeight: scrollPane ? scrollPane.clientHeight : null,
        paneScrollTop: scrollPane ? scrollPane.scrollTop : null,
      };
    }, triggerTestId);

  if (checkSticky) {
    await page.waitForTimeout(80);
  }
  const g0 = await checkGeom();
  assert(
    g0.headerTop !== null &&
      g0.headerBottom !== null &&
      g0.triggerTop !== null &&
      g0.triggerBottom !== null,
    `[${context}] Missing header or drawer trigger for geometry check: ${JSON.stringify(g0)}`,
  );
  assert(
    g0.triggerTop >= g0.headerTop - 1 && g0.triggerBottom <= g0.headerBottom + 1,
    `[${context}] Drawer trigger not contained inside SiteHeader (${g0.triggerTop}..${g0.triggerBottom} vs ${g0.headerTop}..${g0.headerBottom})`,
  );

  if (checkSticky) {
    assert(g0.scrollY <= 1, `[${context}] Expected outer window.scrollY <= 1, got ${g0.scrollY}`);
    assert(
      g0.docScrollHeight <= g0.innerHeight + 2,
      `[${context}] Outer document should not scroll vertically in Split-Pane (${g0.docScrollHeight} > ${g0.innerHeight + 2})`,
    );
    assert(
      g0.figTop !== null && g0.figBottom !== null,
      `[${context}] Missing .lab-figure-stage for Split-Pane check`,
    );
    assert(
      g0.figTop >= g0.headerBottom + 2,
      `[${context}] Left figure overlaps SiteHeader (${g0.figTop} < ${g0.headerBottom + 2})`,
    );
    assert(
      g0.figBottom <= g0.innerHeight - 2,
      `[${context}] Left figure overflows viewport bottom (${g0.figBottom} > ${g0.innerHeight - 2})`,
    );
    assert(
      g0.paneExists && g0.paneScrollHeight !== null && g0.paneClientHeight !== null,
      `[${context}] Missing right Split-Pane scroll container (${JSON.stringify(g0)})`,
    );

    if (g0.paneScrollHeight > g0.paneClientHeight + 4) {
      const figTopBefore = g0.figTop;
      await page.evaluate(() => {
        const pane = document.querySelector('[data-lab-scroll-pane="true"]');
        if (pane) pane.scrollTop = Math.min(360, pane.scrollHeight - pane.clientHeight);
      });
      await page.waitForTimeout(80);
      const gScrolled = await checkGeom();
      assert(
        gScrolled.paneScrollTop !== null && gScrolled.paneScrollTop > 0,
        `[${context}] Right Split-Pane did not scroll (${JSON.stringify(gScrolled)})`,
      );
      assert(
        gScrolled.scrollY === 0,
        `[${context}] Outer window scrolled (${gScrolled.scrollY}) when scrolling right pane`,
      );
      assert(
        gScrolled.figTop !== null && Math.abs(gScrolled.figTop - figTopBefore) <= 0.5,
        `[${context}] Left figure moved when scrolling right pane (${figTopBefore} -> ${gScrolled.figTop})`,
      );
      await page.evaluate(() => {
        const pane = document.querySelector('[data-lab-scroll-pane="true"]');
        if (pane) pane.scrollTop = 0;
      });
      await page.waitForTimeout(40);
    }
  }
}

async function runSuite(baseUrl, { screenshotDir, smoke, onlySet }) {
  const labLabels = onlySet
    ? WAVE_LABELS.filter(
        (label) => onlySet.has(label.toLowerCase()) || onlySet.has(labelToSlug(label)),
      )
    : smoke
      ? SMOKE_LABELS
      : WAVE_LABELS;
  if (onlySet && labLabels.length === 0) {
    throw new Error("No /lab questions matched --only filter");
  }
  const hasAltSegmentQuestion = labLabels.some((label) =>
    [
      "2026 P2 Q38",
      "2025 P2 Q38",
      "2024 P2 Q38",
      "2023 P2 Q38",
      "2022 P2 Q38",
      "2021 P2 Q39",
      "2020 P2 Q39",
      "2019 P2 Q39",
      "2018 P2 Q39",
      "2016 P2 Q40",
      "2014 P2 Q41",
      "2013 P2 Q41",
      "2012 P2 Q41",
    ].includes(label),
  );
  const modeLabel = onlySet ? `only=${labLabels.map(labelToSlug).join(",")}` : smoke ? "smoke" : "full";
  const results = [];
  const pageErrors = [];
  const consoleErrors = [];
  const badResponses = [];
  let allowNext404Url = "";

  const executablePath = resolveExecutablePath();
  const browser = await chromium.launch({
    ...(executablePath ? { executablePath } : {}),
    headless: true,
    args: ["--no-sandbox", "--disable-setuid-sandbox"],
  });

  try {
    const context = await browser.newContext({ viewport: { width: 1440, height: 900 } });
    const page = await context.newPage();
    page.setDefaultTimeout(15000);

    page.on("pageerror", (err) => {
      pageErrors.push(`${page.url()}: ${err.message}`);
    });
    page.on("console", (msg) => {
      if (msg.type() === "error") {
        if (
          allowNext404Url &&
          msg.text().includes("404") &&
          (!msg.location()?.url || msg.location().url === allowNext404Url)
        ) {
          return;
        }
        consoleErrors.push(`${page.url()}: ${msg.text()}`);
      }
    });
    page.on("response", (res) => {
      const status = res.status();
      const url = res.url();
      if (status >= 400) {
        if (allowNext404Url && url === allowNext404Url && status === 404) {
          return;
        }
        badResponses.push(`${status} ${url}`);
      }
    });

    async function recordCheck(name, fn) {
      await fn();
      results.push({ name, status: "PASS" });
      console.log(`✓ ${name}`);
    }

    await recordCheck("Home / & locale toggle & header integrity", async () => {
      await page.goto(`${baseUrl}/`, { waitUntil: "load" });
      await page.getByRole("link", { name: /互動精講\s*·\s*Wave 1–8/ }).waitFor({ state: "visible" });
      await assertPageHealth(page, "/ (zh-HK)");
      assert((await page.locator('a[href="/solve"]').count()) === 0, "Unexpected /solve link found");
      assert((await page.locator("footer").count()) === 0, "Unexpected <footer> found");

      await page.getByTestId("locale-en-q-zh-exp").click();
      assert(
        (await page.getByTestId("locale-en-q-zh-exp").getAttribute("aria-pressed")) === "true",
        "Expected locale-en-q-zh-exp aria-pressed=true",
      );
      await page.getByRole("link", { name: /互動精講\s*·\s*Wave 1–8/ }).waitFor({ state: "visible" });
      await assertPageHealth(page, "/ (en-q-zh-exp)");

      await page.getByTestId("locale-en").click();
      await page
        .getByRole("link", { name: /Guided Walkthroughs\s*·\s*Wave 1–8/ })
        .waitFor({ state: "visible" });
      await assertPageHealth(page, "/ (en)");

      await page.getByTestId("locale-zh").click();
      await page.getByRole("link", { name: /互動精講\s*·\s*Wave 1–8/ }).waitFor({ state: "visible" });
    });

    await recordCheck("Removed /solve route returns 404", async () => {
      const solveUrl = `${baseUrl}/solve`;
      allowNext404Url = solveUrl;
      try {
        const response = await page.goto(solveUrl, { waitUntil: "domcontentloaded" });
        assert(
          response && response.status() === 404,
          `Expected /solve status 404, got ${response?.status()}`,
        );
      } finally {
        allowNext404Url = "";
      }
    });

    await recordCheck(
      `/lab (${smoke ? "smoke: 2" : onlySet ? `only: ${labLabels.length}` : `all ${labLabels.length}`} Wave 1–8 questions × 4 stages)`,
      async () => {
        await page.goto(`${baseUrl}/lab`, { waitUntil: "load" });
        const drawerPanel = page.locator('[data-testid="lab-drawer-panel"]');
        const drawerTrigger = page.getByTestId("lab-drawer-trigger");
        await page.locator('[data-testid="lab-drawer-panel"][aria-hidden="true"]').waitFor({ state: "attached" });

        await assertDrawerAndStickyGeometry(page, {
          triggerTestId: "lab-drawer-trigger",
          checkSticky: true,
          context: "/lab initial",
        });

        await drawerTrigger.hover();
        await page.locator('[data-testid="lab-drawer-panel"][aria-hidden="false"]').waitFor({ state: "visible" });
        await page.mouse.move(720, 860);
        await page.locator('[data-testid="lab-drawer-panel"][aria-hidden="true"]').waitFor({ state: "attached" });

        await drawerTrigger.click();
        await page.locator('[data-testid="lab-drawer-panel"][aria-hidden="false"]').waitFor({ state: "visible" });
        await drawerPanel.getByRole("button", { name: "全部 (64)" }).waitFor({ state: "visible" });
        await assertPageHealth(page, "/lab drawer open");

        const selectorButtons = drawerPanel.locator(".grid button");
        await drawerPanel.getByRole("button", { name: "2026 (4)" }).click();
        assert((await selectorButtons.count()) === 4, "2026 filter should show 4 selector buttons");

        await drawerPanel.getByRole("button", { name: "2025 (4)" }).click();
        assert((await selectorButtons.count()) === 4, "2025 filter should show 4 selector buttons");

        await drawerPanel.getByRole("button", { name: "2024 (4)" }).click();
        assert((await selectorButtons.count()) === 4, "2024 filter should show 4 selector buttons");

        await drawerPanel.getByRole("button", { name: "2023 (4)" }).click();
        assert((await selectorButtons.count()) === 4, "2023 filter should show 4 selector buttons");

        await drawerPanel.getByRole("button", { name: "2022 (5)" }).click();
        assert((await selectorButtons.count()) === 5, "2022 filter should show 5 selector buttons");

        await drawerPanel.getByRole("button", { name: "2021 (4)" }).click();
        assert((await selectorButtons.count()) === 4, "2021 filter should show 4 selector buttons");

        await drawerPanel.getByRole("button", { name: "2020 (5)" }).click();
        assert((await selectorButtons.count()) === 5, "2020 filter should show 5 selector buttons");

        await drawerPanel.getByRole("button", { name: "2019 (4)" }).click();
        assert((await selectorButtons.count()) === 4, "2019 filter should show 4 selector buttons");

        await drawerPanel.getByRole("button", { name: "2018 (4)" }).click();
        assert((await selectorButtons.count()) === 4, "2018 filter should show 4 selector buttons");

        await drawerPanel.getByRole("button", { name: "2017 (4)" }).click();
        assert((await selectorButtons.count()) === 4, "2017 filter should show 4 selector buttons");

        await drawerPanel.getByRole("button", { name: "2016 (4)" }).click();
        assert((await selectorButtons.count()) === 4, "2016 filter should show 4 selector buttons");

        await drawerPanel.getByRole("button", { name: "2015 (4)" }).click();
        assert((await selectorButtons.count()) === 4, "2015 filter should show 4 selector buttons");

        await drawerPanel.getByRole("button", { name: "2014 (5)" }).click();
        assert((await selectorButtons.count()) === 5, "2014 filter should show 5 selector buttons");

        await drawerPanel.getByRole("button", { name: "2013 (4)" }).click();
        assert((await selectorButtons.count()) === 4, "2013 filter should show 4 selector buttons");

        await drawerPanel.getByRole("button", { name: "2012 (5)" }).click();
        assert((await selectorButtons.count()) === 5, "2012 filter should show 5 selector buttons");

        await drawerPanel.getByRole("button", { name: "全部 (64)" }).click();
        assert((await selectorButtons.count()) === 64, "All filter should show 64 selector buttons");

        await page.getByTestId("lab-drawer-close").click();
        await page.locator('[data-testid="lab-drawer-panel"][aria-hidden="true"]').waitFor({ state: "attached" });
        await page.mouse.move(10, 10);

        // Verify bottom auto-hide pager drawer on /lab
        const labPagerPanel = page.locator('[data-testid="lab-pager-panel"]');
        await page.locator('[data-testid="lab-pager-panel"][aria-hidden="true"]').waitFor({ state: "attached" });
        await page.getByTestId("lab-pager-trigger").click();
        await page.locator('[data-testid="lab-pager-panel"][aria-hidden="false"]').waitFor({ state: "visible" });
        await labPagerPanel.getByRole("button", { name: /上一題/ }).waitFor({ state: "visible" });
        await labPagerPanel.getByRole("button", { name: /下一題/ }).waitFor({ state: "visible" });
        await page.mouse.move(10, 10);
        await page.locator('[data-testid="lab-pager-panel"][aria-hidden="true"]').waitFor({ state: "attached" });

        // Interactive Try-It ("試試看") sketch pad E2E: pen, straight line, colors, rubber, undo, clear
        {
          const sketchSvg = page.locator(".lab-base-svg svg");
          await sketchSvg.waitFor({ state: "visible" });
          const sbox = await sketchSvg.boundingBox();
          assert(sbox && sbox.width > 200 && sbox.height > 120, "[/lab sketch] Invalid SVG box");

          await page.getByTestId("lab-sketch-toggle").click();
          await page.getByTestId("lab-sketch-toolbar").waitFor({ state: "visible" });

          // 1. Freehand red pen stroke
          const pStartX = sbox.x + sbox.width * 0.25;
          const pStartY = sbox.y + sbox.height * 0.35;
          await page.mouse.move(pStartX, pStartY);
          await page.mouse.down();
          await page.mouse.move(pStartX + 45, pStartY + 18, { steps: 6 });
          await page.mouse.move(pStartX + 90, pStartY + 8, { steps: 6 });
          await page.mouse.up();
          assert(
            (await page.locator(".lab-sketch-layer path").count()) === 1,
            "[/lab sketch] Expected 1 freehand pen path after drawing",
          );

          // 2. Green straight line (harmonized sketch palette: black / orange / green)
          await page.getByTestId("sketch-tool-line").click();
          await page.getByTestId("sketch-color-green").click();
          const lY = sbox.y + sbox.height * 0.62;
          await page.mouse.move(sbox.x + sbox.width * 0.25, lY);
          await page.mouse.down();
          await page.mouse.move(sbox.x + sbox.width * 0.72, lY, { steps: 5 });
          await page.mouse.up();
          const lineCount = await page.locator('.lab-sketch-layer line[stroke="#15803d"]').count();
          assert(lineCount === 1, `[/lab sketch] Expected 1 green straight line, got ${lineCount}`);

          await maybeScreenshot(page, screenshotDir, "pw-lab-sketch.png");

          // 3. Vector rubber / eraser swipe across the green line
          await page.getByTestId("sketch-tool-eraser").click();
          const midX = sbox.x + sbox.width * 0.48;
          await page.mouse.move(midX, lY - 30);
          await page.mouse.down();
          await page.mouse.move(midX, lY + 30, { steps: 6 });
          await page.mouse.up();
          assert(
            (await page.locator(".lab-sketch-layer line").count()) === 0,
            "[/lab sketch] Expected rubber swipe to erase the straight line",
          );
          assert(
            (await page.locator(".lab-sketch-layer path").count()) === 1,
            "[/lab sketch] Expected rubber swipe to leave the untouched pen stroke intact",
          );

          // 4. Undo restores the erased line
          await page.getByTestId("sketch-undo").click();
          assert(
            (await page.locator(".lab-sketch-layer line").count()) === 1,
            "[/lab sketch] Expected Undo to restore erased line",
          );

          // 5. Exit sketch mode -> sketch persists with toggle button
          await page.getByTestId("sketch-done").click();
          await page.getByTestId("lab-sketch-toolbar").waitFor({ state: "hidden" });
          const visBtn = page.getByTestId("lab-sketch-visibility");
          await visBtn.waitFor({ state: "visible" });
          await visBtn.click();
          assert(
            (await page.locator(".lab-sketch-layer").count()) === 0,
            "[/lab sketch] Expected visibility toggle to hide sketch strokes",
          );
          await visBtn.click();
          assert(
            (await page.locator(".lab-sketch-layer > *").count()) === 2,
            "[/lab sketch] Expected visibility toggle to re-show both strokes",
          );

          // 6. Clear all and exit cleanly
          await page.getByTestId("lab-sketch-toggle").click();
          await page.getByTestId("sketch-clear").click();
          await page.getByTestId("sketch-done").click();
          assert(
            (await page.locator(".lab-sketch-layer").count()) === 0,
            "[/lab sketch] Expected Clear to remove all sketch strokes",
          );
        }

        let altSegmentSeen = false;

        for (const label of labLabels) {
          await page.mouse.move(10, 10);
          if ((await drawerPanel.getAttribute("aria-hidden")) !== "false") {
            await drawerTrigger.click();
            await page.locator('[data-testid="lab-drawer-panel"][aria-hidden="false"]').waitFor({ state: "visible" });
          }
          const selectBtn = selectorButtons.filter({ hasText: label });
          assert((await selectBtn.count()) === 1, `Selector button for ${label} not found`);
          await selectBtn.click();
          await page.locator('[data-testid="lab-drawer-panel"][aria-hidden="true"]').waitFor({ state: "attached" });
          await page.mouse.move(10, 10);

          const baseSvg = page.locator(".lab-base-svg svg");
          await baseSvg.waitFor({ state: "visible" });
          if (label === "2023 P2 Q22") {
            await assertDrawerAndStickyGeometry(page, {
              triggerTestId: "lab-drawer-trigger",
              checkSticky: true,
              context: "/lab 2023 P2 Q22",
            });
          }
          const box = await baseSvg.boundingBox();
          assert(box && box.width > 200 && box.height > 120, `[${label}] Invalid SVG box: ${JSON.stringify(box)}`);

        const strategy = await page.locator('[role="tablist"]').getAttribute("data-strategy");
        const isRatioArea = strategy === "ratio-area";

        // Stage 1: ① 審題線索 OR ① 建立比例尺 (defaults to 原題圖; clicking a step card auto-exits 原題圖)
        const originalFigBtn = page.getByRole("button", { name: /^原題圖$/ });
        assert(
          (await originalFigBtn.getAttribute("aria-pressed")) === "true" &&
            (await page.locator(".lab-persistent-layer > g").count()) === 0,
          `[${label}] Expected clean 原題圖 (aria-pressed=true, 0 persistent marks) on initial load`,
        );
        const stage1Cards = isRatioArea
          ? page.locator('article[data-card-key^="r:"]')
          : page.locator('article[data-card-key^="t:"]');
        assert((await stage1Cards.count()) > 0, `[${label}] Missing Stage ① cards`);
        assert(
          (await page.locator('[data-testid="card-detail-drawer"]').count()) === 0,
          `[${label}] Detail drawer should be collapsed by default`,
        );

        await stage1Cards.first().click();
        assert(
          (await originalFigBtn.getAttribute("aria-pressed")) === "false",
          `[${label}] Clicking Stage ① card did not auto-exit 原題圖`,
        );
        assert(
          (await page.locator(".lab-hl-layer > *").count()) > 0,
          `[${label}] Selecting Stage ① card did not render .lab-hl-layer`,
        );
        assert(
          (await page.locator('article[data-card-locked="true"]').count()) === 1,
          `[${label}] Clicking Stage ① card did not lock focus`,
        );
        await page.getByTestId("lab-svg-callout").waitFor({ state: "visible" });

        if (label === labLabels[0]) {
          assert(
            (await page.locator('.lab-base-svg[data-spotlight-dim="true"]').count()) === 1,
            `[${label}] Expected Spotlight focus mode to dim base SVG on locked card`,
          );
          await page.getByTestId("lab-color-legend").waitFor({ state: "visible" });
          await page.getByTestId("card-step-next").click();
          await page.getByTestId("lab-svg-callout").waitFor({ state: "visible" });
          // Verify [詳] button expands and collapses detailed prose on demand
          await page.getByTestId("card-detail-toggle").first().click();
          await page.getByTestId("card-detail-drawer").first().waitFor({ state: "visible" });
          await page.getByTestId("card-detail-toggle").first().click();
          assert(
            (await page.locator('[data-testid="card-detail-drawer"]').count()) === 0,
            `[${label}] Expected [詳] toggle to collapse detail drawer`,
          );
          await page.getByTestId("lab-spotlight-toggle").click();
          assert(
            (await page.locator('.lab-base-svg[data-spotlight-dim="false"]').count()) === 1,
            `[${label}] Expected toggling Focus off to remove base SVG dim`,
          );
          await page.getByTestId("lab-spotlight-toggle").click();
        }
        if (label === "2017 P2 Q40") {
          // Strict anti-spoiler check: 22° and 48° must NOT appear in Stage ① Clues
          const stage1RightText = await page.locator('[data-lab-scroll-pane="true"]').innerText();
          const calloutText = await page.getByTestId("lab-svg-callout").textContent();
          assert(
            !/\b(?:22|48)\s*°/.test(stage1RightText) && !/\b(?:22|48)\s*°/.test(calloutText || ""),
            `[2017 P2 Q40] Stage ① leaked computed 22°/48°`,
          );
          await maybeScreenshot(page, screenshotDir, "pw-lab-2017-p2-q40-clues.png");
        }
        await assertPageHealth(page, `${label} Stage ①`);

        if (isRatioArea) {
          const goPropBtn = page.getByRole("button", { name: /進入 ② 面積傳遞推演/ });
          await goPropBtn.waitFor({ state: "visible" });
          await goPropBtn.click();
        } else {
          // Stage 2: ② 從所求倒推 (minimal 2-line reasoning cards + SVG Floating Callout Pill)
          await page.getByRole("tab", { name: /② 從所求倒推/ }).click();
          const backwardCards = page.locator('article[data-card-key^="b:"]');
          await backwardCards.first().waitFor({ state: "visible" });
          await backwardCards.first().click();
          await page.getByTestId("lab-svg-callout").waitFor({ state: "visible" });
          if (label === labLabels[0]) {
            // Verify zero purple (#7c3aed) derived highlights appear before Stage ③ Solve
            const purpleDerived = await page.locator('.lab-hl-layer [stroke="#7c3aed"]').count();
            assert(purpleDerived === 0, `[${label}] Unexpected purple derived stroke in Stage ②`);
            await maybeScreenshot(page, screenshotDir, "pw-lab-stage2-backward-callout.png");
          }
          for (let step = 0; step < 10; step += 1) {
            const nextLayerBtn = page.getByRole("button", { name: /再倒推一層/ }).first();
            if ((await nextLayerBtn.count()) === 0) break;
            await nextLayerBtn.click();
          }
          if (label === "2017 P2 Q40") {
            const stage2RightText = await page.locator('[data-lab-scroll-pane="true"]').innerText();
            assert(
              !/\b(?:22|48)\s*°/.test(stage2RightText),
              `[2017 P2 Q40] Stage ② Backwards leaked computed 22°/48°`,
            );
            await page.locator('article[data-card-key^="b:"]').last().click();
            await maybeScreenshot(page, screenshotDir, "pw-lab-2017-p2-q40-backward.png");
          }
          const goForwardBtn = page.getByRole("button", { name: /進入 ③ 順向計算/ });
          await goForwardBtn.waitFor({ state: "visible" });
          await assertPageHealth(page, `${label} Stage ② Backwards`);
          await goForwardBtn.click();
        }

        // Forward / Area Propagation stage (numeric answers officially revealed + cumulative pinning + SVG callout)
        await page.mouse.move(10, 10);
        const pinButtons = page.getByRole("button", { name: /^訂選數值$/ });
        await pinButtons.first().waitFor({ state: "visible" });
        const totalPinButtons = await pinButtons.count();
        assert(totalPinButtons >= 2, `[${label}] Expected >= 2 pin buttons in Stage ③, got ${totalPinButtons}`);

        const beforeCount = await page.locator(".lab-persistent-layer > g").count();
        await pinButtons.first().click();
        await page.mouse.move(10, 10);
        assert(
          (await page.getByRole("button", { name: /✓ 已留數值/ }).count()) === 1,
          `[${label}] Expected 1 pinned step after first click`,
        );
        const afterStep1 = await page.locator(".lab-persistent-layer > g").count();
        assert(
          afterStep1 > beforeCount,
          `[${label}] Expected persistent layer count to grow (${afterStep1} > ${beforeCount})`,
        );

        await page.getByRole("button", { name: /^訂選數值$/ }).first().click();
        await page.mouse.move(10, 10);
        assert(
          (await page.getByRole("button", { name: /✓ 已留數值/ }).count()) === 2,
          `[${label}] Expected 2 cumulatively pinned steps`,
        );
        const afterStep2 = await page.locator(".lab-persistent-layer > g").count();
        assert(
          afterStep2 > afterStep1,
          `[${label}] Expected persistent layer count to grow cumulatively (${afterStep2} > ${afterStep1})`,
        );
        await page.getByRole("button", { name: /清除全部訂選/ }).waitFor({ state: "visible" });
        await page.locator('article[data-card-key^="f:"]').last().click();
        await page.getByTestId("lab-svg-callout").waitFor({ state: "visible" });
        await assertPageHealth(page, `${label} Stage ③ Solve`);

        if (label === labLabels[0] || label === "2026 P2 Q18") {
          const reasonStrips = page.locator('[data-testid="card-proof-reasons"]');
          const stripCount = await reasonStrips.count();
          assert(stripCount > 0, `[${label}] Expected visible English geometry proof reason strips in ZH mode`);
          const stripText = await reasonStrips.first().innerText();
          assert(
            /(?:adj\.|vert\.|alt\.|corr\.|int\.|opp\.|ext\.|isos\.|equil\.|prop\.|cyclic|segment|semi-circle|sum of|equal heights|equal chords|equal arcs|radii|bisector|AAA|SAS|AAS|ASA|SSS|RHS|Pyth)/i.test(
              stripText,
            ),
            `[${label}] Expected official English proof abbreviation in strip, got: ${stripText}`,
          );

          await page.getByTestId("question-lang-en").click();
          assert(
            (await page.getByTestId("locale-en-q-zh-exp").getAttribute("aria-pressed")) === "true",
            `[${label}] Expected header 英題中解 to reflect active state`,
          );
          const zhForwardTabRe = isRatioArea ? /② 面積傳遞推演/ : /③ 順向計算/;
          const enForwardTabRe = isRatioArea ? /② Area Propagation/ : /③ Solve/;
          await page.getByText(/In the figure/i).first().waitFor({ state: "visible" });
          await page.getByRole("tab", { name: zhForwardTabRe }).waitFor({ state: "visible" });
          assert(
            (await reasonStrips.count()) > 0,
            `[${label}] Expected geometry proof reasons to remain visible in 英題中解 mode`,
          );
          await assertPageHealth(page, `${label} Stage ③ (en-q-zh-exp)`);

          await page.getByTestId("locale-en").click();
          await page.getByRole("tab", { name: enForwardTabRe }).waitFor({ state: "visible" });
          assert(
            (await page.locator('[data-testid="card-proof-reasons"]').count()) === 0,
            `[${label}] Expected no extra proof reason strip in full EN mode`,
          );

          await page.getByTestId("locale-zh").click();
          await page.getByRole("tab", { name: zhForwardTabRe }).waitFor({ state: "visible" });
        }

        const slug = SCREENSHOT_SLUGS.get(label);
        if (slug) {
          await maybeScreenshot(page, screenshotDir, `pw-lab-${slug}-forward.png`);
        }

        if (
          label === "2026 P2 Q38" ||
          label === "2025 P2 Q38" ||
          label === "2024 P2 Q38" ||
          label === "2023 P2 Q38" ||
          label === "2022 P2 Q38" ||
          label === "2021 P2 Q39" ||
          label === "2020 P2 Q39" ||
          label === "2019 P2 Q39" ||
          label === "2018 P2 Q39" ||
          label === "2016 P2 Q40" ||
          label === "2014 P2 Q41" ||
          label === "2013 P2 Q41" ||
          label === "2012 P2 Q41"
        ) {
          const labText = await page.locator("body").innerText();
          if (labText.includes("交錯弓形的圓周角")) altSegmentSeen = true;

          await page.getByRole("button", { name: /查看答案與評卷參考/ }).click();
          await page.getByText(/官方答案：/).waitFor({ state: "visible" });
          await assertPageHealth(page, `${label} official marking`);
          await page.getByRole("button", { name: /收起答案與評卷參考/ }).click();
        }
      }

        if (hasAltSegmentQuestion) {
          assert(altSegmentSeen, `Expected "交錯弓形的圓周角" in /lab walkthroughs`);
        }
      },
    );

    await recordCheck("/papers & /papers/2026/p2–2012/p2 bilingual bank + guided", async () => {
      await page.goto(`${baseUrl}/papers`, { waitUntil: "load" });
      await page.locator('[data-testid="bank-drawer-panel"][aria-hidden="true"]').waitFor({ state: "attached" });
      await page.locator('[data-testid="bank-pager-panel"][aria-hidden="true"]').waitFor({ state: "attached" });
      await assertDrawerAndStickyGeometry(page, {
        triggerTestId: "bank-drawer-trigger",
        checkSticky: false,
        context: "/papers",
      });
      await page.getByTestId("bank-drawer-trigger").click();
      await page.locator('[data-testid="bank-drawer-panel"][aria-hidden="false"]').waitFor({ state: "visible" });
      await page.locator('[data-testid="bank-drawer-panel"] h1', { hasText: "2012–2026" }).waitFor({ state: "visible" });
      await assertPageHealth(page, "/papers (drawer open)");
      await page.getByTestId("bank-drawer-close").click();
      await page.locator('[data-testid="bank-drawer-panel"][aria-hidden="true"]').waitFor({ state: "attached" });
      await assertPageHealth(page, "/papers");

      await page.goto(`${baseUrl}/papers/2026/p2#dse-2026-p2-q38`, { waitUntil: "load" });
      const guided2026 = page.locator("article#dse-2026-p2-q38.lab-wide-page");
      await guided2026.waitFor({ state: "visible" });
      await guided2026.locator(".lab-base-svg svg").waitFor({ state: "visible" });
      for (const tabName of [/① 審題線索/, /② 從所求倒推/, /③ 順向計算/]) {
        await guided2026.getByRole("tab", { name: tabName }).waitFor({ state: "visible" });
      }
      await assertPageHealth(page, "/papers/2026/p2#dse-2026-p2-q38");

      await page.locator('[data-testid="bank-drawer-panel"][aria-hidden="true"]').waitFor({ state: "attached" });
      await page.getByTestId("bank-drawer-trigger").click();
      await page.locator('[data-testid="bank-drawer-panel"][aria-hidden="false"]').waitFor({ state: "visible" });
      const q1Button = page.locator('[data-testid="bank-drawer-panel"] button', { hasText: /^Q1$/ });
      await q1Button.click();
      await page.locator('[data-testid="bank-drawer-panel"][aria-hidden="true"]').waitFor({ state: "attached" });
      await page.mouse.move(10, 10);
      await page.waitForTimeout(260);

      const q1Article = page.locator("article#dse-2026-p2-q1");
      await q1Article.waitFor({ state: "visible" });
      const zhText = (await q1Article.innerText()).trim();
      assert(/[\u4e00-\u9fff]/.test(zhText), `Expected Chinese stem for dse-2026-p2-q1, got: ${zhText}`);
      await maybeScreenshot(page, screenshotDir, "pw-papers-2026-p2-q1-zh.png");

      // Verify bottom auto-hide pager works smoothly and auto-hides on mouse leave
      await page.getByTestId("bank-pager-trigger").click();
      const bankPagerPanel = page.locator('[data-testid="bank-pager-panel"]');
      await page.locator('[data-testid="bank-pager-panel"][aria-hidden="false"]').waitFor({ state: "visible" });
      await bankPagerPanel.getByRole("button", { name: /下一題/ }).click();
      await page.locator("article#dse-2026-p2-q2").waitFor({ state: "visible" });
      await bankPagerPanel.getByRole("button", { name: /上一題/ }).click();
      await q1Article.waitFor({ state: "visible" });
      await page.mouse.move(10, 10);
      await page.locator('[data-testid="bank-pager-panel"][aria-hidden="true"]').waitFor({ state: "attached" });

      await page.getByTestId("locale-en-q-zh-exp").click();
      await page.waitForFunction(
        (prev) => {
          const el = document.querySelector("article#dse-2026-p2-q1");
          return Boolean(el && el.textContent && el.textContent.trim() !== prev && /[A-Za-z]{4,}/.test(el.textContent));
        },
        zhText,
      );
      await q1Article.getByRole("button", { name: /查看答案與評卷參考/ }).waitFor({ state: "visible" });
      await assertPageHealth(page, "/papers/2026/p2#dse-2026-p2-q1 (en-q-zh-exp)");

      await page.getByTestId("locale-en").click();
      await q1Article.getByRole("button", { name: /Show answer & marking scheme/ }).waitFor({ state: "visible" });
      await assertPageHealth(page, "/papers/2026/p2#dse-2026-p2-q1 (en)");

      await page.getByTestId("locale-zh").click();
      await q1Article.getByRole("button", { name: /查看答案與評卷參考/ }).click();
      await q1Article.getByText(/官方答案：/).waitFor({ state: "visible" });
      await assertPageHealth(page, "/papers/2026/p2#dse-2026-p2-q1 official marking");

      await page.goto(`${baseUrl}/papers/2025/p2#dse-2025-p2-q38`, { waitUntil: "load" });
      const guided2025 = page.locator("article#dse-2025-p2-q38.lab-wide-page");
      await guided2025.waitFor({ state: "visible" });
      await guided2025.getByRole("button", { name: /查看答案與評卷參考/ }).click();
      await guided2025.getByText(/官方答案：/).waitFor({ state: "visible" });
      const q38Text = await guided2025.innerText();
      assert(
        q38Text.includes("交錯弓形的圓周角"),
        `Expected "交錯弓形的圓周角" in dse-2025-p2-q38 marking scheme`,
      );
      assert(!q38Text.includes("弦切角"), `Unexpected "弦切角" in dse-2025-p2-q38`);
      await assertPageHealth(page, "/papers/2025/p2#dse-2025-p2-q38");

      await page.goto(`${baseUrl}/papers/2023/p1#dse-2023-p1-q8`, { waitUntil: "load" });
      const p1Q8 = page.locator("article#dse-2023-p1-q8");
      await p1Q8.waitFor({ state: "visible" });
      await page.getByTestId("locale-en-q-zh-exp").click();
      await p1Q8.locator("ol li").first().getByText(/Prove that/i).waitFor({ state: "visible" });
      await p1Q8.getByRole("button", { name: /查看答案與評卷參考/ }).first().click();
      const markingReasons = p1Q8.locator('[data-testid="marking-proof-reasons"]').first();
      await markingReasons.waitFor({ state: "visible" });
      const markingReasonText = await markingReasons.innerText();
      assert(
        /(?:alt\.|vert\.|AAA)/i.test(markingReasonText),
        `Expected English proof reason under Paper 1 marking step, got: ${markingReasonText}`,
      );
      await assertPageHealth(page, "/papers/2023/p1#dse-2023-p1-q8 (en-q-zh-exp)");
      await page.getByTestId("locale-zh").click();

      if (!smoke && !onlySet) {
        for (const [year, qid] of [
          [2024, "dse-2024-p2-q38"],
          [2023, "dse-2023-p2-q38"],
          [2022, "dse-2022-p2-q38"],
          [2021, "dse-2021-p2-q39"],
          [2020, "dse-2020-p2-q39"],
          [2019, "dse-2019-p2-q39"],
          [2018, "dse-2018-p2-q39"],
          [2017, "dse-2017-p2-q40"],
          [2016, "dse-2016-p2-q40"],
          [2015, "dse-2015-p2-q40"],
          [2014, "dse-2014-p2-q41"],
          [2013, "dse-2013-p2-q41"],
          [2012, "dse-2012-p2-q41"],
        ]) {
          await page.goto(`${baseUrl}/papers/${year}/p2#${qid}`, { waitUntil: "load" });
          const guidedCard = page.locator(`article#${qid}.lab-wide-page`);
          await guidedCard.waitFor({ state: "visible" });
          await guidedCard.locator(".lab-base-svg svg").waitFor({ state: "visible" });
          await assertPageHealth(page, `/papers/${year}/p2#${qid}`);
        }
      }
    });

    await recordCheck("/topics/cp-11 guided filter & rendering", async () => {
      await page.goto(`${baseUrl}/topics/cp-11`, { waitUntil: "load" });
      await page.locator('[data-testid="bank-drawer-panel"][aria-hidden="true"]').waitFor({ state: "attached" });
      await assertPageHealth(page, "/topics/cp-11");

      await page.getByTestId("bank-drawer-trigger").click();
      await page.locator('[data-testid="bank-drawer-panel"][aria-hidden="false"]').waitFor({ state: "visible" });
      const guidedFilter = page.locator('[data-testid="bank-drawer-panel"] button', { hasText: /^互動精講$/ });
      await guidedFilter.waitFor({ state: "visible" });
      await guidedFilter.click();
      await page.locator('[data-testid="bank-drawer-panel"]').getByText(/\b31\s*\//).waitFor({ state: "visible" });
      await page.getByTestId("bank-drawer-close").click();
      await page.locator('[data-testid="bank-drawer-panel"][aria-hidden="true"]').waitFor({ state: "attached" });
      await page.mouse.move(10, 10);
      await page.waitForTimeout(260);

      const guidedCard = page.locator("#bank article.lab-wide-page");
      await guidedCard.waitFor({ state: "visible" });
      await guidedCard.locator(".lab-base-svg svg").waitFor({ state: "visible" });
      // Switch to Stage ③ so the right Split-Pane has enough cards to verify
      // independent scrolling cleanly.
      await guidedCard.getByRole("tab", { name: /③ 順向計算/ }).click();
      await page.waitForTimeout(80);
      await assertDrawerAndStickyGeometry(page, {
        triggerTestId: "bank-drawer-trigger",
        checkSticky: true,
        context: "/topics/cp-11 (guided split-pane)",
      });
      await assertPageHealth(page, "/topics/cp-11 (guided filtered)");
      await maybeScreenshot(page, screenshotDir, "pw-topic-cp11-guided.png");
    });

    const failures = [];
    if (pageErrors.length > 0) failures.push(`Uncaught page errors:\n${pageErrors.join("\n")}`);
    if (badResponses.length > 0) failures.push(`Unexpected HTTP >= 400 responses:\n${badResponses.join("\n")}`);
    if (consoleErrors.length > 0) failures.push(`Console errors:\n${consoleErrors.join("\n")}`);
    assert(failures.length === 0, failures.join("\n\n"));

    console.log(`\nPlaywright verification passed [${modeLabel}] (${results.length}/${results.length} suites, 0 errors).`);
  } finally {
    await browser.close();
  }
}

async function main() {
  const { targetUrl, screenshotDir, smoke, onlySet } = parseArgs(process.argv.slice(2));
  let serverInfo = null;
  let effectiveUrl = targetUrl;

  try {
    if (!effectiveUrl) {
      const port = await getFreePort();
      effectiveUrl = `http://127.0.0.1:${port}`;
      console.log(`Starting local Next.js server (${onlySet ? "only" : smoke ? "smoke" : "full"}) at ${effectiveUrl} ...`);
      serverInfo = startLocalServer(port);
      try {
        await waitForServer(effectiveUrl, serverInfo.proc);
      } catch (err) {
        const stderr = serverInfo.getStderr();
        throw new Error(`${err.message}${stderr ? `\nServer stderr:\n${stderr}` : ""}`);
      }
    } else {
      console.log(`Running Playwright verification (${onlySet ? "only" : smoke ? "smoke" : "full"}) against ${effectiveUrl} ...`);
    }

    await runSuite(effectiveUrl, { screenshotDir, smoke, onlySet });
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
  console.error(`\nPlaywright verification FAILED:\n${err.stack || err.message}`);
  process.exit(1);
});
