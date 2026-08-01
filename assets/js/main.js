/* KRU MUAY THAI — interactions */

// --- Hero video ---
// Mobile browsers routinely ignore the autoplay attribute even when the video
// is muted and inline: iOS Low Power Mode, Android data saver, and Chrome's
// autoplay policy all block it. The result is a frozen poster frame. So ask
// again from JS, and retry on the first touch if the browser still refuses.
const heroVideo = document.querySelector('.hero__video');
if (heroVideo) {
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (reduceMotion) {
    heroVideo.removeAttribute('autoplay');
    heroVideo.pause();
  } else {
    heroVideo.muted = true; // must be set as a property before play() on iOS
    const tryPlay = () => heroVideo.play().catch(() => {});
    tryPlay();
    heroVideo.addEventListener('loadeddata', tryPlay, { once: true });
    ['touchstart', 'click', 'scroll'].forEach((evt) =>
      document.addEventListener(evt, tryPlay, { once: true, passive: true })
    );
  }
}

// --- Mobile nav ---
const toggle = document.querySelector('.nav-toggle');
const nav = document.querySelector('.nav');
if (toggle && nav) {
  toggle.addEventListener('click', () => {
    const open = nav.dataset.open === 'true';
    nav.dataset.open = String(!open);
    toggle.setAttribute('aria-expanded', String(!open));
    toggle.textContent = open ? 'Menu' : 'Close';
  });
  nav.addEventListener('click', (e) => {
    if (e.target.tagName === 'A') {
      nav.dataset.open = 'false';
      toggle.textContent = 'Menu';
    }
  });
}

// --- Transparent header over hero, solid after ---
const header = document.querySelector('.header');
const hero = document.querySelector('.hero');
if (header && hero) {
  const io = new IntersectionObserver(
    ([entry]) => header.classList.toggle('header--over', entry.intersectionRatio > 0.12),
    { threshold: [0, 0.12, 0.5] }
  );
  io.observe(hero);
}

// --- Scroll reveal ---
// Append ?static to any URL to show everything immediately with no animation.
// Useful for screenshots, PDF export, and reviewing full-page layout.
const reveals = document.querySelectorAll('.reveal');
const staticMode = location.search.includes('static');
if (staticMode) {
  reveals.forEach((el) => el.classList.add('in'));
  document.documentElement.style.scrollBehavior = 'auto';
} else if (reveals.length) {
  const ro = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('in');
        ro.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -8% 0px' });
  reveals.forEach((el, i) => {
    el.style.transitionDelay = `${Math.min(i % 4, 3) * 90}ms`;
    ro.observe(el);
  });
}
