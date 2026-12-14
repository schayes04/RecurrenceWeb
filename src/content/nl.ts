// Dutch copy, written from en-US. Informal "je", matching the app. Task names,
// schedules and settings use the app's own Dutch strings (Localizable.xcstrings).
// The app is called Taken on the Home Screen; in running text it's "de app Taken"
// wherever the plain word could be read as "tasks".

import type { SiteContent } from './types';
import enUS from './en-US';
import tools from './tools/nl';

const nl: SiteContent = {
  home: {
    meta: {
      title: 'Taken: terugkerende taken bijhouden op iPhone, iPad en Mac',
      description: 'Huishouden, rekeningen, medicijnen voor je huisdier en onderhoud. De app Taken herinnert je aan terugkerende taken en onthoudt elke keer. Gratis om te beginnen.',
    },
    heroAccentBefore: 'Blijf elke ',
    heroAccent: 'terugkerende taak',
    heroAccentAfter: ' voor',
    intro: 'Huishouden, rekeningen, medicijnen voor je huisdier en onderhoud aan huis. De app Taken herinnert je eraan wanneer iets moet gebeuren en onthoudt elke keer dat je het deed.',
    useCasesTitle: 'Eén app voor alles wat terugkomt',
    useCasesIntro: 'Van de afvaldag tot het jaarlijkse bezoek aan de dierenarts: elke taak heeft een eigen schema en geschiedenis.',
    historyKicker: 'Geschiedenis',
    historyTitle: 'Weet precies wanneer je het voor het laatst deed',
    historyBody: 'Elke voltooiing wordt bewaard met de datum en een optionele notitie. Zo zie je wanneer het filter is vervangen, wat de dierenarts voorschreef of wat de laatste reparatie kostte. Een week overgeslagen? Ook dat staat erin.',
    bullets: [
      'Herhaal volgens de kalender, of een vaste tijd nadat je het voor het laatst deed',
      'Herinneringen voordat een taak vervalt, op de dag zelf en als hij te laat is',
      'Widgets voor het beginscherm en het toegangsscherm',
      'Deel taken via iCloud met je gezin en zie wie wat heeft gedaan',
      'Synchroniseert tussen iPhone, iPad en Mac',
    ],
    reviewsTitle: 'Geliefd omdat het alles op de rails houdt',
    reviews: [],
    freeTitle: 'Gratis om te beginnen',
    freeBody: 'Houd gratis tot 5 taken bij. Recurrence Premium geeft je onbeperkt taken en gedeelde taken, met een maand- of jaarabonnement of een eenmalige levenslange aankoop.',
    faqTitle: 'Vragen',
    faq: [
      { q: 'Wat is het verschil tussen de app Taken en een to-dolijst?', a: 'Een to-dolijst vergeet een taak zodra je hem afvinkt. De app Taken plant de volgende keer en bewaart elke voltooiing, met notities, zodat je altijd weet wanneer je iets voor het laatst deed.' },
      { q: 'Kan ik taken delen met mijn gezin?', a: 'Ja. Deel elke taak via iCloud en de mensen die je uitnodigt, kunnen hem ook afvinken. De geschiedenis van elke taak laat zien wie hem wanneer heeft voltooid.' },
      { q: 'Wat als ik een taak mis?', a: 'Hij komt bij Te laat te staan en blijft je eraan herinneren. Kies voor taken die gewoon opnieuw moeten beginnen als je eraan toekomt een schema dat telt vanaf de laatste voltooiing, zodat gemiste weken zich niet opstapelen.' },
    ],
  },

  features: {
    meta: {
      title: 'Functies: schema’s, herinneringen en geschiedenis | Taken',
      description: 'Flexibele herhaalschema’s, herinneringen voor en na de vervaldatum, een volledige geschiedenis met notities, widgets, delen via iCloud en sync tussen je apparaten.',
    },
    h1: 'Alles wat je nodig hebt om bij te blijven met wat terugkomt',
    intro: 'De app Taken draait om één idee: een terugkerende taak is nooit echt af. Hij komt terug, en dan helpt het om te weten wanneer je hem voor het laatst deed.',
    sections: [
      {
        title: 'Herhaal volgens elk schema',
        body: 'Laat een taak herhalen op vaste data, zoals elke donderdag of de 1e van de maand, of een vaste tijd nadat je hem deed, zoals 6 weken na je laatste knipbeurt.',
        points: ['Dagelijkse, wekelijkse, maandelijkse en jaarlijkse schema’s', 'Herhaal een vaste tijd na de laatste voltooiing', 'Vergrendel een taak zodat je hem niet kunt afvinken voordat hij vervalt'],
        screen: 'add',
      },
      {
        title: 'Een volledige geschiedenis voor elke routine',
        body: 'Elke voltooiing wordt bewaard met de datum en een optionele notitie. Overgeslagen keren worden ook vastgelegd, zodat het overzicht eerlijk blijft.',
        points: ['Notities bij elke voltooiing', 'Voltooid of overgeslagen, het wordt vastgelegd', 'Zie hoe vaak een taak echt gebeurt'],
        screen: 'history',
      },
      {
        title: 'Herinneringen die bij de taak passen',
        body: 'Krijg een melding dagen voordat iets vervalt, op de dag zelf of als het te laat is. Stel standaardwaarden één keer in, of pas elke taak aan.',
        points: ['Voor, op en na de vervaldatum', 'Meldingen per taak instellen', 'Vink taken af met Siri-opdrachten'],
        screen: 'home',
      },
      {
        title: 'Je lijst in één oogopslag',
        body: 'Widgets laten zien wat te laat is, wat vandaag vervalt en wat binnenkort komt, direct op je beginscherm of toegangsscherm.',
        points: ['Widgets voor beginscherm en toegangsscherm', 'Filter een widget op één categorie', 'Categorieën, zoeken en filters in de app'],
        screen: 'widgets',
      },
    ],
  },

  useCasesHub: {
    meta: {
      title: 'Huishouden, rekeningen, huisdieren en meer | Taken',
      description: 'Ideeën voor de app Taken: huishouden, rekeningen, medicijnen voor huisdieren, onderhoud aan huis en auto, planten, zelfzorg en het gezin, met kant-en-klare lijsten.',
    },
    h1: 'Wat wil jij bijhouden?',
    intro: 'De app Taken werkt voor alles wat terugkomt. Dit zijn de populairste manieren waarop mensen hem gebruiken, elk met een kant-en-klare lijst om mee te beginnen.',
  },

  useCases: {
    chores: {
      meta: { title: 'Huishoudapp voor terugkerende klusjes | Taken', description: 'Afval, was en schoonmaken: de app Taken houdt terugkerende klusjes bij, herinnert je als ze moeten gebeuren en laat zien wanneer ze voor het laatst zijn gedaan.' },
      name: 'Huishouden',
      blurb: 'Afval, was, schoonmaken',
      h1: 'Een huishoudapp die onthoudt wanneer je het voor het laatst deed',
      intro: 'Sommige klusjes hebben een vaste dag, zoals het afval op donderdagavond. Andere moeten gewoon af en toe, zoals het beddengoed wassen. De app Taken kan allebei en houdt een geschiedenis bij, zodat niemand hoeft te gokken.',
      sampleTitle: 'Een huishoudlijst om mee te beginnen',
      sample: [
        { name: 'Afval buitenzetten', schedule: 'Elke donderdag' },
        { name: 'Beddengoed wassen', schedule: '1 week na voltooiing' },
        { name: 'Planten water geven', schedule: '1 week na voltooiing' },
        { name: 'Luchtfilter vervangen', schedule: '3 maanden na voltooiing' },
      ],
      points: [
        { title: 'Vaste dagen of flexibele tussenpozen', body: 'Het afval gaat elke donderdag buiten. Het beddengoed wordt een week na de vorige keer gewassen, wanneer dat ook was.' },
        { title: 'Verdeel het werk', body: 'Deel klusjes met je huisgenoten en zie wie wat heeft gedaan.' },
        { title: 'Geen achterstand na een drukke week', body: 'Taken die herhalen vanaf de laatste voltooiing beginnen gewoon opnieuw als je eraan toekomt.' },
      ],
      screen: 'home',
      related: ['family', 'home-maintenance', 'plants'],
    },
    bills: {
      meta: { title: 'App voor herinneringen aan rekeningen en abonnementen | Taken', description: 'Vergeet nooit meer de huur, je creditcard of een verlenging. De app Taken herinnert je voordat rekeningen vervallen en bewaart elke betaling.' },
      name: 'Rekeningen en abonnementen',
      blurb: 'Huur, creditcard, verlengingen',
      h1: 'Herinneringen voordat rekeningen vervallen, en een overzicht achteraf',
      intro: 'Zet elke rekening op de vervaldatum en krijg dagen van tevoren een herinnering. Markeer hem als betaald en voeg een notitie toe, zoals het bedrag of een bevestigingsnummer, zodat je het later terugvindt.',
      sampleTitle: 'Een lijst met rekeningen om mee te beginnen',
      sample: [
        { name: 'Huur betalen', schedule: 'Elke maand op de 1e' },
        { name: 'Creditcard betalen', schedule: 'Elke maand op de 20e' },
        { name: 'Bekijk abonnementen', schedule: '3 maanden na voltooiing' },
      ],
      points: [
        { title: 'Dagen van tevoren een herinnering', body: 'Kies per rekening hoe vroeg je ervan wilt horen.' },
        { title: 'Notities bij elke betaling', body: 'Bewaar het bedrag of het bevestigingsnummer bij elke voltooiing.' },
        { title: 'Verlengingen die je anders vergeet', body: 'Jaarlijkse verlengingen en driemaandelijkse checks staan naast je maandelijkse rekeningen.' },
      ],
      screen: 'history',
      related: ['family', 'home-maintenance', 'car-maintenance'],
    },
    pets: {
      meta: { title: 'Herinneringen voor huisdiermedicijnen en verzorging | Taken', description: 'Onthoud ontworming, vlooienmiddel, trimmen en de dierenarts. De app Taken herinnert je op tijd en legt elke dosis en elke controle vast, met notities.' },
      name: 'Huisdieren',
      blurb: 'Medicijnen, trimmen, dierenarts',
      h1: 'Herinneringen voor je huisdier, met een overzicht van elke dosis',
      intro: 'Maandelijkse middeltjes, om de paar weken trimmen en een jaarlijkse controle: je raakt snel de tel kwijt. De app Taken herinnert je eraan en legt alles vast, zodat je de dierenarts precies kunt vertellen wanneer de laatste dosis was.',
      sampleTitle: 'Een lijst voor je huisdier om mee te beginnen',
      sample: [
        { name: 'Hartwormmiddel', schedule: 'Elke maand op de 1e' },
        { name: 'Vlooien- en tekenmiddel', schedule: 'Elke maand op de 15e' },
        { name: 'Hond trimmen', schedule: '6 weken na voltooiing' },
        { name: 'Controle bij de dierenarts', schedule: '1 jaar na voltooiing' },
      ],
      points: [
        { title: 'Weet wanneer de laatste dosis was', body: 'De geschiedenis toont elke voltooiing, zodat je niets dubbel geeft of overslaat.' },
        { title: 'Notities van de dierenarts', body: 'Noteer bij elke controle het gewicht of wat er is voorgeschreven.' },
        { title: 'Gedeeld met het hele huis', body: 'Wie het middel geeft, vinkt het af, en iedereen ziet het.' },
      ],
      screen: 'history',
      related: ['family', 'chores', 'self-care'],
    },
    'home-maintenance': {
      meta: { title: 'App voor onderhoud aan huis | Taken', description: 'Luchtfilters, waterfilters, rookmelders en seizoensklussen: de app Taken herinnert je als onderhoud aan huis nodig is en houdt een volledig logboek bij.' },
      name: 'Onderhoud aan huis',
      blurb: 'Filters, rookmelders, seizoensklussen',
      h1: 'Herinneringen voor de klussen die je maar een paar keer per jaar doet',
      intro: 'Filters, rookmelders en seizoensklussen komen zo zelden langs dat je ze makkelijk vergeet. De app Taken telt vanaf de laatste keer en laat je weten wanneer het weer tijd is.',
      sampleTitle: 'Een onderhoudslijst om mee te beginnen',
      sample: [
        { name: 'Luchtfilter vervangen', schedule: '3 maanden na voltooiing' },
        { name: 'Waterfilter vervangen', schedule: '6 maanden na voltooiing' },
        { name: 'Rookmelders testen', schedule: '6 maanden na voltooiing' },
      ],
      points: [
        { title: 'Telt vanaf de laatste keer', body: 'Het filter te laat vervangen? De volgende herinnering schuift mee.' },
        { title: 'Een logboek voor je huis', body: 'Noteer bij elke klus de filtermaat of de naam van de vakman.' },
        { title: 'Niets in je agenda', body: 'Houd zeldzame klussen uit je agenda tot ze nodig zijn.' },
      ],
      screen: 'history',
      related: ['chores', 'car-maintenance', 'bills'],
    },
    'car-maintenance': {
      meta: { title: 'App voor herinneringen aan auto-onderhoud | Taken', description: 'Olie verversen, bandenspanning en ruitenwissers: de app Taken herinnert je als onderhoud aan je auto nodig is en bewaart kilometerstand en notities.' },
      name: 'Auto-onderhoud',
      blurb: 'Olie, banden, ruitenwissers',
      h1: 'Herinneringen voor auto-onderhoud, met de kilometerstand in de notities',
      intro: 'Olie verversen, banden controleren en nieuwe ruitenwissers hebben elk hun eigen schema. De app Taken houdt ze bij elkaar en onthoudt wat je de vorige keer deed.',
      sampleTitle: 'Een lijst voor de auto om mee te beginnen',
      sample: [
        { name: 'Olie verversen', schedule: '6 maanden na voltooiing' },
        { name: 'Bandenspanning controleren', schedule: '1 maand na voltooiing' },
        { name: 'Ruitenwissers vervangen', schedule: '1 jaar na voltooiing' },
        { name: 'Auto wassen', schedule: '2 weken na voltooiing' },
      ],
      points: [
        { title: 'Kilometerstand bij elke beurt', body: 'Voeg de kilometerstand toe als notitie wanneer je een taak voltooit.' },
        { title: 'Al je auto’s in één lijst', body: 'Gebruik een categorie per auto om ze uit elkaar te houden.' },
        { title: 'Op tijd een seintje', body: 'Krijg een herinnering voordat een beurt nodig is, niet erna.' },
      ],
      screen: 'home',
      related: ['home-maintenance', 'bills', 'family'],
    },
    plants: {
      meta: { title: 'App die je herinnert om planten water te geven | Taken', description: 'Geef elke plant water op zijn eigen schema. De app Taken herinnert je wanneer een plant water nodig heeft, telt vanaf de laatste keer en laat zien wie het deed.' },
      name: 'Planten en tuin',
      blurb: 'Water geven, voeden, verpotten',
      h1: 'Herinneringen om water te geven die tellen vanaf de laatste keer',
      intro: 'Planten volgen de kalender niet. De app Taken herinnert je een vaste tijd na de laatste keer water geven, dus als je later water geeft, schuift de volgende keer mee.',
      sampleTitle: 'Een plantenlijst om mee te beginnen',
      sample: [
        { name: 'Planten water geven', schedule: '1 week na voltooiing' },
      ],
      points: [
        { title: 'Vanaf de laatste keer water geven', body: 'De volgende herinnering voor elke plant begint als je hem echt water hebt gegeven.' },
        { title: 'Zie wie water gaf', body: 'Als een plantentaak gedeeld is, laat de geschiedenis zien wie water gaf en wanneer.' },
        { title: 'Notities per plant', body: 'Noteer voeden of verpotten naast het logboek voor water geven.' },
      ],
      screen: 'history',
      related: ['chores', 'family', 'home-maintenance'],
    },
    'self-care': {
      meta: { title: 'Herinneringen voor kapper, tandarts en meer | Taken', description: 'Onthoud de kapper, de tandarts, een nieuwe tandenborstel en je vitamines. De app Taken herinnert je op tijd en weet wanneer je voor het laatst ging.' },
      name: 'Zelfzorg',
      blurb: 'Kapper, tandarts, vitamines',
      h1: 'Herinneringen voor afspraken die je makkelijk uitstelt',
      intro: 'Elke zes weken naar de kapper, twee keer per jaar naar de tandarts en elke drie maanden een nieuwe tandenborstel. De app Taken onthoudt de data, zodat jij dat niet hoeft te doen.',
      sampleTitle: 'Een zelfzorglijst om mee te beginnen',
      sample: [
        { name: 'Naar de kapper', schedule: '6 weken na voltooiing' },
        { name: 'Tandenborstel vervangen', schedule: '3 maanden na voltooiing' },
        { name: 'Tandartscontrole', schedule: '6 maanden na voltooiing' },
        { name: 'Vitamines innemen', schedule: 'Elke dag' },
      ],
      points: [
        { title: 'Weet wanneer je voor het laatst ging', body: 'De geschiedenis beantwoordt “wanneer was mijn laatste controle?” in een seconde.' },
        { title: 'Dagelijks of twee keer per jaar', body: 'Dagelijkse gewoontes en zeldzame afspraken staan in één lijst.' },
        { title: 'Standaard privé', body: 'Je taken blijven in je iCloud-account, tenzij je ze deelt.' },
      ],
      screen: 'home',
      related: ['pets', 'chores', 'bills'],
    },
    family: {
      meta: { title: 'Gedeelde taken en klusjes voor het gezin | Taken', description: 'Deel terugkerende taken via iCloud met je gezin. Iedereen kan dingen afvinken en de geschiedenis van elke taak laat zien wie het deed en wanneer.' },
      name: 'Gedeelde gezinstaken',
      blurb: 'Zie wie het deed, en wanneer',
      h1: 'Gedeelde terugkerende taken voor het hele huishouden',
      intro: 'Deel taken via iCloud en iedereen die je uitnodigt, kan ze voltooien. De geschiedenis laat zien wie wat heeft gedaan, dus geen “heb jij de hond al eten gegeven?” meer.',
      sampleTitle: 'Een gedeelde lijst voor het huishouden',
      sample: [
        { name: 'Afval buitenzetten', schedule: 'Elke donderdag' },
        { name: 'Planten water geven', schedule: '1 week na voltooiing' },
        { name: 'Hartwormmiddel', schedule: 'Elke maand op de 1e' },
      ],
      points: [
        { title: 'Gedeeld via iCloud', body: 'Nodig gezinsleden uit voor elke taak met delen via iCloud. Ze hebben alleen de app Taken en een iCloud-account nodig.' },
        { title: 'Zie wie het deed', body: 'Elke voltooiing van een gedeelde taak laat zien wie hem afvinkte.' },
        { title: 'Iedereen krijgt een herinnering', body: 'Ieder stelt de herinneringen in die bij hem of haar passen.' },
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
      title: 'Support en hulp | Taken',
      description: 'Hulp bij de app Taken: synchroniseren, delen, herinneringen, widgets en Premium. Antwoorden op veelgestelde vragen en hoe je ons bereikt.',
    },
    h1: 'Hoe kunnen we helpen?',
    intro: 'Antwoorden op de meestgestelde vragen over de app Taken.',
    contact: { q: 'Heb je nog een vraag?', a: 'Mail ons op support@shayesapps.com.' },
    faqTitle: 'Veelgestelde vragen',
    faq: [
      { q: 'Mijn taken synchroniseren niet tussen apparaten.', a: 'De app Taken synchroniseert via iCloud. Controleer op elk apparaat dat je met hetzelfde Apple Account bij iCloud bent ingelogd, online bent en dat je iCloud-opslag niet vol is. Controleer ook in de Instellingen-app, onder je naam > iCloud, dat Taken iCloud mag gebruiken. In Taken zie je de synchronisatiestatus bij Instellingen > iCloud. Synchroniseert het nog steeds niet, tik daar dan op ‘Deel synchronisatierapport’ en stuur ons het rapport.' },
      { q: 'Hoe deel ik taken met iemand?', a: 'Houd een taak in je lijst ingedrukt en kies Deel, of tik op de deelknap bovenaan de taak. Kies wie je uitnodigt en of die persoon wijzigingen mag maken of alleen mag bekijken. De mensen die je uitnodigt, hebben de app Taken en een iCloud-account nodig. Om te stoppen met delen open je hetzelfde menu, dat nu Delen heet. Als je een gedeelde taak verwijdert, wordt hij voor iedereen verwijderd.' },
      { q: 'Ik krijg geen herinneringen.', a: 'Controleer eerst in de Instellingen-app onder Berichtgeving dat meldingen voor Taken zijn toegestaan en dat een focus ze niet dempt. In Taken zie je bij Instellingen > Meldingen of de toestemming aan staat. Elke taak heeft eigen herinneringen in het gedeelte Meldingen als je hem wijzigt: voordat hij vervalt, op de dag zelf of als hij te laat is. Met Instellingen > Standaardwaarden > Meldingen kies je de herinneringen waarmee nieuwe taken beginnen. iOS beperkt hoeveel herinneringen een app vooruit kan plannen, dus open Taken af en toe om ze te blijven krijgen.' },
      { q: 'Hoe herstel ik mijn Premium-aankoop?', a: 'Ga in Taken naar Instellingen, tik op Ontdek in de banner van Recurrence Premium en tik dan onderaan het scherm op Herstel. Zorg dat je bent ingelogd met het Apple Account waarmee je Premium hebt gekocht.' },
      { q: 'Kan ik Premium eerst uitproberen?', a: 'Ja. Recurrence Premium heeft een gratis proefperiode, die je in de App Store ziet voordat je een abonnement neemt.' },
      { q: 'Werkt Premium op al mijn apparaten?', a: 'Ja. Eén aankoop ontgrendelt Premium op iPhone, iPad en Mac, en je kunt hem met je gezin delen via Delen met gezin.' },
      { q: 'Hoe zeg ik mijn abonnement op?', a: 'Abonnementen beheer je in de instellingen van je Apple Account. Je kunt op elk moment opzeggen, uiterlijk 24 uur voor de volgende verlenging.' },
    ],
  },

  tools,
  screenAlt: {
    home: 'De lijst in de app Taken op iPhone met taken die te laat zijn, vandaag vervallen en binnenkort komen',
    history: 'De voltooiingsgeschiedenis van een taak met data en notities',
    widgets: 'Widgets van de app Taken op het beginscherm van iPhone',
    add: 'Een taak wijzigen die 4 weken na de laatste voltooiing herhaalt',
  },

  labels: {
    sampleList: 'Voorbeeldlijst',
    whatYouGet: 'Waarom het werkt',
    relatedUseCases: 'Meer ideeën',
    allUseCases: 'Alle ideeën',
    comparedOn: 'Vergeleken op',
    feature: 'Functie',
    whenOtherTitle: 'Wanneer de andere app beter bij je past',
    verdictTitle: 'Kort gezegd',
    lastChecked: 'Laatst gecontroleerd',
    lastUpdated: 'Laatst bijgewerkt',
    faqTitle: 'Vragen',
    readMore: 'Meer weten',
    fiveStars: '5 van 5 sterren',
  },
};

export default nl;
