/**
 * main.js — Init sequence, IntersectionObserver reveals, scroll progress
 */

(function() {
  // ─── CINEMATIC LOAD SEQUENCE ───────────────────────────
  window.addEventListener('DOMContentLoaded', () => {
    // 1. Body fades in
    requestAnimationFrame(() => {
      document.body.classList.add('loaded');
    });

    // 2. Nav at 0.3s
    setTimeout(() => {
      document.getElementById('nav')?.classList.add('visible');
    }, 300);

    // 3. ASCII canvas at 0.5s
    setTimeout(() => {
      const canvas = document.getElementById('ascii-canvas');
      const panel  = document.getElementById('ascii-panel');
      if (canvas && panel && window.AsciiEngine) {
        const engine = new AsciiEngine(canvas, panel);
        engine.start();
        canvas.classList.add('visible');
      }
    }, 500);

    // 4. Info panel blocks stagger from 0.5s
    const infoBlocks = document.querySelectorAll('.info-block');
    infoBlocks.forEach((block, i) => {
      setTimeout(() => {
        block.classList.add('visible');
      }, 500 + i * 150);
    });

    // ─── SCROLL PROGRESS BAR ─────────────────────────────
    const bar = document.getElementById('scroll-progress');
    let lastScroll = 0;
    let rafPending = false;

    function updateProgress() {
      const scrollTop = window.scrollY;
      const docH = document.documentElement.scrollHeight - window.innerHeight;
      const pct = docH > 0 ? (scrollTop / docH) * 100 : 0;
      if (bar) bar.style.width = pct + '%';
      rafPending = false;
    }

    window.addEventListener('scroll', () => {
      if (!rafPending) {
        rafPending = true;
        requestAnimationFrame(updateProgress);
      }
    }, { passive: true });

    // ─── INTERSECTION OBSERVERS ───────────────────────────

    // Experience entries — 120ms stagger
    const expEntries = document.querySelectorAll('.exp-entry');
    if (expEntries.length) {
      const expObs = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            const idx = parseInt(entry.target.dataset.index || 0);
            setTimeout(() => {
              entry.target.classList.add('visible');
            }, idx * 120);
            expObs.unobserve(entry.target);
          }
        });
      }, { threshold: 0.15 });

      expEntries.forEach((el, i) => {
        el.dataset.index = i;
        expObs.observe(el);
      });
    }

    // Project cards — 80ms stagger
    const cards = document.querySelectorAll('.card');
    if (cards.length) {
      const cardObs = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            const idx = parseInt(entry.target.dataset.index || 0);
            setTimeout(() => {
              entry.target.classList.add('visible');
            }, idx * 80);
            cardObs.unobserve(entry.target);
          }
        });
      }, { threshold: 0.10 });

      cards.forEach((el, i) => {
        el.dataset.index = i;
        cardObs.observe(el);
      });
    }

    // Contact elements — arrive together (no stagger)
    const contactReveals = document.querySelectorAll('.reveal-contact');
    if (contactReveals.length) {
      const contactObs = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            contactObs.unobserve(entry.target);
          }
        });
      }, { threshold: 0.15 });

      contactReveals.forEach(el => contactObs.observe(el));
    }

    // Section headers
    const reveals = document.querySelectorAll('.reveal');
    if (reveals.length) {
      const revealObs = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            revealObs.unobserve(entry.target);
          }
        });
      }, { threshold: 0.1 });

      reveals.forEach(el => revealObs.observe(el));
    }
  });
})();