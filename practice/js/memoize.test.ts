import { describe, expect, it, vi } from "vitest";
import { memoize } from "./memoize";

describe("memoize", () => {
  it("returns the result of fn", () => {
    const m = memoize((a: number, b: number) => a + b);
    expect(m(2, 3)).toBe(5);
  });

  it("calls fn only once for the same arguments", () => {
    const fn = vi.fn((n: number) => n * 2);
    const m = memoize(fn);
    expect(m(4)).toBe(8);
    expect(m(4)).toBe(8);
    expect(m(4)).toBe(8);
    expect(fn).toHaveBeenCalledTimes(1);
  });

  it("calls fn again for different arguments", () => {
    const fn = vi.fn((n: number) => n * 2);
    const m = memoize(fn);
    m(1);
    m(2);
    m(1);
    expect(fn).toHaveBeenCalledTimes(2);
  });

  it("treats argument order as different keys", () => {
    const fn = vi.fn((a: number, b: number) => a - b);
    const m = memoize(fn);
    expect(m(5, 2)).toBe(3);
    expect(m(2, 5)).toBe(-3);
    expect(fn).toHaveBeenCalledTimes(2);
  });

  it("does not mix up the number 1 and the string '1'", () => {
    const fn = vi.fn((x: number | string) => typeof x);
    const m = memoize(fn);
    expect(m(1)).toBe("number");
    expect(m("1")).toBe("string");
    expect(fn).toHaveBeenCalledTimes(2);
  });

  it("works with zero arguments", () => {
    const fn = vi.fn(() => 42);
    const m = memoize(fn);
    expect(m()).toBe(42);
    expect(m()).toBe(42);
    expect(fn).toHaveBeenCalledTimes(1);
  });

  it("counts a stored undefined as a hit", () => {
    const fn = vi.fn((_n: number) => undefined);
    const m = memoize(fn);
    m(1);
    m(1);
    expect(fn).toHaveBeenCalledTimes(1);
  });

  it("counts other falsy results (0, '', null, false) as hits", () => {
    const results = [0, "", null, false] as const;
    for (const value of results) {
      const fn = vi.fn(() => value);
      const m = memoize(fn);
      expect(m()).toBe(value);
      expect(m()).toBe(value);
      expect(fn).toHaveBeenCalledTimes(1);
    }
  });

  it("uses keyFn to build the cache key", () => {
    const fn = vi.fn((user: { id: number; name: string }) => user.name.toUpperCase());
    const m = memoize(fn, (user) => String(user.id));
    expect(m({ id: 1, name: "priya" })).toBe("PRIYA");
    expect(m({ id: 1, name: "someone else" })).toBe("PRIYA");
    expect(fn).toHaveBeenCalledTimes(1);
  });

  it("keeps separate caches for separate memoized functions", () => {
    const fn = vi.fn((n: number) => n);
    const a = memoize(fn);
    const b = memoize(fn);
    a(1);
    b(1);
    expect(fn).toHaveBeenCalledTimes(2);
  });

  it("reuses the same promise for an async fn that resolves", async () => {
    const fn = vi.fn(async (id: number) => ({ id }));
    const m = memoize(fn);
    const first = m(7);
    const second = m(7);
    expect(second).toBe(first);
    await expect(first).resolves.toEqual({ id: 7 });
    expect(fn).toHaveBeenCalledTimes(1);
  });

  it("does not keep a rejected promise in the cache, so the next call retries", async () => {
    let attempt = 0;
    const fn = vi.fn(async (_id: number) => {
      attempt++;
      if (attempt === 1) throw new Error("network down");
      return "ok";
    });
    const m = memoize(fn);
    await expect(m(1)).rejects.toThrow("network down");
    await expect(m(1)).resolves.toBe("ok");
    expect(fn).toHaveBeenCalledTimes(2);
  });
});
