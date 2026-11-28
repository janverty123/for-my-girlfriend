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

    // Photo placements are still guesses (file dates are unreliable) — move them when you know where each belongs.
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
        subtitle: '\'yung picture natin',
        photos: pics({ src: 'photobooth-1', caption: 'our first strip' }, { src: 'photobooth-2', caption: 'with doodles 💛' }, { src: 'photobooth-3', caption: 'peace sign gang' }),
        note: `
          Mahal,

          Naaalala mo pa ba 'yung date natin, bago pa naging tayo? 'Yung biglaang karaoke, 'yung Watsons na hindi na natuloy, at 'yung picture natin na hati pa tayo sa bayad kasi kulang 'yung barya ko. Sulit naman 'yung dalawang daan, no? Ang ganda mo kasi dun.

          Pero alam mo kung ano talaga 'yung tumatak sa'kin? Pauwi na tayo, at gusto ko lang mag-slow walk. Kahit ilang minuto pa, basta mas matagal kitang kasama.

          Tapos nalaman ko, hindi mo mailabas sa bag 'yung picture kasi baka makita nila, kaya ginawa mo na lang pang-bookmark. Hindi mo alam kung gaano ako kinilig dun. Parang ako 'yung nakaipit sa libro mo, binubuklat mo araw-araw.

          Hindi pa tayo nun, pero sinabi ko na sa'yo: "my favorite future gf, my favorite future wife, my favorite everything." Seryoso ako nun. Mas seryoso ako ngayon.

          Mahal na mahal kita.
        `,
      },
      {
        id: 'prom', size: 'big', icon: '💃',
        date: '2025-02-21',
        title: 'prom night',
        subtitle: '\'yung gabing naisayaw kita',
        photos: pics({ src: 'prom-1', caption: 'you in green 💚' }, { src: 'prom-selfie-1', caption: 'us' }, { src: 'prom-dance-1', caption: 'our dance' }, 'prom-dance-2', 'prom-3', 'prom-selfie-2', 'prom-4', 'prom-2', 'prom-dance-3'),
        note: `
          Mahal,

          Naaalala mo pa ba 'yung prom? Ilang araw bago nun, sinabi ko na sa'yo, "Gusto na kita maisayaw baby ko." Tapos dumating 'yung gabing 'yun, at nakita kita sa gown mo. Totoo 'yung sinabi ko pag-uwi: bagay na bagay sa'yo. Kaya nga tingin ako nang tingin sa'yo buong gabi. 'Yung sinasabi mong "pogi na masungit" ako dun sa labas ng court? Hindi 'yun sungit, mahal. Hindi ko lang alam kung saan ko ilalagay 'yung kaba ko.

          Napicturan pa tayo habang sumasayaw. Hindi ko na maalala kung tama ba 'yung steps ko. Ang naaalala ko lang, ang lapit mo, at parang tumigil 'yung buong court.

          Tapos hiningi ko 'yung sagot mo. Sabi mo hindi mo pa masabi, baka next year pa. Inintindi ko, kahit gustong-gusto ko na. Pauwi, nakasandal ako sa'yo sa sasakyan hanggang sumakit 'yung leeg ko, at worth it. Ikaw naman, naka-paa na kasi ang sakit na ng paa mo.

          Sabi ko pa nun, "Sana mag-fast forward nalang ang mundo." Sagot mo, "Iabot ko remote, ikaw na mag-fast forward."

          Hindi ko na pala kinailangan ng remote. Pero kahit pinaghintay mo pa ako nang mas matagal, hihintayin pa rin kita. Sabi ko nga nun, "I'll wait for you." Ganun pa rin hanggang ngayon.

          Mahal na mahal kita.
        `,
      },
      {
        id: 'official', size: 'big', icon: '💚',
        date: '2025-04-02',
        title: 'the day you said yes',
        subtitle: 'oo nangaa!!!!!',
        photos: pics('close-1', 'close-2'),
        note: `
          Mahal,

          Ang tagal na pala, no? Pero kapag naiisip ko 'yung gabing 'yun, bumibilis pa rin 'yung tibok ng puso ko.

          Alas-dos na ng madaling araw. Galing tayo sa mahabang usap, 'yung mabigat, na umiyak ka pa nga. Tinanong kita kung okay ka na. Sinabi ko sa'yo na kung hindi kita nakilala, sobrang boring sana ng grade 10 ko. Na dati hindi ako naniniwala kay mama na highschool ang pinakamasaya, pero nung nakilala kita, naintindihan ko na.

          Tapos sinabi ko 'yung pangako ko: "We will stay forever hanggang sa makasal tayo hanggang sa mamatay po tayo haa." Sumagot ka ng "Opo." Halos hindi na ako makahinga nun.

          Kaya naglakas-loob ulit ako. Tinanong kita kung bakit hindi pa pwedeng maging tayo, at sinabi kong willing akong maghintay. Tapos bigla mong sinabi, "Gusto mo ba ngayon na?" Naghahanap ka lang daw ng perfect time. Hindi pa ako nakakabawi, dumating na 'yung "Oo nangaa!!!!!"

          "Lah." 'Yun lang ang nasabi ko. Tapos, para sigurado: "Tayo na po?"

          "Edi sige."

          Mahal, hindi ko kayang ilarawan 'yung naramdaman ko. Parang lahat ng kaba ko simula nung unang "hello," sabay-sabay na naging saya. Gusto kong sumigaw, pero madaling araw, kaya nag-type na lang ako nang nag-type ng "I love you." Sabi ko, "I can fully say na akin ka na po." Sabi ko pa, ang sarap ng tulog ko. Pero ang totoo, ayaw ko pang matapos 'yung gabi. Nag-extend pa nga tayo ng apat na minuto.

          Nagplano pa tayong pumasok nang maaga para makapaglakad-lakad muna, kasi pag nasa loob na tayo, hindi na kita mayayakap.

          'Yung pangako ko nung gabing 'yun, hawak ko pa rin. Hanggang sa makasal tayo. Hanggang dulo.

          Mahal na mahal kita.
        `,
      },
      {
        id: 'm1', size: 'small', icon: '1',
        date: '2025-05-02',
        title: '1st monthsary',
        subtitle: 'our first month',
        photos: pics('school-candid-1', 'school-candid-2'),
        note: `
          Mahal,

          Naaalala mo pa ba 'yung una nating monthsary? Ang tagal na pala nun, no? Isang buwan pa lang tayo, pero pakiramdam ko noon parang ang tagal na kitang mahal.

          Bakasyon pa nun. Kakagaling lang natin sa swimming, pero nabitin ako. Andun ka nga, pero halos hindi tayo nagkausap nang maayos. Kaya pag-uwi, dalawang araw pa lang kitang hindi nakikita, miss na miss na agad kita. Sabi ko pa sa'yo, parang bawat minuto isang oras.

          Tapos pagpatak ng hatinggabi, ikaw pa 'yung unang bumati: "wao twelb n pala, Happi monthsarry mahaal." Wala akong regalo nun. Ang naibigay ko lang, 'yung picture ko kasama 'yung paborito mong bulaklak. Akala ko corny, pero sabi mo, "sa favorite flower q p tlg." Ang saya-saya ko nun, sobra. Kinabukasan, sabay pa tayong nanonood ng PBB habang nagchachat, ikaw 'yung taga-update ko. Sabi ko nga, pwede ka nang maging host.

          Simple lang lahat nun. Walang date, walang gift, puro chat hanggang madaling-araw. Pero tandang-tanda ko 'yung pakiramdam: parang ako na 'yung pinakaswerteng tao sa buong mundo. Isang buwan pa lang, pero sinabi ko na sa'yo, "Many more years to come," at "I hope we'll love each other forever." Seryoso ako nun. Mas seryoso ako ngayon.

          Mahal na mahal kita.
        `,
      },
      {
        id: 'm2', size: 'small', icon: '2',
        date: '2025-06-02',
        title: '2nd monthsary',
        subtitle: 'hanggang umaga',
        photos: pics({ src: 'plato-1', caption: 'our little island' }, 'plato-4', 'plato-2', 'plato-3', 'plato-5', { src: 'among-us', caption: 'among us 🔪' }, { src: 'roblox', caption: 'roblox garden' }),
        note: `
          Baby ko,

          Pangalawang buwan natin. Ikaw pa nga 'yung nakaalala nun. Gabi pa lang, sinabi mo na, "its our monthsarry n pla bukas." Ako naman, ang unang naisagot ko, "sorry me wala gift sayo." Hanggang ngayon natatawa ako sa sarili ko.

          Pero 'yung gabing 'yun, isa sa mga paborito ko. Pagpatak ng hatinggabi, nagbatian tayo, tapos hindi na tayo tumigil mag-usap hanggang umaga. Kinuwento mo pa sa'kin 'yung buong Final Destination kahit ayaw ko 'yun panoorin. Tapos napunta tayo sa future: sabi ko gagawa ako ng gaming room para sa'min ng magiging anak natin, pero ikaw lang ang may access, at papagalitan mo kami kasi puro kami laro. Inasar mo pa ako na baka may babae na ako sa trabaho. Sabi ko, ikaw lang ang babae sa buhay ko. Totoo pa rin 'yun.

          Tapos 'yung mga tanong ko na parang laro. Yakap ko araw-araw o isang milyon? Kunwari pinili mo 'yung pera, pero ipapakulong mo raw 'yung gumawa ng rule na bawal mo akong yakapin. At nung tinanong ko kung iiwan mo ako kapag binayaran ka, sagot mo, "bago pa nila aq traydorin naka alis n tayong dalawa." Sabi mo pa, "kaya q i risk life q para sa'yo." Antok na antok na ako nun, pero kilig na kilig pa rin.

          Kinakabahan ka na rin nun sa pasukan, ang dami mong iniisip. Sabi ko, ipasa-Diyos mo lahat, andito lang ako. Hanggang ngayon, andito pa rin ako. At gaya ng sinabi ko nung gabing 'yun: papakasalan pa kita, kaya alagaan mo sarili mo, ha?

          I love you sososososo much.
        `,
      },
      {
        id: 'm3', size: 'small', icon: '3',
        date: '2025-07-02',
        title: '3rd monthsary',
        subtitle: 'mahal na sangre',
        photos: [],
        note: `
          Mahal,

          'Yung pangatlong buwan natin, aaminin ko, hindi 'yun ang pinakamagandang simula. Ilang araw bago nun, may nagawa akong mali, at nasaktan kita. Humingi ka ng konting space, at kahit ang hirap para sa'kin, binigay ko. Kaya nung bumati ako ng "Happy monthsarry pooo," inadvance ko na, baka kasi makatulog ako, at sinabi ko lang 'yung totoo: "Thank youuu for being my happiness." Bumati ka pa rin pabalik. At kinabukasan, kahit nagtatampo ka pa, sabi mo hindi mo kayang hindi ako makausap. Hindi ko makakalimutan 'yun.

          Kakasimula lang din ng klase nun. Sabaw ka raw lagi, pagod, ang daming iniisip. Pero sa gitna nun, nakapasok ka sa collab, sa lathalain pa rin. Nakita ko pa 'yung pangalan mo na naka-post, at ang yabang-yabang ko sa isip ko: girlfriend ko 'yan. Sabi ko ipagpe-pray kita na manalo ka. Ginawa ko talaga.

          Tapos bigla kang naging "sangre." Sabi mo hindi ka na raw magjo-joke, magiging nonchalant ka na. Ako naman, "Sayoooo lang po akooo mahal na sangreee." Corny? Oo. Pero sa'yo lang talaga ako, kahit anong tawag mo sa sarili mo.

          Sinabi ko rin sa'yo nun na ikaw ang pahinga ko, na pag kausap kita, parang nare-rest ako. Hanggang ngayon, ganun pa rin. At pinaalala ko sa'yo na magja-Japan pa tayo, kaya bawal sumuko.

          Salamat kasi kahit hindi ako perpekto nun, hindi mo ako binitawan. Doon ko natutunan na ang pagmamahal, hindi lang puro kilig. Pakikinig din pala.

          Mahal na mahal kita, mahal na sangre ko.
        `,
      },
      {
        id: 'm4', size: 'small', icon: '4',
        date: '2025-08-02',
        title: '4th monthsary',
        subtitle: 'happy monthsarry x4',
        photos: [],
        note: `
          Langga,

          Pang-apat na buwan natin, at ako naman 'yung hindi mapakali. Binati kita sa IG, tapos sa Messenger, tapos sa IG ulit, tapos sa Messenger ulit. Paulit-ulit kong sinabi 'yung "Happy monthsarry baby," kasi gusto kong siguradong makita mo. Madaling-araw na nung nakapag-reply ka: "Happy monthsarry bebi, i love youw." Sulit lahat ng paghihintay.

          Ang busy mo nun, sobra. Halos hindi ka na natutulog: reporting, sayaw, sanaysay, ang dami. Kaya nung araw na 'yun, ang naitreat ko lang sa'yo, 'yung kinain natin. Pinapili pa kita kasi gusto ko 'yung gusto mo talaga ang makain mo, pero ang indecisive mo, hehe. Okay lang. Sabi ko, masanay ka na, kasi gusto lang talaga kitang i-treat. Nangako pa ako na pagkatapos ng periodical, aayain kita ng totoong date.

          Tapos ilang araw lang, nagpagupit ka. Nag-sorry ka pa kasi hindi mo natupad 'yung pangakong pahahabain mo 'yung buhok mo. Langga, wala akong pakialam kung mahaba o maikli. Ang ganda-ganda mo pa rin. Sinabi ko 'yun nun, at sasabihin ko ulit ngayon.

          Doon ko rin unti-unting natutunan na minsan, hindi mo kailangan ng solusyon. Kailangan mo lang ng makikinig. Hindi ko pa 'yun perpekto nun, pero sinusubukan ko.

          Ilang araw bago nun, sinabi ko sa'yo na ikaw ang baby ko, bestfriend, hon, asawa, lablab, everything ko. Hanggang ngayon, wala akong binawi diyan kahit isa.

          Mahal na mahal kita, langga ko.
        `,
      },
      {
        id: 'm5', size: 'small', icon: '5',
        date: '2025-09-02',
        title: '5th monthsary',
        subtitle: 'the one we both forgot',
        photos: pics({ src: 'little-us', caption: 'if we met as kids 🥹' }, { src: 'guitar', caption: 'playing for you' }),
        note: `
          Mahal,

          Aminin na natin: 'yung panglimang monthsary natin, pareho nating nakalimutan. Ilang araw pa ang lumipas bago mo naalala: "belated haopy monthsarry," tapos nag-sorry ka pa kasi nalimutan mo. Ang sagot ko, "ako rin nga po eh." HAHAHAHA. Pero alam mo, hindi 'yun dahil hindi ka importante. Ang dami lang talaga nating ginagawa nun.

          Naaalala mo 'yung physics project niyo? Ikaw pa 'yung leader, tapos parang kaunti lang ang tumutulong sa'yo. Naghanap ako ng popsicle sticks para sa'yo, nag-drawing pa ako ng suggestion kong adjustable pillar kahit hindi ko maintindihan 'yung gusto mong sabihin. Nag-sorry ka kasi baka nahihirapan na ako. Sabi ko, "everything that i do for you is gusto ko." Totoo 'yun. Tinulungan pa kita sa measurements, tapos perfect kayo sa draft. Proud na proud ako.

          Bago nun, nanood pa tayo ng movie nang sabay kahit nagla-lag 'yung tablet mo. Sinabi mo rin na malapit mo nang mabuo 'yung Rubik's, at gusto mo sana akong sorpresahin na marunong ka na. Kinilig ako nang sobra dun, hindi mo lang alam.

          Tapos tinawag mo pa akong "honeybunchsugarplum." Ako naman, "asawagfbabylablab." Ang korni natin, pero ang saya.

          Nung gabing nagbatian tayo, sinabi ko sa'yo na kung susubukan kong sukatin kung gaano kita kamahal, baka mabaliw na ako, kasi hindi na kayang i-contain ng salita. Hanggang ngayon, hindi ko pa rin kayang sukatin. Mas lalo lang lumaki.

          Love na love kita, lablab ko.
        `,
      },
      {
        id: 'm6', size: 'small', icon: '6',
        date: '2025-10-02',
        title: '6th monthsary',
        subtitle: 'palit nalang tayo eyes',
        photos: [],
        note: `
          Baby ko,

          'Yung pang-anim na buwan natin, hindi man natin masyadong nacelebrate, ni hindi nga yata tayo nakapagbatian, pero isa 'yun sa pinakaimportante para sa'kin. Kasi alam nating dalawa kung gaano kahirap 'yung mga linggo bago nun. Muntik na tayong bumitaw. Pero hindi natin kinayang bitawan ang isa't isa.

          Naaalala ko pa 'yung gabing sinabi ko sa'yo, "baby kita forever, tandaan mo po yan." At nung sinabi mong hindi ka maganda, sabi ko, "palit nalang tayo eyes," para makita mo kung gaano ka kaganda sa paningin ko. Hindi ako nagbibiro nun. Hanggang ngayon, gusto ko pa ring makipagpalit.

          Kaya nung araw ng monthsary natin, simple lang ulit. Training ka buong hapon, pagod, hindi ka pa nakakapag-lunch. Ako naman, walang dalang tubig, at sabi mo, "inom ka nlng po sa tubigan ko maya." Maliit na bagay, pero ang laki ng ngiti ko nun.

          Bago nun, sabi mo, "thank you po ksi u still here." Baby, wala akong ibang lugar na gustong puntahan. At kinabukasan, kinuwento mo na nag-first place ka nang hindi mo inaasahan, at kasali ka pa sa collab, na pangarap mo dati pa. Sabi ko, hindi mo kailangan ng approval ng kahit sino; talented ka talaga. Proud na proud ako sa'yo. Sobra.

          At bago matulog, sabay pa rin tayong nagdasal. Siguro 'yun ang pinakamagandang regalo nung buwan na 'yun: na kahit galing tayo sa bagyo, magkasama pa rin tayong nagdadasal.

          Ikaw pa rin, baby ko. Ikaw lang.
        `,
      },
      {
        id: 'm7', size: 'small', icon: '7',
        date: '2025-11-02',
        title: '7th monthsary',
        subtitle: 'magkakapit balikat',
        photos: [],
        note: `
          Mahal,

          Naaalala mo pa ba nung pitong buwan na tayo? Patapos na 'yung sembreak nun. Nagpagupit ako ng two block, ang haba pa ng pila, tapos pag-upo ko pa lang alam ko na: "pangit pala gupit ko." HAHAHAHA. Ikaw naman, pinasok mo pa sa Gemini 'yung picture ko para lang makita kung anong gupit ang bagay sa akin. Hanggang ngayon natatawa pa rin ako dun.

          Tapos nung gabi, pasimple akong nagtanong, "may naaalala ka po ba?" Ilang saglit lang, dumating na: "Happy monthsarry🤷🏻🤓☝🏻" sabay amin mo na "almost forgot😓." Okay lang 'yun, mahal. Para akong batang binigyan ng candy nung naalala mo. Sinabi ko pa nga sa'yo nun na iniisip ko na kung anong gagawin natin sa anniversary natin. Pitong buwan pa lang tayo, pero excited na ako sa isang taon.

          Pero ang pinaka-naaalala ko, 'yung pinagpuyatan mo 'yung physics report mo. Stress na stress ka, wala ka pang magamit na computer. Kaya kahit may sarili akong icacram, ang gusto ko lang nun ay matulungan ka. Lagpas hatinggabi na, pinapaliwanag ko pa rin sa'yo kung bakit may cos sa W = Fdcosθ. Hindi ko alam kung naintindihan mo lahat, pero mahal, sa totoo lang, ang saya-saya ko nun. Kahit physics, basta ikaw ang kausap ko.

          At 'yung 🤷🏻 mo na sabi mo "kibit balikat" daw, akala ko "magkakapit balikat." Sige na, mali ako. Pero para sa akin, 'yun pa rin 'yun. Magkakapit balikat tayo, kahit pagod, kahit puyat.

          Mahal na mahal kita, langga ko.
        `,
      },
      {
        id: 'birthday-2025', size: 'small', icon: '🎁',
        date: '2025-11-26',
        title: 'your birthday last year',
        subtitle: '\'yung biscuit',
        photos: [],
        note: `
          Mahal,

          Naaalala mo pa ba 'yung birthday mo nung isang taon? Ayaw mo ng handaan, ayaw mo ng kinakantahan. Sabi mo, gusto mo lang ng simpleng araw: magpasalamat kay Lord, tapos okay ka na. Sabi ko naman, kahit normal na araw lang, basta kasama kita.

          Absent pa ako nun. Pero hindi pwedeng hindi kita makita sa birthday mo, kaya bumyahe pa rin ako para habulin kayo. Puno na 'yung chat ko ng mga 🦛 mo at "asan kna." Ang bagal ng biyahe, pero ang bilis ng tibok ng puso ko habang papalapit sa'yo.

          Naibigay ko 'yung regalo ko. Pero 'yung biscuit na pinakahinihintay mo? Nakalimutan ko. Tapos kinabukasan, nakalimutan ko ulit. Hanggang ngayon nahihiya pa rin ako dun, pero natatawa rin.

          Nung gabi, pagod ka na at ang dami mo pang gagawin. Kaya tinulungan kita, hanggang sa physics. Sinabi ko pa sa'yo nun, pag nasa iisang bahay na tayo, ako ang magiging katulong mo, "pagsisilbihan po kita." Hindi biro 'yun, mahal.

          Simple lang 'yung birthday mo nun, gaya ng gusto mo. Pero para sa'kin, isa 'yun sa pinakamasayang araw ko, kasi kasama kita.

          Mahal na mahal kita.
        `,
      },
      {
        id: 'm8', size: 'small', icon: '8',
        date: '2025-12-02',
        title: '8th monthsary',
        subtitle: 'belated pero kakampi',
        photos: [],
        note: `
          Mahal,

          Aaminin ko na: muntik na nating malagpasan 'yung ikawalong buwan natin. Pareho tayong nakatulog, kaya madaling-araw na kinabukasan, habang nagmamadali tayong pumasok, saka lang dumating 'yung "Belated Happy monthsarry" mo. Sagot ko naman, "belaatedd happyy monthsarry pooooo." Belated nga, pero napangiti ako buong biyahe.

          Ang hirap ng mga araw na 'yun para sa'yo. Ang daming groupings, ang daming kagrupo na puro seen lang, at ikaw na naman 'yung nag-aalala para sa lahat. Gusto ko lang mabawasan 'yung bigat mo, kaya tinulungan kita gumawa ng message sa GC nyo: "mag seen po tayo and mag response." Maliit na bagay, pero gusto kong ako 'yung unang kakampi mo sa lahat ng laban mo.

          Ikaw naman, sabi mo pa, "me lng naman main kaaway and kakampi m." Tama ka. Ikaw 'yung kaaway ko sa asaran, ikaw rin 'yung kakampi ko sa lahat.

          Nung mga araw ding 'yun, naglaro tayo ng tanungan. Sinabi mo na napapansin mo raw na lumalambot 'yung tingin ko kapag ikaw na 'yung tinitingnan ko. Mahal, hindi mo lang alam. Hindi lang tingin ko 'yung lumalambot, buong ako. At nung pinasalamatan mo ako kasi inilapit kita sa Diyos, gusto ko ring magpasalamat sa Kanya, kasi ikaw 'yung sagot sa dasal na hindi ko nga alam na dinadasal ko pala.

          Belated man, ikaw pa rin ang pinakamagandang regalo.

          Mahal na mahal kita, uyab ko.
        `,
      },
      {
        id: 'm9', size: 'small', icon: '9',
        date: '2026-01-02',
        title: '9th monthsary',
        subtitle: 'can we extend, 4:50 lang',
        photos: [],
        note: `
          Langga,

          Siyam na buwan. Bakasyon pa nun, magkalayo tayo, at puro chat at tawag lang ang meron tayo. Naaalala mo 'yung tawag natin nang madaling-araw? Masama ang pakiramdam mo, inaantok na tayong pareho, pero ako 'tong paulit-ulit na "can we extend? 4:50 lang po." Apatnapu't walong minuto 'yun, pero kung ako lang ang masusunod, hindi ko na sana binaba.

          Ilang beses ko rin sinabi nun na "crush na crush kita baby." Siyam na buwan na tayo pero crush pa rin kita. Hanggang ngayon, actually.

          Ang dami nating pinangarap nung mga araw na 'yun. Nakakita ka ng mga cute na clay sa reels, sabi ko mag-iipon tayo nyan balang-araw at ilalagay natin sa ref. Sabi ko rin, sana dumating na 'yung araw na magkasama na tayo sa iisang bahay, para malambing na kita nang hindi na lang sa chat. Ang babaw pakinggan, pero mahal, 'yan talaga 'yung mga iniisip ko bago matulog.

          Tapos nung naglaro tayo ng tanungan, sinagot mo ako ng ganito: "u made me happy, angry, sad, excited, and more and still i chose u pa rin po. Wla akong ibang pipiliin kundi ikaw lang." Ilang beses kong binasa 'yun. Parang may humawak sa puso ko at nagsabing, "ayan, sigurado ka na."

          Late na nga 'yung "Happy monthsarry" natin nun, kinabukasan na. Pero ang sabi ko pa, "unti nalang mag isang taon na us." Tatlong buwan na lang nun. Bilang na bilang ko.

          Mahal na mahal kita. Ikaw lang, palagi.
        `,
      },
      {
        id: 'm10', size: 'small', icon: '10',
        date: '2026-02-02',
        title: '10th monthsary',
        subtitle: 'and more more years',
        photos: pics('school-1', 'school-3', 'school-silly', 'school-5', 'school-2', 'school-sleepy'),
        note: `
          Mahal,

          Sampung buwan. Ang naaalala ko sa umagang 'yun, hinintay kita para sabay tayo. Pagdating mo, "thamku po sa pag intay," sabay "Happy monthsarry po." Inamin ko na nun at aaminin ko ulit: muntik ko nang makalimutan. Pero ikaw, hindi kita makakalimutang hintayin. Kahit kailan.

          Malapit na nun 'yung elims nyo sa battle of the bands at kinakabahan ka. Sabi ko sa'yo maganda naman 'yung tugtog nyo, at totoo 'yun. Hindi ko na nasabi nun, pero proud na proud na ako sa'yo kahit hindi pa kayo tumutugtog.

          Nung gabi, nagbatian ulit tayo, tapos sabi ko "unti nalang, tas 2 years, tas 3 years, tas many more." Sagot mo, "and more more years." Mahal, 'yung sagot mong 'yun, parang pangako na itinago ko sa bulsa ko. Sabi ko pa, sana sa anniversary natin may gala tayo kahit simple lang, tapos hindi ko na napigilan: "you gonna be my wife na hehehehe."

          Pinag-usapan pa natin 'yung araw na ipapakilala mo ako sa inyo. Sabi ko kakabahan ako pero hindi ako matatakot. Hanggang ngayon, ganun pa rin.

          Tapos bigla kang nagselos sa crush ko raw dati: "dun kana lng sa kung sino man ung crush mo👍." HAHAHAHA. Mahal, uulitin ko lang 'yung sinabi ko nun, at uulit-ulitin ko pa habang buhay: "ikaw lang mahal ko ikaw lang crush ko ikaw lang po ang lahat ko, wala ng iba."

          Mahal na mahal kita, baby ko.
        `,
      },
      {
        id: 'm11', size: 'small', icon: '11',
        date: '2026-03-02',
        title: '11th monthsary',
        subtitle: 'flowers, donuts at alkansya',
        photos: pics('school-7', 'school-6', 'school-8', 'school-4', 'school-12', 'school-14', 'school-9', 'school-10', 'school-11', 'school-13'),
        note: `
          Baby ko,

          Labing-isang buwan. Nung gabi bago 'yun, nag-usap tayo nang seryoso tungkol sa pagkilos sa bahay. Sinabi mo nang diretso na ayaw mo sa lalaking hindi marunong kumilos, at ako naman, umamin tapos nangako: "trust me po hindi kita bibiguin." Hindi ako nagalit sa tanong mo, mahal. Mas minahal pa nga kita, kasi ibig sabihin, iniisip mo na talaga 'yung bahay natin balang-araw.

          Kinaumagahan, ang pangit ng simula ng araw mo. Mabagal 'yung sasakyan, nagpa-gas pa, takot na takot kang ma-late. Sabi mo mauna na ako, pero sabi ko, "hintayin po kita." Tapos binigay ko sa'yo 'yung flowers at donuts. Naaalala mo nung sinabi mong "in the future me want un flowers po tlga"? Hindi ko nakalimutan 'yun. Nung nag-"thamku sa flowers and donuts" ka, para akong nanalo sa lotto.

          Ang nakakatawa, nung gabi ring 'yun, may bago kaming ref at automatic na washing machine. Sabi mo agad, "aralin mo na yang automatic washing machine nyo." Sabi ko, "marunong po ako heh." Practice na 'yun para sa bahay natin.

          Tapos 'yung alkansya natin: "mahal i-mark mo po please, gusto ko po organized." Doon ko na-realize na hindi lang tayo nagmamahalan, nag-iipon na rin tayo ng kinabukasan, piso-piso.

          Kinabukasan, tinuruan kita kung paano magdasal: pasasalamat, paghingi ng tawad, tapos hiling. Ang hindi ko nasabi nun, ikaw ang isa sa laging nasa pasasalamat ko.

          Mahal na mahal kita, ga.
        `,
      },
      {
        id: 'anniversary', size: 'big', icon: '★',
        date: '2026-04-02',
        title: 'our first anniversary',
        subtitle: 'ang lsm na utang ko',
        photos: pics('prom-selfie-1', 'photobooth-2', 'school-7', { src: 'minecraft', caption: 'minecraft dates ⛏️' }),
        note: `
          Mahal,

          Ito 'yung sulat na pinakamatagal kong pinag-isipan. Kasi ito 'yung araw na dapat sana pinakamasaya natin, pero alam nating dalawa na hindi ganun ang nangyari.

          Isang taon. Hatinggabi pa lang, nagbatian na tayo: "happy anniversary po," "happy anniversary." Pero bago pa nun, nasaktan na kita. May pinagdaanan ako nung gabing 'yun, at imbes na lumapit ako sa'yo, sinabi kong "pwede pong mamaya na muna," tapos pinaramdam ko pa sa'yo na hindi mo ako maiintindihan. Hindi totoo 'yun, mahal. Ikaw nga 'yung pinakanakakaintindi sa akin.

          Tapos dumating 'yung mismong araw. Hindi tayo makalabas, masama ang pakiramdam mo, at sinabi mo, "yeah but its our first." Tapos 'yung pinakamasakit basahin: "I was expecting for u to send me long sweet messages because its our anniversary. i'm sad. i really do." Hanggang ngayon, kapag naaalala ko 'yun, parang may kumukurot sa dibdib ko. Isang LSM lang ang hiningi mo, at 'yun pa ang hindi ko naibigay.

          Sabi mo pa, "lsm arent js for monthsarry ga. i js miss ur lsms for me. because it gives me comfort." Tumatak 'yun sa akin. Kaya nung gabing 'yun, sinabi ko sa'yo na may ginagawa akong website, isang bagay na pwede mong balikan kahit kailan, kung saan nandoon lahat ng nararamdaman ko. Sana dito, mahal, mahanap mo 'yung comfort na hinanap mo nung araw na 'yun.

          Ilang araw pagkatapos, ikaw pa ang unang sumulat. Sabi mo, "You're my first in everything ga," at gift daw ako ni Lord kasi "kusa ka pong dumating sa buhay ko. i never asked for it." Mahal, ako dapat ang nagsasabi nun. Ikaw 'yung dumating nang hindi ko hinihingi, at ikaw 'yung hindi ko kayang mawala. Tinapos mo pa sa "Bati na tayo?;)" at doon, parang nakahinga ulit ako.

          Hindi perpekto 'yung una nating anniversary. Pero doon ko natutunan na hindi tayo 'yung klase ng dalawang tao na sumusuko. Nag-aaway tayo, nagpapatawaran, at pinipili pa rin natin ang isa't isa. Sabi ko nun, "hinding hindi din ako susuko sa atin." Totoo pa rin 'yun ngayon, at mas totoo pa bukas.

          Kaya heto, isang mahabang sulat. Late man, pero buong puso. Salamat sa unang taon, at sa lahat ng susunod pa.

          Bati na tayo? :))

          Mahal na mahal na mahal kita, langga.
        `,
      },
      {
        id: 'm13', size: 'small', icon: '13',
        date: '2026-05-02',
        title: '13th monthsary',
        subtitle: 'review buddy',
        photos: [],
        note: `
          Mahal,

          Naaalala mo pa ba ang ika-labintatlong buwan natin? Unang monthsary natin pagkatapos ng isang taon, at ang ginagawa natin… nagre-review. HAHAHA. Dalawang oras kada araw ang usapan natin, at ako 'yung naging teacher mo. Rational, irrational, bakit 1/9 ang 0.111… Ikaw naman, puro "🫩".

          Pero tandang-tanda ko nung sinabi mong "3mos nalang ksi," na parang nauubusan ka na ng oras, at mag-isa ka na lang daw magre-review. Sabi ko, "no babby, sasabayan kita." Hindi mo siguro napansin, pero ang saya-saya ko nun. Kasi kahit pagod, kahit antok, kasama kita, kahit numbers lang ang pinag-uusapan natin.

          Pagpatak ng hatinggabi, nagpadala ako ng mahabang message. Nag-sorry ako sa bawat araw na nakukulitan ka sa'kin, at nagpasalamat kasi pinipili mo pa rin ako araw-araw. Totoo lahat 'yun, hanggang ngayon.

          Kinabukasan, biglaan kang nasa Pampanga, at makikita mo ang IV of Spades at SB19. Ang saya-saya mo sa chat, at masaya na rin ako kahit malayo. Tapos tinanong mo ako, "magiging kasing galing naba kita?" Sabi ko, "opo baka mas better pa." Hindi 'yun bola, mahal. Naniniwala talaga ako sa'yo. Minsan mas naniniwala pa ako sa'yo kaysa sa sarili ko.

          "Enjoy now, review later," sabi mo. Kung alam mo lang: kahit habambuhay pa tayong mag-review, basta ikaw ang kasama ko, ayos lang sa'kin.

          Mahal na mahal kita, estudyante ko.
        `,
      },
      {
        id: 'after', size: 'small', icon: '📞',
        date: '2026-05-20',
        title: 'late night calls',
        photos: pics({ src: 'call-1', caption: 'study call' }, { src: 'call-study', caption: 'math with you 😂' }),
        note: `
          Kahit gaano kabusy 'yung araw, isang call lang sa'yo, ayos na lahat. Kahit math lang pinag-uusapan natin.
        `,
      },
      {
        id: 'm14', size: 'small', icon: '14',
        date: '2026-06-02',
        title: '14th monthsary',
        subtitle: 'the belated one',
        photos: [],
        note: `
          Mahal,

          Aaminin ko na: nakalimutan natin 'to. Pareho tayo. Kinabukasan ko na lang na-type ang "happy belated monthsarry po :((" na may kasamang sad face, kasi nahiya talaga ako. Sagot mo, "1 year and 2 months," tapos sabi mo, "we should alwayz pray for every monthsarry natin." Hanggang ngayon, tumatak sa'kin 'yun.

          Pero kung babalikan ko, hindi naman natin nakalimutan ang isa't isa nung mga araw na 'yun. Isang araw bago, nagpagupit ka. Ako naman, ginagabayan ka sa chat kung saan ang mga salon, "left or right dun sa cinnabon," kahit hindi mo makita 'yung mga pinapadala kong pictures. HAHAHA. Nung masaya ka na sa buhok mo, sabi ko, "im happy that my babyy is happy." Ganun lang ako kadaling pasayahin: makita lang kitang masaya.

          Nung mismong araw, nag-pretest ka at sabi mo, "ndi ko yata maipapasa." Ang sakit marinig nun, mahal. Gusto kong akuin lahat ng kaba mo. Kaya nag-Google Meet tayo at in-explain ko ulit 'yung problem. Nainis ka pa nga sa'kin nang konti, tapos nag-sorry ka agad. Pero wala ka namang kasalanan.

          Gabi na, nagsagot tayo ng mga quiz sa IG, at sinabi ko sa'yo na ikaw ang pinakamaganda para sa'kin, "everytime no matter what happens," at ipagtatanggol kita kahit anong mangyari. Hanggang ngayon, wala akong binawi diyan.

          Belated man ang bati, hindi kailanman belated ang pagmamahal ko.

          Mahal na mahal kita.
        `,
      },
      {
        id: 'm15', size: 'small', icon: '15',
        date: '2026-07-02',
        title: '15th monthsary',
        subtitle: 'happy monthsarey',
        photos: [],
        note: `
          Langga,

          Ang ika-labinlimang buwan natin, hindi 'yun ang pinakamasaya. Alam nating dalawa 'yan. Grade 12 na tayo nun, puro performance task, research, plates. Pagod ka, pagod ako. Tapos ikaw pa ang tumatawag sa'kin tuwing umaga para lang magising ako at makasabay kita papasok. At ako… ilang beses akong hindi nagising. Ilang beses akong nangako tapos nakatulog.

          Nung araw mismo, ikaw pa ang nakaalala. "monthsarry btw," sabi mo. Ang reply ko? "happy monthsarey." May typo pa. HAHAHA. Tapos ikaw, "it's always the monthsarry, lol yay." Natatawa ako ngayon, pero nung araw na 'yun, ang bigat ng dibdib ko.

          Kinagabihan, nagsulat ka ng mahahabang message. Binasa ko lahat. At sa gitna ng lahat ng sakit, may isang linya na hindi ko makakalimutan: "sa kahit anong pagkakataon, pangyayari, o pagtatalo, mahal pa rin kita." Mahal, ilang beses kong binasa 'yun. Parang hindi ko deserve, pero ibinigay mo pa rin.

          Ilang araw lang pagkatapos, may na-realize ako. Magkaiba pala tayo ng paraan ng pagmamahal. Ikaw, sa letters, sa sweet messages, sa mga salitang nagpapagaan ng araw mo. Kaya sinabi ko sa'yo na gusto kong matuto. Ngayon, heto ako, nagsusulat sa'yo.

          Salamat sa bawat tawag tuwing umaga, kahit nakakapagod na. Salamat kasi hindi mo ako binitawan nung pinakamahirap akong mahalin.

          Mahal na mahal kita, at gusto pa rin kitang makasama habambuhay.
        `,
      },
      {
        id: 'm16', size: 'small', icon: '16',
        date: '2026-08-02',
        title: '16th monthsary',
        subtitle: 'upcat weekend',
        photos: [],
        note: `
          Mahal,

          Ang ika-labing-anim na buwan natin, hindi natin naalala. Pareho. Apat na araw pa ang lumipas bago ka biglang nag-chat ng "GAGI BABA HAPPY MONTHSARRY 😭" habang seryoso tayong nag-uusap. Sabi ko, "i also forgot 😞 upcat kasi babaaa." At totoo naman. Kasi ang weekend na 'yun, UPCAT natin.

          Ikaw ang nauna. Gabi bago ang test mo, sabi ko kalimutan mo muna ang UPCAT at magpasalamat ka lang sa Diyos. Paulit-ulit kitang ipinagdasal. Paglabas mo, "Salamat sa Diyos nang marami." Doon pa lang, parang pumasa na rin ako.

          Kinabukasan, ako naman. Madaling-araw pa lang, may message ka na: "Mahal kita, at alam kong alam mo 'yan ga… mahal kita nang buong puso ko." Tapos buong umaga, "U CAN DO IT BABAB!" at "CHOODLUCCKKK MY BABAB!" Mahal, hindi mo alam kung gaano kalakas ang loob ko pagpasok ko nun. Parang may dala akong cheering squad sa bulsa.

          Paglabas ko, ang lakas ng ulan, wala akong payong, at naglakad ako hanggang Oble. Basang-basa. Pero sunod-sunod ang "ME PROUD OF U BABA" mo, at hindi ko na ramdam ang lamig. Pagkauwi ko, ikaw naman ang gusto kong tulungan sa research mo, 'yung bahay kubo. Kasi ganun tayo: halinhinan sa pagbubuhat sa isa't isa.

          Nakalimutan man natin ang monthsary, hindi natin nakalimutang maging magkakampi.

          Mahal na mahal kita, babab ko.
        `,
      },
      {
        id: 'm17', size: 'small', icon: '17',
        date: '2026-09-02',
        title: '17th monthsary',
        subtitle: 'comfort means listening',
        photos: [],
        note: `
          Baby ko,

          Ang ika-labimpitong buwan natin, ikaw ang unang nakaalala, ilang araw pa bago dumating. "wed is our monthsarry 😭," sabi mo, tapos "happy 1 year and 5 months in advance." Sabi mo pa, "parehas tayong makakalimutin HAHAHAHAH… nakahanap ng katapat." Tawang-tawa ako, kasi totoo.

          Gusto kong mag-celebrate tayo nun. Nag-aya pa ako sa Uptown. Pero dumating ang training mo, ang exams, ang contest. Medyo nalungkot ako, at nagkatampuhan pa tayo. Pero sinabi ko rin sa'yo nung gabing 'yun, at gusto kong ulitin dito: "lagi naman kita hihintayin sa kozmik, or kung saan man." Totoo pa rin 'yun, mahal. Kahit saan, kahit gaano katagal.

          Nung mismong araw, pagod na pagod ako. Nakatulog pa ako sa bus pauwi. Pagbukas ko ng phone, "happy monthsarry" mo ang sinagot ko. Pero alam kong mabigat ang loob mo nun. Ang dami mong iniisip: review, collab, applications. At ako, imbes na makinig, puro solusyon ang ibinibigay ko.

          Doon mo ako tinuruan ng isang bagay na dala-dala ko hanggang ngayon: "sometimes comfort means listening." Mahal, parang may bumukas sa utak ko nung nabasa ko 'yun. Hindi mo kailangan ng boyfriend na laging may sagot. Kailangan mo ng taong nandiyan, nakikinig, at hindi ka iiwang mag-isa.

          Hindi ko pa rin perpektong nagagawa. Pero sinusubukan ko, araw-araw, dahil sa'yo.

          Mahal na mahal kita, at makikinig ako, palagi.
        `,
      },
      {
        id: 'm18', size: 'small', icon: '18',
        date: '2026-10-02',
        title: '18th monthsary',
        subtitle: 'since grade 7',
        photos: [],
        note: `
          Mahal,

          Ang ika-labingwalong buwan natin, ikaw na naman ang nakaalala, belated pa. Makalipas ang ilang araw, madaling-araw, tulog na ako, nung nag-chat ka: "Good night ga, belated happy monthsarry. i hope you know how much i love you." Tapos sunod-sunod: isang taon at anim na buwan na raw tayo, "funny we're still here after all what happened," at "sana tayo po sa huli." Paggising ko, binasa ko lahat. Mahal, ang swerte ko.

          Pero bago pa nun, ang dami nang nangyari. Isang araw bago ang monthsary, hinintay kita sa Kozmik, kahit wala ka sa mood. Stressed ka sa pitong plates, at sabi mo baka hindi para sa'yo ang archi. Sabi ko, hindi pangit ang gawa mo. Hindi 'yun pampalubag-loob. Totoo 'yun.

          Kinagabihan, may inamin ako: Grade 7 pa lang, may "liking" na ako sa'yo. Hindi pa crush, pero "you look beautiful to me" na. Nagkalkal ka pa ng lumang pictures at nagtawanan tayo sa mga cringe nating posts noon.

          Nung mismong araw, nag-makeup ka, at hindi ko mapigilang sabihing ang ganda ng mga mata mo. Tapos ilang oras lang, kinagat ka ni Ccino sa kaliwang kamay. Ang bilis ng tibok ng puso ko nun. Gusto kong tumakbo papunta sa'yo. Ang nagawa ko lang, sabihin na parang tusok lang 'yan sa daliri, na magdasal ka, at nandito lang ako.

          Sabi mo, mahaba ang pasensya natin sa isa't isa dahil Diyos ang sentro natin. Tama ka, mahal. Doon ako kumakapit.

          Mahal na mahal kita, mula noon hanggang sa huli.
        `,
      },
      {
        id: 'm19', size: 'small', icon: '19',
        date: '2026-11-02',
        title: '19th monthsary',
        subtitle: 'my lalove',
        photos: [],
        note: `
          Langga,

          Ang ika-labinsiyam na buwan natin, nakalimutan na naman natin. Mahigit isang linggo na ang lumipas nung madaling-araw mong sabihing, "monthsarry po, ga. 🦛" Ang sagot ko lang, "sorry, we forgot." Ang tipid ko, no? Kaya babawi ako rito.

          Galing tayo noon sa mga linggong ang bigat. Pero naaalala mo ba 'yung gabi bago ang monthsary? Nag-us time tayo. Tinanong kita kung anong superpower ang gusto mo. Tapos tinanong mo ako kung saang parte ka ba talaga maganda. Kaya isa-isa kong sinabi: ang kissable mong labi, ang kapal at hugis ng kilay mo, ang hugis ng mga mata mo, ang dami mong dimples, at ang ilong mong maliit at cute. Hindi ko 'yun inimbento sa oras na 'yun, mahal. Matagal ko nang pinagmamasdan.

          Kinabukasan, nalunod ka sa plates. Foundation plan, measurements na ayaw sumakto, halos walang tulog. Nagkainisan pa tayo kasi hindi ko alam kung paano ka tutulungan. Pero sa huli, sinabi kong ako na ang gagawa ng file at ise-send ko sa'yo para ikaw na lang ang magpa-print. Gabi na, nag-chat ka, "paano kung miss na kita ngayon," at sabi ko, "miss na miss na rin kita ga." Nung natakot ka na baka mapagod ako at maghanap ng iba, sinabi ko, "never ko naman maiisip gawin yun." Uulitin ko 'yan habambuhay.

          Kahit ilang monthsary pa ang makalimutan natin, hindi kita makakalimutang piliin.

          Mahal na mahal kita, my lalove.
        `,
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
      greeting: 'Mahal ko,',
      body: `
          Happy birthday, mahal ko. Eighteen ka na. Sabi mo dati, pag eighteen ka na, pwede ka nang makulong. Kaya behave ka na ha. Charot.

          Alam kong ayaw mo ng handaan, ayaw mong kinakantahan, at sapat na sa'yo ang magpasalamat kay Lord. Kaya hindi kita kakantahan. Pero hayaan mo akong magpasalamat din, kasi sa lahat ng binigay sa'kin ng Diyos, ikaw ang pinakamahalaga.

          [photo: prom-selfie-1]

          Minsan naiisip ko pa rin 'yung simula. 'Yung pag-ignore ko sa'yo nung tinanong mo 'yung Rubik's cube ko nung MAPEH, na pinagsisihan ko agad. 'Yung mga araw na nakikita kitang tumitingin, tapos bigla kang nawala, at natakot akong baka huli na. 'Yung alas-siyete pa lang, pinag-iisipan ko na kung isesend ko ba 'yung "hello." First confession ko 'yun, mahal. Ikaw lang.

          Hindi ko alam na sa kabilang dulo, inaapoy ka pala ng lagnat. Na nung nakita mo 'yung pfp ko, parang nawala na lang daw bigla. Na matagal mo na pala akong crush, kahit akala mo wala kang pag-asa. "Okay, first of all i like you rin." Hanggang ngayon, 'yun pa rin ang pinakamagandang reply na natanggap ko.

          Tapos dumating 'yung picture natin na ginawa mong bookmark. 'Yung prom na "next year" pa sana. 'Yung madaling araw na "Oo nangaa!!!!!" At 'yung unang anniversary natin.

          Pero hindi lang 'yung malalaking araw ang mahal ko sa'tin. Mahal ko 'yung maliliit. 'Yung "Good morning po, gising na para ndi ka po ma-late" mo, at 'yung pagtawag mo araw-araw para lang magising ako, kahit alam kong napapagod ka rin. 'Yung libo-libong 🦛 mo sa chat. 'Yung "lablab," "babu," "mahay qu." 'Yung tambay sa Kozmik, 'yung sabay nating pag-uwi, 'yung Roblox at Minecraft natin. 'Yung "kumain ka na po?" ko na paulit-ulit kasi lagi mong nilalaktawan 'yung breakfast. 'Yung "BABU GOODLICK SAU BUKAS PRAMIS KAYA MO YANNNNN" mo bago ang UPCAT ko, kahit kakatapos mo lang din mag-take.

          [photo: photobooth-2]

          Sabi mo minsan, hindi lang pang-monthsary ang LSM, na nami-miss mo 'yung mga LSM ko kasi binibigyan ka nila ng comfort. Kaya ito, mahal. Ang pinakamahaba ko. Sana maging comfort mo 'to, lalo na sa mga araw na hindi ako agad nakakareply.

          Hindi naging madali lahat. Pareho tayong nasaktan, pareho tayong nagkamali, at may mga gabing pareho tayong umiyak. Pero sa bawat away, pinipili pa rin natin ang isa't isa. Natutunan ko sa'yo na sa pagmamahal, hindi lahat ng gusto ko masusunod, at okay lang 'yun. Dahil sa'yo, lumaki ako bilang tao. At ikaw ang nagsabing dapat ipag-pray natin ang bawat monthsary natin, kaya kasama ka sa bawat dasal ko.

          Kaya ngayong birthday mo, ito ang mga hiling ko para sa'yo: Sana maging masaya ka, hindi lang ngayon kundi araw-araw. Sana makita mo ang sarili mo kung paano kita nakikita: maganda, matalino, mabait, at mahal na mahal ng Diyos. Sana matupad lahat ng pangarap mo. At sana hindi mo kailanman maramdaman na mag-isa ka, kasi hindi ka mag-isa. Andito lang ako.

          At ito ang pangako ko, pareho pa rin nung gabing naging tayo: hanggang sa makasal tayo, hanggang sa tumanda tayo, hanggang dulo. Ikaw ang una kong girlfriend, at ikaw rin ang gusto kong huli. Pag nasa iisang bahay na tayo, ako ang magiging katulong mo, at pagsisilbihan kita. Ipagdadasal kita araw-araw.

          Salamat sa Diyos at naglakas-loob akong mag-"hello." At salamat sa'yo, kasi sinagot mo.
        `,
      signoff: 'Sayong-sayo lang,',
      signature: 'JO',
    },
  };
})();
