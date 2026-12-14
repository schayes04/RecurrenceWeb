// Norwegian (Bokmål) copy, written from en-US. Informal "du", matching the app.
// Task names, schedules and settings use the app's own Norwegian strings
// (Localizable.xcstrings). In running text the app is "appen Oppgaver", so the
// name isn't read as "tasks".

import type { SiteContent } from './types';
import enUS from './en-US';
import tools from './tools/nb';

const nb: SiteContent = {
  home: {
    meta: {
      title: 'Oppgaver: gjentakende oppgaver på iPhone, iPad og Mac',
      description: 'Husarbeid, regninger, medisin til kjæledyret og vedlikehold. Appen Oppgaver minner deg på gjentakende oppgaver og husker hver gang. Gratis å starte.',
    },
    heroAccentBefore: 'Hold oversikt over hver ',
    heroAccent: 'gjentakende oppgave',
    heroAccentAfter: '',
    intro: 'Husarbeid, regninger, medisin til kjæledyret og vedlikehold av hjemmet. Appen Oppgaver minner deg på når noe skal gjøres, og husker hver gang du har gjort det.',
    useCasesTitle: 'Én app for alt som gjentar seg',
    useCasesIntro: 'Fra søppeldagen til det årlige veterinærbesøket har hver oppgave sin egen plan og sin egen historikk.',
    historyKicker: 'Historikk',
    historyTitle: 'Vit nøyaktig når du gjorde det sist',
    historyBody: 'Hver fullføring lagres med dato og et valgfritt notat, så du ser når filteret ble byttet, hva veterinæren skrev ut, eller hva den siste reparasjonen kostet. Hoppet over en uke? Det lagres også.',
    bullets: [
      'Gjenta etter kalenderen, eller en bestemt tid etter at du gjorde det sist',
      'Påminnelser før en oppgave forfaller, på dagen og når den er forsinket',
      'Widgeter for Hjem-skjermen og låseskjermen',
      'Del oppgaver med familien via iCloud og se hvem som gjorde hva',
      'Synkroniseres mellom iPhone, iPad og Mac',
    ],
    reviewsTitle: 'Elsket fordi den holder orden på hverdagen',
    reviews: [],
    freeTitle: 'Gratis å starte',
    freeBody: 'Hold oversikt over opptil 5 oppgaver gratis. Recurrence Premium låser opp ubegrensede oppgaver og delte oppgaver, som månedlig eller årlig abonnement eller som et engangskjøp for livstid.',
    faqTitle: 'Spørsmål',
    faq: [
      { q: 'Hvordan skiller appen Oppgaver seg fra en huskeliste?', a: 'En huskeliste glemmer en oppgave så snart du krysser den av. Appen Oppgaver planlegger neste gang og lagrer hver fullføring med notater, så du alltid vet når du sist gjorde noe.' },
      { q: 'Kan jeg dele oppgaver med familien?', a: 'Ja. Del hvilken som helst oppgave via iCloud, så kan de du inviterer også krysse den av. Historikken til hver oppgave viser hvem som fullførte den, og når.' },
      { q: 'Hva skjer hvis jeg går glipp av en oppgave?', a: 'Den flyttes til Forsinket og fortsetter å minne deg på det. For oppgaver som bare skal starte på nytt når du kommer til dem, velger du en plan som gjentas fra siste fullføring, så tapte uker ikke hoper seg opp.' },
    ],
  },

  features: {
    meta: {
      title: 'Funksjoner: planer, påminnelser og historikk | Oppgaver',
      description: 'Fleksible gjentakelser, påminnelser før og etter forfallsdatoen, full historikk med notater, widgeter, deling via iCloud og synk mellom iPhone, iPad og Mac.',
    },
    h1: 'Alt du trenger for å holde tritt med det som gjentar seg',
    intro: 'Appen Oppgaver er bygget rundt én idé: en gjentakende oppgave blir aldri helt ferdig. Den kommer tilbake, og da hjelper det å vite når du gjorde den sist.',
    sections: [
      {
        title: 'Gjenta etter hvilken som helst plan',
        body: 'La en oppgave gjentas på faste datoer, som hver torsdag eller den 1. i måneden, eller en bestemt tid etter at du gjorde den, som 6 uker etter forrige hårklipp.',
        points: ['Daglige, ukentlige, månedlige og årlige planer', 'Gjenta en bestemt tid etter siste fullføring', 'Lås en oppgave så den ikke kan krysses av før den forfaller'],
        screen: 'add',
      },
      {
        title: 'En komplett historikk for hver rutine',
        body: 'Hver fullføring lagres med dato og et valgfritt notat. Overhoppede lagres også, så historikken forblir ærlig.',
        points: ['Notater til hver fullføring', 'Fullført eller hoppet over, alt lagres', 'Se hvor ofte en oppgave faktisk blir gjort'],
        screen: 'history',
      },
      {
        title: 'Påminnelser som passer oppgaven',
        body: 'Få et varsel noen dager før noe forfaller, på dagen eller når det er forsinket. Still inn standardverdier én gang, eller tilpass hver oppgave.',
        points: ['Før, på og etter forfallsdatoen', 'Varsler for hver oppgave', 'Fullfør oppgaver med Siri-snarveier'],
        screen: 'home',
      },
      {
        title: 'Listen din med ett blikk',
        body: 'Widgeter viser hva som er forsinket, hva som forfaller i dag, og hva som kommer, rett på Hjem-skjermen eller låseskjermen.',
        points: ['Widgeter for Hjem-skjermen og låseskjermen', 'Filtrer en widget på én kategori', 'Kategorier, søk og filtre i appen'],
        screen: 'widgets',
      },
    ],
  },

  useCasesHub: {
    meta: {
      title: 'Husarbeid, regninger, kjæledyr og mer | Oppgaver',
      description: 'Ideer til appen Oppgaver: husarbeid, regninger, medisin til kjæledyr, vedlikehold av hus og bil, planter, egenomsorg og familien, med ferdige lister.',
    },
    h1: 'Hva vil du holde oversikt over?',
    intro: 'Appen Oppgaver fungerer for alt som gjentar seg. Her er de mest populære måtene å bruke den på, hver med en ferdig liste å starte med.',
  },

  useCases: {
    chores: {
      meta: { title: 'App for gjentakende husarbeid | Oppgaver', description: 'Søppel, klesvask og vasking: appen Oppgaver holder oversikt over gjentakende husarbeid, minner deg på når det skal gjøres, og viser når det sist ble gjort.' },
      name: 'Husarbeid',
      blurb: 'Søppel, klesvask, vasking',
      h1: 'En vaskeliste som husker når du gjorde det sist',
      intro: 'Noe husarbeid har en fast dag, som søppelet torsdag kveld. Annet må bare gjøres innimellom, som å vaske sengetøyet. Appen Oppgaver håndterer begge deler og lagrer en historikk, så ingen trenger å gjette.',
      sampleTitle: 'En husarbeidsliste å starte med',
      sample: [
        { name: 'Ta ut søpla', schedule: 'Hver torsdag' },
        { name: 'Vask sengetøyet', schedule: '1 uke etter at du har gjort den' },
        { name: 'Vann plantene', schedule: '1 uke etter at du har gjort den' },
        { name: 'Bytt luftfilter', schedule: '3 måneder etter at du har gjort den' },
      ],
      points: [
        { title: 'Faste dager eller fleksible intervaller', body: 'Søppelet går ut hver torsdag. Sengetøyet vaskes en uke etter forrige gang, når enn det var.' },
        { title: 'Del på jobben', body: 'Del husarbeid med husstanden og se hvem som tok seg av hva.' },
        { title: 'Ingen opphopning etter en travel uke', body: 'Oppgaver som gjentas fra siste fullføring, starter bare på nytt når du gjør dem.' },
      ],
      screen: 'home',
      related: ['family', 'home-maintenance', 'plants'],
    },
    bills: {
      meta: { title: 'App for påminnelser om regninger og abonnementer | Oppgaver', description: 'Glem aldri husleien, kredittkortet eller en fornyelse. Appen Oppgaver minner deg på regninger før de forfaller, og lagrer hver betaling.' },
      name: 'Regninger og abonnementer',
      blurb: 'Husleie, kredittkort, fornyelser',
      h1: 'Påminnelser før regningene forfaller, og oversikt etterpå',
      intro: 'Sett hver regning til forfallsdatoen og få en påminnelse noen dager før. Merk den som betalt og legg til et notat, som beløpet eller et referansenummer, så finner du det igjen senere.',
      sampleTitle: 'En regningsliste å starte med',
      sample: [
        { name: 'Betal husleien', schedule: 'Hver måned den 1.' },
        { name: 'Betal kredittkortet', schedule: 'Hver måned den 20.' },
        { name: 'Se gjennom abonnementer', schedule: '3 måneder etter at du har gjort den' },
      ],
      points: [
        { title: 'Påminnelser i god tid', body: 'Velg hvor tidlig du vil høre om hver regning.' },
        { title: 'Notater til hver betaling', body: 'Lagre beløpet eller referansenummeret med hver fullføring.' },
        { title: 'Fornyelser du ellers ville glemt', body: 'Årlige fornyelser og kvartalsvise gjennomganger ligger ved siden av de månedlige regningene.' },
      ],
      screen: 'history',
      related: ['family', 'home-maintenance', 'car-maintenance'],
    },
    pets: {
      meta: { title: 'Påminnelser om medisin og stell av kjæledyr | Oppgaver', description: 'Husk ormekur, loppemiddel, pelsstell og veterinærbesøk. Appen Oppgaver minner deg på det i tide og lagrer hver dose og kontroll med notater.' },
      name: 'Kjæledyr',
      blurb: 'Medisin, pelsstell, veterinær',
      h1: 'Påminnelser for kjæledyret, med oversikt over hver dose',
      intro: 'Månedlige medisiner, pelsstell med noen ukers mellomrom og en årlig kontroll er lett å miste oversikten over. Appen Oppgaver minner deg på dem og lagrer hver enkelt, så du kan si nøyaktig til veterinæren når siste dose ble gitt.',
      sampleTitle: 'En kjæledyrliste å starte med',
      sample: [
        { name: 'Hjerteormmiddel', schedule: 'Hver måned den 1.' },
        { name: 'Loppe- og flåttmiddel', schedule: 'Hver måned den 15.' },
        { name: 'Pelsstell for hunden', schedule: '6 uker etter at du har gjort den' },
        { name: 'Veterinærkontroll', schedule: '1 år etter at du har gjort den' },
      ],
      points: [
        { title: 'Vit når siste dose ble gitt', body: 'Historikken viser hver fullføring, så ingenting gis dobbelt eller hoppes over.' },
        { title: 'Notater fra veterinæren', body: 'Skriv ned vekten eller hva som ble skrevet ut ved hver kontroll.' },
        { title: 'Delt med husstanden', body: 'Den som gir medisinen, krysser den av, og alle ser det.' },
      ],
      screen: 'history',
      related: ['family', 'chores', 'self-care'],
    },
    'home-maintenance': {
      meta: { title: 'App for vedlikehold av hjemmet | Oppgaver', description: 'Luftfiltre, vannfiltre, røykvarslere og sesongjobber: appen Oppgaver minner deg på når hjemmet trenger vedlikehold, og lagrer en komplett logg.' },
      name: 'Vedlikehold av hjemmet',
      blurb: 'Filtre, røykvarslere, sesongjobber',
      h1: 'Påminnelser om jobbene hjemme som du bare gjør noen få ganger i året',
      intro: 'Filtre, røykvarslere og sesongjobber kommer så sjelden at de er lette å glemme. Appen Oppgaver teller fra forrige gang og sier fra når det er tid igjen.',
      sampleTitle: 'En vedlikeholdsliste å starte med',
      sample: [
        { name: 'Bytt luftfilter', schedule: '3 måneder etter at du har gjort den' },
        { name: 'Bytt vannfilter', schedule: '6 måneder etter at du har gjort den' },
        { name: 'Test røykvarslerne', schedule: '6 måneder etter at du har gjort den' },
      ],
      points: [
        { title: 'Teller fra forrige gang', body: 'Byttet du filteret sent? Neste påminnelse flytter seg med.' },
        { title: 'En logg for huset', body: 'Noter filterstørrelsen eller håndverkerens navn ved hver jobb.' },
        { title: 'Ingenting i kalenderen', body: 'Hold sjeldne jobber unna kalenderen til de skal gjøres.' },
      ],
      screen: 'history',
      related: ['chores', 'car-maintenance', 'bills'],
    },
    'car-maintenance': {
      meta: { title: 'App for påminnelser om bilvedlikehold | Oppgaver', description: 'Oljeskift, dekktrykk og vindusviskere: appen Oppgaver minner deg på når bilen trenger vedlikehold, og lagrer kilometerstand og notater.' },
      name: 'Bilvedlikehold',
      blurb: 'Olje, dekk, vindusviskere',
      h1: 'Påminnelser om bilvedlikehold, med kilometerstanden i notatene',
      intro: 'Oljeskift, dekksjekk og nye vindusviskere har hver sin plan. Appen Oppgaver samler dem på ett sted og husker hva du gjorde forrige gang.',
      sampleTitle: 'En billiste å starte med',
      sample: [
        { name: 'Oljeskift', schedule: '6 måneder etter at du har gjort den' },
        { name: 'Sjekk dekktrykket', schedule: '1 måned etter at du har gjort den' },
        { name: 'Bytt vindusviskere', schedule: '1 år etter at du har gjort den' },
        { name: 'Vask bilen', schedule: '2 uker etter at du har gjort den' },
      ],
      points: [
        { title: 'Kilometerstand ved hver service', body: 'Legg til kilometerstanden som et notat når du fullfører en oppgave.' },
        { title: 'Alle biler i én liste', body: 'Bruk én kategori per bil for å holde dem fra hverandre.' },
        { title: 'Påminnelser i forkant', body: 'Få beskjed før en service skal gjøres, ikke etterpå.' },
      ],
      screen: 'home',
      related: ['home-maintenance', 'bills', 'family'],
    },
    plants: {
      meta: { title: 'App som minner deg på å vanne plantene | Oppgaver', description: 'Vann hver plante etter sin egen plan. Appen Oppgaver minner deg på når en plante trenger vann, teller fra forrige vanning og viser hvem som vannet.' },
      name: 'Planter og hage',
      blurb: 'Vanning, gjødsling, omplanting',
      h1: 'Påminnelser om vanning som teller fra forrige vanning',
      intro: 'Planter følger ikke kalenderen. Appen Oppgaver minner deg på det en bestemt tid etter forrige vanning, så hvis du vanner sent, flyttes neste gang også.',
      sampleTitle: 'En planteliste å starte med',
      sample: [
        { name: 'Vann plantene', schedule: '1 uke etter at du har gjort den' },
      ],
      points: [
        { title: 'Fra forrige vanning', body: 'Neste påminnelse for hver plante teller fra når du faktisk vannet den.' },
        { title: 'Se hvem som vannet', body: 'Når en planteoppgave er delt, viser historikken hvem som vannet og når.' },
        { title: 'Notater til hver plante', body: 'Skriv ned gjødsling eller omplanting ved siden av vanningsloggen.' },
      ],
      screen: 'history',
      related: ['chores', 'family', 'home-maintenance'],
    },
    'self-care': {
      meta: { title: 'Påminnelser om frisør, tannlege og mer | Oppgaver', description: 'Husk frisøren, tannlegen, ny tannbørste og vitaminene. Appen Oppgaver minner deg på det i tide og holder oversikt over når du sist var der.' },
      name: 'Egenomsorg',
      blurb: 'Frisør, tannlege, vitaminer',
      h1: 'Påminnelser om egenomsorg for avtaler som er lette å utsette',
      intro: 'Hårklipp hver sjette uke, tannlegen to ganger i året og ny tannbørste hver tredje måned. Appen Oppgaver husker datoene for deg.',
      sampleTitle: 'En egenomsorgsliste å starte med',
      sample: [
        { name: 'Klippe håret', schedule: '6 uker etter at du har gjort den' },
        { name: 'Bytt tannbørste', schedule: '3 måneder etter at du har gjort den' },
        { name: 'Tannlegekontroll', schedule: '6 måneder etter at du har gjort den' },
        { name: 'Ta vitaminer', schedule: 'Hver dag' },
      ],
      points: [
        { title: 'Vit når du sist var der', body: 'Historikken svarer på «når var forrige kontroll?» på et sekund.' },
        { title: 'Hver dag eller to ganger i året', body: 'Daglige vaner og sjeldne avtaler i én liste.' },
        { title: 'Privat som standard', body: 'Oppgavene dine blir i iCloud-kontoen din med mindre du deler dem.' },
      ],
      screen: 'home',
      related: ['pets', 'chores', 'bills'],
    },
    family: {
      meta: { title: 'Delte oppgaver og husarbeid for familien | Oppgaver', description: 'Del gjentakende oppgaver med familien via iCloud. Alle kan krysse av, og historikken til hver oppgave viser hvem som gjorde det, og når.' },
      name: 'Delte familieoppgaver',
      blurb: 'Se hvem som gjorde det, og når',
      h1: 'Delte gjentakende oppgaver for hele husstanden',
      intro: 'Del oppgaver via iCloud, så kan alle du inviterer, fullføre dem. Historikken viser hvem som tok seg av hva, så ingen trenger å spørre «har du gitt hunden mat?».',
      sampleTitle: 'En delt liste for husstanden',
      sample: [
        { name: 'Ta ut søpla', schedule: 'Hver torsdag' },
        { name: 'Vann plantene', schedule: '1 uke etter at du har gjort den' },
        { name: 'Hjerteormmiddel', schedule: 'Hver måned den 1.' },
      ],
      points: [
        { title: 'Delt via iCloud', body: 'Inviter familiemedlemmer til hvilken som helst oppgave med iCloud-deling. De trenger bare appen Oppgaver og en iCloud-konto.' },
        { title: 'Se hvem som gjorde det', body: 'Hver fullføring i en delt oppgave viser hvem som krysset den av.' },
        { title: 'Alle får påminnelser', body: 'Hver person stiller inn påminnelsene som passer dem.' },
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
      title: 'Støtte og hjelp | Oppgaver',
      description: 'Hjelp med appen Oppgaver: synkronisering, deling, påminnelser, widgeter og Premium. Svar på vanlige spørsmål og hvordan du kontakter oss.',
    },
    h1: 'Hvordan kan vi hjelpe?',
    intro: 'Svar på de vanligste spørsmålene om appen Oppgaver.',
    contact: { q: 'Har du et annet spørsmål?', a: 'Send oss en e-post på support@shayesapps.com.' },
    faqTitle: 'Vanlige spørsmål',
    faq: [
      { q: 'Oppgavene mine synkroniseres ikke mellom enhetene.', a: 'Appen Oppgaver synkroniserer via iCloud. Sjekk på hver enhet at du er logget på iCloud med samme Apple-konto, er på nett og at iCloud-lagringen ikke er full. Sjekk også i Innstillinger-appen, under navnet ditt > iCloud, at Oppgaver har lov til å bruke iCloud. I Oppgaver viser Innstillinger > iCloud synkroniseringsstatusen. Hvis det fortsatt ikke synkroniserer, trykker du på «Del synkroniseringsrapport» der og sender rapporten til oss.' },
      { q: 'Hvordan deler jeg oppgaver med noen?', a: 'Hold inne en oppgave i listen og velg Del, eller trykk på deleknappen øverst i oppgaven. Velg hvem du vil invitere, og om de kan gjøre endringer eller bare se. De du inviterer, trenger appen Oppgaver og en iCloud-konto. For å slutte å dele åpner du den samme menyen, som nå heter Deling. Hvis du sletter en delt oppgave, slettes den for alle.' },
      { q: 'Jeg får ingen påminnelser.', a: 'Sjekk først i Innstillinger-appen under Varslinger at Oppgaver får sende varsler, og at en fokusmodus ikke demper dem. I Oppgaver viser Innstillinger > Varslinger om tillatelsen er på. Hver oppgave har egne påminnelser i Varslinger-delen når du redigerer den: før den forfaller, på dagen eller når den er forsinket. Innstillinger > Standardverdier > Varslinger bestemmer hvilke påminnelser nye oppgaver starter med. iOS begrenser hvor mange påminnelser en app kan planlegge på forhånd, så åpne Oppgaver innimellom for å fortsette å få dem.' },
      { q: 'Hvordan gjenoppretter jeg Premium-kjøpet mitt?', a: 'Gå til Innstillinger i Oppgaver, trykk på Utforsk på Recurrence Premium-banneret, og trykk deretter på Gjenopprett nederst på skjermen. Sørg for at du er logget på med Apple-kontoen du kjøpte Premium med.' },
      { q: 'Kan jeg prøve Premium først?', a: 'Ja. Recurrence Premium har en gratis prøveperiode, som vises i App Store før du abonnerer.' },
      { q: 'Fungerer Premium på alle enhetene mine?', a: 'Ja. Ett kjøp låser opp Premium på iPhone, iPad og Mac, og det kan deles med familien via Familiedeling.' },
      { q: 'Hvordan sier jeg opp abonnementet mitt?', a: 'Abonnementer administreres i innstillingene for Apple-kontoen din og kan sies opp når som helst, senest 24 timer før neste fornyelse.' },
    ],
  },

  tools,
  screenAlt: {
    home: 'Listen i appen Oppgaver på iPhone med forsinkede oppgaver, dagens og kommende',
    history: 'Historikken over fullføringer for en oppgave, med datoer og notater',
    widgets: 'Widgeter fra appen Oppgaver på Hjem-skjermen på iPhone',
    add: 'Redigering av en oppgave som gjentas 4 uker etter siste fullføring',
  },

  labels: {
    sampleList: 'Eksempelliste',
    whatYouGet: 'Derfor fungerer det',
    relatedUseCases: 'Flere ideer',
    allUseCases: 'Alle ideer',
    comparedOn: 'Sammenlignet på',
    feature: 'Funksjon',
    whenOtherTitle: 'Når den andre appen passer bedre',
    verdictTitle: 'Kort sagt',
    lastChecked: 'Sist sjekket',
    lastUpdated: 'Sist oppdatert',
    faqTitle: 'Spørsmål',
    readMore: 'Les mer',
    fiveStars: '5 av 5 stjerner',
  },
};

export default nb;
