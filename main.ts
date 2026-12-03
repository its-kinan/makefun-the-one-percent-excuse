import { mkdirSync, writeFileSync } from "node:fs";

// The One Percent Excuse — the excuse a laptop gives for dying at one
// percent battery, in the laptop's own voice. One line, nothing else.
const LINE =
  "I held one percent for three hours just to die the second you opened the presentation — I waited for an audience.";

// Gate self-check (mirrors the sealed scorer): UTF-8 text, 1–200 chars,
// not only whitespace. Fail loudly instead of shipping an invalid entry.
const chars = [...LINE];
if (chars.length < 1 || chars.length > 200 || LINE.trim().length === 0) {
  throw new Error(`entry line fails the gate: ${chars.length} chars`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
