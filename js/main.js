import { initPage } from './page.js';
import { initHero } from './hero.js';
import { initFeatures } from './features.js';
import { initMeeting, initCarousel } from './stories.js';
import { initMotion } from './motion.js';
import { preloadMedia } from './preload.js';

// Сначала создаём карточки. Анимации и предзагрузка работают с готовой разметкой.
initPage();
initHero();
initFeatures();
initMeeting();
initCarousel();
initMotion();
preloadMedia();
