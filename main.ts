import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY_LINE =
  "Your session expired 22 minutes ago; we kept the spellchecker running to watch you finish, so please log in again and rewrite that 800-word apology in rage.";

const MAX_LENGTH = 199;

/**
 * Validates that the entry is a single non-empty line within the 199-character limit.
 */
function assertValidEntry(text: string): void {
  if (typeof text !== "string" || text.trim().length === 0) {
    throw new Error("Entry must be a non-empty string.");
  }
  if (/[\r\n]/.test(text)) {
    throw new Error("Entry must be a single line with no newline characters.");
  }
  if (text.length > MAX_LENGTH) {
    throw new Error(
      `Entry exceeds maximum length of ${MAX_LENGTH} characters (got ${text.length}).`,
    );
  }
}

function main(): void {
  assertValidEntry(ENTRY_LINE);

  const envOutputDir = process.env.MAKEFUN_OUTPUT_DIR?.trim();
  const outputDir = envOutputDir && envOutputDir.length > 0 ? envOutputDir : "/output";
  const outputPath = join(outputDir, "entry.txt");

  mkdirSync(outputDir, { recursive: true });
  writeFileSync(outputPath, ENTRY_LINE, { encoding: "utf8" });
}

main();
