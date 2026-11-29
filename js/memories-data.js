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
        note: `
          Alam ko na nun na crush mo ko. Dahil kay Lennox HAHAHAHA, yung kwento nya na kumalat. To be honest isa yun sa mga rason kaya ako naglakas loob, pero gaya ng sinabi ko sayo nung gabing yun, gusto ko naman talaga yung mga nakikita ko sayo, pinipigilan ko lng sarili ko.

          Tsaka nung mga araw bago nun parang iniiwasan mo na ako, dati nakikita kita tumitingin tapos biglang wala na. Natakot ako na baka huli na and baka magregret ako kung hindi ko nasabi.

          7 palang nagiisip na ako kung isesend ko ba yung hello. Mga 7:30 ko na sya nasend, halos isang oras yun HAHAHA isang hello lng pero ang hirap. Hindi ko pa alam nun na inaapoy ka pala ng lagnat, tapos after ko sabihin na may gusto ako sayo "pagaling ka bye" agad ako na parang tatakas na HAHAHAHA.

          Tapos sabi mo "first of all i like you rin." Alam ko na nga diba, pero iba pala pag ikaw mismo yung nagsabi, you don't know how happy i was.

          First time ko mag confess nun sa buong buhay ko, tapos ikaw pa first real chat ko sa ig na pang kpop lng sana. Buti nalang ikaw. Salamat sa Dios naisipan ko mag hello hehe.
        `,
      },
      {
        id: 'photobooth', size: 'small', icon: '📸',
        date: '2025-01-10',
        title: 'photobooth days',
        subtitle: 'sulit yung 200',
        photos: pics({ src: 'photobooth-1', caption: 'our first strip' }, { src: 'photobooth-2', caption: 'my first background photo' }, { src: 'photobooth-3', caption: 'peace sign gang' }),
        note: `
          Sulit talaga yung 200 HAHAHAHA. Hati pa tayo nun kasi wala akong barya, hanggang ngayon medyo nahihiya parin ako dun, plinano ko pa naman yung date na yun pati yung bibilhan sana kita ng graham, tapos yung watsons hindi na natuloy kasi biglang nag karaoke.

          Hindi pa tayo nun pero ang saya ko na. Pauwi gusto ko lng sana mag slow walk para makasama pa kita ng matagal tagal, kaso ang bilis nyo maglakad. Tapos naka akbay pa ako sayo nung nakita tayo nung ka-tk ko sa court, buti natanggal ko agad kamay ko HAHAHA kinabahan talaga ako dun.

          Kinabukasan tinanong ko kung bat hindi mo pa nilalabas yung pic natin, sabi mo baka makita nila. Tapos after ilang araw nalaman ko ginawa mo lng palang bookmark, lagi nalang nakaipit dun sa libro mo. Sabi ko nga ako nalang mag tatabi para nakakahinga naman sya.

          Pero alam mo ba yun yung first background photo ko, kaya okay lng kahit nakaipit sya sayo, nasa phone ko naman sya araw araw.

          ps. nakakahinga na ba sya ngayon? HAHAHAHA
        `,
      },
      {
        id: 'prom', size: 'big', icon: '💃',
        date: '2025-02-21',
        title: 'prom night',
        subtitle: 'i\'ll wait',
        photos: pics({ src: 'prom-1', caption: 'you in green 💚' }, { src: 'prom-selfie-1', caption: 'us' }, { src: 'prom-dance-1', caption: 'our dance' }, 'prom-dance-2', 'prom-3', 'prom-selfie-2', 'prom-4', 'prom-2', 'prom-dance-3'),
        note: `
          Our prom!!!! nung mga panahon na to you don't know how excited I was and how i would love to take you on a dance that day, ilang araw bago nun sinabi ko na sayo na gusto na kita maisayaw. Even though nag chchat tayo at syempre tago pa kila tita, nung una na nandun tayo sa labas ng school masaya ako, na nasilayan ko yung ganda mo. Bagay na bagay sayo yung dress mo kaya tingin ako ng tingin sayo. Yung "pogi n masungit" daw ako sa labas ng court, rest face ko lng talaga yun promise HAHAHAHA.

          Tapos nung gabing yun tinanong kita ulit sa sagot mo. Sabi mo hindi mo pa masabi, next year daw. Alam ko naman na may halong asar yun, kasi dati sabi mo pa nga next next year tapos "joke lang kasi" HAHAHA. Pero sineryoso ko parin, kasi kung yun talaga kailangan mo edi yun.

          Pag uwi chinat kita na I understand and I'll wait. Tapos mga 12:40 na sinabi ko ulit, "I'll wait for you baby kung kailan ready ka na po sagutin ako." Sabi mo naiiyak ka daw kasi masaya ka. Hindi mo lng alam pero ako rin.

          Ang bilis lng pala ng next year mo, wala pang dalawang buwan HAHAHAHA. Pero kahit totoong next year pa yun, hinintay parin kita.
        `,
      },
      {
        id: 'official', size: 'big', icon: '💚',
        date: '2025-04-02',
        title: 'the day you said yes',
        subtitle: 'oo nangaa!!!!!',
        photos: [],
        note: `
          Sorry muna bago ang lahat.

          Sorry sa kakulitan ko nung mga panahon na yun. Sinabi mo na sakin dati na ayaw mong madaliin, na feeling mo namamadalian ka satin, sabi mo pa hindi mo gets bakit yung iba ang bilis bilis. Tapos ako sasabihin ko "I can wait" pero after ilang araw "kailan kita magiging gf" na naman, "sagutin mo na ko", paulit ulit. Ang kulit ko talaga i know. Gusto lng talaga kita maging akin na, pero hindi tama na ako lng yung nagmamadali para sating dalawa.

          Tapos yung gabing yun, lagpas 3 na, sinabi ko "We will stay forever hanggang sa makasal tayo hanggang sa mamatay po tayo haa" sabi mo opo. Tapos ayan na naman ako, "Why ba hindi pa maging tayo?" HAHAHA kahit ako napapailing sa sarili ko. Sabi ko pa willing naman ako maghintay, gusto ko lng malaman yung reason.

          Tapos bigla mong sinabi "gusto mo ba ngayon na?" naghahanap ka lng pala ng perfect time. Tapos "Oo nangaa!!!!!" "Lah" lng nasabi ko. Tapos "Tayo na po?" para sure. "edi sige."

          you don't know how happy i was nun, ang sarap ng tulog ko after HAHAHA. Pero sorry parin talaga ha, and thank you kasi kahit ang kulit ko hinintay mo parin yung time na ready ka talaga. I'll try my best na hindi na kita mamadaliin sa kahit ano, promise po.
        `,
      },
      {
        id: 'm1', size: 'small', icon: '1',
        date: '2025-05-02',
        title: '1st monthsary',
        subtitle: 'nakakabitin',
        photos: [],
        note: `
          Nagtatampo talaga ako nung swimming, ngayon ko lng aaminin HAHAHAHA. Hindi ko pinahalata (sana) pero parang ang layo mo buong araw, kasama mo sila tapos ako andun lng, parang hindi mo ko sinasama. Gets ko naman, last na pagkikita na yun ng section kaya syempre gusto mo rin sila makasama. Pero bago palang yung swimming sinabi ko na sayo na baka nakakabitin, ayun nga nangyari.

          Sa dulo nalang talaga tayo nagkausap ng maayos, nung pinapaahon na tayo. Tapos ayun uwian na agad. Bat ba pag kasama kita ang bilis ng oras.

          Kaya pag uwi nabitin talaga ako. Halos lahat ng kita natin nung mga linggo na yun ganun, magkasama tayo pero hindi talaga tayo nagkakausap. Dalawang araw palang kitang hindi nakikita miss na miss na kita, sabi ko pa sayo parang bawat minuto isang oras. Tapos 12 palang ikaw pa yung unang bumati ng "Happi monthsarry mahaal", wala pa akong gift, picture ko lng sa tabi ng sunflower mo yung naibigay ko HAHAHA sorry madam.

          Isang buwan pa lng tayo nun tapos bakasyon pa, matagal pa bago ulit tayo magkita. Sabi ko kaya ko tiisin yun kasi forever naman kita makakasama.

          Next swimming dikit na ako sayo buong araw, bahala ka na 😤
        `,
      },
      {
        id: 'm2', size: 'small', icon: '2',
        date: '2025-06-02',
        title: '2nd monthsary',
        subtitle: 'playing with my baby',
        photos: pics({ src: 'plato-1', caption: 'our little island' }, 'plato-4', 'plato-2', 'plato-3', 'plato-5', { src: 'among-us', caption: 'among us 🔪' }, { src: 'roblox', caption: 'roblox garden' }),
        note: `
          mga naalala ko nung gabi bago ng 2nd monthsary natin, nilista ko na para hindi ko makalimutan:

          1. Mga 7 naglalaro tayo sa Plato tapos nagpicture tayo ng mga character natin. Ako gumawa ng story pero ang pangit ng edit ko, nahihiya pa nga ako ipost HAHAHA kaya ikaw na nag edit. "playing with my baby" nilagay ko, sabi mo "asus, may baby pa nga".

          2. Nahilo ako kakalaro kaya tumigil muna ako, ikaw tuloy tuloy parin. Pagbalik mo naka upgrade na lahat ng gamit mo, wala lng diamond. Sabi ko tutulungan kita kunin yung mga hat, ako yung cowboy, ikaw yung green na lucky hat. Bibigyan pa sana kita ng ruby ko.

          3. Bigla mong naalala "its our monthsarry n pla bukas". Sorry wala akong gift, sabi mo ikaw rin naman wala. Twinning HAHAHA.

          4. Nag sorry ka kasi feeling mo panget ka kausap that day, marami ka lng iniisip. Hindi ka panget kausap. Kahit ano mangyari iintindihin kita, sinabi ko yan nun at sinasabi ko ulit.

          5. Kinwento mo yung buong Final Destination kahit sinabi kong ayoko panoorin. Alam ko na tuloy kung pano namatay si Bobby kahit hindi ko pinanood.

          6. Sabi ko pag nag end yung world pupunta ako sainyo, kahit ano mangyari basta kasama kita. Totoo yun.

          7. 12 na. Happy monthsarry ulit sa playing with my baby ko hehe
        `,
      },
      {
        id: 'm3', size: 'small', icon: '3',
        date: '2025-07-02',
        title: '3rd monthsary',
        subtitle: 'proud boyfriend here',
        photos: [],
        note: `
          Hanggang ngayon proud parin talaga ako sayo. Gusto ko lng sabihin ulit kasi feeling ko hindi ko nasabi ng maayos nun.

          Sabi mo nakapasok ka sa collab, lathalain parin syempre. Sabi ko pag nanalo kayo nasa labas na yung pic at name mo, sabi mo name nalang wag na pic. Bakit?? ang ganda mo kaya HAHAHAHA.

          Tapos yung presscon. 3 na ata natapos yung ginagawa mo, wala ka pang tulog, tapos sasabihin mo "tanggap ko na agad" kasi akala mo hindi ka makaka place. Sabi ko naniniwala ako sayo. Hindi ko lng sinabi yun para gumaan loob mo, naniniwala talaga ako.

          Tapos nalaman ko nanalo ka sa indiv!!!! Hindi ko na maalala kung sino nagsabi sakin pero nalaman ko, and nung narinig ko yun sobrang proud ko. Gusto ko ipagsigawan na girlfriend ko yan, ang galing galing ng baby ko.

          Kaya sana maniwala ka na sa sarili mo. Nung mga panahon na yun hindi mo iniisip na deserve mo, pero deserve mo, and alam ko yun. Hindi tsamba yun, ikaw yun. Pinaghirapan mo yun kahit pagod ka na.

          Tsaka medyo hindi rin tayo okay nung mga araw na yun, alam ko dahil sakin. Pero sabi mo kahit ayaw mo, hindi mo kaya na hindi ako kausapin. Thank you dun. And hindi ka corny ha, sabi mo hindi ka na mag jojoke, magiging nonchalant ka na daw. Wag po. Minsan iba lng talaga tayo ng humor pero natatawa naman ako, promise.

          Next time na manalo ka ulit, ako na unang makakaalam ha, hindi na yung kung sino sino lng HAHAHAHA

          Proud boyfriend mo,
          JO
        `,
      },
      {
        id: 'm4', size: 'small', icon: '4',
        date: '2025-08-02',
        title: '4th monthsary',
        subtitle: 'advance pa nga yung bati ko',
        photos: [],
        note: `
          Ok so may aaminin ako, nung 4th monthsary natin hindi ako yung pinaka magaling na boyfriend.

          Advance pa nga yung bati ko eh, 8 palang ng gabi "Happy monthsarry baby, advanceee uhehehe" tas sabi mo "bukas pa" HAHAHA. Pero bago pa nun umiiyak ka na kasi ang dami mong kinaiinisan nung araw na yun, pati yung can opener na ayaw bumukas. Tapos ako, puro "wag mo nalang pansinin", "hindi sila worth it", "wag ka mastress" yung sagot ko. Nung 1am na, sinabi mo na rin sakin na nakakabingi na pag lagi sinasabing wag ma stress, kasi gusto mo lang naman sabihin yung nararamdaman mo.

          Honestly natamaan ako nun kasi akala ko tumutulong ako, pero you were right. Hindi mo kailangan ng solusyon palagi, kailangan mo lang ng kakampi na nakikinig. Sorry po kung minsan napaka bobo ko mag response, sinabi ko na yan nun at totoo pa rin, pero tinatry ko talaga, iniisip ko muna bago ko isend.

          Kaya ito ulit yung promise ko: rant ka lang. kahit gaano kahaba, kahit 2am na. Hindi na ako mag "wag ka mastress", makikinig lang ako tas pag tapos ka na saka kita yayakapin.

          Happy gf day din pala, late lang ng konti hehe
        `,
      },
      {
        id: 'm5', size: 'small', icon: '5',
        date: '2025-09-02',
        title: '5th monthsary',
        subtitle: 'pareho nating nakalimutan',
        photos: pics({ src: 'little-us', caption: 'if we met as kids 🥹' }, { src: 'guitar', caption: 'playing for you' }),
        note: `
          HAHAHAHA pareho nating nakalimutan yung 5th monthsary natin, wag na tayo mag deny.

          Alam mo ba kung ano lang natatandaan ko nung mismong araw na yun? Pinagalitan mo ako. Nanood kasi kami ng intrams tas nag comshop pa, mag 8 na pauwi palang ako, "anong oras na oh", "tas wala ka pang kasama". Sorry lablab, sabi ko nga hindi na ako magpapagabi hehe. Ang cute lang kasi wala ni isa satin naka alala na monthsary pala, pero yung pag aalala mo sakin present na present.

          2 days later ka pa naka alala, "belated haopy monthsarry" (haopy talaga yung spelling). Nag sorry ka pa na nalimutan mo, ako naman "ako rin nga po eh". Patas lang tayo.

          Pero kahit nakalimutan natin yung date, busy naman tayo sa isa't isa nun. Naghanap ako ng popsicle sticks para sa physics project nyo, tinulungan kita sa measurements kahit sabi mo "gigive up na sana ako nun", tas perfect pa kayo sa draft!!!! Sabi ko sayo nun, everything that i do for you is gusto ko. ganun pa rin hanggang ngayon.

          Love you asawagfbabylablab ko.

          - your honeybunchsugarplum HAHAHAHA
        `,
      },
      {
        id: 'm6', size: 'small', icon: '6',
        date: '2025-10-02',
        title: '6th monthsary',
        subtitle: 'first place!!!!',
        photos: [],
        note: `
          FIRST PLACE!!!! ng hindi mo pa ineexpect.

          Hindi tayo nakapag batian nung mismong 6th monthsary natin, pero gusto ko balikan tong buwan na to kasi isa to sa mga time na pinaka proud ako sayo.

          Alam nating dalawa na mabigat yung mga linggo bago nun, kaya nung sinabi mong "thank you po ksi u still here😭", syempre andito ako, san pa ba ako pupunta. Tas sabi mo andami mong mistakes this year, at ang naisip kong pang comfort sayo is ikwento yung korean novel na binabasa ko, yung lalaking pinaka untalented sa kanilang lahat HAHAHA. Di ko alam kung nakatulong, pero sabi mo happy ka na ulit.

          Then 2 days after, kinwento mo na nasama ka sa collab tapos nag 1st place ka pa sa indiv. Dream mo pala talaga makapag contest. Baby you don't know how happy i was nung binabasa ko yun. Kinakabahan ka pa nun kasi feeling mo hindi mo kaya tapatan yung iba, pero ikaw yung nanalo.

          Hindi mo kailangan ng validation or approval ng kahit sino, talented ka talaga. Ako nga na tanga magsulat nakakaperfect pa minsan, ikaw pa kaya.

          Proud na proud ako sayo, writer ko. ✍️

          P.S. salamat sa tubig mo nung monthsary natin, wala kasi akong tubigan nun hehe
        `,
      },
      {
        id: 'm7', size: 'small', icon: '7',
        date: '2025-11-02',
        title: '7th monthsary',
        subtitle: 'kibit balikat daw 🤷🏻',
        photos: [],
        note: `
          Mga natatandaan ko sa 7th monthsary natin, in no particular order:

          1. 3 palang sabi ko magpapagupit na ako, 6 na nung nakaupo ako. Tas pag upo ko palang alam ko na, "pangit pala gupit ko" HAHAHAHA

          2. Ikaw naman, pinasok mo pa sa Gemini yung picture ko para makita kung anong gupit bagay sakin 🤓☝🏻

          3. 🤷🏻 = kibit balikat daw. Ako: magkakapit balikat? Hanggang ngayon yan pa rin basa ko dyan

          4. 8:30 na, pasimple ako "may naaalala ka po ba?" tas ayun, "Happy monthsarry🤷🏻🤓☝🏻" sabay "almost forgot😓". Okay lang yun, naalala mo naman agad pag tinanong hehe

          5. Sinabi ko na iniisip ko na kung ano gagawin natin sa anniv natin. 7 months palang tayo pero excited na talaga ako nun

          6. 1am na, pinapaliwanag ko pa rin kung bakit may cos sa W = Fdcosθ. Tinulak natin yung pader, may force or wala? meron, pero may work ba?? sana tanda mo pa sagot

          7. Sabi ko perfect ka na sa reporting nyo. totoo yun

          yun lang. love you langga 🤷🏻🤓☝🏻
        `,
      },
      {
        id: 'birthday-2025', size: 'small', icon: '🎁',
        date: '2025-11-26',
        title: 'your birthday last year',
        subtitle: 'yung biscuit (sorry po)',
        photos: [],
        note: `
          Ito yung kwento ng birthday mo nung isang taon, from my side.

          Bago pa dumating yun, sinabi mo na sakin na ayaw mo ng party, ayaw mo kinakantahan, gusto mo lang normal day, magpasalamat kay Lord tapos okay ka na. Sabi ko ako rin naman ganun dati, pero ngayon na kasama na kita mas gusto ko icelebrate with you, kahit normal day lang basta kasama kita. Tas nalaman natin pareho pala tayong Wednesday nag birthday nung taon na yun, twinning hehe.

          Nung mismong araw, mga 5 palang binati mo na ako ng good morning para hindi daw ako ma late. Ikaw pa nag gising sakin sa birthday mo HAHAHA. Tapos 11 na, sinabi ko "hindi po pala aku pumasok hihi". Tinanong mo bakit, "basta hihi" lang sagot ko. Ayun nainis ka, "ayaw k sau", "ambot sa nimo". Sorry na po, pero papunta na ako sainyo nun. Ang bagal ng byahe, lagro, fatima, tas puro "asan kna" at "where r uuu" yung chat mo. Sabi mo pa susunduin mo ako. pfpfpffpptpt.

          Naibigay ko yung gift ko, nag thamku ka. Pero yung biscuit. Yung biscuit na pinaka hinihintay mo. Nakalimutan ko. Nasa bahay lang pala. "bukas po talaga lablab promise" sabi ko, tas kinabukasan, "yung biscuittt :((((". Nakalimutan ko ulit. After pa ng ilang araw mo sya nakain. Hanggang ngayon nahihiya pa rin ako dyan HAHAHAHA.

          Pag uwi mo ang dami mo pang gagawin, sabaw na sabaw ka na daw ng ilang araw, tas nanghinayang ka pa na natagalan ka sa labas. Sabi ko nag celebrate ka lang, 3 hours lang yun, birthday mo naman. Tinulungan kita mag isip para sa makom nyo, yung tapon basura na may kapalit na school supplies, pati yung suggestion kong "may libreng tubig" HAHAHA. Tapos sinabi ko sayo yung isa sa pinaka totoo kong sinabi: pag tumanda tanda na tayo, pag nasa iisang bahay na tayo, ako yung magiging katulong mo, pagsisilbihan kita. Hindi biro yun, mahal.

          Nung gabi, sabi mo okay ka na kasi may coke at may pansit batil patong. First time ko marinig yun, sinearch ko pa. Mukha syang masarap talaga.

          Simple lang yung birthday mo nun, halos normal day lang, gaya ng gusto mo. Pero masaya ako kasi nakita kita, kahit absent ako, kahit ang layo, kahit nakalimutan ko yung biscuit.

          Ngayon 18 ka na. Sana this time hindi ko na makalimutan yung biscuit. Happy birthday po baby ko, i love you sooo muchhh
        `,
      },
      {
        id: 'm8', size: 'small', icon: '8',
        date: '2025-12-02',
        title: '8th monthsary',
        subtitle: 'night sau joker',
        photos: [],
        note: `
          Sorry na po. ayan, una na agad.

          Yung 8th monthsary natin, nakatulog ako. Yung gabi bago nun nakatulog ako, yung sunod na gabi nakatulog ulit ako. 3am na ako nagigising tas puro "nakatulog ako babyyy sorryyy puuu" yung bungad ko sayo. Kaya ikaw pa naunang bumati, mga 4:40 na habang nagmamadali tayo pumasok, "Belated Happy monthsarry 🫡". Tinanong mo pa kung nakatulog na ba ako sa cr namin HAHAHAHA. hindi po, naliligo lang talaga.

          Tapos nung hapon, sabi ko baka makatulog ako, tas sabi ko hindi pa, tas nakatulog nga ako. Pag gising ko puro "hindi kita bati", "wag moko kausapin!", "JOKE TIME", "night sau joker" na yung nasa chat. Deserve ko yun lol.

          Pero kinabukasan nag thank you tayo sa isa't isa sa pagiging patient, tas sabi mo "me lng naman main kaaway and kakampi m." Tama ka. Kahit ilang beses kitang naiwan dahil sa antok (hindi ko man control yun :(( ), ikaw pa rin yung kaaway ko sa asaran at kakampi ko sa lahat.

          I'll try my best po na maging mas better na boyfriend, and matulog nang mas maaga para gising ako pag kailangan mo ako.

          night sayo, from your joker 🃏
        `,
      },
      {
        id: 'm9', size: 'small', icon: '9',
        date: '2026-01-02',
        title: '9th monthsary',
        subtitle: 'can we extend, 4:50 lang',
        photos: [],
        note: `
          Miss na kita. Ganun din pakiramdam ko nung 9th monthsary natin, bakasyon pa nun tas magkalayo tayo.

          3am nag call tayo, ikaw nagsasalita tas ako nagtatype lang kasi tulog pa sila lola. Pero kahit chat lang ako, ayoko pa rin ibaba. "can we extend, 4:50 lang po" HAHAHA 48 mins na yun pero kulang pa rin.

          Sabi mo gusto mo ng hugs pag rainy day kasi malamig. now i know. Kaya in the future pag umuulan tas nasa bahay lang tayo, yayakapin lang kita sa couch buong araw. Tas yung mga cute na clay na nakita mo, iipunin natin at ilalagay sa ref natin.

          Kinabukasan pa yung batian natin nun, late na, pero sabi ko "unti nalang mag isang taon na us". 3 months nalang nun. binibilang ko talaga.

          crush na crush pa rin kita baby.
        `,
      },
      {
        id: 'm10', size: 'small', icon: '10',
        date: '2026-02-02',
        title: '10th monthsary',
        subtitle: 'dun kana lng sa crush mo 👍',
        photos: pics('school-1', 'school-3', 'school-silly', 'school-5', 'school-2', 'school-sleepy'),
        note: `
          Ikaw ha. 😠👍

          Nung 10th monthsary natin maayos naman lahat. Hinintay kita sa umaga, sabi mo "thamku po sa pag intay" tas "Happy monthsarry po", ako naman umamin na muntik kona makalimutan hehe. Nung gabi, sabi ko unti nalang 1 year na, tas 2 years, tas 3 years, tas many more. Sagot mo "and more more years". Sabi ko pa sana sa anniv natin may gala tayo kahit simple lang, tas hindi ko na napigilan, "you gonna be my wife na hehehehe".

          Tapos kinwento ko lang naman na yung mga kaklase ko dati naging close kay mama, biglang "kaya ka yata nagiging crush'ed, papansin much", "sus kala mo naman di nagkacrush 😠", "dun kana lng sa kung sino man ung crush mo 👍👍👍👍". HAHAHAHA ang cute mo magselos alam mo ba yun.

          So para malinaw, uulitin ko lang yung sinabi ko nun: ikaw lang mahal ko, ikaw lang crush ko, ikaw lang po ang lahat ko, wala ng iba. Dati pa yung mga yun, wala na akong paki dun.

          And promise, magiging close kayo ni mama. Kakabahan ako pag pinakilala mo na ako sainyo, pero hindi ako matatakot.

          Kahit mag 👍 ka pa ng sampu, ikaw pa rin. hmp.
        `,
      },
      {
        id: 'm11', size: 'small', icon: '11',
        date: '2026-03-02',
        title: '11th monthsary',
        subtitle: 'totoong flowers na',
        photos: pics('school-7', 'school-6', 'school-8', 'school-4', 'school-12', 'school-14', 'school-9', 'school-10', 'school-11', 'school-13'),
        note: `
          Yung origami flower na binigay ko dati, ang pangit nung gawa ko HAHAHA. Sabi ko next time gagawa ako ng mas maganda, bouquet pa ng malalaking origami. Sabi mo mas gusto mo daw yun kasi makekeep mo forever, pero in the future gusto mo talaga ng totoong flowers. Sabi ko hindi lang flowers, bibilhan pa kita garden.

          So nung 11th monthsary natin, flowers and donuts. Totoong flowers na. Ang pangit pa ng umaga mo nun, traffic, nagpa gas pa, takot na takot kang ma late, sabi mo mauna na ako. Sabi ko hintayin kita. Tas pagdating ng 8, "happy monthsarry ☝️🤓 thamku sa flowers and donuts". Sulit lahat.

          Nung gabi bago nun napag usapan din natin kung marunong ba ako kumilos sa bahay. Inamin ko na minsan tamad din ako, pero sabi ko trust me, lahat ng sinabi ko totoo. Tas nung gabi ng monthsary, may bago kaming automatic washing machine, "aralin mo na yan" sabi mo. Marunong po ako heh, isang click lang naman. (and for once hindi ako nakatulog, nag aayos lang talaga ako ng gamit para sa bagong ref HAHAHA)

          Yung alkansya natin, sabi mo "mahal i-mark mo po please, gusto ko po organized". Hindi ko pa namamark nun. imamark ko na po promise.

          Lahat ng sinabi ko, totoo. Pati yung garden.
        `,
      },
      {
        id: 'anniversary', size: 'big', icon: '★',
        date: '2026-04-02',
        title: 'our first anniversary',
        subtitle: 'the website i promised you',
        photos: pics('prom-selfie-1', 'photobooth-2', 'school-7', { src: 'minecraft', caption: 'minecraft dates ⛏️' }),
        note: `
          Ga, ito na po yun. Yung website.

          Nung anniversary natin sinabi ko sayo "im making a website for you", tapos ang sagot mo "but u knew i love lsm☹️". Tama ka naman, i knew. Hindi ko lng natapos on time kasi gusto ko kasama lahat ng memories natin, plinano ko na kasi to since first monthsarry pa natin. Kaya sorry po kung ngayong birthday mo na lang to dumating, late na naman ako hehe, pero at least dumating diba.

          Sabi mo pa nun "lsm arent js for monthsarry ga. i js miss ur lsms for me. because it gives me comfort." Tumatak talaga sakin yun. Sabi ko naman sayo im not a writer, yk me ga, tapos sabi mo "ndi naman expect na sobra ganda mga nisabi mo i js want what u feel man." So yun po ginawa ko dito, hindi to maganda pagkakasulat pero lahat ng nandito totoo, lahat ng nararamdaman ko andito. Pwede mo to balikan kahit kailan, kahit 3am pa, kahit hindi ako agad nakakareply.

          Natatawa parin ako pag naiisip ko yung gabing naging tayo. Mga 2am na nun, sa IG tinatanong kita kung bakit hindi pa maging tayo, tapos sa messenger sabay tayong nagrereklamo dun sa ate na sobrang bagal sa kozmik HAHAHAHA. Tapos bigla kang "Oo nangaa!!!!!", ako naman "Tayo na po?", tapos ikaw "edi sige". Edi sige talaga ga?? Sabi ko pa "me is masarap tulog ngayon" tas sinabi ko wag na po magreply pero nagreply parin tayo pareho hanggang mag 3 na.

          Sinabi ko rin nun "We will stay forever hanggang sa makasal tayo hanggang sa mamatay po tayo haa" at sabi mo yes. Alam ko ayaw mo ng promises kaya hindi ko na to tatawaging promise, sinasabi ko lng ulit kasi ganun parin naman yung plano ko, walang nagbago.

          So happy anniversary po, late nga lang. 🦛
        `,
      },
      {
        id: 'm13', size: 'small', icon: '13',
        date: '2026-05-02',
        title: '13th monthsary',
        subtitle: 'teacher janver\'s student',
        photos: [],
        note: `
          "sorry teacher janver" HAHAHAHA. Yan yung tawag mo sakin nung nirereview kita sa number system, kasi sabi ko basics muna tayo kahit isang week, integers, rational, irrational, tapos ikaw nagmamadali na talga.

          Gusto mo pa nga 4 hrs, 2 hrs math tapos 2 hrs science, kasi "3mos nalang ksi" daw. Sabi mo pa magrereview ka nalang mag isa, eh syempre hindi ako papayag, sabi ko "no babby, sasabayan kita". Typo pa yung babby lol pero seryoso ako dun.

          Tapos pagdating ng hapon biglang nasa pampanga ka na pala, "MAKKITA KO NA IVOS" all caps pa, may sb19 pa. Tinanong mo ako "magiging kasing galing naba kita" sabi ko "opo baka mas better pa". Hindi ko yun sinabi para lng gumaan loob mo ha, practice lang talaga yan, natuto lng naman ako kasi matagal ko na ginagawa. Kaya mo yan ga, matalino ka, ikaw lang ayaw maniwala.

          Enjoy now review later sabi mo, okay po. Pero may review parin tayo mamaya ha hehe
        `,
      },
      {
        id: 'after', size: 'small', icon: '📞',
        date: '2026-05-20',
        title: 'late night calls',
        photos: pics({ src: 'call-1', caption: 'study call' }, { src: 'call-study', caption: 'math with you 😂' }),
        note: `
          Kahit gaano kabusy yung araw, isang call lng sayo ok na lahat. Kahit math lng pinag uusapan natin HAHAHA
        `,
      },
      {
        id: 'm14', size: 'small', icon: '14',
        date: '2026-06-02',
        title: '14th monthsary',
        subtitle: 'ecclesiastes 3:11',
        photos: [],
        note: `
          Okay aaminin ko na, inistalk talaga kita dati. Alam mo na siguro pero dito ko na sasabihin ng buo.

          Nung monthsary natin na yun kinabukasan ko na nabati "happy belated monthsarry po :((". Tapos sabi mo "makakalimutan nalang tlga natin isa't isa", eh sabi ko kahit magka alzheimers pa ako matatandaan kita no matter what, tapos ikaw "over naman sa alzheimers" HAHAHAHA. Makakalimutin lang talaga tayo pareho, pero hindi sa isa't isa.

          Tapos napunta tayo sa favorite verse mo, Eclesiastes 3:11. Ang di mo alam yun yung una kong nabasa sa bio mo nung inistalk kita, kaya pala bumenta sakin. Kabisado ko pa nga yung Eclesiastes 3 kasi pinapamemorize samin sa KNC dati. Nung una kong nabasa kala ko sinasabi mo lng na maganda ka HAHAHAH sorry ga. Sabi mo "stalker ka😒", opo guilty po.

          Pero tama ka naman din eh. Isang araw bago nun nagpagupit ka, ilang beses pa kita tinuro kung saan yung mga salon, "left or right dun sa cinnabon", tapos sobrang saya mo sa buhok mo pagkatapos. im happy that my babyy is happy, yun lang talaga yun.

          Sabi mo din "we should alwayz pray for every monthsarry natin". Sige po, kahit makalimutan natin yung date, hindi natin kakalimutan magpasalamat sa Kanya.

          Ikaw yung maganda dun sa talata, final answer na po.
        `,
      },
      {
        id: 'm15', size: 'small', icon: '15',
        date: '2026-07-02',
        title: '15th monthsary',
        subtitle: 'the girl who wakes me up',
        photos: [],
        note: `
          Ikaw yung alarm ko. Hindi yung sa phone, ikaw talaga.

          Araw araw mo ako tinatawagan para lng magising ako at makasabay kita papasok, minsan 4 palang. Tapos ako, ilang beses hindi nagising kahit sinabi ko gigising ako. Nagpapagising pa nga ako kay mama minsan wala parin. Alam ko nakakapagod yun sayo ga, sinabi mo rin naman sakin, kaya sorry po talaga.

          Medyo mahirap yung mga araw na yun para satin pareho, grade 12 na, research, puro gawa. Pero may sinabi ka na hindi ko makalimutan, "sa kahit anong pagkakataon, pangyayari, o pagtatalo, mahal pa rin kita." Ilang beses ko binasa yun.

          Doon ko rin narealize na magkaiba pala tayo ng love. Sayo letters, sweet messages, words na nagpapagaan ng araw mo. Ako puro gawa, akala ko sapat na yun. Kaya eto na po ako, nag aaral magsulat.

          Hindi na ako mangangako kasi alam ko ayaw mo na ng pangako. Gagawin ko nalang. Pero kung nagising ako ng maaga bukas, ako naman tatawag sayo. Sana lng talaga magising ako HAHAHA
        `,
      },
      {
        id: 'm16', size: 'small', icon: '16',
        date: '2026-08-02',
        title: '16th monthsary',
        subtitle: 'upcat weekend, both of us',
        photos: [],
        note: `
          Yung UPCAT weekend natin, ikaw nauna.

          Gabi bago yung test mo sabi ko kalimutan mo muna yung upcat, mag pray ka lng. Tapos paglabas mo ang sinabi mo "Salamat sa Diyos nang marami." Doon palang proud na proud na ako sayo baby.

          Tapos kakatapos mo lang mag take pero ako agad iniisip mo. "BABU GOODLICK SAU BUKAS PRAMIS KAYA MO YANNNNN LEGIT LEGIT" goodlick pa HAHAHAHA. Kinabukasan habang papasok ako sunod sunod naman "U CAN DO IT BABAB !" tas "CHOODLUCCKKK MY BABAB!". You don't know how much nakatulong yun sakin nung araw na yun.

          Paglabas ko ang lakas ng ulan, wala akong payong, kaya nilakad ko nalang hanggang oblation lol. Basang basa ako tapos ikaw "haluh nakita mo si oble". Priorities ga HAHAHA. Pero bago pa yun ang dami mo nang "ME PROUD OF U BABA" all caps, kaya okay lng mabasa.

          Ilang araw after, habang seryoso tayong nag uusap bigla kang "GAGI BABA HAPPY MONTHSARRY 😭" kasi pareho pala nating nakalimutan. upcat kasi babaaa. Valid naman diba.

          ME PROUD OF U DIN BABA!!!!
        `,
      },
      {
        id: 'm17', size: 'small', icon: '17',
        date: '2026-09-02',
        title: '17th monthsary',
        subtitle: 'comfort means listening',
        photos: [],
        note: `
          Hindi po ako tampo nun ha, promise. Kahit ilang beses mo pa tinanong.

          Ikaw pa yung nakaalala bago dumating yung monthsary natin, "wed is our monthsarry 😭", may happy 1 year and 5 months in advance pa. Gusto ko sana mag uptown tayo after ng lakad nyo, pero may form 137 ka pang ipapasa tas may training pa. Sabi ko okay lng, hihintayin parin kita sa kozmik. Tapos ikaw "r u tampo", "tingin ng hindi tampo", hanggang sa napangiti nalang ako, tas sabi mo ngiti ko daw parang alden richards. Sige na nga tatanggapin ko na yan.

          Pero may isang sinabi ka nung linggong yun na gusto ko talagang tandaan, "sometimes comfort means listening." Ang dami mong iniisip nun, review, collab, applications, tapos ako sumasagot agad ng solution, ng mga practical na bagay. Akala ko kasi tumutulong ako. Hindi pala yun yung kailangan mo, kailangan mo lang ng nakikinig.

          Hindi pa ako magaling dyan ga, alam mo yan. Pero tinatry ko na, pag nagkwekwento ka pinipigilan ko na sarili ko magbigay agad ng opinion.

          Kaya next time na marami kang iniisip, kwento ka lang. Hindi ako sasabat, tatango lang ako. Pero kung gusto mo ng alden richards na ngiti, available din po yan.
        `,
      },
      {
        id: 'm18', size: 'small', icon: '18',
        date: '2026-10-02',
        title: '18th monthsary',
        subtitle: 'hindi pangit yung gawa mo',
        photos: [],
        note: `
          Ang ganda ng mata mo nung naka mascara ka, sinabi ko yun sayo. Tapos ang sagot mo, panakot sa daga daw. Grabe ka sa sarili mo ga.

          Tapos sabi ko lumabas yung pangil mo, "di yan pangil besh" HAHAHAHA okay po sorry.

          Ganyan ka kasi lagi, ang hirap mong iconvince about sa sarili mo. Isang araw bago nun stressed ka sa pitong plates, wala ka pa daw natatapos kahit isa, sabi mo pa baka hindi para sayo yung archi. Sabi ko hindi pangit yung gawa mo, at hindi ko yun sinabi para lng tumahan ka. Ngayon ka palang nag plaplates, yung iba matagal na nagdodrawing, syempre may maikukumpara ka. Pero ikaw yung umuulit ng umuulit kahit pagod na pagod na.

          Tapos kinagat ka pa ni ccino sa left hand mo, at isa sa unang sinabi mo "paano ako gagawa ng plates". Grabe nakagat ka na plates parin iniisip mo. Ako naman "bakit left hand pa 😭", sobrang nag aalala talaga ako nun.

          Sabi mo din sakin nakakapag cope ka lang pag natatawa ka at nakakapag joke ka. Kaya sige, joke ako ng joke. Basta tandaan mo, proud ako sayo sa bawat plate na inulit mo.

          Tapos ilang araw after, 2am na, sabi mo "sana tayo po sa huli". Ga, tayo po. Hindi na kailangan ng sana.
        `,
      },
      {
        id: 'm19', size: 'small', icon: '19',
        date: '2026-11-02',
        title: '19th monthsary',
        subtitle: 'telekinesis',
        photos: [],
        note: `
          Telekinesis daw gusto mong superpower. Para lang daw maangas HAHAHAHA.

          Us time natin yun, mga 2am na. Sabi mo gusto mo kahit tinitignan mo lang kaya mo pagalawin, tapos sabi ko "yung ginawa mo sakin no, tinignan mo lang tas gumalaw na puso ko". "cringey ka" agad sagot mo. Tapos "crush mo na'ko dati pa ayaw pa aminin". Hindi nga po, nagagandahan lang ako sayo since g7. Okay sige, konti lang.

          Tapos tinanong mo kung saang part ka ba maganda. Uulitin ko dito para may copy ka: yung shape ng mata mo, yung kilay mo na makapal tas ang ganda ng shape, yung lips mo na kissable hehe, yung dami ng dimples mo, tapos yung ilong mo na maliit at cute. Hindi yan pambobola, ikaw lng talaga nagsasabing hindi ka maganda.

          Kinabukasan stressed ka sa plates, sabi ko ako na gagawa sa autocad tapos isesend ko sayo yung file para ikaw nalang magpaprint. Gabi na nung sinabi mo "ej paano kung miss na kita ngayon", "bukas", "at magpakailanman", tapos ako "to be honets miss na miss na rin kita". honets. Nakakahiya HAHAHAHA.

          Sabi mo din natatakot ka baka mapagod ako tas maghanap ng iba. Never ko maiisip yun ga.

          Pinky promise ulit, kahit ilang beses mo pa itanong.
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
      greeting: 'Babaaa ko,',
      body: `
          HAPPY BIRTHDAY!!!! 18 ka na po. Sabi mo dati pag 18 ka na pwede ka na makulong, kaya behave na po ha HAHAHAHA.

          Binati kita 11:15 palang tapos dalawang beses mo akong sinabihan ng "dko pa birthday" 🦛. Sorry na po, excited lang. Tapos ilang minuto bago nun sinesermonan mo pa ako kasi ang hirap ko gisingin, parang kailangan pa daw akong bugbugin para magising. Ikaw lng talaga nakakaalam nyan sakin.

          [photo: prom-selfie-1]

          Alam ko ayaw mo ng party, ayaw mo kinakantahan, magpasalamat lang daw kay Lord okay na. Kaya hindi kita kakantahan, ito nalang, yung pinakamahabang LSM ko. Pasensya na sa grammar hehe.

          Minsan naiisip ko parin yung simula. Yung inignore kita nung tinanong mo yung rubiks ko nung MAPEH, pinagsisihan ko talaga yun. Yung 7 palang nag iisip na ako kung isesend ko ba yung "hello". First confession ko yun ga, hindi ko alam na may lagnat ka pala nun tapos nawala daw nung nakita mo pfp ko. "Okay, first of all i like you rin." Ang dami kong binasang chats natin para dito pero yun parin yung paborito ko. Boss pa tawag mo sakin nun, boss sunget pa minsan, kasi parang nag uutos daw ako mag chat HAHAHA.

          Sinamahan mo pa ako sa clinic nung sumakit tyan ko, nakakahiya pero salamat. Nung prom sobrang sakit ng paa mo tas sabi mo "Me sa'yo magpapahinga‼️". Sabi mo din nun next year mo pa masasagot, sabi ko I'll wait. Tapos ilang buwan lang pala. Hindi ako nagrereklamo ha hehe.

          Tapos yung mga araw araw natin. Tambay sa kozmik tas uwi, review sa gmeet, yung libo libong 🦛 mo sa chat. Tinanong mo pa dati kung pwede ba mag alaga ng hippo sa bahay. Hindi pa kita mabibilhan ng totoong hippo pero yung green na kotse na may hippo na stuff toys sa likod, nasa plano parin po yan. Pati palawan, sabi ko dadalhin kita dun, ipon lang tayo.

          [photo: photobooth-2]

          Ang dami ko na rin tawag sayo, baba, babu, babi, bebi, langga, lablab, uyab, girlfriend, bestfriend, etc. Kahit ano dyan basta ikaw.

          Hindi naman lagi madali, alam natin pareho. May mga araw na pareho tayong pagod, may mga tampuhan, may mga gabing umiiyak tayo. Pero andito parin tayo, at sabi mo nga all thanks to Him, it's still us.

          Kaya ito mga wish ko para sayo. Sana maging masaya ka hindi lang ngayon kundi araw araw. Sana makapasa ka sa lahat ng inaapplyan mo at matapos mo lahat ng plates mo, kaya mo yan kahit sabi mo skill issue. Sana makita mo sarili mo kung paano kita nakikita, kasi yan talaga pinakamahirap sayo, lagi mong binababa sarili mo. Maganda ka, matalino ka, mabait ka, at mahal ka ng Diyos. At ako rin syempre.

          Sabi ko sayo dati ikaw yung una at I want huling girlfriend ko na makakasama ko habang buhay. Ganun parin po. Hanggang sa makasal tayo, hanggang sa tumanda tayo, ipagdadasal kita araw araw.

          Happy birthday ulit baba. Ngayon birthday mo na talaga hehe. I love you sooo muchhh
        `,
      signoff: 'Sayo lang po forever,',
      signature: 'JO',
    },
  };
})();
