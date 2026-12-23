// Афиша и артисты. Указывай имя, имя файла в assets без .webp и дату для афиши.
export const events = [
  ['madk1d', 'madk1d', '24 февраля'],
  ['Хаски', 2457, '8 марта'],
  ['Макулатура', 'makulatura', '14 марта'],
];
export const artists = [
  ['JDFLAG', 'jdflag'],
  ['MORDVINOVA', 'mordvinova'],
  ['Shortparis', 2842],
  ['Sutra', 2846],
  ['Лил Кавказ', 2850],
  ['Саша де Буряк', 2854],
];
// Один массив на колонку, сверху вниз. Имена файлов в archive — ID видео на YouTube.
export const archive = [
  [
    ['Rammstein', 2652],
    ['Молчат Дома', 'archive/DHbn44-Bg4o'],
    ['Kendrick Lamar', 'archive/KDorKy-13ak'],
  ],
  [
    ['Sabinē', 'archive/9D-NU-VUT1A'],
    ['Сироткин', 2657],
    ['Coldplay', 'archive/GK6Hwl3WShg'],
  ],
  [
    ['Баста', 'archive/AmGL-MMCx_8'],
    ['Bring Me The Horizon', 'archive/OGc9W-_C9u0'],
    ['Монеточка', 2664],
  ],
  [
    ['Dua Lipa', 'archive/3DcoC8p9az8'],
    ['Дайте танк (!)', 'archive/Y2v5eyJfKbw'],
    ['Gorillaz', 2655],
  ],
  [
    ['кис-кис', 'archive/CTNMl_YLWFk'],
    ['Масло чёрного тмина', 'archive/rkxFl02cPBg'],
    ['Fred again..', 'archive/4iQmPv_dTI0'],
  ],
  [
    ['Billie Eilish', 'archive/iLXkFZJ3C8w'],
    ['Хаски', 2656],
    ['Travis Scott', 'archive/FDD1krr9bZ8'],
  ],
  [
    ['Miyagi и Эндшпиль', 'archive/e4NtYlwaz48'],
    ['Radiohead', 'archive/sWqDIZxO-nU'],
    ['Макс Корж', 2663],
  ],
  [
    ['Linkin Park', 'archive/9PSo4PjbDbs'],
    ['Shortparis', 'archive/_jHygyX8eZQ'],
    ['Florence + the Machine', 'archive/mMTuXnLiZ2k'],
  ],
  [
    ['Ваня Дмитриенко', 2665],
    ['Arctic Monkeys', 'archive/8O_A59PIMt8'],
    ['ЛСП', 'archive/YsHDkpqRZUc'],
  ],
  [
    ['Woodkid', 'archive/EPKkjUpwwGY'],
    ['OG Buda', 2658],
    ['Cream Soda', 'archive/eW6e36UChMk'],
  ],
  [
    ['Jungle', 'archive/lS0WBxL6tUk'],
    ['Земфира', 'archive/4xLOJ4N2GOM'],
    ['Noize MC', 2654],
  ],
  [
    ['Twenty One Pilots', 2653],
    ['ATL', 'archive/VWVfZF0C5ck'],
    ['Beyoncé и Jay-Z', 'archive/xDIVUq1vmRs'],
  ],
  [
    ['Кино', 2662],
    ['Mac DeMarco', 'archive/sAZJbZc8Xaw'],
    ['Oxxxymiron', 'archive/pPe_jQtqCs0'],
  ],
  [
    ['Пошлая Молли', 'archive/iapTZdtgEb4'],
    ['Концертный зал', 2660],
    ['Paramore', 'archive/GcTh0qZ0jWs'],
  ],
  [
    ['The Prodigy', 'archive/9-oqqgwYoSM'],
    ['Lana Del Rey', 'archive/rLCPmF-uxb4'],
    ['Metallica', 'archive/rt0DC7PFmMs'],
  ],
  [
    ['Tame Impala', 'archive/CnAslAITSD8'],
    ['The Cure', 'archive/5YJ2H-5a09E'],
    ['Буерак', 'archive/fSZbcl8CS9U'],
  ],
];
export const questions = [
  [
    'Сколько стоит билет на онлайн-концерт?',
    'Есть бесплатные эфиры. Стоимость платных концертов зависит от программы и артиста.',
  ],
  [
    'Можно ли смотреть концерт вдвоём по одному билету?',
    'Да, вы можете смотреть вместе на одном экране. Для подключения со второго устройства проверьте условия трансляции.',
  ],
  [
    'Смогу ли я пересмотреть концерт после его окончания?',
    'Это зависит от артиста. Информация о доступности записи будет указана на странице концерта.',
  ],
  [
    'Что будет, если я опоздаю на концерт?',
    'Ты сможешь присоединиться к прямому эфиру. Если доступна перемотка, вернись к пропущенному моменту.',
  ],
  [
    'Что делать, если во время концерта пропадёт интернет?',
    'Восстанови подключение и снова открой трансляцию. Если связь нестабильна, попробуй снизить качество видео.',
  ],
  [
    'Можно ли вернуть билет, если планы изменились?',
    'Условия возврата зависят от организатора. Проверь их перед покупкой билета.',
  ],
];

// Первый кадр (30 кадров/с), артист, реакции, период в секундах, сообщения.
export const scenes = [
  {
    start: 0,
    artist: 'Хаски',
    icons: ['flame', 'bolt', 'flame', 'love'],
    period: 0.59,
    lines: [
      'Хаскиии',
      'вы видите эту маску?',
      'мне уже страшно ахах',
      'свет в такт 🔥',
      'как он в ней читает',
      'этот флоу ни с чем не спутать',
      'Дима 🖤',
      'в наушниках вообще жесть',
    ],
  },
  {
    start: 209,
    artist: 'Cream Soda',
    icons: ['spark', 'love', 'bolt', 'spark'],
    period: 0.49,
    lines: [
      'ООО КРЕМ СОДА',
      'добавьте баса',
      'я уже встала с дивана',
      'вот это свет',
      'а будет «Плачу на техно»?',
      'у меня кухня теперь клуб',
      'кто тоже танцует?',
      'соседи тоже уже',
    ],
  },
  {
    start: 412,
    artist: 'Сироткин',
    icons: ['love', 'note', 'spark', 'love'],
    period: 0.81,
    lines: [
      'Сироткин ❤️',
      'ребят тише',
      'как же я люблю этот звук',
      'ударные слышно так близко',
      'Серёжа 🥹',
      'этот тёплый свет…',
      'весь зал поёт',
      'можно я тут останусь',
    ],
  },
  {
    start: 634,
    artist: 'Linkin Park',
    icons: ['bolt', 'flame', 'bolt', 'flame'],
    period: 0.43,
    lines: [
      'LINKIN PARK',
      'Майк 🔥',
      'врубаю погромче',
      'я снова в 2007',
      'слышите зал??',
      'ЭМИЛИ',
      'как она к ним вышла 😭',
      'голос сорвал дома',
    ],
  },
  {
    start: 899,
    artist: 'Noize MC',
    icons: ['bolt', 'note', 'flame', 'bolt'],
    period: 0.56,
    lines: [
      'ВАНЯЯЯ',
      'Noize MC 🤘',
      'вот он с гитарой',
      'что за жилет ахаха',
      'техника безопасности',
      'как он успевает дышать',
      'гитару погромче!',
      'ну какой же он',
    ],
  },
  {
    start: 1155,
    artist: 'Boiler Room · Узбекистан',
    icons: ['spark', 'bolt', 'flame', 'spark'],
    period: 0.46,
    lines: [
      'Boiler Room 🇺🇿',
      'салом из Ташкента',
      'кто знает трек?',
      'мне нужен весь сет',
      'ОПА',
      'девушка слева это я',
      'как он по пэдам лупит',
      'таймкод сохранил',
    ],
  },
  {
    start: 1413,
    artist: 'Mac DeMarco',
    icons: ['love', 'note', 'love', 'spark'],
    period: 0.85,
    lines: [
      'Mac DeMarco 🫶',
      'мак в своей кепке',
      'ну всё, я растаяла',
      'как будто поёт на кухне',
      'этот голос…',
      'жду Chamber of Reflection',
      'где моя гитара',
      'ещё одну 🙏',
    ],
  },
];
export const users = [
  'tim',
  'anya',
  'stereo',
  'misha',
  'taund_7',
  'trapkid',
  'sanya_808',
  'k1ra.wav',
  'dasha',
  'aziz',
  'mira',
  'nikita',
];
