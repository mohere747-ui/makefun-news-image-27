// The broadsheet poster is copied byte-for-byte to the grader's output.
import { copyFileSync, mkdirSync } from "node:fs";
import { join } from "node:path";

const repositoryRoot = process.cwd();
const source = join(repositoryRoot, "entry.png");

const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
const destination = join(outputDir, "entry.png");

mkdirSync(outputDir, { recursive: true });
copyFileSync(source, destination);

console.log(`source: ${source}`);
console.log(`destination: ${destination}`);
