import { sum } from "./shared";

type Coord = [number, number];

const input = await Bun.file("inputs/day03.txt").text();
const lines = input.trimEnd().split("\n");

const getCoordsInLine = (line: string, y: number): Coord[] =>
  [...line]
    .map((c, x) => [c, x] as const)
    .filter(([c]) => c == "#")
    .map(([, x]) => [x, y]);

const getCoords = (lines: string[]) =>
  lines.flatMap((l, y) => getCoordsInLine(l, y));

const countFromCorner = ([x, y]: Coord, map: Set<string>, gridSize: number) => {
  const maxSize = Math.min(gridSize - x, gridSize - y);
  let total = 0;
  for (let size = 1; size < maxSize; size += 1) {
    const otherCorners: Coord[] = [
      [x + size, y],
      [x, y + size],
      [x + size, y + size],
    ];
    if (otherCorners.every((c) => map.has(JSON.stringify(c)))) {
      total += 1;
    }
  }
  return total;
};

const part1 = (lines: string[]) => {
  const size = lines.length;
  const coords = getCoords(lines);
  const map = new Set(coords.map((c) => JSON.stringify(c)));
  return sum(coords.map((c) => countFromCorner(c, map, size)));
};

const countRotatedFromCorner = (
  [x, y]: Coord,
  map: Set<string>,
  gridSize: number,
) => {
  const maxSize = gridSize;
  let total = 0;
  for (let size = 1; size < maxSize; size += 1) {
    for (let rotation = 0; rotation < size; rotation += 1) {
      const otherCorners: Coord[] = [
        [x + size - rotation, y + rotation],
        [x - rotation, y + size - rotation],
        [x + size - 2 * rotation, y + size],
      ];
      if (otherCorners.every((c) => map.has(JSON.stringify(c)))) {
        total += 1;
      }
    }
  }
  return total;
};

const part2 = (lines: string[]) => {
  const size = lines.length;
  const coords = getCoords(lines);
  const map = new Set(coords.map((c) => JSON.stringify(c)));
  return sum(coords.map((c) => countRotatedFromCorner(c, map, size)));
};

const easyDemo = [".#...", "....#", ".....", "#....", "...#."];

const demo = [
  "....#..",
  ".......",
  "#......",
  ".......",
  "......#",
  ".......",
  "..#....",
];

const demo2 = ["#.###", ".##.#", "##.##", ".#.#.", ".##.#"];

console.log("Day 03");
console.log("Part 1:", part1(lines));
console.log("Part 2:", part2(lines));
