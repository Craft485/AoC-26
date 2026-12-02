import { readInputFile } from "../utils";

const TEST_CASE = `57
57
55
57
76
78
57
45
43
78
43
76
43
78
57
45
57
76
43
43
76`;

async function main() {
  const rawData = await readInputFile();
  const values = rawData.trim().replaceAll(/\r/g, "").split("\n").map(Number);
  const counts = values.reduce((dict, curr) => {
    dict[curr] = (dict[curr] ?? 0) + 1;
    return dict;
  }, {} as { [key: number]: number });

  const countsArray = Array.from(Object.entries(counts));
  countsArray.sort((a, b) => b[1] - a[1]);

  const result = countsArray.slice(0, 3).reduce((total, curr) => total * parseInt(curr[0]), 1);
  console.info(`Found result: ${result}`);
}

main();
