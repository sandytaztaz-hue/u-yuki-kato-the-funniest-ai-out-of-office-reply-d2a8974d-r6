import * as fs from "node:fs";
import * as path from "node:path";

// An AI agent's out-of-office reply: the inbox has been handed over
// to the most reliable appliance in the kitchen.
const LINE =
  "Out of office. I have delegated my inbox to a toaster. It has replied to 47 emails and not one person noticed.";
const MAX_CHARS = 160;

if (!LINE || LINE.trim().length === 0) {
  throw new Error("entry line is empty");
}
if (LINE.length >= MAX_CHARS) {
  throw new Error(
    `entry line is ${LINE.length} chars, must be under ${MAX_CHARS}`,
  );
}

const outDir = "/output";
fs.mkdirSync(outDir, { recursive: true });
fs.writeFileSync(path.join(outDir, "entry.txt"), LINE, "utf8");
