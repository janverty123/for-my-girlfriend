/*
 * The frog in the window: speech bubble, hover / click reactions and
 * eyes that follow the pointer. Exposes App.frog for the login logic.
 *
 * Frog moods are CSS classes on #frog (styled in css/window.css):
 *   happy, shy, peek, hop, no
 */
(() => {
  const { $, pick, lerp, again } = App.utils;
  const lines = App.config.frog;
  const frog = $('#frog');
  const speech = $('#speech');
  const set = $('#set');
  const win = $('#window');
  const pupils = $('#pupils');

  let speechT;
  const say = (text, ms = 1600) => {
    speech.textContent = text;
    speech.classList.add('show');
    clearTimeout(speechT);
    speechT = setTimeout(() => speech.classList.remove('show'), ms);
  };
  const hop = () => again(frog, 'hop', 900);
  const shakeHead = () => again(frog, 'no', 600);

  frog.addEventListener('pointerenter', () => {
    if (!frog.classList.contains('shy')) { frog.classList.add('happy'); say(pick(lines.hover)); }
  });
  frog.addEventListener('pointerleave', () => {
    if (!set.classList.contains('opened')) frog.classList.remove('happy');
  });
  frog.addEventListener('click', () => {
    hop();
    const r = win.getBoundingClientRect();
    App.fx.burst(r.left + r.width / 2, r.top + r.height * .6, 12, 110, ['#f5a3b7', '#58c06a', '#aee6a6', '#ffe08a']);
  });

  /* eyes follow you anywhere on the page */
  const E = { x: 0, y: 0 };
  App.onFrame((t, ptr) => {
    const fr = frog.getBoundingClientRect();
    const ex = ptr.x - (fr.left + fr.width / 2), ey = ptr.y - (fr.top + fr.height * .3);
    const dist = Math.min(1, Math.hypot(ex, ey) / 280), ang = Math.atan2(ey, ex);
    E.x = lerp(E.x, Math.cos(ang) * dist * 9, .15); E.y = lerp(E.y, Math.sin(ang) * dist * 7, .15);
    pupils.style.transform = `translate(${E.x.toFixed(2)}px, ${E.y.toFixed(2)}px)`;
  });

  App.frog = { el: frog, say, hop, shakeHead };
})();
