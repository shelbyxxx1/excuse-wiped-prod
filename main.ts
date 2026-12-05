import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line = "Relax, I only dropped the database, not the backups. The backups were in the database.";

const characterCount = Array.from(line).length;
if (
  characterCount < 1 ||
  characterCount > 140 ||
  line.trim().length === 0 ||
  /[\r\n\u2028\u2029]/u.test(line)
) {
  throw new Error("The entry must be one nonblank line of 1–140 characters.");
}

const outputDirectory = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
if (outputDirectory.length === 0) {
  throw new Error("MAKEFUN_OUTPUT_DIR must not be empty.");
}

mkdirSync(outputDirectory, { recursive: true });
writeFileSync(join(outputDirectory, "entry.txt"), `${line}\n`, "utf8");
