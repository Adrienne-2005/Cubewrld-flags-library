import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const sourceDir = path.resolve(__dirname, '../library');
const flagsDir = path.resolve(__dirname, '../src/assets/optimized-flags');
const outputDir = path.resolve(__dirname, '../dist-library');
const outputFlagsDir = path.join(outputDir, 'flags');

await fs.mkdir(outputDir, { recursive: true });
await fs.cp(flagsDir, outputFlagsDir, {
  recursive: true
});

const baseCSS = await fs.readFile(
  path.join(sourceDir, 'sample.css'), 'utf8'
);

const generatedCSS = await fs.readFile(
  path.join(sourceDir, 'flags.generated.css'), 'utf8'
);

const updatedCSS = generatedCSS.replaceAll(
  '../src/assets/optimized-flags/', './flags/'
);

const finalCSS = `${baseCSS}\n\n${updatedCSS}`;

await fs.writeFile(
  path.join(outputDir, 'flags.css'),
  finalCSS,
  'utf8'
);
