// Minimal type declarations for the parts of `bun:test` that the unit tests use.
//
// `bun-types` is installed as a dev dependency (it brings in the `@types/node`
// that Next.js needs), but tsconfig.json does not list it in `types`, so its
// `bun:test` declarations are not loaded. `tsc --noEmit` therefore needs these
// declarations to type-check files under tests/unit. Bun provides the real
// implementation at run time. Add a matcher here before using it in a test.

declare module "bun:test" {
  interface Matchers {
    not: Matchers;
    toBe(expected: unknown): void;
    toEqual(expected: unknown): void;
    toStrictEqual(expected: unknown): void;
    toBeNull(): void;
    toBeDefined(): void;
    toBeUndefined(): void;
    toBeTruthy(): void;
    toBeFalsy(): void;
    toContain(expected: unknown): void;
    toMatch(expected: string | RegExp): void;
    toHaveLength(expected: number): void;
    toBeGreaterThan(expected: number): void;
    toBeGreaterThanOrEqual(expected: number): void;
    toBeLessThan(expected: number): void;
    toBeLessThanOrEqual(expected: number): void;
    toThrow(expected?: string | RegExp): void;
  }

  export function expect(actual: unknown, message?: string): Matchers;
  export function describe(name: string, fn: () => void): void;
  export function test(name: string, fn: () => void | Promise<void>): void;
  export const it: typeof test;
  export function beforeAll(fn: () => void | Promise<void>): void;
  export function afterAll(fn: () => void | Promise<void>): void;
  export function beforeEach(fn: () => void | Promise<void>): void;
  export function afterEach(fn: () => void | Promise<void>): void;
}
