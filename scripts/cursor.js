/**
 * cursor.js — Custom cursor: lerp loop, state detection
 */

(function() {
  const cursor = document.getElementById('cursor');
  if (!cursor) return;

  let mx = 0, my = 0;
  let rx = 0, ry = 0;
  let rafId = null;

  document.addEventListener('mousemove', (e) => {
    mx = e.clientX;
    my = e.clientY;
  });

  function lerp(a, b, t) {
    return a + (b - a) * t;
  }

  function loop() {
    rx = lerp(rx, mx, 0.10);
    ry = lerp(ry, my, 0.10);
    cursor.style.transform = `translate(${rx}px, ${ry}px) translate(-50%, -50%)`;
    rafId = requestAnimationFrame(loop);
  }

  loop();

  // State detection
  function updateState(e) {
    const el = e.target;

    cursor.classList.remove('on-ascii', 'on-card', 'on-link');

    if (el.closest('#ascii-panel')) {
      cursor.classList.add('on-ascii');
    } else if (el.closest('.card')) {
      cursor.classList.add('on-card');
    } else if (
      el.tagName === 'A' ||
      el.closest('a') ||
      el.tagName === 'BUTTON' ||
      el.closest('button') ||
      el.classList.contains('tag') ||
      el.closest('.tag')
    ) {
      cursor.classList.add('on-link');
    }
  }

  document.addEventListener('mouseover', updateState);

  // Hide on leave
  document.addEventListener('mouseleave', () => {
    cursor.style.opacity = '0';
  });
  document.addEventListener('mouseenter', () => {
    cursor.style.opacity = '1';
  });
})();