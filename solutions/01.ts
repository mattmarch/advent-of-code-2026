import { product } from "./shared";

const input = await Bun.file("inputs/day01.txt").text();
const lines = input.trimEnd().split("\n").map(Number);

const idsByMostCommon = (lines: number[]) =>
  [...Map.groupBy(lines, (l) => l)]
    .toSorted(([, a], [, b]) => b.length - a.length)
    .map(([id]) => id);

const part1 = (lines: number[]) => {
  const top3 = idsByMostCommon(lines).slice(0, 3);
  return product(top3);
};

const part2 = (lines: number[]) => {
  const bottom3 = idsByMostCommon(lines).slice(-3);
  return product(bottom3);
};

console.log("Day 01");
console.log("Part 1:", part1(lines));
console.log("Part 2:", part2(lines));
