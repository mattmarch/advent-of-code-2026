const input = await Bun.file("inputs/day02.txt").text();
const instructions = input.trimEnd();

const order = "roygbv";

const getFinalPosition = (instructions: string[]) => {
  let position = 0;
  for (const instruction of instructions) {
    const nextIndex = order.indexOf(instruction);
    const currentIndex = position % 6;
    const stepsTaken =
      nextIndex > currentIndex
        ? nextIndex - currentIndex
        : 6 + nextIndex - currentIndex;
    position += stepsTaken;
  }
  return position;
};

const part1 = (instructions: string) => getFinalPosition([...instructions]);

const part2 = (instructions: string) => {
  const optimalOrder = "rvbgyo";
  const sortedInstructions = [...instructions].toSorted(
    (a, b) => optimalOrder.indexOf(a) - optimalOrder.indexOf(b),
  );
  return getFinalPosition(sortedInstructions);
};

console.log("Day 02");
console.log("Part 1:", part1(instructions));
console.log("Part 2:", part2(instructions));
