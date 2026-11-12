import { cp, copyFile, mkdir, readFile, stat, writeFile } from 'node:fs/promises';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { transformSync } from '@babel/core';
import presetReact from '@babel/preset-react';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const out = join(root, 'dist');

async function exists(path) {
  try {
    await stat(path);
    return true;
  } catch {
    return false;
  }
}

await mkdir(out, { recursive: true });

const files = [
  'musik.mp3',
  'CV.pdf',
  'CV_Muhammad_Fauzan_Suharman.pdf',
];

for (const file of files) {
  const source = join(root, file);
  if (await exists(source)) await copyFile(source, join(out, file));
}

const reports = join(root, 'LAPORAN PENCAPAIAN');
const outputReports = join(out, 'LAPORAN PENCAPAIAN');
if ((await exists(reports)) && !(await exists(outputReports))) {
  await cp(reports, outputReports, { recursive: true });
}

const sourceHtml = await readFile(join(root, 'index.html'), 'utf8');
const jsxBlock = sourceHtml.match(/<script type="text\/babel">([\s\S]*?)<\/script>/);

if (!jsxBlock) {
  throw new Error('Build failed: inline React source was not found.');
}

const compiled = transformSync(jsxBlock[1], {
  presets: [[presetReact, { runtime: 'classic' }]],
  comments: false,
  compact: false,
}).code;

const productionHtml = sourceHtml
  .replace(/\s*<script src="https:\/\/unpkg\.com\/@babel\/standalone\/babel\.min\.js"><\/script>/, '')
  .replace(jsxBlock[0], `<script>\n${compiled}\n<\/script>`);

await writeFile(join(out, 'index.html'), productionHtml, 'utf8');
await writeFile(join(out, '404.html'), productionHtml, 'utf8');
console.log(`Static portfolio built at ${out}`);
