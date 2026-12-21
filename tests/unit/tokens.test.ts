// Design token contrast test (task WS0-07).
//
// Reads the token values from src/app/globals.css and checks every contrast
// pair that docs/upgrade/04-design-system.md §3 lists, using the WCAG 2.x
// relative-luminance formula. If a token value changes, this test shows whether
// the new value still meets the rule.

import { describe, expect, test } from "bun:test";
import { readdirSync, readFileSync, statSync } from "node:fs";
import { join } from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = fileURLToPath(new URL("../..", import.meta.url));
const css = readFileSync(join(ROOT, "src/app/globals.css"), "utf8");

function luminance(hex: string): number {
  const n = parseInt(hex.slice(1), 16);
  const channels = [(n >> 16) & 255, (n >> 8) & 255, n & 255].map((v) => {
    const c = v / 255;
    return c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
  });
  return 0.2126 * channels[0] + 0.7152 * channels[1] + 0.0722 * channels[2];
}

function contrast(a: string, b: string): number {
  const [hi, lo] = [luminance(a), luminance(b)].sort((x, y) => y - x);
  return (hi + 0.05) / (lo + 0.05);
}

// Two scopes: :root is the charcoal page theme, .theme-navy the darker bands (hero, footer, CTA).
function block(selector: string): string {
  const i = css.indexOf(`${selector} {`);
  if (i < 0) throw new Error(`${selector} block not found`);
  return css.slice(i, css.indexOf("\n}", i));
}
const SCOPES = { page: block(":root"), band: block(".theme-navy") } as const;

function tok(scope: keyof typeof SCOPES, name: string): string {
  const m = SCOPES[scope].match(new RegExp(`--${name}:\\s*(#[0-9a-fA-F]{6})\\b`));
  if (!m) throw new Error(`token --${name} not found as a hex value in ${scope}`);
  return m[1].toLowerCase();
}

const SURFACES = ["bg-0", "bg-1", "bg-2", "bg-3", "brand-wash"];

describe("token values (charcoal and steel, owner choice 2026-12-21)", () => {
  const expected: Record<"page" | "band", Record<string, string>> = {
    page: {
      "bg-0": "#17191d", "bg-1": "#1d2025", "bg-2": "#24272d", "bg-3": "#121417",
      "brand-wash": "#1e2633", "line-1": "#31353c", "control-edge": "#727a86",
      "fg-0": "#eceef1", "fg-1": "#b5bac2", "fg-2": "#969ca7",
      brand: "#8db4e8", "brand-hi": "#b4d0f5", "brand-ink": "#0d1420",
      "sev-critical": "#ff5d5a", "sev-high": "#ff721b", "sev-medium": "#e6ad00", "sev-low": "#00b6be",
    },
    band: {
      "bg-0": "#101215", "bg-1": "#15171b", "bg-2": "#1b1e22", "bg-3": "#0c0d10",
      "brand-wash": "#1e2633", "line-1": "#2a2d33", "control-edge": "#727a86",
      "fg-0": "#eceef1", "fg-1": "#b5bac2", "fg-2": "#969ca7",
      brand: "#8db4e8", "brand-hi": "#b4d0f5", "brand-ink": "#0d1420",
      "sev-critical": "#ff5d5a", "sev-high": "#ff721b", "sev-medium": "#e6ad00", "sev-low": "#00b6be",
    },
  };
  for (const scope of ["page", "band"] as const) {
    for (const [name, hex] of Object.entries(expected[scope])) {
      test(`${scope} --${name} is ${hex}`, () => expect(tok(scope, name)).toBe(hex));
    }
  }
});

for (const scope of ["page", "band"] as const) {
  const t = (n: string) => tok(scope, n);
  describe(`${scope}: text pairs meet WCAG AA 4.5:1 on every surface`, () => {
    const TEXT = [
      "fg-0", "fg-1", "fg-2", "brand", "brand-hi", "trace", "verified", "danger",
      "sev-critical", "sev-high", "sev-medium", "sev-low",
    ];
    for (const fg of TEXT) {
      for (const bg of SURFACES) {
        test(`${fg} on ${bg}`, () => {
          expect(contrast(t(fg), t(bg))).toBeGreaterThanOrEqual(4.5);
        });
      }
    }
    test("brand-ink on brand (primary button)", () => {
      expect(contrast(t("brand-ink"), t("brand"))).toBeGreaterThanOrEqual(4.5);
    });
    test("brand-ink on brand-hi (primary hover)", () => {
      expect(contrast(t("brand-ink"), t("brand-hi"))).toBeGreaterThanOrEqual(4.5);
    });
    test("fg-0 on selection", () => {
      expect(contrast(t("fg-0"), t("selection"))).toBeGreaterThanOrEqual(4.5);
    });
  });

  describe(`${scope}: non-text pairs meet WCAG 1.4.11 3:1`, () => {
    for (const el of ["control-edge", "brand-hi", "brand", "focus"]) {
      for (const bg of ["bg-0", "bg-1", "bg-2", "bg-3"]) {
        test(`${el} vs ${bg}`, () => {
          expect(contrast(t(el), t(bg))).toBeGreaterThanOrEqual(3);
        });
      }
    }
  });
}

describe("single token source", () => {
  test("no raw hex colours in src outside globals.css", () => {
    const hits: string[] = [];
    const walk = (dir: string) => {
      for (const name of readdirSync(dir)) {
        const p = join(dir, name);
        if (statSync(p).isDirectory()) walk(p);
        else if (/\.(tsx?|css)$/.test(name) && !p.endsWith("globals.css")) {
          const text = readFileSync(p, "utf8");
          for (const m of text.matchAll(/#[0-9a-fA-F]{6}\b|#[0-9a-fA-F]{3}\b(?![\w-])/g)) {
            hits.push(`${p}: ${m[0]}`);
          }
        }
      }
    };
    walk(join(ROOT, "src"));
    // JSON-LD and metadata may carry the theme colour as data; list exceptions here explicitly.
    expect(hits).toEqual([]);
  });

  test("one theme mechanism: no dark: variant, navy bands via .theme-navy", () => {
    expect(css).not.toMatch(/@custom-variant\s+dark/);
    expect(css).toMatch(/\.theme-navy \{/);
  });

  test("global reduced-motion rule exists", () => {
    expect(css).toMatch(/@media \(prefers-reduced-motion: reduce\)/);
  });
});
