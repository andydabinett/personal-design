// Builds dist/tokens.css, dist/tokens.js, dist/tokens.json from tokens/tokens.json. No dependencies.
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const src = JSON.parse(readFileSync(resolve(root, 'tokens/tokens.json'), 'utf8'));
const flat = {};
const notes = {};
(function walk(node, path) {
  for (const [k, v] of Object.entries(node)) {
    if (k.startsWith('$')) continue;
    if (v && typeof v === 'object' && '$value' in v) {
      const name = [...path, k].join('-');
      flat[name] = v.$value;
      if (v.$description) notes[name] = v.$description;
    } else if (v && typeof v === 'object') walk(v, [...path, k]);
  }
})(src, []);

const { version } = JSON.parse(readFileSync(resolve(root, 'package.json'), 'utf8'));
const header = `/* Andy's Brand Guidelines v${version} · generated from tokens/tokens.json, do not edit */`;
const css = [header, ':root {',
  ...Object.entries(flat).map(([k, v]) => `  --${k}: ${v};${notes[k] ? ` /* ${notes[k]} */` : ''}`),
  '}', ''].join('\n');
mkdirSync(resolve(root, 'dist'), { recursive: true });
writeFileSync(resolve(root, 'dist/tokens.css'), css);
writeFileSync(resolve(root, 'dist/tokens.json'), JSON.stringify(flat, null, 2) + '\n');
writeFileSync(resolve(root, 'dist/tokens.js'), `${header}\nexport const tokens = ${JSON.stringify(flat, null, 2)};\nexport default tokens;\n`);
console.log(`built ${Object.keys(flat).length} tokens`);
