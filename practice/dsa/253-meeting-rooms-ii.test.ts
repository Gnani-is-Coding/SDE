import { describe, expect, it } from "vitest";
import { minMeetingRooms } from "./253-meeting-rooms-ii";

describe("253 meeting rooms II", () => {
  it("classic example", () => expect(minMeetingRooms([[0, 30], [5, 10], [15, 20]])).toBe(2));
  it("no overlap", () => expect(minMeetingRooms([[7, 10], [2, 4]])).toBe(1));
  it("no meetings", () => expect(minMeetingRooms([])).toBe(0));
  it("single meeting", () => expect(minMeetingRooms([[1, 5]])).toBe(1));
  it("end equals next start reuses the room", () => expect(minMeetingRooms([[1, 5], [5, 10], [10, 15]])).toBe(1));
  it("all overlap", () => expect(minMeetingRooms([[1, 10], [2, 9], [3, 8], [4, 7]])).toBe(4));
  it("same start times", () => expect(minMeetingRooms([[1, 4], [1, 4], [1, 4]])).toBe(3));
  it("unsorted input", () => expect(minMeetingRooms([[15, 20], [0, 30], [5, 10]])).toBe(2));
  it("nested meetings", () => expect(minMeetingRooms([[1, 100], [10, 20], [30, 40], [50, 60]])).toBe(2));
  it("rooms freed then reused", () => expect(minMeetingRooms([[1, 3], [2, 4], [3, 5], [4, 6]])).toBe(2));
  it("large input", () => {
    const back2back = Array.from({ length: 50_000 }, (_, i): [number, number] => [i, i + 1]);
    expect(minMeetingRooms(back2back)).toBe(1);
  });
});
