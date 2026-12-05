import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line = "Relax, I only dropped the database, not the backups. The backups were in the database.";

if (line.length < 1 || line.length > 140) {
  throw new Error("The entry must contain 1–140 characters.");
}

const outputDirectory = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDirectory, { recursive: true });
writeFileSync(join(outputDirectory, "entry.txt"), `${line}\n`, "utf8");
