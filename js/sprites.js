/*
 * Shared SVG drawings (icons, sticker art, wax seal, gradients, die-cut filter).
 * Injected at the top of <body> so <use href="#id"> works everywhere, even when
 * the page is opened straight from disk (file://).
 *
 * To add a sticker: draw a new <symbol id="st-..."> below, then add it to
 * STICKERS in js/config.js.
 */
document.body.insertAdjacentHTML('afterbegin', `
<svg width="0" height="0" style="position:absolute" aria-hidden="true">
  <defs>
    <!-- die-cut sticker look: white border + soft drop shadow -->
    <filter id="die" x="-25%" y="-25%" width="150%" height="150%">
      <feMorphology in="SourceAlpha" operator="dilate" radius="5" result="fat"/>
      <feFlood flood-color="#ffffff"/>
      <feComposite in2="fat" operator="in" result="border"/>
      <feOffset in="fat" dx="2" dy="4" result="off"/>
      <feFlood flood-color="#143d24" flood-opacity=".28"/>
      <feComposite in2="off" operator="in" result="shadow"/>
      <feMerge><feMergeNode in="shadow"/><feMergeNode in="border"/><feMergeNode in="SourceGraphic"/></feMerge>
    </filter>
    <radialGradient id="wax" cx="38%" cy="32%" r="75%">
      <stop offset="0" stop-color="#6fd07c"/>
      <stop offset=".55" stop-color="#36a04b"/>
      <stop offset="1" stop-color="#1c5631"/>
    </radialGradient>
    <linearGradient id="sky" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#cdeff0"/>
      <stop offset=".55" stop-color="#e9f8dc"/>
      <stop offset="1" stop-color="#fff4cf"/>
    </linearGradient>
    <linearGradient id="pond" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#8fdcc0"/>
      <stop offset="1" stop-color="#4caf8b"/>
    </linearGradient>

    <symbol id="heart" viewBox="0 0 24 24">
      <path d="M12 21C6 17 2 13 2 8.5 2 5.4 4.4 3 7.4 3c1.8 0 3.5.9 4.6 2.3C13.1 3.9 14.8 3 16.6 3 19.6 3 22 5.4 22 8.5 22 13 18 17 12 21z" fill="currentColor" stroke="#1c5631" stroke-width="1.6" stroke-linejoin="round"/>
      <ellipse cx="7.4" cy="8" rx="2" ry="1.2" fill="#fff" opacity=".6" transform="rotate(-30 7.4 8)"/>
    </symbol>
    <symbol id="leaf" viewBox="0 0 24 24">
      <path d="M4 20C4 10 10 4 21 3c0 11-6 17-15 17z" fill="currentColor" stroke="#1c5631" stroke-width="1.6" stroke-linejoin="round"/>
      <path d="M4 20C9 14 13 10 17 7" fill="none" stroke="#1c5631" stroke-width="1.4" stroke-linecap="round"/>
    </symbol>
    <symbol id="sparkle" viewBox="0 0 24 24">
      <path d="M12 2c.8 5 2.2 7.2 8 10-5.8 2.8-7.2 5-8 10-.8-5-2.2-7.2-8-10 5.8-2.8 7.2-5 8-10z" fill="currentColor"/>
    </symbol>
    <symbol id="clover4" viewBox="0 0 24 24">
      <g fill="currentColor" stroke="#1c5631" stroke-width="1.3">
        <path d="M12 11C9 11 7 9 7 6.8 7 5 8.4 4 9.7 4c1 0 1.8.6 2.3 1.4C12.5 4.6 13.3 4 14.3 4 15.6 4 17 5 17 6.8 17 9 15 11 12 11z"/>
        <path d="M12 11C9 11 7 9 7 6.8 7 5 8.4 4 9.7 4c1 0 1.8.6 2.3 1.4C12.5 4.6 13.3 4 14.3 4 15.6 4 17 5 17 6.8 17 9 15 11 12 11z" transform="rotate(90 12 11)"/>
        <path d="M12 11C9 11 7 9 7 6.8 7 5 8.4 4 9.7 4c1 0 1.8.6 2.3 1.4C12.5 4.6 13.3 4 14.3 4 15.6 4 17 5 17 6.8 17 9 15 11 12 11z" transform="rotate(180 12 11)"/>
        <path d="M12 11C9 11 7 9 7 6.8 7 5 8.4 4 9.7 4c1 0 1.8.6 2.3 1.4C12.5 4.6 13.3 4 14.3 4 15.6 4 17 5 17 6.8 17 9 15 11 12 11z" transform="rotate(270 12 11)"/>
      </g>
      <path d="M12 11c1 5 3 8 6 11" fill="none" stroke="#1c5631" stroke-width="1.6" stroke-linecap="round"/>
    </symbol>
    <symbol id="cloud" viewBox="0 0 120 60">
      <path d="M24 52c-11 0-18-7-18-16s8-16 17-15c3-10 12-16 23-16 12 0 21 7 24 17 3-2 6-3 10-3 10 0 17 7 17 16v1c8 1 13 7 13 14 0 1 0 2-1 2z" fill="#fff" stroke="#1c5631" stroke-width="3" stroke-linejoin="round"/>
    </symbol>
    <symbol id="daisy" viewBox="0 0 24 24">
      <g fill="#fff" stroke="#1c5631" stroke-width="1.2">
        <circle cx="12" cy="5.5" r="4"/><circle cx="18.2" cy="10" r="4"/><circle cx="15.8" cy="17.3" r="4"/><circle cx="8.2" cy="17.3" r="4"/><circle cx="5.8" cy="10" r="4"/>
      </g>
      <circle cx="12" cy="12" r="3.8" fill="#ffe08a" stroke="#1c5631" stroke-width="1.2"/>
    </symbol>

    <!-- ===== sticker art (100×100) ===== -->
    <symbol id="st-frog" viewBox="0 0 100 100">
      <g transform="translate(0 6)">
        <g fill="#a6e59c" stroke="#1c5631" stroke-width="5" stroke-linejoin="round">
          <circle cx="31" cy="30" r="14"/><circle cx="69" cy="30" r="14"/>
          <path d="M10 64C10 42 28 33 50 33s40 9 40 31c0 18-16 22-40 22S10 82 10 64z"/>
        </g>
        <g fill="#a6e59c"><circle cx="31" cy="30" r="14"/><circle cx="69" cy="30" r="14"/><path d="M10 64C10 42 28 33 50 33s40 9 40 31c0 18-16 22-40 22S10 82 10 64z"/></g>
        <ellipse cx="50" cy="72" rx="22" ry="11" fill="#fff3c4" stroke="#e2c97a" stroke-width="2.5"/>
        <circle cx="31" cy="30" r="6.5" fill="#132a1a"/><circle cx="69" cy="30" r="6.5" fill="#132a1a"/>
        <circle cx="33.5" cy="27.5" r="2" fill="#fff"/><circle cx="71.5" cy="27.5" r="2" fill="#fff"/>
        <ellipse cx="24" cy="54" rx="7" ry="4" fill="#f5a3b7"/><ellipse cx="76" cy="54" rx="7" ry="4" fill="#f5a3b7"/>
        <path d="M42 51q4 4 8 0q4 4 8 0" fill="none" stroke="#1c5631" stroke-width="3" stroke-linecap="round"/>
      </g>
    </symbol>

    <symbol id="st-kiwi" viewBox="0 0 100 100">
      <circle cx="50" cy="50" r="42" fill="#9a7244" stroke="#1c5631" stroke-width="4"/>
      <circle cx="50" cy="50" r="35" fill="#86d36a"/>
      <circle cx="50" cy="50" r="28" fill="#a8e27e" opacity=".7"/>
      <g fill="#2a1d0e">
        <ellipse cx="50" cy="29" rx="2.2" ry="4"/><ellipse cx="50" cy="29" rx="2.2" ry="4" transform="rotate(36 50 50)"/>
        <ellipse cx="50" cy="29" rx="2.2" ry="4" transform="rotate(72 50 50)"/><ellipse cx="50" cy="29" rx="2.2" ry="4" transform="rotate(108 50 50)"/>
        <ellipse cx="50" cy="29" rx="2.2" ry="4" transform="rotate(144 50 50)"/><ellipse cx="50" cy="29" rx="2.2" ry="4" transform="rotate(180 50 50)"/>
        <ellipse cx="50" cy="29" rx="2.2" ry="4" transform="rotate(216 50 50)"/><ellipse cx="50" cy="29" rx="2.2" ry="4" transform="rotate(252 50 50)"/>
        <ellipse cx="50" cy="29" rx="2.2" ry="4" transform="rotate(288 50 50)"/><ellipse cx="50" cy="29" rx="2.2" ry="4" transform="rotate(324 50 50)"/>
      </g>
      <ellipse cx="50" cy="51" rx="13" ry="10" fill="#fdf6d8"/>
      <circle cx="45.5" cy="50" r="1.8" fill="#132a1a"/><circle cx="54.5" cy="50" r="1.8" fill="#132a1a"/>
      <path d="M47.5 54q2.5 2 5 0" fill="none" stroke="#132a1a" stroke-width="1.6" stroke-linecap="round"/>
      <ellipse cx="41" cy="54" rx="2.6" ry="1.6" fill="#f5a3b7"/><ellipse cx="59" cy="54" rx="2.6" ry="1.6" fill="#f5a3b7"/>
    </symbol>

    <symbol id="st-avocado" viewBox="0 0 100 100">
      <path d="M50 6C66 6 72 24 76 40c6 22 0 54-26 54S18 62 24 40C28 24 34 6 50 6z" fill="#3e8e3d" stroke="#1c5631" stroke-width="4"/>
      <path d="M50 14c12 0 17 14 20 27 5 18 0 45-20 45S25 59 30 41c3-13 8-27 20-27z" fill="#d6f0a0"/>
      <circle cx="50" cy="64" r="15" fill="#a06d3c" stroke="#5e3d1c" stroke-width="3"/>
      <ellipse cx="45" cy="59" rx="4" ry="2.6" fill="#fff" opacity=".45" transform="rotate(-30 45 59)"/>
      <circle cx="43" cy="38" r="2.4" fill="#132a1a"/><circle cx="57" cy="38" r="2.4" fill="#132a1a"/>
      <path d="M46.5 42q3.5 3 7 0" fill="none" stroke="#132a1a" stroke-width="2" stroke-linecap="round"/>
      <ellipse cx="38" cy="43" rx="3.4" ry="2" fill="#f5a3b7"/><ellipse cx="62" cy="43" rx="3.4" ry="2" fill="#f5a3b7"/>
    </symbol>

    <symbol id="st-matcha" viewBox="0 0 100 100">
      <g fill="none" stroke="#84d68f" stroke-width="3.5" stroke-linecap="round">
        <path d="M40 24c-4-6 4-10 0-16"/><path d="M52 22c-4-6 4-10 0-16"/><path d="M64 24c-4-6 4-10 0-16"/>
      </g>
      <path d="M80 46c13 0 13 20 0 20" fill="none" stroke="#1c5631" stroke-width="4"/>
      <path d="M20 38h62v16c0 20-13 34-31 34S20 74 20 54z" fill="#fff" stroke="#1c5631" stroke-width="4" stroke-linejoin="round"/>
      <ellipse cx="51" cy="38" rx="31" ry="8" fill="#79c35b" stroke="#1c5631" stroke-width="4"/>
      <path d="M51 41c-3-2-6-3-6-5 0-1.4 1-2.3 2.3-2.3 1.2 0 2.2.8 3.7 2 1.5-1.2 2.5-2 3.7-2 1.3 0 2.3.9 2.3 2.3 0 2-3 3-6 5z" fill="#eaf8d6"/>
      <circle cx="43" cy="62" r="2.4" fill="#132a1a"/><circle cx="59" cy="62" r="2.4" fill="#132a1a"/>
      <path d="M47.5 66q3.5 3 7 0" fill="none" stroke="#132a1a" stroke-width="2" stroke-linecap="round"/>
      <ellipse cx="37" cy="67" rx="3.6" ry="2.2" fill="#f5a3b7"/><ellipse cx="65" cy="67" rx="3.6" ry="2.2" fill="#f5a3b7"/>
    </symbol>

    <symbol id="st-snail" viewBox="0 0 100 100">
      <path d="M8 82c0-10 10-15 22-15l58 5c6 1 6 10 0 10z" fill="#fff3c4" stroke="#1c5631" stroke-width="4" stroke-linejoin="round"/>
      <path d="M22 70c-4-8-6-16-4-24" fill="none" stroke="#1c5631" stroke-width="4" stroke-linecap="round"/>
      <circle cx="19" cy="46" r="10" fill="#fff3c4" stroke="#1c5631" stroke-width="4"/>
      <path d="M15 37l-4-12M23 37l5-11" stroke="#1c5631" stroke-width="3" stroke-linecap="round"/>
      <circle cx="11" cy="24" r="3.5" fill="#1c5631"/><circle cx="28" cy="25" r="3.5" fill="#1c5631"/>
      <circle cx="16" cy="46" r="1.8" fill="#132a1a"/><circle cx="23" cy="46" r="1.8" fill="#132a1a"/>
      <ellipse cx="14" cy="51" rx="2.4" ry="1.4" fill="#f5a3b7"/>
      <circle cx="58" cy="50" r="27" fill="#84d68f" stroke="#1c5631" stroke-width="4"/>
      <path d="M58 50m-4 0a4 4 0 1 1 8 0a9 9 0 1 1-17 2a15 15 0 1 1 30-3a20 20 0 1 1-40 3" fill="none" stroke="#1c5631" stroke-width="3.5" stroke-linecap="round"/>
      <ellipse cx="48" cy="34" rx="6" ry="3" fill="#fff" opacity=".5" transform="rotate(-30 48 34)"/>
    </symbol>

    <symbol id="st-turtle" viewBox="0 0 100 100">
      <ellipse cx="26" cy="72" rx="7" ry="9" fill="#a6e59c" stroke="#1c5631" stroke-width="3.5"/>
      <ellipse cx="72" cy="72" rx="7" ry="9" fill="#a6e59c" stroke="#1c5631" stroke-width="3.5"/>
      <circle cx="86" cy="52" r="11" fill="#a6e59c" stroke="#1c5631" stroke-width="4"/>
      <circle cx="88" cy="50" r="2" fill="#132a1a"/>
      <ellipse cx="85" cy="56" rx="2.6" ry="1.5" fill="#f5a3b7"/>
      <path d="M14 66C14 38 30 24 50 24s36 14 36 42z" fill="#58c06a" stroke="#1c5631" stroke-width="4" stroke-linejoin="round"/>
      <g fill="none" stroke="#1c5631" stroke-width="2.6" stroke-linejoin="round">
        <path d="M40 40l10-6 10 6v10l-10 6-10-6z"/>
        <path d="M40 50l-12 6M60 50l12 6M50 56v10M40 40l-8-6M60 40l8-6"/>
      </g>
      <rect x="10" y="62" width="80" height="8" rx="4" fill="#3a9a4c" stroke="#1c5631" stroke-width="3.5"/>
      <ellipse cx="36" cy="34" rx="7" ry="3" fill="#fff" opacity=".35" transform="rotate(-25 36 34)"/>
    </symbol>

    <symbol id="st-cactus" viewBox="0 0 100 100">
      <path d="M30 18c0-8 12-8 12 0v14" fill="none"/>
      <path d="M34 52c-10 0-14-6-14-14v-6c0-6 9-6 9 0v6c0 3 2 5 5 5" fill="#58c06a" stroke="#1c5631" stroke-width="3.5"/>
      <path d="M66 44c10 0 13-6 13-12v-4c0-6-9-6-9 0v4c0 2-2 4-4 4" fill="#58c06a" stroke="#1c5631" stroke-width="3.5"/>
      <rect x="35" y="16" width="31" height="56" rx="15.5" fill="#58c06a" stroke="#1c5631" stroke-width="4"/>
      <g stroke="#1c5631" stroke-width="2" stroke-linecap="round" opacity=".7"><path d="M42 30v4M58 30v4M50 22v4M44 58v4M57 56v4"/></g>
      <circle cx="50" cy="12" r="6" fill="#f5a3b7" stroke="#1c5631" stroke-width="2.5"/>
      <circle cx="44" cy="44" r="2.2" fill="#132a1a"/><circle cx="57" cy="44" r="2.2" fill="#132a1a"/>
      <path d="M48 48q2.5 2.4 5 0" fill="none" stroke="#132a1a" stroke-width="1.8" stroke-linecap="round"/>
      <ellipse cx="40" cy="49" rx="3" ry="1.8" fill="#f5a3b7"/><ellipse cx="61" cy="49" rx="3" ry="1.8" fill="#f5a3b7"/>
      <path d="M24 70h52l-6 24H30z" fill="#f5a3b7" stroke="#1c5631" stroke-width="4" stroke-linejoin="round"/>
      <rect x="20" y="64" width="60" height="11" rx="4" fill="#fbc7d4" stroke="#1c5631" stroke-width="4"/>
    </symbol>

    <symbol id="st-mushroom" viewBox="0 0 100 100">
      <path d="M36 56h28l4 30c0 4-4 6-18 6s-18-2-18-6z" fill="#fff8e4" stroke="#1c5631" stroke-width="4" stroke-linejoin="round"/>
      <path d="M10 58C10 30 28 14 50 14s40 16 40 44c0 4-6 4-40 4S10 62 10 58z" fill="#58c06a" stroke="#1c5631" stroke-width="4" stroke-linejoin="round"/>
      <g fill="#fff" stroke="#1c5631" stroke-width="2"><circle cx="34" cy="34" r="7"/><circle cx="60" cy="26" r="5"/><circle cx="72" cy="46" r="6"/><circle cx="46" cy="50" r="4"/></g>
      <circle cx="44" cy="74" r="2.2" fill="#132a1a"/><circle cx="56" cy="74" r="2.2" fill="#132a1a"/>
      <path d="M47.5 78q2.5 2.4 5 0" fill="none" stroke="#132a1a" stroke-width="1.8" stroke-linecap="round"/>
    </symbol>

    <symbol id="st-pear" viewBox="0 0 100 100">
      <path d="M50 12c3-6 8-8 12-8" fill="none" stroke="#7a5230" stroke-width="4" stroke-linecap="round"/>
      <path d="M54 12c8-8 22-6 24 2-8 6-18 6-24-2z" fill="#58c06a" stroke="#1c5631" stroke-width="3"/>
      <path d="M50 14c10 0 14 10 15 20 1 8 15 14 15 32 0 18-14 28-30 28S20 84 20 66c0-18 14-24 15-32 1-10 5-20 15-20z" fill="#b8e27a" stroke="#1c5631" stroke-width="4"/>
      <ellipse cx="38" cy="54" rx="5" ry="10" fill="#fff" opacity=".35" transform="rotate(15 38 54)"/>
      <circle cx="43" cy="64" r="2.4" fill="#132a1a"/><circle cx="57" cy="64" r="2.4" fill="#132a1a"/>
      <path d="M47.5 68q2.5 2.4 5 0" fill="none" stroke="#132a1a" stroke-width="1.8" stroke-linecap="round"/>
      <ellipse cx="38" cy="70" rx="3.4" ry="2" fill="#f5a3b7"/><ellipse cx="62" cy="70" rx="3.4" ry="2" fill="#f5a3b7"/>
    </symbol>

    <symbol id="st-heart" viewBox="0 0 100 100">
      <path d="M50 88C24 70 8 54 8 34 8 20 19 10 32 10c8 0 14 4 18 10 4-6 10-10 18-10 13 0 24 10 24 24 0 20-16 36-42 54z" fill="#58c06a" stroke="#1c5631" stroke-width="4" stroke-linejoin="round"/>
      <path d="M22 32c0-8 6-12 12-12" fill="none" stroke="#fff" stroke-width="5" stroke-linecap="round" opacity=".6"/>
      <circle cx="40" cy="46" r="2.6" fill="#132a1a"/><circle cx="60" cy="46" r="2.6" fill="#132a1a"/>
      <path d="M46 51q4 3.4 8 0" fill="none" stroke="#132a1a" stroke-width="2.2" stroke-linecap="round"/>
      <ellipse cx="33" cy="53" rx="4" ry="2.4" fill="#f5a3b7"/><ellipse cx="67" cy="53" rx="4" ry="2.4" fill="#f5a3b7"/>
    </symbol>

    <symbol id="st-clover" viewBox="0 0 100 100"><use href="#clover4" width="100" height="100" color="#84d68f"/></symbol>

    <symbol id="st-star" viewBox="0 0 100 100">
      <path d="M50 8l11 26 28 3-21 19 6 28-24-14-24 14 6-28-21-19 28-3z" fill="#ffe08a" stroke="#1c5631" stroke-width="4" stroke-linejoin="round"/>
      <circle cx="43" cy="50" r="2.4" fill="#132a1a"/><circle cx="57" cy="50" r="2.4" fill="#132a1a"/>
      <path d="M47.5 55q2.5 2.4 5 0" fill="none" stroke="#132a1a" stroke-width="1.8" stroke-linecap="round"/>
    </symbol>

    <symbol id="st-ribbit" viewBox="0 0 140 60">
      <rect x="4" y="6" width="132" height="48" rx="24" fill="#36a04b" stroke="#1c5631" stroke-width="4"/>
      <text x="70" y="40" text-anchor="middle" font-family="Chewy, cursive" font-size="28" fill="#fff">ribbit!</text>
    </symbol>
    <symbol id="st-xoxo" viewBox="0 0 140 60">
      <rect x="4" y="6" width="132" height="48" rx="12" fill="#fde4ea" stroke="#1c5631" stroke-width="4"/>
      <text x="70" y="40" text-anchor="middle" font-family="Chewy, cursive" font-size="28" fill="#277a3f">xoxo 💚</text>
    </symbol>
    <symbol id="st-fav" viewBox="0 0 160 60">
      <rect x="4" y="6" width="152" height="48" rx="24" fill="#ffe08a" stroke="#1c5631" stroke-width="4"/>
      <text x="80" y="40" text-anchor="middle" font-family="Chewy, cursive" font-size="25" fill="#1c5631">my favorite</text>
    </symbol>

    <!-- wax seal art -->
    <symbol id="seal-art" viewBox="0 0 100 100">
      <g fill="url(#wax)">
        <circle cx="50" cy="50" r="40"/>
        <circle cx="50" cy="10" r="9"/><circle cx="70" cy="15.4" r="9"/><circle cx="84.6" cy="30" r="9"/><circle cx="90" cy="50" r="9"/>
        <circle cx="84.6" cy="70" r="9"/><circle cx="70" cy="84.6" r="9"/><circle cx="50" cy="90" r="9"/><circle cx="30" cy="84.6" r="9"/>
        <circle cx="15.4" cy="70" r="9"/><circle cx="10" cy="50" r="9"/><circle cx="15.4" cy="30" r="9"/><circle cx="30" cy="15.4" r="9"/>
      </g>
      <circle cx="50" cy="50" r="29" fill="none" stroke="#1c5631" stroke-width="3" opacity=".55"/>
      <circle cx="50" cy="50" r="29" fill="none" stroke="#9be3a5" stroke-width="1.5" opacity=".6" transform="translate(-1 -1)"/>
      <path d="M50 66C40 59 33 53 33 45c0-5 4-9 9-9 3 0 6 2 8 4.5 2-2.5 5-4.5 8-4.5 5 0 9 4 9 9 0 8-7 14-17 21z" fill="#2b8a40" stroke="#164a27" stroke-width="2.5"/>
      <path d="M40 44c0-3 2-4 4-4" fill="none" stroke="#b9f0c0" stroke-width="2" stroke-linecap="round" opacity=".8"/>
      <ellipse cx="34" cy="28" rx="10" ry="5" fill="#fff" opacity=".3" transform="rotate(-35 34 28)"/>
    </symbol>
  </defs>
</svg>
`);
