/*
 * Visual effects: particles, bursts, speech tags, the cursor trail,
 * hearts drifting up the page and the heart pop when the background is clicked.
 * Exposes App.fx = { particle, burst, tag }.
 */
(() => {
  const { $, rand, pick, clamp } = App.utils;
  const { reduce, fine } = App.env;
  const { greens: GREENS, accents: ACCENTS } = App.config.colors;
  const fx = $('#fx');

  function particle({ x, y, shape = pick(['heart', 'leaf', 'sparkle', 'clover4']), color = pick(GREENS), size = 18, keyframes, duration = 1200, easing = 'cubic-bezier(.22,1,.36,1)' }) {
    const el = document.createElement('div');
    el.className = 'p';
    el.style.width = el.style.height = size + 'px';
    el.style.color = color;
    el.innerHTML = `<svg viewBox="0 0 24 24"><use href="#${shape}"/></svg>`;
    fx.appendChild(el);
    el.animate(keyframes.map(k => ({
      transform: `translate(${x + (k.x || 0) - size / 2}px, ${y + (k.y || 0) - size / 2}px) rotate(${k.r || 0}deg) scale(${k.s ?? 1})`,
      opacity: k.o ?? 1
    })), { duration, easing, fill: 'forwards' }).onfinish = () => el.remove();
  }

  function burst(x, y, n = 12, spread = 110, colors = [...GREENS, ...ACCENTS]) {
    if (reduce) return;
    for (let i = 0; i < n; i++) {
      const a = Math.PI * 2 * i / n + rand(-.3, .3), d = rand(spread * .5, spread);
      particle({
        x, y, color: pick(colors), size: rand(12, 24), duration: rand(800, 1300),
        keyframes: [
          { s: 0 },
          { x: Math.cos(a) * d * .8, y: Math.sin(a) * d * .8, s: 1, r: rand(-90, 90) },
          { x: Math.cos(a) * d, y: Math.sin(a) * d + 34, s: .3, r: rand(-180, 180), o: 0 }
        ]
      });
    }
  }

  // little white speech tag that floats up from a point
  function tag(text, x, y) {
    const t = document.createElement('div');
    t.className = 'tag';
    t.textContent = text;
    fx.appendChild(t);
    const w = t.offsetWidth;
    t.style.left = clamp(x - w / 2, 8, innerWidth - w - 8) + 'px';
    t.style.top = Math.max(8, y - 40) + 'px';
    t.animate([
      { opacity: 0, transform: 'translateY(10px) scale(.6) rotate(-4deg)' },
      { opacity: 1, transform: 'translateY(0) scale(1) rotate(-4deg)', offset: .18 },
      { opacity: 1, transform: 'translateY(-4px) rotate(-4deg)', offset: .8 },
      { opacity: 0, transform: 'translateY(-16px) rotate(-4deg)' }
    ], { duration: 1600, easing: 'ease-out' }).onfinish = () => t.remove();
  }

  App.fx = { particle, burst, tag };

  /* ---------- sparkle trail behind the mouse ---------- */
  let last = { x: 0, y: 0 };
  addEventListener('pointermove', e => {
    if (!fine || reduce || Math.hypot(e.clientX - last.x, e.clientY - last.y) < 30) return;
    last = { x: e.clientX, y: e.clientY };
    particle({
      x: e.clientX + 6, y: e.clientY + 8, shape: pick(['sparkle', 'sparkle', 'heart']),
      color: pick(['#84d68f', '#58c06a', '#ffe08a', '#f5a3b7']), size: rand(8, 14), duration: 800,
      keyframes: [{ s: .2, o: .9 }, { x: rand(-10, 10), y: rand(4, 16), s: 1, r: rand(-60, 60), o: .9 }, { x: rand(-16, 16), y: rand(24, 40), s: 0, o: 0 }]
    });
  }, { passive: true });

  /* ---------- a few hearts drifting up the blanket ---------- */
  setInterval(() => {
    if (document.hidden || reduce || fx.childElementCount > 50) return;
    const x = rand(0, innerWidth), sway = rand(20, 60), hgt = innerHeight + 80;
    particle({
      x, y: innerHeight + 30, shape: pick(['heart', 'heart', 'leaf', 'sparkle']),
      color: pick(['#84d68f', '#aee6a6', '#f5a3b7', '#58c06a']), size: rand(14, 26),
      duration: rand(10000, 16000), easing: 'linear',
      keyframes: [0, .25, .5, .75, 1].map((t, i) => ({ x: Math.sin(t * Math.PI * 2) * sway, y: -hgt * t, r: Math.sin(t * 6) * 25, o: i === 0 || i === 4 ? 0 : .8 }))
    });
  }, 1100);

  /* ---------- click on the blanket → heart pop ---------- */
  addEventListener('pointerdown', e => {
    if (e.target.closest('a, button, input, .set, .sticker, header, .headline, .topbar, .drawer, .paper, .polaroid, .gallery, .lightbox, .map, .envelope')) return;
    burst(e.clientX, e.clientY, 10, 90);
    const ring = document.createElement('div');
    ring.className = 'pop-ring';
    ring.style.left = e.clientX - 6 + 'px'; ring.style.top = e.clientY - 6 + 'px';
    fx.appendChild(ring);
    ring.animate([{ transform: 'scale(1)', opacity: .9 }, { transform: 'scale(8)', opacity: 0 }], { duration: 650, easing: 'cubic-bezier(.22,1,.36,1)' }).onfinish = () => ring.remove();
  });
})();
