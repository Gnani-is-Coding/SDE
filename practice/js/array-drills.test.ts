import { describe, expect, it } from "vitest";
import {
  activeNamesInPune,
  activeOlderThan25,
  byId,
  groupByCity,
  names,
  totalAge,
  users,
} from "./array-drills";

describe("array drills", () => {
  it("names", () => {
    expect(names(users)).toEqual(["Asha", "Ravi", "Meena", "Kiran"]);
    expect(names([])).toEqual([]);
  });

  it("activeOlderThan25", () => {
    expect(activeOlderThan25(users).map((u) => u.id)).toEqual([3, 4]);
  });

  it("totalAge", () => {
    expect(totalAge(users)).toBe(118);
    expect(totalAge([])).toBe(0);
  });

  it("groupByCity", () => {
    const grouped = groupByCity(users);
    expect(Object.keys(grouped).sort()).toEqual(["Delhi", "Hyderabad", "Pune"]);
    expect(grouped.Pune.map((u) => u.id)).toEqual([1, 3]);
  });

  it("byId", () => {
    expect(byId(users)[3].name).toBe("Meena");
  });

  it("activeNamesInPune", () => {
    expect(activeNamesInPune(users)).toEqual(["Asha", "Meena"]);
  });
});
