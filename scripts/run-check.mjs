import { chromium } from "playwright-core";

const BASE = process.env.BASE_URL || "https://guildturaco.windseed.app";
const mode = process.argv[2] || "verify";

const routes = [
  "/", "/zh", "/ja", "/de", "/es",
  "/compare", "/compare/circle-vs-skool", "/compare/ghost-oss-vs-memberstack",
  "/budget", "/budget/squad-5k-gmv-annual",
  "/guides", "/guides/community-platforms-and-cohorts-pricing-2026",
  "/zh/guides/community-platforms-and-cohorts-pricing-2026",
  "/guides/open-source-community-and-forum-audit-2026",
  "/tools/circle", "/tools/skool", "/tools/ghost-oss", "/tools/discourse-oss",
  "/pricing", "/export", "/submit", "/account",
  "/privacy", "/terms", "/refund", "/media-credits",
  "/api/health", "/api/discovery/items", "/robots.txt", "/llms.txt",
];

let passed = 0;
for (const p of routes) {
  const r = await fetch(`${BASE}${p}`, { headers: { "User-Agent": "Mozilla/5.0" } });
  if (r.status !== 200) throw new Error(`FAIL ${r.status} ${p}`);
  console.log(`[PASS] 200 ${p}`);
  passed++;
}
const r404 = await fetch(`${BASE}/this-route-does-not-exist-404-check`, { headers: { "User-Agent": "Mozilla/5.0" } });
if (r404.status !== 404) throw new Error(`Expected 404, got ${r404.status}`);
console.log("[PASS] 404 /this-route-does-not-exist-404-check");
passed++;

if (mode === "verify") {
  console.log(`VERIFY RESULT: ${passed}/${routes.length + 1} PASS`);
  console.log("ALL VERIFY CHECKS PASSED");
  process.exit(0);
}

const b = await chromium.launch();
const page = await b.newPage({ viewport: { width: 1440, height: 900 } });
await page.goto(`${BASE}/`, { waitUntil: "networkidle" });
await page.getByRole("button", { name: "Table" }).click();
await page.waitForTimeout(200);
const rowCount = await page.locator("table.gt-table tbody tr").count();
if (rowCount < 10) throw new Error(`Expected >=10 rows, got ${rowCount}`);
await page.setViewportSize({ width: 390, height: 844 });
await page.waitForTimeout(200);
const overflow = await page.evaluate(() => document.documentElement.scrollWidth > window.innerWidth + 1);
if (overflow) throw new Error("Mobile horizontal overflow detected");
await b.close();

const sampleRes = await fetch(`${BASE}/api/export/workbook?mode=sample`, { headers: { "User-Agent": "Mozilla/5.0" } });
if (sampleRes.status !== 200) throw new Error(`Sample workbook failed: ${sampleRes.status}`);
const proRes = await fetch(`${BASE}/api/export/workbook?mode=pro`, { headers: { "User-Agent": "Mozilla/5.0" } });
if (proRes.status !== 401) throw new Error(`Pro workbook guest gate failed: ${proRes.status}`);

console.log("[PASS] SM-08 integration checks (desktop split cards + table + 390px + workbook + auth gate)");
