// Brand geometry test (task WS0-09).
//
// The LogoMark component must render exactly the paths in public/logo-mark.svg,
// so the logo can never be redrawn by accident.

import { describe, expect, test } from "bun:test";
import { readFileSync } from "node:fs";
import { join } from "node:path";
import { fileURLToPath } from "node:url";

import { LOGO_MARK_PATHS } from "../../src/components/brand/logo-mark";

const ROOT = fileURLToPath(new URL("../..", import.meta.url));

describe("logo mark", () => {
  test("component paths equal public/logo-mark.svg byte for byte", () => {
    const svg = readFileSync(join(ROOT, "public/logo-mark.svg"), "utf8");
    const fromFile = [...svg.matchAll(/<path d="([^"]+)"/g)].map((m) => m[1]);
    expect(fromFile.length).toBe(4);
    expect([...LOGO_MARK_PATHS]).toEqual(fromFile);
  });

  test("raster brand assets exist with the stated sizes", () => {
    const size = (file: string) => {
      const buf = readFileSync(join(ROOT, "public", file));
      // PNG IHDR: width and height are big-endian uint32 at bytes 16 and 20.
      expect(buf.subarray(1, 4).toString("ascii")).toBe("PNG");
      return [buf.readUInt32BE(16), buf.readUInt32BE(20)];
    };
    expect(size("brand/logo-512.png")).toEqual([512, 512]);
    expect(size("apple-touch-icon.png")).toEqual([180, 180]);
  });
});
