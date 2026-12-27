// Адреса без мови: ?lang=uk або ?lang=pl → потрібна сторінка; без цього — мова телефона; інша мова — дві кнопки. Та сама розмітка — для 404.
import { SITE } from './config.mjs';
import { alternates, shareTags } from './page.mjs';

const choose = `(function () {
    var wanted = [new URLSearchParams(location.search).get('lang')].concat(navigator.languages || [navigator.language]);
    for (var i = 0; i < wanted.length; i++) {
      var code = String(wanted[i] || '').toLowerCase().slice(0, 2);
      if (code === 'uk' || code === 'ua') return location.replace('uk/');
      if (code === 'pl') return location.replace('pl/');
    }
  })();`;

export const start = (v, missing = false) => `<!doctype html>
<html lang="uk">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
  <title>Лапіко · Lapiko</title>
  <meta name="theme-color" content="#fff9ee">
  ${missing ? `<base href="${new URL(SITE).pathname}">
  <meta name="robots" content="noindex">` : `<script>${choose}</script>
  <meta name="description" content="Безкоштовна гра з математики для дітей 5–6 років. Darmowa gra matematyczna dla dzieci 5–6 lat.">
  <link rel="canonical" href="${SITE}">
  ${alternates()}
  ${shareTags({ url: SITE, title: 'Лапіко · Lapiko', description: 'Безкоштовна гра з математики для дітей 5–6 років. Darmowa gra matematyczna dla dzieci 5–6 lat.', image: `${SITE}assets/share-uk.jpg?v=${v.share.uk}`, alt: 'Песик Кубик із кубиками 1, 2, 3', locale: 'uk_UA', other: 'pl_PL', name: 'Лапіко' })}`}
  <link rel="icon" href="assets/favicon-uk.svg" type="image/svg+xml">
  <link rel="apple-touch-icon" href="assets/apple-uk.png">
  <link rel="stylesheet" href="assets/site.css?v=${v.css}">
</head>
<body>
<main class="choose">
  <img src="assets/kubik-small.webp" width="760" height="563" alt="">
  <h1>${missing ? 'Такої сторінки немає<br><span lang="pl">Nie ma takiej strony</span>' : 'Лапіко · Lapiko'}</h1>
  <div>
    <a class="primary" href="uk/" lang="uk" hreflang="uk">Українською</a>
    <a class="primary" href="pl/" lang="pl" hreflang="pl">Po polsku</a>
  </div>
</main>
</body>
</html>
`;
