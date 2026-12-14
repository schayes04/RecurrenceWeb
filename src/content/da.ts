// Danish copy, written from en-US. Informal "du", matching the app. Task names,
// schedules and settings use the app's own Danish strings (Localizable.xcstrings).
// In running text the app is "appen Opgaver", so the name isn't read as "tasks".

import type { SiteContent } from './types';
import enUS from './en-US';
import tools from './tools/da';

const da: SiteContent = {
  home: {
    meta: {
      title: 'Opgaver: tilbagevendende opgaver på iPhone, iPad og Mac',
      description: 'Husarbejde, regninger, medicin til kæledyret og vedligeholdelse. Appen Opgaver minder dig om tilbagevendende opgaver og husker hver gang. Gratis at starte.',
    },
    heroAccentBefore: 'Hold styr på hver ',
    heroAccent: 'tilbagevendende opgave',
    heroAccentAfter: '',
    intro: 'Husarbejde, regninger, medicin til kæledyret og vedligeholdelse af hjemmet. Appen Opgaver minder dig om, når noget skal gøres, og husker hver gang, du har gjort det.',
    useCasesTitle: 'Én app til alt, der gentager sig',
    useCasesIntro: 'Fra skraldedagen til det årlige dyrlægebesøg har hver opgave sin egen plan og sin egen historik.',
    historyKicker: 'Historik',
    historyTitle: 'Vid præcis, hvornår du gjorde det sidst',
    historyBody: 'Hver fuldførelse gemmes med dato og en valgfri note, så du kan se, hvornår filteret blev skiftet, hvad dyrlægen ordinerede, eller hvad den sidste reparation kostede. Sprunget en uge over? Det bliver også gemt.',
    bullets: [
      'Gentag efter kalenderen eller et bestemt stykke tid efter, du sidst gjorde det',
      'Påmindelser før en opgave forfalder, på dagen og når den er forsinket',
      'Widgets til hjemmeskærmen og låseskærmen',
      'Del opgaver med familien via iCloud, og se hvem der gjorde hvad',
      'Synkroniserer mellem iPhone, iPad og Mac',
    ],
    reviewsTitle: 'Elsket for at holde styr på hverdagen',
    reviews: [],
    freeTitle: 'Gratis at starte',
    freeBody: 'Hold styr på op til 5 opgaver gratis. Recurrence Premium låser op for ubegrænsede opgaver og delte opgaver, som månedligt eller årligt abonnement eller som et engangskøb for livstid.',
    faqTitle: 'Spørgsmål',
    faq: [
      { q: 'Hvordan adskiller appen Opgaver sig fra en huskeliste?', a: 'En huskeliste glemmer en opgave, så snart du krydser den af. Appen Opgaver planlægger næste gang og gemmer hver fuldførelse med noter, så du altid ved, hvornår du sidst gjorde noget.' },
      { q: 'Kan jeg dele opgaver med min familie?', a: 'Ja. Del enhver opgave via iCloud, så kan dem, du inviterer, også krydse den af. Hver opgaves historik viser, hvem der fuldførte den og hvornår.' },
      { q: 'Hvad sker der, hvis jeg misser en opgave?', a: 'Den flytter til Forsinkede og bliver ved med at minde dig om det. Til opgaver, der bare skal starte forfra, når du når dem, vælger du en plan, der gentages fra sidste fuldførelse, så mistede uger ikke hober sig op.' },
    ],
  },

  features: {
    meta: {
      title: 'Funktioner: planer, påmindelser og historik | Opgaver',
      description: 'Fleksible gentagelser, påmindelser før og efter forfaldsdatoen, fuld historik med noter, widgets, deling via iCloud og synkronisering mellem iPhone, iPad og Mac.',
    },
    h1: 'Alt hvad du skal bruge for at følge med i det, der gentager sig',
    intro: 'Appen Opgaver er bygget op om én idé: en tilbagevendende opgave bliver aldrig rigtig færdig. Den kommer igen, og så hjælper det at vide, hvornår du sidst gjorde den.',
    sections: [
      {
        title: 'Gentag efter enhver plan',
        body: 'Lad en opgave gentage sig på faste datoer, som hver torsdag eller den 1. i måneden, eller et bestemt stykke tid efter, du gjorde den, som 6 uger efter din sidste klipning.',
        points: ['Daglige, ugentlige, månedlige og årlige planer', 'Gentag et bestemt stykke tid efter sidste fuldførelse', 'Lås en opgave, så den ikke kan krydses af, før den forfalder'],
        screen: 'add',
      },
      {
        title: 'En komplet historik for hver rutine',
        body: 'Hver fuldførelse gemmes med dato og en valgfri note. Overspringninger gemmes også, så historikken forbliver ærlig.',
        points: ['Noter til hver fuldførelse', 'Fuldført eller sprunget over, det bliver gemt', 'Se hvor ofte en opgave faktisk bliver gjort'],
        screen: 'history',
      },
      {
        title: 'Påmindelser der passer til opgaven',
        body: 'Få en notifikation dage før noget forfalder, på dagen eller når det er forsinket. Indstil standardværdier én gang, eller tilpas hver opgave.',
        points: ['Før, på og efter forfaldsdatoen', 'Notifikationer for hver opgave', 'Fuldfør opgaver med Siri-genveje'],
        screen: 'home',
      },
      {
        title: 'Din liste med ét blik',
        body: 'Widgets viser, hvad der er forsinket, hvad der forfalder i dag, og hvad der er på vej, direkte på hjemmeskærmen eller låseskærmen.',
        points: ['Widgets til hjemmeskærmen og låseskærmen', 'Filtrer en widget på én kategori', 'Kategorier, søgning og filtre i appen'],
        screen: 'widgets',
      },
    ],
  },

  useCasesHub: {
    meta: {
      title: 'Husarbejde, regninger, kæledyr og mere | Opgaver',
      description: 'Idéer til appen Opgaver: husarbejde, regninger, medicin til kæledyr, vedligeholdelse af bolig og bil, planter, egenomsorg og familien, med færdige lister.',
    },
    h1: 'Hvad vil du holde styr på?',
    intro: 'Appen Opgaver virker til alt, der gentager sig. Her er de mest populære måder at bruge den på, hver med en færdig liste at starte med.',
  },

  useCases: {
    chores: {
      meta: { title: 'App til tilbagevendende husarbejde | Opgaver', description: 'Skrald, vasketøj og rengøring: appen Opgaver holder styr på tilbagevendende husarbejde, minder dig om, når det skal gøres, og viser, hvornår det sidst blev gjort.' },
      name: 'Husarbejde',
      blurb: 'Skrald, vasketøj, rengøring',
      h1: 'En rengøringsplan, der husker, hvornår du sidst gjorde det',
      intro: 'Noget husarbejde har en fast dag, som skraldet torsdag aften. Andet skal bare gøres en gang imellem, som at vaske sengetøj. Appen Opgaver klarer begge dele og gemmer en historik, så ingen behøver at gætte.',
      sampleTitle: 'En liste over husarbejde at starte med',
      sample: [
        { name: 'Tag skraldet ud', schedule: 'Hver torsdag' },
        { name: 'Vask sengetøj', schedule: '1 uge efter, du har gjort den' },
        { name: 'Vand planterne', schedule: '1 uge efter, du har gjort den' },
        { name: 'Skift luftfilter', schedule: '3 måneder efter, du har gjort den' },
      ],
      points: [
        { title: 'Faste dage eller fleksible intervaller', body: 'Skraldet kommer ud hver torsdag. Sengetøjet vaskes en uge efter sidste gang, hvornår det end var.' },
        { title: 'Del arbejdet', body: 'Del husarbejdet med husstanden, og se hvem der tog sig af hvad.' },
        { title: 'Ingen bunker efter en travl uge', body: 'Opgaver, der gentages fra sidste fuldførelse, starter bare forfra, når du når dem.' },
      ],
      screen: 'home',
      related: ['family', 'home-maintenance', 'plants'],
    },
    bills: {
      meta: { title: 'App til påmindelser om regninger og abonnementer | Opgaver', description: 'Glem aldrig huslejen, kreditkortet eller en fornyelse. Appen Opgaver minder dig om regninger, før de forfalder, og gemmer hver betaling.' },
      name: 'Regninger og abonnementer',
      blurb: 'Husleje, kreditkort, fornyelser',
      h1: 'Påmindelser før regningerne forfalder, og et overblik bagefter',
      intro: 'Sæt hver regning til dens forfaldsdato, og få en påmindelse nogle dage før. Markér den som betalt, og tilføj en note, som beløbet eller et kvitteringsnummer, så du kan finde det igen senere.',
      sampleTitle: 'En liste over regninger at starte med',
      sample: [
        { name: 'Betal husleje', schedule: 'Hver måned den 1.' },
        { name: 'Betal kreditkortet', schedule: 'Hver måned den 20.' },
        { name: 'Gennemse abonnementer', schedule: '3 måneder efter, du har gjort den' },
      ],
      points: [
        { title: 'Påmindelser i god tid', body: 'Vælg, hvor tidligt du vil høre om hver regning.' },
        { title: 'Noter til hver betaling', body: 'Gem beløbet eller kvitteringsnummeret med hver fuldførelse.' },
        { title: 'Fornyelser du ellers ville glemme', body: 'Årlige fornyelser og kvartalsvise gennemgange ligger ved siden af de månedlige regninger.' },
      ],
      screen: 'history',
      related: ['family', 'home-maintenance', 'car-maintenance'],
    },
    pets: {
      meta: { title: 'Påmindelser om medicin og pleje af kæledyr | Opgaver', description: 'Husk ormekur, loppemiddel, trimning og dyrlægebesøg. Appen Opgaver minder dig i god tid og gemmer hver dosis og hvert tjek med noter.' },
      name: 'Kæledyr',
      blurb: 'Medicin, trimning, dyrlæge',
      h1: 'Påmindelser om kæledyrets pleje, med styr på hver dosis',
      intro: 'Månedlig medicin, trimning med få ugers mellemrum og et årligt tjek er nemme at miste overblikket over. Appen Opgaver minder dig om dem og gemmer hver enkelt, så du kan fortælle dyrlægen præcis, hvornår den sidste dosis blev givet.',
      sampleTitle: 'En liste til kæledyret at starte med',
      sample: [
        { name: 'Hjerteormsmiddel', schedule: 'Hver måned den 1.' },
        { name: 'Loppe- og flåtmiddel', schedule: 'Hver måned den 15.' },
        { name: 'Trim hunden', schedule: '6 uger efter, du har gjort den' },
        { name: 'Dyrlægetjek', schedule: '1 år efter, du har gjort den' },
      ],
      points: [
        { title: 'Vid hvornår den sidste dosis blev givet', body: 'Historikken viser hver fuldførelse, så intet gives dobbelt eller springes over.' },
        { title: 'Noter fra dyrlægen', body: 'Skriv vægten eller den ordinerede medicin ned ved hvert tjek.' },
        { title: 'Delt med husstanden', body: 'Den, der giver medicinen, krydser den af, og alle kan se det.' },
      ],
      screen: 'history',
      related: ['family', 'chores', 'self-care'],
    },
    'home-maintenance': {
      meta: { title: 'App til vedligeholdelse af boligen | Opgaver', description: 'Luftfiltre, vandfiltre, røgalarmer og sæsonopgaver: appen Opgaver minder dig om, når boligen skal vedligeholdes, og gemmer en komplet log.' },
      name: 'Vedligeholdelse af boligen',
      blurb: 'Filtre, røgalarmer, sæsonopgaver',
      h1: 'Påmindelser om de opgaver i hjemmet, du kun gør et par gange om året',
      intro: 'Filtre, røgalarmer og sæsonopgaver kommer så sjældent, at de er nemme at glemme. Appen Opgaver tæller fra sidste gang og siger til, når det er tid igen.',
      sampleTitle: 'En vedligeholdelsesliste at starte med',
      sample: [
        { name: 'Skift luftfilter', schedule: '3 måneder efter, du har gjort den' },
        { name: 'Skift vandfilter', schedule: '6 måneder efter, du har gjort den' },
        { name: 'Test røgalarmerne', schedule: '6 måneder efter, du har gjort den' },
      ],
      points: [
        { title: 'Tæller fra sidste gang', body: 'Skiftede du filteret for sent? Den næste påmindelse flytter med.' },
        { title: 'En log over huset', body: 'Notér filterstørrelsen eller håndværkerens navn ved hver opgave.' },
        { title: 'Intet i kalenderen', body: 'Hold sjældne opgaver ude af kalenderen, til de skal gøres.' },
      ],
      screen: 'history',
      related: ['chores', 'car-maintenance', 'bills'],
    },
    'car-maintenance': {
      meta: { title: 'App til påmindelser om bilvedligeholdelse | Opgaver', description: 'Olieskift, dæktryk og viskerblade: appen Opgaver minder dig om, når bilen skal vedligeholdes, og gemmer kilometertal og noter.' },
      name: 'Bilvedligeholdelse',
      blurb: 'Olie, dæk, viskerblade',
      h1: 'Påmindelser om bilvedligeholdelse, med kilometertallet i noterne',
      intro: 'Olieskift, dæktjek og nye viskerblade har hver deres plan. Appen Opgaver samler dem ét sted og husker, hvad du gjorde sidste gang.',
      sampleTitle: 'En liste til bilen at starte med',
      sample: [
        { name: 'Olieskift', schedule: '6 måneder efter, du har gjort den' },
        { name: 'Tjek dæktrykket', schedule: '1 måned efter, du har gjort den' },
        { name: 'Skift viskerblade', schedule: '1 år efter, du har gjort den' },
        { name: 'Vask bilen', schedule: '2 uger efter, du har gjort den' },
      ],
      points: [
        { title: 'Kilometertal ved hvert eftersyn', body: 'Tilføj kilometertallet som en note, når du fuldfører en opgave.' },
        { title: 'Alle biler i én liste', body: 'Brug en kategori pr. bil for at holde dem adskilt.' },
        { title: 'Påmindelser i forvejen', body: 'Få besked, før et eftersyn skal laves, ikke bagefter.' },
      ],
      screen: 'home',
      related: ['home-maintenance', 'bills', 'family'],
    },
    plants: {
      meta: { title: 'App der minder dig om at vande planterne | Opgaver', description: 'Vand hver plante efter dens egen plan. Appen Opgaver minder dig om, når en plante skal vandes, tæller fra sidste vanding og viser, hvem der vandede.' },
      name: 'Planter og have',
      blurb: 'Vanding, gødning, omplantning',
      h1: 'Påmindelser om vanding, der tæller fra sidste vanding',
      intro: 'Planter følger ikke kalenderen. Appen Opgaver minder dig et bestemt stykke tid efter sidste vanding, så hvis du vander sent, flytter næste gang også.',
      sampleTitle: 'En planteliste at starte med',
      sample: [
        { name: 'Vand planterne', schedule: '1 uge efter, du har gjort den' },
      ],
      points: [
        { title: 'Fra sidste vanding', body: 'Hver plantes næste påmindelse tæller fra, hvornår du faktisk vandede den.' },
        { title: 'Se hvem der vandede', body: 'Når en planteopgave er delt, viser historikken, hvem der vandede og hvornår.' },
        { title: 'Noter til hver plante', body: 'Skriv gødning eller omplantning ned ved siden af vandingsloggen.' },
      ],
      screen: 'history',
      related: ['chores', 'family', 'home-maintenance'],
    },
    'self-care': {
      meta: { title: 'Påmindelser om frisør, tandlæge og mere | Opgaver', description: 'Husk frisøren, tandlægen, en ny tandbørste og dine vitaminer. Appen Opgaver minder dig i god tid og holder styr på, hvornår du sidst var der.' },
      name: 'Egenomsorg',
      blurb: 'Frisør, tandlæge, vitaminer',
      h1: 'Påmindelser om egenomsorg for de aftaler, der er nemme at udskyde',
      intro: 'En klipning hver sjette uge, tandlægen to gange om året og en ny tandbørste hver tredje måned. Appen Opgaver holder styr på datoerne for dig.',
      sampleTitle: 'En egenomsorgsliste at starte med',
      sample: [
        { name: 'Bliv klippet', schedule: '6 uger efter, du har gjort den' },
        { name: 'Skift tandbørste', schedule: '3 måneder efter, du har gjort den' },
        { name: 'Tandlægetjek', schedule: '6 måneder efter, du har gjort den' },
        { name: 'Tag vitaminer', schedule: 'Hver dag' },
      ],
      points: [
        { title: 'Vid hvornår du sidst var der', body: 'Historikken svarer på “hvornår var mit sidste tjek?” på et sekund.' },
        { title: 'Hver dag eller to gange om året', body: 'Daglige vaner og sjældne aftaler i én liste.' },
        { title: 'Privat som standard', body: 'Dine opgaver bliver på din iCloud-konto, medmindre du deler dem.' },
      ],
      screen: 'home',
      related: ['pets', 'chores', 'bills'],
    },
    family: {
      meta: { title: 'Delte opgaver og husarbejde for familien | Opgaver', description: 'Del tilbagevendende opgaver med familien via iCloud. Alle kan krydse af, og hver opgaves historik viser, hvem der gjorde det og hvornår.' },
      name: 'Delte familieopgaver',
      blurb: 'Se hvem der gjorde det, og hvornår',
      h1: 'Delte tilbagevendende opgaver for hele husstanden',
      intro: 'Del opgaver via iCloud, så kan alle, du inviterer, fuldføre dem. Historikken viser, hvem der tog sig af hvad, så ingen behøver at spørge “har du fodret hunden?”.',
      sampleTitle: 'En delt liste for husstanden',
      sample: [
        { name: 'Tag skraldet ud', schedule: 'Hver torsdag' },
        { name: 'Vand planterne', schedule: '1 uge efter, du har gjort den' },
        { name: 'Hjerteormsmiddel', schedule: 'Hver måned den 1.' },
      ],
      points: [
        { title: 'Delt via iCloud', body: 'Invitér familiemedlemmer til enhver opgave med iCloud-deling. De skal bare have appen Opgaver og en iCloud-konto.' },
        { title: 'Se hvem der gjorde det', body: 'Hver fuldførelse i en delt opgave viser, hvem der krydsede den af.' },
        { title: 'Alle får påmindelser', body: 'Hver person indstiller de påmindelser, der passer dem.' },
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
      title: 'Support og hjælp | Opgaver',
      description: 'Hjælp til appen Opgaver: synkronisering, deling, påmindelser, widgets og Premium. Svar på almindelige spørgsmål, og hvordan du kontakter os.',
    },
    h1: 'Hvordan kan vi hjælpe?',
    intro: 'Svar på de mest almindelige spørgsmål om appen Opgaver.',
    contact: { q: 'Har du et andet spørgsmål?', a: 'Skriv til os på support@shayesapps.com.' },
    faqTitle: 'Almindelige spørgsmål',
    faq: [
      { q: 'Mine opgaver synkroniseres ikke mellem enhederne.', a: 'Appen Opgaver synkroniserer via iCloud. Tjek på hver enhed, at du er logget ind på iCloud med den samme Apple-konto, er online, og at din iCloud-lagerplads ikke er fuld. Tjek også i appen Indstillinger under dit navn > iCloud, at Opgaver må bruge iCloud. I Opgaver viser Indstillinger > iCloud synkroniseringsstatus. Hvis det stadig ikke synkroniserer, så tryk på “Del synkroniseringsrapport” der, og send rapporten til os.' },
      { q: 'Hvordan deler jeg opgaver med nogen?', a: 'Tryk længe på en opgave på listen, og vælg Del, eller tryk på deleknappen øverst i opgaven. Vælg, hvem du vil invitere, og om de må lave ændringer eller kun se. Dem, du inviterer, skal have appen Opgaver og en iCloud-konto. For at stoppe delingen åbner du den samme menu, som nu hedder Deling. Hvis du sletter en delt opgave, slettes den for alle.' },
      { q: 'Jeg får ingen påmindelser.', a: 'Tjek først i appen Indstillinger under Notifikationer, at Opgaver må sende notifikationer, og at et fokus ikke gør dem lydløse. I Opgaver viser Indstillinger > Notifikationer, om tilladelsen er slået til. Hver opgave har sine egne påmindelser i afsnittet Notifikationer, når du redigerer den: før den forfalder, på dagen eller når den er forsinket. Indstillinger > Standardværdier > Notifikationer bestemmer, hvilke påmindelser nye opgaver starter med. iOS begrænser, hvor mange påmindelser en app kan planlægge på forhånd, så åbn Opgaver en gang imellem for at blive ved med at få dem.' },
      { q: 'Hvordan gendanner jeg mit Premium-køb?', a: 'Gå til Indstillinger i Opgaver, tryk på Udforsk på Recurrence Premium-banneret, og tryk derefter på Gendan nederst på skærmen. Sørg for, at du er logget ind med den Apple-konto, du købte Premium med.' },
      { q: 'Kan jeg prøve Premium først?', a: 'Ja. Recurrence Premium har en gratis prøveperiode, som vises i App Store, før du abonnerer.' },
      { q: 'Virker Premium på alle mine enheder?', a: 'Ja. Ét køb låser op for Premium på iPhone, iPad og Mac, og det kan deles med familien via Familiedeling.' },
      { q: 'Hvordan opsiger jeg mit abonnement?', a: 'Abonnementer administreres i indstillingerne for din Apple-konto og kan opsiges når som helst, senest 24 timer før næste fornyelse.' },
    ],
  },

  tools,
  screenAlt: {
    home: 'Listen i appen Opgaver på iPhone med forsinkede opgaver, dagens og kommende',
    history: 'En opgaves historik over fuldførelser med datoer og noter',
    widgets: 'Widgets fra appen Opgaver på iPhones hjemmeskærm',
    add: 'Redigering af en opgave, der gentages 4 uger efter sidste fuldførelse',
  },

  labels: {
    sampleList: 'Eksempelliste',
    whatYouGet: 'Derfor virker det',
    relatedUseCases: 'Flere idéer',
    allUseCases: 'Alle idéer',
    comparedOn: 'Sammenlignet på',
    feature: 'Funktion',
    whenOtherTitle: 'Når den anden app passer bedre',
    verdictTitle: 'Kort sagt',
    lastChecked: 'Sidst tjekket',
    lastUpdated: 'Sidst opdateret',
    faqTitle: 'Spørgsmål',
    readMore: 'Læs mere',
    fiveStars: '5 ud af 5 stjerner',
  },
};

export default da;
