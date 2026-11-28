/*
 * ===================================================================
 *  EVERYTHING PERSONAL LIVES HERE.
 *  Change names, the secret word, messages, hints, ribbon text and
 *  stickers in this one file. No other file needs to be touched.
 * ===================================================================
 */
window.App = window.App || {};

(() => {
  const NAME = 'Elesse';

  App.config = {
    name: NAME, // fills every element marked data-name in index.html

    // NOTE: this is visible to anyone who opens the page source.
    // It is a cute puzzle, not real security.
    secretWord: 'iloveyou',

    headline: { before: 'for my', accent: 'favorite', after: 'person' },

    // one is picked at random each time a hint is shown
    hints: [
      "It's something sweet you always say. 🍬",
      'Three words, eight letters. 💌',
      "You say it when you're smiling. 🌟",
      "It starts with 'I'... 👀",
      'You feel it every day. 💚',
      "It's not 'hello'... it's deeper. 💬",
      'Hint: Feeling you have for someone. 💞',
    ],

    // title shown after opening: 1st open, 2nd open, ... (the last one repeats)
    welcomeTitles: [
      `Welcome in, ${NAME}! 🎉`,
      "You really love me, don't you? 💚",
      "You're the cutest person ever! 🌸",
      'You make my world brighter! 🌟',
      'Infinite love unlocked! 🌈',
    ],

    // what the frog says
    frog: {
      hover: ['hiii 💚', 'ribbit!', "you're cute", 'boop!'],
      typing: "🙈 i'm not looking!",
      peek: '👀 just a tiny peek',
      hint: 'psst… 🤫',
      correct: 'yaaay!! 💚',
      wrong: ['nope! 🐸', 'hmm… try again', 'not quite!'],
    },

    // the two scrolling ribbons at the bottom (icon = a symbol id from js/sprites.js)
    ribbons: {
      trackA: { icon: 'heart', color: '#aee6a6', items: ['you are my favorite', 'ribbit ribbit', 'i love you', 'best girl ever', 'hop into my heart'] },
      trackB: { icon: 'clover4', color: '#58c06a', items: ['made with love', 'just for you', 'my lily pad', 'forever & always'] },
    },

    /*
     * Stickers scattered around the page.
     *  id      symbol id in js/sprites.js
     *  x, y    position in % of the screen (desktop)
     *  mobile  optional [x, y] position on small screens
     *  s       size in px      r  resting rotation (deg)
     *  d       parallax depth (how much it drifts with the pointer)
     *  desk    true = hidden on small screens
     *  viewBox only for non-square art (text badges)
     *  says    one is shown at random when the sticker is tapped
     */
    stickers: [
      { id: 'st-frog',     x: 7,  y: 18, mobile: [1, 40],  s: 110, r: -12, d: .6,  says: ['ribbit!', 'hi cutie 💚'] },
      { id: 'st-kiwi',     x: 92, y: 14, mobile: [99, 34], s: 92,  r: 14,  d: .4,  says: ['kiwi-t pie!'] },
      { id: 'st-avocado',  x: 6,  y: 62, s: 96,  r: 10,  d: .8,  desk: true, says: ["we're a perfect pair 🥑"] },
      { id: 'st-matcha',   x: 93, y: 52, mobile: [100, 62], s: 100, r: -8, d: .7, says: ["you're my cup of tea"] },
      { id: 'st-snail',    x: 17, y: 88, s: 92,  r: 4,   d: .5,  desk: true, says: ['taking it slow 🐌'] },
      { id: 'st-turtle',   x: 84, y: 86, mobile: [0, 78],  s: 100, r: -6,  d: .9,  says: ['shell yeah!'] },
      { id: 'st-cactus',   x: 22, y: 40, s: 84,  r: 8,   d: .35, desk: true, says: ["don't be a prick… jk 💚"] },
      { id: 'st-mushroom', x: 79, y: 34, s: 80,  r: -14, d: .45, desk: true, says: ["there's mush-room in my heart"] },
      { id: 'st-pear',     x: 96, y: 74, s: 74,  r: 12,  d: .6,  desk: true, says: ['we make a great pear'] },
      { id: 'st-heart',    x: 3,  y: 40, s: 72,  r: -18, d: 1,   desk: true, says: ['all yours'] },
      { id: 'st-star',     x: 76, y: 8,  mobile: [7, 3],   s: 64,  r: 12,  d: .3,  says: ["you're a star ✨"] },
      { id: 'st-clover',   x: 24, y: 8,  mobile: [93, 3],  s: 62,  r: -10, d: .5,  says: ['lucky to have you'] },
      { id: 'st-ribbit',   x: 13, y: 76, s: 120, r: -8,  d: .7,  desk: true, viewBox: '0 0 140 60', says: ['ribbit ribbit'] },
      { id: 'st-xoxo',     x: 88, y: 26, s: 112, r: 9,   d: .55, desk: true, viewBox: '0 0 140 60', says: ['mwah!'] },
      { id: 'st-fav',      x: 72, y: 94, s: 130, r: -5,  d: .65, desk: true, viewBox: '0 0 160 60', says: ['always 💚'] },
    ],

    // particle palettes
    colors: {
      greens: ['#58c06a', '#84d68f', '#aee6a6', '#36a04b', '#d0f1c8'],
      accents: ['#f5a3b7', '#ffe08a', '#b7b4f5'],
    },
  };
})();
