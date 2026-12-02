import { today } from "./get-day";

const session = process.env.AOC_SESSION;
if (!session) {
  throw new Error("No AOC_SESSION env var");
}

const day = today();

const path = `inputs/day${String(day).padStart(2, "0")}.txt`;

if (await Bun.file(path).exists()) {
  throw new Error(`${path} already exists`);
}

const res = await fetch(`https://adventofcode.com/2026/day/${day}/input`, {
  headers: { Cookie: `session=${session}` },
});

if (!res.ok) {
  throw new Error(`Failed ${res.status} ${await res.text()}`);
}

await Bun.write(path, await res.text());
console.log(`Saved ${path}`);
