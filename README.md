# Лапіко: сайт для батьків

Сайт-візитка безкоштовної гри з математики для дітей 5–6 років, українською та польською.

| Що | Посилання |
|---|---|
| Українська сторінка | https://romakvasha.github.io/lapiko/uk/ |
| Польська сторінка | https://romakvasha.github.io/lapiko/pl/ |
| Сама гра | https://lapiko.vercel.app/ |

Мову задає кінець посилання: `uk/` або `pl/`. Адреса без мови, https://romakvasha.github.io/lapiko/, сама вибирає сторінку за мовою телефона, а якщо мова інша, показує дві кнопки.

Під посиланням Facebook, Messenger, Viber і Telegram показують картинку з гри. Дотик до неї відкриває сайт.

## Як змінити

| Що змінити | Де |
|---|---|
| Тексти | `src/uk.mjs`, `src/pl.mjs` |
| Адреси гри та сторінки у Facebook | `src/config.mjs` |
| Вигляд | `src/site.css` |
| Пісеньки, знімки, логотипи | `docs/assets/` |
| Картинку під посиланням | тексти в `share/share.html`, потім `node share/make.mjs` |

Після зміни (потрібен Node.js 22 або новіший, встановлювати більше нічого не треба):

```
node build.mjs
node check.mjs
git add -A
git commit -m "Що змінено"
git push
```

За хвилину-дві GitHub оновить сайт. Файли в `docs/uk`, `docs/pl`, `docs/index.html`, `docs/404.html`, `docs/assets/site.css` і `docs/assets/site.js` не редагуй руками: їх щоразу збирає `build.mjs`.

Facebook запам’ятовує картинку й текст посилання. Якщо після зміни він показує старі, відкрий [налагоджувач поширення](https://developers.facebook.com/tools/debug/), встав посилання й натисни кнопку повторного збирання.

## Чужі матеріали

Шрифт Nunito і значки Lucide: див. [LICENSES.md](LICENSES.md).
