// Розмітка сторінки. Тексти — uk.mjs і pl.mjs, адреси — config.mjs, вигляд — site.css, поведінка — site.js
import { FACEBOOK, GAME, SITE } from './config.mjs';
import { doodles, icon, rays, underline, wave } from './icons.mjs';

const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const each = (list, f) => list.map(f).join('\n      ');

/** Картинка-візитка: її Facebook, Messenger, Viber і Telegram показують під посиланням. */
export const shareTags = ({ url, title, description, image, alt, locale, other, name }) => `<meta property="og:type" content="website">
  <meta property="og:site_name" content="${esc(name)}">
  <meta property="og:url" content="${url}">
  <meta property="og:title" content="${esc(title)}">
  <meta property="og:description" content="${esc(description)}">
  <meta property="og:image" content="${image}">
  <meta property="og:image:secure_url" content="${image}">
  <meta property="og:image:type" content="image/jpeg">
  <meta property="og:image:width" content="1200">
  <meta property="og:image:height" content="630">
  <meta property="og:image:alt" content="${esc(alt)}">
  <meta property="og:locale" content="${locale}">
  <meta property="og:locale:alternate" content="${other}">
  <meta name="twitter:card" content="summary_large_image">
  <meta name="twitter:title" content="${esc(title)}">
  <meta name="twitter:description" content="${esc(description)}">
  <meta name="twitter:image" content="${image}">`;

export const alternates = () => `<link rel="alternate" hreflang="uk" href="${SITE}uk/">
  <link rel="alternate" hreflang="pl" href="${SITE}pl/">
  <link rel="alternate" hreflang="x-default" href="${SITE}">`;

const head = (t, v) => `<meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
  <title>${esc(t.title)}</title>
  <meta name="description" content="${esc(t.description)}">
  <meta name="theme-color" content="#fff9ee">
  <meta name="format-detection" content="telephone=no">
  <link rel="canonical" href="${SITE}${t.lang}/">
  ${alternates()}
  ${shareTags({ url: `${SITE}${t.lang}/`, title: t.title, description: t.description, image: `${SITE}assets/share-${t.lang}.jpg?v=${v.share[t.lang]}`, alt: t.shareAlt, locale: t.locale, other: t.lang === 'uk' ? 'pl_PL' : 'uk_UA', name: t.name })}
  <link rel="icon" href="../assets/favicon-${t.lang}.svg" type="image/svg+xml">
  <link rel="icon" href="../assets/icon-${t.lang}.png" type="image/png" sizes="192x192">
  <link rel="apple-touch-icon" href="../assets/apple-${t.lang}.png">
  <link rel="preload" href="../assets/fonts/nunito-${t.lang === 'uk' ? 'cyrillic' : 'latin'}-900.woff2" as="font" type="font/woff2" crossorigin>
  <link rel="stylesheet" href="../assets/site.css?v=${v.css}">
  <script src="../assets/site.js?v=${v.js}" defer></script>`;

const playButton = (t) => `<a class="primary" href="${GAME}${t.gameQuery}">${icon('play', 23, 2.8, 'currentColor')}${t.play}</a>`;

const header = (t) => `<header class="top"><div class="wrap header">
    <a class="brand" href="./"><img src="../assets/logo-${t.lang}.svg" width="412" height="94" alt="${t.name}"></a>
    <nav id="menu" aria-label="${t.menu}">
      ${each(t.nav, ([href, label]) => `<a href="${href}">${label}</a>`)}
    </nav>
    <div class="lang" role="group" aria-label="${t.langLabel}">
      <a href="../uk/" lang="uk" hreflang="uk" aria-label="Українська"${t.lang === 'uk' ? ' aria-current="page"' : ''}>UA</a>
      <a href="../pl/" lang="pl" hreflang="pl" aria-label="Polski"${t.lang === 'pl' ? ' aria-current="page"' : ''}>PL</a>
    </div>
    <button class="toggle" type="button" aria-label="${t.menu}" aria-expanded="false" aria-controls="menu">${icon('menu', 26, 2.4)}${icon('x', 26, 2.4)}</button>
  </div></header>`;

const hero = (t) => `<section class="cover" aria-labelledby="title">
    <div class="hero wrap">
    <div class="lead">
      <p class="badge">${icon('paw', 18, 1.7, 'currentColor')}${t.badge}</p>
      <h1 id="title">${t.h1[0]}<br><span>${t.h1[1]}${underline}</span></h1>
      <p class="intro">${t.intro}</p>
    </div>
    <div class="illustration">
      <div class="glow"></div>
      ${doodles}
      <img class="puppy" src="../assets/kubik.webp" srcset="../assets/kubik-small.webp 760w, ../assets/kubik.webp 1240w" sizes="(max-width: 740px) 340px, 48vw" width="1240" height="919" fetchpriority="high" alt="${esc(t.heroAlt)}">
    </div>
    <div class="decide">
      <div class="actions">
        ${playButton(t)}
        <button class="watch" type="button" data-open="song"><span class="music">${icon('music', 22, 2.6)}</span><span>${t.watch}</span></button>
      </div>
      <div class="inapp" hidden data-link="${SITE}${t.lang}/">
        <p data-os="ios">${t.inApp.ios}</p>
        <p data-os="android">${t.inApp.android}</p>
        <button class="minor" type="button" data-copied="${t.inApp.copied}">${icon('copy', 18)}<span aria-live="polite">${t.inApp.copy}</span></button>
      </div>
      <ul class="safe" role="list">
        ${each(t.safe, (s) => `<li>${icon('check', 15, 3.5)}${s}</li>`)}
      </ul>
    </div>
    </div>
    ${wave}
  </section>`;

const parents = (t) => `<section class="wrap parents" id="parents" aria-labelledby="parents-title">
    <h2 id="parents-title">${t.parentsTitle}</h2>
    <ul class="facts" role="list">
      ${each(t.facts, ([name, title, text]) => `<li><span class="brick ${name}">${icon(name, 27, 2.5)}</span><div><h3>${title}</h3><p>${text}</p></div></li>`)}
    </ul>
  </section>`;

const learn = (t) => `<section class="wrap learn" id="learn" aria-labelledby="learn-title">
    <h2 id="learn-title">${rays}${t.learnTitle}${rays}</h2>
    <p>${t.learnNote}</p>
    <ul class="gallery" role="list">
      ${each(t.tasks, ([id, title, text, alt], i) => `<li>
        <button class="thumbnail" type="button" data-open="photo" data-slide="${i}" aria-label="${t.zoom}: ${title}"><img src="../assets/task-${id}.webp" width="720" height="750" loading="lazy" alt="${esc(alt)}"><span>${icon('zoom', 17, 2.5)}</span></button>
        <h3>${title}</h3>
        <p>${text}</p>
      </li>`)}
    </ul>
    ${playButton(t)}
  </section>`;

const steps = (t, os) => `<ol role="list">
        <li><p><a href="${GAME}${t.gameQuery}">${t.open}</a> ${t[os][0]}</p></li>
        <li><p>${t[os][1]}</p></li>
        <li><p>${t[os][2]}</p></li>
      </ol>
      <p class="keep">${t[`${os}Note`]}</p>`;

const adults = (t) => `<div class="wrap adults">
    <section class="install" id="phone" aria-labelledby="phone-title">
      <img class="phoneIcon" src="../assets/icon-${t.lang}.png" width="58" height="58" loading="lazy" alt="">
      <h2 id="phone-title">${t.phoneTitle}</h2>
      <p>${t.phoneNote}</p>
      <div class="tabs" role="group" aria-labelledby="phone-title">
        <button type="button" data-device="iphone" aria-pressed="true">iPhone / iPad</button>
        <button type="button" data-device="android" aria-pressed="false">Android</button>
      </div>
      <div data-steps="iphone">
      ${steps(t, 'iphone')}
      </div>
      <div data-steps="android" hidden>
      ${steps(t, 'android')}
      </div>
    </section>
    <section class="about" id="about" aria-labelledby="about-title">
      <div class="heart">${icon('message', 34, 2.2)}</div>
      <h2 id="about-title">${t.aboutTitle}</h2>
      <p>${FACEBOOK ? t.aboutText : t.aboutTextNoLink}</p>${FACEBOOK ? `
      <a class="minor" href="${esc(FACEBOOK)}" target="_blank" rel="noopener">${icon('heart', 19)}${t.review}</a>` : ''}
    </section>
  </div>`;

const dialog = (id, title, t, body) => `<dialog class="popup ${id}" id="${id}" aria-labelledby="${id}-title">
  <div class="inside">
    <button class="round close" type="button" data-close aria-label="${t.close}">${icon('x', 21)}</button>
    <h2 id="${id}-title">${title}</h2>
    ${body}
  </div>
</dialog>`;

const songDialog = (t, v) => dialog('song', t.songTitle, t, `<p>${t.songClip}</p>
    <video controls playsinline preload="none" poster="../assets/song-poster.webp" src="../assets/song-${t.lang}.mp4?v=${v.clip[t.lang]}" width="1280" height="720" aria-label="${t.songClip}"></video>
    <p class="whole" id="whole">${t.songWhole}</p>
    <audio controls preload="none" src="../assets/${t.songFull}?v=${v.song[t.lang]}" aria-labelledby="whole"></audio>`);

const photoDialog = (t) => dialog('photo', t.tasks[0][1], t, `${each(t.tasks, ([id, title, , alt], i) => `<picture data-slide="${i}" data-title="${esc(title)}"${i ? ' hidden' : ''}><source media="(orientation: portrait)" srcset="../assets/screen-${id}-tall.webp" width="780" height="1280"><img src="../assets/screen-${id}-wide.webp" width="1600" height="900" loading="lazy" alt="${esc(alt)}"></picture>`)}
    <div class="pager"><button class="round" type="button" data-move="-1" aria-label="${t.prev}">${icon('left')}</button><span aria-live="polite">1 / ${t.tasks.length}</span><button class="round" type="button" data-move="1" aria-label="${t.next}">${icon('right')}</button></div>`);

export const page = (t, v) => `<!doctype html>
<html lang="${t.lang}">
<head>
  ${head(t, v)}
</head>
<body>
<a class="skip" href="#main">${t.skip}</a>
${header(t)}
<main id="main">
  ${hero(t)}
  ${parents(t)}
  ${learn(t)}
  ${adults(t)}
</main>
<footer class="wrap">
  <span>${icon('heart', 16, 2, '#f98362')}${t.name}</span>
  <button type="button" data-open="privacy">${t.privacy}</button>
</footer>
${songDialog(t, v)}
${photoDialog(t)}
${dialog('privacy', t.privacy, t, t.privacyText.map((p) => `<p>${p}</p>`).join('\n    '))}
</body>
</html>
`;
