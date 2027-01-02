import { writeFile } from 'node:fs/promises';
import countries from '../src/components/data/constants/dataCountryFlags.js';

const index = Object.fromEntries(
  Object.entries(countries).map(([id, { continent, type }]) => [
    id, { continent, type }
  ])
);

await writeFile(
  new URL('../src/components/data/constants/dataCountryIndex.json', import.meta.url),
  JSON.stringify(index)
);

console.log(`Generated index for ${Object.keys(index).length} countries.`);