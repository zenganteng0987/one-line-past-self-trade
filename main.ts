import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "Past me, don't put $800 into that dog coin at 2 a.m. — by morning it's worth $40 and you'll be explaining it to yourself for a year.";

const MAX_LENGTH = 280;

function validateLine(line: string): void {
  if (line.length === 0) {
    throw new Error("entry line must not be empty");
  }
  if (line.length > MAX_LENGTH) {
    throw new Error(
      `entry line is ${line.length} characters, over the ${MAX_LENGTH} limit`,
    );
  }
  if (line.includes("\n") || line.includes("\r")) {
    throw new Error("entry line must be a single line without newlines");
  }
  if (line !== line.trim()) {
    throw new Error("entry line must not start or end with whitespace");
  }
}

try {
  validateLine(LINE);
} catch (err) {
  console.error(`invalid entry line: ${(err as Error).message}`);
  process.exit(1);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
