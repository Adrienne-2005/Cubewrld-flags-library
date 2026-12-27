// !NOTE:
// In const excludedFlags = new Set([]);
// This will serves as the reserve once the flag needs to be archived
// or excluding in the library set :)

import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const sourceDir = path.resolve(__dirname, '../library');
const flagsDir = path.resolve(__dirname, '../src/assets/optimized-flags');
const outputDir = path.resolve(__dirname, '../dist-library');
const outputFlagsDir = path.join(outputDir, 'cubewrld');

const excludedFlags = new Set([]);

await fs.mkdir(outputDir, { recursive: true });

await fs.rm(outputFlagsDir, {
  recursive: true,
  force: true
});

await fs.cp(flagsDir, outputFlagsDir, {
  recursive: true,
  filter: function (src) {
    return !excludedFlags.has(path.basename(src, '.svg'));
  }
});

const baseCSS = await fs.readFile(
  path.join(sourceDir, 'sample.css'), 'utf8'
);

const generatedCSS = await fs.readFile(
  path.join(sourceDir, 'flags.generated.css'), 'utf8'
);

const filteredCSS = generatedCSS.replace(
  /[^{}]+\{[^{}]*\}/g,
  function (rule) {
    const excluded = [...excludedFlags].some(function (flag) {
      return rule.includes(`/${flag}.svg`);
    });

    return excluded ? '' : rule;
  }
);

const updatedCSS = filteredCSS.replaceAll(
  '../src/assets/optimized-flags/', './cubewrld/'
);

const finalCSS = `${baseCSS}\n\n${updatedCSS}`;

await fs.writeFile(
  path.join(outputDir, 'cubewrld.css'),
  finalCSS,
  'utf8'
);
