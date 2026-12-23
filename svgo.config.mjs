export default {
  multipass: true,

  js2svg: {
    pretty: false
  },

  plugins: [
    'removeComments',
    'removeMetadata',
    'removeEditorsNSData',
    'sortAttrs',
    {
      name: 'convertPathData',
      params: {
        floatPrecision: 6
      }
    },
    {
      name: 'cleanupNumericValues',
      params: {
        floatPrecision: 6,
        leadingZero: true,
        defaultPx: false,
        convertToPx: false
      }
    },
    'minifyStyles',
    {
      name: 'prefixIds',
      params: {
        delim: '-',
        prefixIds: true,
        prefixClassNames: true
      }
    }
  ]
};