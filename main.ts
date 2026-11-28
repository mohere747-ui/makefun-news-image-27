// The broadsheet poster is copied byte-for-byte to the grader's output.
const { copyFileSync, mkdirSync } = require('node:fs');
const { join } = require('node:path');

const repositoryRoot = __dirname;
const source = join(repositoryRoot, 'entry.png');

const outputDir = process.env.MAKEFUN_OUTPUT_DIR || '/output';
const destination = join(outputDir, 'entry.png');

mkdirSync(outputDir, { recursive: true });
copyFileSync(source, destination);

console.log(`source: ${source}`);
console.log(`destination: ${destination}`);
