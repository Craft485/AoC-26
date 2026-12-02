import { readFile } from "node:fs/promises";

export async function readInputFile() {
  const fileContents = await readFile("input.txt", { encoding: "utf-8" });
  return fileContents.trim().replaceAll("\r", "") as string;
}
