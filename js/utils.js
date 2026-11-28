/*
 * Small shared helpers, environment flags, pointer tracking and the
 * per-frame loop registry. Loaded right after config.js.
 */
window.App = window.App || {};

(() => {
  App.utils = {
    $: (s, r = document) => r.querySelector(s),
    $$: (s, r = document) => [...r.querySelectorAll(s)],
    rand: (a, b) => a + Math.random() * (b - a),
    pick: a => a[Math.floor(Math.random() * a.length)],
    lerp: (a, b, t) => a + (b - a) * t,
    clamp: (v, a, b) => Math.max(a, Math.min(b, v)),
    // restart a one-shot CSS animation class, then remove it after `ms`
    again(el, cls, ms) {
      el.classList.remove(cls);
      void el.getBoundingClientRect();
      el.classList.add(cls);
      setTimeout(() => el.classList.remove(cls), ms);
    },
  };

  App.env = {
    reduce: matchMedia('(prefers-reduced-motion: reduce)').matches,
    fine: matchMedia('(pointer: fine)').matches,
  };

  /* ---------- pointer (mouse / touch / phone tilt) ---------- */
  // x, y = screen px;  nx, ny = -1..1 across the viewport
  const ptr = App.pointer = { x: innerWidth / 2, y: innerHeight / 3, nx: 0, ny: 0 };
  addEventListener('pointermove', e => {
    ptr.x = e.clientX; ptr.y = e.clientY;
    ptr.nx = e.clientX / innerWidth * 2 - 1;
    ptr.ny = e.clientY / innerHeight * 2 - 1;
  }, { passive: true });
  addEventListener('deviceorientation', e => {
    if (e.gamma == null) return;
    ptr.nx = App.utils.clamp(e.gamma / 30, -1, 1);
    ptr.ny = App.utils.clamp((e.beta - 45) / 30, -1, 1);
  }, { passive: true });

  /* ---------- frame loop: modules register with App.onFrame(fn) ---------- */
  const frameFns = [];
  App.onFrame = fn => frameFns.push(fn);
  const frame = t => {
    for (const fn of frameFns) fn(t, ptr);
    requestAnimationFrame(frame);
  };
  requestAnimationFrame(frame);
})();
