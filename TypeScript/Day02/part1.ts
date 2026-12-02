import { readInputFile } from "../utils";

type Step = keyof typeof WAYPOINTS;

const TEST_CASE = `obbvb`;
const WAYPOINTS = {
  "r": 0,
  "o": 1,
  "y": 2,
  "g": 3,
  "b": 4,
  "v": 5,
};

async function main() {
  const rawData = await readInputFile();
  const steps: Step[] = rawData.split("") as Step[];
  let currentPosition: Step = "r";
  let distanceTravelled = 0;

  for (const step of steps) {
    const currentPositionIndex = WAYPOINTS[currentPosition];
    const stepIndex = WAYPOINTS[step];

    if (stepIndex > currentPositionIndex) {
      distanceTravelled += stepIndex - currentPositionIndex;
    } else {
      distanceTravelled += 6 - (currentPositionIndex - stepIndex);
    }
    currentPosition = step;
  }

  console.info(`Total distance: ${distanceTravelled}`);
}

main()
