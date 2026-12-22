import {
  $,
  all,
  mobile,
  reducedMotion,
  dialog,
  isMarking,
  isFrozen,
  observePlayback,
} from './shared.js';
// На компьютере карточки меняются по очереди, на телефоне активна ближайшая к центру.
const featureGrid = $('#features .grid');

const featureActive = (tile) => tile.classList.contains('current');

// Порядок обхода карточек и время показа в миллисекундах.
const durationMs = { quality: 1600, clips: 6500, reactions: 2500, chat: 3000, cameras: 9000 };

function installSequence() {
  const cards = Object.keys(durationMs).map((id) => document.getElementById(id));
  let active = null,
    visible = false,
    running = false,
    remaining = 0,
    started = 0,
    timer = 0,
    frame = 0;
  let preferred = cards.find((el) => '#' + el.id === location.hash);
  const editor = $('#chat input');

  let hovered = null;
  function advance() {
    if (!running || mobile.matches) return;
    const player = active.querySelector('video');
    if (
      player &&
      !player.paused &&
      !player.ended &&
      active.id === 'clips' &&
      player.currentTime > 0 &&
      player.duration - player.currentTime > 0.2
    ) {
      remaining = 1500;
      arm();
      return;
    }
    choose(cards[(cards.indexOf(active) + 1) % cards.length]);
  }
  function arm() {
    clearTimeout(timer);
    started = performance.now();
    if (running && !mobile.matches && !(active.id === 'chat' && document.activeElement === editor))
      timer = setTimeout(advance, Math.max(remaining, 50));
  }
  function update() {
    const play =
      !!active &&
      visible &&
      !document.hidden &&
      !dialog.open &&
      !isFrozen() &&
      !reducedMotion.matches;
    if (running === play) return;
    running = play;
    if (!play) {
      clearTimeout(timer);
      remaining = Math.max(0, remaining - (performance.now() - started));
    } else arm();
    featureGrid.classList.toggle('running', play);
    featureGrid.dispatchEvent(new Event('playback'));
  }
  function choose(tile, force = false) {
    if (!tile || (active === tile && !force)) return;
    clearTimeout(timer);
    const old = active;
    if (old) {
      old.querySelector('video')?.pause();
      old.classList.remove('current');
      old
        .querySelectorAll('.chat-lines p')
        .forEach((p) => p.getAnimations().forEach((a) => a.finish()));
    }
    active = tile;
    tile.classList.add('current');
    remaining = durationMs[tile.id];
    const movie = tile.querySelector('video');
    if (movie) {
      movie.loop = mobile.matches || tile.id === 'reactions';
      if (tile.id !== 'reactions' && movie.readyState > 0) movie.currentTime = 0;
    }
    running = false;
    featureGrid.classList.remove('running');
    featureGrid.dispatchEvent(new Event('playback'));
    update();
  }
  function measure() {
    frame = 0;
    const r = featureGrid.getBoundingClientRect();
    visible =
      Math.min(innerHeight, r.bottom) - Math.max(0, r.top) > Math.min(innerHeight, r.height) * 0.16;
    if (visible && !hovered) {
      if (mobile.matches) {
        const distance = (card) => {
          const rect = card.getBoundingClientRect();
          return Math.abs((rect.top + rect.bottom - innerHeight) / 2);
        };
        const nearest = cards.reduce((a, b) => (distance(a) <= distance(b) ? a : b));
        if (!active || distance(nearest) + 18 < distance(active)) choose(nearest);
      } else if (!active) choose(preferred || cards[0]);
    }
    update();
  }
  function queue() {
    if (!frame) frame = requestAnimationFrame(measure);
  }
  // Учитываем всю карточку, включая видео и вложенные кнопки.
  function trackMouse(e) {
    if (e.pointerType === 'touch' || e.sourceCapabilities?.firesTouchEvents) return;
    if (isFrozen() || isMarking() || dialog.open) return;
    const card =
      e.type === 'blur' || e.type === 'pointercancel' || e.type === 'mouseleave'
        ? null
        : cards.find((tile) => {
            const r = tile.getBoundingClientRect();
            return (
              e.clientX >= r.left &&
              e.clientX < r.right &&
              e.clientY >= r.top &&
              e.clientY < r.bottom
            );
          });
    // Неподвижный курсор не должен останавливать автоматическую смену карточек.
    if ((card || null) === hovered) return;
    hovered = card || null;
    if (card) choose(card, true);
    if (card || mobile.matches) queue();
  }
  for (const type of ['pointerover', 'pointermove', 'mousemove', 'pointercancel'])
    document.addEventListener(type, trackMouse, { capture: true, passive: true });
  document.addEventListener('mouseleave', trackMouse);
  window.addEventListener('blur', trackMouse);
  for (const card of cards) {
    const movie = card.querySelector('video');
    if (movie)
      movie.addEventListener('ended', () => {
        if (card === active && movie.ended) advance();
      });
  }
  function interact(e) {
    if (isFrozen() || isMarking() || reducedMotion.matches) return;
    const tile = e.target.closest('.tile');
    if (!tile || tile.id === 'quality' || (hovered && hovered !== tile && e.type === 'focusin'))
      return;
    if (tile !== active) choose(tile);
    else if (tile.id !== 'clips') {
      remaining = durationMs[tile.id];
      arm();
    }
  }
  featureGrid.addEventListener('click', interact, true);
  featureGrid.addEventListener('focusin', interact);
  editor.addEventListener('blur', () => {
    if (active?.id === 'chat') {
      remaining = durationMs.chat;
      arm();
    }
  });
  addEventListener('hashchange', () => {
    preferred = cards.find((el) => '#' + el.id === location.hash);
    if (preferred && !mobile.matches) choose(preferred);
  });
  addEventListener('scroll', queue, { passive: true });
  addEventListener('resize', queue);
  mobile.addEventListener('change', () => {
    hovered = null;
    choose(active || cards[0], true);
    queue();
  });
  observePlayback(update);
  reducedMotion.addEventListener('change', update);
  measure();
}

function ownsStage(tile) {
  return featureActive(tile) && featureGrid.classList.contains('running');
}
// Загрузка локального видео в первый экран не меняет демонстрацию клипа.

function initClip() {
  const preview = $('#preview');
  const files = [
    ['assets/moment.mp4', 'assets/moment.webp'],
    ['assets/moment-mobile.mp4', 'assets/moment-mobile.webp'],
  ];

  function playback() {
    if (!ownsStage(preview.parentElement)) {
      preview.pause();
      return;
    }
    preview.play().catch(() => {});
  }
  function selectFormat() {
    const [url, poster] = files[Number(mobile.matches)];
    preview.muted = true;
    preview.poster = poster;
    preview.src = url;
    playback();
  }
  selectFormat();
  mobile.addEventListener('change', selectFormat);
  featureGrid.addEventListener('playback', playback);
}
// Моменты склеек камер заданы в кадрах при частоте 30 кадров/с.
const cuts = [0, 114 / 30, 229 / 30];

function cameraPose(time, duration) {
  const t = time + 0.0001;
  const index = t < cuts[1] ? 0 : t < cuts[2] ? 1 : 2;
  const age = t - cuts[index],
    left = (cuts[index + 1] || duration) - t;
  const ramp = (x) => Math.min(1, Math.max(0, x));
  const ease = (x) => {
    const u = ramp(x);
    return u * u * (3 - 2 * u);
  };
  const move = ease(1 - left / (index === 2 ? 0.94 : 0.72));
  const arc = Math.sin(move * Math.PI);
  const press = ease(1 - left / 0.115) + 1 - ease(age / 0.17);
  const click = ramp(age / 0.42);
  return {
    index,
    row: index + move * (index === 2 ? -2 : 1),
    x: 0.66 - 0.24 * arc - 1.02 * ease((age - 0.4) / 0.86) * ease((left - 0.7) / 0.65),
    y: 0.66 + 0.12 * ease((age - 0.4) / 0.86) * ease((left - 0.7) / 0.65),
    scale: 1 - 0.17 * press,
    button: 1 - 0.07 * press,
    hit: 1 - click,
    ring: 0.48 + 1.04 * ease(click),
  };
}

function initCameras() {
  const box = $('#cameras'),
    clip = box.querySelector('video');
  const buttons = all('#cameras button'),
    hand = box.querySelector('.cam-hand'),
    pulse = hand.firstElementChild;
  let manual = false,
    previous = -1,
    handle = null;
  const accurate = 'requestVideoFrameCallback' in clip;
  function paint(time) {
    const p = cameraPose(time, clip.duration || 412 / 30);
    if (p.index !== previous) {
      buttons.forEach((b, i) => b.setAttribute('aria-pressed', String(i === p.index)));
      previous = p.index;
    }
    const b = buttons[p.index];
    buttons.forEach((el, i) => (el.style.scale = i === p.index ? p.button : 1));
    hand.style.left = 100 * p.x + '%';
    hand.style.top =
      p.row * (buttons[1].offsetTop - buttons[0].offsetTop) + p.y * b.offsetHeight + 'px';
    hand.style.scale = p.scale;
    pulse.style.opacity = p.hit;
    pulse.style.scale = p.ring;
  }
  function frame(_, data) {
    handle = null;
    paint(data?.mediaTime ?? clip.currentTime);
    if (!clip.paused) schedule();
  }
  function schedule() {
    if (handle === null)
      handle = accurate ? clip.requestVideoFrameCallback(frame) : requestAnimationFrame(frame);
  }
  function sync() {
    if (!ownsStage(box)) {
      clip.pause();
      return;
    }
    clip.play().catch((err) => {
      if (err.name === 'NotAllowedError') box.classList.add('manual');
    });
  }
  clip.muted = true;
  // Скорость ролика зависит от длительности показа карточки.
  function setCameraSpeed() {
    if (Number.isFinite(clip.duration) && clip.duration > 0)
      clip.defaultPlaybackRate = clip.playbackRate = (clip.duration * 1000) / durationMs.cameras;
  }
  clip.addEventListener('loadedmetadata', setCameraSpeed);
  setCameraSpeed();
  clip.addEventListener('playing', schedule);
  clip.addEventListener('seeked', () => paint(clip.currentTime));
  buttons.forEach(
    (b, i) =>
      (b.onclick = () => {
        if (isMarking() || isFrozen()) return;
        manual = true;
        box.classList.add('manual');
        clip.currentTime = cuts[i] + 0.001;
        paint(cuts[i]);
        sync();
      }),
  );
  clip.addEventListener('timeupdate', () => {
    if (manual && clip.currentTime - cuts[previous] > 0.55) {
      manual = false;
      box.classList.remove('manual');
      if (reducedMotion.matches) sync();
    }
  });
  featureGrid.addEventListener('playback', sync);
  new ResizeObserver(() => paint(clip.currentTime)).observe(box);
  paint(0);
}

function initChatAndQuality() {
  const quality = $('.quality'),
    chat = $('.chat'),
    list = $('.chat-lines');
  const input = chat.querySelector('input'),
    send = chat.querySelector('button'),
    demo = $('.typing-demo');
  const audience = [
    'ещё одну 🙏',
    'вот это бас',
    'весь зал поёт',
    'как же красиво',
    'мурашки',
    'что за трек?',
    'это мой любимый',
    'свет 🔥',
    'хочу на бис',
    'слышу весь зал',
  ];
  const drafts = ['Пушечное выступление', 'Слушаю на повторе', 'Вот это финал 🔥', 'Жду ещё одну!'];
  let timer = 0,
    room = 0,
    draft = 0,
    typed = 0;

  function append(text) {
    const p = document.createElement('p');
    p.textContent = text;
    list.firstElementChild.remove();
    list.append(p);
    if (reducedMotion.matches) return;
    for (const line of list.children) {
      line.getAnimations().forEach((a) => a.cancel());
      line.animate(
        [
          { transform: 'translateY(' + list.clientHeight / 3 + 'px)', opacity: line === p ? 0 : 1 },
          { transform: 'none', opacity: 1 },
        ],
        { duration: 420, easing: 'cubic-bezier(.18,.75,.22,1)' },
      );
    }
  }
  function next() {
    timer = 0;
    if (!canRun()) return;
    const letters = Array.from(drafts[draft % drafts.length]);
    if (typed < letters.length) {
      demo.textContent = letters.slice(0, ++typed).join('');
      if (typed === 5) append(audience[room++ % audience.length]);
      timer = setTimeout(next, typed === letters.length ? 180 : 60 + Math.random() * 25);
    } else {
      append(demo.textContent);
      demo.textContent = '';
      typed = 0;
      draft++;
      timer = setTimeout(next, 1850);
    }
  }
  function canRun() {
    return ownsStage(chat) && !input.value && !chat.contains(document.activeElement);
  }
  function update() {
    quality.classList.toggle('playing', ownsStage(quality));
    send.disabled = !input.value.trim();
    clearTimeout(timer);
    if (
      !featureActive(chat) ||
      reducedMotion.matches ||
      input.value ||
      chat.contains(document.activeElement)
    ) {
      demo.textContent = '';
      typed = 0;
    }
    if (canRun()) next();
  }
  featureGrid.addEventListener('playback', update);
  chat.addEventListener('focusin', update);
  chat.addEventListener('focusout', () => queueMicrotask(update));
  input.addEventListener('input', update);
  chat.onsubmit = (e) => {
    e.preventDefault();
    if (!input.value.trim() || isMarking() || isFrozen()) return;
    append(input.value.trim());
    input.value = '';
    input.blur();
    update();
  };
}

function initReactions() {
  const zone = $('#reactions'),
    movie = zone.querySelector('video');
  const icons = ['assets/love.svg', 'assets/bolt.svg', 'assets/flame.svg'];
  const live = new Set();
  let timer,
    energy = 0,
    last = -Infinity,
    sequence = 0;
  const rand = (min, max) => min + Math.random() * (max - min);
  const clamp = (n, min, max) => Math.max(min, Math.min(max, n));
  function emit(x, y, ambient, index = 0) {
    if (live.size >= 48) {
      const oldest = live.values().next().value;
      oldest.getAnimations().forEach((a) => a.cancel());
      oldest.remove();
      live.delete(oldest);
    }
    const el = new Image();
    const kind = sequence++ % 3;
    el.alt = '';
    el.className = 'burst';
    el.src = icons[kind];
    el.draggable = false;
    const size = ambient ? rand(10, 15) : index ? rand(8, 15) : 20;
    el.style.cssText = 'left:' + x + '%;top:' + y + '%;width:' + size + '%';
    live.add(el);
    zone.append(el);
    const fadeOnly = reducedMotion.matches;
    const peak = ambient ? 0.78 : 1,
      drift = rand(-1, 1);
    const travel = ambient ? rand(38, 59) : Math.min(y + 6, rand(34, 66));
    const side = clamp(x + drift * (ambient ? 12 : 24 + energy * 3), 9, 91) - x;
    const tilt = rand(-18, 18),
      arc = rand(-10, 10);
    // По горизонтали смещаем на ширину иконки, по вертикали — на высоту карточки.
    const ratio = zone.clientHeight / Math.max(1, zone.clientWidth);
    const point = (p, scale, opacity) => {
      const dx = ((side * p + arc * Math.sin(p * Math.PI)) * 100) / size;
      const dy = ((-travel * p + Math.max(0, 15 - y) * Math.sin(Math.PI * p)) * ratio * 100) / size;
      return {
        opacity,
        transform:
          'translate(' +
          dx +
          '%,' +
          dy +
          '%) rotate(' +
          tilt * (p * 2 - 1) +
          'deg) scale(' +
          scale +
          ')',
      };
    };
    const frames = fadeOnly
      ? [{ opacity: 1 }, { opacity: 0 }]
      : [
          { ...point(0, 0.35, 0), offset: 0 },
          { ...point(0.045, 1.12, peak), offset: 0.1 },
          { ...point(0.16, 0.97, peak), offset: 0.21 },
          { ...point(0.47, 1, peak * 0.95), offset: 0.48 },
          { ...point(0.77, 0.85, peak * 0.68), offset: 0.75 },
          { ...point(1, 0.54, 0), offset: 1 },
        ];
    const fx = el.animate(frames, {
      duration: fadeOnly ? 260 : ambient ? rand(2450, 3150) : rand(1020, 1570),
      delay: index * 36,
      fill: 'both',
    });
    fx.onfinish = fx.oncancel = () => {
      el.remove();
      live.delete(el);
    };
  }
  function background() {
    if (performance.now() - last > 520) emit(rand(64, 86), rand(83, 94), true);
    timer = setTimeout(background, rand(840, 1250));
  }
  function sync() {
    clearTimeout(timer);
    if (!ownsStage(zone)) {
      movie.pause();
      if (!isFrozen()) for (const el of live) el.getAnimations().forEach((a) => a.cancel());
      return;
    }
    movie.play().catch(() => {});
    background();
  }
  movie.muted = true;
  zone.addEventListener('click', (e) => {
    if (isMarking() || isFrozen()) return;
    if (movie.paused && ownsStage(zone)) movie.play().catch(() => {});
    const rect = zone.getBoundingClientRect();
    const x = e.detail ? ((e.clientX - rect.left) * 100) / rect.width : 70;
    const y = e.detail ? ((e.clientY - rect.top) * 100) / rect.height : 75;
    const now = performance.now();
    energy = Math.min(5, energy * Math.exp(-(now - last) / 640) + 1);
    last = now;
    const count = reducedMotion.matches ? 1 : 2 + Math.floor(energy * 1.6);
    for (let i = 0; i < count; i++) emit(clamp(x, 5, 95), clamp(y, 5, 96), false, i);
  });
  featureGrid.addEventListener('playback', sync);
}

export function initFeatures() {
  initClip();
  initCameras();
  initChatAndQuality();
  initReactions();
  installSequence();
}
