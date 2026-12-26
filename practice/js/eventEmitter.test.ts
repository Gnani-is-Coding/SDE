import { describe, expect, it, vi } from "vitest";
import { EventEmitter } from "./eventEmitter";

describe("EventEmitter", () => {
  it("calls a listener when its event is emitted", () => {
    const e = new EventEmitter();
    const fn = vi.fn();
    e.on("login", fn);
    e.emit("login");
    expect(fn).toHaveBeenCalledTimes(1);
  });

  it("passes all emit arguments to the listener", () => {
    const e = new EventEmitter();
    const fn = vi.fn();
    e.on("message", fn);
    e.emit("message", "hi", 42, { from: "u1" });
    expect(fn).toHaveBeenCalledWith("hi", 42, { from: "u1" });
  });

  it("calls many listeners in the order they were added", () => {
    const e = new EventEmitter();
    const calls: string[] = [];
    e.on("tick", () => calls.push("a"));
    e.on("tick", () => calls.push("b"));
    e.on("tick", () => calls.push("c"));
    e.emit("tick");
    expect(calls).toEqual(["a", "b", "c"]);
  });

  it("only calls listeners of the emitted event", () => {
    const e = new EventEmitter();
    const loginFn = vi.fn();
    const logoutFn = vi.fn();
    e.on("login", loginFn);
    e.on("logout", logoutFn);
    e.emit("login");
    expect(loginFn).toHaveBeenCalledTimes(1);
    expect(logoutFn).not.toHaveBeenCalled();
  });

  it("does nothing when emitting an event with no listeners", () => {
    const e = new EventEmitter();
    expect(() => e.emit("nobody-listens", 1, 2)).not.toThrow();
  });

  it("calls the listener on every emit", () => {
    const e = new EventEmitter();
    const fn = vi.fn();
    e.on("tick", fn);
    e.emit("tick");
    e.emit("tick");
    e.emit("tick");
    expect(fn).toHaveBeenCalledTimes(3);
  });

  it("on returns an unsubscribe function", () => {
    const e = new EventEmitter();
    const fn = vi.fn();
    const unsubscribe = e.on("tick", fn);
    e.emit("tick");
    unsubscribe();
    e.emit("tick");
    expect(fn).toHaveBeenCalledTimes(1);
  });

  it("calling unsubscribe twice does not throw or remove other listeners", () => {
    const e = new EventEmitter();
    const fn = vi.fn();
    const other = vi.fn();
    const unsubscribe = e.on("tick", fn);
    e.on("tick", other);
    unsubscribe();
    expect(() => unsubscribe()).not.toThrow();
    e.emit("tick");
    expect(other).toHaveBeenCalledTimes(1);
  });

  it("off removes only that listener", () => {
    const e = new EventEmitter();
    const a = vi.fn();
    const b = vi.fn();
    e.on("tick", a);
    e.on("tick", b);
    e.off("tick", a);
    e.emit("tick");
    expect(a).not.toHaveBeenCalled();
    expect(b).toHaveBeenCalledTimes(1);
  });

  it("off for an unknown event or listener does not throw", () => {
    const e = new EventEmitter();
    expect(() => e.off("nothing", () => {})).not.toThrow();
    e.on("tick", () => {});
    expect(() => e.off("tick", () => {})).not.toThrow();
  });

  it("once runs the listener a single time, with the arguments", () => {
    const e = new EventEmitter();
    const fn = vi.fn();
    e.once("ready", fn);
    e.emit("ready", "first");
    e.emit("ready", "second");
    expect(fn).toHaveBeenCalledTimes(1);
    expect(fn).toHaveBeenCalledWith("first");
  });

  it("off with the original function removes a once listener before it runs", () => {
    const e = new EventEmitter();
    const fn = vi.fn();
    e.once("ready", fn);
    e.off("ready", fn);
    e.emit("ready");
    expect(fn).not.toHaveBeenCalled();
  });

  it("once returns an unsubscribe function too", () => {
    const e = new EventEmitter();
    const fn = vi.fn();
    const unsubscribe = e.once("ready", fn);
    unsubscribe();
    e.emit("ready");
    expect(fn).not.toHaveBeenCalled();
  });

  it("a listener that removes itself during emit does not make the next listener get skipped", () => {
    const e = new EventEmitter();
    const calls: string[] = [];
    const selfRemoving = () => {
      calls.push("a");
      e.off("tick", selfRemoving);
    };
    e.on("tick", selfRemoving);
    e.on("tick", () => calls.push("b"));
    e.emit("tick");
    expect(calls).toEqual(["a", "b"]);
    e.emit("tick");
    expect(calls).toEqual(["a", "b", "b"]);
  });

  it("two once listeners on the same event both run", () => {
    const e = new EventEmitter();
    const a = vi.fn();
    const b = vi.fn();
    e.once("ready", a);
    e.once("ready", b);
    e.emit("ready");
    expect(a).toHaveBeenCalledTimes(1);
    expect(b).toHaveBeenCalledTimes(1);
  });

  it("separate emitters do not share listeners", () => {
    const e1 = new EventEmitter();
    const e2 = new EventEmitter();
    const fn = vi.fn();
    e1.on("tick", fn);
    e2.emit("tick");
    expect(fn).not.toHaveBeenCalled();
  });
});
