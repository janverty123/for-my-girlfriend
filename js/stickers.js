/*
 * Draggable, pokeable stickers around the page (list lives in config.js).
 */
(() => {
  const { $, rand, pick, lerp, clamp } = App.utils;
  const { reduce } = App.env;
  const mobileMQ = matchMedia('(max-width: 820px)');
  const box = $('#stickers');

  const stickers = App.config.stickers.map(cfg => {
    const el = document.createElement('div');
    el.className = 'sticker' + (cfg.desk ? ' desk-only' : '');
    el.style.setProperty('--s', cfg.s + 'px');
    el.innerHTML = `<svg viewBox="${cfg.viewBox || '0 0 100 100'}"><use href="#${cfg.id}" filter="url(#die)"/></svg>`;
    box.appendChild(el);

    const st = { el, cfg, px: 0, py: 0, dx: 0, dy: 0, sc: 0, scale: 1, vr: 0, hover: false, drag: null, wob: rand(0, 6) };
    el.addEventListener('pointerenter', () => st.hover = true);
    el.addEventListener('pointerleave', () => st.hover = false);
    el.addEventListener('pointerdown', e => {
      e.stopPropagation();
      el.setPointerCapture(e.pointerId);
      st.drag = { sx: e.clientX, sy: e.clientY, ox: st.dx, oy: st.dy, lx: e.clientX, moved: 0 };
      el.classList.add('dragging');
    });
    el.addEventListener('pointermove', e => {
      if (!st.drag) return;
      const d = st.drag;
      st.dx = d.ox + e.clientX - d.sx;
      st.dy = d.oy + e.clientY - d.sy;
      st.vr = clamp(st.vr + (e.clientX - d.lx) * .6, -25, 25);
      d.moved = Math.max(d.moved, Math.hypot(e.clientX - d.sx, e.clientY - d.sy));
      d.lx = e.clientX;
    });
    const end = () => {
      if (!st.drag) return;
      const moved = st.drag.moved;
      st.drag = null;
      el.classList.remove('dragging');
      if (moved < 6) poke(st); // a tap, not a drag
    };
    el.addEventListener('pointerup', end);
    el.addEventListener('pointercancel', end);
    return st;
  });

  const place = () => stickers.forEach(({ el, cfg }) => {
    const [x, y] = (mobileMQ.matches && cfg.mobile) || [cfg.x, cfg.y];
    el.style.left = x + '%';
    el.style.top = y + '%';
  });
  place();
  mobileMQ.addEventListener('change', place);

  function poke(st) {
    st.sc = -.25; // squish
    st.vr += pick([-1, 1]) * 18;
    const r = st.el.getBoundingClientRect();
    App.fx.burst(r.left + r.width / 2, r.top + r.height / 2, 8, 70);
    App.fx.tag(pick(st.cfg.says || ['💚']), r.left + r.width / 2, r.top - 6);
  }

  /* parallax drift, hover/drag scale, squish and idle wobble */
  App.onFrame((t, { nx, ny }) => {
    for (const s of stickers) {
      s.px = lerp(s.px, -nx * s.cfg.d * 46, .07);
      s.py = lerp(s.py, -ny * s.cfg.d * 30, .07);
      const target = s.drag ? 1.18 : s.hover ? 1.1 : 1;
      s.scale = lerp(s.scale, target, .18);
      s.sc = lerp(s.sc, 0, .12);
      s.vr = lerp(s.vr, 0, .08);
      const idle = reduce ? 0 : Math.sin(t / 900 + s.wob) * 3;
      const rot = s.cfg.r + idle + s.vr + (s.hover && !s.drag ? 6 : 0);
      const sx = s.scale * (1 - s.sc * .6), sy = s.scale * (1 + s.sc);
      s.el.style.transform = `translate3d(${(s.px + s.dx).toFixed(2)}px, ${(s.py + s.dy).toFixed(2)}px, 0) rotate(${rot.toFixed(2)}deg) scale(${sx.toFixed(3)}, ${sy.toFixed(3)})`;
    }
  });
})();
