import { $, all, mobile, reducedMotion, isFrozen } from './shared.js';

export function initMotion() {
  const collage = $('.together');
  const collageStage = $('.collage-stage');
  const photos = all('.together picture');
  // Верхняя пара, затем боковые и нижние фото. На телефоне справа один кадр.
  const desktopPhotos = [0, 4, 1, 5, 2, 3].map((i) => photos[i]);
  const mobilePhotos = [0, 5, 1, 2, 3].map((i) => photos[i]);
  let lastProgress = -1,
    lastSequence;

  function stageCollage(rect) {
    const sequence = mobile.matches ? mobilePhotos : desktopPhotos;
    const hold = Math.max(1, rect.height - collageStage.offsetHeight);
    const progress = Math.min(1, Math.max(0, -rect.top / hold));
    if (progress === lastProgress && sequence === lastSequence) return;
    lastProgress = progress;
    lastSequence = sequence;
    // Один участок прокрутки на фото, последние 6% — собранный коллаж.
    const step = (progress * sequence.length) / 0.94;
    sequence.forEach((photo, i) => {
      const t = Math.max(0, Math.min(1, step - i));
      photo.style.setProperty('--away', ((1 - t) ** 3 * (1 + 1.5 * t)).toFixed(5));
    });
  }
  collage.classList.add('pinned');
  const motion = all('.motion');
  const storyMedia = new Map(
    all('#closer article').map((section) => [section, section.querySelector(':scope > div')]),
  );

  function stage(distance, start, end) {
    const t = Math.max(0, Math.min(1, (distance - start) / (end - start)));
    return (t * t * (3 - 2 * t)).toFixed(3);
  }
  let scheduled = false;

  function refresh() {
    scheduled = false;
    if (isFrozen()) return;
    motion.forEach((section) => {
      if (reducedMotion.matches) {
        for (const key of ['--offset', '--fold', '--artist', '--media'])
          section.style.removeProperty(key);
        return;
      }
      const rect = section.getBoundingClientRect();
      if (section === collage) {
        stageCollage(rect);
        return;
      }
      const media = storyMedia.get(section);
      if (media) {
        const track = section.parentElement.getBoundingClientRect();
        // Разница координат растёт только во время фиксации. Последняя четверть — на чтение.
        const pinned = (rect.top - track.top) / Math.max(1, track.height - rect.height);
        const entry =
          (innerHeight - rect.top - media.offsetTop) / Math.min(innerHeight, rect.height * 1.35);
        section.style.setProperty('--media', stage(entry, 0, 0.4));
        section.style.setProperty('--artist', stage(pinned, 0.06, 0.74));
      }
      const offset = Math.min(
        1,
        Math.max(-1, (rect.top + rect.height * 0.5 - innerHeight * 0.5) / innerHeight),
      );
      section.style.setProperty('--offset', offset.toFixed(3));
      section.style.setProperty('--fold', Math.min(1, Math.max(0, offset * 1.65)).toFixed(3));
    });
  }

  function requestRefresh() {
    if (!scheduled) {
      scheduled = true;
      requestAnimationFrame(refresh);
    }
  }
  addEventListener('scroll', requestRefresh, { passive: true });
  addEventListener('resize', requestRefresh);
  reducedMotion.addEventListener('change', requestRefresh);
  document.addEventListener('live-review-freeze', requestRefresh);
  mobile.addEventListener('change', requestRefresh);
  refresh();
  const stack = $('.stack');
  $('#tickets').onpointermove = (e) => {
    if (isFrozen() || reducedMotion.matches || e.pointerType !== 'mouse') return;
    const rect = e.currentTarget.getBoundingClientRect();
    stack.style.setProperty('--ry', (e.clientX / innerWidth - 0.5) * 12 + 'deg');
    stack.style.setProperty('--rx', (0.5 - (e.clientY - rect.top) / rect.height) * 9 + 'deg');
  };
  $('#tickets').onpointerleave = () => !isFrozen() && stack.removeAttribute('style');
  const finale = $('.end');
  new IntersectionObserver(([entry]) =>
    finale.classList.toggle('in-view', entry.isIntersecting),
  ).observe(finale);
  const reveal = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        const item = entry.target;
        reveal.unobserve(item);
        if (!reducedMotion.matches)
          item.animate(
            [
              { opacity: 0, translate: '0 32px' },
              { opacity: 1, translate: '0 0' },
            ],
            {
              duration: 760,
              delay: (Number(item.dataset.order) || 0) * 65,
              easing: 'cubic-bezier(.16,1,.3,1)',
              fill: 'backwards',
            },
          );
      });
    },
    { threshold: 0.08 },
  );
  all('.cards .card,.tile,.end>div,.wide h2').forEach((el) => {
    if (el.matches('.card,.tile'))
      el.dataset.order = mobile.matches ? 0 : [...el.parentElement.children].indexOf(el);
    reveal.observe(el);
  });
}
