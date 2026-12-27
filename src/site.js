// Поведінка сайту: меню, віконця, знімки, вкладки iPhone / Android, підказка для Facebook та інших застосунків.
// Нічого не рахує і нікуди не надсилає.
const all = (sel, root = document) => [...root.querySelectorAll(sel)];
const one = (sel, root = document) => root.querySelector(sel);
const ua = navigator.userAgent;
const apple = /iPhone|iPad|iPod/.test(ua) || (/Macintosh/.test(ua) && navigator.maxTouchPoints > 1);
const android = /Android/i.test(ua);

// меню на телефоні
const nav = one('#menu');
const toggle = one('.toggle');
const setMenu = (open) => {
  nav.classList.toggle('open', open);
  toggle.setAttribute('aria-expanded', String(open));
};
toggle.addEventListener('click', () => setMenu(!nav.classList.contains('open')));
document.addEventListener('click', (e) => {
  if (!e.target.closest('.toggle') && (e.target.closest('#menu a') || !e.target.closest('#menu'))) setMenu(false);
});
document.addEventListener('keydown', (e) => {
  if (e.key !== 'Escape' || !nav.classList.contains('open')) return;
  setMenu(false);
  toggle.focus();
});

// знімки завдань
const photo = one('#photo');
const slides = all('[data-slide]', one('.inside', photo));
let current = 0;
const show = (index) => {
  current = (index + slides.length) % slides.length;
  slides.forEach((slide, i) => { slide.hidden = i !== current; });
  one('h2', photo).textContent = slides[current].dataset.title;
  one('.pager span', photo).textContent = `${current + 1} / ${slides.length}`;
};
all('[data-move]').forEach((b) => b.addEventListener('click', () => show(current + Number(b.dataset.move))));
photo.addEventListener('keydown', (e) => {
  if (e.key === 'ArrowLeft') show(current - 1);
  if (e.key === 'ArrowRight') show(current + 1);
});
let startX = null;
photo.addEventListener('touchstart', (e) => { startX = e.touches.length === 1 ? e.touches[0].clientX : null; }, { passive: true });
photo.addEventListener('touchend', (e) => {
  if (startX === null) return;
  const way = e.changedTouches[0].clientX - startX;
  startX = null;
  if (Math.abs(way) > 55) show(current + (way < 0 ? 1 : -1));
});

// віконця: відкрити кнопкою; закрити хрестиком, дотиком поза віконцем або Escape
all('[data-open]').forEach((button) => button.addEventListener('click', () => {
  const dialog = one(`#${button.dataset.open}`);
  if (button.dataset.slide) show(Number(button.dataset.slide));
  dialog.showModal();
  document.documentElement.style.overflow = 'hidden';
  if (dialog.id === 'song') one('video', dialog).play().catch(() => {});
}));
all('dialog').forEach((dialog) => {
  dialog.addEventListener('click', (e) => { if (e.target === dialog || e.target.closest('[data-close]')) dialog.close(); });
  dialog.addEventListener('close', () => {
    document.documentElement.style.overflow = '';
    all('video, audio', dialog).forEach((m) => m.pause());
  });
});
// уривок і вся пісенька не звучать разом
const media = all('#song video, #song audio');
media.forEach((m) => m.addEventListener('play', () => media.forEach((other) => { if (other !== m) other.pause(); })));

// як додати гру на екран: одразу кроки для цього телефона
const setDevice = (name) => {
  all('[data-device]').forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.device === name)));
  all('[data-steps]').forEach((s) => { s.hidden = s.dataset.steps !== name; });
};
all('[data-device]').forEach((b) => b.addEventListener('click', () => setDevice(b.dataset.device)));
if (android) setDevice('android');

// Facebook, Instagram та інші застосунки відкривають посилання у власному браузері: успіхи дитини там окремі від Safari й Chrome
const named = /FBAN|FBAV|FB_IAB|FBIOS|Instagram|Messenger|musical_ly|TikTok|BytedanceWebview|Viber|Line\//i.test(ua);
const inside = named || (android && /; wv\)/.test(ua)) || (apple && !/Macintosh/.test(ua) && !/Safari\//.test(ua));
if (inside && (apple || android)) {
  const note = one('.inapp');
  all('[data-os]', note).forEach((p) => { p.hidden = p.dataset.os !== (apple ? 'ios' : 'android'); });
  note.hidden = false;
  const button = one('button', note);
  button.addEventListener('click', async () => {
    if (await copy(note.dataset.link)) one('span', button).textContent = button.dataset.copied;
    else window.prompt('', note.dataset.link);
  });
}
async function copy(text) {
  try {
    await navigator.clipboard.writeText(text);
    return true;
  } catch {
    const area = document.createElement('textarea');
    area.value = text;
    area.style.cssText = 'position:fixed;top:0;opacity:0';
    document.body.append(area);
    area.select();
    const done = document.execCommand('copy');
    area.remove();
    return done;
  }
}
