import dataCountryFlags from './constants/dataCountryFlags.js';

const flags = import.meta.glob('../../assets/optimized-flags/*/*.svg', {
  query: '?url&no-inline',
  import: 'default',
  eager: true
});

const entries = Object.entries(flags);

const countries = entries.map(function ([path, svg]) {
  const id = path.split('/').pop().replace('.svg', '');
  const ratio = path.split('/').at(-2);

  const name = id.replace(/[-_]/g, ' ').replace(/\b\w/g, function (char) {
    return char.toUpperCase();
  });

  return {
    id: id,
    name: name,
    ratio: ratio,
    type: dataCountryFlags[id]?.type || 'unknown',
    continent: dataCountryFlags[id]?.continent || 'unknown',
    svg: svg
  };
});

countries.sort(function (a, b) {
  return a.name.localeCompare(b.name);
});

export default countries;