// Keeps components on tokens. Visual editors and agents tend to write raw values;
// this fails the build when they do, so the design system can't drift silently.
export default {
  ignoreFiles: ['src/tokens/**', 'src/playground/**', 'storybook-static/**', 'node_modules/**'],
  rules: {
    'color-no-hex': [true, { message: 'Use a color token: var(--aria-color-…). See guidelines/color.md.' }],
    'color-named': ['never', { message: 'Use a color token instead of a named color.' }],
    'function-disallowed-list': [['rgb', 'rgba', 'hsl', 'hsla', 'hwb', 'lab', 'lch', 'oklab', 'oklch'], { message: 'Use a color token instead of a color function.' }],
    'declaration-property-value-allowed-list': [{
      'font-size': ['/^var\\(--/', 'inherit'],
      'font-family': ['/^var\\(--aria-/', 'inherit'],
      'font-weight': ['/^var\\(--aria-/', 'inherit'],
      'border-radius': ['/var\\(--aria-/', '0', '50%', 'inherit'],
      'box-shadow': ['/var\\(--aria-/', 'none'],
    }, { message: 'Use a token for type, radius and shadow. See tokens/.' }],
  },
};
