import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const inputDir = path.resolve(__dirname, '../src/assets/optimized-flags');
const outputDir = path.resolve(__dirname, '../library');
const shapes = ['2x1', '3x2', 'square', 'circle'];
const shapeAliases = {
  '2x1': 'long',
  '3x2': 'rect',
};
const cssRules = [];

for (const shape of shapes) {
  const shapeDir = path.join(inputDir, shape);
  const files = await fs.readdir(shapeDir);
  const svgFiles = files.filter(function (file) {
    return path.extname(file) === '.svg';
  });

  for (const file of svgFiles) {
    const flagName = path.parse(file).name;
    const alias = shapeAliases[shape] || shape;
    const selector = `:is(flag, .flag).${alias}.${flagName}::before`;
    const imagePath = `../src/assets/optimized-flags/${shape}/${file}`;
    const rule = `${selector} {
    background-image: url('${imagePath}');
  }`;

    cssRules.push(rule);
  }
}

const outputFile = path.join(outputDir, 'flags.generated.css');
const cssContent = cssRules.join('\n\n');
await fs.writeFile(outputFile, cssContent, 'utf8');