// Маленькі значки: малюнки Lucide (ліцензія ISC, див. LICENSES.md). icon('play', 24, 2.4)
const SHAPES = {
  paw: '<circle cx="11" cy="4" r="2"/><circle cx="18" cy="8" r="2"/><circle cx="20" cy="16" r="2"/><path d="M9 10a5 5 0 0 1 5 5v3.5a3.5 3.5 0 0 1-6.84 1.045Q6.52 17.48 4.46 16.84A3.5 3.5 0 0 1 5.5 10Z"/>',
  music: '<circle cx="8" cy="18" r="4"/><path d="M12 18V2l7 4"/>',
  play: '<path d="M5 5a2 2 0 0 1 3.008-1.728l11.997 6.998a2 2 0 0 1 .003 3.458l-12 7A2 2 0 0 1 5 19z"/>',
  check: '<path d="M20 6 9 17l-5-5"/>',
  x: '<path d="M18 6 6 18"/><path d="m6 6 12 12"/>',
  menu: '<path d="M4 5h16"/><path d="M4 12h16"/><path d="M4 19h16"/>',
  zoom: '<circle cx="11" cy="11" r="8"/><path d="m21 21-4.35-4.35M11 8v6M8 11h6"/>',
  left: '<path d="m15 18-6-6 6-6"/>',
  right: '<path d="m9 18 6-6-6-6"/>',
  message: '<path d="M2.992 16.342a2 2 0 0 1 .094 1.167l-1.065 3.29a1 1 0 0 0 1.236 1.168l3.413-.998a2 2 0 0 1 1.099.092 10 10 0 1 0-4.777-4.719"/><path d="M7.828 13.07A3 3 0 0 1 12 8.764a3 3 0 0 1 5.004 2.224 3 3 0 0 1-.832 2.083l-3.447 3.62a1 1 0 0 1-1.45-.001z"/>',
  heart: '<path d="M2 9.5a5.5 5.5 0 0 1 9.591-3.676.56.56 0 0 0 .818 0A5.49 5.49 0 0 1 22 9.5c0 2.29-1.5 4-3 5.5l-5.492 5.313a2 2 0 0 1-3 .019L5 15c-1.5-1.5-3-3.2-3-5.5"/>',
  copy: '<rect width="14" height="14" x="8" y="8" rx="2"/><path d="M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2"/>',
  voice: '<path d="M11 4.702a.705.705 0 0 0-1.203-.498L6.413 7.587A1.4 1.4 0 0 1 5.416 8H3a1 1 0 0 0-1 1v6a1 1 0 0 0 1 1h2.416a1.4 1.4 0 0 1 .997.413l3.383 3.384A.705.705 0 0 0 11 19.298z"/><path d="M16 9a5 5 0 0 1 0 6"/><path d="M19.364 18.364a9 9 0 0 0 0-12.728"/>',
  devices: '<path d="M18 8V6a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2v7a2 2 0 0 0 2 2h8"/><path d="M10 19v-3.96 3.15"/><path d="M7 19h5"/><rect width="6" height="10" x="16" y="12" rx="2"/>',
  calm: '<path d="M10 2h4"/><path d="M4.6 11a8 8 0 0 0 1.7 8.7 8 8 0 0 0 8.7 1.7"/><path d="M7.4 7.4a8 8 0 0 1 10.3 1 8 8 0 0 1 .9 10.2"/><path d="m2 2 20 20"/><path d="M12 12v-2"/>',
  clock: '<circle cx="12" cy="12" r="10"/><path d="M12 6v6h4"/>',
};

export const icon = (name, size = 24, stroke = 2.4, fill = 'none') =>
  `<svg aria-hidden="true" width="${size}" height="${size}" viewBox="0 0 24 24" fill="${fill}" stroke="currentColor" stroke-width="${stroke}" stroke-linecap="round" stroke-linejoin="round">${SHAPES[name]}</svg>`;

/** Риска під другим рядком заголовка. */
export const underline = '<svg viewBox="0 0 330 20" fill="none" preserveAspectRatio="none" aria-hidden="true"><path d="M4 16Q124 -1 245 6Q318 11 324 16Q218 8 121 13Q36 17 4 19Z" fill="#ffc447"/></svg>';

/** Три промінці обабіч заголовка. */
export const rays = '<svg aria-hidden="true" class="accents" viewBox="0 0 35 40" fill="none"><path d="M24 13 14 3M17 22 3 19M20 31 10 36" stroke="#ffae32" stroke-width="5" stroke-linecap="round"/></svg>';

/** Дрібнички довкола Кубика: слід метелика, промінці, блискітка. */
export const doodles = `<svg class="trail" aria-hidden="true" viewBox="0 0 170 110" fill="none"><path d="M168 92C141 91 120 84 110 64C97 36 139 33 132 58C124 87 56 70 36 26" stroke="#E4A254" opacity=".8" stroke-width="2.6" stroke-linecap="round" stroke-dasharray="5 8"/></svg>
      <img class="butterfly" src="../assets/motyl.webp" width="200" height="200" alt="">
      <svg class="sunrays" aria-hidden="true" viewBox="0 0 64 66" fill="none"><path d="M16 33 5 19M30 21 29 4M44 25 57 13" stroke="currentColor" stroke-linecap="round" stroke-width="6"/></svg>
      <img class="spark" src="../assets/star.webp" width="200" height="200" alt="">
      <svg class="little" aria-hidden="true" viewBox="0 0 44 44"><path d="M21 0Q24 19 43 23Q24 24 22 44Q18 25 0 22Q18 20 21 0" fill="#ffc247"/></svg>`;

export const wave = '<svg class="wave" viewBox="0 0 1440 54" preserveAspectRatio="none" fill="#fffdf8" aria-hidden="true"><path d="M0 25Q175 68 423 30T850 24T1210 30T1440 13V54H0Z"/></svg>';
