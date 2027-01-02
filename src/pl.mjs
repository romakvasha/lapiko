// Усі польські тексти сайту. Після зміни: node build.mjs
export default {
  lang: 'pl',
  locale: 'pl_PL',
  name: 'Lapiko',
  gameQuery: '',
  songFull: 'song-pl.mp3',

  title: 'Lapiko: darmowa gra, która uczy dzieci liczyć',
  description: 'Dziecko uczy się liczyć do 100, porównywać liczby i dodawać razem z pieskiem Kubikiem. Wszystko jest nagrane po polsku, więc nie trzeba umieć czytać. Bez reklam, rejestracji i zakupów.',
  shareAlt: 'Piesek Kubik z klockami 1, 2, 3 i zadanie z gry Lapiko',

  skip: 'Do treści',
  menu: 'Menu',
  langLabel: 'Język strony',
  nav: [['#parents', 'Dla rodziców'], ['#learn', 'Zadania'], ['#phone', 'Na telefon'], ['#about', 'Opinia']],

  badge: 'Gra edukacyjna dla dzieci',
  h1: ['Uczymy się liczyć', 'z Kubikiem!'],
  intro: 'W grze Lapiko dziecko liczy, porównuje liczby i dodaje. Piesek Kubik wszystko mówi na głos, więc nie trzeba umieć czytać.',
  heroAlt: 'Piesek Kubik macha łapką, przed nim klocki 1, 2, 3',
  play: 'Graj za darmo',
  watch: 'Piosenka z gry',
  safe: ['Bez reklam', 'Bez rejestracji', 'Bez zakupów'],

  inApp: {
    ios: 'Strona otworzyła się wewnątrz aplikacji. Aby gra pamiętała postępy dziecka, otwórz stronę w Safari: stuknij ⋯ i wybierz otwarcie w przeglądarce.',
    android: 'Strona otworzyła się wewnątrz aplikacji. Aby gra pamiętała postępy dziecka, otwórz stronę w Chrome: stuknij ⋮ i wybierz otwarcie w przeglądarce.',
    copy: 'Skopiuj link',
    copied: 'Skopiowano',
  },

  parentsTitle: 'Co ważne dla rodziców',
  facts: [
    ['voice', 'Nie trzeba czytać', 'Każde zadanie jest nagrane po polsku lub po ukraińsku. Dziecko słucha i dotyka ekranu.'],
    ['devices', 'Nic nie trzeba instalować', 'Gra otwiera się od razu w przeglądarce telefonu, tabletu lub komputera.'],
    ['calm', 'Bez zegara i kar', 'Błąd niczego nie odbiera. Kubik podpowie, a gdy jest trudno, pokaże rozwiązanie.'],
    ['clock', 'Czas zabawy wybierasz ty', '10, 15 lub 20 minut. Potem Kubik żegna się do następnego razu.'],
  ],

  learnTitle: 'Czego nauczy się dziecko?',
  learnNote: '14 minigier w 7 światach: od pierwszych liczb do stu. Każde dziecko idzie własnym tempem.',
  tasks: [
    ['ducks', 'Liczenie przedmiotów', 'Dotknij każdej kaczuszki i sprawdź, ile ich jest.', 'Pięć ponumerowanych kaczuszek i klocki z odpowiedziami 4, 5, 7'],
    ['compare', 'Porównywanie', 'Kto ma więcej marchewek: sowa czy jeżyk?', 'Sowa ma jedną marchewkę, a jeżyk cztery'],
    ['sum', 'Dodawanie', 'Dwie rybki i jeszcze cztery. Ile jest razem?', 'Działanie 2 + 4 z rybkami w dwóch koszykach i odpowiedzi 5, 6, 7'],
    ['train', 'Liczenie do 100', 'Znajdź liczbę, której brakuje na wagoniku.', 'Pociąg z liczbami od 30 do 70, pusty wagonik i odpowiedzi 20, 80, 90'],
  ],
  zoom: 'Powiększ zdjęcie',
  prev: 'Poprzednie zdjęcie',
  next: 'Następne zdjęcie',

  phoneTitle: 'Lapiko na telefonie',
  phoneNote: 'Dodaj grę do ekranu głównego, a będzie się otwierać jak aplikacja.',
  open: 'Otwórz grę',
  iphone: [
    'w Safari.',
    'Stuknij „Udostępnij” (przycisk może być w menu ⋯) i wybierz „Do ekranu głównego”.',
    'Zostaw włączone „Otwórz jako aplikację www” i stuknij „Dodaj”.',
  ],
  iphoneNote: 'Potem zaczynaj grę z ikony. W Safari postępy dziecka mogą zniknąć po 7 dniach bez gry, a przy grze z ikony zostają.',
  android: [
    'w Chrome.',
    'Stuknij ⋮ i wybierz „Zainstaluj i utwórz skrót” albo „Dodaj do ekranu głównego”.',
    'Stuknij „Zainstaluj” i potwierdź.',
  ],
  androidNote: 'Postępy dziecka są zapisane tylko na tym urządzeniu.',

  aboutTitle: 'Grę zrobił tata dla swojego dziecka',
  aboutText: 'Teraz każdy może w nią grać za darmo. Napisz na stronie gry na Facebooku, co spodobało się twojemu dziecku i co było trudne.',
  aboutTextNoLink: 'Teraz każdy może w nią grać za darmo.',
  review: 'Napisz opinię',

  songTitle: 'Kubik liczy do dziesięciu',
  songClip: 'Fragment piosenki, 18 sekund',
  songWhole: 'Cała piosenka, 2 minuty 30 sekund',

  privacy: 'Prywatność',
  privacyText: [
    'Ta strona nie ma liczników, formularzy ani plików cookie. Adresy IP odwiedzających widzi hosting, na którym jest umieszczona: Vercel lub GitHub Pages.',
    'Imię gracza, odpowiedzi i cyfry napisane przez dziecko gra zapisuje tylko w twojej przeglądarce i nigdzie ich nie wysyła.',
    'Aby wiedzieć, ile osób gra, gra wysyła do serwisu Umami statystykę bez imion: kiedy ją otwarto i zamknięto, które poziomy zaczęto i ukończono, w jakim języku toczy się gra i z jakiej strony ktoś przyszedł. Umami nie używa plików cookie, widzi przybliżone miejsce (kraj, miasto), typ urządzenia i przeglądarkę, a adresu IP nie zapisuje w statystyce.',
    'Statystykę można wyłączyć w grze: Strefa rodzica, sekcja „Ustawienia”.',
  ],
  close: 'Zamknij',
};
