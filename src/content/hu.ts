// Hungarian copy, written from en-US. Informal "te". The app isn't localized in
// Hungarian yet, so it's called Recurrence and its buttons are quoted in English.

import type { SiteContent } from './types';
import enUS from './en-US';
import tools from './tools/hu';

const hu: SiteContent = {
  home: {
    meta: {
      title: 'Recurrence: ismétlődő feladatok iPhone-ra, iPadre és Macre',
      description: 'Házimunka, számlák, a kisállat gyógyszerei és a ház karbantartása. A Recurrence emlékeztet az ismétlődő feladatokra, és megjegyzi, mikor végezted el őket. Ingyenes.',
    },
    heroAccentBefore: 'Légy képben minden ',
    heroAccent: 'ismétlődő feladattal',
    heroAccentAfter: '',
    intro: 'Házimunka, számlák, a kisállat gyógyszerei és a ház karbantartása. A Recurrence szól, amikor valami esedékes, és minden alkalmat megjegyez.',
    useCasesTitle: 'Egy app mindenre, ami ismétlődik',
    useCasesIntro: 'A szemétkiviteltől a kisállat éves állatorvosi vizsgálatáig minden feladatnak saját ütemezése és előzménye van.',
    historyKicker: 'Előzmények',
    historyTitle: 'Pontosan tudod, mikor csináltad utoljára',
    historyBody: 'Minden elvégzés dátummal és opcionális jegyzettel mentődik, így látod, mikor cserélted a szűrőt, mit írt fel az állatorvos, vagy mennyibe került a legutóbbi javítás. Kimaradt egy hét? Az is bekerül.',
    bullets: [
      'Ismétlés naptár szerint, vagy adott idővel az utolsó elvégzés után',
      'Emlékeztetők a határidő előtt, aznap és utána',
      'Widgetek a Főképernyőre és a zárolási képernyőre',
      'Feladatok megosztása a családdal iCloudon, és látod, ki mit csinált meg',
      'Szinkronizálás iPhone, iPad és Mac között',
    ],
    reviewsTitle: 'Szeretik, mert rendben tartja a hétköznapokat',
    reviews: [],
    freeTitle: 'Ingyen elkezdheted',
    freeBody: 'Legfeljebb 5 feladatot ingyen követhetsz. A Recurrence Premium korlátlan és megosztott feladatokat nyit meg havi vagy éves előfizetéssel, vagy egyszeri, örökös vásárlással.',
    faqTitle: 'Kérdések',
    faq: [
      { q: 'Miben más a Recurrence, mint egy teendőlista?', a: 'A teendőlista elfelejti a feladatot, amint kipipálod. A Recurrence beütemezi a következő alkalmat, és minden elvégzést jegyzetekkel együtt ment, így mindig tudod, mikor csináltál valamit utoljára.' },
      { q: 'Megoszthatom a feladatokat a családommal?', a: 'Igen. Bármelyik feladatot megoszthatod iCloudon, és a meghívottak is kipipálhatják. Minden feladat előzménye mutatja, ki és mikor végezte el.' },
      { q: 'Mi van, ha lemaradok egy feladattal?', a: 'Átkerül a lejártak közé, és tovább emlékeztet. Ha egy feladatnak egyszerűen újra kell indulnia, amikor elvégzed, válaszd az utolsó elvégzéstől számított ismétlést, így nem halmozódnak a kihagyott hetek.' },
      { q: 'Magyarul is elérhető az app?', a: 'Még nem. Ez a weboldal magyar, de az app egyelőre angol nyelvű.' },
    ],
  },

  features: {
    meta: {
      title: 'Funkciók: ütemezés, emlékeztetők és előzmények | Recurrence',
      description: 'Rugalmas ismétlés, emlékeztetők a határidő előtt és után, teljes előzmény jegyzetekkel, widgetek, iCloud-megosztás és szinkronizálás az eszközeid között.',
    },
    h1: 'Minden, ami kell, hogy lépést tarts azzal, ami ismétlődik',
    intro: 'A Recurrence egy gondolatra épül: egy ismétlődő feladat sosincs végleg kész. Visszatér, és jó tudni, mikor csináltad utoljára.',
    sections: [
      {
        title: 'Ismételd bármilyen ütemezéssel',
        body: 'Állítsd naptári napokra, például minden csütörtökre vagy a hónap 1-jére, vagy adott időre az utolsó elvégzés után, például 6 héttel a legutóbbi hajvágás után.',
        points: ['Napi, heti, havi és éves ütemezés', 'Ismétlés adott idővel az utolsó elvégzés után', 'Zárold a feladatot, hogy ne lehessen idő előtt kipipálni'],
        screen: 'add',
      },
      {
        title: 'Minden rutin teljes előzménye',
        body: 'Minden elvégzés dátummal és opcionális jegyzettel mentődik. A kihagyások is, hogy a nyilvántartás őszinte legyen.',
        points: ['Jegyzet minden alkalomhoz', 'Elvégzett és kihagyott, minden bekerül', 'Látod, valójában milyen gyakran csinálod'],
        screen: 'history',
      },
      {
        title: 'A feladathoz igazított emlékeztetők',
        body: 'Kapj értesítést néhány nappal a határidő előtt, aznap vagy utána. Állítsd be egyszer az alapértelmezést, vagy szabd testre feladatonként.',
        points: ['Határidő előtt, aznap és utána', 'Értesítések feladatonként', 'Pipáld ki a feladatokat Siri-parancsokkal'],
        screen: 'home',
      },
      {
        title: 'A listád egy pillantással',
        body: 'A widgetek mutatják, mi késik, mi esedékes ma és mi következik, közvetlenül a Főképernyőn vagy a zárolási képernyőn.',
        points: ['Widgetek a Főképernyőre és a zárolási képernyőre', 'Szűrd a widgetet egy kategóriára', 'Kategóriák, keresés és szűrők az appban'],
        screen: 'widgets',
      },
    ],
  },

  useCasesHub: {
    meta: {
      title: 'Házimunka, számlák, kisállatok és más | Recurrence',
      description: 'Ötletek a Recurrence használatához: házimunka, számlák, kisállat-gyógyszerek, ház- és autókarbantartás, növények, öngondoskodás és család, kész listákkal.',
    },
    h1: 'Mit szeretnél számon tartani?',
    intro: 'A Recurrence mindenre jó, ami ismétlődik. Íme a legnépszerűbb felhasználások, mindegyikhez kész lista az induláshoz.',
  },

  useCases: {
    chores: {
      meta: { title: 'App az ismétlődő házimunkákhoz | Recurrence', description: 'Szemét, mosás és takarítás: a Recurrence nyilvántartja az ismétlődő házimunkákat, szól, amikor esedékesek, és mutatja, mikor végezték el utoljára.' },
      name: 'Házimunka',
      blurb: 'Szemét, mosás, takarítás',
      h1: 'Házimunka-beosztás, amely emlékszik, mikor végezték el',
      intro: 'Egyes munkáknak fix napjuk van, például csütörtökön a szemétkivitel. Másokat elég időnként elvégezni, mint az ágynemű mosását. A Recurrence mindkettőt kezeli, és vezeti az előzményeket, így senkinek sem kell találgatnia.',
      sampleTitle: 'Kezdő házimunkalista',
      sample: [
        { name: 'Szemetet kivinni', schedule: 'Minden csütörtökön' },
        { name: 'Ágyneműt mosni', schedule: '1 héttel az elvégzés után' },
        { name: 'Növényeket locsolni', schedule: '1 héttel az elvégzés után' },
        { name: 'Légszűrőt cserélni', schedule: '3 hónappal az elvégzés után' },
      ],
      points: [
        { title: 'Fix napok vagy rugalmas időközök', body: 'A szemét minden csütörtökön megy ki. Az ágynemű egy héttel a legutóbbi mosás után jön, bármikor is volt.' },
        { title: 'Osszátok el a munkát', body: 'Oszd meg a házimunkát a háztartással, és lásd, ki mit csinált meg.' },
        { title: 'Egy zsúfolt hét után sem torlódik semmi', body: 'Az utolsó elvégzéstől ismétlődő feladatok egyszerűen újraindulnak, amikor elvégzed őket.' },
      ],
      screen: 'home',
      related: ['family', 'home-maintenance', 'plants'],
    },
    bills: {
      meta: { title: 'App számla- és előfizetés-emlékeztetőkhöz | Recurrence', description: 'Ne felejtsd el a lakbért, a hitelkártya-számlát vagy a megújításokat. A Recurrence a határidő előtt emlékeztet, és minden befizetést ment.' },
      name: 'Számlák és előfizetések',
      blurb: 'Lakbér, hitelkártya, megújítások',
      h1: 'Számlaemlékeztetők a határidő előtt, nyilvántartás fizetés után',
      intro: 'Állítsd be minden számlát a határidejére, és kapj emlékeztetőt néhány nappal előtte. Jelöld kifizetettnek, és adj hozzá jegyzetet, például az összeget vagy a visszaigazolás számát, hogy később megtaláld.',
      sampleTitle: 'Kezdő számlalista',
      sample: [
        { name: 'Lakbért fizetni', schedule: 'Minden hónap 1-jén' },
        { name: 'Hitelkártyát befizetni', schedule: 'Minden hónap 20-án' },
        { name: 'Előfizetéseket átnézni', schedule: '3 hónappal az elvégzés után' },
      ],
      points: [
        { title: 'Előre szóló emlékeztetők', body: 'Minden számlánál válaszd ki, mennyivel előbb szeretnél tudni róla.' },
        { title: 'Jegyzet minden befizetéshez', body: 'Ments összeget vagy visszaigazolási számot minden elvégzéshez.' },
        { title: 'Megújítások, amiket elfelejtenél', body: 'Éves megújítások és negyedéves ellenőrzések a havi számlák mellett.' },
      ],
      screen: 'history',
      related: ['family', 'home-maintenance', 'car-maintenance'],
    },
    pets: {
      meta: { title: 'Kisállat-gyógyszer és ápolási emlékeztetők | Recurrence', description: 'Ne felejtsd el a féreghajtót, a bolhairtót, a kozmetikust és az állatorvost. A Recurrence időben szól, és minden adagot és vizsgálatot rögzít.' },
      name: 'Kisállatgondozás',
      blurb: 'Gyógyszer, kozmetika, állatorvos',
      h1: 'Kisállatgondozási emlékeztetők minden adag nyilvántartásával',
      intro: 'A havi gyógyszerek, a néhány hetente esedékes kozmetika és az éves vizsgálat könnyen összekeveredik. A Recurrence emlékeztet rájuk és mindet rögzíti, így pontosan megmondhatod az állatorvosnak, mikor volt az utolsó adag.',
      sampleTitle: 'Kezdő kisállatlista',
      sample: [
        { name: 'Szívféreg elleni gyógyszer', schedule: 'Minden hónap 1-jén' },
        { name: 'Bolha- és kullancsirtó', schedule: 'Minden hónap 15-én' },
        { name: 'Kutyát kozmetikushoz vinni', schedule: '6 héttel az elvégzés után' },
        { name: 'Állatorvosi vizsgálat', schedule: '1 évvel az elvégzés után' },
      ],
      points: [
        { title: 'Tudod, mikor volt az utolsó adag', body: 'Az előzmények minden alkalmat mutatnak, így semmit sem adsz kétszer, és semmi sem marad ki.' },
        { title: 'Az állatorvos tanácsai', body: 'Minden vizsgálatnál jegyezd fel a súlyt vagy a felírt gyógyszert.' },
        { title: 'Megosztva a háztartással', body: 'Aki beadja a gyógyszert, kipipálja, és mindenki látja.' },
      ],
      screen: 'history',
      related: ['family', 'chores', 'self-care'],
    },
    'home-maintenance': {
      meta: { title: 'App a ház karbantartásához | Recurrence', description: 'Lég- és vízszűrők, füstérzékelők és szezonális munkák: a Recurrence emlékeztet a ház karbantartására, amikor esedékes, és teljes nyilvántartást vezet.' },
      name: 'Ház karbantartása',
      blurb: 'Szűrők, füstérzékelők, szezonális munkák',
      h1: 'Emlékeztetők a karbantartásokra, amiket évente csak párszor végzel',
      intro: 'Szűrők, füstérzékelők és szezonális munkák olyan ritkán jönnek, hogy könnyű elfelejteni őket. A Recurrence az utolsó elvégzéstől számol, és szól, amikor újra esedékes.',
      sampleTitle: 'Kezdő karbantartási lista',
      sample: [
        { name: 'Légszűrőt cserélni', schedule: '3 hónappal az elvégzés után' },
        { name: 'Vízszűrőt cserélni', schedule: '6 hónappal az elvégzés után' },
        { name: 'Füstérzékelőket tesztelni', schedule: '6 hónappal az elvégzés után' },
      ],
      points: [
        { title: 'Az utolsó elvégzéstől számol', body: 'Később cserélted a szűrőt? A következő emlékeztető vele együtt csúszik.' },
        { title: 'Nyilvántartás az otthonodról', body: 'Jegyezd fel a szűrő méretét vagy a szerelő nevét minden munkánál.' },
        { title: 'Semmi a naptárban', body: 'A ritka munkák csak akkor kerülnek elő, amikor esedékesek.' },
      ],
      screen: 'history',
      related: ['chores', 'car-maintenance', 'bills'],
    },
    'car-maintenance': {
      meta: { title: 'App autókarbantartási emlékeztetőkhöz | Recurrence', description: 'Olajcsere, guminyomás és ablaktörlők: a Recurrence emlékeztet az autó karbantartására, amikor esedékes, és rögzíti a kilométert és a jegyzeteket.' },
      name: 'Autókarbantartás',
      blurb: 'Olaj, gumik, ablaktörlők',
      h1: 'Autókarbantartási emlékeztetők, a kilométeróra állásával a jegyzetekben',
      intro: 'Az olajcserének, a gumiellenőrzésnek és az új ablaktörlőknek mind más az ütemezése. A Recurrence együtt tartja őket, és megjegyzi, mit csináltál legutóbb.',
      sampleTitle: 'Kezdő autós lista',
      sample: [
        { name: 'Olajcsere', schedule: '6 hónappal az elvégzés után' },
        { name: 'Guminyomást ellenőrizni', schedule: '1 hónappal az elvégzés után' },
        { name: 'Ablaktörlőt cserélni', schedule: '1 évvel az elvégzés után' },
        { name: 'Autót mosni', schedule: '2 héttel az elvégzés után' },
      ],
      points: [
        { title: 'Kilométer minden szervizhez', body: 'Elvégzéskor add hozzá a kilométeróra állását jegyzetként.' },
        { title: 'Minden autó egy listán', body: 'Használj külön kategóriát minden autóhoz.' },
        { title: 'Előzetes emlékeztetők', body: 'Még a szerviz esedékessége előtt értesülsz, nem utána.' },
      ],
      screen: 'home',
      related: ['home-maintenance', 'bills', 'family'],
    },
    plants: {
      meta: { title: 'App növénylocsolási emlékeztetőkhöz | Recurrence', description: 'Locsolj minden növényt a saját ütemében. A Recurrence szól, amikor egy növény vizet kér, az utolsó locsolástól számol, és mutatja, ki locsolt.' },
      name: 'Növények és kert',
      blurb: 'Locsolás, tápoldat, átültetés',
      h1: 'Locsolási emlékeztetők, amelyek az utolsó locsolástól számolnak',
      intro: 'A növények nem követik a naptárt. A Recurrence adott idővel az előző locsolás után emlékeztet, így ha később locsolsz, a következő is csúszik.',
      sampleTitle: 'Kezdő növénylista',
      sample: [
        { name: 'Növényeket locsolni', schedule: '1 héttel az elvégzés után' },
      ],
      points: [
        { title: 'Az utolsó locsolástól', body: 'Minden növény következő emlékeztetője attól számít, amikor ténylegesen meglocsoltad.' },
        { title: 'Látod, ki locsolt', body: 'Ha megosztod a növényes feladatot, az előzmények mutatják, ki és mikor locsolt.' },
        { title: 'Jegyzetek növényenként', body: 'Rögzítsd a tápoldatozást vagy átültetést a locsolások mellett.' },
      ],
      screen: 'history',
      related: ['chores', 'family', 'home-maintenance'],
    },
    'self-care': {
      meta: { title: 'Fodrász-, fogorvos- és más emlékeztetők | Recurrence', description: 'Ne felejtsd el a fodrászt, a fogorvost, az új fogkefét és a vitaminokat. A Recurrence időben szól, és tudja, mikor voltál utoljára.' },
      name: 'Öngondoskodás',
      blurb: 'Fodrász, fogorvos, vitaminok',
      h1: 'Öngondoskodási emlékeztetők a könnyen halogatott időpontokhoz',
      intro: 'Hajvágás hathetente, fogorvos évente kétszer és új fogkefe háromhavonta. A Recurrence megjegyzi helyetted a dátumokat.',
      sampleTitle: 'Kezdő öngondoskodási lista',
      sample: [
        { name: 'Hajvágás', schedule: '6 héttel az elvégzés után' },
        { name: 'Fogkefét cserélni', schedule: '3 hónappal az elvégzés után' },
        { name: 'Fogorvosi ellenőrzés', schedule: '6 hónappal az elvégzés után' },
        { name: 'Vitamint bevenni', schedule: 'Minden nap' },
      ],
      points: [
        { title: 'Tudod, mikor voltál', body: 'Az előzmények egy másodperc alatt megválaszolják: „mikor voltam utoljára ellenőrzésen?”' },
        { title: 'Naponta vagy évente kétszer', body: 'Napi szokások és ritka időpontok egy listán.' },
        { title: 'Alapból privát', body: 'A feladataid az iCloud-fiókodban maradnak, amíg meg nem osztod őket.' },
      ],
      screen: 'home',
      related: ['pets', 'chores', 'bills'],
    },
    family: {
      meta: { title: 'Megosztott családi feladatok és házimunka | Recurrence', description: 'Oszd meg az ismétlődő feladatokat a családdal iCloudon. Bárki kipipálhatja őket, és minden feladat előzménye mutatja, ki és mikor végezte el.' },
      name: 'Megosztott családi feladatok',
      blurb: 'Ki csinálta és mikor',
      h1: 'Megosztott ismétlődő feladatok az egész háztartásnak',
      intro: 'Oszd meg a feladatokat iCloudon, és bárki, akit meghívsz, elvégezheti őket. Az előzmények mutatják, ki mit intézett, így nincs több „adtál enni a kutyának?”.',
      sampleTitle: 'Közös háztartási lista',
      sample: [
        { name: 'Szemetet kivinni', schedule: 'Minden csütörtökön' },
        { name: 'Növényeket locsolni', schedule: '1 héttel az elvégzés után' },
        { name: 'Szívféreg elleni gyógyszer', schedule: 'Minden hónap 1-jén' },
      ],
      points: [
        { title: 'Megosztás iCloudon', body: 'Hívd meg a családtagokat bármelyik feladathoz iCloud-megosztással. Csak a Recurrence és egy iCloud-fiók kell nekik.' },
        { title: 'Látod, ki csinálta', body: 'A megosztott feladat minden elvégzésénél látszik, ki pipálta ki.' },
        { title: 'Emlékeztető mindenkinek', body: 'Mindenki beállítja a neki megfelelő emlékeztetőket.' },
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
      title: 'Támogatás és súgó | Recurrence',
      description: 'Segítség a Recurrence-hez: szinkronizálás, megosztás, emlékeztetők, widgetek és Premium. Válaszok a gyakori kérdésekre és elérhetőségünk.',
    },
    h1: 'Miben segíthetünk?',
    intro: 'Válaszok a Recurrence-szel kapcsolatos leggyakoribb kérdésekre. Az app angol nyelvű, ezért a gombok nevét angolul írjuk.',
    contact: { q: 'Más kérdésed van?', a: 'Írj nekünk: support@shayesapps.com.' },
    faqTitle: 'Gyakori kérdések',
    faq: [
      { q: 'A feladatok nem szinkronizálódnak az eszközeim között.', a: 'A Recurrence iCloudon szinkronizál. Minden eszközön ellenőrizd, hogy ugyanazzal az Apple-fiókkal vagy bejelentkezve az iCloudba, van internet, és az iCloud-tárhely nincs tele. A Beállítások app neved > iCloud részében is nézd meg, hogy a Recurrence használhatja-e az iCloudot. A Recurrence-ben a Settings > iCloud mutatja a szinkronizálás állapotát. Ha még mindig nem szinkronizál, koppints ott a Share Sync Report gombra, és küldd el nekünk a jelentést.' },
      { q: 'Hogyan oszthatok meg feladatot valakivel?', a: 'Nyomd meg hosszan a feladatot a listában, és válaszd a Share lehetőséget, vagy koppints a megosztás gombra a feladat tetején. Válaszd ki, kit hívsz meg, és hogy módosíthat-e vagy csak megtekintheti. A meghívottaknak a Recurrence és egy iCloud-fiók kell. A megosztást ugyanabban a menüben állíthatod le, amely ekkor már Sharing néven szerepel. Egy megosztott feladat törlése mindenkinél törli.' },
      { q: 'Nem kapok emlékeztetőket.', a: 'Először a Beállítások app Értesítések részében ellenőrizd, hogy a Recurrence küldhet-e értesítéseket, és hogy egy Fókusz mód sem némítja-e őket. A Recurrence-ben a Settings > Notifications mutatja, be van-e kapcsolva az engedély. Minden feladatnak szerkesztéskor saját emlékeztetői vannak a Notifications részben: határidő előtt, aznap vagy utána. A Settings > Defaults > Notifications határozza meg, milyen emlékeztetőkkel indulnak az új feladatok. Az iOS korlátozza, hány emlékeztetőt ütemezhet előre egy app, ezért nyisd meg néha a Recurrence-t, hogy az emlékeztetők folytatódjanak.' },
      { q: 'Hogyan állíthatom vissza a Premium-vásárlást?', a: 'A Recurrence-ben menj a Settings részbe, a Recurrence Premium szalagon koppints az Explore gombra, majd a képernyő alján a Restore gombra. Győződj meg róla, hogy azzal az Apple-fiókkal vagy bejelentkezve, amellyel a Premiumot vetted.' },
      { q: 'Kipróbálhatom először a Premiumot?', a: 'Igen. A Recurrence Premium ingyenes próbaidőszakot kínál, amelyet előfizetés előtt látsz az App Store-ban.' },
      { q: 'Minden eszközömön működik a Premium?', a: 'Igen. Egy vásárlás megnyitja a Premiumot iPhone-on, iPaden és Macen, és Családi megosztással megoszthatod a családoddal.' },
      { q: 'Hogyan mondhatom le az előfizetésemet?', a: 'Az előfizetést az Apple-fiókod beállításaiban kezeled, és bármikor lemondhatod, legkésőbb 24 órával a következő megújítás előtt.' },
    ],
  },

  tools,
  screenAlt: {
    home: 'Recurrence-lista iPhone-on lejárt, mai és közelgő feladatokkal',
    history: 'Egy feladat elvégzési előzményei dátumokkal és jegyzetekkel',
    widgets: 'Recurrence-widgetek az iPhone Főképernyőjén',
    add: 'Egy feladat szerkesztése, amely 4 héttel az utolsó elvégzés után ismétlődik',
  },

  labels: {
    sampleList: 'Mintalista',
    whatYouGet: 'Miért működik',
    relatedUseCases: 'További ötletek',
    allUseCases: 'Minden ötlet',
    comparedOn: 'Összehasonlítva',
    feature: 'Funkció',
    whenOtherTitle: 'Mikor illhet hozzád jobban egy másik app',
    verdictTitle: 'Röviden',
    lastChecked: 'Utoljára ellenőrizve',
    lastUpdated: 'Utoljára frissítve',
    faqTitle: 'Kérdések',
    readMore: 'Tovább',
    fiveStars: '5/5 csillag',
  },
};

export default hu;
