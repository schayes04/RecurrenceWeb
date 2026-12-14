// Slovak copy, written from en-US. Formal "vy". The app isn't localized in Slovak
// yet, so it's called Recurrence and its buttons are quoted in English.

import type { SiteContent } from './types';
import enUS from './en-US';
import tools from './tools/sk';

const sk: SiteContent = {
  home: {
    meta: {
      title: 'Recurrence: opakované úlohy na iPhone, iPad a Mac',
      description: 'Domáce práce, platby, lieky pre zvieratká a údržba domu. Recurrence vám pripomenie opakované úlohy a zapamätá si, kedy ste ich urobili. Zadarmo na začiatok.',
    },
    heroAccentBefore: 'Majte pod kontrolou každú ',
    heroAccent: 'opakovanú úlohu',
    heroAccentAfter: '',
    intro: 'Domáce práce, platby, lieky pre zvieratká a údržba domu. Recurrence vám pripomenie, keď je niečo treba, a pamätá si každé splnenie.',
    useCasesTitle: 'Jedna aplikácia na všetko, čo sa opakuje',
    useCasesIntro: 'Od vynášania smetí po každoročnú návštevu veterinára, každá úloha má vlastný plán a históriu.',
    historyKicker: 'História',
    historyTitle: 'Viete presne, kedy ste to robili naposledy',
    historyBody: 'Každé splnenie sa uloží s dátumom a voliteľnou poznámkou, takže vidíte, kedy sa menil filter, čo predpísal veterinár alebo koľko stála posledná oprava. Vynechali ste týždeň? Aj to sa zapíše.',
    bullets: [
      'Opakovanie podľa kalendára alebo určitý čas po poslednom splnení',
      'Pripomienky pred termínom, v deň termínu a po ňom',
      'Widgety na plochu aj zamknutú obrazovku',
      'Zdieľanie úloh s rodinou cez iCloud a prehľad, kto čo urobil',
      'Synchronizácia medzi iPhonom, iPadom a Macom',
    ],
    reviewsTitle: 'Obľúbená, lebo drží všedné dni v poriadku',
    reviews: [],
    freeTitle: 'Zadarmo na začiatok',
    freeBody: 'Až 5 úloh môžete sledovať zadarmo. Recurrence Premium odomkne neobmedzené a zdieľané úlohy, ako mesačné alebo ročné predplatné, alebo ako jednorazový doživotný nákup.',
    faqTitle: 'Otázky',
    faq: [
      { q: 'Čím sa Recurrence líši od zoznamu úloh?', a: 'Zoznam úloh na úlohu zabudne, keď ju odškrtnete. Recurrence naplánuje ďalší termín a uloží každé splnenie aj s poznámkami, takže vždy viete, kedy ste niečo robili naposledy.' },
      { q: 'Môžem úlohy zdieľať s rodinou?', a: 'Áno. Zdieľajte ľubovoľnú úlohu cez iCloud a pozvaní ju môžu tiež odškrtávať. História každej úlohy ukazuje, kto ju splnil a kedy.' },
      { q: 'Čo ak úlohu nestihnem?', a: 'Presunie sa medzi oneskorené a ďalej vám ju pripomína. Pri úlohách, ktoré majú jednoducho začať odznova, keď ich urobíte, zvoľte opakovanie od posledného splnenia, aby sa zmeškané týždne nehromadili.' },
      { q: 'Je aplikácia v slovenčine?', a: 'Zatiaľ nie. Tento web je v slovenčine, ale aplikácia je zatiaľ v angličtine.' },
    ],
  },

  features: {
    meta: {
      title: 'Funkcie: plány, pripomienky a história | Recurrence',
      description: 'Flexibilné opakovanie, pripomienky pred termínom aj po ňom, úplná história s poznámkami, widgety, zdieľanie cez iCloud a synchronizácia medzi zariadeniami.',
    },
    h1: 'Všetko, čo potrebujete, aby ste stíhali to, čo sa opakuje',
    intro: 'Recurrence stojí na jednej myšlienke: opakovaná úloha nie je nikdy úplne hotová. Vracia sa a pomáha vedieť, kedy ste ju robili naposledy.',
    sections: [
      {
        title: 'Opakujte podľa ľubovoľného plánu',
        body: 'Nastavte opakovanie na kalendárne dni, napríklad každý štvrtok alebo 1. v mesiaci, alebo určitý čas po poslednom splnení, napríklad 6 týždňov po poslednom strihaní.',
        points: ['Denné, týždenné, mesačné aj ročné plány', 'Opakovanie určitý čas po poslednom splnení', 'Zamknite úlohu, aby sa nedala odškrtnúť pred termínom'],
        screen: 'add',
      },
      {
        title: 'Úplná história každej rutiny',
        body: 'Každé splnenie sa uloží s dátumom a voliteľnou poznámkou. Vynechanie tiež, aby bol záznam poctivý.',
        points: ['Poznámky ku každému splneniu', 'Splnené aj vynechané, všetko sa zapíše', 'Uvidíte, ako často úlohu naozaj robíte'],
        screen: 'history',
      },
      {
        title: 'Pripomienky šité na mieru úlohe',
        body: 'Dostaňte upozornenie pár dní pred termínom, v deň termínu alebo po ňom. Predvolené nastavenie zadajte raz, alebo upravte každú úlohu zvlášť.',
        points: ['Pred termínom, v deň termínu aj po ňom', 'Upozornenia pre každú úlohu zvlášť', 'Plňte úlohy cez skratky Siri'],
        screen: 'home',
      },
      {
        title: 'Váš zoznam na prvý pohľad',
        body: 'Widgety ukazujú, čo je po termíne, čo je na dnes a čo sa blíži, priamo na ploche alebo zamknutej obrazovke.',
        points: ['Widgety na plochu aj zamknutú obrazovku', 'Filtrovanie widgetu na jednu kategóriu', 'Kategórie, hľadanie a filtre v aplikácii'],
        screen: 'widgets',
      },
    ],
  },

  useCasesHub: {
    meta: {
      title: 'Domáce práce, platby, zvieratká a ďalšie | Recurrence',
      description: 'Nápady pre Recurrence: domáce práce, platby, lieky pre zvieratká, údržba domu a auta, rastliny, starostlivosť o seba a rodina, s hotovými zoznamami.',
    },
    h1: 'Čo chcete mať pod kontrolou?',
    intro: 'Recurrence sa hodí na všetko, čo sa opakuje. Tu sú najobľúbenejšie spôsoby použitia, každý s hotovým zoznamom na začiatok.',
  },

  useCases: {
    chores: {
      meta: { title: 'Aplikácia na opakované domáce práce | Recurrence', description: 'Smeti, pranie a upratovanie: Recurrence stráži opakované domáce práce, pripomenie ich, keď sú na rade, a ukáže, kedy sa robili naposledy.' },
      name: 'Domáce práce',
      blurb: 'Smeti, pranie, upratovanie',
      h1: 'Plán domácich prác, ktorý si pamätá, kedy ste ich robili',
      intro: 'Niektoré práce majú pevný deň, napríklad vynášanie smetí vo štvrtok. Iné stačí robiť raz za čas, napríklad pranie posteľnej bielizne. Recurrence zvládne oboje a vedie históriu, takže nikto nemusí hádať.',
      sampleTitle: 'Zoznam domácich prác na začiatok',
      sample: [
        { name: 'Vyniesť smeti', schedule: 'Každý štvrtok' },
        { name: 'Vyprať posteľnú bielizeň', schedule: '1 týždeň po splnení' },
        { name: 'Poliať kvety', schedule: '1 týždeň po splnení' },
        { name: 'Vymeniť vzduchový filter', schedule: '3 mesiace po splnení' },
      ],
      points: [
        { title: 'Pevné dni alebo pružné intervaly', body: 'Smeti idú von každý štvrtok. Posteľná bielizeň sa perie týždeň po poslednom praní, nech bolo kedykoľvek.' },
        { title: 'Rozdeľte si prácu', body: 'Zdieľajte domáce práce s domácnosťou a uvidíte, kto čo urobil.' },
        { title: 'Nič sa nenahromadí ani po náročnom týždni', body: 'Úlohy opakované od posledného splnenia jednoducho začnú odznova, keď ich urobíte.' },
      ],
      screen: 'home',
      related: ['family', 'home-maintenance', 'plants'],
    },
    bills: {
      meta: { title: 'Aplikácia na pripomienky platieb a predplatného | Recurrence', description: 'Nezabudnite na nájom, splátku kreditky ani obnovenie. Recurrence vám platby pripomenie pred splatnosťou a uloží každú z nich.' },
      name: 'Platby a predplatné',
      blurb: 'Nájom, kreditka, obnovenia',
      h1: 'Pripomienky pred splatnosťou a záznam po zaplatení',
      intro: 'Nastavte každú platbu na jej splatnosť a dostaňte pripomienku pár dní vopred. Označte ju ako zaplatenú a pridajte poznámku, napríklad sumu alebo číslo potvrdenia, aby ste ju neskôr našli.',
      sampleTitle: 'Zoznam platieb na začiatok',
      sample: [
        { name: 'Zaplatiť nájom', schedule: 'Každý mesiac 1. dňa' },
        { name: 'Splatiť kreditnú kartu', schedule: 'Každý mesiac 20. dňa' },
        { name: 'Prejsť predplatné', schedule: '3 mesiace po splnení' },
      ],
      points: [
        { title: 'Pripomienky s predstihom', body: 'Pri každej platbe si vyberte, ako skoro o nej chcete vedieť.' },
        { title: 'Poznámky ku každej platbe', body: 'Ku každému splneniu si uložte sumu alebo číslo potvrdenia.' },
        { title: 'Obnovenia, na ktoré by ste zabudli', body: 'Ročné obnovenia a štvrťročné kontroly sú vedľa mesačných platieb.' },
      ],
      screen: 'history',
      related: ['family', 'home-maintenance', 'car-maintenance'],
    },
    pets: {
      meta: { title: 'Pripomienky liekov a starostlivosti o zvieratká | Recurrence', description: 'Pamätajte na odčervenie, prípravok proti blchám, strihanie a veterinára. Recurrence vám všetko včas pripomenie a zapíše každú dávku aj prehliadku.' },
      name: 'Starostlivosť o zvieratká',
      blurb: 'Lieky, strihanie, veterinár',
      h1: 'Pripomienky starostlivosti o zvieratko so záznamom každej dávky',
      intro: 'Mesačné lieky, strihanie každých pár týždňov a ročná prehliadka sa ľahko pletú. Recurrence vám ich pripomenie a každú zapíše, takže veterinárovi poviete presne, kedy bola posledná dávka.',
      sampleTitle: 'Zoznam pre zvieratko na začiatok',
      sample: [
        { name: 'Liek proti srdcovým červom', schedule: 'Každý mesiac 1. dňa' },
        { name: 'Prípravok proti blchám a kliešťom', schedule: 'Každý mesiac 15. dňa' },
        { name: 'Ostrihať psa', schedule: '6 týždňov po splnení' },
        { name: 'Prehliadka u veterinára', schedule: '1 rok po splnení' },
      ],
      points: [
        { title: 'Viete, kedy bola posledná dávka', body: 'História ukazuje každé splnenie, takže nič nedáte dvakrát ani nevynecháte.' },
        { title: 'Poznámky od veterinára', body: 'Pri každej prehliadke si zapíšte váhu alebo predpísané lieky.' },
        { title: 'Zdieľané s domácnosťou', body: 'Kto liek podá, ten ho odškrtne, a všetci to vidia.' },
      ],
      screen: 'history',
      related: ['family', 'chores', 'self-care'],
    },
    'home-maintenance': {
      meta: { title: 'Aplikácia na údržbu domu | Recurrence', description: 'Vzduchové a vodné filtre, detektory dymu a sezónne práce: Recurrence vám pripomenie údržbu domu, keď je na rade, a vedie jej úplný záznam.' },
      name: 'Údržba domu',
      blurb: 'Filtre, detektory dymu, sezónne práce',
      h1: 'Pripomienky údržby, ktorú robíte len párkrát do roka',
      intro: 'Filtre, detektory dymu a sezónne práce prichádzajú tak zriedka, že sa na ne ľahko zabudne. Recurrence počíta od posledného splnenia a povie vám, kedy je zase čas.',
      sampleTitle: 'Zoznam údržby na začiatok',
      sample: [
        { name: 'Vymeniť vzduchový filter', schedule: '3 mesiace po splnení' },
        { name: 'Vymeniť vodný filter', schedule: '6 mesiacov po splnení' },
        { name: 'Otestovať detektory dymu', schedule: '6 mesiacov po splnení' },
      ],
      points: [
        { title: 'Počíta od posledného splnenia', body: 'Vymenili ste filter neskôr? Ďalšia pripomienka sa posunie s ním.' },
        { title: 'Záznam pre váš dom', body: 'Ku každej práci si poznačte veľkosť filtra alebo meno remeselníka.' },
        { title: 'Nič v kalendári', body: 'Zriedkavé práce nechajte mimo kalendára, kým nebudú na rade.' },
      ],
      screen: 'history',
      related: ['chores', 'car-maintenance', 'bills'],
    },
    'car-maintenance': {
      meta: { title: 'Aplikácia na pripomienky údržby auta | Recurrence', description: 'Výmena oleja, tlak v pneumatikách a stierače: Recurrence vám pripomenie údržbu auta, keď je na rade, a zapíše nájazd aj poznámky.' },
      name: 'Údržba auta',
      blurb: 'Olej, pneumatiky, stierače',
      h1: 'Pripomienky údržby auta s nájazdom v poznámkach',
      intro: 'Výmena oleja, kontrola pneumatík a nové stierače majú každá iný plán. Recurrence ich drží pohromade a pamätá si, čo ste robili minule.',
      sampleTitle: 'Zoznam pre auto na začiatok',
      sample: [
        { name: 'Výmena oleja', schedule: '6 mesiacov po splnení' },
        { name: 'Skontrolovať tlak v pneumatikách', schedule: '1 mesiac po splnení' },
        { name: 'Vymeniť stierače', schedule: '1 rok po splnení' },
        { name: 'Umyť auto', schedule: '2 týždne po splnení' },
      ],
      points: [
        { title: 'Nájazd pri každom servise', body: 'Pri splnení úlohy pridajte stav tachometra ako poznámku.' },
        { title: 'Všetky autá v jednom zozname', body: 'Pre každé auto použite vlastnú kategóriu.' },
        { title: 'Pripomienky vopred', body: 'Dozviete sa o servise skôr, než je na rade, nie až potom.' },
      ],
      screen: 'home',
      related: ['home-maintenance', 'bills', 'family'],
    },
    plants: {
      meta: { title: 'Aplikácia na pripomienky polievania kvetov | Recurrence', description: 'Polievajte každú rastlinu podľa jej plánu. Recurrence vám pripomenie, kedy potrebuje vodu, počíta od posledného poliatia a ukáže, kto polieval.' },
      name: 'Rastliny a záhrada',
      blurb: 'Polievanie, hnojenie, presádzanie',
      h1: 'Pripomienky polievania, ktoré počítajú od posledného poliatia',
      intro: 'Rastliny sa neriadia kalendárom. Recurrence vám pripomenie poliatie určitý čas po tom poslednom, takže keď polejete neskôr, posunie sa aj ďalšie.',
      sampleTitle: 'Zoznam rastlín na začiatok',
      sample: [
        { name: 'Poliať kvety', schedule: '1 týždeň po splnení' },
      ],
      points: [
        { title: 'Od posledného poliatia', body: 'Ďalšia pripomienka každej rastliny sa počíta od chvíle, keď ste ju naozaj poliali.' },
        { title: 'Uvidíte, kto polieval', body: 'Keď je úloha s rastlinami zdieľaná, história ukáže, kto a kedy polieval.' },
        { title: 'Poznámky ku každej rastline', body: 'Zapisujte hnojenie alebo presádzanie vedľa záznamov o polievaní.' },
      ],
      screen: 'history',
      related: ['chores', 'family', 'home-maintenance'],
    },
    'self-care': {
      meta: { title: 'Pripomienky kaderníka, zubára a ďalšieho | Recurrence', description: 'Pamätajte na kaderníka, zubára, novú zubnú kefku a vitamíny. Recurrence vám všetko včas pripomenie a vie, kedy ste tam boli naposledy.' },
      name: 'Starostlivosť o seba',
      blurb: 'Kaderník, zubár, vitamíny',
      h1: 'Pripomienky starostlivosti o seba pre návštevy, ktoré sa ľahko odkladajú',
      intro: 'Strihanie každých šesť týždňov, zubár dvakrát do roka a nová kefka každé tri mesiace. Recurrence si dátumy pamätá za vás.',
      sampleTitle: 'Zoznam starostlivosti o seba na začiatok',
      sample: [
        { name: 'Ostrihať sa', schedule: '6 týždňov po splnení' },
        { name: 'Vymeniť zubnú kefku', schedule: '3 mesiace po splnení' },
        { name: 'Prehliadka u zubára', schedule: '6 mesiacov po splnení' },
        { name: 'Vziať si vitamíny', schedule: 'Každý deň' },
      ],
      points: [
        { title: 'Viete, kedy ste tam boli', body: 'História odpovie na „kedy som bol naposledy na prehliadke?“ za sekundu.' },
        { title: 'Denne alebo dvakrát ročne', body: 'Denné návyky aj zriedkavé návštevy v jednom zozname.' },
        { title: 'Predvolene súkromné', body: 'Vaše úlohy zostávajú vo vašom účte iCloud, kým ich nezdieľate.' },
      ],
      screen: 'home',
      related: ['pets', 'chores', 'bills'],
    },
    family: {
      meta: { title: 'Zdieľané úlohy a domáce práce pre rodinu | Recurrence', description: 'Zdieľajte opakované úlohy s rodinou cez iCloud. Každý ich môže odškrtnúť a história každej úlohy ukazuje, kto ju urobil a kedy.' },
      name: 'Zdieľané rodinné úlohy',
      blurb: 'Kto to urobil a kedy',
      h1: 'Zdieľané opakované úlohy pre celú domácnosť',
      intro: 'Zdieľajte úlohy cez iCloud a každý, koho pozvete, ich môže plniť. História ukazuje, kto sa o čo postaral, takže už žiadne „dal si psovi najesť?“.',
      sampleTitle: 'Zdieľaný zoznam pre domácnosť',
      sample: [
        { name: 'Vyniesť smeti', schedule: 'Každý štvrtok' },
        { name: 'Poliať kvety', schedule: '1 týždeň po splnení' },
        { name: 'Liek proti srdcovým červom', schedule: 'Každý mesiac 1. dňa' },
      ],
      points: [
        { title: 'Zdieľané cez iCloud', body: 'Pozvite členov rodiny k ľubovoľnej úlohe cez zdieľanie iCloudu. Potrebujú len Recurrence a účet iCloud.' },
        { title: 'Uvidíte, kto to urobil', body: 'Pri každom splnení zdieľanej úlohy je vidieť, kto ju odškrtol.' },
        { title: 'Pripomienky pre každého', body: 'Každý si nastaví pripomienky, ktoré mu vyhovujú.' },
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
      title: 'Podpora a pomoc | Recurrence',
      description: 'Pomoc s Recurrence: synchronizácia, zdieľanie, pripomienky, widgety a Premium. Odpovede na časté otázky a ako nás kontaktovať.',
    },
    h1: 'Ako vám môžeme pomôcť?',
    intro: 'Odpovede na najčastejšie otázky o Recurrence. Aplikácia je v angličtine, preto uvádzame názvy tlačidiel anglicky.',
    contact: { q: 'Máte inú otázku?', a: 'Napíšte nám na support@shayesapps.com.' },
    faqTitle: 'Časté otázky',
    faq: [
      { q: 'Úlohy sa medzi zariadeniami nesynchronizujú.', a: 'Recurrence sa synchronizuje cez iCloud. Na každom zariadení overte, že ste prihlásení do iCloudu rovnakým Apple účtom, ste online a úložisko iCloud nie je plné. V aplikácii Nastavenia pod svojím menom > iCloud tiež overte, že Recurrence môže iCloud používať. V Recurrence ukazuje Settings > iCloud stav synchronizácie. Ak sa to stále nesynchronizuje, klepnite tam na Share Sync Report a pošlite nám hlásenie.' },
      { q: 'Ako s niekým zdieľať úlohy?', a: 'Podržte úlohu v zozname a zvoľte Share, alebo klepnite na tlačidlo zdieľania hore v úlohe. Vyberte, koho pozvete a či môže robiť zmeny, alebo len prezerať. Pozvaní potrebujú Recurrence a účet iCloud. Zdieľanie ukončíte v tej istej ponuke, ktorá sa teraz volá Sharing. Keď zdieľanú úlohu vymažete, vymaže sa všetkým.' },
      { q: 'Nechodia mi pripomienky.', a: 'Najprv v aplikácii Nastavenia v časti Hlásenia overte, že Recurrence smie posielať hlásenia a že ich nestlmuje žiadny režim sústredenia. V Recurrence ukazuje Settings > Notifications, či je povolenie zapnuté. Každá úloha má pri úprave vlastné pripomienky v časti Notifications: pred termínom, v deň termínu alebo po ňom. Settings > Defaults > Notifications určuje, s akými pripomienkami začínajú nové úlohy. iOS obmedzuje, koľko pripomienok môže aplikácia naplánovať dopredu, preto Recurrence občas otvorte, aby chodili ďalej.' },
      { q: 'Ako obnoviť nákup Premium?', a: 'V Recurrence prejdite do Settings, na banneri Recurrence Premium klepnite na Explore a potom dole na obrazovke na Restore. Uistite sa, že ste prihlásení Apple účtom, ktorým ste Premium kúpili.' },
      { q: 'Môžem si Premium najprv vyskúšať?', a: 'Áno. Recurrence Premium ponúka skúšobné obdobie zadarmo, ktoré uvidíte v App Store ešte pred predplatením.' },
      { q: 'Funguje Premium na všetkých mojich zariadeniach?', a: 'Áno. Jeden nákup odomkne Premium na iPhone, iPade aj Macu a cez Rodinné zdieľanie ho môžete zdieľať s rodinou.' },
      { q: 'Ako zruším predplatné?', a: 'Predplatné spravujete v nastaveniach svojho Apple účtu a môžete ho kedykoľvek zrušiť, najneskôr 24 hodín pred ďalším obnovením.' },
    ],
  },

  tools,
  screenAlt: {
    home: 'Zoznam v Recurrence na iPhone s úlohami po termíne, na dnes a nadchádzajúcimi',
    history: 'História splnení úlohy s dátumami a poznámkami',
    widgets: 'Widgety Recurrence na ploche iPhonu',
    add: 'Úprava úlohy, ktorá sa opakuje 4 týždne po poslednom splnení',
  },

  labels: {
    sampleList: 'Ukážkový zoznam',
    whatYouGet: 'Prečo to funguje',
    relatedUseCases: 'Ďalšie nápady',
    allUseCases: 'Všetky nápady',
    comparedOn: 'Porovnanie podľa',
    feature: 'Funkcia',
    whenOtherTitle: 'Kedy sa vám môže viac hodiť iná aplikácia',
    verdictTitle: 'V skratke',
    lastChecked: 'Naposledy overené',
    lastUpdated: 'Naposledy aktualizované',
    faqTitle: 'Otázky',
    readMore: 'Viac informácií',
    fiveStars: '5 z 5 hviezdičiek',
  },
};

export default sk;
