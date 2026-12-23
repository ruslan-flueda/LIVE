import { $, all, reducedMotion } from './shared.js';
// Прогреваем сами элементы, чтобы плееры использовали тот же буфер при скролле.

export function preloadMedia() {
  const wall = $('.wall');
  const hero = $('#concert'),
    cover = $('.heroImage');
  const posters = all('.reel img');
  const movies = all('video:not(#concert)');
  const light = reducedMotion.matches || navigator.connection?.saveData;
  const wait = (node, event, ms) =>
    new Promise((resolve) => {
      const finish = () => {
        clearTimeout(timer);
        node.removeEventListener(event, finish);
        node.removeEventListener('error', finish);
        resolve();
      };
      const timer = setTimeout(finish, ms);
      node.addEventListener(event, finish);
      node.addEventListener('error', finish);
    });

  function warmImage(img) {
    if (img.dataset.src) {
      img.src = img.dataset.src;
      delete img.dataset.src;
    }
    img.loading = 'eager';
    if (!img.complete) return wait(img, 'load', 4000);
  }
  function warmVideo(video) {
    if (video.preload === 'auto' || !video.paused) return;
    video.preload = 'auto';
    if (video.readyState < 3) return wait(video, 'canplay', 5000);
  }

  // Быстрый скролл и ссылки на секцию обходят фоновую очередь.
  const near = new IntersectionObserver(
    (entries) => {
      for (const { target, isIntersecting } of entries) {
        if (!isIntersecting) continue;
        near.unobserve(target);
        if (target === wall) posters.forEach(warmImage);
        else if (target instanceof HTMLVideoElement) warmVideo(target);
        else warmImage(target);
      }
    },
    { rootMargin: '100% 0px' },
  );
  near.observe(wall);
  const pictures = all('img[loading="lazy"]');
  pictures.forEach((img) => near.observe(img));
  if (!light) movies.forEach((video) => near.observe(video));

  async function drain(queue, warm) {
    while (queue.length) {
      if (document.hidden) await wait(document, 'visibilitychange', 30000);
      if (!document.hidden) await warm(queue.shift());
    }
  }
  async function start() {
    if (!cover.complete && hero.readyState < 2)
      await Promise.race([wait(cover, 'load', 1100), wait(hero, 'loadeddata', 1100)]);
    $('.intro')?.classList.add('done');
    if (light) return;
    if (hero.readyState < 3) await wait(hero, 'canplay', 1800);
    if (document.readyState !== 'complete') await wait(window, 'load', 1200);
    const images = [...pictures, ...posters];
    drain(images, warmImage);
    drain(images, warmImage);
    drain(movies, warmVideo);
  }
  start();
}
