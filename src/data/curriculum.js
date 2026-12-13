// 100% Original SFI B/C/D Curriculum Data authored for KlaraSFI
// Built strictly around Skolverket's public SFI syllabus themes (everyday life, work, housing, society, environment).
// Zero confidential or copied Skolverket national exam items.

export const PLACEMENT_QUIZ = [
  {
    id: 'pq1',
    stage: 1,
    prompt: 'Vad betyder "Ursäkta, kan du tala långsammare?"',
    options: [
      'Excuse me, where is the train station?',
      'Excuse me, can you speak more slowly?',
      'Thank you for helping me today.',
      'I have lived here for four years.',
    ],
    correctIndex: 1,
  },
  {
    id: 'pq2',
    stage: 2,
    prompt: 'Välj rätt ordföljd (V2-regeln): "På måndag ___."',
    options: [
      'jag börjar mitt nya jobb',
      'börjar jag mitt nya jobb',
      'mitt nya jobb jag börjar',
      'jag ska börjar mitt nya jobb',
    ],
    correctIndex: 1,
  },
  {
    id: 'pq3',
    stage: 2,
    prompt: 'Välj rätt tempus: "Igår ___ jag en promenad i parken."',
    options: ['går', 'gick', 'har gå', 'ska gick'],
    correctIndex: 1,
  },
  {
    id: 'pq4',
    stage: 3,
    prompt: 'Vilket bindeord passar bäst? "Bussen var försenad, ___ kom jag tio minuter sent till mötet."',
    options: ['eftersom', 'därför', 'trots att', 'medan'],
    correctIndex: 1,
  },
  {
    id: 'pq5',
    stage: 3,
    prompt: 'När passar frasen "Med vänliga hälsningar" bäst i skrivprovet (SFI D)?',
    options: [
      'I slutet av ett formellt mejl till hyresvärden eller chefen',
      'I början av ett SMS till en nära vän',
      'Mitt i en argumenterande mening',
      'Endast när man pratar i telefon',
    ],
    correctIndex: 0,
  },
];

export const TRACKS = [
  {
    id: 'track-1',
    stage: 1,
    badge: 'Weeks 1–3',
    levelTag: 'Zero → A/B',
    title: 'Survival Basics & Pronunciation',
    subtitle: 'For anyone placed in SFI D from zero — start speaking and understanding basic Swedish safely.',
    goals: [
      'Master Swedish vowels (å, ä, ö) and polite survival phrases',
      'Introduce yourself: name, city, home country, and work',
      'Understand numbers, clock times, and everyday clinic/shop words',
    ],
  },
  {
    id: 'track-2',
    stage: 2,
    badge: 'Weeks 4–8',
    levelTag: 'B → C',
    title: 'Core Grammar & Everyday Sweden',
    subtitle: 'Build automatic V2 word order, en/ett nouns, and tenses across daily Swedish situations.',
    goals: [
      'Never break the V2 verb-second rule in main clauses',
      'Use presens, preteritum, and perfekt smoothly',
      'Handle Vårdcentralen, Hyresvärden, and Arbetsplatsen vocabulary',
    ],
  },
  {
    id: 'track-3',
    stage: 3,
    badge: 'Exam Sprint',
    levelTag: 'SFI D Ready',
    title: 'SFI D National Exam Mastery',
    subtitle: 'Original full-format practice for Reading, Listening, Formal Writing, and Discussion.',
    goals: [
      'Read workplace emails, municipal notices, and balanced opinion texts',
      'Catch key details in Swedish announcements and voicemails',
      'Write structured formal emails and insändare using connectors',
      'Discuss and argue viewpoints on official SFI D themes',
    ],
  },
];

export const VOCAB_CARDS = [
  // Stage 1: Survival
  { id: 'hej', swedish: 'Hej!', phonetic: 'HEY', stage: 1, example: 'Hej! Hur mår du idag?' },
  { id: 'tack', swedish: 'Tack så mycket!', phonetic: 'TAHK soh MYK-eh', stage: 1, example: 'Tack så mycket för hjälpen!' },
  { id: 'ursakta', swedish: 'Ursäkta', phonetic: 'uur-SHEK-tah', stage: 1, example: 'Ursäkta, var ligger busshållplatsen?' },
  { id: 'langsamt', swedish: 'Kan du tala långsammare?', phonetic: 'kahn doo TAH-lah LONG-sah-mah-reh', stage: 1, example: 'Ursäkta, kan du tala långsammare, tack?' },
  { id: 'forstar_inte', swedish: 'Jag förstår inte', phonetic: 'yah fur-STOHR in-teh', stage: 1, example: 'Förlåt, jag förstår inte det här ordet.' },
  { id: 'heter', swedish: 'Jag heter...', phonetic: 'yah HEH-ter', stage: 1, example: 'Hej, jag heter Nadia och jag lär mig svenska.' },
  { id: 'bor', swedish: 'Jag bor i...', phonetic: 'yah BOOR ee', stage: 1, example: 'Jag bor i Uppsala sedan fyra år.' },
  { id: 'tid', swedish: 'en tid', phonetic: 'en TEED', stage: 1, example: 'Jag behöver boka en tid hos läkaren.' },

  // Stage 2: Everyday Sweden
  { id: 'arbete', swedish: 'ett arbete / ett jobb', phonetic: 'et AHR-beh-teh / et YOB', stage: 2, example: 'Jag söker ett arbete inom lager eller vård.' },
  { id: 'lagenhet', swedish: 'en lägenhet', phonetic: 'en LEH-gen-heet (hard g)', stage: 2, example: 'Vi hyr en trea, alltså en lägenhet med tre rum.' },
  { id: 'hyresvard', swedish: 'en hyresvärd', phonetic: 'en HYY-res-verd', stage: 2, example: 'Jag måste mejla min hyresvärd om elementet.' },
  { id: 'vardcentral', swedish: 'en vårdcentral', phonetic: 'en VORD-sen-trahl', stage: 2, example: 'Ring 1177 eller din vårdcentral om du är sjuk.' },
  { id: 'sjukanmalan', swedish: 'en sjukanmälan', phonetic: 'en SHUUK-ahn-meh-lahn [ɧ]', stage: 2, example: 'Man måste göra en sjukanmälan före klockan åtta.' },
  { id: 'kollektivtrafik', swedish: 'kollektivtrafik', phonetic: 'kol-lek-teev-trah-FEEK', stage: 2, example: 'Många tar kollektivtrafik till jobbet varje morgon.' },
  { id: 'miljo', swedish: 'en miljö', phonetic: 'en mil-YUH', stage: 2, example: 'Vi kan hjälpa miljön genom att åka buss.' },
  { id: 'atervinning', swedish: 'återvinning', phonetic: 'OH-ter-vin-ning', stage: 2, example: 'I vårt område finns ett rum för återvinning.' },

  // Stage 3: SFI D Exam Power Words
  { id: 'darfor', swedish: 'därför', phonetic: 'DER-fur', stage: 3, example: 'Det regnade mycket; därför stannade vi inne.' },
  { id: 'eftersom', swedish: 'eftersom', phonetic: 'EF-ter-som', stage: 3, example: 'Jag läser SFI D eftersom jag vill studera vidare.' },
  { id: 'dessutom', swedish: 'dessutom', phonetic: 'des-UUT-om', stage: 3, example: 'Cykling är billigt och dessutom bra för hälsan.' },
  { id: 'a_ena_sidan', swedish: 'Å ena sidan...', phonetic: 'oh EH-nah SEE-dahn', stage: 3, example: 'Å ena sidan är distansjobb bekvämt, å andra sidan saknar man kollegor.' },
  { id: 'jag_tycker', swedish: 'Jag tycker att...', phonetic: 'yah TYK-er aht', stage: 3, example: 'Jag tycker att alla borde ha tillgång till språkkurser.' },
  { id: 'ansokan', swedish: 'en ansökan', phonetic: 'en AHN-suh-kahn', stage: 3, example: 'Jag skickar min ansökan om ledighet i god tid.' },
  { id: 'samhalle', swedish: 'ett samhälle', phonetic: 'et SAHM-hel-leh', stage: 3, example: 'Språket är nyckeln till att delta i samhället.' },
  { id: 'utbildning', swedish: 'en utbildning', phonetic: 'en OOT-bild-ning', stage: 3, example: 'Efter SFI vill jag börja en yrkesutbildning.' },
  { id: 'familj', swedish: 'en familj', phonetic: 'en fah-MIL-j', stage: 1, example: 'Min familj bor i Göteborg.' },
  { id: 'pengar', swedish: 'pengar', phonetic: 'PENG-ar', stage: 1, example: 'Jag behöver spara pengar varje månad.' },
  { id: 'handla', swedish: 'att handla', phonetic: 'aht HAHND-lah', stage: 1, example: 'Vi brukar handla mat på lördagar.' },
  { id: 'skola', swedish: 'en skola', phonetic: 'en SKOO-lah', stage: 1, example: 'Min dotter går i skolan klockan åtta.' },
  { id: 'busskort', swedish: 'ett busskort', phonetic: 'et BUSS-kort', stage: 2, example: 'Jag laddar mitt busskort varje månad.' },
  { id: 'vinter', swedish: 'en vinter', phonetic: 'en VIN-ter', stage: 2, example: 'På vintern behövs varm jacka och bra skor.' },
  // Expanded Stage 1–3 Essentials (31–50)
  { id: 'morgon', swedish: 'en morgon', phonetic: 'en MOR-on', stage: 1, example: 'God morgon! Dricker du kaffe på morgonen?' },
  { id: 'kvall', swedish: 'en kväll', phonetic: 'en KVEL', stage: 1, example: 'På kvällen lagar vi middag tillsammans.' },
  { id: 'vecka', swedish: 'en vecka', phonetic: 'en VEK-kah', stage: 1, example: 'Jag läser svenska fem dagar i veckan.' },
  { id: 'manad', swedish: 'en månad', phonetic: 'en MOH-nahd', stage: 1, example: 'Hyran betalas i slutet av varje månad.' },
  { id: 'doktor', swedish: 'en läkare', phonetic: 'en LEH-kah-reh', stage: 1, example: 'Läkaren lyssnar på patienten i lugn och ro.' },
  { id: 'butik', swedish: 'en butik', phonetic: 'en boo-TEEK', stage: 1, example: 'Det finns en bra matbutik nära stationen.' },
  { id: 'kvitto', swedish: 'ett kvitto', phonetic: 'et KVIT-toh', stage: 1, example: 'Spara ditt kvitto om du vill byta jackan.' },
  { id: 'apotek', swedish: 'ett apotek', phonetic: 'et ah-poh-TEHK', stage: 2, example: 'På apoteket kan du hämta ut medicin på recept.' },
  { id: 'tag', swedish: 'ett tåg', phonetic: 'et TOHG', stage: 2, example: 'Tåget till Uppsala avgår från spår fyra.' },
  { id: 'tidtabell', swedish: 'en tidtabell', phonetic: 'en TEED-tah-bel', stage: 2, example: 'Kolla bussens tidtabell i appen innan du går.' },
  { id: 'kollega', swedish: 'en kollega', phonetic: 'en kol-LEH-gah', stage: 2, example: 'Min kollega hjälper mig när det är mycket att göra.' },
  { id: 'schema', swedish: 'ett schema', phonetic: 'et SHAY-mah', stage: 2, example: 'Nästa vecka får vi vårt nya arbetsschema.' },
  { id: 'mote', swedish: 'ett möte', phonetic: 'et MUH-teh', stage: 2, example: 'Vi har ett viktigt möte på måndag förmiddag.' },
  { id: 'kontrakt', swedish: 'ett kontrakt', phonetic: 'et kon-TRAHKT', stage: 3, example: 'Läs alltid igenom hela kontraktet innan du skriver under.' },
  { id: 'brev', swedish: 'ett brev', phonetic: 'et BREHV', stage: 3, example: 'Jag fick ett brev från Skatteverket i brevlådan.' },
  { id: 'sprak', swedish: 'ett språk', phonetic: 'et SPROHK', stage: 3, example: 'Att lära sig ett nytt språk tar tid och övning.' },
  { id: 'nyheter', swedish: 'nyheter', phonetic: 'NYY-heh-ter', stage: 3, example: 'Jag lyssnar på nyheter på lätt svenska varje morgon.' },
  { id: 'framtid', swedish: 'en framtid', phonetic: 'en FRAHM-teed', stage: 3, example: 'Med godkänd SFI D får du en ljusare framtid i Sverige.' },
  { id: 'trots_att', swedish: 'trots att', phonetic: 'trots aht', stage: 3, example: 'Trots att det regnade mycket gick hon till skolan.' },
  { id: 'sammanfattningsvis', swedish: 'sammanfattningsvis', phonetic: 'sahm-mahn-FAHT-nings-vees', stage: 3, example: 'Sammanfattningsvis anser jag att språket är nyckeln.' },
  // Pro Civic, Work & Preposition Vocabulary (51–80)
  { id: 'vanner', swedish: 'en vän / vänner', phonetic: 'en VEN / VEN-ner', stage: 1, example: 'Jag träffar mina vänner på biblioteket.' },
  { id: 'mat', swedish: 'mat', phonetic: 'MAHT', stage: 1, example: 'Vi lagar god mat tillsammans varje kväll.' },
  { id: 'vatten', swedish: 'vatten', phonetic: 'VAHT-ten', stage: 1, example: 'Kan jag få ett glas kallt vatten, tack?' },
  { id: 'nyckel', swedish: 'en nyckel', phonetic: 'en NYK-kel', stage: 1, example: 'Glöm inte din lägenhetsnyckel på bordet.' },
  { id: 'klader', swedish: 'kläder', phonetic: 'KLEH-der', stage: 1, example: 'Barnen behöver varma kläder i november.' },
  { id: 'telefon', swedish: 'en telefon', phonetic: 'en teh-leh-FOHN', stage: 1, example: 'Ring till vårdcentralen på telefon 1177.' },
  { id: 'stad', swedish: 'en stad', phonetic: 'en STAHD', stage: 1, example: 'Uppsala är en gammal och vacker stad.' },
  { id: 'land', swedish: 'ett land', phonetic: 'et LAHND', stage: 1, example: 'Sverige är ett land i norra Europa.' },
  { id: 'granne', swedish: 'en granne', phonetic: 'en GRAHN-neh', stage: 2, example: 'En bra granne hälsar vänligt i trapphuset.' },
  { id: 'tvattstuga', swedish: 'en tvättstuga', phonetic: 'en TVET-stuu-gah', stage: 2, example: 'Kom ihåg att rengöra torktumlaren i tvättstugan.' },
  { id: 'hyra', swedish: 'en hyra', phonetic: 'en HYY-rah', stage: 2, example: 'Hyran ska betalas den sista dagen i månaden.' },
  { id: 'rakning', swedish: 'en räkning', phonetic: 'en REHK-ning', stage: 2, example: 'Många betalar varje räkning via sin bankapp.' },
  { id: 'bankkonto', swedish: 'ett bankkonto', phonetic: 'et BAHNK-kon-toh', stage: 2, example: 'Lönen betalas direkt till ditt bankkonto.' },
  { id: 'forsakring', swedish: 'en försäkring', phonetic: 'en fur-SEH-kring', stage: 2, example: 'Alla borde ha en hemförsäkring i sin lägenhet.' },
  { id: 'fika', swedish: 'att fika / en fika', phonetic: 'aht FEE-kah', stage: 2, example: 'På jobbet tar vi en gemensam fika klockan tio.' },
  { id: 'sjukhus', swedish: 'ett sjukhus', phonetic: 'et SHUUK-huus', stage: 2, example: 'Vid allvarliga olyckor åker man till sjukhuset.' },
  { id: 'lon', swedish: 'en lön', phonetic: 'en LUHN', stage: 2, example: 'Lönen kommer den tjugofemte varje månad.' },
  { id: 'semester', swedish: 'en semester', phonetic: 'en seh-MES-ter', stage: 2, example: 'I Sverige har man oftast fem veckors semester.' },
  { id: 'praktik', swedish: 'en praktik', phonetic: 'en prahk-TEEK', stage: 2, example: 'Praktik hjälper dig att få kontakter i arbetslivet.' },
  { id: 'erfarenhet', swedish: 'en erfarenhet', phonetic: 'en EHR-fah-ren-heet', stage: 3, example: 'Har du någon erfarenhet av lager eller butik?' },
  { id: 'kommun', swedish: 'en kommun', phonetic: 'en kom-MUUN', stage: 3, example: 'Kommunen ordnar SFI, skolor och återvinning.' },
  { id: 'myndighet', swedish: 'en myndighet', phonetic: 'en MYN-dig-heet', stage: 3, example: 'Skatteverket är en viktig svensk myndighet.' },
  { id: 'medborgarskap', swedish: 'ett medborgarskap', phonetic: 'et MEHD-bor-yar-skahp', stage: 3, example: 'Godkänd SFI D hjälper inför ansökan om medborgarskap.' },
  { id: 'lag', swedish: 'en lag', phonetic: 'en LAHG', stage: 3, example: 'I Sverige gäller samma lag för alla människor.' },
  { id: 'demokrati', swedish: 'en demokrati', phonetic: 'en deh-mo-krah-TEE', stage: 3, example: 'I en demokrati får medborgarna rösta i fria val.' },
  { id: 'rattighet', swedish: 'en rättighet', phonetic: 'en RET-tig-heet', stage: 3, example: 'Varje anställd har rättigheter enligt kollektivavtal.' },
  { id: 'skyldighet', swedish: 'en skyldighet', phonetic: 'en SHYL-dig-heet', stage: 3, example: 'Vi har en skyldighet att följa reglerna i huset.' },
  { id: 'for_det_forsta', swedish: 'för det första', phonetic: 'fur deh FUR-stah', stage: 3, example: 'För det första är språket viktigt för tryggheten.' },
  { id: 'a_andra_sidan', swedish: 'å andra sidan', phonetic: 'oh AHN-drah SEE-dahn', stage: 3, example: 'Å andra sidan kan det ta tid att hitta rätt jobb.' },
  { id: 'enligt', swedish: 'enligt', phonetic: 'EHN-ligt', stage: 3, example: 'Enligt reglerna ska man sortera matavfall separat.' },
];

export const DAY1_SOUNDS = [
  { id: 'snd-aa', letter: 'Å / å', sample: 'år, åtta, gå', phonetic: 'OH (like "or" without r)', tip: 'Round your lips cleanly: år (year), gå (walk).' },
  { id: 'snd-ae', letter: 'Ä / ä', sample: 'äta, lägenhet, där', phonetic: 'EH (like "air" / "bed")', tip: 'Open mouth slightly: äta (eat), där (there).' },
  { id: 'snd-oe', letter: 'Ö / ö', sample: 'öl, öppen, förstår', phonetic: 'UH (round lips, say "eh")', tip: 'Shape lips for "o" while saying "e": öppen (open).' },
  { id: 'snd-sj', letter: 'SJ / SKJ', sample: 'sjuk, skola, sju', phonetic: '[ɧ] soft breathy "hw-sh"', tip: 'Unique Swedish sound: sjuk (sick), sju (seven).' },
  { id: 'snd-tj', letter: 'TJ / K(e,i,y)', sample: 'tjugo, kök, köpa', phonetic: 'soft "sh" (tongue up)', tip: 'K before e, i, y, ä, ö sounds soft like "sh": kök (kitchen).' },
];

export const DAY1_NUMBERS = [
  { id: 'num-0', digit: '0–5', swedish: 'noll, ett, två, tre, fyra, fem', phonetic: 'nol, et, tvoh, treh, FYY-rah, fem' },
  { id: 'num-6', digit: '6–10', swedish: 'sex, sju, åtta, nio, tio', phonetic: 'seks, shuu, OT-tah, NEE-oh, TEE-oh' },
  { id: 'num-20', digit: '11–20', swedish: 'elva, tolv, femton, tjugo', phonetic: 'EL-vah, tolv, FEM-ton, SHUU-goo' },
  { id: 'num-100', digit: '30–100', swedish: 'trettio, femtio, hundra', phonetic: 'TRET-tee, FEM-tee, HUN-drah' },
];

export const DAY1_DAYS = [
  { id: 'day-mon', swedish: 'måndag', en: 'Monday' },
  { id: 'day-tue', swedish: 'tisdag', en: 'Tuesday' },
  { id: 'day-wed', swedish: 'onsdag', en: 'Wednesday' },
  { id: 'day-thu', swedish: 'torsdag', en: 'Thursday' },
  { id: 'day-fri', swedish: 'fredag', en: 'Friday' },
  { id: 'day-wknd', swedish: 'lördag och söndag', en: 'Saturday & Sunday' },
];

export const SWEDISH_ALPHABET = [
  { letter: 'A', sample: 'apa', say: 'ah' },
  { letter: 'B', sample: 'bil', say: 'beh' },
  { letter: 'C', sample: 'cykel', say: 'seh' },
  { letter: 'D', sample: 'dag', say: 'deh' },
  { letter: 'E', sample: 'ek', say: 'eh' },
  { letter: 'F', sample: 'fisk', say: 'eff' },
  { letter: 'G', sample: 'gata', say: 'geh' },
  { letter: 'H', sample: 'hus', say: 'hoh' },
  { letter: 'I', sample: 'is', say: 'ee' },
  { letter: 'J', sample: 'jobb', say: 'yee' },
  { letter: 'K', sample: 'kaffe', say: 'koh' },
  { letter: 'L', sample: 'lampa', say: 'ell' },
  { letter: 'M', sample: 'mat', say: 'emm' },
  { letter: 'N', sample: 'namn', say: 'enn' },
  { letter: 'O', sample: 'ost', say: 'oo' },
  { letter: 'P', sample: 'pengar', say: 'peh' },
  { letter: 'Q', sample: 'quiz', say: 'kuu' },
  { letter: 'R', sample: 'rum', say: 'err' },
  { letter: 'S', sample: 'sol', say: 'ess' },
  { letter: 'T', sample: 'tid', say: 'teh' },
  { letter: 'U', sample: 'ut', say: 'uu' },
  { letter: 'V', sample: 'vän', say: 'veh' },
  { letter: 'W', sample: 'webb', say: 'dubbel-veh' },
  { letter: 'X', sample: 'x-ray', say: 'eks' },
  { letter: 'Y', sample: 'yrke', say: 'yy' },
  { letter: 'Z', sample: 'zon', say: 'seh-ta' },
  { letter: 'Å', sample: 'år', say: 'oh' },
  { letter: 'Ä', sample: 'äta', say: 'eh' },
  { letter: 'Ö', sample: 'öga', say: 'uh' },
];

export const PHONICS_RULES = [
  {
    id: 'ph-len',
    title: 'Long vs. Short Vowels (glas vs glass)',
    sample: 'glas, glass, tak, tack',
    tip: '1 consonant after a vowel = LONG vowel (glas = glass cup, tak = roof). 2 consonants = SHORT vowel (glass = ice cream, tack = thanks)!',
  },
  {
    id: 'ph-soft',
    title: 'Soft G & K before E, I, Y, Ä, Ö',
    sample: 'kök, gilla, skola, skina',
    tip: 'K before e/i/y/ä/ö sounds soft like "sh" (kök, kiosk). G before e/i/y/ä/ö sounds like "y" (gilla = like)!',
  },
];

export const SENTENCE_PUZZLES = [
  {
    id: 's1',
    words: ['Jag', 'heter', 'Nadia', 'och', 'jag', 'bor', 'i', 'Sverige.'],
    spoken: 'Jag heter Nadia och jag bor i Sverige.',
  },
  {
    id: 's2',
    words: ['Idag', 'jobbar', 'jag', 'i', 'Stockholm.'],
    spoken: 'Idag jobbar jag i Stockholm.',
  },
  {
    id: 's3',
    words: ['Ursäkta,', 'kan', 'du', 'tala', 'långsammare?'],
    spoken: 'Ursäkta, kan du tala långsammare?',
  },
  {
    id: 's4',
    words: ['På', 'måndag', 'börjar', 'jag', 'min', 'nya', 'kurs.'],
    spoken: 'På måndag börjar jag min nya kurs.',
  },
  {
    id: 's5',
    words: ['Igår', 'bokade', 'jag', 'en', 'tid', 'på', 'vårdcentralen.'],
    spoken: 'Igår bokade jag en tid på vårdcentralen.',
  },
  {
    id: 's6',
    words: ['Jag', 'läser', 'svenska', 'varje', 'dag', 'eftersom', 'jag', 'vill', 'klara', 'SFI D.'],
    spoken: 'Jag läser svenska varje dag eftersom jag vill klara SFI D.',
  },
  {
    id: 's7',
    words: ['Bussen', 'var', 'sen,', 'därför', 'kom', 'jag', 'sent', 'idag.'],
    spoken: 'Bussen var sen, därför kom jag sent idag.',
  },
  {
    id: 's8',
    words: ['Jag', 'stannar', 'hemma', 'eftersom', 'jag', 'inte', 'mår', 'bra.'],
    spoken: 'Jag stannar hemma eftersom jag inte mår bra.',
  },
  {
    id: 's9',
    words: ['På', 'vintern', 'snöar', 'det', 'mycket', 'i', 'Sverige.'],
    spoken: 'På vintern snöar det mycket i Sverige.',
  },
  {
    id: 's10',
    words: ['Efter', 'SFI', 'vill', 'jag', 'gärna', 'studera', 'på', 'Komvux.'],
    spoken: 'Efter SFI vill jag gärna studera på Komvux.',
  },
];

export const GRAMMAR_DRILLS = [
  {
    id: 'gd1',
    ruleKey: 'v2',
    prompt: 'Fyll i luckan med rätt ordföljd (V2): "Varje morgon ___ kaffe innan jag åker till SFI."',
    hint: 'Choose the right word order for: "Every morning I drink coffee before I go to SFI." (Verb must be #2!)',
    options: ['jag dricker', 'dricker jag', 'dricka jag', 'jag dricka'],
    correctIndex: 1,
    explain: '"Varje morgon" är på plats 1 (tid). Därför måste verbet "dricker" komma på plats 2, och subjektet "jag" på plats 3.',
  },
  {
    id: 'gd2',
    ruleKey: 'v2',
    prompt: 'Vilken mening är grammatiskt korrekt på svenska?',
    hint: 'Which sentence is correct for: "In Sweden one must sort trash." (Remember V2!)',
    options: [
      'I Sverige man måste sortera sopor.',
      'I Sverige måste man sortera sopor.',
      'Man i Sverige måste sortera sopor.',
      'Sortera sopor i Sverige man måste.',
    ],
    correctIndex: 1,
    explain: '"I Sverige" står först (plats 1). Direkt efter kommer hjälpverbet "måste" (plats 2).',
  },
  {
    id: 'gd3',
    ruleKey: 'enEtt',
    prompt: 'Välj rätt artikel: "Jag bor i ___ ny lägenhet, men jag har ___ litet kök."',
    hint: 'Pick "en" or "ett" for apartment (lägenhet) and small kitchen (litet kök).',
    options: ['en / en', 'ett / ett', 'en / ett', 'ett / en'],
    correctIndex: 2,
    explain: 'Det heter "en lägenhet" (en-ord) och "ett kök" (ett-ord, därför "ett litet kök").',
  },
  {
    id: 'gd4',
    ruleKey: 'tense',
    prompt: 'Välj rätt verbform: "Sedan 2023 ___ jag i Linköping." (fortfarande sant idag)',
    hint: 'Since 2023 I have lived in Linköping (and still live there today).',
    options: ['bodde', 'har bott', 'ska bo', 'bo'],
    correctIndex: 1,
    explain: 'När något började i dåtid och fortsätter nu använder svenskan perfekt: "har bott".',
  },
  {
    id: 'gd5',
    ruleKey: 'tense',
    prompt: 'Välj rätt bindeord för SFI D: "Jag kunde inte komma till lektionen ___ jag hade hög feber."',
    hint: 'I could not come to class ___ I had a high fever (because).',
    options: ['därför', 'eftersom', 'dessutom', 'trots'],
    correctIndex: 1,
    explain: '"eftersom" förklarar orsaken (because). Observera att "därför" betyder "therefore" och skulle vända orsak och verkan.',
  },
  {
    id: 'gd6',
    ruleKey: 'bisats',
    prompt: 'BIFF-regeln i bisats: "Han stannade hemma eftersom ___ till jobbet."',
    hint: 'Subclause word order: put "inte" BEFORE the finite verb!',
    options: ['han kunde inte gå', 'han inte kunde gå', 'inte han kunde gå', 'kunde han inte gå'],
    correctIndex: 1,
    explain: 'I en bisats (efter eftersom/att/när/om) kommer "inte" ALLTID före verbet: "...eftersom han INTE kunde gå".',
  },
  {
    id: 'gd7',
    ruleKey: 'enEtt',
    prompt: 'Välj rätt adjektivform: "Vi har köpt ett ___ bord och två ___ stolar." (stor)',
    hint: 'Ett-ord adds -t; plural adds -a.',
    options: ['stor / stor', 'stort / stora', 'stora / stort', 'stort / stor'],
    correctIndex: 1,
    explain: 'Ett bord -> ett stort bord. Två stolar (plural) -> två stora stolar.',
  },
  {
    id: 'gd8',
    ruleKey: 'possessive',
    prompt: 'Välj rätt ord (min/mitt/mina): "Jag glömde ___ nycklar och ___ busskort hemma."',
    hint: 'Plural nouns take "mina"; ett-words (ett busskort) take "mitt".',
    options: ['min / mitt', 'mina / mitt', 'mitt / mina', 'mina / min'],
    correctIndex: 1,
    explain: '"nycklar" är plural -> mina nycklar. "ett busskort" är ett-ord -> mitt busskort.',
  },
  {
    id: 'gd9',
    ruleKey: 'v2',
    prompt: 'V2 efter "därför": "Tåget var inställt; därför ___."',
    hint: 'After "därför", put the VERB first before "jag"!',
    options: ['jag fick ta bussen', 'fick jag ta bussen', 'bussen jag fick ta', 'jag tar fick bussen'],
    correctIndex: 1,
    explain: '"därför" inleder en huvudsats och då måste verbet "fick" stå på plats 2 före subjektet "jag".',
  },
  {
    id: 'gd10',
    ruleKey: 'passive',
    prompt: 'Passiv form på skyltar: "Biblioteket ___ klockan sju på kvällen." (stänga)',
    hint: 'Official notices add -s to show passive ("is closed").',
    options: ['stänger', 'stängs', 'stängde', 'stäng'],
    correctIndex: 1,
    explain: 'När något görs av någon/personalen på skyltar används passiv -s: "Biblioteket stängs".',
  },
  {
    id: 'gd11',
    ruleKey: 'sin',
    prompt: 'Välj rätt pronomen: "Nadia kör alltid ___ egen cykel till skolan." (en cykel)',
    hint: 'It belongs to Nadia (the subject of the sentence).',
    options: ['sin', 'sitt', 'hennes', 'hans'],
    correctIndex: 0,
    explain: 'Eftersom cykeln tillhör subjektet Nadia (och cykel är ett en-ord) heter det "sin".',
  },
  {
    id: 'gd12',
    ruleKey: 'modal',
    prompt: 'Hjälpverb (kan/vill/måste): "Efter kursen ska jag ___ på universitetet."',
    hint: 'After "ska", use infinitive WITHOUT "att".',
    options: ['studerar', 'att studera', 'studera', 'studerade'],
    correctIndex: 2,
    explain: 'Efter hjälpverb som "ska", "måste", "kan" och "vill" står verbet alltid i infinitiv utan "att": "ska studera".',
  },
  {
    id: 'gd13',
    ruleKey: 'prep',
    prompt: 'Rätt preposition: "Jag ska boka en tid ___ läkaren imorgon."',
    hint: 'With a person/clinic profession (läkaren, tandläkaren, frisören), use "hos".',
    options: ['i', 'hos', 'under', 'bredvid'],
    correctIndex: 1,
    explain: 'När man besöker en person/yrkesperson använder svenskan "hos": hos läkaren, hos frisören.',
  },
  {
    id: 'gd14',
    ruleKey: 'prep',
    prompt: 'Rätt tidspreposition: "Tåget avgår ___ tio minuter." (in the future)',
    hint: 'Future wait time uses "om" (in 10 minutes), NOT "i".',
    options: ['i', 'på', 'om', 'för'],
    correctIndex: 2,
    explain: '"om + tid" betyder framtid (in ten minutes). "i + tid" betyder hur länge något pågår (i två år).',
  },
  {
    id: 'gd15',
    ruleKey: 'comp',
    prompt: 'Komparation: "Att cykla till jobbet är ___ än att sitta i bilkö." (bra)',
    hint: 'Irregular comparative of "bra" (good -> better).',
    options: ['braare', 'bättre', 'bäst', 'godare'],
    correctIndex: 1,
    explain: 'Adjektivet "bra" har oregelbunden komparation: bra – bättre – bäst (och "än" efter bättre).',
  },
  {
    id: 'gd16',
    ruleKey: 'plural',
    prompt: 'Rätt pluralform: "I huset finns det tio nya ___." (en lägenhet)',
    hint: 'Nouns ending in -het always take -er in plural.',
    options: ['lägenhetar', 'lägenheter', 'lägenhetor', 'lägenhets'],
    correctIndex: 1,
    explain: 'Alla ord som slutar på -het (en lägenhet, en nyhet, en rättighet) är en-ord och får -er i plural: tio lägenheter.',
  },
  {
    id: 'gd17',
    ruleKey: 'biff',
    prompt: 'BIFF-regeln med "om": "Säg till ___ i tid till mötet imorgon."',
    hint: 'Put "inte" BEFORE the verb inside the subclause starting with "om".',
    options: ['om du hinner inte', 'om du inte hinner', 'om inte du hinner', 'hinner du om inte'],
    correctIndex: 1,
    explain: 'Efter subjunktionen "om" kommer "inte" före verbet: "...om du inte hinner".',
  },
  {
    id: 'gd18',
    ruleKey: 'reflexive',
    prompt: 'Reflexivt pronomen: "Barnen trivs bra och känner ___ trygga i skolan."',
    hint: '3rd person plural ("they feel...") uses "sig".',
    options: ['dem', 'sig', 'de', 'sin'],
    correctIndex: 1,
    explain: '"att känna sig" använder det reflexiva pronomenet "sig" för han/hon/den/det/man/de.',
  },
  {
    id: 'gd19',
    ruleKey: 'v2',
    prompt: 'Rätt ordföljd i fråga: "___ du i Sverige?"',
    hint: 'Question-word questions also put the VERB in position 2!',
    options: ['Hur länge har bott', 'Hur länge har du bott', 'Hur länge du har bott', 'Har hur länge du bott'],
    correctIndex: 1,
    explain: 'Frågefrasen "Hur länge" står på plats 1, hjälpverbet "har" på plats 2 och subjektet "du" på plats 3.',
  },
  {
    id: 'gd20',
    ruleKey: 'tense',
    prompt: 'Oregelbundet verb: "Igår ___ jag ett viktigt mejl till min chef." (skriva)',
    hint: 'Past tense (Preteritum) of "skriva" (write -> wrote).',
    options: ['skriver', 'skrivde', 'skrev', 'har skrivit'],
    correctIndex: 2,
    explain: 'Det oregelbundna verbet "skriva" böjs: skriva – skriver – skrev – har skrivit.',
  },
];

export const READING_TASKS = [
  {
    id: 'read-0a',
    level: 'SFI A–B',
    topic: 'Signs & Hours',
    title: 'Skylt utanför Solbackens Bibliotek & Apotek',
    passage: `SOLBACKENS BIBLIOTEK
Öppettider:
Måndag – Fredag: 09.00 – 18.00
Lördag: 10.00 – 14.00
Söndag: Stängt

Språkcafé varje tisdag klockan 16.00! Gratis kaffe och te. Alla nybörjare är välkomna.

APOTEKET BREVID
Öppet alla dagar 08.30 – 20.00.
Tryck på knappen för att ta en nummerlapp.`,
    questions: [
      {
        id: 'r0aq1',
        question: 'Vilken dag är biblioteket stängt?',
        options: ['Lördag', 'Söndag', 'Tisdag'],
        correctIndex: 1,
        explanation: 'Skylten visar "Söndag: Stängt".',
      },
      {
        id: 'r0aq2',
        question: 'Vad kan man göra på biblioteket varje tisdag klockan fyra?',
        options: ['Köpa medicin', 'Gå på gratis språkcafé', 'Lämna bilnycklar'],
        correctIndex: 1,
        explanation: 'Det står "Språkcafé varje tisdag klockan 16.00! Gratis kaffe och te."',
      },
    ],
  },
  {
    id: 'read-0b',
    level: 'SFI B',
    topic: 'Receipt & SMS',
    title: 'Kvitto från Matbutiken & SMS från skolan',
    passage: `KVITTO — GRÖNA LIVS
2 liter mjölk .......... 28,00 kr
1 bröd ................ 32,00 kr
Äpplen 1 kg ........... 25,00 kr
Summa att betala ...... 85,00 kr
Betalat med kort. Tack för besöket!

SMS FRÅN SFI:
Hej! På fredag har vi ingen vanlig lektion i klassrummet. Vi träffas utanför Stadshuset klockan 09.30 för en kort promenad i centrum. Ta med varma kläder! / Läraren Eva`,
    questions: [
      {
        id: 'r0bq1',
        question: 'Hur mycket kostade allt tillsammans i matbutiken?',
        options: ['28 kronor', '57 kronor', '85 kronor'],
        correctIndex: 2,
        explanation: '"Summa att betala ...... 85,00 kr".',
      },
      {
        id: 'r0bq2',
        question: 'Var ska eleverna träffas på fredag klockan 09.30?',
        options: ['I klassrummet', 'Utanför Stadshuset', 'I matbutiken'],
        correctIndex: 1,
        explanation: 'Läraren Eva skriver: "Vi träffas utanför Stadshuset klockan 09.30".',
      },
    ],
  },
  {
    id: 'read-1',
    level: 'SFI B–C',
    topic: 'Housing & Neighbors',
    title: 'Meddelande i trapphuset: Nytt bokningssystem i tvättstugan',
    passage: `Hej alla hyresgäster på Björkvägen 14!

Från och med måndag den 15 november byter vi till ett digitalt bokningssystem för tvättstugan. Den gamla tavlan med låscylindrar i källaren tas bort på söndag kväll.

För att boka en tvättid använder du ditt lägenhetsnummer och en personlig kod som skickas till din brevlåda denna vecka. Du kan boka via skärmen utanför tvättstugan eller på vår hemsida. Varje hushåll får boka högst två tider per vecka, och varje pass är tre timmar långt.

Kom ihåg att städa efter dig: torka av maskinerna, rengör luddfiltret i torktumlaren och stäng av lampan när du är klar. Om du inte börjar tvätta inom 30 minuter efter att din tid har börjat kan en granne ta över tiden.

Har du frågor? Kontakta fastighetsskötaren på telefon 010-445 88 12 mellan klockan 08.00 och 11.00 på vardagar.

Vänliga hälsningar,
Fastighetsbolaget Nordhem`,
    questions: [
      {
        id: 'r1q1',
        question: 'Hur ska hyresgästerna boka tvättid efter den 15 november?',
        options: [
          'Med den gamla låscylindern på tavlan i källaren',
          'Digitalt med lägenhetsnummer och en personlig kod',
          'Genom att ringa fastighetsskötaren varje gång',
        ],
        correctIndex: 1,
        explanation: 'Texten säger: "använder du ditt lägenhetsnummer och en personlig kod... via skärmen eller på vår hemsida."',
      },
      {
        id: 'r1q2',
        question: 'Vad händer om du kommer 40 minuter sent till din bokade tvättid?',
        options: [
          'Du får betala en avgift till fastighetsbolaget',
          'Tvättstugan låses hela dagen',
          'En annan granne har rätt att använda tiden',
        ],
        correctIndex: 2,
        explanation: 'Efter 30 minuter kan en granne ta över tiden.',
      },
      {
        id: 'r1q3',
        question: 'När svarar fastighetsskötaren i telefon?',
        options: [
          'Måndag till fredag kl. 08.00–11.00',
          'Alla dagar inklusive söndag kväll',
          'Endast kl. 15.00–18.00',
        ],
        correctIndex: 0,
        explanation: '"mellan klockan 08.00 och 11.00 på vardagar" betyder måndag–fredag.',
      },
    ],
  },
  {
    id: 'read-2',
    level: 'SFI C–D',
    topic: 'Work & Schedule',
    title: 'Internt mejl: Förändrade rutiner på lagret inför vintern',
    passage: `Ämne: Viktig information om arbetstider och säkerhet i december

Hej alla kollegor!

December är årets mest intensiva månad för vårt lager, eftersom många kunder handlar inför helgerna. Därför behöver vi göra några tillfälliga ändringar mellan den 1 och 23 december.

För det första öppnar morgonpasset 30 minuter tidigare än vanligt, alltså klockan 06.30 istället för 07.00. Eftermiddagspasset behåller samma tider som tidigare (13.00–21.30). Alla som jobbar morgonpass får en extra rast på 15 minuter klockan 09.00, och företaget bjuder på frukostmacka och kaffe i fikarummet varje fredag.

För det andra vill jag påminna om att skyddsskor alltid måste användas inne i lastzonen. Nya reflexvästar finns att hämta i receptionen från och med imorgon.

Om du behöver byta pass med en kollega måste du meddela mig via mejl senast tre dagar i förväg, så att schemat blir rätt i personalsystemet. Sjukanmälan görs som vanligt före klockan 06.00 via telefonjouren.

Tack för ert fina arbete!
Hälsningar,
Karin Lindström, Lagerchef`,
    questions: [
      {
        id: 'r2q1',
        question: 'Varför ändras schemat under december månad?',
        options: [
          'För att lagret ska byggas om',
          'Eftersom företaget får många beställningar inför helgerna',
          'För att flera kollegor har slutat',
        ],
        correctIndex: 1,
        explanation: '"eftersom många kunder handlar inför helgerna" förklarar orsaken.',
      },
      {
        id: 'r2q2',
        question: 'Vilken tid börjar morgonpasset mellan 1 och 23 december?',
        options: ['06.00', '06.30', '07.00'],
        correctIndex: 1,
        explanation: 'Morgonpasset öppnar 06.30 istället för 07.00. (06.00 är bara deadline för sjukanmälan.)',
      },
      {
        id: 'r2q3',
        question: 'Vad måste du göra om du vill byta arbetspass med en kollega?',
        options: [
          'Ringa telefonjouren samma morgon',
          'Skriva på en lista i fikarummet',
          'Mejla chefen minst tre dagar innan',
        ],
        correctIndex: 2,
        explanation: 'Chefen skriver: "meddela mig via mejl senast tre dagar i förväg".',
      },
    ],
  },
  {
    id: 'read-3',
    level: 'SFI D',
    topic: 'Society & Environment',
    title: 'Debattartikel: Ska bussen bli gratis i vår kommun?',
    passage: `Varje morgon står hundratals bilar stilla i kö på väg in mot centrum. Samtidigt säger allt fler invånare att priset på ett månadskort i kollektivtrafiken har blivit för högt, särskilt för familjer med låg inkomst, studerande och pensionärer.

En grupp politiker föreslår nu ett försök med avgiftsfria bussar inom kommunen under ett år. Deras huvudargument är att fler människor skulle lämna bilen hemma. Det skulle minska både avgaserna och trängseln på gatorna. Dessutom skulle personer som studerar på SFI eller söker arbete få lättare att ta sig till skola och praktikplatser utan att oroa sig för dyra biljetter.

Kritikerna håller dock inte med. De menar att "gratis" kollektivtrafik ändå måste betalas via kommunalskatten. Om pengarna läggs på gratis biljetter riskerar kommunen att få mindre resurser till skolor och äldreomsorg. En annan oro är att bussarna kan bli överfulla om kommunen inte samtidigt köper in fler fordon och anställer fler chaufförer.

Kanske finns en kompromiss? Istället för helt gratis resor för alla skulle kommunen kunna sänka priset kraftigt för ungdomar, SFI-elever och äldre, samtidigt som turtätheten förbättras i ytterområdena.`,
    questions: [
      {
        id: 'r3q1',
        question: 'Vilka två fördelar nämner artikeln med avgiftsfria bussar?',
        options: [
          'Lägre kommunalskatt och färre chaufförer',
          'Mindre luftföroreningar/köer och lättare för studerande att resa',
          'Snabbare bilvägar och gratis parkering i centrum',
        ],
        correctIndex: 1,
        explanation: 'Texten nämner att utsläpp och trängsel minskar, samt att studerande och arbetssökande får lättare att resa.',
      },
      {
        id: 'r3q2',
        question: 'Varför är vissa kritiker tveksamma till förslaget?',
        options: [
          'De tror att bussarna blir smutsiga',
          'De menar att skattepengar kan behövas till skola och äldreomsorg istället',
          'De vill förbjuda bussar helt i centrum',
        ],
        correctIndex: 1,
        explanation: 'Kritikerna pekar på att pengarna tas från kommunalskatten som även går till skolor och äldreomsorg.',
      },
      {
        id: 'r3q3',
        question: 'Vad föreslår skribenten som en möjlig kompromiss i sista stycket?',
        options: [
          'Att införa billigare biljetter för vissa grupper och bättre busstider i ytterområden',
          'Att bara tillåta elbilar i centrum',
          'Att höja priset på månadskort för alla',
        ],
        correctIndex: 0,
        explanation: 'Sista stycket föreslår kraftigt sänkt pris för ungdomar, SFI-elever och äldre samt bättre turtäthet.',
      },
    ],
  },
  {
    id: 'read-4',
    level: 'SFI D',
    topic: 'Work Rights & Culture',
    title: 'Guide: Vad gäller när du börjar ett nytt jobb i Sverige?',
    passage: `Att börja en ny anställning i Sverige innebär ofta nya ord och regler. De första sex månaderna är det vanligt att ha en så kallad provanställning. Under den tiden får både du och arbetsgivaren se hur arbetet fungerar. Om allt går bra övergår anställningen automatiskt till en tillsvidareanställning, som många kallar fast jobb.

Innan du börjar ska du alltid få ett skriftligt anställningsavtal. Där står det bland annat vilken lön du får, hur många timmar du ska arbeta varje vecka och hur lång uppsägningstid som gäller. Det är viktigt att läsa avtalet noggrant innan du skriver under.

På många svenska arbetsplatser finns också ett fackförbund och ett skyddsombud. Fackförbundet kan ge råd om lön och rättigheter, medan skyddsombudet kontrollerar att arbetsmiljön är säker. Dessutom förväntas du som anställd säga till i tid om du blir sjuk eller behöver VAB, alltså vara hemma med ett sjukt barn.`,
    questions: [
      {
        id: 'r4q1',
        question: 'Vad händer oftast efter en sex månaders provanställning om allt fungerar bra?',
        options: [
          'Man måste söka om jobbet på nytt',
          'Anställningen blir en tillsvidareanställning (fast jobb)',
          'Man får automatiskt dubbla semesterdagar',
        ],
        correctIndex: 1,
        explanation: 'Texten förklarar att provanställningen övergår automatiskt till en tillsvidareanställning.',
      },
      {
        id: 'r4q2',
        question: 'Vem på arbetsplatsen ansvarar särskilt för säkerhet och arbetsmiljö?',
        options: ['Skyddsombudet', 'Bankkontoret', 'Skatteverket'],
        correctIndex: 0,
        explanation: 'Texten säger: "skyddsombudet kontrollerar att arbetsmiljön är säker."',
      },
      {
        id: 'r4q3',
        question: 'Vad betyder "VAB" enligt texten?',
        options: [
          'Att arbeta extra på helgen',
          'Att vara hemma från jobbet med ett sjukt barn',
          'Att byta arbetsschema med en kollega',
        ],
        correctIndex: 1,
        explanation: '"VAB, alltså vara hemma med ett sjukt barn."',
      },
    ],
  },
  {
    id: 'read-5',
    level: 'SFI C–D',
    topic: 'School & Family',
    title: 'Inbjudan till utvecklingssamtal i skolan',
    passage: `Hej vårdnadshavare i klass 4B!

Nu är det dags för terminens utvecklingssamtal. Under samtalet träffar du som förälder klassläraren tillsammans med ditt barn i cirka 25 minuter. Vi pratar om hur barnet trivs i skolan, hur det går i ämnena och vad vi kan träna extra på framöver.

Samtalen hålls i klassrum 12 på plan 2 mellan den 10 och 19 mars. Du bokar en tid via skolans digitala plattform senast nu på fredag. Om du behöver en tolk måste du kryssa i rutan "Tolk" vid bokningen, så ordnar skolan det kostnadsfritt.

Om tiden inte passar kan du mejla mig direkt så försöker vi hitta en annan lösning.

Vänliga hälsningar,
Maria Bergström, Klasslärare`,
    questions: [
      {
        id: 'r5q1',
        question: 'Vilka deltar på utvecklingssamtalet?',
        options: [
          'Bara föräldern och rektorn',
          'Föräldern, barnet och klassläraren',
          'Hela klassen samtidigt',
        ],
        correctIndex: 1,
        explanation: '"träffar du som förälder klassläraren tillsammans med ditt barn".',
      },
      {
        id: 'r5q2',
        question: 'Vad ska du göra om du behöver tolk till samtalet?',
        options: [
          'Betala själv och ta med en vän',
          'Kryssa i rutan "Tolk" när du bokar tiden',
          'Ringa skolsköterskan',
        ],
        correctIndex: 1,
        explanation: 'Skolan ordnar tolk kostnadsfritt om du kryssar i rutan "Tolk" vid bokningen.',
      },
    ],
  },
  {
    id: 'read-6',
    level: 'SFI D',
    topic: 'Digital Sweden & Banking',
    title: 'Säkerhet på nätet: Så skyddar du ditt BankID',
    passage: `I Sverige använder nästan alla BankID för att logga in hos myndigheter, betala räkningar och boka vård. Eftersom BankID är lika viktigt som ett pass eller en nyckel till ditt bankkonto försöker bedragare ibland lura människor via telefon eller SMS.

En viktig regel är att aldrig använda ditt BankID om någon ringer och säger att du måste "stoppa ett lån" eller "flytta pengar till ett säkert konto". Banken och polisen ber dig aldrig att logga in med BankID när de ringer upp dig.

Om du får ett misstänkt SMS med en länk ska du inte klicka på länken. Gå istället själv till bankens riktiga webbplats eller app. Misstänker du bedrägeri ska du omedelbart ringa din bank för att spärra ditt kort och ditt BankID.`,
    questions: [
      {
        id: 'r6q1',
        question: 'Vad säger artikeln om när någon ringer och ber dig använda BankID för att flytta pengar?',
        options: [
          'Det är ett vanligt försök till bedrägeri — gör det aldrig',
          'Man ska logga in snabbt så att polisen kan hjälpa',
          'Man måste skriva sin pinkod i ett SMS',
        ],
        correctIndex: 0,
        explanation: 'Banken och polisen ber aldrig att du loggar in med BankID när de ringer upp.',
      },
      {
        id: 'r6q2',
        question: 'Vad ska du göra om du tror att någon försöker lura dig?',
        options: [
          'Klicka på länken i SMS:et och kontrollera',
          'Ringa banken direkt för att spärra kort och BankID',
          'Vänta till nästa månad',
        ],
        correctIndex: 1,
        explanation: 'Sista meningen: "ringa din bank för att spärra ditt kort och ditt BankID."',
      },
    ],
  },
];

export const LISTENING_TASKS = [
  {
    id: 'listen-1',
    level: 'SFI B–C',
    topic: 'Healthcare Phone Menu',
    title: 'Telefonsvarare på Solbackens Vårdcentral',
    script: `Välkommen till Solbackens vårdcentral. Alla våra sköterskor sitter just nu i samtal, men vi ringer upp dig så snart vi kan.
Vill du boka eller avboka en tid hos läkare eller sjuksköterska? Tryck 1.
Vill du förnya ett recept? Tryck 2.
För rådgivning vid akuta besvär dygnet runt, ring 1177.
Om du vill att vi ringer upp dig, knappa in ditt personnummer följt av fyrkant. Vår telefonlinje för återuppringning är öppen måndag till fredag mellan klockan åtta och sexton.`,
    questions: [
      {
        id: 'l1q1',
        question: 'Vilken siffra ska du trycka om du behöver nytt recept på medicin?',
        options: ['Tryck 1', 'Tryck 2', 'Ring 1177'],
        correctIndex: 1,
      },
      {
        id: 'l1q2',
        question: 'Vad ska du göra för att vårdcentralen ska ringa upp dig?',
        options: [
          'Vänta i luren i tio minuter',
          'Skicka ett brev till receptionen',
          'Knappa in ditt personnummer och fyrkant',
        ],
        correctIndex: 2,
      },
    ],
  },
  {
    id: 'listen-2',
    level: 'SFI C–D',
    topic: 'Public Transport Announcement',
    title: 'Utrop på Centralstationen',
    script: `Uppmärksamhet resenärer! Detta är ett meddelande angående pendeltåg 41 mot Uppsala.
På grund av ett signalfel norr om stationen är tåget cirka femton minuter försenat.
Observera också spårändringen: tåget avgår idag från spår 7 istället för spår 3.
Vi ber er att gå ner till plattform 7 och visa hänsyn vid påstigningen. Resenärer med byte i Märsta rekommenderas att kontrollera avgångstavlan innan de byter tåg.`,
    questions: [
      {
        id: 'l2q1',
        question: 'Varför är tåget mot Uppsala försenat?',
        options: ['På grund av snöoväder', 'På grund av ett signalfel', 'För att föraren är sjuk'],
        correctIndex: 1,
      },
      {
        id: 'l2q2',
        question: 'Från vilket spår går tåget idag?',
        options: ['Spår 3', 'Spår 7', 'Spår 15'],
        correctIndex: 1,
      },
    ],
  },
  {
    id: 'listen-3',
    level: 'SFI D',
    topic: 'Education & Exam Preparation',
    title: 'Röstmeddelande från SFI-läraren',
    script: `Hej! Det är Anders, din lärare på SFI kurs D. Jag ringer för att påminna om att vi har övning inför det muntliga provet på torsdag klockan tio i sal B204.
Du kommer att prata i par med en annan elev i ungefär femton minuter. Ni får ett samtalskort med ett tema från vardagslivet, till exempel boende, miljö eller arbete.
Det viktigaste är inte att prata helt utan fel, utan att du lyssnar på din partner, ställer följdfrågor och kan förklara varför du tycker som du gör.
Om du inte kan komma på torsdag måste du mejla mig senast imorgon eftermiddag. Vi ses i skolan!`,
    questions: [
      {
        id: 'l3q1',
        question: 'Hur länge varar den muntliga övningen på torsdag?',
        options: ['Ungefär 5 minuter', 'Ungefär 15 minuter', 'Ungefär 45 minuter'],
        correctIndex: 1,
      },
      {
        id: 'l3q2',
        question: 'Vad säger läraren är viktigast under det muntliga samtalet?',
        options: [
          'Att aldrig göra något grammatikfel',
          'Att prata så snabbt som möjligt',
          'Att lyssna på partnern, ställa frågor och motivera sin åsikt',
        ],
        correctIndex: 2,
      },
    ],
  },
  {
    id: 'listen-4',
    level: 'SFI D',
    topic: 'Career Counseling',
    title: 'Samtal med studie- och yrkesvägledare (SYV)',
    script: `Hej och välkommen in! Jag heter Lena och arbetar som studie- och yrkesvägledare här på skolan.
Jag ser att du snart är klar med SFI kurs D. Efter D finns flera bra vägar vidare.
Om du vill börja arbeta snabbt kan du välja en yrkesutbildning på Komvux, till exempel till undersköterska, elektriker eller barnskötare. Där kombinerar du svenska som andraspråk med yrkeskurser och praktik.
Vill du däremot läsa vidare på universitetet behöver du först läsa svenska som andraspråk på grundläggande och gymnasial nivå.
Boka gärna ett individuellt samtal nästa vecka, så gör vi en tydlig studieplan utifrån din tidigare utbildning.`,
    questions: [
      {
        id: 'l4q1',
        question: 'Vad rekommenderar Lena för den som vill komma ut i arbete snabbt?',
        options: [
          'Att vänta fem år innan man studerar',
          'En yrkesutbildning på Komvux med yrkeskurser och praktik',
          'Att bara läsa matte på kvällen',
        ],
        correctIndex: 1,
      },
      {
        id: 'l4q2',
        question: 'Vad behöver man läsa först om målet är universitetet?',
        options: [
          'Svenska som andraspråk på grundläggande och gymnasial nivå',
          'Endast SFI kurs B',
          'En kurs i bilkörning',
        ],
        correctIndex: 0,
      },
    ],
  },
  {
    id: 'listen-5',
    level: 'SFI B–C',
    topic: 'Pharmacy Advice',
    title: 'På apoteket: Råd vid förkylning',
    script: `Hej, välkommen till apoteket! Vad kan jag hjälpa dig med?
Jag ser att du är förkyld och har täppt näsa. Den här nässprayen hjälper snabbt, men kom ihåg att man inte ska använda den i mer än tio dagar i sträck.
Har du feber eller ont i kroppen kan du ta värktabletter vid behov. Glöm inte att dricka mycket vatten och vila. Om besvären inte blir bättre inom en vecka bör du kontakta din vårdcentral.`,
    questions: [
      {
        id: 'l5q1',
        question: 'Hur länge får man använda nässprayen högst i sträck?',
        options: ['Två dagar', 'Tio dagar', 'En månad'],
        correctIndex: 1,
      },
      {
        id: 'l5q2',
        question: 'När bör man kontakta vårdcentralen enligt apotekaren?',
        options: [
          'Om man inte blir bättre inom en vecka',
          'Redan efter två timmar',
          'Endast på söndagar',
        ],
        correctIndex: 0,
      },
    ],
  },
  {
    id: 'listen-6',
    level: 'SFI D',
    topic: 'Customer Service Call',
    title: 'Kundservice: Avbrott på bredbandet',
    script: `Hej, du pratar med Kundservice på NordFiber. Just nu har vi tyvärr ett tekniskt fel i området kring Östra station, vilket gör att internet inte fungerar som det ska.
Våra tekniker arbetar redan med att laga felet, och uppkopplingen beräknas komma tillbaka klockan sjutton idag.
Du behöver inte starta om routern flera gånger. Som kompensation drar vi automatiskt av femtio kronor på nästa månads faktura. Tack för ditt tålamod!`,
    questions: [
      {
        id: 'l6q1',
        question: 'När tror teknikerna att internet fungerar igen?',
        options: ['Klockan tolv', 'Klockan sjutton (17.00)', 'Nästa måndag'],
        correctIndex: 1,
      },
      {
        id: 'l6q2',
        question: 'Vad får kunden som kompensation för felet?',
        options: [
          'En ny router gratis',
          '50 kronor rabatt på nästa faktura',
          'Gratis mobiltelefon',
        ],
        correctIndex: 1,
      },
    ],
  },
];

export const WRITING_TASKS = [
  {
    id: 'write-0',
    level: 'Steg 0 (Beginner) — 4–5 meningar',
    title: 'Berätta om dig själv på enkel svenska',
    scenario:
      'Börja enkelt! Skriv 4 till 5 korta meningar om vem du är, var du bor, hur länge du har bott i Sverige och vad du tycker om att göra.',
    instructions: [
      'Skriv ditt namn (Jag heter...).',
      'Berätta var du bor idag (Jag bor i...).',
      'Berätta hur länge du har bott i Sverige eller vad du studerar.',
      'Skriv en sak du gillar att göra på fritiden (På fritiden gillar jag att...).',
    ],
    targetWords: 30,
    starterChips: [
      'Hej! Jag heter...',
      'Jag kommer från...',
      'Jag bor i...',
      'Jag studerar svenska på SFI.',
      'På fritiden gillar jag att...',
    ],
    modelAnswer: `Hej! Jag heter Nadia och jag kommer från Syrien. Jag bor i en lägenhet i Uppsala sedan fyra år tillbaka. Just nu studerar jag svenska på SFI eftersom jag vill arbeta inom vården. På fritiden gillar jag att laga mat och promenera med min familj.`,
    modelNotes:
      'Perfect beginner foundation! Short, clear V2 sentences + one "eftersom" connector gets you ready for SFI B/C/D.',
  },
  {
    id: 'write-0b',
    level: 'SFI B — SMS till läraren',
    title: 'Sjukanmälan till din SFI-lärare',
    scenario:
      'Du vaknar på morgonen med feber och hosta och kan inte gå till SFI-lektionen idag. Skriv ett kort och trevligt SMS eller meddelande till din lärare.',
    instructions: [
      'Hälsa på läraren (Hej [Namn]!).',
      'Säg vad du heter och varför du inte kan komma idag.',
      'Berätta när du tror att du kommer tillbaka.',
      'Avsluta trevligt med ditt namn.',
    ],
    targetWords: 25,
    starterChips: [
      'Hej lärare!',
      'Jag heter...',
      'Jag är sjuk idag och har feber.',
      'Tyvärr kan jag inte komma till skolan.',
      'Jag kommer tillbaka på...',
      'Hälsningar,',
    ],
    modelAnswer: `Hej Maria! Jag heter Omar i grupp B2. Tyvärr är jag sjuk idag och har hög feber, så jag kan inte komma till lektionen. Jag stannar hemma och vilar och hoppas komma tillbaka på torsdag. Hälsningar, Omar`,
    modelNotes:
      'Passes SFI B cleanly: Polite greeting, clear reason ("sjuk / feber"), when you will return, and V2 order ("Tyvärr är jag...").',
  },
  {
    id: 'write-0c',
    level: 'SFI C — Mejl till en vän',
    title: 'Svara på en väns inbjudan till helgen',
    scenario:
      'Din vän Sara har bjudit in dig på fika på lördag eftermiddag. Skriv ett trevligt svar där du tackar, berättar om du kan komma och föreslår tid eller plats.',
    instructions: [
      'Hälsa glatt och tacka för inbjudan.',
      'Berätta om du kan komma på lördag eller om du föreslår söndag.',
      'Fråga hur Sara mår eller vad ni kan göra tillsammans.',
      'Avsluta varmt till en vän (Kram / Vi ses).',
    ],
    targetWords: 50,
    starterChips: [
      'Hej Sara!',
      'Tack så mycket för din inbjudan!',
      'På lördag kan jag tyvärr inte, men...',
      'Det skulle vara jätteroligt att ses!',
      'Hur mår du annars?',
      'Vi ses på lördag! Kram,',
    ],
    modelAnswer: `Hej Sara!

Tack så mycket för inbjudan! Det ska bli jätteroligt att träffas och fika tillsammans.

På lördag förmiddag måste jag handla mat med min familj, men klockan två på eftermiddagen är jag helt ledig. Passar det om vi ses på kaféet nära stationen då?

Hur mår du annars den här veckan? Jag ser fram emot att prata med dig!

Vi ses snart! Kram,
Nadia`,
    modelNotes:
      'Great SFI C informal style: Warm tone, natural paragraphs, answers every point, and invites the friend to reply.',
  },
  {
    id: 'write-1',
    level: 'SFI D — Formellt mejl',
    title: 'Mejl till hyresvärden om ett problem i lägenheten',
    scenario:
      'Du bor i en hyreslägenhet. Sedan tre dagar tillbaka fungerar inte elementet i ditt sovrum, och det är väldigt kallt inomhus. Dessutom droppar det lite vatten från kranen i badrummet.',
    instructions: [
      'Hälsa artigt och skriv ditt namn och lägenhetsnummer.',
      'Beskriv tydligt vilka två problem som finns och hur länge de har pågått.',
      'Berätta vilka dagar och tider fastighetsskötaren kan komma in i lägenheten.',
      'Avsluta mejlet på ett formellt och trevligt sätt.',
    ],
    targetWords: 85,
    starterChips: [
      'Hej!',
      'Jag heter ... och bor på ...',
      'Jag skriver till er eftersom...',
      'Dessutom har jag märkt att...',
      'Ni får gärna komma på...',
      'Med vänliga hälsningar,',
    ],
    modelAnswer: `Hej!

Jag heter Sara Ahmed och bor i lägenhet 1204 på Tallgatan 8.

Jag skriver till er eftersom jag har två problem i min lägenhet som behöver lagas. För det första blir elementet i mitt sovrum inte varmt alls, och det har varit väldigt kallt där i tre dagar nu. För det andra droppar det vatten från kranen i badrummet, även när den är helt stängd.

Eftersom jag studerar på SFI på förmiddagarna passar det bäst om fastighetsskötaren kan komma mellan klockan 13.00 och 17.00 på måndag eller onsdag. Om det behövs får ni gärna använda huvudnyckeln när jag inte är hemma.

Tack på förhand för hjälpen!

Med vänliga hälsningar,
Sara Ahmed
Telefon: 070-123 45 67`,
    modelNotes:
      'Why this passes SFI D easily: Clear subject/context, polite opening & closing, uses connectors ("eftersom", "För det första", "För det andra", "Om det behövs"), correct V2 word order, and covers every instruction point.',
  },
  {
    id: 'write-2',
    level: 'SFI D — Insändare / Åsiktstext',
    title: 'Bör vuxna i Sverige få betald tid för att lära sig svenska?',
    scenario:
      'En lokal tidning frågar sina läsare: "Många nyanlända jobbar heltid eller deltid och hinner knappt gå på SFI. Bör arbetsgivare eller staten ge anställda några timmar betald arbetstid i veckan för att studera svenska?"',
    instructions: [
      'Tala tydligt om vad du tycker i frågan.',
      'Ge minst två argument som stödjer din åsikt.',
      'Nämn också ett motargument eller en svårighet (t.ex. kostnader för företaget).',
      'Använd bindeord som "å ena sidan", "därför", "dessutom" och "sammanfattningsvis".',
    ],
    targetWords: 120,
    starterChips: [
      'Jag tycker att...',
      'Å ena sidan...',
      'Å andra sidan...',
      'För det första...',
      'Dessutom är det viktigt att...',
      'Sammanfattningsvis anser jag att...',
    ],
    modelAnswer: `Betald språktid på jobbet hjälper hela samhället

Idag arbetar många personer i Sverige trots att de fortfarande lär sig svenska. Efter ett tungt arbetspass är det ofta svårt att orka gå till skolan på kvällen. Därför tycker jag att anställda bör få några timmar betald arbetstid i veckan för att studera svenska.

För det första blir säkerheten på arbetsplatsen mycket bättre när alla förstår instruktioner och regler. Dessutom kan personalen kommunicera bättre med både kunder och kollegor, vilket gör arbetet snabbare och trevligare.

Å andra sidan säger vissa arbetsgivare att det kostar för mycket pengar om personalen studerar på arbetstid. Det stämmer att det blir en kostnad i början. Men på lång sikt tjänar företaget på att ha personal som stannar kvar, utvecklas och kan ta mer ansvar.

Sammanfattningsvis anser jag att språkträning på arbetstid är en smart investering för både individen, företagen och samhället.

/ En SFI-studerande`,
    modelNotes:
      'Strong SFI D opinion text: Has a clear title, introduces the topic, states an opinion clearly, balances two pros + one counterargument, and uses natural Swedish linking phrases.',
  },
  {
    id: 'write-3',
    level: 'SFI D — Formellt mejl till chefen',
    title: 'Ansökan om två dagars ledighet',
    scenario:
      'Du arbetar deltid i en butik. Nästa månad ska din syster gifta sig i en annan stad, och du behöver ansöka om ledighet torsdag och fredag den 14–15 maj. Du har redan frågat en kollega som kan ta dina pass.',
    instructions: [
      'Hälsa trevligt och skriv direkt vilket ärende mejlet gäller.',
      'Ange exakt vilka datum du ansöker om ledighet och anledningen.',
      'Berätta att din kollega kan täcka dina arbetspass om chefen godkänner.',
      'Tacka och avsluta formellt.',
    ],
    targetWords: 80,
    starterChips: [
      'Hej [Chefens namn]!',
      'Jag skriver för att ansöka om ledighet...',
      'Anledningen är att...',
      'Jag har pratat med min kollega som...',
      'Hoppas att det går bra.',
      'Med vänliga hälsningar,',
    ],
    modelAnswer: `Hej Karin!

Jag skriver till dig för att ansöka om två dagars ledighet den 14 och 15 maj.

Anledningen är att min syster ska gifta sig i Göteborg den helgen, och hela familjen behöver resa dit på torsdagen. Eftersom jag normalt arbetar torsdag och fredag ville jag fråga i god tid om det går bra att jag är ledig.

Jag har redan pratat med min kollega Lukas, och han säger att han gärna kan ta mina arbetspass de två dagarna om du godkänner bytet.

Tack på förhand och hör gärna av dig om du behöver mer information.

Med vänliga hälsningar,
Ali Hassan`,
    modelNotes:
      'Passes SFI D cleanly: Specific dates, clear reason with "Anledningen är att" / "Eftersom", proactive workplace solution, and formal closing.',
  },
];

export const SPEAKING_TASKS = [
  {
    id: 'speak-1',
    theme: 'Arbete & Utbildning (Work & Education)',
    title: 'Hur får man lättare jobb i Sverige?',
    promptSv:
      'Berätta vad du arbetade med eller studerade tidigare, och vad du vill göra i framtiden i Sverige. Vad tycker du är viktigast för att få ett arbete: att kunna språket, ha kontakter eller ha rätt utbildning?',
    partnerTurn1: 'Hej! Ska vi börja? Jag tycker att språket är absolut viktigast för att få jobb i Sverige. Vad tycker du?',
    partnerReplies: [
      'Ja, jag håller med dig. När man pratar svenska känner man sig säkrare på jobbet.',
      'Å ena sidan är språket viktigt, å andra sidan hjälper kontakter och praktik väldigt mycket.',
    ],
    partnerFollowUp: 'Intressant! Har du gjort praktik eller jobbat här i Sverige än, eller vad vill du arbeta med?',
    followUps: [
      'Hur lär man sig yrkessvenska bäst enligt dig?',
      'Tycker du att praktik är ett bra sätt att komma in på arbetsmarknaden?',
    ],
    starters: [
      'I mitt hemland arbetade jag som...',
      'Här i Sverige vill jag gärna...',
      'Jag tycker att språket är viktigast eftersom...',
      'Å andra sidan är kontakter också viktiga...',
      'Vad tycker du om det?',
    ],
  },
  {
    id: 'speak-2',
    theme: 'Boende & Grannar (Housing & Neighbors)',
    title: 'Att bo i lägenhet vs hus — och bra grannar',
    promptSv:
      'Hur bor du idag och hur trivs du i ditt område? Vad gör en person till en bra granne i Sverige, och hur bör man lösa problem om en granne spelar hög musik sent på kvällen?',
    partnerTurn1: 'Hej! Jag bor i lägenhet och trivs bra, men ibland hör man grannarna på kvällen. Hur tycker du att en bra granne ska vara?',
    partnerReplies: [
      'Jag tycker att en bra granne hälsar i trappan och visar hänsyn efter klockan tio på kvällen.',
      'Om det blir för mycket ljud är det bäst att först prata vänligt med grannen.',
    ],
    partnerFollowUp: 'Precis! Föredrar du att bo i en storstad eller på en lugnare mindre ort?',
    followUps: [
      'Föredrar du att bo i en storstad eller på en mindre ort? Varför?',
      'Hur mycket kontakt brukar man ha med sina grannar?',
    ],
    starters: [
      'Jag bor i en lägenhet i...',
      'En bra granne visar hänsyn genom att...',
      'Om det är för mycket ljud på natten tycker jag att man först ska...',
      'Fördelen med att bo här är att...',
    ],
  },
  {
    id: 'speak-3',
    theme: 'Miljö & Vardag (Environment & Daily Life)',
    title: 'Vad kan vi göra för miljön i vardagen?',
    promptSv:
      'I Sverige pratar man mycket om miljö och sortering av sopor. Hur sorterar du hemma och hur reser du oftast — med buss, cykel eller bil? Tycker du att det är lätt eller svårt att leva miljövänligt?',
    partnerTurn1: 'Hej! Jag försöker sortera allt hemma och åker buss till jobbet, även om det tar lite längre tid. Hur gör du i vardagen?',
    partnerReplies: [
      'Jag sorterar plast, papper och matavfall hemma eftersom det hjälper miljön.',
      'På sommaren cyklar jag gärna, men på vintern tar jag kollektivtrafik.',
    ],
    partnerFollowUp: 'Bra! Tycker du att det är lätt eller ibland svårt att leva miljövänligt i Sverige?',
    followUps: [
      'Hur fungerade återvinning där du bodde tidigare?',
      'Vad kan kommunen göra för att fler ska välja kollektivtrafik?',
    ],
    starters: [
      'Hemma sorterar jag plast, papper och...',
      'Jag åker oftast buss/tåg eftersom...',
      'Det är ibland svårt att leva miljövänligt när...',
      'Ett bra sätt att spara energi är att...',
    ],
  },
  {
    id: 'speak-4',
    theme: 'Hälsa, Fritid & Pengar (Health, Free Time & Money)',
    title: 'Hur håller man balansen mellan jobb, pengar och hälsa?',
    promptSv:
      'Vad brukar du göra på din fritid för att må bra? Idag har mat och el blivit dyrare. Vilka smarta tips har du för att spara pengar i vardagen utan att må sämre?',
    partnerTurn1: 'Hej! Allt har blivit dyrare nu, särskilt mat. Jag lagar mer mat hemma och promenerar istället för att gå på gym. Hur gör du?',
    partnerReplies: [
      'Jag handlar när det finns extrapriser och lagar matlåda till jobbet eller skolan.',
      'För att må bra brukar jag gå ut och gå trettio minuter varje dag.',
    ],
    partnerFollowUp: 'Smart! Hur hinner man ta hand om sin hälsa när man samtidigt studerar eller jobbar mycket?',
    followUps: [
      'Handlar du oftast i butik eller på nätet?',
      'Hur viktig är motion och sömn när man studerar ett nytt språk?',
    ],
    starters: [
      'På min fritid gillar jag att...',
      'För att spara pengar brukar jag...',
      'Det är viktigt att röra på sig eftersom...',
      'Håller du med mig om att...?',
    ],
  },
];

export const SWEDEN_ROLEPLAYS = [
  {
    id: 'rp-vardcentral',
    place: 'Vårdcentralen / 1177',
    title: 'Boka tid hos läkare (Booking a Doctor Visit)',
    lines: [
      { speaker: 'Sjuksköterska', sv: 'Hej, Solbackens vårdcentral, vad kan jag hjälpa dig med?' },
      { speaker: 'Du', sv: 'Hej! Jag har haft feber och ont i halsen i tre dagar och vill boka en tid.' },
      { speaker: 'Sjuksköterska', sv: 'Okej, vad är ditt personnummer?' },
    ],
    question: 'What is the most natural and polite way to reply next?',
    options: [
      'Mitt personnummer är 19900512-1234. Har ni en tid idag eller imorgon?',
      'Jag gillar inte feber. Ge mig kaffe.',
      'Hej då, tack så mycket.',
    ],
    correctIndex: 0,
    tip: 'Always know how to say your 10 or 12-digit personnummer clearly in Swedish!',
  },
  {
    id: 'rp-intervju',
    place: 'Arbetsintervju',
    title: 'Kort presentation på intervju (Short Job Interview Intro)',
    lines: [
      { speaker: 'Chef', sv: 'Välkommen! Kan du berätta lite kort om dig själv?' },
      { speaker: 'Du', sv: 'Tack! Jag bor i Sverige sedan fyra år och läser nu SFI D.' },
      { speaker: 'Chef', sv: 'Vad bra! Varför vill du jobba hos oss?' },
    ],
    question: 'Choose the strongest SFI-level Swedish answer:',
    options: [
      'Jag vill jobba här eftersom jag är punktlig, gillar att samarbeta och vill utveckla min svenska.',
      'Jag vet inte, kanske pengar bara.',
      'Igår jag arbetade i mitt land.',
    ],
    correctIndex: 0,
    tip: 'Using "eftersom" + two positive strengths ("punktlig", "gillar att samarbeta") makes a great impression.',
  },
  {
    id: 'rp-vab',
    place: 'Förskola / Jobb (VAB)',
    title: 'Sjukanmäla barn och meddela jobbet',
    lines: [
      { speaker: 'Du (ringer jobbet)', sv: 'Hej, det är Nadia. Min son är sjuk idag så jag måste vabba.' },
      { speaker: 'Chef', sv: 'Tack för att du hör av dig i tid. Krya på honom! Vet du hur det blir imorgon?' },
    ],
    question: 'How should you answer your manager politely?',
    options: [
      'Tack! Jag hör av mig före klockan åtta imorgon bitti om han fortfarande har feber.',
      'Jag kommer aldrig tillbaka.',
      'VAB betyder semester i Sverige.',
    ],
    correctIndex: 0,
    tip: '"Vabba" (from VAB = Vård av barn) is a daily Swedish word. Always remember to apply at Försäkringskassan too!',
  },
  {
    id: 'rp-kassa',
    place: 'Ica / Mataffären',
    title: 'I kassan (At the Supermarket Checkout)',
    lines: [
      { speaker: 'Kassörska', sv: 'Hej! Vill du ha påse eller kvitto?' },
    ],
    question: 'What is the everyday Swedish answer if you brought your own bag and want the receipt?',
    options: [
      'Ingen påse tack, men gärna kvitto!',
      'Jag bor i lägenhet, tack.',
      'Ja, en element tack.',
    ],
    correctIndex: 0,
    tip: 'You hear "Vill du ha kvitto?" at almost every shop in Sweden: "Ja, tack!" or "Nej, det är bra tack."',
  },
];

export const MOCK_EXAM_QUESTIONS = [
  {
    id: 'me1',
    section: 'Grammar (V2)',
    question: 'Välj den korrekta meningen:',
    options: [
      'Efter skolan jag lagar alltid middag.',
      'Efter skolan lagar jag alltid middag.',
      'Alltid efter skolan jag lagar middag.',
    ],
    correctIndex: 1,
    explain: 'Efter tidsuttrycket "Efter skolan" måste verbet "lagar" stå på plats 2.',
  },
  {
    id: 'me2',
    section: 'Vocabulary',
    question: 'Vad betyder "att göra en sjukanmälan"?',
    options: [
      'Att boka en semesterresa',
      'Att meddela jobbet eller skolan att man är sjuk',
      'Att köpa medicin på apoteket',
    ],
    correctIndex: 1,
    explain: 'Sjukanmälan = att anmäla frånvaro på grund av sjukdom.',
  },
  {
    id: 'me3',
    section: 'Reading (SFI D)',
    passage:
      'Biblioteket i centrum inför nu "Meröppet". Det betyder att du med lånekort och pinkod kan komma in mellan kl. 07.00 och 22.00 även när personalen har gått hem för dagen.',
    question: 'Vad innebär "Meröppet" på biblioteket?',
    options: [
      'Att biblioteket bara är öppet när personalen är där',
      'Att besökare med lånekort kan använda biblioteket längre tider utan personal',
      'Att man måste betala en avgift för att låna böcker',
    ],
    correctIndex: 1,
    explain: 'Med lånekort och pinkod kan man gå in 07–22 även utan personal.',
  },
  {
    id: 'me4',
    section: 'Listening (SFI D)',
    audioScript:
      'Hej, det är från folktandvården. Vi måste tyvärr flytta din tid på tisdag klockan tio till nästa fredag klockan fjorton på grund av sjukdom hos tandläkaren. Ring oss om tiden inte passar.',
    question: 'När är den nya tiden hos tandläkaren?',
    options: ['Tisdag kl. 10.00', 'Fredag kl. 14.00', 'Fredag kl. 10.00'],
    correctIndex: 1,
    explain: 'Tiden flyttades till "nästa fredag klockan fjorton" (14.00).',
  },
  {
    id: 'me5',
    section: 'Writing Connectors',
    question: 'Vilket ord binder ihop meningarna bäst? "Lägenheten är ganska liten. ___, den ligger nära tågstationen och har låg hyra."',
    options: ['Därför', 'Dessutom / Å andra sidan', 'Eftersom'],
    correctIndex: 1,
    explain: 'Man väger fördelar mot en nackdel ("Å andra sidan" / trots att den är liten).',
  },
  {
    id: 'me6',
    section: 'Writing Register',
    question: 'Du skriver ett formellt mejl till Arbetsförmedlingen. Vilken hälsning passar bäst?',
    options: ['Puss och kram!', 'Tjena kompis,', 'Med vänliga hälsningar,'],
    correctIndex: 2,
    explain: '"Med vänliga hälsningar" är standard för formella mejl på SFI D.',
  },
  {
    id: 'me7',
    section: 'En / Ett',
    question: 'Välj rätt form: "Vi har köpt ___ stort bord och ___ ny soffa till vardagsrummet."',
    options: ['en / ett', 'ett / en', 'en / en'],
    correctIndex: 1,
    explain: 'Det heter "ett bord" (ett-ord -> stort) och "en soffa" (en-ord -> ny).',
  },
  {
    id: 'me8',
    section: 'Everyday Sweden',
    question: 'Vad gör du om ditt barn är sjukt och du måste stanna hemma från jobbet?',
    options: ['Man vabbar (anmäler VAB)', 'Man bokar utvecklingssamtal', 'Man spärrar sitt BankID'],
    correctIndex: 0,
    explain: 'VAB = Vård av barn (att vabba).',
  },
  {
    id: 'me9',
    section: 'Reading (SFI D)',
    passage:
      'Kommunen har beslutat att sopbilen hämtar hushållsavfall varannan tisdag under sommaren. Kom ihåg att ställa ut kärlet senast klockan 06.30 på hämtningsdagen.',
    question: 'Vilken tid måste soptunnan senast stå ute på tisdagen?',
    options: ['Kl. 06.30', 'Kl. 08.00', 'Varje kväll'],
    correctIndex: 0,
    explain: '"senast klockan 06.30 på hämtningsdagen".',
  },
  {
    id: 'me10',
    section: 'Verb Tenses',
    question: 'Välj rätt tempus: "Nästa höst ___ jag börja studera på Komvux."',
    options: ['började', 'har börjat', 'ska'],
    correctIndex: 2,
    explain: 'Eftersom det handlar om framtiden ("Nästa höst") används "ska".',
  },
  {
    id: 'me11',
    section: 'BIFF Subclause',
    question: 'Välj korrekt bisats: "Jag stannade hemma eftersom ___."',
    options: ['jag mår inte bra', 'jag inte mådde bra', 'inte jag mådde bra'],
    correctIndex: 1,
    explain: 'BIFF-regeln: I en bisats står "inte" alltid före det finita verbet ("eftersom jag inte mådde bra").',
  },
  {
    id: 'me12',
    section: 'Passive Signs',
    question: 'Vad betyder skylten: "Tvättstugan renoveras den 10–14 maj"?',
    options: ['Du får gratis tvättmedel', 'Tvättstugan håller på att renoveras', 'Tvättstugan har stängts för alltid'],
    correctIndex: 1,
    explain: '-s på slutet ("renoveras") betyder passiv form: arbetet utförs då.',
  },
  {
    id: 'me13',
    section: 'Pronouns (Sin/Sitt)',
    question: 'Välj rätt ord: "Ali hjälper ___ barn med läxorna varje kväll." (plural)',
    options: ['sin', 'sitt', 'sina'],
    correctIndex: 2,
    explain: '"barn" är här plural och tillhör subjektet Ali -> "sina barn".',
  },
  {
    id: 'me14',
    section: 'Clock Time',
    question: 'Bussen går klockan "halv nio". Vilken tid är det?',
    options: ['09.30', '08.30', '08.45'],
    correctIndex: 1,
    explain: 'På svenska betyder "halv nio" alltid 08.30 (en halvtimme före nio).',
  },
  {
    id: 'me15',
    section: 'Housing Words',
    question: 'Vad innebär att ha "en trea" i Sverige?',
    options: ['Tre våningar i ett hus', 'Tre rum (t.ex. vardagsrum + två sovrum) samt kök', 'Tre balkonger utan kök'],
    correctIndex: 1,
    explain: '"En trea" = tre rum och kök (kök och badrum räknas inte som rum).',
  },
  {
    id: 'me16',
    section: 'Listening (SFI D)',
    audioScript:
      'Hej alla studenter på SFI D. På måndag flyttas vår lektion från sal 204 till biblioteket eftersom vi ska öva inför det muntliga nationella provet. Ta med anteckningsbok och penna.',
    question: 'Var ska studenterna träffas på måndag?',
    options: ['I sal 204', 'I biblioteket', 'Hemma online'],
    correctIndex: 1,
    explain: 'Lektionen flyttades "från sal 204 till biblioteket".',
  },
  {
    id: 'me17',
    section: 'Prepositions',
    question: 'Välj rätt preposition: "Tåget till Malmö går ___ femton minuter."',
    options: ['i', 'om', 'sedan'],
    correctIndex: 1,
    explain: 'Framtid ("in 15 minutes") heter alltid "om" på svenska.',
  },
  {
    id: 'me18',
    section: 'Sweden Society',
    question: 'Vilket telefonnummer ska du ringa vid sjukvårdsrådgivning som inte är akut livsfara?',
    options: ['112', '1177', '999'],
    correctIndex: 1,
    explain: '1177 = sjukvårdsrådgivning i hela Sverige; 112 = endast akuta nödsituationer.',
  },
  {
    id: 'me19',
    section: 'Irregular Verbs',
    question: 'Välj rätt preteritum: "Förra veckan ___ vi ett avtal med hyresvärden." (skriva)',
    options: ['skrivde', 'skrev', 'har skrivit'],
    correctIndex: 1,
    explain: '"Förra veckan" = avslutad dåtid -> preteritum "skrev".',
  },
  {
    id: 'me20',
    section: 'Reading (SFI C)',
    passage:
      'Kära grannar! På lördag har vi vårstädning på gården från klockan 10.00. Föreningen bjuder alla som hjälper till på kaffe, saft och kanelbullar klockan 12.30.',
    question: 'Vad får grannarna som hjälper till med städningen?',
    options: ['Lägre hyra i maj', 'Fika klockan 12.30', 'Gratis busskort'],
    correctIndex: 1,
    explain: 'Föreningen bjuder på "kaffe, saft och kanelbullar klockan 12.30".',
  },
  {
    id: 'me21',
    section: 'Sweden Society',
    question: 'Vem ansvarar för grundskola, äldreomsorg och SFI i Sverige?',
    options: ['Kommunen', 'Försäkringskassan', 'Apoteket'],
    correctIndex: 0,
    explain: 'Kommunen ansvarar för SFI, skolor, äldreomsorg och lokala frågor.',
  },
  {
    id: 'me22',
    section: 'Adjectives',
    question: 'Välj rätt form: "Hon köpte ett ___ hus men två ___ cyklar." (liten / röd)',
    options: ['liten / röd', 'litet / röda', 'små / rött'],
    correctIndex: 1,
    explain: '"ett hus" tar "ett litet hus". Plural "två cyklar" tar "-a": "två röda cyklar".',
  },
  {
    id: 'me23',
    section: 'SFI Rules',
    question: 'Vilka betyg kan man få i SFI enligt Skolverkets kursplan?',
    options: ['A till F', 'Godkänt (G) eller Icke godkänt (IG)', '1 till 10'],
    correctIndex: 1,
    explain: 'Inom SFI används bara betygen Godkänt (G) och Icke godkänt (IG).',
  },
  {
    id: 'me24',
    section: 'Connectors',
    question: 'Fyll i: "___ att vädret var dåligt cyklade han till arbetet varje morgon."',
    options: ['Därför', 'Trots', 'Eftersom'],
    correctIndex: 1,
    explain: '"Trots att" uttrycker motsättning ("Even though the weather was bad...").',
  },
];
