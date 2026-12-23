import { $, dialog, showDialog, isFrozen, reducedMotion, observePlayback } from './shared.js';
import { scenes, users } from './content.js';

export function initHero() {
  const video = $('#concert'),
    sound = $('#sound'),
    player = $('.player');
  const feed = $('#comments'),
    fx = $('.hero-fx');
  const particles = Array.from({ length: 4 }, () => {
    const el = document.createElement('div'),
      icon = new Image();
    icon.alt = '';
    el.append(icon);
    fx.append(el);
    return { el, icon };
  });
  let lastScene = -1,
    lastLine = -1;
  function render(time) {
    const frame = Math.floor(time * 30 + 0.001);
    let scene = 0;
    while (scene + 1 < scenes.length && frame >= scenes[scene + 1].start) scene++;
    const { start, icons, period, lines } = scenes[scene];
    const age = Math.max(0, time - start / 30);
    const line = Math.min(lines.length - 4, Math.max(0, Math.floor(age / 1.45)));
    if (scene !== lastScene || line !== lastLine) {
      if (scene !== lastScene || line !== lastLine + 1) feed.replaceChildren();
      else feed.firstElementChild.remove();
      for (let i = line + feed.children.length; i < line + 4; i++) {
        const p = document.createElement('p'),
          name = document.createElement('span');
        name.textContent = users[(scene * 5 + i) % users.length] + ': ';
        p.append(name, lines[i]);
        feed.append(p);
      }
      lastScene = scene;
      lastLine = line;
    }
    // Реакции привязаны ко времени видео, поэтому паузы и повторы не сбивают ритм.
    const beat = reducedMotion.matches ? 0.25 : age / period + 0.25;
    particles.forEach(({ el, icon }, i) => {
      const progress = ((beat + i) % 4) / 4;
      const kind = icons[(Math.floor((beat + i) / 4) + i) % 4];
      if (icon.dataset.kind !== kind) {
        icon.dataset.kind = kind;
        icon.src = 'assets/' + kind + '.svg';
      }
      const x = 35 + [0, 113, 50, 157][i] + Math.sin(progress * 6 + i) * 23;
      const opacity = Math.min(1, progress * 7, (1 - progress) * 4);
      el.style.opacity = opacity;
      el.style.transform =
        'translate(' +
        x +
        '%,' +
        (270 - progress * 345) +
        '%) rotate(' +
        (progress - 0.5) * 24 * (i % 2 ? 1 : -1) +
        'deg) scale(' +
        (0.88 + i * 0.09) * (0.6 + 0.4 * opacity) +
        ')';
    });
  }
  let visible = true,
    paused = reducedMotion.matches,
    customURL = '',
    raf = 0;
  function tick() {
    raf = 0;
    if (video.paused || customURL) return;
    render(video.currentTime);
    raf = requestAnimationFrame(tick);
  }
  function soundState() {
    sound.setAttribute('aria-pressed', String(!video.muted));
    sound.setAttribute('aria-label', video.muted ? 'Включить звук' : 'Выключить звук');
  }
  // Плавно меняем громкость даже при резкой прокрутке.
  let fadeFrame = 0,
    lastFade = 0;
  function fadeVolume(now) {
    fadeFrame = 0;
    if (video.muted || video.paused) return;
    const rect = player.getBoundingClientRect();
    const height = Math.min(innerHeight, rect.height);
    const shown = Math.min(innerHeight, rect.bottom) - Math.max(0, rect.top);
    const x = height ? Math.max(0, Math.min(1, shown / height)) : 0;
    const target = visible ? x * x * (3 - 2 * x) : 0;
    const elapsed = Math.max(0, now - lastFade);
    lastFade = now;
    const next = target + (video.volume - target) * Math.exp(-elapsed / 75);
    if (Math.abs(next - target) < 0.002) {
      video.volume = target;
      if (!visible) video.pause();
    } else {
      video.volume = next;
      fadeFrame = requestAnimationFrame(fadeVolume);
    }
  }
  function queueFade() {
    if (fadeFrame || video.muted || video.paused) return;
    lastFade = performance.now();
    fadeFrame = requestAnimationFrame(fadeVolume);
  }
  window.addEventListener('scroll', queueFade, { passive: true });
  window.addEventListener('resize', queueFade);
  function playState() {
    const stop = isFrozen() || paused || document.hidden || dialog.open;
    player.classList.toggle('paused', stop || !visible);
    if (stop || (!visible && video.muted)) {
      video.pause();
      return;
    }
    if (!visible) {
      queueFade();
      return;
    }
    video.play().catch((err) => {
      if (err.name === 'NotAllowedError' && !video.muted) {
        video.muted = true;
        soundState();
        video.play().catch(() => {});
      }
    });
  }
  video.muted = true;
  soundState();
  sound.onclick = () => {
    if (video.muted) video.volume = 0;
    paused = false;
    video.muted = !video.muted;
    soundState();
    playState();
    queueFade();
  };
  video.onvolumechange = () => {
    if (sound.getAttribute('aria-pressed') !== String(!video.muted)) soundState();
  };
  video.onplaying = () => {
    video.classList.add('ready');
    queueFade();
    if (!raf) tick();
  };
  video.onseeked = () => {
    if (!customURL) render(video.currentTime);
  };
  video.onerror = () => {
    video.classList.remove('ready');
    video.muted = true;
    soundState();
    if (customURL) showDialog('Не получилось открыть ролик', 'Попробуй MP4 с видеокодеком H.264.');
  };
  player.ondragover = (e) => {
    e.preventDefault();
    player.classList.add('over');
  };
  player.ondragleave = () => player.classList.remove('over');
  player.ondrop = (e) => {
    e.preventDefault();
    player.classList.remove('over');
    const file = e.dataTransfer.files[0];
    if (!file?.type.startsWith('video/')) return;
    if (customURL) URL.revokeObjectURL(customURL);
    customURL = URL.createObjectURL(file);
    paused = false;
    video.muted = true;
    soundState();
    $('.feed').hidden = true;
    video.src = customURL;
    playState();
  };
  observePlayback(playState);
  new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
    playState();
  }).observe(player);
  reducedMotion.addEventListener('change', () => {
    paused = reducedMotion.matches;
    playState();
  });
  render(0);
  if (!video.paused && video.readyState >= 2) video.onplaying();
  playState();
}
