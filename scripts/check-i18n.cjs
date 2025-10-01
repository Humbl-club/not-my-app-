#!/usr/bin/env node
// Simple check for hardcoded JSX text in src/pages and src/components
const fs = require('fs');
const path = require('path');

const ROOT = path.join(process.cwd(), 'src');
const TARGET_DIRS = ['pages', 'components'];
const IGNORE_PATHS = [
  path.join('src', 'components', 'ui'),
  path.join('src', 'pages', 'ApplicationManagerPro.tsx'),
];
const EXTS = new Set(['.tsx', '.jsx']);

const offenders = [];

function walk(dir) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const p = path.join(dir, entry.name);
    // ignore configured paths
    if (IGNORE_PATHS.some(ig => p.includes(ig))) continue;
    if (entry.isDirectory()) {
      walk(p);
    } else if (EXTS.has(path.extname(entry.name))) {
      scanFile(p);
    }
  }
}

function scanFile(file) {
  const rel = path.relative(process.cwd(), file);
  const lines = fs.readFileSync(file, 'utf8').split(/\r?\n/);
  lines.forEach((line, i) => {
    const trimmed = line.trim();
    if (!trimmed) return;
    // Find JSX text like > Text < without t('') or expressions
    const m = trimmed.match(/>\s*([^<{][^<>{}]*[A-Za-z][^<>{}]*)\s*</);
    if (m) {
      if (/t\(\s*['"]/i.test(trimmed)) return;
      if (/\{.*\}/.test(trimmed)) return;
      if (/className=|aria-|role=|data-/.test(trimmed)) return;
      const text = m[1];
      offenders.push({ file: rel, line: i + 1, text: text.slice(0, 160) });
    }
  });
}

for (const d of TARGET_DIRS) {
  const p = path.join(ROOT, d);
  if (fs.existsSync(p)) walk(p);
}

if (offenders.length) {
  console.error('Hardcoded JSX text found (enforce i18n):');
  offenders.forEach(o => console.error(`${o.file}:${o.line}  ${o.text}`));
  process.exit(1);
} else {
  console.log('No hardcoded JSX text found.');
}
