export default {
  multipass: true,
  js2svg: { pretty: false },
  plugins: [
    {
      name: 'preset-default',
      params: {
        floatPrecision: 2,
      },
    },
    'convertStyleToAttrs',
    'reusePaths',
    {
      name: 'prefixIds',
      params: {
        delim: '-',
        prefixIds: true,
        prefixClassNames: true,
      },
    },
  ],
};