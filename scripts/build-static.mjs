import { cp, copyFile, mkdir, readFile, rm, stat, writeFile } from 'node:fs/promises';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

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

/* Assets served next to the page. */
const files = [
  'musik.mp3',
  'CV.pdf',
  'CV_Muhammad_Fauzan_Suharman.pdf',
];

for (const file of files) {
  const source = join(root, file);
  if (await exists(source)) await copyFile(source, join(out, file));
}

/* Disclosure reports: sync every build so new PDFs are always published. */
const reports = join(root, 'LAPORAN PENCAPAIAN');
const outputReports = join(out, 'LAPORAN PENCAPAIAN');
if (await exists(reports)) {
  await rm(outputReports, { recursive: true, force: true });
  await cp(reports, outputReports, { recursive: true });
}

/* index.html is already a static, dependency-free document. */
const html = await readFile(join(root, 'index.html'), 'utf8');

if (/<script type="text\/babel">/.test(html)) {
  throw new Error('Build failed: index.html still contains an inline React source block.');
}

await writeFile(join(out, 'index.html'), html, 'utf8');
await writeFile(join(out, '404.html'), html, 'utf8');
console.log(`Static portfolio built at ${out}`);
