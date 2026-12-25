import dataCountryFlags from './constants/dataCountryFlags.js';

const flags = import.meta.glob('../../assets/optimized-flags/*/*.svg', {
  query: '?raw',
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
    continent: dataCountryFlags[id]?.continent || 'unknown',
    svg: svg
  };
});
console.table(countries);
countries.sort(function (a, b) {
  return a.name.localeCompare(b.name);
});

export default countries;







// const flags = import.meta.glob('../flags/*.html', {
//   query: '?raw',
//   import: 'default',
//   eager: true
// });

// const entries = Object.entries(flags);
// const parser = new DOMParser();

// const countries = entries.map(function([path, html]) {
//   const id = path.split('/').pop().replace('.html', '');
//   const doc = parser.parseFromString(html, 'text/html');
//   const svgElement = doc.querySelector('svg');

//   if (svgElement) {
//       svgElement.querySelectorAll('[class]').forEach(element => {
//           const classes = [...element.classList];

//           classes.forEach(function(className) {
//             element.classList.replace(
//                 className,
//                 `${id}-${className}`
//             );
//         });
//       });

//       svgElement.querySelectorAll('style').forEach(function(style) {
//         style.textContent = style.textContent.replace(
//             /\.([a-zA-Z_][\w-]*)/g,
//             function(match, className) {
//                 return `.${id}-${className}`;
//             }
//         );
//     });
//   }

//   const svg = svgElement?.outerHTML;
//   const name = id
//     .replace(/[-_]/g, ' ')
//     .replace(/\b\w/g, char => char.toUpperCase());

//   return {
//       id: id,
//       name: name,
//       html: html,
//       svg: svg
//   };
// }).filter(country => country.svg);
// countries.sort((a, b) => a.name.localeCompare(b.name));

// console.log(flags);

// export default countries;