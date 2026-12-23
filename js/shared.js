export const $ = (selector) => document.querySelector(selector);
export const all = (selector) => [...document.querySelectorAll(selector)];
export const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');
export const mobile = matchMedia('(max-width:760px)');
export const isFrozen = () => document.documentElement.classList.contains('live-frozen');
export const isMarking = () => document.documentElement.classList.contains('live-marking');
export const dialog = $('dialog');

export function observePlayback(update) {
  document.addEventListener('visibilitychange', update);
  document.addEventListener('live-review-freeze', update);
  new MutationObserver(update).observe(dialog, { attributes: true, attributeFilter: ['open'] });
}

export function showDialog(title, description = '') {
  const content = $('.content');
  const heading = document.createElement('h2');
  heading.textContent = title;
  content.replaceChildren(heading);
  if (description) {
    const text = document.createElement('p');
    text.textContent = description;
    content.append(text);
  }
  if (!dialog.open) dialog.showModal();
  dialog.scrollTop = 0;
}
