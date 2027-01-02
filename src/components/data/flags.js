import dataCountryFlags from './constants/dataCountryIndex.json';

const flags = import.meta.glob('../../assets/optimized-flags/*/*.svg', {
  query: '?url&no-inline',
  import: 'default',
  eager: true
});

const entries = Object.entries(flags);
const countries = entries.map(function ([path, svg]) {
  const pathParts = path.split('/');
  const id = pathParts.at(-1).replace('.svg', '');
  const ratio = pathParts.at(-2);
  const metadata = dataCountryFlags[id];
  const name = id.replace(/[-_]/g, ' ').replace(/\b\w/g, function (char) {
    return char.toUpperCase();
  });

  return {
    id,
    name,
    ratio,
    type: metadata?.type || 'unknown',
    continent: metadata?.continent || 'unknown',
    svg
  };
});

countries.sort(function (a, b) {
  return a.name.localeCompare(b.name);
});

export default countries;