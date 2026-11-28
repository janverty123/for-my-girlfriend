/*
 * Memories page: menu, the path, each stop's page, gallery, lightbox and the long letter.
 * Routes (the part after # in the address):
 *   #path  ·  #stop/<id>  ·  #gallery  ·  #letter
 * Content comes from js/memories-data.js.
 */
(() => {
  const { $, $$, rand, lerp } = App.utils;
  const { reduce } = App.env;
  const { burst, particle } = App.fx;
  const data = App.memories;
  const cfg = App.config;
  const view = $('#view');

  const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const paras = text => text.trim().split(/\n\s*\n/).map(p => p.trim().replace(/\s*\n\s*/g, ' '));
  const fmtDate = d => d ? new Date(d + 'T00:00:00').toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' }) : 'the very beginning';
  const shortDate = d => d ? new Date(d + 'T00:00:00').toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }) : 'the beginning';
  const tilt = () => `--r:${rand(-3.5, 3.5).toFixed(1)}deg`;
  const store = {
    get(k, d) { try { return JSON.parse(localStorage.getItem(k)) ?? d; } catch { return d; } },
    set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch {} },
  };

  $$('[data-name]').forEach(el => { el.textContent = cfg.name; });

  /* ---------- "together for" counter ---------- */
  const start = new Date(data.officialDate + 'T00:00:00');
  const tick = () => {
    const days = Math.floor((Date.now() - start) / 864e5);
    $('#together').innerHTML = `together for<b>${days.toLocaleString()} days 💚</b>`;
  };
  tick(); setInterval(tick, 60000);

  /* ---------- menu ---------- */
  const menuBtn = $('#menuBtn'), drawer = $('#drawer'), scrim = $('#scrim');
  const setMenu = open => {
    drawer.hidden = scrim.hidden = !open;
    menuBtn.setAttribute('aria-expanded', open);
    if (open) drawer.querySelector('a, button').focus();
  };
  menuBtn.addEventListener('click', () => setMenu(drawer.hidden));
  scrim.addEventListener('click', () => setMenu(false));
  drawer.addEventListener('click', e => { if (e.target.closest('a')) setMenu(false); });
  $('#lockBtn').addEventListener('click', () => { try { sessionStorage.removeItem('unlocked'); } catch {} location.href = 'index.html'; });

  /* ---------- visited stamps ---------- */
  const visited = new Set(store.get('visited', []));
  const markVisited = id => { visited.add(id); store.set('visited', [...visited]); };

  /* ---------- views ---------- */
  // always shown in date order (no date = the very start), so new moments can be added anywhere in the list
  const stops = [...data.stops].sort((a, b) => (a.date || '0') < (b.date || '0') ? -1 : (a.date || '0') > (b.date || '0') ? 1 : 0);

  function renderPath() {
    const done = stops.filter(s => visited.has(s.id)).length;
    view.innerHTML = `
      <div class="fade-in">
        <h1 class="title-big">our little path</h1>
        <p class="sub">from our first chat to your birthday · tap a lily pad 🐸</p>
        <div class="progress"><span>${done} / ${stops.length} visited</span><span class="bar"><i style="width:${done / stops.length * 100}%"></i></span></div>
        <ol class="path">
          ${stops.map(s => `
            <li><a class="stop ${s.size}${visited.has(s.id) ? ' visited' : ''}" href="${s.letter ? '#letter' : '#stop/' + s.id}" data-id="${s.id}">
              <span class="pad">${esc(s.icon)}</span>
              <span class="label"><b>${esc(s.title)}</b><small>${shortDate(s.date)}</small></span>
            </a></li>`).join('')}
        </ol>
      </div>`;
    // the frog sits on the last stop she opened
    const last = store.get('lastStop', null);
    const pad = last && view.querySelector(`[data-id="${last}"] .pad`);
    if (pad) {
      const path = view.querySelector('.path');
      const f = document.createElement('div');
      f.className = 'path-frog';
      f.innerHTML = '<svg viewBox="0 0 100 100"><use href="#st-frog" filter="url(#die)"/></svg>';
      path.appendChild(f);
      const pr = path.getBoundingClientRect(), r = pad.getBoundingClientRect();
      f.style.left = (r.left - pr.left + r.width / 2 - 23) + 'px';
      f.style.top = (r.top - pr.top - 34) + 'px';
    }
  }

  function photoGrid(photos, group) {
    return `<div class="polaroids">${photos.map((p, i) => `
      <figure class="polaroid" style="${tilt()}">
        <button type="button" data-lb="${group}" data-i="${i}" aria-label="Open photo"><img src="${p.src}" alt="${esc(p.caption || '')}" loading="lazy"></button>
        ${p.caption ? `<figcaption>${esc(p.caption)}</figcaption>` : ''}
      </figure>`).join('')}</div>`;
  }

  function renderStop(id) {
    const i = stops.findIndex(s => s.id === id);
    if (i < 0) return go('#path');
    const s = stops[i], prev = stops[i - 1], next = stops[i + 1];
    const firstTime = !visited.has(s.id);
    markVisited(s.id); store.set('lastStop', s.id);
    lbSets.stop = s.photos;
    view.innerHTML = `
      <article class="fade-in">
        <div class="stop-head"><a class="chip-btn" href="#path">← our path</a><span class="stop-count">${i + 1} / ${stops.length}</span></div>
        <h1 class="title-big">${esc(s.title)}</h1>
        <span class="postmark-date">${fmtDate(s.date)}</span>
        ${s.photos.length ? photoGrid(s.photos, 'stop') : ''}
        <div class="paper">${paras(s.note).map(p => `<p>${esc(p)}</p>`).join('')}</div>
        <nav class="stop-nav">
          ${prev ? `<a class="chip-btn" href="${prev.letter ? '#letter' : '#stop/' + prev.id}">← ${esc(prev.title)}</a>` : '<span></span>'}
          ${next ? `<a class="chip-btn pink" href="${next.letter ? '#letter' : '#stop/' + next.id}">${esc(next.title)} →</a>` : ''}
        </nav>
      </article>`;
    if (firstTime) setTimeout(() => celebrate(s.size === 'big' ? 46 : 16), 250);
  }

  function renderGallery() {
    const seen = new Set();
    const all = [];
    for (const s of stops) for (const p of s.photos || []) if (!seen.has(p.src)) { seen.add(p.src); all.push(p); }
    lbSets.gallery = all;
    view.innerHTML = `
      <div class="fade-in">
        <h1 class="title-big">gallery</h1>
        <p class="sub">all ${all.length} of our photos together 📷</p>
        <div class="gallery">${all.map((p, i) => `<button type="button" data-lb="gallery" data-i="${i}" aria-label="Open photo"><img src="${p.src}" alt="${esc(p.caption || '')}" loading="lazy"></button>`).join('')}</div>
      </div>`;
  }

  function renderLetter() {
    const L = data.letter;
    markVisited('birthday'); store.set('lastStop', 'birthday');
    view.innerHTML = `
      <div class="fade-in">
        <h1 class="title-big">happy birthday!</h1>
        <p class="sub">November 26 · a letter just for you</p>
        <button type="button" class="envelope" id="envelope" aria-label="Open the letter">
          <svg class="wax" viewBox="0 0 100 100"><use href="#seal-art"/></svg>
          <span class="tap">tap the seal 💌</span>
        </button>
        <div id="letterBody" hidden>
          <div class="paper letter-paper">
            <p class="greeting reveal">${esc(L.greeting)}</p>
            ${paras(L.body).map(p => {
              const m = p.match(/^\[photo:\s*([\w-]+)\s*\]$/);
              return m ? `<figure class="reveal"><img src="assets/photos/${m[1]}.jpg" alt="" loading="lazy"></figure>` : `<p class="reveal">${esc(p)}</p>`;
            }).join('')}
            <p class="signoff reveal">${esc(L.signoff)}<br><span class="sig">${esc(L.signature)}</span></p>
          </div>
          <button type="button" class="cake" id="cake" aria-label="Blow out the candles">
            <svg viewBox="0 0 120 110">
              <g class="flame"><path d="M40 22c-5-6 0-12 0-16 4 5 7 9 0 16z" fill="#ffb347" stroke="#1c5631" stroke-width="1.5"/></g>
              <g class="flame"><path d="M60 18c-5-6 0-12 0-16 4 5 7 9 0 16z" fill="#ffb347" stroke="#1c5631" stroke-width="1.5"/></g>
              <g class="flame"><path d="M80 22c-5-6 0-12 0-16 4 5 7 9 0 16z" fill="#ffb347" stroke="#1c5631" stroke-width="1.5"/></g>
              <g stroke="#1c5631" stroke-width="2.5"><rect x="37" y="22" width="6" height="20" rx="2" fill="#b7b4f5"/><rect x="57" y="18" width="6" height="24" rx="2" fill="#f5a3b7"/><rect x="77" y="22" width="6" height="20" rx="2" fill="#ffe08a"/></g>
              <rect x="14" y="42" width="92" height="30" rx="10" fill="#fde4ea" stroke="#1c5631" stroke-width="3"/>
              <path d="M14 54q11 10 23 0t23 0t23 0t23 0" fill="none" stroke="#f5a3b7" stroke-width="5"/>
              <rect x="6" y="70" width="108" height="32" rx="10" fill="#aee6a6" stroke="#1c5631" stroke-width="3"/>
              <g fill="#fff"><circle cx="30" cy="86" r="3"/><circle cx="60" cy="88" r="3"/><circle cx="90" cy="86" r="3"/></g>
            </svg>
          </button>
          <p class="sub" id="cakeMsg">make a wish, then tap the cake 🎂</p>
          <div class="letter-end"><a class="chip-btn" href="#path">↺ walk our path again</a><a class="chip-btn pink" href="#gallery">📷 see all our photos</a></div>
        </div>
      </div>`;
    $('#envelope').addEventListener('click', e => {
      e.currentTarget.remove();
      $('#letterBody').hidden = false;
      celebrate(40);
      const io = new IntersectionObserver(es => es.forEach(en => { if (en.isIntersecting) { en.target.classList.add('shown'); io.unobserve(en.target); } }), { threshold: .15 });
      $$('.reveal', view).forEach(el => reduce ? el.classList.add('shown') : io.observe(el));
    });
    view.addEventListener('click', e => {
      const cake = e.target.closest('#cake');
      if (!cake || cake.classList.contains('out')) return;
      cake.classList.add('out');
      $('#cakeMsg').textContent = `happy birthday, ${cfg.name}! I love you 💚`;
      celebrate(70);
    });
  }

  /* ---------- confetti ---------- */
  function celebrate(n) {
    burst(innerWidth / 2, innerHeight / 2.4, 18, 200);
    if (reduce) return;
    const { greens, accents } = cfg.colors;
    for (let i = 0; i < n; i++) setTimeout(() => particle({
      x: rand(0, innerWidth), y: -30, color: App.utils.pick([...greens, ...accents]), size: rand(14, 26),
      duration: rand(2400, 3800), easing: 'cubic-bezier(.3,.6,.6,1)',
      keyframes: [{}, { x: rand(-60, 60), y: innerHeight * .5, r: rand(-200, 200) }, { x: rand(-100, 100), y: innerHeight + 60, r: rand(-400, 400), o: .8 }]
    }), i * 38);
  }

  /* ---------- lightbox ---------- */
  const lbSets = {};
  const lb = $('#lightbox'), lbImg = $('#lbImg'), lbCap = $('#lbCap');
  let lbList = [], lbI = 0, lastFocus = null;
  const lbShow = i => {
    lbI = (i + lbList.length) % lbList.length;
    const p = lbList[lbI];
    lbImg.src = p.src; lbImg.alt = p.caption || '';
    lbCap.textContent = p.caption || '';
    lbImg.style.animation = 'none'; void lbImg.offsetWidth; lbImg.style.animation = '';
  };
  const lbOpen = (set, i) => { lbList = lbSets[set] || []; if (!lbList.length) return; lastFocus = document.activeElement; lb.hidden = false; lbShow(i); $('#lbClose').focus(); };
  const lbClose = () => { lb.hidden = true; lastFocus && lastFocus.focus(); };
  view.addEventListener('click', e => { const b = e.target.closest('[data-lb]'); if (b) lbOpen(b.dataset.lb, +b.dataset.i); });
  $('#lbClose').addEventListener('click', lbClose);
  $('#lbPrev').addEventListener('click', () => lbShow(lbI - 1));
  $('#lbNext').addEventListener('click', () => lbShow(lbI + 1));
  lb.addEventListener('click', e => { if (e.target === lb) lbClose(); });
  addEventListener('keydown', e => {
    if (!lb.hidden) {
      if (e.key === 'Escape') lbClose();
      if (e.key === 'ArrowLeft') lbShow(lbI - 1);
      if (e.key === 'ArrowRight') lbShow(lbI + 1);
    } else if (e.key === 'Escape' && !drawer.hidden) setMenu(false);
  });
  let sx = null; // swipe on phones
  lb.addEventListener('touchstart', e => { sx = e.touches[0].clientX; }, { passive: true });
  lb.addEventListener('touchend', e => { if (sx == null) return; const dx = e.changedTouches[0].clientX - sx; if (Math.abs(dx) > 50) lbShow(lbI + (dx < 0 ? 1 : -1)); sx = null; });

  /* ---------- router ---------- */
  function go(hash) { location.hash = hash; }
  function route() {
    const h = location.hash.slice(1) || 'path';
    const [name, arg] = h.split('/');
    if (name === 'stop') renderStop(arg);
    else if (name === 'gallery') renderGallery();
    else if (name === 'letter') renderLetter();
    else renderPath();
    $$('.drawer a[data-nav]').forEach(a => a.classList.toggle('on', a.dataset.nav === (name === 'stop' ? 'path' : name)));
    scrollTo(0, 0);
    view.focus({ preventScroll: true });
  }
  addEventListener('hashchange', route);
  route();

  /* ---------- blanket drifts a little with the pointer ---------- */
  const blanket = $('#blanket'), B = { x: 0, y: 0 };
  App.onFrame((t, { nx, ny }) => {
    B.x = lerp(B.x, -nx * 18, .05); B.y = lerp(B.y, -ny * 12, .05);
    blanket.style.transform = `translate3d(${B.x.toFixed(2)}px, ${B.y.toFixed(2)}px, 0)`;
  });
})();
