import {test, expect} from "bun:test";
import {part1, part2} from "./solution.ts";

test("part1", () => {
    expect(part1("abc")).toBe(3);
});

test("part2", () => {
    expect(part2("Hello, World!")).toBe(13);
});