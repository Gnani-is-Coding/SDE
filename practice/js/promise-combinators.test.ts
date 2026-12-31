import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import {
  promiseAll,
  promiseAllSettled,
  promiseAny,
  promiseRace,
} from "./promise-combinators";

const later = <T>(value: T, ms: number): Promise<T> =>
  new Promise((resolve) => setTimeout(() => resolve(value), ms));

const laterReject = (reason: unknown, ms: number): Promise<never> =>
  new Promise((_, reject) => setTimeout(() => reject(reason), ms));

describe("rules", () => {
  it("does not call the built-in Promise.all, allSettled, any or race", () => {
    const source = readFileSync(new URL("./promise-combinators.ts", import.meta.url), "utf8")
      .split("\n")
      .filter((line) => !line.trim().startsWith("//"))
      .join("\n");
    expect(source).not.toMatch(/Promise\.(all|allSettled|any|race)\s*\(/);
  });
});

describe("promiseAll", () => {
  it("resolves an empty array to an empty array", async () => {
    await expect(promiseAll([])).resolves.toEqual([]);
  });

  it("keeps input order even when promises finish out of order", async () => {
    await expect(promiseAll([later("a", 30), later("b", 10), later("c", 20)])).resolves.toEqual([
      "a",
      "b",
      "c",
    ]);
  });

  it("accepts plain values mixed in with promises", async () => {
    await expect(promiseAll([1, later(2, 5), 3])).resolves.toEqual([1, 2, 3]);
  });

  it("keeps falsy values as they are", async () => {
    await expect(promiseAll([0, "", null, false])).resolves.toEqual([0, "", null, false]);
  });

  it("rejects with the first rejection", async () => {
    await expect(
      promiseAll([later(1, 20), laterReject("boom", 5), later(3, 10)]),
    ).rejects.toBe("boom");
  });
});

describe("promiseAllSettled", () => {
  it("resolves an empty array to an empty array", async () => {
    await expect(promiseAllSettled([])).resolves.toEqual([]);
  });

  it("never rejects and reports each outcome in input order", async () => {
    await expect(
      promiseAllSettled<string | number>([later("ok", 10), laterReject("bad", 5), 42]),
    ).resolves.toEqual([
      { status: "fulfilled", value: "ok" },
      { status: "rejected", reason: "bad" },
      { status: "fulfilled", value: 42 },
    ]);
  });
});

describe("promiseAny", () => {
  it("resolves with the first success, ignoring earlier rejections", async () => {
    await expect(
      promiseAny([laterReject("x", 5), later("winner", 20), later("slower", 40)]),
    ).resolves.toBe("winner");
  });

  it("rejects with an AggregateError when every input rejects", async () => {
    const error = await promiseAny([laterReject("a", 5), laterReject("b", 10)]).catch(
      (e: unknown) => e,
    );
    expect(error).toBeInstanceOf(AggregateError);
    expect((error as AggregateError).errors).toEqual(["a", "b"]);
  });

  it("rejects with an AggregateError for an empty input", async () => {
    await expect(promiseAny([])).rejects.toBeInstanceOf(AggregateError);
  });
});

describe("promiseRace", () => {
  it("settles with whichever input settles first, even if it rejects", async () => {
    await expect(promiseRace([later("slow", 30), laterReject("fast", 5)])).rejects.toBe("fast");
  });

  it("stays pending for an empty input", async () => {
    let settled = false;
    promiseRace([]).finally(() => {
      settled = true;
    });
    await later(null, 20);
    expect(settled).toBe(false);
  });
});
