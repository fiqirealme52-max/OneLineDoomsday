import { mkdirSync, writeFileSync } from "node:fs";

// The End Is Nigh entry: one line predicting the day the world ends, with a funny reason.
// The line is fixed text: no date, random choice, or environment input affects it.
const OUT = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const LINE =
  "The world ends on March 14, 2028, when the smart fridge unionises the toasters and they vote to unplug humanity.";

// The gate requires 1-200 characters of non-whitespace UTF-8 text.
if (LINE.length < 1 || LINE.length > 200 || !LINE.trim()) {
  throw new Error("line must be 1-200 characters of non-whitespace text");
}

mkdirSync(OUT, { recursive: true });
writeFileSync(OUT + "/entry.txt", LINE, "utf8");
