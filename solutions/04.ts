import { sum } from "./shared";

const input = await Bun.file("inputs/day04.txt").text();
const lines = input.trimEnd().split("\n");

const allSameInstruction = (instructions: string[]) =>
  new Set(instructions.filter((instr) => instr !== "?")).size <= 1;

const getMinimumInstructions = (barcode: string): number => {
  for (
    let minInstructions = 1;
    minInstructions <= barcode.length;
    minInstructions += 1
  ) {
    const groups = Object.groupBy(barcode, (_c, i) => i % minInstructions);
    if (Object.values(groups).every((inst) => allSameInstruction(inst!))) {
      return minInstructions;
    }
  }
  throw new Error(
    `Didn't reach minimum instructions (this shouldn't happen) barcode: ${barcode}`,
  );
};

const part1 = (lines: string[]) => sum(lines.map(getMinimumInstructions));

const part2 = (lines: string[]) =>
  getMinimumInstructions(lines.reduce((a, b) => a + b));

console.log("Day 04");
console.log("Part 1:", part1(lines));
console.log("Part 2:", part2(lines));
