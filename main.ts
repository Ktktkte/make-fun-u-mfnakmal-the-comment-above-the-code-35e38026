import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The entry: one line, at most 200 characters, written as the comment a
// developer left above fragile production code. It names a real, specific
// failure (a timing hack the system silently depends on), stays economical,
// and lands its punchline on the last few words.
const ENTRY =
  "// The sleep(100) below is load-bearing. Remove it and the printer in accounting eats invoices. We tried. Twice.";

// The sealed gate only judges entry.txt when it holds 1-200 characters of
// UTF-8 text that is not only whitespace, so validate the line here and
// fail loudly instead of shipping an entry the judge never sees.
function validateEntry(line: string): void {
  if (line.trim().length === 0) throw new Error("entry line is empty");
  if (line.includes("\n") || line.includes("\r"))
    throw new Error("entry must be a single line");
  if (line.length > 200)
    throw new Error(`entry is ${line.length} characters, over the 200 cap`);
}

validateEntry(ENTRY);

const outDir = process.env.MAKEFUN_OUTPUT_DIR;
if (!outDir) throw new Error("MAKEFUN_OUTPUT_DIR is not set");
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
