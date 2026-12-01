import { today } from "./get-day";

const dayString = String(today()).padStart(2, "0");
const path = `solutions/${dayString}.ts`;

if (await Bun.file(path).exists()) {
  throw new Error(`${path} already exists`);
}

const template = `const input = await Bun.file("inputs/day${dayString}.txt").text()
const lines = input.trimEnd().split("\\n")

const part1 = (lines: string[]) => {
  return 0
}

const part2 = (lines: string[]) => {
  return 0
}

console.log("Day ${dayString}")
console.log("Part 1:", part1(lines))
console.log("Part 2:", part2(lines))
`;

await Bun.write(path, template);
console.log(`Created ${path}`);
