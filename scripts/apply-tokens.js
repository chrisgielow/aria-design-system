// Writes a Playground export back into the W3C token files, then rebuilds.
// Usage: npm run tokens:apply path/to/aria-tokens-export.json
import { readFileSync, writeFileSync } from 'node:fs';
import { execSync } from 'node:child_process';

const file = process.argv[2];
if (!file) { console.error('Usage: npm run tokens:apply path/to/aria-tokens-export.json'); process.exit(1); }
const data = JSON.parse(readFileSync(file, 'utf8'));
if (data.format !== 'aria-playground/1') { console.error('Not an Aria Playground export.'); process.exit(1); }

const cache = {};
for (const { file: f, path, value } of data.changes) {
  if (!f.startsWith('tokens/') || f.includes('..')) throw new Error(`Refusing to write outside tokens/: ${f}`);
  cache[f] ??= JSON.parse(readFileSync(f, 'utf8'));
  let node = cache[f];
  for (const key of path) {
    if (!(key in node)) throw new Error(`Token not found: ${f} → ${path.join('.')}`);
    node = node[key];
  }
  const before = JSON.stringify(node.$value);
  node.$value = value;
  console.log(`${path.join('.')}: ${before} → ${JSON.stringify(value)}`);
}
for (const [f, json] of Object.entries(cache)) writeFileSync(f, JSON.stringify(json, null, 2) + '\n');
execSync('npm run tokens', { stdio: 'inherit' });
try {
  execSync('npm run check:contrast', { stdio: 'inherit' });
  console.log('\nTokens updated. Review the changes in GitHub Desktop, then commit.');
} catch {
  console.error('\nTokens were written, but some contrast checks fail (see FAIL above).');
  console.error('Fix them in the Playground or the token files before committing; the build will reject them.');
  process.exit(1);
}
