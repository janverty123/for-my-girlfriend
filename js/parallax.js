/*
 * Depth effects that follow the pointer: the blanket, the paper backs,
 * the layers of the window scene, and the gentle 3D tilt of the letter.
 */
(() => {
  const { $, $$, lerp, clamp } = App.utils;
  const { reduce, fine } = App.env;
  const blanket = $('#blanket');
  const set = $('#set');
  const win = $('#window');

  // data-px on .paper-back / data-wd on scene layers = how far each one moves
  const backs = $$('.paper-back').map(el => ({ el, k: +el.dataset.px, x: 0, y: 0, base: getComputedStyle(el).transform }));
  const wlayers = $$('[data-wd]', win).map(el => ({ el, k: +el.dataset.wd, x: 0, y: 0 }));
  const B = { x: 0, y: 0 }, T = { x: 0, y: 0 };

  App.onFrame((t, ptr) => {
    const { nx, ny } = ptr;

    B.x = lerp(B.x, -nx * 18, .05); B.y = lerp(B.y, -ny * 12, .05);
    blanket.style.transform = `translate3d(${B.x.toFixed(2)}px, ${B.y.toFixed(2)}px, 0)`;

    for (const b of backs) {
      b.x = lerp(b.x, nx * b.k, .06); b.y = lerp(b.y, ny * b.k * .6, .06);
      b.el.style.transform = `translate3d(${b.x.toFixed(2)}px, ${b.y.toFixed(2)}px, 0) ${b.base === 'none' ? '' : b.base}`;
    }

    // scene inside the window shifts in depth
    const wr = win.getBoundingClientRect();
    const wx = clamp((ptr.x - (wr.left + wr.width / 2)) / wr.width, -1, 1);
    const wy = clamp((ptr.y - (wr.top + wr.height / 2)) / wr.height, -1, 1);
    for (const l of wlayers) {
      l.x = lerp(l.x, -wx * l.k, .07); l.y = lerp(l.y, -wy * l.k * .4, .07);
      l.el.style.transform = `translate(${l.x.toFixed(2)}px, ${l.y.toFixed(2)}px)`;
    }

    // the whole letter set tilts gently toward the pointer
    let tx = 0, ty = 0;
    if (fine && !reduce) {
      const sr = set.getBoundingClientRect();
      if (ptr.x > sr.left - 60 && ptr.x < sr.right + 60 && ptr.y > sr.top - 60 && ptr.y < sr.bottom + 60) {
        tx = -((ptr.y - (sr.top + sr.height / 2)) / sr.height) * 5;
        ty = ((ptr.x - (sr.left + sr.width / 2)) / sr.width) * 5;
      }
    }
    T.x = lerp(T.x, tx, .07); T.y = lerp(T.y, ty, .07);
    set.style.transform = `rotateX(${T.x.toFixed(2)}deg) rotateY(${T.y.toFixed(2)}deg)`;
  });
})();
