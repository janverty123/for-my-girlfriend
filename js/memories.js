/*
 * Memories page: menu, the path, each stop's page, gallery, lightbox and the long letter.
 * Routes (the part after # in the address):
 *   #path  ·  #stop/<id>  ·  #gallery  ·  #letter
 * Content comes from js/memories-data.js; the letters themselves are letters/*.txt.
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
  // letters live in letters/<file>.txt; fetched fresh every time a letter is opened, so edits show
  // without reloading the page. The last good copy is kept in case the network drops.
  const texts = {};
  const loadText = file => fetch(`letters/${encodeURIComponent(file)}.txt`, { cache: 'no-cache' })
    .then(r => { if (!r.ok) throw new Error(r.status); return r.text(); })
    .then(t => (texts[file] = t.replace(/^﻿/, '')))
    .catch(err => { if (file in texts) return texts[file]; throw err; });
  const loadFail = file => `<p class="load-fail">couldn't open this letter (letters/${esc(file)}.txt). If you opened the file straight from a folder, use preview.cmd instead 💚</p>`;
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
    <svg viewBox="0 0 60 86" aria-hidden="true">
      <ellipse class="shadow" cx="30" cy="82" rx="13" ry="3.2" fill="#143d24" opacity=".2"/>
      <g class="body">
        <!-- back hair: dark brown, shoulder length, soft waves -->
        <path class="hair-back" d="M14.5 27c-1-13 6-20.5 15.5-20.5S46.5 14 45.5 27c.6 6 .4 12-1.4 16.5-1 2.4-3 3.2-4.6 2.2l-1.6-3.6-1.4 4.6c-2.2.8-4.5 1-6.5 1s-4.3-.2-6.5-1l-1.4-4.6-1.6 3.6c-1.6 1-3.6.2-4.6-2.2-1.8-4.5-2-10.5-1.4-16.5z" fill="#3b2419" stroke="#1f120b" stroke-width="1.6" stroke-linejoin="round"/>
        <!-- legs (swing when walking) -->
        <g class="leg l"><rect x="24.2" y="64" width="4.2" height="13" rx="2" fill="#f4d3bd" stroke="#6b4a3a" stroke-width="1.2"/><ellipse cx="25.8" cy="78.2" rx="3.6" ry="2.1" fill="#2f5e3a" stroke="#143d24" stroke-width="1.1"/></g>
        <g class="leg r"><rect x="31.6" y="64" width="4.2" height="13" rx="2" fill="#f4d3bd" stroke="#6b4a3a" stroke-width="1.2"/><ellipse cx="34.2" cy="78.2" rx="3.6" ry="2.1" fill="#2f5e3a" stroke="#143d24" stroke-width="1.1"/></g>
        <!-- arms -->
        <g class="arm l"><path d="M19.5 45.5c-2.6 3.5-3.6 7.4-3.4 11" fill="none" stroke="#f4d3bd" stroke-width="3.6" stroke-linecap="round"/><circle cx="16.2" cy="57" r="2.1" fill="#f4d3bd" stroke="#6b4a3a" stroke-width="1"/></g>
        <g class="arm r"><path d="M40.5 45.5c2.6 3.5 3.6 7.4 3.4 11" fill="none" stroke="#f4d3bd" stroke-width="3.6" stroke-linecap="round"/><circle cx="43.8" cy="57" r="2.1" fill="#f4d3bd" stroke="#6b4a3a" stroke-width="1"/></g>
        <!-- sage-green prom gown with sparkles -->
        <path d="M23 46.5h14l9.5 18.5c1.2 2.6-.6 4.6-3.4 4.6H16.9c-2.8 0-4.6-2-3.4-4.6z" fill="#a9d4a0" stroke="#3f7a49" stroke-width="1.6" stroke-linejoin="round"/>
        <path d="M17 60q6.5 3.4 13 0t13 0" fill="none" stroke="#3f7a49" stroke-width="1" opacity=".45"/>
        <g fill="#fff" opacity=".9"><circle cx="22" cy="56" r=".8"/><circle cx="29" cy="52" r=".7"/><circle cx="36" cy="57" r=".8"/><circle cx="26" cy="63" r=".7"/><circle cx="39" cy="64" r=".7"/><circle cx="32" cy="66" r=".6"/></g>
        <rect x="23.2" y="40" width="13.6" height="8.4" rx="3" fill="#b8dcb0" stroke="#3f7a49" stroke-width="1.5"/>
        <path d="M23.5 47.2h13" stroke="#3f7a49" stroke-width="1.4"/>
        <circle cx="21" cy="43" r="4.6" fill="#c6e4be" stroke="#3f7a49" stroke-width="1.4"/><circle cx="39" cy="43" r="4.6" fill="#c6e4be" stroke="#3f7a49" stroke-width="1.4"/>
        <rect x="27.6" y="35.5" width="4.8" height="5" fill="#f4d3bd"/>
        <circle cx="30" cy="40.6" r=".9" fill="#fff6c8" stroke="#c9a94a" stroke-width=".5"/>
        <!-- face -->
        <circle cx="30" cy="25" r="12.8" fill="#f6d8c4" stroke="#6b4a3a" stroke-width="1.5"/>
        <g class="eyes">
          <ellipse cx="25" cy="27" rx="1.9" ry="2.4" fill="#3a2316"/><ellipse cx="35" cy="27" rx="1.9" ry="2.4" fill="#3a2316"/>
          <circle cx="25.7" cy="26.1" r=".75" fill="#fff"/><circle cx="35.7" cy="26.1" r=".75" fill="#fff"/>
          <path d="M22.7 24.8l-1.1-.8M37.3 24.8l1.1-.8" stroke="#3a2316" stroke-width=".9" stroke-linecap="round"/>
        </g>
        <path d="M23.5 23.2q1.6-1 3.2-.3M33.3 22.9q1.6-.7 3.2.3" fill="none" stroke="#3b2419" stroke-width=".9" stroke-linecap="round"/>
        <ellipse cx="21.8" cy="30.6" rx="2.5" ry="1.4" fill="#f2a0ac" opacity=".75"/><ellipse cx="38.2" cy="30.6" rx="2.5" ry="1.4" fill="#f2a0ac" opacity=".75"/>
        <path d="M28 31.6q2 1.7 4 0" fill="none" stroke="#7a3b35" stroke-width="1.3" stroke-linecap="round"/>
        <!-- front hair: soft see-through bangs + face-framing strands -->
        <path class="hair-front" d="M17 25.5c-.4-9.5 5.4-15.5 13-15.5s13.4 6 13 15.5c-1.6-3.4-3.6-5.6-6-6.8.4 2.2-.2 3.8-1.4 4.8-.2-2.4-1.4-4.2-3-5.2-1.4 2.2-3.4 3.6-6 4.2.6-1.2.8-2.4.6-3.6-2.6 1.4-4.6 3.6-6 6.6z" fill="#3b2419"/>
        <path d="M17.6 24c-1.6 5-1.4 10.5.6 15M42.4 24c1.6 5 1.4 10.5-.6 15" fill="none" stroke="#3b2419" stroke-width="2.6" stroke-linecap="round"/>
        <path d="M22 13.5q4-2.6 9-2" fill="none" stroke="#6b4636" stroke-width="1" stroke-linecap="round" opacity=".8"/>
      </g>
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
        <path d="${d}" fill="none" stroke="#b89a68" stroke-opacity=".28" stroke-width="${mobile ? 50 : 58}" stroke-linecap="round" stroke-linejoin="round"/>
        <path d="${d}" fill="none" stroke="#e6d6ad" stroke-opacity=".45" stroke-width="${mobile ? 34 : 40}" stroke-linecap="round" stroke-linejoin="round"/>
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

    // lay a natural stepping-stone path (seeded, so it looks the same every visit)
    const rnd = (seed => () => (seed = (seed * 16807) % 2147483647) / 2147483647)(42);
    const step = mobile ? 31 : 35, off = mobile ? 6 : 8, big = mobile ? 10.5 : 12.5;
    const STONE = ['#cfcabd', '#bdb7a8', '#d9d4c8', '#b3ad9f', '#c8c2b4', '#c2bcae'];
    const mid = (a, b) => `${((a[0] + b[0]) / 2).toFixed(1)},${((a[1] + b[1]) / 2).toFixed(1)}`;
    const blob = (rx, ry) => { // irregular, rounded stone outline
      const n = 8, pts = [];
      for (let i = 0; i < n; i++) { const a = i / n * Math.PI * 2, r = 1 + (rnd() - .5) * .3; pts.push([Math.cos(a) * rx * r, Math.sin(a) * ry * r]); }
      let dd = `M${mid(pts[n - 1], pts[0])}`;
      for (let i = 0; i < n; i++) dd += ` Q${pts[i][0].toFixed(1)},${pts[i][1].toFixed(1)} ${mid(pts[i], pts[(i + 1) % n])}`;
      return dd + 'Z';
    };
    let st = '', tu = '';
    for (let l = 8, k = 0; l < total - 4; l += step * (.82 + rnd() * .36), k++) {
      const p = trail.getPointAtLength(l), q = trail.getPointAtLength(Math.min(total, l + 2));
      const ang = Math.atan2(q.y - p.y, q.x - p.x), nx = -Math.sin(ang), ny = Math.cos(ang);
      const side = (k % 2 ? 1 : -1) * off * (.5 + rnd() * .7);
      const x = p.x + nx * side, y = p.y + ny * side;
      const rx = big + rnd() * 4.5, ry = rx * (.6 + rnd() * .22), rot = ang * 180 / Math.PI + (rnd() * 50 - 25);
      const shape = blob(rx, ry), col = STONE[Math.floor(rnd() * STONE.length)];
      st += `<g transform="translate(${x.toFixed(1)} ${y.toFixed(1)}) rotate(${rot.toFixed(0)})">` +
        `<path d="${shape}" transform="translate(1.6 2.6)" fill="#143d24" opacity=".22"/>` +
        `<path d="${shape}" fill="${col}" stroke="#4d5547" stroke-width="1.6"/>` +
        `<ellipse cx="${(rx * .22).toFixed(1)}" cy="${(ry * .3).toFixed(1)}" rx="${(rx * .55).toFixed(1)}" ry="${(ry * .38).toFixed(1)}" fill="#000" opacity=".07"/>` +
        `<ellipse cx="${(-rx * .3).toFixed(1)}" cy="${(-ry * .38).toFixed(1)}" rx="${(rx * .34).toFixed(1)}" ry="${(ry * .2).toFixed(1)}" fill="#fff" opacity=".5"/>` +
        (rnd() < .22 ? `<g fill="#7fbf68"><circle cx="${(rx * .55).toFixed(1)}" cy="${(-ry * .25).toFixed(1)}" r="1.6"/><circle cx="${(rx * .7).toFixed(1)}" cy="${(ry * .05).toFixed(1)}" r="1.2"/><circle cx="${(rx * .45).toFixed(1)}" cy="${(ry * .2).toFixed(1)}" r="1"/></g>` : '') +
        `</g>`;
      const r1 = rnd();
      if (r1 < .42) { // grass tuft beside the path
        const s2 = (rnd() < .5 ? -1 : 1) * (mobile ? 27 : 32) * (.9 + rnd() * .3), gx = p.x + nx * s2, gy = p.y + ny * s2;
        tu += `<path d="M${(gx - 6).toFixed(1)} ${(gy + 4).toFixed(1)}l2-9 2 8 2-12 2 12 2-8 2 9" fill="none" stroke="${rnd() < .5 ? '#36a04b' : '#4fb35f'}" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>`;
      } else if (r1 < .5) { // a little flower
        const s2 = (rnd() < .5 ? -1 : 1) * (mobile ? 28 : 34), gx = p.x + nx * s2, gy = p.y + ny * s2;
        tu += `<use href="#daisy" x="${(gx - 6).toFixed(1)}" y="${(gy - 6).toFixed(1)}" width="12" height="12"/>`;
      } else if (r1 < .62) { // pebble
        const s3 = (rnd() < .5 ? -1 : 1) * (mobile ? 18 : 22);
        st += `<circle cx="${(p.x + nx * s3).toFixed(1)}" cy="${(p.y + ny * s3).toFixed(1)}" r="${(2.2 + rnd() * 2).toFixed(1)}" fill="#c8c2b4" stroke="#4d5547" stroke-width="1.2"/>`;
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
        ${s.subtitle ? `<p class="sub">${esc(s.subtitle)}</p>` : ''}
        ${s.photos.length ? photoGrid(s.photos, 'stop') : ''}
        <div class="paper${s.date ? ' has-cal' : ''}">${calTag(s.date)}<div class="note"><p class="loading">…</p></div></div>
        <nav class="stop-nav">
          ${prev ? `<a class="chip-btn" href="${prev.letter ? '#letter' : '#stop/' + prev.id}">← ${esc(prev.title)}</a>` : '<span></span>'}
          ${next ? `<a class="chip-btn pink" href="${next.letter ? '#letter' : '#stop/' + next.id}">${esc(next.title)} →</a>` : ''}
        </nav>
      </article>`;
    if (firstTime) setTimeout(() => s.size === 'big' ? celebrate(22) : burstTop(), 250);
    const box = $('.note', view);
    if (!s.file) return box.remove();
    loadText(s.file)
      .then(t => { box.innerHTML = paras(t).map(p => `<p>${esc(p)}</p>`).join(''); })
      .catch(() => { box.innerHTML = loadFail(s.file); });
  }

  function renderGallery() {
    const seen = new Set();
    const all = [];
    for (const s of stops) for (const p of s.photos || []) if (!seen.has(p.src)) { seen.add(p.src); all.push(p); }
    for (const p of data.extraPhotos || []) if (!seen.has(p.src)) { seen.add(p.src); all.push(p); }
    lbSets.gallery = all;
    view.innerHTML = `
      <div class="fade-in">
        <h1 class="title-big">gallery</h1>
        <p class="sub">all ${all.length} of our photos together 📷</p>
        <div class="gallery">${all.map((p, i) => `<button type="button" data-lb="gallery" data-i="${i}" aria-label="Open photo"><img src="${p.src}" alt="${esc(p.caption || '')}" loading="lazy"></button>`).join('')}</div>
      </div>`;
  }

  // the long letter's .txt: first paragraph = greeting, last paragraph = sign-off
  // (its last line is the signature), [photo: name] on its own = a photo
  function letterHTML(text) {
    const blocks = text.trim().split(/\n\s*\n/).map(b => b.trim());
    const greeting = blocks.length > 2 ? blocks.shift().replace(/\s*\n\s*/g, ' ') : '';
    const end = blocks.length > 1 ? blocks.pop().split('\n').map(l => l.trim()).filter(Boolean) : [];
    const signature = end.pop() || '', signoff = end.join(' ');
    return `${greeting ? `<p class="greeting reveal">${esc(greeting)}</p>` : ''}
      ${blocks.map(b => b.replace(/\s*\n\s*/g, ' ')).map(p => {
        const m = p.match(/^\[photo:\s*([\w-]+)\s*\]$/i);
        return m ? `<figure class="reveal"><img src="assets/photos/${m[1]}.jpg" alt="" loading="lazy"></figure>` : `<p class="reveal">${esc(p)}</p>`;
      }).join('')}
      ${signature ? `<p class="signoff reveal">${signoff ? esc(signoff) + '<br>' : ''}<span class="sig">${esc(signature)}</span></p>` : ''}`;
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
          <div class="paper letter-paper"><p class="loading">…</p></div>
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
    const paper = $('.letter-paper', view);
    const ready = loadText(L.file)
      .then(t => { paper.innerHTML = letterHTML(t); })
      .catch(() => { paper.innerHTML = loadFail(L.file); });
    $('#envelope').addEventListener('click', async e => {
      e.currentTarget.remove();
      $('#letterBody').hidden = false;
      celebrate(40);
      await ready;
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
  const burstTop = () => burst(innerWidth / 2, 150, 14, 120);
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
  // fetch the rest of the letters in the background so each stop opens instantly
  setTimeout(() => [...stops.map(s => s.file), data.letter.file].forEach(f => f && loadText(f).catch(() => {})), 1500);

  /* ---------- blanket drifts a little with the pointer ---------- */
  const blanket = $('#blanket'), B = { x: 0, y: 0 };
  App.onFrame((t, { nx, ny }) => {
    B.x = lerp(B.x, -nx * 18, .05); B.y = lerp(B.y, -ny * 12, .05);
    blanket.style.transform = `translate3d(${B.x.toFixed(2)}px, ${B.y.toFixed(2)}px, 0)`;
  });
})();
