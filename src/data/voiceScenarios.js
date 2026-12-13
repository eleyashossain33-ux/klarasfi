// 100% Original Multi-Turn Swedish Voice AI Coach Scenarios for LättSFI
// Designed around everyday Sweden life and Skolverket public SFI themes.

export const VOICE_SCENARIOS = [
  {
    id: 'vc-cafe',
    level: 'A1–B1',
    place: 'Fika & Café',
    title: 'Ordering Coffee & Small Talk',
    voice: 'sv-SE-SofieNeural',
    free: true,
    turns: [
      {
        aiPrompt: 'Hej och välkommen! Vad får det lov att vara idag?',
        aiMeaning: 'Hi and welcome! What would you like today?',
        expectedKeywords: ['kaffe', 'te', 'latte', 'kanelbulle', 'bulle', 'vatten', 'tack', 'skulle', 'vill', 'ha', 'en', 'ett'],
        quickReplies: [
          { label: 'Polite Order', sv: 'Hej! Jag skulle vilja ha en kaffe och en kanelbulle, tack.' },
          { label: 'Ask & Order (SFI D)', sv: 'Hej! Vad har ni för goda smörgåsar idag? Jag tar gärna en bryggkaffe också.' },
        ],
        gradeAUpgrade: 'Hej! Jag skulle vilja ha en kopp kaffe med mjölk och en kanelbulle, tack så mycket.',
        whyRule: 'In Swedish cafés, "Jag skulle vilja ha..." (I would like) sounds much warmer and more polite than "Ge mig..." (Give me).',
      },
      {
        aiPrompt: 'Självklart! Vill du sitta här eller ta med? Och vill du ha kvitto?',
        aiMeaning: 'Of course! Eat here or take away? And would you like a receipt?',
        expectedKeywords: ['här', 'sitta', 'med', 'ta', 'kvitto', 'ja', 'nej', 'tack', 'bra', 'kort', 'swish'],
        quickReplies: [
          { label: 'Eat Here', sv: 'Jag sitter gärna här, och inget kvitto behövs, tack!' },
          { label: 'Take Away', sv: 'Jag tar med mig, tack! Ja tack, gärna kvitto.' },
        ],
        gradeAUpgrade: 'Jag sitter här vid fönstret, tack! Ja, jag tar gärna kvitto om det går bra.',
        whyRule: 'Short everyday answer: "Sitta här" (stay) vs "Ta med" (take away), and "Ja, tack!" or "Nej, det är bra tack" for receipts.',
      },
      {
        aiPrompt: 'Toppen, här kommer din beställning! Trevlig dag på dig!',
        aiMeaning: 'Great, here comes your order! Have a nice day!',
        expectedKeywords: ['tack', 'desamma', 'samma', 'hej', 'trevlig', 'bra'],
        quickReplies: [
          { label: 'Warm Reply', sv: 'Tack så mycket, trevlig dag till dig också!' },
          { label: 'Quick Native', sv: 'Tack, detsamma! Ha en fin dag!' },
        ],
        gradeAUpgrade: 'Tack så mycket! Detsamma, ha en riktigt fin dag!',
        whyRule: '"Detsamma!" (Same to you!) is the #1 everyday Swedish response when someone wishes you a nice day or weekend.',
      },
    ],
  },
  {
    id: 'vc-clinic',
    level: 'A2–B1',
    place: 'Vårdcentralen',
    title: 'Booking a Doctor Appointment',
    voice: 'sv-SE-MattiasNeural',
    free: true,
    turns: [
      {
        aiPrompt: 'Hej, Solbackens vårdcentral. Vad kan jag hjälpa dig med idag?',
        aiMeaning: 'Hello, Solbacken health center. How can I help you today?',
        expectedKeywords: ['feber', 'ont', 'halsen', 'sjuk', 'tid', 'läkare', 'boka', 'hosta', 'mår', 'dagar', 'hjälp'],
        quickReplies: [
          { label: 'Clear Symptoms', sv: 'Hej! Jag har haft feber och ont i halsen i tre dagar och vill boka en tid.' },
          { label: 'Detailed (SFI D)', sv: 'Hej! Jag mår inte bra eftersom jag har hög feber sedan i måndags. Har ni någon ledig läkartid?' },
        ],
        gradeAUpgrade: 'Hej! Jag har haft feber och ont i halsen i tre dagar, därför skulle jag vilja boka en tid hos läkare.',
        whyRule: 'Use "har haft" (present perfect) for symptoms that started earlier and are still happening right now!',
      },
      {
        aiPrompt: 'Det låter jobbigt. Vi har en tid imorgon klockan tio. Passar den tiden dig?',
        aiMeaning: 'That sounds tough. We have a slot tomorrow at 10:00. Does that time work for you?',
        expectedKeywords: ['ja', 'passar', 'bra', 'tio', 'imorgon', 'kan', 'nej', 'eftermiddag', 'tack', 'perfekt'],
        quickReplies: [
          { label: 'Confirm Time', sv: 'Ja, imorgon klockan tio passar jättebra. Tack!' },
          { label: 'Ask Another Time', sv: 'Tyvärr jobbar jag då. Har ni en tid på eftermiddagen istället?' },
        ],
        gradeAUpgrade: 'Ja, klockan tio imorgon passar perfekt. Behöver jag ta med mig legitimation?',
        whyRule: 'Notice V2 word order: "Tyvärr jobbar jag då" (Verb "jobbar" in position 2 right after "Tyvärr").',
      },
      {
        aiPrompt: 'Ja, ta med giltig legitimation. Välkommen imorgon och krya på dig!',
        aiMeaning: 'Yes, bring valid ID. Welcome tomorrow and get well soon!',
        expectedKeywords: ['tack', 'hej', 'vi ses', 'imorgon', 'bra', 'kommer'],
        quickReplies: [
          { label: 'Confirm', sv: 'Tack så mycket! Vi ses imorgon, hej då!' },
          { label: 'Polite Close', sv: 'Stort tack för hjälpen! Vi ses klockan tio imorgon.' },
        ],
        gradeAUpgrade: 'Tack snälla för hjälpen! Jag kommer i god tid imorgon. Hej då!',
        whyRule: 'People say "Krya på dig!" when someone is sick — simply answer "Tack så mycket!".',
      },
    ],
  },
  {
    id: 'vc-interview',
    level: 'SFI C–D',
    place: 'Arbetsintervju',
    title: 'Job Interview & Strengths',
    voice: 'sv-SE-SofieNeural',
    free: false,
    turns: [
      {
        aiPrompt: 'Välkommen hit! Kan du berätta kort om dig själv och vad du har gjort tidigare?',
        aiMeaning: 'Welcome! Can you briefly tell me about yourself and your past experience?',
        expectedKeywords: ['heter', 'bor', 'sverige', 'arbetade', 'jobbade', 'studerade', 'erfarenhet', 'sfi', 'svenska', 'år'],
        quickReplies: [
          { label: 'Clear Intro', sv: 'Tack! Jag bor i Sverige och läser SFI D. Tidigare arbetade jag med service.' },
          { label: 'SFI D Answer', sv: 'Tack så mycket! I mitt hemland arbetade jag i fem år, och nu studerar jag svenska intensivt på SFI D.' },
        ],
        gradeAUpgrade: 'Tack! Tidigare arbetade jag i fem år med logistik, och dessutom läser jag nu SFI D för att utveckla min svenska.',
        whyRule: 'V2 Alert! After "Tidigare" (Earlier) at position 1, put the verb "arbetade" right away: "Tidigare arbetade jag...".',
      },
      {
        aiPrompt: 'Vad bra! Varför vill du jobba hos oss, och vad är dina starka sidor?',
        aiMeaning: 'Great! Why do you want to work with us, and what are your strengths?',
        expectedKeywords: ['eftersom', 'därför', 'punktlig', 'snabb', 'lära', 'samarbeta', 'gillar', 'ansvar', 'noggrann', 'trevlig'],
        quickReplies: [
          { label: 'Good Strengths', sv: 'Jag vill jobba här eftersom jag är punktlig och gillar att samarbeta.' },
          { label: 'Strong SFI D (G)', sv: 'Jag söker jobbet eftersom jag är noggrann, lär mig snabbt och tycker om att hjälpa kunder.' },
        ],
        gradeAUpgrade: 'Jag vill gärna jobba hos er eftersom jag tar stort ansvar, är alltid i tid och samarbetar bra med kollegor.',
        whyRule: 'Use "eftersom" (because) to connect why you want the job with concrete Swedish workplace strengths like "punktlig", "ansvar", "noggrann".',
      },
      {
        aiPrompt: 'Det låter riktigt bra! Har du någon fråga till oss om arbetstider eller praktik?',
        aiMeaning: 'That sounds great! Do you have any question for us about hours or internship?',
        expectedKeywords: ['när', 'börja', 'tider', 'schema', 'lön', 'utbildning', 'tack', 'fråga', 'hur', 'kollegor'],
        quickReplies: [
          { label: 'Smart Question', sv: 'Ja, hur ser en vanlig arbetsdag ut här hos er?' },
          { label: 'Proactive Question', sv: 'Tack! När planerar ni att nästa person ska börja, och får man introduktion första veckan?' },
        ],
        gradeAUpgrade: 'Ja tack! Hur ser introduktionen ut för nya medarbetare, och vilka arbetstider gäller?',
        whyRule: 'Asking 1 polite question about "introduktion" or "arbetstider" always shows real motivation in Sweden.',
      },
    ],
  },
  {
    id: 'vc-sfi-exam',
    level: 'SFI D Exam',
    place: 'SFI D Muntligt Prov',
    title: 'Oral Exam Discussion Partner',
    voice: 'sv-SE-MattiasNeural',
    free: false,
    turns: [
      {
        aiPrompt: 'Hej! Idag ska vi diskutera: Vad är viktigast för att trivas och lära sig svenska i Sverige?',
        aiMeaning: 'Hi! Today we discuss: What matters most to feel at home and learn Swedish in Sweden?',
        expectedKeywords: ['språket', 'svenska', 'arbete', 'jobb', 'vänner', 'prata', 'tror', 'tycker', 'eftersom', 'viktigt'],
        quickReplies: [
          { label: 'Give Opinion', sv: 'Jag tycker att våga prata svenska varje dag är viktigast.' },
          { label: 'Balanced SFI D', sv: 'Å ena sidan är skolan viktig, å andra sidan lär man sig snabbast när man pratar med kollegor.' },
        ],
        gradeAUpgrade: 'Jag anser att man måste våga prata mycket i vardagen, eftersom språket blir lättare när man använder det på jobbet.',
        whyRule: 'SFI D examiners love "Å ena sidan... å andra sidan..." (On one hand... on the other hand...) or "Jag anser att...".',
      },
      {
        aiPrompt: 'Jag håller med! Men många är blyga och rädda för att säga fel. Hur kan man hjälpa dem?',
        aiMeaning: 'I agree! Many are shy and afraid of mistakes. How can we help them?',
        expectedKeywords: ['öva', 'språkcafé', 'vänner', 'hjälpa', 'lyssna', 'tillsammans', 'våga', 'fel', 'trygg', 'därför'],
        quickReplies: [
          { label: 'Give Idea', sv: 'Man kan gå på språkcafé och öva tillsammans med andra i lugn och ro.' },
          { label: 'Add Connector', sv: 'Det är helt normalt att göra fel i början; därför bör svenskar ha tålamod och prata tydligt.' },
        ],
        gradeAUpgrade: 'Det är viktigt att komma ihåg att alla gör fel i början; därför borde fler våga gå på språkcafé eller träna med grannar.',
        whyRule: 'Remember: after "därför" (therefore) in a main clause, put the verb right after: "...därför borde fler våga...".',
      },
      {
        aiPrompt: 'Mycket bra poäng! Vad tycker du själv hjälper dig mest just nu? Och vad tycker du om vår idé?',
        aiMeaning: 'Great point! What helps you most right now, and what do you think of our idea?',
        expectedKeywords: ['lyssna', 'läsa', 'app', 'prata', 'varje', 'dag', 'håller', 'med', 'bra', 'tycker'],
        quickReplies: [
          { label: 'Personal Link', sv: 'För mig hjälper det mest att lyssna och prata femton minuter varje dag.' },
          { label: 'Ask Partner Back', sv: 'Jag håller helt med dig! Att öva lite varje dag gör stor skillnad. Håller du med om det?' },
        ],
        gradeAUpgrade: 'För mig gör femton minuters daglig träning störst skillnad, eftersom man då inte glömmer orden. Vad tycker du?',
        whyRule: 'Always ask your partner back at the end ("Vad tycker du?" / "Håller du med?") — it earns interaction points on SFI D!',
      },
    ],
  },
  {
    id: 'vc-housing',
    level: 'SFI B–C',
    place: 'Hyresvärden',
    title: 'Reporting a Repair to Landlord',
    voice: 'sv-SE-MattiasNeural',
    free: false,
    turns: [
      {
        aiPrompt: 'Hej, Nordhem Fastighetsservice. Du har anmält ett fel i lägenheten — vad har hänt?',
        aiMeaning: 'Hi, Nordhem Property Service. You reported an issue in your flat — what happened?',
        expectedKeywords: ['element', 'vatten', 'kallt', 'kök', 'badrum', 'trasig', 'fungerar', 'inte', 'lägenhet', 'problem'],
        quickReplies: [
          { label: 'Heating Issue', sv: 'Hej! Elementet i vardagsrummet är helt kallt och det är bara sexton grader inne.' },
          { label: 'Water Leak', sv: 'Hej! Kranen i köket droppar hela tiden, så vi behöver hjälp av en fastighetsskötare.' },
        ],
        gradeAUpgrade: 'Hej! Sedan igår fungerar inte elementet i sovrummet, så det är väldigt kallt i lägenheten.',
        whyRule: '"En lägenhet" is an EN-word, while "ett element" / "ett kök" are ETT-words (so "elementet" = the radiator).',
      },
      {
        aiPrompt: 'Vi förstår! Kan vår fastighetsskötare komma imorgon mellan klockan nio och tolv? Är du hemma då?',
        aiMeaning: 'We understand! Can our caretaker come tomorrow between 9 and 12? Are you home then?',
        expectedKeywords: ['ja', 'hemma', 'nyckel', 'huvudnyckel', 'jobbar', 'går', 'bra', 'tack'],
        quickReplies: [
          { label: 'Home Then', sv: 'Ja, jag är hemma mellan nio och tolv imorgon. Välkommen!' },
          { label: 'Use Master Key', sv: 'Jag jobbar då, men ni får gärna använda huvudnyckel om det går bra.' },
        ],
        gradeAUpgrade: 'Tyvärr är jag på jobbet då, men jag godkänner att ni använder huvudnyckel mellan nio och tolv.',
        whyRule: 'In Sweden, landlords often ask if they may use "huvudnyckel" (master key) if you are at school or work.',
      },
      {
        aiPrompt: 'Perfekt, vi noterar det och kommer imorgon förmiddag. Ha en bra dag!',
        aiMeaning: 'Perfect, we will note that and come tomorrow morning. Have a good day!',
        expectedKeywords: ['tack', 'desamma', 'hej', 'bra'],
        quickReplies: [
          { label: 'Thank & Close', sv: 'Tack för snabb hjälp! Ha en bra dag!' },
        ],
        gradeAUpgrade: 'Stort tack för den snabba hjälpen! Vi hörs om något behövs. Hej då!',
        whyRule: '"Stort tack" (Big thanks) is a friendly, natural Swedish way to thank someone.',
      },
    ],
  },
  {
    id: 'vc-pharmacy',
    level: 'A2–B1',
    place: 'Apoteket',
    title: 'Asking Advice at the Pharmacy',
    voice: 'sv-SE-SofieNeural',
    free: false,
    turns: [
      {
        aiPrompt: 'Hej! Välkommen till Apoteket. Hur kan jag hjälpa dig idag?',
        aiMeaning: 'Hi! Welcome to the pharmacy. How can I help you today?',
        expectedKeywords: ['hosta', 'huvudvärk', 'feber', 'ont', 'medicin', 'recept', 'tabletter', 'nässpray', 'hjälp'],
        quickReplies: [
          { label: 'Ask for Advice', sv: 'Hej! Jag har mycket hosta och behöver något receptfritt som hjälper.' },
          { label: 'Pick Up Prescription', sv: 'Hej! Jag ska hämta ut medicin på recept. Här är mitt ID-kort.' },
        ],
        gradeAUpgrade: 'Hej! Jag har haft torrhosta i flera dagar — kan du rekommendera något receptfritt?',
        whyRule: 'Know the two key pharmacy words: "på recept" (prescription) and "receptfritt" (over-the-counter).',
      },
      {
        aiPrompt: 'Absolut! Är medicinen till dig själv, och tar du några andra läkemedel just nu?',
        aiMeaning: 'Absolutely! Is it for yourself, and do you take any other medications right now?',
        expectedKeywords: ['mig', 'själv', 'barn', 'nej', 'inga', 'andra', 'ja', 'bara'],
        quickReplies: [
          { label: 'For Myself', sv: 'Ja, den är till mig själv och jag tar inga andra mediciner.' },
          { label: 'For My Child', sv: 'Nej, den är till min son som är fem år gammal.' },
        ],
        gradeAUpgrade: 'Den är till mig själv, och jag tar inga andra läkemedel eller har några allergier.',
        whyRule: 'At Swedish pharmacies they always ask "Till dig själv?" for safety — clear simple answer builds confidence fast.',
      },
      {
        aiPrompt: 'Då rekommenderar jag den här. Ta en tablett vid behov, högst tre gånger om dagen. Krya på dig!',
        aiMeaning: 'Then I recommend this one. Take one as needed, max 3 times a day. Get well soon!',
        expectedKeywords: ['tack', 'hjälp', 'förstår', 'hej', 'bra'],
        quickReplies: [
          { label: 'Thank Pharmacist', sv: 'Tack så mycket för rådet! Det ska jag komma ihåg.' },
        ],
        gradeAUpgrade: 'Tack för tydliga råd! Jag betalar gärna med kort.',
        whyRule: '"Vid behov" (as needed) appears on nearly every Swedish medicine box — good word to remember!',
      },
    ],
  },
];

export function getWordArticleTag(swedish) {
  const lower = (swedish || '').toLowerCase();
  if (lower.startsWith('en ')) return 'en';
  if (lower.startsWith('ett ')) return 'ett';
  if (lower.startsWith('att ')) return 'verb';
  return null;
}

// Simple deterministic conversational analyzer for live Swedish turns
export function evaluateVoiceTurn(spokenText, turn) {
  const cleaned = (spokenText || '').trim();
  const lower = cleaned.toLowerCase();
  const words = cleaned ? cleaned.split(/\s+/).length : 0;

  // V2 mistake check: fronted adverb/time immediately followed by pronoun subject
  const v2Issue = /(?:^|[.!?]\s*)(idag|igår|imorgon|tidigare|tyvärr|sedan|ibland|därför|här)\s+(jag|du|vi|man)\b/i.exec(cleaned);
  const hasConnector = /(eftersom|därför|dessutom|men|å ena sidan|och|för att|så att)/i.test(lower);
  const keywordHits = (turn.expectedKeywords || []).filter((kw) => lower.includes(kw));

  let rating = 'Great Swedish!';
  let ratingKind = 'green';
  let coachNote = 'Clear, natural reply!';

  if (v2Issue) {
    rating = 'Good Try — Watch V2 Word Order';
    ratingKind = 'amber';
    coachNote = `Put the VERB right after "${v2Issue[1]}" (for example: "${v2Issue[1]} jobbar jag..." instead of "${v2Issue[1]} ${v2Issue[2]}...").`;
  } else if (words < 4 || keywordHits.length === 0) {
    rating = 'Short Reply — Try Expanding';
    ratingKind = 'amber';
    coachNote = 'You were understood! Next time add a reason with "eftersom" or "tack" to sound even more natural.';
  } else if (hasConnector && words >= 7) {
    rating = 'Godkänt (G) — Strong SFI D!';
    ratingKind = 'green';
    coachNote = 'Awesome structure with linking words — meets Skolverket SFI D interaction goals!';
  }

  return {
    rating,
    ratingKind,
    coachNote,
    v2Triggered: Boolean(v2Issue),
    gradeAUpgrade: turn.gradeAUpgrade,
    whyRule: turn.whyRule,
  };
}
