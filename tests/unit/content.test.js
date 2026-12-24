import { readFileSync, readdirSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { DEPT_TR, ROLE_TR } from "../../src/features/directory/directoryI18n.js";
import { DEPTS } from "../../src/features/directory/staffData.js";
import { FACILITY_DESC } from "../../src/features/facilities/facilityData.js";
import { PANO_SCENES } from "../../src/features/map/panoScenes.js";
import { generateRedeemCode } from "../../src/features/rewards/redeemCode.js";
import { I18N, createTranslator } from "../../src/i18n/index.js";
import { PALETTES, resolveTheme } from "../../src/theme/theme.js";

const source = readdirSync("src", { recursive: true })
  .filter(f => f.endsWith(".jsx"))
  .map(f => readFileSync(`src/${f}`, "utf8"))
  .join("\n");

describe("translations", () => {
  it.each(["ms", "zh"])("%s has exactly the English keys", (lang) => {
    expect(Object.keys(I18N[lang]).sort()).toEqual(Object.keys(I18N.en).sort());
  });

  it.each(["ms", "zh"])("%s keeps the same {placeholders}", (lang) => {
    const holes = (s) => (s.match(/\{\w+\}/g) || []).sort();
    for (const key in I18N.en) expect(holes(I18N[lang][key]), key).toEqual(holes(I18N.en[key]));
  });

  it("defines every key the screens use", () => {
    const used = new Set([...source.matchAll(/\bt\("(\w+)"\)/g)].map(m => m[1]));
    expect(used.size).toBeGreaterThan(200);
    expect([...used].filter(k => !(k in I18N.en))).toEqual([]);
  });

  it("falls back to English for an unknown language, then to the key", () => {
    expect(createTranslator("fr")("skip")).toBe("Skip");
    expect(createTranslator("en")("nope")).toBe("nope");
  });

  it("translates directory names and facility descriptions in both languages", () => {
    for (const entry of [...Object.values(DEPT_TR), ...Object.values(ROLE_TR)]) {
      expect(entry.ms && entry.zh).toBeTruthy();
    }
    for (const entry of Object.values(FACILITY_DESC)) {
      expect(entry.en && entry.ms && entry.zh).toBeTruthy();
    }
  });
});

describe("static data", () => {
  it("has well-formed staff emails, unique within a department", () => {
    for (const { name, staff } of DEPTS) {
      const emails = staff.map(s => s.email);
      for (const email of emails) expect(email).toMatch(/^[\w.-]+@[\w.-]+\.edu\.my$/);
      expect(new Set(emails).size, name).toBe(emails.length);
    }
  });

  it("links every 360 hotspot to a real scene", () => {
    for (const s of Object.values(PANO_SCENES)) {
      for (const h of s.hotspots) expect(PANO_SCENES).toHaveProperty(h.to);
    }
  });

  it("uses only icons that exist", () => {
    const defined = new Set([...source.matchAll(/case "([\w-]+)"/g)].map(m => m[1]));
    const used = [...source.matchAll(/<Icon name="([\w-]+)"/g)].map(m => m[1]);
    expect([...new Set(used)].filter(n => !defined.has(n))).toEqual([]);
  });
});

it("resolves every palette in light, dark and colour-blind modes", () => {
  for (const key in PALETTES) {
    for (const [dark, cb] of [[false, false], [true, false], [false, true], [true, true]]) {
      const theme = resolveTheme(key, dark, cb);
      expect(Object.entries(theme).filter(([, v]) => v === undefined), key).toEqual([]);
      if (cb) expect(theme.available).not.toBe(theme.occupied);
    }
  }
});

it("generates unambiguous, varied redemption codes", () => {
  const codes = Array.from({ length: 200 }, generateRedeemCode);
  for (const c of codes) expect(c).toMatch(/^SN-[A-HJ-NP-Z2-9]{6}$/);
  expect(new Set(codes).size).toBe(200);
});
