import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { optimize } from 'svgo';
import config from '../svgo.config.mjs';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const ratio = process.argv[2] || '2x1';
const allowedRatios = ['2x1', '3x2', 'square', 'circle'];

if (!allowedRatios.includes(ratio)) {
  console.error('Invalid ratio. Allowed values: 2x1, 3x2, square, circle.');
  process.exit(1);
}

const inputDir = path.resolve(__dirname, `../src/assets/raw-flags/${ratio}`);
const outputDir = path.resolve(__dirname, `../src/assets/optimized-flags/${ratio}`);
const files = await fs.readdir(inputDir);

const htmlFiles = files.filter(function (file) {
  return path.extname(file).toLowerCase() === '.html';
});

await fs.mkdir(outputDir, { recursive: true });

let totalOriginalSize = 0;
let totalOptimizedSize = 0;
let processedFlags = 0;

for (const file of htmlFiles) {
  const filePath = path.join(inputDir, file);
  const html = await fs.readFile(filePath, 'utf8');
  const svgMatch = html.match(/<svg\b[^>]*>[\s\S]*<\/svg>/i);

  if (!svgMatch) {
    console.warn(`Skipped: ${file} — No SVG found`);
    continue;
  }

  const svg = svgMatch[0];
  const result = optimize(svg, {
    ...config,
    path: filePath
  });

  const optimizedSVG = result.data;
  const originalSize = Buffer.byteLength(svg, 'utf8');
  const optimizedSize = Buffer.byteLength(optimizedSVG, 'utf8');

  const outputName = path.parse(file).name + '.svg';
  const outputPath = path.join(outputDir, outputName);

  await fs.writeFile(outputPath, optimizedSVG, 'utf8');

  totalOriginalSize += originalSize;
  totalOptimizedSize += optimizedSize;
  processedFlags++;
}

const totalSaved = totalOriginalSize - totalOptimizedSize;

const totalReduction = totalOriginalSize > 0
  ? (totalSaved / totalOriginalSize) * 100
  : 0;

console.log('\nOPTIMIZATION SUMMARY');
console.log(`Total Flags: ${processedFlags}`);
console.log(`Original Size: ${(totalOriginalSize / 1024).toFixed(2)} KiB`);
console.log(`Optimized Size: ${(totalOptimizedSize / 1024).toFixed(2)} KiB`);
console.log(`Total Saved: ${(totalSaved / 1024).toFixed(2)} KiB`);
console.log(`Total Reduction: ${totalReduction.toFixed(2)}%`);