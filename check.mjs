// Перевіряє готовий сайт перед публікацією: node check.mjs
import { existsSync, readFileSync, readdirSync, statSync } from 'node:fs';
import { dirname, join, posix } from 'node:path';
import { fileURLToPath } from 'node:url';
import { files } from './build.mjs';
import { FACEBOOK, GAME, SITE } from './src/config.mjs';
import pl from './src/pl.mjs';
import uk from './src/uk.mjs';

const root = dirname(fileURLToPath(import.meta.url));
const problems = [];
const need = (ok, text) => { if (!ok) problems.push(text); };
const read = (path) => readFileSync(join(root, path), 'utf8').replace(/\r\n/g, '\n');

// 1. docs/ відповідає src/
const built = files();
for (const [path, content] of Object.entries(built)) need(existsSync(join(root, path)) && read(path) === content, `${path} застарів: запусти node build.mjs`);

// 2. обидві мови мають ті самі тексти, порожніх немає
const shape = (value, name) => {
  if (Array.isArray(value)) return value.flatMap((x, i) => shape(x, `${name}[${i}]`));
  if (value && typeof value === 'object') return Object.entries(value).flatMap(([k, x]) => shape(x, `${name}.${k}`));
  need(value !== '' || name === 'текст.gameQuery', `порожній ${name}`);
  return [name];
};
const [a, b] = [shape(uk, 'текст'), shape(pl, 'текст')];
for (const name of a.filter((x) => !b.includes(x))) problems.push(`у pl.mjs бракує: ${name}`);
for (const name of b.filter((x) => !a.includes(x))) problems.push(`в uk.mjs бракує: ${name}`);

// 3. усі файли, на які посилається сайт, лежать на місці; чужих адрес немає
const used = new Set();
const allowed = [SITE, GAME, FACEBOOK].filter(Boolean);
for (const [path, content] of Object.entries(built)) {
  need(!/undefined|\[object Object\]|NaN/.test(content.replace(/=== undefined/g, '')), `${path}: зайве undefined`);
  const page = path.replace(/^docs\//, '');
  const base = page === '404.html' ? '' : posix.dirname(page).replace(/^\.$/, '');
  const links = path.endsWith('.css')
    ? [...content.matchAll(/url\(([^)]+)\)/g)].map((m) => m[1].replace(/['"]/g, ''))
    : path.endsWith('.html') ? [...content.matchAll(/\s(?:href|src|srcset|poster|content|data-link)="([^"]*)"/g)].flatMap((m) => (/^\S+ \d+w,/.test(m[1]) ? m[1].split(/,\s*/).map((s) => s.split(' ')[0]) : [m[1]])) : [];
  for (const raw of links) {
    const link = raw.replace(/&amp;/g, '&');
    if (/^https?:|^\/\//.test(link)) need(allowed.some((x) => link.startsWith(x)), `${path}: чужа адреса ${link}`);
    const local = link.startsWith(SITE) ? link.slice(SITE.length) : /^(\.{0,2}\/)?[\w./-]+\.(\w{2,5})(\?|$)|^\.{0,2}\/|^(uk|pl)\/$/.test(link) && !link.startsWith('/') ? posix.join(base, link) : null;
    if (local === null) continue;
    const file = posix.join('docs', local.split(/[?#]/)[0] || '.').replace(/\/$/, '');
    const target = existsSync(join(root, file)) && statSync(join(root, file)).isDirectory() ? `${file}/index.html` : file;
    need(existsSync(join(root, target)), `${path}: немає файла ${target}`);
    used.add(target);
  }
}
const walk = (dir) => readdirSync(join(root, dir), { withFileTypes: true }).flatMap((e) => (e.isDirectory() ? walk(`${dir}/${e.name}`) : [`${dir}/${e.name}`]));
const total = walk('docs').reduce((sum, path) => sum + statSync(join(root, path)).size, 0);
for (const path of walk('docs/assets')) need(used.has(path) || path.endsWith('LICENSE.txt'), `${path}: ніде не використано`);

// 4. картинка-візитка для Facebook: JPG 1200×630
const jpegSize = (path) => {
  const d = readFileSync(join(root, path));
  for (let i = 2; i < d.length;) {
    const kind = d[i + 1];
    if (kind >= 0xc0 && kind <= 0xc3) return `${d.readUInt16BE(i + 7)}×${d.readUInt16BE(i + 5)}`;
    i += 2 + d.readUInt16BE(i + 2);
  }
  return '?';
};
for (const lang of ['uk', 'pl']) {
  const html = built[`docs/${lang}/index.html`];
  const size = jpegSize(`docs/assets/share-${lang}.jpg`);
  need(size === '1200×630', `share-${lang}.jpg має бути 1200×630, а є ${size}`);
  need(html.includes(`property="og:url" content="${SITE}${lang}/"`) && html.includes(`property="og:image" content="${SITE}assets/share-${lang}.jpg?v=`), `${lang}: немає тегів для Facebook`);
  need(html.includes(`href="${GAME}${lang === 'uk' ? '?app=uk' : ''}"`), `${lang}: «Грати» веде не туди`);
}

if (problems.length) {
  console.error(`Проблем: ${problems.length}\n- ${problems.join('\n- ')}`);
  process.exit(1);
}
console.log(`Усе гаразд: файлів ${used.size}, разом ${(total / 1048576).toFixed(1)} МБ.`);
