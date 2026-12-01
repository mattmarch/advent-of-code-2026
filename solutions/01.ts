import { countBy, sortBy, take, takeRight, toPairs } from "lodash";

const input = await Bun.file("inputs/day01.txt").text();
const lines = input.trimEnd().split("\n");

const idsByMostCommon = (lines: string[]) => {
  const counts = toPairs(countBy(lines));
  const orderedCounts = sortBy(counts, (pair) => -pair[1]);
  return orderedCounts.map((pair) => Number(pair[0]));
};

const part1 = (lines: string[]) => {
  const top3 = take(idsByMostCommon(lines), 3);
  return top3.reduce((a, b) => a * b);
};

const part2 = (lines: string[]) => {
  const bottom3 = takeRight(idsByMostCommon(lines), 3);
  return bottom3.reduce((a, b) => a * b);
};

console.log("Day 01");
console.log("Part 1:", part1(lines));
console.log("Part 2:", part2(lines));
