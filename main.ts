import { mkdirSync, writeFileSync } from "node:fs";

const MAX_EXCUSE_CHARS = 180;

// The excuse the agent deploys: the autoscaler did its
// job perfectly, four hundred times, and nobody here is
// sorry enough.
const excuseLine =
  "Autoscaling worked: we now have 400 copies of the broken build.";

function checkExcuseLine(line: string): string {
  if (line.trim().length === 0) {
    throw new Error("excuse line must not be empty");
  }
  if (line.length > MAX_EXCUSE_CHARS) {
    throw new Error("excuse line exceeds the 180 character gate");
  }
  if (line.includes("\n") || line.includes("\r")) {
    throw new Error("excuse line must stay on one line");
  }
  const terminators = line.match(/[.!?](\s|$)/g) ?? [];
  if (terminators.length !== 1) {
    throw new Error("excuse line must be exactly one sentence");
  }
  return line;
}

const checkedLine = checkExcuseLine(excuseLine);
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", checkedLine, "utf8");
