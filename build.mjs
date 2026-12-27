// Збирає готовий сайт у docs/ (звідти його беруть Vercel і GitHub Pages): node build.mjs
// Картинки, шрифти й пісеньки лежать одразу в docs/assets, збірка їх не чіпає.
import { createHash } from 'node:crypto';
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { pathToFileURL } from 'node:url';
import { page } from './src/page.mjs';
import { start } from './src/start.mjs';
import pl from './src/pl.mjs';
import uk from './src/uk.mjs';

const at = (path) => new URL(path, import.meta.url);
const read = (path) => readFileSync(at(path));
const text = (path) => read(path).toString('utf8').replace(/\r\n/g, '\n');
/** Мітка версії в адресі файла: після зміни телефони й Facebook беруть новий файл, а не старий зі своєї пам'яті. */
const mark = (content) => createHash('sha256').update(content).digest('hex').slice(0, 8);

/** Усе, що лежить у docs/ і збирається з src/: шлях → вміст. */
export function files() {
  const css = text('src/site.css');
  const js = text('src/site.js');
  const asset = (name) => mark(read(`docs/assets/${name}`));
  const v = {
    css: mark(css),
    js: mark(js),
    share: { uk: asset('share-uk.jpg'), pl: asset('share-pl.jpg') },
    clip: { uk: asset('song-uk.mp4'), pl: asset('song-pl.mp4') },
    song: { uk: asset(uk.songFull), pl: asset(pl.songFull) },
  };
  return {
    'docs/uk/index.html': page(uk, v),
    'docs/pl/index.html': page(pl, v),
    'docs/index.html': start(v),
    'docs/404.html': start(v, true),
    'docs/assets/site.css': css,
    'docs/assets/site.js': js,
    'docs/.nojekyll': '',
  };
}

if (import.meta.url === pathToFileURL(process.argv[1]).href) {
  for (const dir of ['docs/uk', 'docs/pl']) mkdirSync(at(dir), { recursive: true });
  for (const [path, content] of Object.entries(files())) writeFileSync(at(path), content);
  console.log('Сайт зібрано в docs/. Далі: node check.mjs');
}
