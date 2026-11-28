/*
 * The sealed letter: secret-word input, show/hide button, hints,
 * opening (correct word) / shaking (wrong word) and re-sealing.
 */
(() => {
  const { $, rand, pick, again } = App.utils;
  const { reduce } = App.env;
  const cfg = App.config;
  const { particle, burst } = App.fx;
  const { el: frog, say, hop, shakeHead } = App.frog;
  const set = $('#set');
  const input = $('#password');
  const peekBtn = $('#peekBtn');

  /* ---------- typing: the frog covers its eyes ---------- */
  input.addEventListener('focus', () => { frog.classList.add('shy'); frog.classList.remove('happy'); say(cfg.frog.typing, 1500); });
  input.addEventListener('blur', () => frog.classList.remove('shy', 'peek'));
  input.addEventListener('input', () => {
    const r = input.getBoundingClientRect();
    particle({
      x: r.left + Math.min(r.width - 50, 14 + input.value.length * 15), y: r.top + r.height / 2,
      shape: pick(['heart', 'leaf', 'sparkle']), color: pick(['#58c06a', '#f5a3b7', '#84d68f']), size: 15, duration: 900,
      keyframes: [{ s: 0 }, { y: -28, x: rand(-8, 8), s: 1, r: rand(-30, 30) }, { y: -54, x: rand(-16, 16), s: .4, o: 0 }]
    });
  });

  /* ---------- show / hide the secret word ---------- */
  peekBtn.addEventListener('pointerdown', e => e.preventDefault()); // keep focus in the input
  peekBtn.addEventListener('click', () => {
    const show = input.type === 'password';
    input.type = show ? 'text' : 'password';
    peekBtn.classList.toggle('on', show);
    peekBtn.setAttribute('aria-label', show ? 'Hide secret word' : 'Show secret word');
    frog.classList.toggle('peek', show);
    if (show) say(cfg.frog.peek, 1200);
    input.focus();
  });

  /* ---------- hint sticky-notes ---------- */
  function showHint() {
    const c = document.createElement('div');
    c.className = 'clue';
    c.textContent = pick(cfg.hints);
    c.style.setProperty('--r', rand(-7, 7).toFixed(1) + 'deg');
    // find a random spot on screen that doesn't cover the letter
    const sr = set.getBoundingClientRect(), w = 250, hh = 90;
    let x, y, n = 0;
    do { x = rand(12, innerWidth - w - 12); y = rand(12, innerHeight - hh - 12); n++; }
    while (n < 40 && x < sr.right && x + w > sr.left && y < sr.bottom && y + hh > sr.top);
    c.style.left = x + 'px'; c.style.top = y + 'px';
    document.body.appendChild(c);
    setTimeout(() => c.remove(), 4800);
  }
  $('#hintBtn').addEventListener('click', () => { hop(); say(cfg.frog.hint, 1200); showHint(); });

  /* ---------- open / reseal ---------- */
  let opens = 0;

  $('#loginForm').addEventListener('submit', e => {
    e.preventDefault();
    if (input.value === cfg.secretWord) {
      $('#openedTitle').textContent = cfg.welcomeTitles[Math.min(opens++, cfg.welcomeTitles.length - 1)];
      input.blur();
      frog.classList.remove('shy', 'peek');
      frog.classList.add('happy');
      hop();
      say(cfg.frog.correct, 2200);
      set.classList.add('opened');
      try { sessionStorage.setItem('unlocked', '1'); } catch (err) {} // lets memories.html open
      celebrate();
    } else {
      again(set, 'shake', 500);
      frog.classList.remove('shy', 'peek');
      shakeHead();
      say(pick(cfg.frog.wrong), 1400);
      showHint();
    }
  });

  $('#closeBtn').addEventListener('click', () => {
    set.classList.remove('opened');
    frog.classList.remove('happy');
    input.value = ''; input.type = 'password'; peekBtn.classList.remove('on');
  });

  function celebrate() {
    const { greens, accents } = cfg.colors;
    const r = $('#seal').getBoundingClientRect();
    burst(r.left + r.width / 2, r.top + r.height / 2, 26, 220);
    if (reduce) return;
    for (let i = 0; i < 46; i++) setTimeout(() => particle({
      x: rand(0, innerWidth), y: -30, color: pick([...greens, ...accents]), size: rand(14, 26),
      duration: rand(2400, 3800), easing: 'cubic-bezier(.3,.6,.6,1)',
      keyframes: [{}, { x: rand(-60, 60), y: innerHeight * .5, r: rand(-200, 200) }, { x: rand(-100, 100), y: innerHeight + 60, r: rand(-400, 400), o: .8 }]
    }), i * 38);
  }
})();
