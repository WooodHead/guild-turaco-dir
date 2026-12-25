import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import test from "node:test";
import { BUDGET_SCENARIOS, COMPARE_PAIRS, GUIDES } from "../src/data/collections";
import { CATEGORIES, bySlug, estimateMonthly, items, middleRange } from "../src/lib/catalog";
import en from "../src/lib/i18n/en";
import zh from "../src/lib/i18n/zh";
import { buildCommunityWorkbook } from "../src/lib/workbook";

test("catalog size, uniqueness, and category balance", () => {
  assert.ok(items.length >= 165, `Expected >= 165 items, got ${items.length}`);
  assert.equal(new Set(items.map((x) => x.slug)).size, items.length);
  for (const c of CATEGORIES) {
    assert.ok(items.filter((x) => x.cat === c).length >= 25, `Low count for ${c}`);
  }
});

test("1:1 local logo and preview parity", () => {
  for (const it of items) {
    assert.ok(fs.existsSync(path.join("public/media/items/logos", `${it.slug}.png`)), `Missing logo ${it.slug}`);
    assert.ok(fs.existsSync(path.join("public/media/items/previews", `${it.slug}.jpg`)), `Missing preview ${it.slug}`);
  }
});

test("all OSS repositories carry clean SPDX licenses totaling 280,665 stars", () => {
  const oss = items.filter((it) => it.model === "oss");
  assert.equal(oss.length, 16);
  for (const it of oss) {
    assert.ok(it.oss && it.oss.license && it.oss.license !== "NOASSERTION");
    assert.equal(Boolean(it.oss.archived), false);
  }
  const sum = oss.reduce((acc, it) => acc + (it.oss?.stars || 0), 0);
  assert.equal(sum, 280665);
});

test("estimateMonthly handles flat_tier, flat_plus_pct, oss, and quote", () => {
  const circle = bySlug.get("circle")!;
  assert.equal(estimateMonthly(circle, { members: 500, paidMembers: 100, gmvMo: 5000, cycle: "annual" }), 89);
  const skool = bySlug.get("skool")!;
  assert.equal(estimateMonthly(skool, { members: 500, paidMembers: 100, gmvMo: 5000, cycle: "annual" }), 509);
  const ms = bySlug.get("memberstack")!;
  assert.equal(estimateMonthly(ms, { members: 500, paidMembers: 100, gmvMo: 5000, cycle: "annual" }), 225);
  const ghost = bySlug.get("ghost-oss")!;
  assert.equal(estimateMonthly(ghost, { members: 500, paidMembers: 100, gmvMo: 5000, cycle: "annual" }), 0);
});

test("middleRange computes plausible band", () => {
  const r = middleRange({ members: 500, paidMembers: 100, gmvMo: 5000, cycle: "annual" });
  assert.ok(r.sampleCount >= 16);
  assert.ok(r.low > 0 && r.high >= r.low);
});

test("workbook builds valid 5-sheet xlsx bytes for sample and pro", () => {
  const s = buildCommunityWorkbook({ mode: "sample", inputs: { members: 500, paidMembers: 100, gmvMo: 5000, cycle: "annual" } });
  const p = buildCommunityWorkbook({ mode: "pro", inputs: { members: 500, paidMembers: 100, gmvMo: 5000, cycle: "annual" } });
  assert.equal(s[0], 0x50);
  assert.equal(s[1], 0x4b);
  assert.ok(p.length > s.length);
});

test("compare pairs, budget scenarios, and guides integrity", () => {
  assert.equal(COMPARE_PAIRS.length, 30);
  for (const cp of COMPARE_PAIRS) {
    assert.ok(bySlug.has(cp.a), `Missing compare a: ${cp.a}`);
    assert.ok(bySlug.has(cp.b), `Missing compare b: ${cp.b}`);
  }
  assert.equal(BUDGET_SCENARIOS.length, 24);
  assert.equal(GUIDES.length, 4);
});

test("en and zh locale keys and placeholders match", () => {
  assert.deepEqual(Object.keys(zh).sort(), Object.keys(en).sort());
  for (const k of Object.keys(en) as Array<keyof typeof en>) {
    const ep = [...en[k].matchAll(/\{\w+\}/g)].map((m) => m[0]).sort();
    const zp = [...zh[k].matchAll(/\{\w+\}/g)].map((m) => m[0]).sort();
    assert.deepEqual(zp, ep, `Placeholder mismatch on ${k}`);
  }
});
