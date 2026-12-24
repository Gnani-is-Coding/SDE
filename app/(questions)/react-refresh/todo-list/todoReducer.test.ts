import { describe, expect, it } from "vitest";
import { todoReducer, type Todo } from "./todoReducer";

const milk: Todo = { id: "1", text: "Buy milk", done: false };
const gym: Todo = { id: "2", text: "Gym", done: true };
const start: readonly Todo[] = Object.freeze([milk, gym]);

describe("todoReducer", () => {
  it("adds a todo at the end, not done", () => {
    expect(todoReducer(start, { type: "add", id: "3", text: "Read" })).toEqual([
      milk,
      gym,
      { id: "3", text: "Read", done: false },
    ]);
  });

  it("trims text on add and ignores blank text", () => {
    expect(todoReducer([], { type: "add", id: "3", text: "  Read  " })).toEqual([
      { id: "3", text: "Read", done: false },
    ]);
    expect(todoReducer(start, { type: "add", id: "3", text: "   " })).toEqual(start);
  });

  it("toggles only the matching todo", () => {
    expect(todoReducer(start, { type: "toggle", id: "1" })).toEqual([{ ...milk, done: true }, gym]);
  });

  it("edits text, and ignores a blank edit", () => {
    expect(todoReducer(start, { type: "edit", id: "2", text: "Gym at 7" })).toEqual([
      milk,
      { ...gym, text: "Gym at 7" },
    ]);
    expect(todoReducer(start, { type: "edit", id: "2", text: " " })).toEqual(start);
  });

  it("deletes the matching todo", () => {
    expect(todoReducer(start, { type: "delete", id: "1" })).toEqual([gym]);
  });

  it("clears done todos", () => {
    expect(todoReducer(start, { type: "clearDone" })).toEqual([milk]);
  });

  it("leaves state equal when the id does not exist", () => {
    expect(todoReducer(start, { type: "toggle", id: "99" })).toEqual(start);
    expect(todoReducer(start, { type: "delete", id: "99" })).toEqual(start);
  });

  it("never mutates the old state or its todos", () => {
    const next = todoReducer(start, { type: "toggle", id: "1" });
    expect(next).not.toBe(start);
    expect(next[0]).not.toBe(milk);
    expect(milk.done).toBe(false);
    expect(next[1]).toBe(gym);
  });
});
