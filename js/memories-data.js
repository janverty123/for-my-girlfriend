/*
 * ===================================================================
 *  THE MEMORIES PAGE CONTENT: titles, dates and photos for each stop.
 *  The LETTERS are plain text files in the letters/ folder (see letters/_how-to-edit.txt).
 *  `file:` below is the letter's file name without .txt.
 *  Photos live in assets/photos/. Stops are shown in date order automatically.
 *
 *  ADD A SPECIAL MOMENT (doesn't have to be a monthsary):
 *  1. make letters/2026-12-10-our-beach-day.txt with the letter in it
 *  2. copy this into `stops`
 *    {
 *      id: 'beach-day', size: 'small', icon: '🌊',   // size: small | big
 *      date: '2026-12-10',
 *      title: 'our beach day',
 *      photos: pics({ src: 'beach-1', caption: 'you + sunset' }, 'beach-2'),
 *      file: '2026-12-10-our-beach-day',
 *    },
 * ===================================================================
 */
window.App = window.App || {};

(() => {
  const P = name => `assets/photos/${name}.jpg`;
  const pics = (...names) => names.map(n => (typeof n === 'string' ? { src: P(n) } : { ...n, src: P(n.src) }));

  App.memories = {
    officialDate: '2025-04-02', // used for the "together for…" counter

    // photos not tied to a stop yet (unknown dates) — still shown in the gallery
    extraPhotos: pics('close-1', 'close-2', 'school-candid-1', 'school-candid-2'),

    // Photo placements are still guesses (file dates are unreliable) — move them when you know where each belongs.
    stops: [
      {
        id: 'first-chat', size: 'big', icon: '💬',
        date: '2024-12-10',
        title: 'where it all started',
        subtitle: '7 palang kinakabahan na ako',
        photos: [],
        file: '2024-12-10-where-it-all-started',
      },
      {
        id: 'photobooth', size: 'small', icon: '📸',
        date: '2025-01-10',
        title: 'photobooth days',
        subtitle: 'sulit yung 200',
        photos: pics({ src: 'photobooth-1', caption: 'our first strip' }, { src: 'photobooth-2', caption: 'my first background photo' }, { src: 'photobooth-3', caption: 'peace sign gang' }),
        file: '2025-01-10-photobooth-days',
      },
      {
        id: 'prom', size: 'big', icon: '💃',
        date: '2025-02-21',
        title: 'prom night',
        subtitle: 'i\'ll wait',
        photos: pics({ src: 'prom-1', caption: 'you in green 💚' }, { src: 'prom-selfie-1', caption: 'us' }, { src: 'prom-dance-1', caption: 'our dance' }, 'prom-dance-2', 'prom-3', 'prom-selfie-2', 'prom-4', 'prom-2', 'prom-dance-3'),
        file: '2025-02-21-prom-night',
      },
      {
        id: 'official', size: 'big', icon: '💚',
        date: '2025-04-02',
        title: 'the day you said yes',
        subtitle: 'oo nangaa!!!!!',
        photos: [],
        file: '2025-04-02-the-day-you-said-yes',
      },
      {
        id: 'm1', size: 'small', icon: '1',
        date: '2025-05-02',
        title: '1st monthsary',
        subtitle: 'nakakabitin',
        photos: [],
        file: '2025-05-02-1st-monthsary',
      },
      {
        id: 'm2', size: 'small', icon: '2',
        date: '2025-06-02',
        title: '2nd monthsary',
        subtitle: 'playing with my baby',
        photos: pics({ src: 'plato-1', caption: 'our little island' }, 'plato-4', 'plato-2', 'plato-3', 'plato-5', { src: 'among-us', caption: 'among us 🔪' }, { src: 'roblox', caption: 'roblox garden' }),
        file: '2025-06-02-2nd-monthsary',
      },
      {
        id: 'm3', size: 'small', icon: '3',
        date: '2025-07-02',
        title: '3rd monthsary',
        subtitle: 'ang galing galing ng baby ko',
        photos: [],
        file: '2025-07-02-3rd-monthsary',
      },
      {
        id: 'm4', size: 'small', icon: '4',
        date: '2025-08-02',
        title: '4th monthsary',
        subtitle: 'dapat kakampi mo ako',
        photos: [],
        file: '2025-08-02-4th-monthsary',
      },
      {
        id: 'm5', size: 'small', icon: '5',
        date: '2025-09-02',
        title: '5th monthsary',
        subtitle: 'pareho nating nakalimutan',
        photos: pics({ src: 'little-us', caption: 'if we met as kids 🥹' }, { src: 'guitar', caption: 'playing for you' }),
        file: '2025-09-02-5th-monthsary',
      },
      {
        id: 'm6', size: 'small', icon: '6',
        date: '2025-10-02',
        title: '6th monthsary',
        subtitle: 'inom ka nlng po sa tubigan ko',
        photos: [],
        file: '2025-10-02-6th-monthsary',
      },
      {
        id: 'm7', size: 'small', icon: '7',
        date: '2025-11-02',
        title: '7th monthsary',
        subtitle: 'hindi ka bobo',
        photos: [],
        file: '2025-11-02-7th-monthsary',
      },
      {
        id: 'birthday-2025', size: 'small', icon: '🎁',
        date: '2025-11-26',
        title: 'your birthday last year',
        subtitle: 'yung biscuit (sorry po)',
        photos: [],
        file: '2025-11-26-your-birthday-last-year',
      },
      {
        id: 'm8', size: 'small', icon: '8',
        date: '2025-12-02',
        title: '8th monthsary',
        subtitle: 'main kaaway and kakampi',
        photos: [],
        file: '2025-12-02-8th-monthsary',
      },
      {
        id: 'm9', size: 'small', icon: '9',
        date: '2026-01-02',
        title: '9th monthsary',
        subtitle: 'can we extend, 4:50 lang',
        photos: [],
        file: '2026-01-02-9th-monthsary',
      },
      {
        id: 'm10', size: 'small', icon: '10',
        date: '2026-02-02',
        title: '10th monthsary',
        subtitle: 'dun kana lng sa crush mo 👍',
        photos: pics('school-1', 'school-3', 'school-silly', 'school-5', 'school-2', 'school-sleepy'),
        file: '2026-02-02-10th-monthsary',
      },
      {
        id: 'm11', size: 'small', icon: '11',
        date: '2026-03-02',
        title: '11th monthsary',
        subtitle: 'totoong flowers na',
        photos: pics('school-7', 'school-6', 'school-8', 'school-4', 'school-12', 'school-14', 'school-9', 'school-10', 'school-11', 'school-13'),
        file: '2026-03-02-11th-monthsary',
      },
      {
        id: 'anniversary', size: 'big', icon: '★',
        date: '2026-04-02',
        title: 'our first anniversary',
        subtitle: 'the website i promised you',
        photos: pics('prom-selfie-1', 'photobooth-2', 'school-7', { src: 'minecraft', caption: 'minecraft dates ⛏️' }),
        file: '2026-04-02-our-first-anniversary',
      },
      {
        id: 'm13', size: 'small', icon: '13',
        date: '2026-05-02',
        title: '13th monthsary',
        subtitle: 'sasabayan kita',
        photos: [],
        file: '2026-05-02-13th-monthsary',
      },
      {
        id: 'after', size: 'small', icon: '📞',
        date: '2026-05-20',
        title: 'late night calls',
        photos: pics({ src: 'call-1', caption: 'study call' }, { src: 'call-study', caption: 'math with you 😂' }),
        file: '2026-05-20-late-night-calls',
      },
      {
        id: 'm14', size: 'small', icon: '14',
        date: '2026-06-02',
        title: '14th monthsary',
        subtitle: 'share your pain to me',
        photos: [],
        file: '2026-06-02-14th-monthsary',
      },
      {
        id: 'm15', size: 'small', icon: '15',
        date: '2026-07-02',
        title: '15th monthsary',
        subtitle: 'the girl who wakes me up',
        photos: [],
        file: '2026-07-02-15th-monthsary',
      },
      {
        id: 'm16', size: 'small', icon: '16',
        date: '2026-08-02',
        title: '16th monthsary',
        subtitle: 'upcat weekend, both of us',
        photos: [],
        file: '2026-08-02-16th-monthsary',
      },
      {
        id: 'm17', size: 'small', icon: '17',
        date: '2026-09-02',
        title: '17th monthsary',
        subtitle: 'comfort means listening',
        photos: [],
        file: '2026-09-02-17th-monthsary',
      },
      {
        id: 'm18', size: 'small', icon: '18',
        date: '2026-10-02',
        title: '18th monthsary',
        subtitle: 'sana tayo po sa huli',
        photos: [],
        file: '2026-10-02-18th-monthsary',
      },
      {
        id: 'm19', size: 'small', icon: '19',
        date: '2026-11-02',
        title: '19th monthsary',
        subtitle: 'telekinesis',
        photos: [],
        file: '2026-11-02-19th-monthsary',
      },
      {
        id: 'birthday', size: 'finale', icon: '🎂',
        date: '2026-11-26',
        title: 'happy birthday, Elesse',
        letter: true, // opens the long letter
      },
    ],

    // The long letter (birthday finale). Blank line = new paragraph.
    // [photo: name] on its own line puts a photo between paragraphs.
    letter: { file: '2026-11-26-birthday-letter' },
  };
})();
