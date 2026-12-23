import {
  $,
  all,
  mobile,
  reducedMotion,
  isMarking,
  isFrozen,
  dialog,
  observePlayback,
} from './shared.js';

export function initMeeting() {
  const meeting = $('.call video');
  let meetingVisible = false;

  function setMeetingLayout() {
    meeting.poster = mobile.matches ? 'assets/meeting-mobile.jpg' : 'assets/meeting.webp';
  }
  setMeetingLayout();
  mobile.addEventListener('change', () => {
    setMeetingLayout();
    meeting.load();
    syncMeeting();
  });

  function syncMeeting() {
    if (!meetingVisible || document.hidden || dialog.open || isFrozen() || reducedMotion.matches) {
      if (!meeting.paused) meeting.pause();
      return;
    }
    if (meeting.paused)
      meeting.play().catch(() => {
        /* Остаётся статичная обложка. */
      });
  }
  new IntersectionObserver(
    ([entry]) => {
      meetingVisible = entry.intersectionRatio >= 0.15;
      syncMeeting();
    },
    { threshold: 0.15 },
  ).observe(meeting);
  observePlayback(syncMeeting);
  reducedMotion.addEventListener('change', syncMeeting);
}

export function initCarousel() {
  // На соседних слайдах видны обложки, играет только центральный фрагмент.
  const carousel = $('#behind'),
    strip = $('.slides'),
    slides = all('.slides video');
  const previewStarts = slides.map((video) => Number(video.dataset.start));
  let fullClip = false;
  const wrap = (value, length) => ((value % length) + length) % length;
  let position = 0,
    selected = 0,
    animationId = 0,
    drag = null,
    stopped = reducedMotion.matches;
  let onScreen = false,
    trackpadAt = -Infinity;
  // Для двух материалов слева и справа нужен один и тот же сосед.
  // Дальнюю копию рисуем постером, не создавая ещё один видеоплеер.
  const mirrors = slides.map((video) => {
    const poster = new Image();
    poster.alt = '';
    poster.draggable = false;
    poster.src = video.poster;
    poster.setAttribute('aria-hidden', 'true');
    strip.append(poster);
    return poster;
  });

  function placeClip(node, x) {
    const distance = Math.abs(x);
    node.hidden = distance > 1.4;
    if (node.hidden) return;
    const gap = mobile.matches ? 106 : 69;
    const strength = Math.min(1, distance);
    node.style.transform =
      'translateX(' +
      x * gap +
      'vw) rotateY(' +
      -x * 16 +
      'deg) scale(' +
      (1 - 0.07 * strength) +
      ')';
    node.style.opacity = String(1 - 0.55 * strength);
    node.style.zIndex = String(5 - Math.round(distance * 2));
  }

  function drawSlides() {
    slides.forEach((video, i) => {
      const x = wrap(i - position + 1, slides.length) - 1;
      placeClip(video, x);
      placeClip(mirrors[i], x < 0 ? x + 2 : x - 2);
    });
  }

  function canPlayClip() {
    return (
      !stopped &&
      !drag &&
      !isMarking() &&
      !isFrozen() &&
      onScreen &&
      !document.hidden &&
      !dialog.open
    );
  }

  function syncClips() {
    const active = slides[selected];
    slides.forEach((video, i) => {
      video.setAttribute('aria-hidden', String(i !== selected));
      if (i !== selected) video.pause();
    });
    if (!canPlayClip()) {
      active.pause();
      return;
    }
    if (!fullClip && active.currentTime < previewStarts[selected] - 0.05)
      active.currentTime = previewStarts[selected];
    if (!active.paused) return;
    active.play().catch((err) => {
      if (err.name === 'AbortError' || active !== slides[selected] || !canPlayClip()) return;
      stopped = true;
      syncClips();
    });
  }

  function toggleClip() {
    if (!fullClip) {
      fullClip = true;
      stopped = false;
      slides[selected].currentTime = 0;
    } else stopped = !stopped;
    syncClips();
  }

  function moveSlide(next) {
    if (isFrozen()) return;
    cancelAnimationFrame(animationId);
    const previous = selected;
    // Переносим обе координаты на один период при переходе через край.
    selected = wrap(next, slides.length);
    position += selected - next;
    if (previous !== selected) {
      fullClip = false;
      if (reducedMotion.matches) stopped = true;
      if (slides[selected].readyState) slides[selected].currentTime = previewStarts[selected];
    }
    const from = position;
    const delta = selected - from;
    const start = performance.now();
    function frame(now) {
      const t = reducedMotion.matches ? 1 : clampSlide((now - start) / 650, 0, 1);
      position = from + delta * (1 - Math.pow(1 - t, 4));
      if (t === 1) position = selected;
      drawSlides();
      if (t < 1) animationId = requestAnimationFrame(frame);
      else
        slides.forEach((video, i) => {
          if (i !== selected && video.readyState) video.currentTime = previewStarts[i];
        });
    }
    frame(start);
    syncClips();
  }
  const clampSlide = (v, min, max) => Math.max(min, Math.min(v, max));
  slides.forEach((video, i) => {
    video.addEventListener('loadedmetadata', () => {
      if (video.paused && !video.currentTime && !(fullClip && i === selected))
        video.currentTime = previewStarts[i];
    });
    video.addEventListener('timeupdate', () => {
      if (i === selected && !fullClip && canPlayClip() && video.currentTime >= previewStarts[i] + 6)
        moveSlide(i + 1);
    });
    video.addEventListener('ended', () => {
      if (i === selected && canPlayClip()) moveSlide(i + 1);
    });
  });
  carousel.addEventListener('keydown', (e) => {
    if (e.key === ' ' && e.target === carousel) {
      e.preventDefault();
      toggleClip();
      return;
    }
    if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') {
      e.preventDefault();
      moveSlide(selected + (e.key === 'ArrowRight' ? 1 : -1));
    }
  });
  new MutationObserver(syncClips).observe(document.documentElement, {
    attributes: true,
    attributeFilter: ['class'],
  });
  strip.addEventListener('pointerdown', (e) => {
    if (e.button !== 0 || !e.isPrimary || isMarking() || isFrozen()) return;
    cancelAnimationFrame(animationId);
    drag = {
      id: e.pointerId,
      x: e.clientX,
      from: position,
      at: e.timeStamp,
      width: slides[0].offsetWidth || innerWidth * 0.64,
    };
    strip.setPointerCapture(e.pointerId);
    strip.classList.add('dragging');
    syncClips();
  });
  strip.addEventListener('pointermove', (e) => {
    if (e.pointerId !== drag?.id) return;
    position = drag.from + clampSlide((drag.x - e.clientX) / drag.width, -1.1, 1.1);
    drawSlides();
  });

  function drop(e) {
    if (e.pointerId !== drag?.id) return;
    const distance = drag.x - e.clientX;
    const changed =
      e.type === 'pointerup' &&
      (Math.abs(distance) > drag.width * 0.14 ||
        (Math.abs(distance) > 25 && e.timeStamp - drag.at < 350));
    let next = changed ? Math.round(drag.from) + Math.sign(distance) : Math.round(position);
    if (e.type === 'pointerup' && Math.abs(distance) < 6) {
      const bounds = slides[selected].getBoundingClientRect();
      if (e.clientX < bounds.left) next = selected - 1;
      else if (e.clientX > bounds.right) next = selected + 1;
      else {
        next = selected;
        toggleClip();
      }
    }
    drag = null;
    strip.classList.remove('dragging');
    moveSlide(next);
  }
  ['pointerup', 'pointercancel', 'lostpointercapture'].forEach((type) =>
    strip.addEventListener(type, drop),
  );
  strip.addEventListener(
    'wheel',
    (e) => {
      if (
        drag ||
        isMarking() ||
        isFrozen() ||
        e.ctrlKey ||
        Math.abs(e.deltaX) <= Math.abs(e.deltaY)
      )
        return;
      e.preventDefault();
      if (Math.abs(e.deltaX) > 4 && e.timeStamp - trackpadAt > 620) {
        trackpadAt = e.timeStamp;
        moveSlide(selected + Math.sign(e.deltaX));
      }
    },
    { passive: false },
  );
  new IntersectionObserver(
    ([entry]) => {
      onScreen = entry.intersectionRatio >= 0.15;
      syncClips();
    },
    { threshold: 0.15 },
  ).observe(carousel);

  function mediaState() {
    if (isFrozen()) cancelAnimationFrame(animationId);
    else if (!drag && position !== selected) moveSlide(selected);
    syncClips();
  }
  observePlayback(mediaState);
  reducedMotion.addEventListener('change', () => {
    stopped = reducedMotion.matches;
    mediaState();
  });
  addEventListener('resize', drawSlides);
  mobile.addEventListener('change', drawSlides);
  drawSlides();
  syncClips();
}
