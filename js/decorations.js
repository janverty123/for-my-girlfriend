/*
 * Static decorations built from config: the name, the bouncy headline,
 * the stamp's perforated edge and the two ribbon marquees.
 */
(() => {
  const { $, $$ } = App.utils;
  const cfg = App.config;

  /* ---------- name ---------- */
  $$('[data-name]').forEach(el => { el.textContent = cfg.name; });

  /* ---------- headline: split into bouncy letters ---------- */
  const hl = $('#headline');
  const { before, accent, after } = cfg.headline;
  let idx = 0;
  const build = (text, isAccent) => text.split(' ').map(w =>
    `<span class="word">${[...w].map(c => `<span class="ch${isAccent ? ' accent' : ''}" style="--i:${idx++}">${c}</span>`).join('')}</span>`
  ).join(' ');
  hl.setAttribute('aria-label', `${before} ${accent} ${after}`);
  hl.innerHTML = `${build(before)} ${build(accent, true)} ${build(after)}`;
  $$('.ch', hl).forEach(ch => {
    const go = () => { ch.classList.remove('jump'); void ch.offsetWidth; ch.classList.add('jump'); };
    ch.addEventListener('mouseenter', go);
    ch.addEventListener('pointerdown', go);
    ch.addEventListener('animationend', e => { if (e.animationName === 'jump') ch.classList.remove('jump'); });
  });

  /* ---------- stamp perforation ---------- */
  let h = '';
  for (let x = 0; x <= 84; x += 8) h += `<circle cx="${x + 2}" cy="0" r="3.2"/><circle cx="${x + 2}" cy="100" r="3.2"/>`;
  for (let y = 0; y <= 100; y += 8) h += `<circle cx="0" cy="${y + 2}" r="3.2"/><circle cx="84" cy="${y + 2}" r="3.2"/>`;
  $('#holes').innerHTML = h;

  /* ---------- ribbons ---------- */
  for (const [id, { items, icon, color }] of Object.entries(cfg.ribbons)) {
    const one = items.map(t => `<span>${t}<svg viewBox="0 0 24 24"><use href="#${icon}" color="${color}"/></svg></span>`).join('');
    $('#' + id).innerHTML = one.repeat(4) + one.repeat(4);
  }
})();
