// Flags raw colors in component and screen code (TSX). Stories and the playground are exempt:
// they show values on purpose.
import { readFileSync, readdirSync, statSync } from 'node:fs';
import { join } from 'node:path';

const walk = (d) => readdirSync(d).flatMap((f) => { const p = join(d, f); return statSync(p).isDirectory() ? walk(p) : [p]; });
const files = walk('src').filter((f) => f.endsWith('.tsx') && !f.includes('.stories.') && !f.startsWith('src/playground') && !f.startsWith('src/tokens'));
const raw = /#[0-9a-fA-F]{3,8}\b|\b(?:rgb|rgba|hsl|hsla)\(/;
let n = 0;
for (const f of files) {
  readFileSync(f, 'utf8').split('\n').forEach((line, i) => {
    if (raw.test(line)) { n++; console.log(`${f}:${i + 1}  raw color; use var(--aria-color-…)\n    ${line.trim()}`); }
  });
}
console.log(n ? `\n${n} hard-coded color(s) found.` : `No hard-coded colors in ${files.length} component files.`);
process.exit(n ? 1 : 0);
