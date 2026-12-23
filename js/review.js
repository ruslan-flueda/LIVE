// Режим рецензирования «Лайв». Для отключения уберите review.js из index.html.
const key = 'live.434-2359.review.v4';
const host = document.createElement('div');
host.id = 'review-host';
const ui = host.attachShadow({ mode: 'open' });
const modal = document.querySelector('dialog');
const get = (id) => ui.getElementById(id);
const el = (tag, text, cls) => {
  const n = document.createElement(tag);
  n.textContent = text;
  if (cls) n.className = cls;
  return n;
};
ui.innerHTML = /* HTML */ ` <style>
    :host {
      all: initial;
      position: fixed;
      inset: 0;
      pointer-events: none;
      z-index: 2147483646;
      color: white;
      font:
        14px/1.35 -apple-system,
        BlinkMacSystemFont,
        'Segoe UI',
        sans-serif;
      --accent: #ff456e;
      --pad: max(14px, env(safe-area-inset-bottom));
    }
    * {
      box-sizing: border-box;
    }
    [hidden] {
      display: none !important;
    }
    button,
    textarea {
      font: inherit;
      color: inherit;
      pointer-events: auto;
    }
    button {
      font-weight: 550;
      display: inline-flex;
      align-items: center;
      justify-content: center;
      gap: 8px;
      cursor: pointer;
      background: transparent;
      border: 0;
      border-radius: 20px;
      min-height: 38px;
      padding: 0 12px;
      white-space: nowrap;
      touch-action: manipulation;
    }
    button:hover {
      background: #ffffff1a;
    }
    button:disabled {
      opacity: 0.42;
      cursor: default;
    }
    :focus-visible {
      outline: 2px solid #ff85a0;
      outline-offset: 2px;
    }
    .glass {
      background: #1b1b1eee;
      border: 1px solid #ffffff26;
      box-shadow:
        0 8px 36px #0005,
        0 1px 5px #0002;
      backdrop-filter: blur(20px);
      pointer-events: auto;
    }
    .primary {
      background: #fff;
      color: #161618;
    }
    .primary:hover {
      background: #ffe5ef;
    }
    #start {
      position: absolute;
      bottom: var(--pad);
      right: 16px;
      min-height: 44px;
      padding: 0 13px;
      border-radius: 24px;
    }
    #start:hover {
      background: #36363a;
    }
    kbd {
      font: 12px system-ui;
      border: 1px solid #ffffff47;
      padding: 0 5px;
      border-radius: 5px;
    }
    svg {
      width: 20px;
      height: 20px;
      fill: none;
      stroke: currentColor;
      stroke-width: 1.75;
      stroke-linejoin: round;
      stroke-linecap: round;
    }
    #bar {
      position: absolute;
      bottom: var(--pad);
      left: 50%;
      transform: translateX(-50%);
      padding: 5px;
      display: flex;
      align-items: center;
      border-radius: 28px;
      gap: 3px;
    }
    #bar.top {
      bottom: auto;
      top: max(14px, env(safe-area-inset-top));
    }
    #bar .nub {
      width: 38px;
      padding: 0;
    }
    #count {
      background: var(--accent);
      border-radius: 16px;
      padding: 2px 6px;
      font-size: 12px;
      color: #fff;
    }
    #bar button[aria-pressed='true'] {
      color: #ff7698;
      background: #ff456e16;
    }
    #hint,
    #error {
      position: absolute;
      bottom: calc(var(--pad) + 60px);
      left: 50%;
      transform: translateX(-50%);
      max-width: 94vw;
      width: max-content;
      background: #212124;
      border-radius: 14px;
      padding: 8px 14px;
      text-align: center;
      box-shadow: 0 5px 16px #0004;
    }
    #error {
      background: #8c2443;
      top: 10%;
      bottom: auto;
      z-index: 5;
    }
    #panel {
      position: absolute;
      text-align: left;
      width: min(350px, calc(100vw - 24px));
      padding: 15px;
      border-radius: 20px;
      max-height: calc(100dvh - 26px);
      overflow: auto;
      overscroll-behavior: contain;
    }
    .line {
      display: flex;
      align-items: center;
      gap: 6px;
      justify-content: space-between;
    }
    h3 {
      margin: 0;
      font: 600 16px/1.2 system-ui;
    }
    #dismiss {
      min-height: 30px;
      font: 24px/1 Arial;
      width: 30px;
    }
    #context {
      color: #c1c1c5;
      font-size: 12px;
      margin: 6px 0 12px;
      overflow-wrap: anywhere;
    }
    textarea {
      resize: vertical;
      display: block;
      width: 100%;
      min-height: 92px;
      background: #0e0e10;
      border: 1px solid #ffffff20;
      border-radius: 12px;
      padding: 12px;
      font-size: 16px;
      outline: none;
    }
    textarea:focus {
      border-color: #ff668a;
    }
    #actions {
      margin-top: 12px;
      justify-content: flex-end;
    }
    #remove {
      color: #ff8aa3;
      margin-right: auto;
      padding: 0 5px;
    }
    #items {
      max-height: 45dvh;
      overflow: auto;
      overscroll-behavior: contain;
    }
    #items button {
      width: 100%;
      align-items: flex-start;
      text-align: left;
      white-space: normal;
      justify-content: flex-start;
      border-radius: 10px;
      padding: 10px 6px;
      line-height: 1.4;
      border-top: 1px solid #ffffff14;
    }
    #items b {
      color: #ff7f9b;
      min-width: 28px;
    }
    #items span {
      overflow-wrap: anywhere;
      white-space: pre-wrap;
    }
    #items small {
      display: block;
      color: #b8b8bd;
      margin-bottom: 4px;
    }
    .pin {
      position: absolute;
      left: 0;
      top: 0;
      min-width: 30px;
      height: 30px;
      min-height: 30px;
      padding: 0 6px;
      border: 2px solid #fff;
      background: #eb2859;
      border-radius: 17px 17px 17px 3px;
      box-shadow: 0 2px 8px #0006;
      color: white;
      font: 700 13px system-ui;
      transform: translate(0, -100%);
      pointer-events: auto;
    }
    .pin:hover,
    .pin.chosen {
      z-index: 2;
      background: #26262a;
      border-color: #ff6488;
    }
    .pin.draft {
      pointer-events: none;
    }
    @media (max-width: 760px) {
      #start {
        right: var(--pad);
        opacity: 0.74;
        transition: opacity 0.15s;
      }
      #start.tucked:not(:focus-visible) {
        opacity: 0;
        pointer-events: none;
      }
      #bar {
        gap: 0;
      }
      #bar button {
        padding: 0 8px;
        font-size: 13px;
      }
      #bar .nub {
        width: 33px;
      }
      kbd,
      .long {
        display: none;
      }
      #start {
        min-width: 44px;
        padding: 0 11px;
      }
      #hint {
        font-size: 13px;
      }
    }
  </style>
  <div id="pins" hidden></div>
  <button
    class="glass"
    id="start"
    title="Оставить комментарий (C)"
    aria-label="Оставить комментарий"
    aria-keyshortcuts="C"
  >
    <svg viewBox="0 0 24 24">
      <path d="M5 18a3 3 0 0 1-2-3V7a4 4 0 0 1 4-4h10a4 4 0 0 1 4 4v7a4 4 0 0 1-4 4h-6l-6 4Z" />
      <path d="M8 9h8M8 13h5" /></svg
    ><kbd>C</kbd>
  </button>
  <div id="bar" class="glass" hidden>
    <button id="list" aria-label="Список правок">Правки <span id="count">0</span></button>
    <button
      class="nub"
      id="freeze"
      title="Пауза анимаций"
      aria-label="Пауза анимаций"
      aria-pressed="false"
    >
      Ⅱ
    </button>
    <button
      id="export"
      class="primary"
      aria-label="Экспортировать правки"
      title="Экспортировать правки в JSON"
    >
      <span>Экспорт<span class="long">ировать правки</span> ↓</span>
    </button>
    <button class="nub" id="move" title="Переместить панель" aria-label="Переместить панель">
      ↕
    </button>
    <button
      class="nub"
      id="exit"
      title="Закончить (Esc)"
      aria-label="Выйти из режима комментариев"
      style="font-size:22px"
    >
      ×
    </button>
  </div>
  <div id="hint" hidden role="status"></div>
  <div id="error" hidden role="alert"></div>
  <div id="panel" class="glass" role="dialog" aria-labelledby="heading" hidden>
    <div class="line">
      <h3 id="heading"></h3>
      <button id="dismiss" aria-label="Закрыть">×</button>
    </div>
    <div id="context"></div>
    <div id="items" hidden></div>
    <form id="form">
      <textarea
        id="note"
        placeholder="Что здесь поправить?"
        aria-label="Текст правки"
        maxlength="5000"
        required
      ></textarea>
      <div id="actions" class="line">
        <button type="button" id="remove">Удалить</button
        ><button type="button" id="cancel">Отмена</button
        ><button id="save" class="primary" type="submit">Сохранить</button>
      </div>
    </form>
  </div>`;
const css = document.createElement('style');
css.textContent =
  'html.live-marking body *:not(#review-host){cursor:crosshair!important;user-select:none}html.live-frozen body *{animation-play-state:paused!important}';
document.head.append(css);
const labels = {
  header: 'Шапка',
  '.hero': 'Первый экран',
  '#events': 'Афиша',
  '.together': 'Фотоколлаж',
  '#features': 'Возможности',
  '#artists': 'Артисты',
  '#archive': 'Архив',
  '.meet': 'Личные встречи',
  '.merch': 'Мерч',
  '.backstage': 'За кулисами',
  '#closer': 'Ближе к артистам',
  '#tickets': 'Билеты',
  '#faq': 'Вопросы',
  '.end': 'Финальный экран',
  footer: 'Подвал',
  dialog: 'Окно',
};
const names = {
  '.quality': 'Качество',
  '.cams': 'Камеры',
  '.rewind': 'Создание клипа',
  '.chat': 'Чат',
  '.react': 'Реакции',
  '.feed': 'Комментарии',
  '.headline': 'Заголовок и кнопка',
  '.shirts': 'Одежда',
  '.ticket': 'Билет',
  '.stack': 'Стопка билетов',
  '.call': 'Звонок',
  '.player': 'Плеер',
  '.slides': 'Карусель',
};
const region = Object.keys(labels).join(',');
const round = (x) => Math.round(x * 10000) / 10000;
const clamp = (x, lo, hi) => Math.min(Math.max(x, lo), Math.max(lo, hi));
const short = (str) => (str || '').replace(/\s+/g, ' ').trim().slice(0, 95);
const labelFor = (node, map) => map[Object.keys(map).find((s) => node?.matches(s))];
function path(node) {
  const parts = [];
  while (node && node !== document.body) {
    if (node.id) {
      parts.unshift('#' + CSS.escape(node.id));
      break;
    }
    const kind = node.localName;
    const peers = [...node.parentElement.children].filter((n) => n.localName === kind);
    parts.unshift(
      kind + (peers.length > 1 ? ':nth-of-type(' + (peers.indexOf(node) + 1) + ')' : ''),
    );
    node = node.parentElement;
  }
  return parts.join(' > ') || 'body';
}
function relative(rect, x, y) {
  return {
    x: round((x - rect.left) / Math.max(1, rect.width)),
    y: round((y - rect.top) / Math.max(1, rect.height)),
  };
}
function absolute(rect, p) {
  return { x: rect.left + rect.width * p.x, y: rect.top + rect.height * p.y };
}
function box(r) {
  return { x: round(r.left), y: round(r.top), width: round(r.width), height: round(r.height) };
}
const currentDialog = () =>
  modal.open ? short(modal.querySelector('h2')?.textContent) || 'Окно' : null;
function capture(node, x, y) {
  if (node === document.documentElement) node = document.body;
  const block = node.closest(region) || document.body;
  const detail = node.closest(Object.keys(names).join(','));
  const control = node.closest('button,a,summary,.card,h1,h2,h3');
  const desc = short(
    node.getAttribute('aria-label') ||
      node.alt ||
      control?.getAttribute('aria-label') ||
      control?.textContent ||
      node.closest('button')?.querySelector('img')?.alt,
  );
  const sel = path(node),
    r = node.getBoundingClientRect(),
    br = block.getBoundingClientRect();
  const transform = getComputedStyle(node).transform;
  const moving = node.closest('.motion,.reel,.player,.slides');
  const vid = document.querySelector('#concert');
  return {
    id: nextId,
    text: '',
    createdAt: new Date().toISOString(),
    section: labelFor(block, labels) || 'Страница',
    detail: labelFor(detail, names) || '',
    element: desc || node.localName,
    selector: sel,
    sectionSelector: path(block),
    dialog: currentDialog(),
    point: {
      pageX: round(x + scrollX),
      pageY: round(y + scrollY),
      clientX: round(x),
      clientY: round(y),
    },
    anchor: relative(r, x, y),
    sectionAnchor: relative(br, x, y),
    elementRect: box(r),
    viewport: {
      width: innerWidth,
      height: innerHeight,
      dpr: devicePixelRatio,
      scrollX,
      scrollY,
      pageHeight: document.documentElement.scrollHeight,
    },
    state: {
      frozen,
      secondsSinceLoad: round(performance.now() / 1000),
      transform,
      motion: moving
        ? {
            selector: path(moving),
            transform: getComputedStyle(moving).transform,
            offset: moving.style.getPropertyValue('--offset'),
            fold: moving.style.getPropertyValue('--fold'),
          }
        : null,
      videoSeconds: vid.hidden ? null : round(vid.currentTime),
      camera: document.querySelector('.cams [aria-pressed=true]')?.textContent,
      clipSeconds: round(document.querySelector('#preview').currentTime),
      faq: short(document.querySelector('.faq-item.open button')?.textContent),
      slide: document.querySelector('.slides video[aria-hidden=false]')?.getAttribute('aria-label'),
      sound: document.querySelector('#sound')?.getAttribute('aria-pressed'),
      horizontalScroll: node.closest('.cards')?.scrollLeft || 0,
      dialogScroll: modal.open ? modal.scrollTop : 0,
    },
  };
}
function locationOf(n) {
  if (n.dialog !== currentDialog()) return null;
  const target = document.querySelector(n.selector);
  const r = target?.getBoundingClientRect();
  if (r?.width && r.height) return absolute(r, n.anchor);
  const parent = document.querySelector(n.sectionSelector);
  const br = parent?.getBoundingClientRect();
  return br?.width && br.height ? absolute(br, n.sectionAnchor) : null;
}
let notes = [],
  nextId = 1,
  active = false,
  draft = null,
  frozen = false,
  volatile = false;
let timer,
  frame = 0,
  confirming = false;
const panel = get('panel'),
  field = get('note'),
  pins = get('pins'),
  bar = get('bar');
const saved = () => ({
  format: 'live-review/1',
  project: 'Лайв',
  figmaNode: '434:2359',
  build: 'Live-sequence-r11',
  nextId,
  comments: notes,
});
function warn() {
  get('error').textContent = 'Браузер не сохраняет правки. Экспортируй их до закрытия страницы.';
  get('error').hidden = !(volatile && active && notes.length);
}
// Совпадение ID недостаточно: в другом браузере нумерация начинается заново.
const resolved = [
  [1, '2026-12-21T17:19:47.349Z', '2026-12-21T17:19:57.492Z'],
  [2, '2026-12-21T17:20:03.998Z', '2026-12-21T17:20:10.354Z'],
  [3, '2026-12-21T17:22:10.315Z', '2026-12-21T17:22:19.084Z'],
  [4, '2026-12-21T17:22:31.248Z', '2026-12-21T17:22:40.437Z'],
  [5, '2026-12-21T17:22:49.631Z', '2026-12-21T17:23:31.684Z'],
  [6, '2026-12-21T17:24:01.281Z', '2026-12-21T17:24:03.891Z'],
  [7, '2026-12-21T17:24:05.148Z', '2026-12-21T17:24:06.544Z'],
  [8, '2026-12-21T17:24:12.431Z', '2026-12-21T17:24:25.392Z'],
  [9, '2026-12-21T17:24:27.564Z', '2026-12-21T17:24:33.051Z'],
  [10, '2026-12-21T17:24:37.514Z', '2026-12-21T17:24:49.374Z'],
];
function restore(data) {
  if (
    data?.format !== 'live-review/1' ||
    data.project !== 'Лайв' ||
    data.figmaNode !== '434:2359' ||
    !Array.isArray(data.comments)
  )
    return false;
  notes = data.comments.filter(
    (n) =>
      !resolved.some(
        ([id, created, updated]) =>
          n.id === id && n.createdAt === created && n.updatedAt === updated,
      ),
  );
  nextId = Math.max(data.nextId || 1, ...data.comments.map((n) => n.id + 1));
  if (notes.length !== data.comments.length) persist();
  return true;
}
try {
  restore(JSON.parse(localStorage.getItem(key) || 'null'));
} catch {
  volatile = true;
}
function persist() {
  try {
    localStorage.setItem(key, JSON.stringify(saved()));
    volatile = false;
  } catch {
    volatile = true;
  }
  warn();
}
function hint(message) {
  clearTimeout(timer);
  get('hint').textContent = message;
  get('hint').hidden = false;
  timer = setTimeout(() => (get('hint').hidden = true), 2600);
}
function caption(n) {
  return [n.section, n.dialog, n.detail, n.element].filter(Boolean).join(' · ');
}
function showPanel(x, y) {
  panel.hidden = false;
  get('hint').hidden = true;
  bar.hidden = true;
  const w = panel.offsetWidth,
    h = panel.offsetHeight;
  panel.style.left =
    clamp(x + w + 28 < innerWidth ? x + 18 : x - w - 15, 12, innerWidth - w - 12) + 'px';
  panel.style.top = clamp(y - h * 0.38, 12, innerHeight - h - 12) + 'px';
  if (innerWidth < 540) panel.style.top = '12px';
}
function positionPins() {
  if (!active) return;
  for (const pin of pins.children) {
    const p = locationOf(pin.note);
    pin.hidden = !p || p.x < 0 || p.y < 0 || p.x > innerWidth || p.y > innerHeight;
    if (pin.hidden) continue;
    pin.style.left = clamp(p.x, 1, innerWidth - pin.offsetWidth - 1) + 'px';
    pin.style.top = clamp(p.y, 32, innerHeight - 1) + 'px';
  }
  frame = requestAnimationFrame(positionPins);
}
function redraw() {
  pins.replaceChildren();
  get('count').textContent = notes.length;
  get('export').disabled = !notes.length;
  const list = notes.slice();
  if (draft && draft.id === nextId) list.push(draft);
  for (const n of list) {
    const pin = el('button', String(n.id), 'pin');
    pin.note = n;
    pin.title = n.text || 'Новая правка';
    pin.setAttribute('aria-label', 'Правка ' + n.id + '. ' + pin.title);
    pin.classList.toggle('chosen', n.id === draft?.id);
    pin.classList.toggle('draft', n.id === nextId);
    pin.onclick = () => openEditor(n);
    pins.append(pin);
  }
}
function dismiss() {
  draft = null;
  panel.hidden = true;
  field.blur();
  bar.hidden = !active;
  redraw();
}
function openEditor(n) {
  draft = { ...n };
  confirming = false;
  get('remove').hidden = n.id === nextId;
  get('remove').textContent = 'Удалить';
  get('heading').textContent = 'Правка № ' + n.id;
  get('context').textContent = caption(n) + ' · ' + n.viewport.width + ' × ' + n.viewport.height;
  get('items').hidden = true;
  get('form').hidden = false;
  field.value = n.text;
  get('save').disabled = !n.text.trim();
  redraw();
  const p = locationOf(n) || { x: innerWidth / 2, y: innerHeight / 2 };
  showPanel(p.x, p.y);
  field.focus({ preventScroll: true });
}
function saveNote() {
  if (!draft || !field.value.trim()) return;
  draft.text = field.value.trim();
  draft.updatedAt = new Date().toISOString();
  if (draft.id === nextId) {
    notes.push(draft);
    nextId++;
  } else notes = notes.map((n) => (n.id === draft.id ? draft : n));
  persist();
  dismiss();
  hint(volatile ? 'Правка добавлена в список' : 'Сохранено в этом браузере');
}
get('form').onsubmit = (e) => {
  e.preventDefault();
  saveNote();
};
field.oninput = () => {
  get('save').disabled = !field.value.trim();
  confirming = false;
  get('remove').textContent = 'Удалить';
};
get('remove').onclick = () => {
  if (!confirming) {
    confirming = true;
    get('remove').textContent = 'Точно?';
    return;
  }
  notes = notes.filter((n) => n.id !== draft.id);
  persist();
  dismiss();
};
get('cancel').onclick = get('dismiss').onclick = dismiss;
get('list').onclick = () => {
  get('heading').textContent = 'Правки · ' + notes.length;
  get('context').textContent = notes.length
    ? 'Выбери комментарий для редактирования'
    : 'Нажми на нужное место на странице';
  get('form').hidden = true;
  const items = get('items');
  items.replaceChildren();
  items.hidden = false;
  notes.forEach((n) => {
    const row = el('button', ''),
      copy = el('span', n.text);
    copy.prepend(el('small', caption(n)));
    row.append(el('b', '№' + n.id), copy);
    row.onclick = () => {
      if (n.dialog === currentDialog()) {
        const t = document.querySelector(n.selector);
        if (t?.getBoundingClientRect().width)
          t.scrollIntoView({ block: 'center', inline: 'center', behavior: 'instant' });
        else
          document
            .querySelector(n.sectionSelector)
            ?.scrollIntoView({ block: 'center', behavior: 'instant' });
      }
      openEditor(n);
    };
    items.append(row);
  });
  showPanel(innerWidth / 2 + panelWidth() / 2 + 15, innerHeight * 0.42);
};
function panelWidth() {
  return Math.min(350, innerWidth - 24);
}
get('export').onclick = () => {
  if (!notes.length) return;
  const json = JSON.stringify({ ...saved(), exportedAt: new Date().toISOString() }, null, 2);
  const link = el('a', '');
  link.download = 'Live-comments.json';
  const url = URL.createObjectURL(new Blob([json], { type: 'application/json;charset=utf-8' }));
  link.href = url;
  ui.append(link);
  link.click();
  link.remove();
  setTimeout(() => URL.revokeObjectURL(url), 60000);
  hint('Экспорт · Live-comments.json');
};

let held = [];
function freeze(value) {
  frozen = value;
  if (frozen) {
    held = (document.getAnimations?.() || []).filter(
      (a) => a.playState === 'running' && a.effect?.target?.matches?.('.burst,.cams img,.chat p'),
    );
    held.forEach((a) => a.pause());
  } else {
    held.forEach((a) => {
      if (a.playState === 'paused' && a.effect.target.isConnected) a.play();
    });
    held = [];
  }
  document.documentElement.classList.toggle('live-frozen', frozen);
  const b = get('freeze');
  b.textContent = frozen ? '▶' : 'Ⅱ';
  b.setAttribute('aria-pressed', String(frozen));
  b.title = frozen ? 'Продолжить анимации' : 'Пауза анимаций';
  b.setAttribute('aria-label', b.title);
  document.dispatchEvent(new CustomEvent('live-review-freeze'));
}
get('freeze').onclick = () => freeze(!frozen);
get('move').onclick = () => bar.classList.toggle('top');
function activate(value) {
  active = value;
  document.documentElement.classList.toggle('live-marking', active);
  pins.hidden = !active;
  get('start').hidden = active;
  get('hint').hidden = true;
  dismiss();
  warn();
  cancelAnimationFrame(frame);
  if (active) {
    positionPins();
    hint('Нажми там, где нужна правка');
  } else if (frozen) freeze(false);
}
// На телефоне при чтении освобождаем место. Небольшой скролл вверх возвращает кнопку.
const compact = matchMedia('(max-width:760px)');
let lastScroll = scrollY;
addEventListener(
  'scroll',
  () => {
    if (!compact.matches || active) return;
    const y = Math.max(0, scrollY);
    if (Math.abs(y - lastScroll) < 8 && y > 16) return;
    get('start').classList.toggle(
      'tucked',
      y > 16 && y > lastScroll && y + innerHeight < document.documentElement.scrollHeight - 4,
    );
    lastScroll = y;
  },
  { passive: true },
);
get('start').onclick = () => activate(true);
get('exit').onclick = () => activate(false);
function mount() {
  (modal.open ? modal : document.body).append(host);
}
mount();
new MutationObserver(mount).observe(modal, { attributes: true, attributeFilter: ['open'] });
// Внутренние кнопки не должны закрывать меню или модальное окно сайта.
ui.addEventListener('click', (e) => e.stopPropagation());
const inside = (e) => e.composedPath().includes(host);
document.addEventListener(
  'keydown',
  (e) => {
    if (e.isComposing) return;
    const target = e.composedPath()[0];
    const typing = target.matches?.('input,textarea,select') || target.isContentEditable;
    if (active && e.key === 'Escape') {
      e.preventDefault();
      e.stopImmediatePropagation();
      if (!panel.hidden) dismiss();
      else activate(false);
      return;
    }
    if (typing) {
      if (target === field && (e.metaKey || e.ctrlKey) && e.key === 'Enter') {
        e.preventDefault();
        saveNote();
      }
      return;
    }
    if (e.metaKey || e.ctrlKey || e.altKey || e.repeat) return;
    if (e.code === 'KeyC' || ['c', 'с'].includes(e.key.toLowerCase())) {
      e.preventDefault();
      e.stopImmediatePropagation();
      if (!panel.hidden) dismiss();
      else activate(!active);
    }
  },
  true,
);
// Сохраняем обычную прокрутку и свайпы. Блокируем действия под меткой.
document.addEventListener(
  'pointerdown',
  (e) => {
    if (active && !inside(e) && e.pointerType === 'mouse' && e.button === 0) e.preventDefault();
  },
  true,
);
document.addEventListener(
  'mousedown',
  (e) => {
    if (active && !inside(e)) e.preventDefault();
  },
  true,
);
document.addEventListener(
  'click',
  (e) => {
    if (!active || inside(e)) return;
    e.preventDefault();
    e.stopImmediatePropagation();
    if (!panel.hidden) {
      if (draft && field.value.trim() !== draft.text) {
        field.focus({ preventScroll: true });
        return;
      }
      dismiss();
      return;
    }
    const node = e.target;
    if (modal.open && !modal.contains(node)) return;
    const r = node.getBoundingClientRect();
    const x = e.detail ? e.clientX : r.left + r.width / 2;
    const y = e.detail ? e.clientY : r.top + r.height / 2;
    openEditor(capture(node, x, y));
  },
  true,
);
addEventListener('resize', () => {
  if (!panel.hidden) showPanel(innerWidth / 2 + panelWidth() / 2 + 15, innerHeight * 0.45);
});
// Синхронизация сохранившихся правок между вкладками одного источника.
addEventListener('storage', (e) => {
  if (e.key !== key || !e.newValue || draft) return;
  try {
    const data = JSON.parse(e.newValue);
    if (!restore(data)) return;
    redraw();
    if (!panel.hidden) get('list').click();
  } catch {}
});
