import StyleDictionary from 'style-dictionary';

// Gradients aren't converted to CSS by the built-in transforms, so add one.
StyleDictionary.registerTransform({
  name: 'aria/gradient/css',
  type: 'value',
  transitive: true,
  filter: (t) => (t.$type ?? t.type) === 'gradient',
  transform: (t) => {
    const stops = (t.$value ?? t.value).map((s) => `${s.color} ${Math.round(s.position * 100)}%`);
    return `linear-gradient(180deg, ${stops.join(', ')})`;
  },
});

const sd = new StyleDictionary({
  source: ['tokens/**/*.json'],
  usesDtcg: true,
  log: { verbosity: 'default' },
  platforms: {
    css: {
      transformGroup: 'css',
      transforms: ['attribute/cti', 'name/kebab', 'size/px', 'color/css', 'aria/gradient/css', 'fontFamily/css'],
      prefix: 'aria',
      buildPath: 'src/tokens/',
      files: [{ destination: 'tokens.css', format: 'css/variables', options: { outputReferences: true } }],
    },
    js: {
      transformGroup: 'js',
      transforms: ['attribute/cti', 'name/camel', 'color/css', 'aria/gradient/css'],
      buildPath: 'src/tokens/',
      files: [
        { destination: 'tokens.js', format: 'javascript/es6' },
        { destination: 'tokens.d.ts', format: 'typescript/es6-declarations' },
      ],
    },
  },
});

await sd.buildAllPlatforms();
