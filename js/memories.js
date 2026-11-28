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
  // little calendar tag pinned to the top-right of a letter: month on top, big day, year below
  const calTag = d => {
    if (!d) return '';
    const dt = new Date(d + 'T00:00:00');
    return `<span class="cal" aria-label="${dt.toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })}">
      <span class="mo">${dt.toLocaleDateString('en-US', { month: 'short' })}</span><span class="dy">${dt.getDate()}</span><span class="yr">${dt.getFullYear()}</span></span>`;
  };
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

  /* ---------- the path: a winding trail with Elesse walking it ---------- */
  // Elesse as a little character: dark hair, rosy cheeks, green dress (like prom night)
  const HERO_SVG = `
    <svg viewBox="0 0 60 80" aria-hidden="true">
      <ellipse cx="30" cy="77" rx="14" ry="3.5" fill="#143d24" opacity=".22"/>
      <path d="M12 22c0-12 8-18 18-18s18 6 18 18v20c0 4-3 6-6 6H18c-3 0-6-2-6-6z" fill="#2b1d16" stroke="#143d24" stroke-width="2"/>
      <g stroke="#143d24" stroke-width="2" stroke-linecap="round"><path d="M25 66v8"/><path d="M35 66v8"/></g>
      <path d="M22 74h5M33 74h5" stroke="#1c5631" stroke-width="3.5" stroke-linecap="round"/>
      <path d="M21 42h18l9 25c1 2-1 3-3 3H15c-2 0-4-1-3-3z" fill="#84d68f" stroke="#1c5631" stroke-width="2.4" stroke-linejoin="round"/>
      <path d="M16 62q14 5 28 0" fill="none" stroke="#1c5631" stroke-width="1.6" opacity=".5"/>
      <circle cx="19" cy="45" r="5" fill="#aee6a6" stroke="#1c5631" stroke-width="2"/><circle cx="41" cy="45" r="5" fill="#aee6a6" stroke="#1c5631" stroke-width="2"/>
      <circle cx="30" cy="24" r="14" fill="#ffe0c7" stroke="#143d24" stroke-width="2"/>
      <path d="M15 24c0-10 6-15 15-15s15 5 15 15c-4-1-8-4-10-8-3 4-10 7-20 8z" fill="#2b1d16"/>
      <ellipse cx="24.5" cy="27" rx="1.9" ry="2.4" fill="#143d24"/><ellipse cx="35.5" cy="27" rx="1.9" ry="2.4" fill="#143d24"/>
      <circle cx="25.2" cy="26.2" r=".7" fill="#fff"/><circle cx="36.2" cy="26.2" r=".7" fill="#fff"/>
      <ellipse cx="21" cy="31" rx="2.6" ry="1.5" fill="#f5a3b7"/><ellipse cx="39" cy="31" rx="2.6" ry="1.5" fill="#f5a3b7"/>
      <path d="M27.5 32q2.5 2 5 0" fill="none" stroke="#143d24" stroke-width="1.5" stroke-linecap="round"/>
      <path d="M38 10c2-3 6-3 7 0-1 3-5 4-7 0z" fill="#f5a3b7" stroke="#143d24" stroke-width="1.4"/>
    </svg>`;
  const TREE = `<svg viewBox="0 0 60 70"><rect x="26" y="44" width="8" height="22" rx="3" fill="#9a7244" stroke="#1c5631" stroke-width="2.5"/><g fill="#58c06a" stroke="#1c5631" stroke-width="2.5"><circle cx="30" cy="26" r="18"/><circle cx="16" cy="38" r="12"/><circle cx="44" cy="38" r="12"/></g><g fill="#84d68f"><circle cx="24" cy="20" r="5"/><circle cx="40" cy="34" r="3"/></g></svg>`;
  const BUSH = `<svg viewBox="0 0 60 36"><g fill="#84d68f" stroke="#1c5631" stroke-width="2.5"><circle cx="18" cy="22" r="12"/><circle cx="42" cy="22" r="12"/><circle cx="30" cy="15" r="13"/></g><g fill="#f5a3b7"><circle cx="22" cy="14" r="2.5"/><circle cx="38" cy="20" r="2.5"/><circle cx="28" cy="25" r="2"/></g></svg>`;
  const FLOWERS = `<svg viewBox="0 0 60 40"><use href="#daisy" x="2" y="14" width="20" height="20"/><use href="#daisy" x="22" y="4" width="18" height="18"/><use href="#daisy" x="40" y="16" width="16" height="16"/></svg>`;
  const POND = `<svg viewBox="0 0 120 60"><ellipse cx="60" cy="32" rx="56" ry="24" fill="#8fdcc0" stroke="#1c5631" stroke-width="2.5"/><path d="M30 30h14M70 40h18" stroke="#fff" stroke-width="2.5" stroke-linecap="round" opacity=".6"/><path d="M50 28l16-3a16 7 0 1 1 0 6z" fill="#58c06a" stroke="#1c5631" stroke-width="2"/></svg>`;
  const sticker = id => `<svg viewBox="0 0 100 100"><use href="#${id}" filter="url(#die)"/></svg>`;
  const DECOS = [
    { html: TREE, w: 70, h: 82, sway: 1 }, { html: sticker('st-mushroom'), w: 50, h: 50 }, { html: FLOWERS, w: 64, h: 42 },
    { html: BUSH, w: 66, h: 40 }, { html: sticker('st-snail'), w: 52, h: 52 }, { html: TREE, w: 60, h: 70, sway: 1 },
    { html: POND, w: 120, h: 60 }, { html: sticker('st-clover'), w: 44, h: 44 }, { html: sticker('st-turtle'), w: 54, h: 54 },
    { html: FLOWERS, w: 56, h: 38 }, { html: sticker('st-cactus'), w: 46, h: 46 }, { html: BUSH, w: 56, h: 34 },
    { html: sticker('st-star'), w: 40, h: 40 }, { html: TREE, w: 66, h: 78, sway: 1 }, { html: sticker('st-pear'), w: 44, h: 44 },
  ];
  // smooth curve through points (Catmull-Rom to cubic Bezier)
  // segs[0] is the start, segs[j] ends exactly at point j (so a prefix of segs = the trail up to point j)
  const smoothSegs = p => {
    const segs = [`M${p[0].x},${p[0].y}`];
    for (let i = 0; i < p.length - 1; i++) {
      const p0 = p[i - 1] || p[i], p1 = p[i], p2 = p[i + 1], p3 = p[i + 2] || p2;
      segs.push(` C${(p1.x + (p2.x - p0.x) / 6).toFixed(1)},${(p1.y + (p2.y - p0.y) / 6).toFixed(1)} ${(p2.x - (p3.x - p1.x) / 6).toFixed(1)},${(p2.y - (p3.y - p1.y) / 6).toFixed(1)} ${p2.x},${p2.y}`);
    }
    return segs;
  };
  const hrefOf = s => s.letter ? '#letter' : '#stop/' + s.id;

  function renderPath() {
    const done = stops.filter(s => visited.has(s.id)).length;
    view.innerHTML = `
      <div class="fade-in">
        <h1 class="title-big">our little path</h1>
        <p class="sub">tap a date and watch yourself walk there 🐸</p>
        <div class="progress"><span>${done} / ${stops.length} visited</span><span class="bar"><i style="width:${done / stops.length * 100}%"></i></span></div>
        <div class="map" id="map"></div>
      </div>`;
    buildMap($('#map'));
  }

  function buildMap(map) {
    const W = map.clientWidth, mobile = W < 560;
    const gap = mobile ? 150 : 175, top = 190, n = stops.length;
    const A = Math.min(W * (mobile ? .34 : .36), 260);
    const WOB = [1, .55, .95, .4, .85, .65, 1, .45, .9, .6];
    const pts = stops.map((s, i) => ({ x: Math.round(W / 2 + Math.sin(i * 1.7 + .5) * A * WOB[i % WOB.length]), y: top + i * gap }));
    const H = pts[n - 1].y + 140;
    map.style.height = H + 'px';
    // extra bends between stops so the trail meanders like a real path
    const edge = mobile ? 34 : 50, clampX = x => Math.round(Math.max(edge, Math.min(W - edge, x)));
    const trailPts = [{ x: clampX(W / 2 - A * .6), y: 90 }], mids = [];
    pts.forEach((p, i) => {
      if (i > 0) {
        const q = pts[i - 1], dir = Math.sign(p.x - q.x) || 1;
        const bend = (i % 2 ? 1 : -1) * dir * A * (.4 + .3 * WOB[(i + 3) % WOB.length]);
        const m = { x: clampX((p.x + q.x) / 2 - bend), y: Math.round((p.y + q.y) / 2) };
        trailPts.push(m); mids.push(m);
      }
      trailPts.push({ ...p, stop: i });
    });
    trailPts.push({ x: clampX(pts[n - 1].x + A * .4), y: H - 10 });
    const segs = smoothSegs(trailPts), d = segs.join('');

    // decorations sit in the gaps, on the side away from the trail
    let deco = '';
    for (let i = 0; i < n - 1; i++) {
      const mx = mids[i].x, my = mids[i].y;
      const D = DECOS[i % DECOS.length], s = mobile ? .8 : 1;
      const x = mx > W / 2 ? Math.max(D.w * s / 2 + 4, W * .14) : Math.min(W - D.w * s / 2 - 4, W * .86);
      deco += `<div class="deco${D.sway ? ' sway' : ''}" style="left:${x}px;top:${my}px;width:${D.w * s}px;height:${D.h * s}px;--r:${((i * 37) % 14) - 7}deg">${D.html}</div>`;
    }

    map.innerHTML = `
      <svg class="trail" viewBox="0 0 ${W} ${H}" aria-hidden="true">
        <path d="${d}" fill="none" stroke="rgba(39,122,63,.16)" stroke-width="${mobile ? 48 : 56}" stroke-linecap="round" stroke-linejoin="round"/>
        <g id="tufts"></g><g id="stones"></g>
        <path id="trail" d="${d}" fill="none" stroke="none"/>
        <path id="measure" fill="none" stroke="none"/>
      </svg>
      ${deco}
      <div class="sign" style="left:${Math.max(100, Math.min(W - 100, trailPts[0].x + 130))}px;top:76px">our story starts here ✿</div>
      ${stops.map((s, i) => `
        <a class="stop ${s.size} ${pts[i].x >= W / 2 ? 'lbl-left' : 'lbl-right'}${visited.has(s.id) ? ' visited' : ''}" href="${hrefOf(s)}" data-i="${i}" style="left:${pts[i].x}px;top:${pts[i].y}px">
          <span class="pad">${esc(s.icon)}</span>
          <span class="label"><b>${esc(s.title)}</b><small>${shortDate(s.date)}</small></span>
        </a>`).join('')}
      <div class="hero" id="hero"><span class="name">${esc(cfg.name)}</span><div class="flip">${HERO_SVG}</div></div>`;

    // where each stop sits along the trail
    const trail = map.querySelector('#trail'), total = trail.getTotalLength(), measure = map.querySelector('#measure');
    const lens = [];
    trailPts.forEach((tp, j) => {
      if (tp.stop == null) return;
      measure.setAttribute('d', segs.slice(0, j + 1).join(''));
      lens[tp.stop] = measure.getTotalLength();
    });

    // lay the stepping stones (seeded, so the path looks the same every visit)
    const rnd = (seed => () => (seed = (seed * 16807) % 2147483647) / 2147483647)(42);
    const step = mobile ? 30 : 34, off = mobile ? 7 : 9, big = mobile ? 10 : 12;
    const STONE = ['#dcd6c8', '#cfc7b6', '#e6e1d5', '#c6bead', '#d6d0c0'];
    let st = '', tu = '';
    for (let l = 8, k = 0; l < total - 4; l += step * (.85 + rnd() * .3), k++) {
      const p = trail.getPointAtLength(l), q = trail.getPointAtLength(Math.min(total, l + 2));
      const ang = Math.atan2(q.y - p.y, q.x - p.x), nx = -Math.sin(ang), ny = Math.cos(ang);
      const side = (k % 2 ? 1 : -1) * off * (.6 + rnd() * .6);
      const x = p.x + nx * side, y = p.y + ny * side;
      const rx = big + rnd() * 4, ry = rx * (.62 + rnd() * .2), rot = ang * 180 / Math.PI + (rnd() * 40 - 20);
      st += `<g transform="translate(${x.toFixed(1)} ${y.toFixed(1)}) rotate(${rot.toFixed(0)})"><ellipse rx="${rx.toFixed(1)}" ry="${ry.toFixed(1)}" fill="${STONE[k % STONE.length]}" stroke="#1c5631" stroke-width="2.2"/><ellipse cx="${(-rx * .3).toFixed(1)}" cy="${(-ry * .35).toFixed(1)}" rx="${(rx * .35).toFixed(1)}" ry="${(ry * .22).toFixed(1)}" fill="#fff" opacity=".55"/></g>`;
      if (rnd() < .3) { // grass tuft beside the path
        const s2 = (rnd() < .5 ? -1 : 1) * (mobile ? 28 : 33), gx = p.x + nx * s2, gy = p.y + ny * s2;
        tu += `<path d="M${(gx - 6).toFixed(1)} ${(gy + 4).toFixed(1)}l2-9 2 8 2-11 2 11 2-7 2 8" fill="none" stroke="#36a04b" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>`;
      }
      if (rnd() < .14) { // pebble
        const s3 = (rnd() < .5 ? -1 : 1) * (mobile ? 19 : 23);
        st += `<circle cx="${(p.x + nx * s3).toFixed(1)}" cy="${(p.y + ny * s3).toFixed(1)}" r="${(2.5 + rnd() * 2).toFixed(1)}" fill="#cfc7b6" stroke="#1c5631" stroke-width="1.5"/>`;
      }
    }
    map.querySelector('#stones').innerHTML = st;
    map.querySelector('#tufts').innerHTML = tu;

    const hero = map.querySelector('#hero');
    const lastI = stops.findIndex(s => s.id === store.get('lastStop', null));
    let heroLen = lastI >= 0 ? lens[lastI] : 0, lastX = null;
    const place = len => {
      const p = trail.getPointAtLength(len);
      if (lastX != null && Math.abs(p.x - lastX) > .3) hero.classList.toggle('face-left', p.x < lastX);
      lastX = p.x;
      hero.style.left = p.x + 'px'; hero.style.top = p.y + 'px';
      return p;
    };
    // keep Elesse in the middle of the screen
    const centerOn = p => scrollTo(0, map.getBoundingClientRect().top + scrollY + p.y - innerHeight / 2);
    const startP = place(heroLen);
    if (lastI >= 0) centerOn(startP); else scrollTo(0, 0);

    let busy = false;
    map.addEventListener('click', e => {
      const a = e.target.closest('.stop');
      if (!a) return;
      e.preventDefault();
      if (busy) return;
      const i = +a.dataset.i, to = lens[i], from = heroLen;
      const arrive = () => {
        heroLen = to; busy = false; map.classList.remove('busy');
        hero.classList.remove('walking');
        App.utils.again(hero, 'hop', 550);
        const r = a.querySelector('.pad').getBoundingClientRect();
        burst(r.left + r.width / 2, r.top + r.height / 2, 12, 90);
        setTimeout(() => { location.hash = hrefOf(stops[i]); }, 600);
      };
      if (reduce || Math.abs(to - from) < 2) { centerOn(place(to)); return arrive(); }
      busy = true; map.classList.add('busy'); hero.classList.add('walking');
      const dur = Math.min(3600, Math.max(700, Math.abs(to - from) * 1.5)), t0 = performance.now();
      const step = now => {
        const k = Math.min(1, (now - t0) / dur), ease = k < .5 ? 2 * k * k : 1 - (-2 * k + 2) ** 2 / 2;
        centerOn(place(from + (to - from) * ease));
        if (k < 1) requestAnimationFrame(step); else arrive();
      };
      requestAnimationFrame(step);
    });
  }
  let resizeT, lastW = innerWidth;
  addEventListener('resize', () => {
    if (innerWidth === lastW) return; // ignore phone address-bar height changes
    lastW = innerWidth;
    clearTimeout(resizeT); resizeT = setTimeout(() => { if ($('#map')) buildMap($('#map')); }, 250);
  });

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
        ${s.photos.length ? photoGrid(s.photos, 'stop') : ''}
        <div class="paper${s.date ? ' has-cal' : ''}">${calTag(s.date)}${paras(s.note).map(p => `<p>${esc(p)}</p>`).join('')}</div>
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
    if (name === 'stop' || name === 'gallery' || name === 'letter') scrollTo(0, 0); // the path scrolls to Elesse itself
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
