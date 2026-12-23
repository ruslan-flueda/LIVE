import {
  $,
  all,
  dialog,
  showDialog,
  mobile,
  reducedMotion,
  isFrozen,
  observePlayback,
} from './shared.js';
import { events, artists, archive, questions } from './content.js';
const photo = (id) => 'assets/' + id + '.webp';

export function initPage() {
  $('.close').onclick = () => dialog.close();
  dialog.onclick = (e) => {
    if (e.target.closest('a')) dialog.close();
  };
  dialog.addEventListener('click', (e) => {
    if (e.target !== dialog) return;
    const r = dialog.getBoundingClientRect();
    if (e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom)
      dialog.close();
  });
  $('#privacy').onclick = () =>
    showDialog(
      'Конфиденциальность',
      'Этот прототип работает локально. Сообщения из демочата остаются на устройстве до перезагрузки страницы. Регистрация и платежи не подключены.',
    );
  initNavigation();
  events.forEach((item) => $('#posters').append(card(item)));
  artists.forEach((item) => $('#portraits').append(card(item)));
  initFAQ();
  initArchive();
}

function initNavigation() {
  const navigation = $('.navigation');
  const menu = $('#menu');
  let closeTimer;

  // На тачскринах меню открывает сам браузер через details/summary.
  function hover(event) {
    return !mobile.matches && event.pointerType === 'mouse' && matchMedia('(hover: hover)').matches;
  }
  menu.addEventListener('pointerenter', (event) => {
    if (hover(event)) navigation.open = true;
  });
  menu.addEventListener('click', (event) => {
    if (hover(event) && event.detail && navigation.open) event.preventDefault();
  });
  navigation.addEventListener('pointerenter', () => clearTimeout(closeTimer));
  navigation.addEventListener('pointerleave', (event) => {
    if (hover(event) && !$('#nav').contains(document.activeElement))
      closeTimer = setTimeout(() => (navigation.open = false), 180);
  });
  navigation.addEventListener('focusout', (event) => {
    if (event.relatedTarget && !navigation.contains(event.relatedTarget)) navigation.open = false;
  });
  document.addEventListener('click', (event) => {
    if (!navigation.contains(event.target) || event.target.closest('#nav a')) navigation.open = false;
  });
  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && navigation.open) {
      navigation.open = false;
      menu.focus();
    }
  });
}

function card([name, id, date]) {
  const item = $('#card-template').content.firstElementChild.cloneNode(true);
  item.querySelector('img').src = photo(id);
  item.append(name);
  if (date) {
    const label = document.createElement('small');
    label.textContent = date;
    item.append(label);
  }
  return item;
}

function initFAQ() {
  const template = $('#faq-template').content.firstElementChild;
  questions.forEach(([question, answer], i) => {
    const item = template.cloneNode(true);
    const trigger = item.querySelector('.question');
    const panel = item.querySelector('.answer');
    panel.id = 'answer-' + i;
    panel.querySelector('p').textContent = answer;
    trigger.textContent = question;
    trigger.setAttribute('aria-controls', panel.id);
    trigger.onclick = () => {
      const open = !item.classList.contains('open');
      all('.faq-item').forEach((other) => {
        const active = other === item && open;
        other.classList.toggle('open', active);
        other.querySelector('.question').setAttribute('aria-expanded', String(active));
        other.querySelector('.answer').setAttribute('aria-hidden', String(!active));
      });
    };
    $('#faq').append(item);
  });
}

function initArchive() {
  // Непрерывная внутренняя поверхность цилиндра. Маска задаёт дуги из макета.
  const wall = $('.wall');
  const columnCount = archive.length;
  const columns = archive.map((previews) => {
    const column = document.createElement('div');
    column.className = 'reel';
    for (const [artist, id] of previews) {
      const image = new Image();
      image.alt = artist;
      image.decoding = 'async';
      image.draggable = false;
      image.fetchPriority = 'low';
      image.dataset.src = photo(id);
      column.append(image);
    }
    wall.append(column);
    return column;
  });
  let phase = 0,
    previousFrame = 0,
    ringRAF = 0,
    ringVisible = false;

  function renderRing() {
    const stride = mobile.matches ? 49.7 : 24.65;
    const radius = stride / (2 * Math.tan(Math.PI / columnCount));
    columns.forEach((column, index) => {
      const angle = ((index - 1.5 - phase) * 360) / columnCount;
      const front = Math.cos((angle * Math.PI) / 180) > 0.2;
      column.hidden = !front;
      if (front)
        column.style.transform =
          'translateY(-50%) translateZ(' +
          radius +
          'vw) rotateY(' +
          -angle +
          'deg) translateZ(' +
          -radius +
          'vw)';
    });
  }

  function spin(now) {
    if (previousFrame) phase = (phase + Math.min(64, now - previousFrame) / 6700) % columnCount;
    previousFrame = now;
    renderRing();
    ringRAF = requestAnimationFrame(spin);
  }

  function ringState() {
    cancelAnimationFrame(ringRAF);
    previousFrame = 0;
    renderRing();
    if (ringVisible && !document.hidden && !isFrozen() && !reducedMotion.matches && !dialog.open)
      ringRAF = requestAnimationFrame(spin);
  }
  new IntersectionObserver(([entry]) => {
    ringVisible = entry.isIntersecting;
    ringState();
  }).observe(wall);
  addEventListener('resize', renderRing);
  renderRing();
  observePlayback(ringState);
  reducedMotion.addEventListener('change', ringState);
  mobile.addEventListener('change', renderRing);
}
