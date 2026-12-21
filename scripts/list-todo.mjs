// Печатает все заглушки [УТОЧНИТЬ: …] и пометки ПРОВЕРИТЬ ПЕРЕВОД в исходниках сайта.
// Запуск: npm run todo
import { readdir, readFile } from 'node:fs/promises';
import { join } from 'node:path';

const ROOTS = ['src'];
const EXT = /\.(md|astro|ts|mjs|json)$/;
const PATTERNS = [/\[УТОЧНИТЬ[^\]]*\]/g, /ПРОВЕРИТЬ ПЕРЕВОД[^\n]*/g, /null as [^;]*;\s*\/\/\s*\[УТОЧНИТЬ[^\]]*\]/g];

async function* files(dir) {
  for (const entry of await readdir(dir, { withFileTypes: true })) {
    const path = join(dir, entry.name);
    if (entry.isDirectory()) yield* files(path);
    else if (EXT.test(entry.name) && !path.includes('plugins') && !path.endsWith('list-todo.mjs')) yield path;
  }
}

let total = 0;
for (const root of ROOTS) {
  for await (const file of files(root)) {
    const lines = (await readFile(file, 'utf8')).split('\n');
    lines.forEach((line, i) => {
      const found = new Set();
      for (const re of PATTERNS) for (const m of line.matchAll(re)) found.add(m[0].trim());
      for (const text of found) {
        total += 1;
        console.log(`${file}:${i + 1}  ${text}`);
      }
    });
  }
}
console.log(`\nВсего пометок: ${total}. Перечень того, что нужно уточнить, — также в TODO-CONTENT.md`);
