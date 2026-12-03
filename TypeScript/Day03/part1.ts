import { readInputFile } from "../utils";

type Cell = "#" | ".";

const TEST_CASE = `#####
#####
#####
#####
#####`;

async function main() {
  const rawData = await readInputFile();
  const grid = rawData.split("\n").map(row => row.split("")) as Cell[][];
  let numberOfSquares = 0;

  for (let i = 0; i < grid.length; i++) {
    for (let j = 0; j < grid[i].length; j++) {
      const cell = grid[i][j];
      if (cell === "#") {
        const dimLimit = Math.min(grid.length - i, grid[i].length - j);
        for (let k = 1; k < dimLimit; k++) {
          if (grid[i][j + k] === ".") { // Top right
            continue;
          }
          if (grid[i + k][j] === ".") {// Bottom left
            continue;
          }
          if (grid[i + k][j + k] === ".") { // Bottom right
            continue;
          }
          numberOfSquares++;
        }
      }
    }
  }

  console.info(`Found ${numberOfSquares} squares`);
}

main()
