/*
 * ===================================================================
 *  THE MEMORIES PAGE CONTENT. Edit words, dates and photos here.
 *  Photos live in assets/photos/. A blank line in a note = new paragraph.
 *  Stops are shown in date order automatically.
 *
 *  ADD A SPECIAL MOMENT (doesn't have to be a monthsary): copy this into `stops`
 *    {
 *      id: 'beach-day', size: 'small', icon: '🌊',   // size: small | big
 *      date: '2026-12-10',
 *      title: 'our beach day',
 *      photos: pics({ src: 'beach-1', caption: 'you + sunset' }, 'beach-2'),
 *      note: `What happened and how it felt.`,
 *    },
 * ===================================================================
 */
window.App = window.App || {};

(() => {
  const P = name => `assets/photos/${name}.jpg`;
  const pics = (...names) => names.map(n => (typeof n === 'string' ? { src: P(n) } : { ...n, src: P(n.src) }));

  App.memories = {
    officialDate: '2025-04-02', // used for the "together for…" counter

    stops: [
      {
        id: 'first-chat', size: 'big', icon: '💬',
        date: '2024-12-10', // first Instagram chat, 7:30 pm
        title: 'where it all started',
        photos: [],
        note: `
          Mahal,

          Alam ko alam mo na 'to. Ilang beses ko na rin 'tong naikwento sa'yo. Pero ngayong anniversary natin, parang gusto kong balikan ulit. Ang tagal na pala, no? Parang ibang buhay na nung mga araw na 'yun.

          Pero 'yung pakiramdam ko nun, tandang-tanda ko pa. Hindi lang ako kinakabahan. Parang sasabog na 'yung dibdib ko. Alas siyete pa lang, nakatitig na ako sa chat natin. Type, bura, type ulit. Isang "hello" lang 'yun, pero pakiramdam ko 'yun na 'yung pinakamabigat na salitang naisulat ko sa buong buhay ko.

          Ang totoo, hindi ko na kayang hindi sabihin. Araw-araw kitang nakikita sa classroom, tapos biglang parang iniiwasan mo na ako. Doon ako natakot. Hindi sa pwede mo akong i-reject. Mas natakot ako na baka lumipas 'yung pagkakataon at habambuhay kong iisipin kung ano sana kung nagsalita lang ako. Kaya kahit nanginginig 'yung kamay ko, pinindot ko.

          Tapos sabi mo, "first of all i like you rin." Hindi ko alam kung paano ko ipapaliwanag 'yung naramdaman ko. Parang biglang tumahimik 'yung buong mundo, tapos ikaw lang 'yung naririnig ko. Hindi ko alam na nilalagnat ka pala nun. Hindi ko rin alam na matagal mo na pala akong gusto.

          Ikaw ang una kong pinagconfessan. Ikaw ang una kong totoong kachat. At hanggang ngayon, ikaw pa rin ang pinakamagandang desisyon na ginawa ko. Salamat sa Diyos at naglakas-loob ako na mag-"hello."

          Mahal na mahal kita.
        `,
      },
      {
        id: 'photobooth', size: 'small', icon: '📸',
        date: '2025-01-10',
        title: 'photobooth days',
        photos: pics({ src: 'photobooth-1', caption: 'our first strip' }, { src: 'photobooth-2', caption: 'with doodles 💛' }, { src: 'photobooth-3', caption: 'peace sign gang' }),
        note: `
          Four little frames, and every single one of them makes me smile. You being silly next to me is one of my favorite views in the world.
        `,
      },
      {
        id: 'prom', size: 'big', icon: '💃',
        date: '2025-02-21',
        title: 'prom night',
        photos: pics(
          { src: 'prom-1', caption: 'you in green 💚' }, { src: 'prom-selfie-1', caption: 'us' }, { src: 'prom-dance-1', caption: 'our dance' },
          { src: 'prom-dance-2' }, { src: 'prom-3' }, { src: 'prom-selfie-2' }, { src: 'prom-4' }, { src: 'prom-2' }, { src: 'prom-dance-3' },
        ),
        note: `
          You in that green dress. I don't think I'll ever forget how you looked that night.

          Dancing with you felt like the whole room went quiet. I kept thinking: how did I get this lucky?
        `,
      },
      {
        id: 'official', size: 'big', icon: '💚',
        date: '2025-04-02',
        title: 'the day you said yes',
        photos: pics({ src: 'close-1' }, { src: 'close-2' }),
        note: `
          April 2. The day "you and me" officially became "us."

          Thank you for choosing me. I promise to keep choosing you, every single day.
        `,
      },

      // ---------- monthsaries (2nd of every month) ----------
      { id: 'm1',  size: 'small', icon: '1',  date: '2025-05-02', title: '1st monthsary', photos: pics('school-candid-1', 'school-candid-2'), note: `One month of you. It already felt like I'd known you forever.` },
      {
        id: 'm2', size: 'small', icon: '2', date: '2025-06-02', title: '2nd monthsary · game nights',
        photos: pics({ src: 'plato-1', caption: 'our little island' }, { src: 'plato-4' }, { src: 'plato-2' }, { src: 'plato-3' }, { src: 'plato-5' }, { src: 'among-us', caption: 'among us 🔪' }, { src: 'roblox', caption: 'roblox garden' }),
        note: `
          Two months, and a whole lot of games. Plato islands, Among Us rounds and our Roblox garden.

          Even through a screen, every game with you felt like a date.
        `,
      },
      { id: 'm3',  size: 'small', icon: '3',  date: '2025-07-02', title: '3rd monthsary',  photos: [], note: `Three months of laughing at the same dumb things. My favorite kind of normal.` },
      { id: 'm4',  size: 'small', icon: '4',  date: '2025-08-02', title: '4th monthsary',  photos: [], note: `Four months, and you still give me butterflies every time you message me.` },
      {
        id: 'm5', size: 'small', icon: '5', date: '2025-09-02', title: '5th monthsary',
        photos: pics({ src: 'little-us', caption: 'if we met as kids 🥹' }, { src: 'guitar', caption: 'playing for you' }),
        note: `Five months. I'd sing you every song if it made you smile like that.`,
      },
      { id: 'm6',  size: 'small', icon: '6',  date: '2025-10-02', title: '6th monthsary',  photos: [], note: `Half a year of us! Six months and I'm still so proud to call you mine.` },
      { id: 'm7',  size: 'small', icon: '7',  date: '2025-11-02', title: '7th monthsary',  photos: [], note: `Seven months. You make every ordinary day feel special.` },
      { id: 'm8',  size: 'small', icon: '8',  date: '2025-12-02', title: '8th monthsary',  photos: [], note: `Eight months, and the best Christmas season, because it had you in it.` },
      { id: 'm9',  size: 'small', icon: '9',  date: '2026-01-02', title: '9th monthsary',  photos: [], note: `Nine months. A new year, and the same favorite person.` },
      {
        id: 'm10', size: 'small', icon: '10', date: '2026-02-02', title: '10th monthsary · school days',
        photos: pics('school-1', 'school-3', 'school-silly', 'school-5', 'school-2', 'school-sleepy'),
        note: `Ten months of sitting next to you, stealing selfies and making silly faces. Classes are so much better with you.`,
      },
      {
        id: 'm11', size: 'small', icon: '11', date: '2026-03-02', title: '11th monthsary',
        photos: pics('school-7', 'school-6', 'school-8', 'school-4', 'school-12', 'school-14', 'school-9', 'school-10', 'school-11', 'school-13'),
        note: `Eleven months. Almost a year of you, and I still can't get enough of your face.`,
      },

      {
        id: 'anniversary', size: 'big', icon: '★',
        date: '2026-04-02',
        title: 'our first anniversary',
        photos: pics({ src: 'prom-selfie-1' }, { src: 'photobooth-2' }, { src: 'school-7' }, { src: 'minecraft', caption: 'minecraft dates ⛏️' }),
        note: `
          ONE YEAR. 365 days of you.

          A year of chats, games, calls, school days, silly faces and quiet moments. Every one of them is a memory I'll keep forever.

          Happy first anniversary, my love. Here's to many, many more. 💚
        `,
      },
      {
        id: 'after', size: 'small', icon: '📞',
        date: '2026-05-20',
        title: 'late night calls',
        photos: pics({ src: 'call-1', caption: 'study call' }, { src: 'call-study', caption: 'math with you 😂' }),
        note: `Even on the busiest days, a call with you fixes everything. Even when we're just doing math.`,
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
    letter: {
      greeting: 'My Elesse,',
      body: `
        Happy birthday, my love. 🎂

        I made this little corner of the internet just for you, because I wanted one place where all of our memories could live together. From that very first chat, to photobooth strips, to you in that green dress at prom, to the day you said yes, every step of this path is a piece of us.

        [photo: prom-selfie-1]

        I still think about how lucky I am. Out of everyone, you chose me. You laugh at my jokes (even the bad ones), you play games with me until late at night, you stay on call with me while we study, and you make the most ordinary days feel like something worth remembering.

        Thank you for every chat, every call, every silly selfie and every time you were patient with me. Thank you for being my best friend and my favorite person at the same time.

        [photo: photobooth-2]

        On your birthday, I want you to know this: you are loved, so much more than I can fit on one page. I hope this year gives you everything you've been wishing for, and I hope I get to be there for all of it.

        I'll keep choosing you. Today, tomorrow and every day after.
      `,
      signoff: 'forever yours,',
      signature: 'your frog 🐸',
    },
  };
})();
