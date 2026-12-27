// Робить docs/assets/share-uk.jpg і share-pl.jpg зі share.html: node share/make.mjs, потім node build.mjs
// Потрібні Node 22+ і Google Chrome (інший шлях до нього — у змінній CHROME_PATH).
import { spawn } from 'node:child_process';
import { mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';

const chromePath = process.env.CHROME_PATH ?? 'C:/Program Files/Google/Chrome/Application/chrome.exe';
const profile = mkdtempSync(join(tmpdir(), 'lapiko-share-'));
const wait = (ms) => new Promise((done) => setTimeout(done, ms));
const chrome = spawn(chromePath, ['--headless=new', '--remote-debugging-port=0', `--user-data-dir=${profile}`, '--allow-file-access-from-files', '--hide-scrollbars', '--no-first-run', 'about:blank'], { stdio: 'ignore' });
try {
  let port;
  for (let i = 0; i < 100 && !port; i++) {
    await wait(100);
    try { port = readFileSync(join(profile, 'DevToolsActivePort'), 'utf8').split('\n')[0]; } catch { /* Chrome ще запускається */ }
  }
  const tab = (await (await fetch(`http://127.0.0.1:${port}/json/list`)).json()).find((t) => t.type === 'page');
  const socket = new WebSocket(tab.webSocketDebuggerUrl);
  await new Promise((done, fail) => { socket.onopen = done; socket.onerror = fail; });
  let id = 0;
  const answers = new Map();
  socket.onmessage = ({ data }) => { const m = JSON.parse(data); answers.get(m.id)?.(m.result); };
  const send = (method, params = {}) => new Promise((done) => { answers.set(++id, done); socket.send(JSON.stringify({ id, method, params })); });

  await send('Emulation.setDeviceMetricsOverride', { width: 1200, height: 630, deviceScaleFactor: 1, mobile: false });
  for (const lang of ['uk', 'pl']) {
    await send('Page.navigate', { url: 'about:blank' });
    await send('Page.navigate', { url: `${new URL('share.html', import.meta.url)}#${lang}` });
    await wait(700);
    await send('Runtime.evaluate', { awaitPromise: true, expression: 'Promise.all([document.fonts.ready, ...[...document.images].map((i) => i.decode())])' });
    const { data } = await send('Page.captureScreenshot', { format: 'jpeg', quality: 90 });
    writeFileSync(new URL(`../docs/assets/share-${lang}.jpg`, import.meta.url), Buffer.from(data, 'base64'));
    console.log(`share-${lang}.jpg`);
  }
  socket.close();
} finally {
  chrome.kill();
  await wait(400);
  rmSync(profile, { recursive: true, force: true, maxRetries: 5, retryDelay: 200 });
}
