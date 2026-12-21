// Commercial snapshot and forbidden-values test (task WS0-01).
//
// Owner decision (docs/upgrade/00-architecture-brief.md §A.5): the per-finding
// rates, the engagement models and the billing, verification, retest and
// minimum-fee wording are frozen. This test hard-codes the expected values so
// that any drift during the 2.0 restructure fails the build. It also makes
// sure the superseded rate card from commit a4bd7dc ($3,500 / $300 / $15,600 /
// the $1,500 "minimal hourly effort" floor) never comes back.
//
// Source of truth for the expected values: docs/upgrade/01-repository-audit.md
// §6.3. Change an expectation here only with written owner approval.

import { describe, expect, test } from "bun:test";
import { readdirSync, readFileSync, statSync } from "node:fs";
import { join, relative } from "node:path";
import { fileURLToPath } from "node:url";

import {
  MINIMUM_ENGAGEMENT_FEE,
  PRICING,
  SEVERITY_ORDER,
  formatCurrency,
  type Severity,
} from "../../src/lib/pricing";

const REPO_ROOT = fileURLToPath(new URL("../..", import.meta.url));
const SRC_DIR = join(REPO_ROOT, "src");
const SOURCE_EXTENSIONS = [".ts", ".tsx", ".js", ".jsx", ".mjs", ".css", ".md", ".mdx", ".json"];

interface SourceFile {
  path: string;
  /** File contents with every run of whitespace collapsed to one space. */
  normalised: string;
}

function collectSourceFiles(dir: string): SourceFile[] {
  const files: SourceFile[] = [];
  for (const name of readdirSync(dir)) {
    const full = join(dir, name);
    if (statSync(full).isDirectory()) {
      files.push(...collectSourceFiles(full));
    } else if (SOURCE_EXTENSIONS.some((ext) => name.endsWith(ext))) {
      files.push({
        path: relative(REPO_ROOT, full),
        normalised: normalise(readFileSync(full, "utf8")),
      });
    }
  }
  return files;
}

// JSX text is often wrapped over several source lines. Collapsing whitespace
// lets a verbatim sentence match no matter how it is line-wrapped.
function normalise(text: string): string {
  return text.replace(/\s+/g, " ");
}

const SOURCE_FILES = collectSourceFiles(SRC_DIR);

function filesContaining(phrase: string): string[] {
  const needle = normalise(phrase);
  return SOURCE_FILES.filter((f) => f.normalised.includes(needle)).map((f) => f.path);
}

// Same arithmetic as the pricing estimator: sum of count x rate per severity.
function estimateTotal(counts: Record<Severity, number>): number {
  return SEVERITY_ORDER.reduce((sum, sev) => sum + counts[sev] * PRICING[sev].rate, 0);
}

describe("pricing rates (frozen, src/lib/pricing.ts)", () => {
  const EXPECTED: Record<Severity, { label: string; rate: number; defaultCount: number; min: number; max: number }> = {
    critical: { label: "Critical", rate: 1800, defaultCount: 1, min: 0, max: 20 },
    high: { label: "High", rate: 1400, defaultCount: 3, min: 0, max: 30 },
    medium: { label: "Medium", rate: 800, defaultCount: 5, min: 0, max: 50 },
    low: { label: "Low", rate: 200, defaultCount: 4, min: 0, max: 50 },
  };

  test("severity order is critical, high, medium, low", () => {
    expect(SEVERITY_ORDER).toEqual(["critical", "high", "medium", "low"]);
    expect(Object.keys(PRICING).sort()).toEqual(["critical", "high", "low", "medium"]);
  });

  for (const sev of ["critical", "high", "medium", "low"] as const) {
    test(`${sev}: label, rate, defaultCount, min and max are unchanged`, () => {
      const actual = PRICING[sev];
      expect({
        label: actual.label,
        rate: actual.rate,
        defaultCount: actual.defaultCount,
        min: actual.min,
        max: actual.max,
      }).toEqual(EXPECTED[sev]);
    });
  }

  test("MINIMUM_ENGAGEMENT_FEE is null (no published floor)", () => {
    expect(MINIMUM_ENGAGEMENT_FEE).toBeNull();
  });
});

describe("currency formatting and estimator totals", () => {
  test("formatCurrency renders each rate as the site shows it", () => {
    expect(formatCurrency(1800)).toBe("1,800");
    expect(`$${formatCurrency(PRICING.critical.rate)}`).toBe("$1,800");
    expect(`$${formatCurrency(PRICING.high.rate)}`).toBe("$1,400");
    expect(`$${formatCurrency(PRICING.medium.rate)}`).toBe("$800");
    expect(`$${formatCurrency(PRICING.low.rate)}`).toBe("$200");
  });

  test("estimator labels read 'Severity · $rate/finding'", () => {
    const labels = SEVERITY_ORDER.map(
      (sev) => `${PRICING[sev].label} · $${formatCurrency(PRICING[sev].rate)}/finding`,
    );
    expect(labels).toEqual([
      "Critical · $1,800/finding",
      "High · $1,400/finding",
      "Medium · $800/finding",
      "Low · $200/finding",
    ]);
  });

  test("default estimate is $10,800", () => {
    const counts = {
      critical: PRICING.critical.defaultCount,
      high: PRICING.high.defaultCount,
      medium: PRICING.medium.defaultCount,
      low: PRICING.low.defaultCount,
    };
    expect(estimateTotal(counts)).toBe(10800);
    expect(`$${formatCurrency(estimateTotal(counts))}`).toBe("$10,800");
  });

  test("all-maximum estimate is $128,000", () => {
    const counts = {
      critical: PRICING.critical.max,
      high: PRICING.high.max,
      medium: PRICING.medium.max,
      low: PRICING.low.max,
    };
    expect(estimateTotal(counts)).toBe(128000);
    expect(`$${formatCurrency(estimateTotal(counts))}`).toBe("$128,000");
  });

  test("all-zero estimate is $0", () => {
    const counts = {
      critical: PRICING.critical.min,
      high: PRICING.high.min,
      medium: PRICING.medium.min,
      low: PRICING.low.min,
    };
    expect(estimateTotal(counts)).toBe(0);
    expect(`$${formatCurrency(estimateTotal(counts))}`).toBe("$0");
  });
});

// Verbatim strings from audit §6.3 that must exist somewhere in src/.
// "Most Popular" is deliberately absent: owner decision 00 §A.5 removes it.
const VERBATIM: Record<string, string[]> = {
  "engagement model names": [
    "Standard Security Testing",
    "Hybrid Security Testing",
    "Offensive Security Testing",
  ],
  // Sentence case since 2026-12-21 (owner-approved label styling); wording unchanged.
  "engagement model badges": ["Enterprise grade", "Best value", "Adversary simulation"],
  "engagement model descriptions": [
    "Full-cycle security testing with transparent pricing after a scope walkthrough. Suitable for well-defined applications and enterprise-grade systems.",
    "Outcome-based assessment. You pay for verified vulnerabilities - each one independently reviewed and reproduced by BlockSecBrain before it becomes a billable finding.",
    "Combines external attacker simulation with insider insights. Flexible post-assessment billing for mature applications needing deeper privilege and business-logic validation.",
  ],
  "Standard features": [
    "Full test planning, execution, and reporting",
    "Covers OWASP Top 10 and SANS 25",
    "Custom business-logic flaw testing",
    "Transparent pricing after scope walkthrough",
    "Ideal for enterprise-grade systems",
  ],
  "Hybrid features": [
    "Pay per verified, reproduced finding",
    "Web, mobile, API, and infrastructure testing",
    "Source code and wildcard domain coverage",
    "Scalable to any budget or team size",
    "Post-remediation retest as a separate, discounted engagement",
  ],
  "Offensive features": [
    "External attacker simulation",
    "Internal logic validation",
    "Deep privilege escalation testing",
    "Flexible post-assessment billing",
    "Ideal for mature, complex applications",
  ],
  "engagement model CTAs": ["Request Scope", "Start Hybrid Assessment", "Discuss Advanced Testing"],
  "Hybrid billing": [
    "You pay for verified vulnerabilities, priced per severity. A vulnerability becomes billable only after BlockSecBrain has independently reviewed it, reproduced it, and documented proof-of-concept evidence - unreproducible or duplicate issues are never charged. If no verified vulnerabilities are found, you pay only the agreed minimum engagement fee, which is set in writing during scoping before testing begins.",
  ],
  "verified definition": [
    "A finding is verified only when it has been independently reproduced by BlockSecBrain against the agreed scope and documented with proof-of-concept evidence and a severity rating. Scanner output, theoretical issues, duplicates, and findings we cannot reproduce do not qualify and are never billed.",
  ],
  retest: [
    "Retesting is a separate, discounted engagement rather than part of the original fee - the rate is agreed in writing during scoping, with no hidden charges. We don't impose a time limit on when you can request it, because patching timelines vary.",
  ],
  "minimum-fee copy": [
    "Per-finding rates are shown above. Hybrid engagements also carry a minimum fee covering scoping, testing and reporting - it is confirmed in writing during scoping, before any testing begins, and it is what you pay if no findings meet the verified criteria. Ask for it on the first call; we will not start work without it agreed.",
    "if no findings meet the verified criteria you pay only the minimum engagement fee agreed in writing during scoping",
  ],
  "cost confirmation": ["Cost is confirmed in writing at the end of this stage, before any testing begins."],
  "researcher independence": [
    "Researchers are not compensated based on the number or severity of vulnerabilities they report.",
  ],
  "billing assurances": [
    "Every submitted vulnerability is independently reviewed and validated by BlockSecBrain before it becomes a verified finding.",
    "Scanner output, duplicates, theoretical issues, and anything we cannot reproduce never become billable findings.",
  ],
  "start times": [
    "Most engagements start within 1-2 weeks of a signed scope. For critical situations, we can begin within 24-48 hours.",
  ],
  "estimator intro": [
    "Adjust the expected finding counts to estimate your Hybrid engagement cost. You pay only for vulnerabilities that BlockSecBrain has independently reviewed and reproduced.",
  ],
  "estimator total label": ["USD · illustrative"],
};

describe("verbatim commercial wording is present in src/", () => {
  for (const [group, phrases] of Object.entries(VERBATIM)) {
    for (const phrase of phrases) {
      test(`${group}: "${phrase.slice(0, 60)}${phrase.length > 60 ? "…" : ""}"`, () => {
        expect(filesContaining(phrase).length, `missing verbatim text: ${phrase}`).toBeGreaterThan(0);
      });
    }
  }
});

// Superseded values from the a4bd7dc rate card. Each pattern is narrow enough
// not to hit unrelated numbers (for example the kill chain's STEP_MS = 1500).
const FORBIDDEN: { name: string; pattern: RegExp }[] = [
  { name: "3,500 (old critical rate)", pattern: /3,500/ },
  { name: "$3500 without comma", pattern: /\$\s*3500\b/ },
  { name: "3500 as a rate or price value", pattern: /\b(?:rate|critical|price|cost|fee)\b\W{0,12}3500\b/i },
  { name: "$300 (old low rate)", pattern: /\$\s*300(?![\d,])/ },
  { name: "300 per finding", pattern: /\b300\s*(?:\/|per)\s*finding/i },
  { name: "300 as a rate value", pattern: /\b(?:rate|low)\b\s*[:=]\s*300\b/i },
  { name: "15,600 (old estimate)", pattern: /15,?600/ },
  { name: "baseEffort", pattern: /baseEffort/ },
  { name: "minimal hourly effort", pattern: /minimal\s+hourly\s+effort/i },
  { name: "hourly effort floor", pattern: /hourly\s+effort/i },
  { name: "$1,500 floor", pattern: /\$\s*1,?500\b/ },
  { name: "1,500 with comma", pattern: /\b1,500\b/ },
  { name: "1500 next to floor wording", pattern: /(?:floor|minimum|grand)[^\n]{0,40}\b1,?500\b|\b1,?500\b[^\n]{0,40}floor/i },
];

describe("superseded commercial values are absent from src/", () => {
  for (const { name, pattern } of FORBIDDEN) {
    test(`forbidden: ${name}`, () => {
      const hits = SOURCE_FILES.filter((f) => pattern.test(f.normalised)).map((f) => f.path);
      expect(hits, `forbidden value "${name}" found in: ${hits.join(", ")}`).toEqual([]);
    });
  }
});
