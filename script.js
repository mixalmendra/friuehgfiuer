// =========================================================
// CANON SELPHY CP1500 — script base
// =========================================================

document.addEventListener('DOMContentLoaded', () => {

  /* ---------- Mobile nav toggle ---------- */
  const navToggle = document.getElementById('navToggle');
  const nav = document.querySelector('.nav');

  if (navToggle && nav) {
    navToggle.addEventListener('click', () => {
      nav.classList.toggle('is-open');
    });

    nav.querySelectorAll('a').forEach(link => {
      link.addEventListener('click', () => nav.classList.remove('is-open'));
    });
  }

  /* ---------- Scroll cue (hero down arrow) ---------- */
  const scrollCue = document.getElementById('scrollCue');
  if (scrollCue) {
    scrollCue.addEventListener('click', () => {
      const next = document.querySelector('.features');
      next?.scrollIntoView({ behavior: 'smooth' });
    });
  }

  /* ---------- Build carousel dots ---------- */
  document.querySelectorAll('.dots[data-dots]').forEach(el => {
    const total = parseInt(el.dataset.dots, 10) || 5;
    const active = parseInt(el.dataset.active, 10) || 0;
    el.innerHTML = '';
    for (let i = 0; i < total; i++) {
      const dot = document.createElement('span');
      if (i === active) dot.classList.add('is-active');
      el.appendChild(dot);
    }
  });

  /* ---------- FAQ: only one open at a time (optional UX nicety) ---------- */
  const faqItems = document.querySelectorAll('.faq-item');
  faqItems.forEach(item => {
    item.addEventListener('toggle', () => {
      if (item.open) {
        faqItems.forEach(other => {
          if (other !== item) other.open = false;
        });
      }
    });
  });

});
