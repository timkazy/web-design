import { readdirSync, readFileSync, mkdirSync, writeFileSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = dirname(fileURLToPath(import.meta.url));
const rootDir = join(__dirname, '..');
const tokensDir = join(rootDir, 'tokens');
const outputDir = join(rootDir, 'generated');
const outputFile = join(outputDir, 'tokens.css');

function deepMerge(target, source) {
  for (const [key, value] of Object.entries(source)) {
    if (value && typeof value === 'object' && !Array.isArray(value) && !('value' in value)) {
      target[key] = deepMerge(target[key] || {}, value);
    } else {
      target[key] = value;
    }
  }
  return target;
}

function getByPath(obj, pathStr) {
  return pathStr.split('.').reduce((acc, part) => (acc ? acc[part] : undefined), obj);
}

function resolveValue(rawValue, root) {
  if (typeof rawValue !== 'string') return String(rawValue);
  const match = rawValue.match(/^\{(.+)\}$/);
  if (!match) return rawValue;
  const target = getByPath(root, match[1]);
  if (!target || target.value === undefined) {
    throw new Error(`Unresolved token reference: ${rawValue}`);
  }
  return resolveValue(target.value, root);
}

function toKebabCase(str) {
  return str.replace(/([a-z0-9])([A-Z])/g, '$1-$2').toLowerCase();
}

function flattenTokens(node, root, prefix = [], out = []) {
  for (const [key, val] of Object.entries(node)) {
    const nextPath = [...prefix, toKebabCase(key)];
    if (val && typeof val === 'object' && 'value' in val) {
      const cssVar = `--${nextPath.join('-')}`;
      const resolved = resolveValue(val.value, root);
      out.push({ cssVar, value: resolved, type: val.type || 'unknown' });
    } else if (val && typeof val === 'object') {
      flattenTokens(val, root, nextPath, out);
    }
  }
  return out;
}

const files = readdirSync(tokensDir).filter((f) => f.endsWith('.json')).sort();
let merged = {};
for (const file of files) {
  const json = JSON.parse(readFileSync(join(tokensDir, file), 'utf-8'));
  merged = deepMerge(merged, json);
}

const flat = flattenTokens(merged, merged);
const lines = [
  '/* Auto-generated from tokens/*.json by scripts/build-tokens.mjs. Do not edit manually. */',
  ':root {',
  ...flat.map(({ cssVar, value }) => `  ${cssVar}: ${value};`),
  '}',
  '',
];

mkdirSync(outputDir, { recursive: true });
writeFileSync(outputFile, lines.join('\n'), 'utf-8');
console.log(`Generated ${flat.length} CSS custom properties -> generated/tokens.css`);
