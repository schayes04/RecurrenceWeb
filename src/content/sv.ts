// Swedish copy, written from en-US. Informal "du", matching the app. Task names,
// schedules and settings use the app's own Swedish strings (Localizable.xcstrings).
// In running text the app is "appen Uppgifter", so the name isn't read as "tasks".

import type { SiteContent } from './types';
import enUS from './en-US';
import tools from './tools/sv';

const sv: SiteContent = {
  home: {
    meta: {
      title: 'Uppgifter: återkommande uppgifter på iPhone, iPad och Mac',
      description: 'Hushållssysslor, räkningar, mediciner till husdjuret och underhåll. Appen Uppgifter påminner om återkommande uppgifter och minns varje gång. Gratis att börja.',
    },
    heroAccentBefore: 'Ha koll på varje ',
    heroAccent: 'återkommande uppgift',
    heroAccentAfter: '',
    intro: 'Hushållssysslor, räkningar, mediciner till husdjuret och underhåll av hemmet. Appen Uppgifter påminner dig när något ska göras och minns varje gång du gjorde det.',
    useCasesTitle: 'En app för allt som återkommer',
    useCasesIntro: 'Från sopdagen till det årliga veterinärbesöket har varje uppgift sitt eget schema och sin egen historik.',
    historyKicker: 'Historik',
    historyTitle: 'Vet exakt när du gjorde det senast',
    historyBody: 'Varje slutförande sparas med datum och en valfri anteckning, så att du ser när filtret byttes, vad veterinären skrev ut eller vad den senaste reparationen kostade. Hoppat över en vecka? Det sparas också.',
    bullets: [
      'Upprepa enligt kalendern, eller en viss tid efter att du gjorde det senast',
      'Påminnelser innan en uppgift förfaller, samma dag och när den är försenad',
      'Widgetar för hemskärmen och låsskärmen',
      'Dela uppgifter med familjen via iCloud och se vem som gjorde vad',
      'Synkas mellan iPhone, iPad och Mac',
    ],
    reviewsTitle: 'Omtyckt för att den håller ordning på vardagen',
    reviews: [],
    freeTitle: 'Gratis att börja',
    freeBody: 'Håll koll på upp till 5 uppgifter gratis. Recurrence Premium låser upp obegränsat antal uppgifter och delade uppgifter, som månads- eller årsprenumeration eller som ett engångsköp för livstid.',
    faqTitle: 'Frågor',
    faq: [
      { q: 'Hur skiljer sig appen Uppgifter från en att göra-lista?', a: 'En att göra-lista glömmer en uppgift så fort du bockar av den. Appen Uppgifter planerar nästa gång och sparar varje slutförande med anteckningar, så att du alltid vet när du gjorde något senast.' },
      { q: 'Kan jag dela uppgifter med familjen?', a: 'Ja. Dela vilken uppgift som helst via iCloud så kan de du bjuder in också bocka av den. Varje uppgifts historik visar vem som slutförde den och när.' },
      { q: 'Vad händer om jag missar en uppgift?', a: 'Den hamnar under Försenade och fortsätter att påminna dig. För uppgifter som bara ska börja om när du hinner med dem väljer du ett schema som räknar från senaste slutförandet, så att missade veckor inte hopar sig.' },
    ],
  },

  features: {
    meta: {
      title: 'Funktioner: scheman, påminnelser och historik | Uppgifter',
      description: 'Flexibla upprepningar, påminnelser före och efter förfallodagen, full historik med anteckningar, widgetar, delning via iCloud och synk mellan iPhone, iPad och Mac.',
    },
    h1: 'Allt du behöver för att hänga med i det som återkommer',
    intro: 'Appen Uppgifter bygger på en idé: en återkommande uppgift blir aldrig riktigt klar. Den kommer tillbaka, och då hjälper det att veta när du gjorde den senast.',
    sections: [
      {
        title: 'Upprepa enligt vilket schema som helst',
        body: 'Låt en uppgift upprepas på kalenderdagar, som varje torsdag eller den 1:a i månaden, eller en viss tid efter att du gjorde den, som 6 veckor efter senaste klippningen.',
        points: ['Dagliga, veckovisa, månatliga och årliga scheman', 'Upprepa en viss tid efter senaste slutförandet', 'Lås en uppgift så att den inte kan bockas av innan den förfaller'],
        screen: 'add',
      },
      {
        title: 'En komplett historik för varje rutin',
        body: 'Varje slutförande sparas med datum och en valfri anteckning. Överhoppade sparas också, så att historiken förblir ärlig.',
        points: ['Anteckningar för varje slutförande', 'Slutförd eller överhoppad, allt sparas', 'Se hur ofta en uppgift faktiskt blir gjord'],
        screen: 'history',
      },
      {
        title: 'Påminnelser som passar uppgiften',
        body: 'Få en notis några dagar innan något förfaller, samma dag eller när det är försenat. Ställ in standardvärden en gång, eller anpassa varje uppgift.',
        points: ['Före, på och efter förfallodagen', 'Notisinställningar per uppgift', 'Bocka av uppgifter med Siri-genvägar'],
        screen: 'home',
      },
      {
        title: 'Din lista i en överblick',
        body: 'Widgetar visar vad som är försenat, vad som förfaller idag och vad som är på väg, direkt på hemskärmen eller låsskärmen.',
        points: ['Widgetar för hemskärmen och låsskärmen', 'Filtrera en widget på en kategori', 'Kategorier, sökning och filter i appen'],
        screen: 'widgets',
      },
    ],
  },

  useCasesHub: {
    meta: {
      title: 'Hushållssysslor, räkningar, husdjur och mer | Uppgifter',
      description: 'Idéer för appen Uppgifter: hushållssysslor, räkningar, husdjursmediciner, underhåll av hem och bil, växter, egenvård och familjen, med färdiga listor.',
    },
    h1: 'Vad vill du hålla koll på?',
    intro: 'Appen Uppgifter fungerar för allt som återkommer. Här är de populäraste sätten att använda den, vart och ett med en färdig lista att börja med.',
  },

  useCases: {
    chores: {
      meta: { title: 'App för återkommande hushållssysslor | Uppgifter', description: 'Sopor, tvätt och städning: appen Uppgifter håller koll på återkommande sysslor, påminner när de ska göras och visar när de gjordes senast.' },
      name: 'Hushållssysslor',
      blurb: 'Sopor, tvätt, städning',
      h1: 'Ett städschema som minns när du gjorde det senast',
      intro: 'Vissa sysslor har en fast dag, som soporna på torsdagskvällen. Andra behöver bara göras då och då, som att tvätta lakanen. Appen Uppgifter klarar båda och sparar en historik, så att ingen behöver gissa.',
      sampleTitle: 'En sysslolista att börja med',
      sample: [
        { name: 'Gå ut med soporna', schedule: 'Varje torsdag' },
        { name: 'Tvätta lakanen', schedule: '1 vecka efter att du gjort den' },
        { name: 'Vattna blommorna', schedule: '1 vecka efter att du gjort den' },
        { name: 'Byt luftfilter', schedule: '3 månader efter att du gjort den' },
      ],
      points: [
        { title: 'Fasta dagar eller flexibla intervall', body: 'Soporna går ut varje torsdag. Lakanen tvättas en vecka efter förra gången, när det nu var.' },
        { title: 'Dela på jobbet', body: 'Dela sysslor med hushållet och se vem som tog hand om vad.' },
        { title: 'Inget som hopar sig efter en tung vecka', body: 'Uppgifter som upprepas från senaste slutförandet börjar helt enkelt om när du gör dem.' },
      ],
      screen: 'home',
      related: ['family', 'home-maintenance', 'plants'],
    },
    bills: {
      meta: { title: 'App för påminnelser om räkningar och prenumerationer | Uppgifter', description: 'Missa aldrig hyran, kreditkortet eller en förnyelse. Appen Uppgifter påminner innan räkningar förfaller och sparar varje betalning.' },
      name: 'Räkningar och prenumerationer',
      blurb: 'Hyra, kreditkort, förnyelser',
      h1: 'Påminnelser innan räkningarna förfaller, och en historik efteråt',
      intro: 'Ställ in varje räkning på förfallodagen och få en påminnelse några dagar innan. Markera den som betald och lägg till en anteckning, som beloppet eller ett referensnummer, så hittar du det senare.',
      sampleTitle: 'En räkningslista att börja med',
      sample: [
        { name: 'Betala hyran', schedule: 'Varje månad den 1:a' },
        { name: 'Betala kreditkortet', schedule: 'Varje månad den 20:e' },
        { name: 'Granska prenumerationer', schedule: '3 månader efter att du gjort den' },
      ],
      points: [
        { title: 'Påminnelser i god tid', body: 'Välj hur tidigt du vill få veta om varje räkning.' },
        { title: 'Anteckningar för varje betalning', body: 'Spara beloppet eller referensnumret med varje slutförande.' },
        { title: 'Förnyelser du annars skulle glömma', body: 'Årliga förnyelser och kvartalsvisa genomgångar ligger bredvid månadsräkningarna.' },
      ],
      screen: 'history',
      related: ['family', 'home-maintenance', 'car-maintenance'],
    },
    pets: {
      meta: { title: 'Påminnelser för husdjurets medicin och skötsel | Uppgifter', description: 'Kom ihåg avmaskning, fästingmedel, trimning och veterinärbesök. Appen Uppgifter påminner i tid och sparar varje dos och kontroll med anteckningar.' },
      name: 'Husdjur',
      blurb: 'Medicin, trimning, veterinär',
      h1: 'Påminnelser för husdjuret, med koll på varje dos',
      intro: 'Månatliga mediciner, trimning med några veckors mellanrum och en årlig kontroll är lätta att tappa bort. Appen Uppgifter påminner dig och sparar var och en, så att du kan säga exakt till veterinären när den senaste dosen gavs.',
      sampleTitle: 'En husdjurslista att börja med',
      sample: [
        { name: 'Hjärtmaskmedel', schedule: 'Varje månad den 1:a' },
        { name: 'Medel mot loppor och fästingar', schedule: 'Varje månad den 15:e' },
        { name: 'Trimma hunden', schedule: '6 veckor efter att du gjort den' },
        { name: 'Veterinärbesök', schedule: '1 år efter att du gjort den' },
      ],
      points: [
        { title: 'Vet när den senaste dosen gavs', body: 'Historiken visar varje slutförande, så att inget ges dubbelt eller hoppas över.' },
        { title: 'Anteckningar från veterinären', body: 'Skriv ner vikten eller vad som skrevs ut vid varje kontroll.' },
        { title: 'Delat med hushållet', body: 'Den som ger medicinen bockar av den, och alla ser det.' },
      ],
      screen: 'history',
      related: ['family', 'chores', 'self-care'],
    },
    'home-maintenance': {
      meta: { title: 'App för underhåll av hemmet | Uppgifter', description: 'Luftfilter, vattenfilter, brandvarnare och säsongsjobb: appen Uppgifter påminner när underhållet i hemmet ska göras och sparar en komplett logg.' },
      name: 'Underhåll av hemmet',
      blurb: 'Filter, brandvarnare, säsongsjobb',
      h1: 'Påminnelser för jobben i hemmet som du bara gör några gånger om året',
      intro: 'Filter, brandvarnare och säsongsjobb dyker upp så sällan att de är lätta att glömma. Appen Uppgifter räknar från senaste gången och säger till när det är dags igen.',
      sampleTitle: 'En underhållslista att börja med',
      sample: [
        { name: 'Byt luftfilter', schedule: '3 månader efter att du gjort den' },
        { name: 'Byt vattenfilter', schedule: '6 månader efter att du gjort den' },
        { name: 'Testa brandvarnarna', schedule: '6 månader efter att du gjort den' },
      ],
      points: [
        { title: 'Räknar från senaste gången', body: 'Bytte du filtret sent? Nästa påminnelse flyttas med.' },
        { title: 'En logg för huset', body: 'Anteckna filterstorleken eller hantverkarens namn för varje jobb.' },
        { title: 'Inget i kalendern', body: 'Håll sällsynta jobb borta från kalendern tills de ska göras.' },
      ],
      screen: 'history',
      related: ['chores', 'car-maintenance', 'bills'],
    },
    'car-maintenance': {
      meta: { title: 'App för påminnelser om bilunderhåll | Uppgifter', description: 'Oljebyte, däcktryck och torkarblad: appen Uppgifter påminner när bilen behöver underhåll och sparar mätarställning och anteckningar.' },
      name: 'Bilunderhåll',
      blurb: 'Olja, däck, torkarblad',
      h1: 'Påminnelser om bilunderhåll, med mätarställningen i anteckningarna',
      intro: 'Oljebyte, däckkontroller och nya torkarblad har olika scheman. Appen Uppgifter samlar dem på ett ställe och minns vad du gjorde förra gången.',
      sampleTitle: 'En billista att börja med',
      sample: [
        { name: 'Oljebyte', schedule: '6 månader efter att du gjort den' },
        { name: 'Kontrollera däcktrycket', schedule: '1 månad efter att du gjort den' },
        { name: 'Byt torkarblad', schedule: '1 år efter att du gjort den' },
        { name: 'Tvätta bilen', schedule: '2 veckor efter att du gjort den' },
      ],
      points: [
        { title: 'Mätarställning vid varje service', body: 'Lägg till mätarställningen som anteckning när du slutför en uppgift.' },
        { title: 'Alla bilar i en lista', body: 'Använd en kategori per bil för att hålla isär dem.' },
        { title: 'Påminnelser i förväg', body: 'Få en vink innan en service ska göras, inte efter.' },
      ],
      screen: 'home',
      related: ['home-maintenance', 'bills', 'family'],
    },
    plants: {
      meta: { title: 'App som påminner dig om att vattna växterna | Uppgifter', description: 'Vattna varje växt enligt sitt eget schema. Appen Uppgifter påminner när en växt behöver vatten, räknar från senaste vattningen och visar vem som vattnade.' },
      name: 'Växter och trädgård',
      blurb: 'Vattning, gödsling, omplantering',
      h1: 'Påminnelser om vattning som räknar från senaste vattningen',
      intro: 'Växter följer inte kalendern. Appen Uppgifter påminner en viss tid efter senaste vattningen, så om du vattnar sent flyttas nästa gång också.',
      sampleTitle: 'En växtlista att börja med',
      sample: [
        { name: 'Vattna blommorna', schedule: '1 vecka efter att du gjort den' },
      ],
      points: [
        { title: 'Från senaste vattningen', body: 'Varje växts nästa påminnelse räknas från när du faktiskt vattnade den.' },
        { title: 'Se vem som vattnade', body: 'När en växtuppgift är delad visar historiken vem som vattnade och när.' },
        { title: 'Anteckningar för varje växt', body: 'Skriv ner gödsling eller omplantering bredvid vattningsloggen.' },
      ],
      screen: 'history',
      related: ['chores', 'family', 'home-maintenance'],
    },
    'self-care': {
      meta: { title: 'Påminnelser om frisör, tandläkare med mera | Uppgifter', description: 'Kom ihåg frisören, tandläkaren, en ny tandborste och dina vitaminer. Appen Uppgifter påminner i tid och håller koll på när du var där senast.' },
      name: 'Egenvård',
      blurb: 'Frisör, tandläkare, vitaminer',
      h1: 'Påminnelser om egenvård för besök som är lätta att skjuta upp',
      intro: 'Klippning var sjätte vecka, tandläkaren två gånger om året och en ny tandborste var tredje månad. Appen Uppgifter håller reda på datumen åt dig.',
      sampleTitle: 'En egenvårdslista att börja med',
      sample: [
        { name: 'Klippa håret', schedule: '6 veckor efter att du gjort den' },
        { name: 'Byt tandborste', schedule: '3 månader efter att du gjort den' },
        { name: 'Tandläkarbesök', schedule: '6 månader efter att du gjort den' },
        { name: 'Ta vitaminer', schedule: 'Varje dag' },
      ],
      points: [
        { title: 'Vet när du var där senast', body: 'Historiken svarar på ”när var min senaste kontroll?” på en sekund.' },
        { title: 'Varje dag eller två gånger om året', body: 'Dagliga vanor och sällsynta besök i samma lista.' },
        { title: 'Privat som standard', body: 'Dina uppgifter stannar i ditt iCloud-konto om du inte delar dem.' },
      ],
      screen: 'home',
      related: ['pets', 'chores', 'bills'],
    },
    family: {
      meta: { title: 'Delade uppgifter och sysslor för familjen | Uppgifter', description: 'Dela återkommande uppgifter med familjen via iCloud. Alla kan bocka av, och varje uppgifts historik visar vem som gjorde den och när.' },
      name: 'Delade familjeuppgifter',
      blurb: 'Se vem som gjorde det, och när',
      h1: 'Delade återkommande uppgifter för hela hushållet',
      intro: 'Dela uppgifter via iCloud så kan alla du bjuder in slutföra dem. Historiken visar vem som tog hand om vad, så ingen behöver fråga ”har du gett hunden mat?”.',
      sampleTitle: 'En delad hushållslista',
      sample: [
        { name: 'Gå ut med soporna', schedule: 'Varje torsdag' },
        { name: 'Vattna blommorna', schedule: '1 vecka efter att du gjort den' },
        { name: 'Hjärtmaskmedel', schedule: 'Varje månad den 1:a' },
      ],
      points: [
        { title: 'Delat via iCloud', body: 'Bjud in familjemedlemmar till vilken uppgift som helst med iCloud-delning. De behöver bara appen Uppgifter och ett iCloud-konto.' },
        { title: 'Se vem som gjorde det', body: 'Varje slutförande i en delad uppgift visar vem som bockade av den.' },
        { title: 'Alla får påminnelser', body: 'Var och en ställer in de påminnelser som passar dem.' },
      ],
      screen: 'history',
      related: ['chores', 'pets', 'plants'],
    },
  },

  // Comparison pages are English drafts until phase 4.
  compareHub: enUS.compareHub,
  compare: enUS.compare,

  support: {
    meta: {
      title: 'Support och hjälp | Uppgifter',
      description: 'Hjälp med appen Uppgifter: synkning, delning, påminnelser, widgetar och Premium. Svar på vanliga frågor och hur du når oss.',
    },
    h1: 'Hur kan vi hjälpa till?',
    intro: 'Svar på de vanligaste frågorna om appen Uppgifter.',
    contact: { q: 'Har du en annan fråga?', a: 'Mejla oss på support@shayesapps.com.' },
    faqTitle: 'Vanliga frågor',
    faq: [
      { q: 'Mina uppgifter synkas inte mellan enheterna.', a: 'Appen Uppgifter synkar via iCloud. Kontrollera på varje enhet att du är inloggad på iCloud med samma Apple-konto, är online och att iCloud-lagringen inte är full. Kontrollera också i appen Inställningar, under ditt namn > iCloud, att Uppgifter får använda iCloud. I Uppgifter visar Inställningar > iCloud synkstatusen. Om det fortfarande inte synkar trycker du på ”Dela synkrapport” där och skickar rapporten till oss.' },
      { q: 'Hur delar jag uppgifter med någon?', a: 'Håll ned en uppgift i listan och välj Dela, eller tryck på delningsknappen högst upp i uppgiften. Välj vem du vill bjuda in och om personen får göra ändringar eller bara visa. De du bjuder in behöver appen Uppgifter och ett iCloud-konto. För att sluta dela öppnar du samma meny, som nu heter Delning. Om du raderar en delad uppgift raderas den för alla.' },
      { q: 'Jag får inga påminnelser.', a: 'Kontrollera först i appen Inställningar under Notiser att Uppgifter får skicka notiser och att inget fokus tystar dem. I Uppgifter visar Inställningar > Notiser om behörigheten är på. Varje uppgift har egna påminnelser i avsnittet Notiser när du redigerar den: innan den förfaller, samma dag eller när den är försenad. Inställningar > Standardvärden > Notiser bestämmer vilka påminnelser nya uppgifter börjar med. iOS begränsar hur många påminnelser en app kan schemalägga i förväg, så öppna Uppgifter då och då så att de fortsätter komma.' },
      { q: 'Hur återställer jag mitt Premium-köp?', a: 'I Uppgifter går du till Inställningar, trycker på Utforska på Recurrence Premium-bannern och sedan på Återställ längst ned på skärmen. Se till att du är inloggad med Apple-kontot du köpte Premium med.' },
      { q: 'Kan jag prova Premium först?', a: 'Ja. Recurrence Premium har en gratis provperiod, som visas i App Store innan du prenumererar.' },
      { q: 'Fungerar Premium på alla mina enheter?', a: 'Ja. Ett köp låser upp Premium på iPhone, iPad och Mac, och det kan delas med familjen via Familjedelning.' },
      { q: 'Hur säger jag upp min prenumeration?', a: 'Prenumerationer hanteras i inställningarna för ditt Apple-konto och kan sägas upp när som helst, senast 24 timmar före nästa förnyelse.' },
    ],
  },

  tools,
  screenAlt: {
    home: 'Listan i appen Uppgifter på iPhone med försenade uppgifter, dagens och kommande',
    history: 'En uppgifts historik över slutföranden med datum och anteckningar',
    widgets: 'Widgetar från appen Uppgifter på iPhones hemskärm',
    add: 'Redigering av en uppgift som upprepas 4 veckor efter senaste slutförandet',
  },

  labels: {
    sampleList: 'Exempellista',
    whatYouGet: 'Därför fungerar det',
    relatedUseCases: 'Fler idéer',
    allUseCases: 'Alla idéer',
    comparedOn: 'Jämfört på',
    feature: 'Funktion',
    whenOtherTitle: 'När den andra appen kan passa bättre',
    verdictTitle: 'Kort sagt',
    lastChecked: 'Senast kontrollerad',
    lastUpdated: 'Senast uppdaterad',
    faqTitle: 'Frågor',
    readMore: 'Läs mer',
    fiveStars: '5 av 5 stjärnor',
  },
};

export default sv;
