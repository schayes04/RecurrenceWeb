// Finnish copy, written from en-US. Informal "sinä". The app isn't localized in
// Finnish yet, so it's called Recurrence and its buttons are quoted in English.

import type { SiteContent } from './types';
import enUS from './en-US';
import tools from './tools/fi';

const fi: SiteContent = {
  home: {
    meta: {
      title: 'Recurrence: toistuvat tehtävät iPhoneen, iPadiin ja Maciin',
      description: 'Kotityöt, laskut, lemmikin lääkkeet ja kodin huolto. Recurrence muistuttaa toistuvista tehtävistä ja muistaa, milloin teit ne viimeksi. Ilmainen aloittaa.',
    },
    heroAccentBefore: 'Pysy jokaisen ',
    heroAccent: 'toistuvan tehtävän',
    heroAccentAfter: ' tasalla',
    intro: 'Kotityöt, laskut, lemmikin lääkkeet ja kodin huolto. Recurrence muistuttaa, kun jotain pitää tehdä, ja muistaa jokaisen kerran.',
    useCasesTitle: 'Yksi sovellus kaikelle, mikä toistuu',
    useCasesIntro: 'Roskien viennistä lemmikin vuosittaiseen eläinlääkärikäyntiin, jokaisella tehtävällä on oma aikataulunsa ja historiansa.',
    historyKicker: 'Historia',
    historyTitle: 'Tiedät tarkalleen, milloin teit sen viimeksi',
    historyBody: 'Jokainen suoritus tallentuu päivämäärän ja valinnaisen muistiinpanon kanssa, joten näet, milloin suodatin vaihdettiin, mitä eläinlääkäri määräsi tai paljonko viimeisin korjaus maksoi. Jäikö viikko väliin? Sekin kirjataan.',
    bullets: [
      'Toisto kalenterin mukaan tai tietyn ajan päästä viimeisestä kerrasta',
      'Muistutukset ennen eräpäivää, eräpäivänä ja sen jälkeen',
      'Widgetit Koti- ja lukitusnäytölle',
      'Jaa tehtäviä perheen kanssa iCloudin kautta ja näe, kuka teki mitä',
      'Synkronointi iPhonen, iPadin ja Macin välillä',
    ],
    reviewsTitle: 'Pidetty, koska se pitää arjen järjestyksessä',
    reviews: [],
    freeTitle: 'Ilmainen aloittaa',
    freeBody: 'Seuraa enintään 5 tehtävää ilmaiseksi. Recurrence Premium avaa rajattomat ja jaetut tehtävät kuukausi- tai vuositilauksena tai kertaostona loppuiäksi.',
    faqTitle: 'Kysymyksiä',
    faq: [
      { q: 'Miten Recurrence eroaa tehtävälistasta?', a: 'Tehtävälista unohtaa tehtävän, kun ruksaat sen. Recurrence ajoittaa seuraavan kerran ja tallentaa jokaisen suorituksen muistiinpanoineen, joten tiedät aina, milloin teit jotain viimeksi.' },
      { q: 'Voinko jakaa tehtäviä perheen kanssa?', a: 'Voit. Jaa mikä tahansa tehtävä iCloudin kautta, niin kutsutut voivat myös merkitä sen tehdyksi. Jokaisen tehtävän historia näyttää, kuka sen teki ja milloin.' },
      { q: 'Mitä jos tehtävä jää tekemättä?', a: 'Se siirtyy myöhässä oleviin ja muistuttaa edelleen. Jos tehtävän pitää vain alkaa alusta, kun teet sen, valitse toisto viimeisestä kerrasta, niin väliin jääneet viikot eivät kasaannu.' },
      { q: 'Onko sovellus suomeksi?', a: 'Ei vielä. Tämä sivusto on suomeksi, mutta sovellus on toistaiseksi englanniksi.' },
    ],
  },

  features: {
    meta: {
      title: 'Ominaisuudet: aikataulut, muistutukset ja historia | Recurrence',
      description: 'Joustava toisto, muistutukset ennen eräpäivää ja sen jälkeen, koko historia muistiinpanoineen, widgetit, jakaminen iCloudissa ja synkronointi laitteiden välillä.',
    },
    h1: 'Kaikki, mitä tarvitset pysyäksesi toistuvien asioiden tasalla',
    intro: 'Recurrence perustuu yhteen ajatukseen: toistuva tehtävä ei ole koskaan lopullisesti valmis. Se palaa, ja on hyvä tietää, milloin teit sen viimeksi.',
    sections: [
      {
        title: 'Toista millä aikataululla tahansa',
        body: 'Aseta toisto kalenteripäiville, kuten joka torstai tai kuun 1. päivä, tai tietyn ajan päähän viimeisestä kerrasta, kuten 6 viikkoa edellisestä hiustenleikkuusta.',
        points: ['Päivittäiset, viikoittaiset, kuukausittaiset ja vuosittaiset aikataulut', 'Toisto tietyn ajan päästä viimeisestä kerrasta', 'Lukitse tehtävä, ettei sitä voi merkitä tehdyksi etuajassa'],
        screen: 'add',
      },
      {
        title: 'Jokaisen rutiinin koko historia',
        body: 'Jokainen suoritus tallentuu päivämäärän ja valinnaisen muistiinpanon kanssa. Myös ohitukset, jotta kirjanpito pysyy rehellisenä.',
        points: ['Muistiinpanot jokaiseen kertaan', 'Tehdyt ja ohitetut, kaikki kirjataan', 'Näet, kuinka usein todella teet tehtävän'],
        screen: 'history',
      },
      {
        title: 'Muistutukset tehtävän mukaan',
        body: 'Saat ilmoituksen muutamaa päivää ennen eräpäivää, eräpäivänä tai sen jälkeen. Aseta oletukset kerran tai säädä jokaista tehtävää erikseen.',
        points: ['Ennen eräpäivää, eräpäivänä ja sen jälkeen', 'Ilmoitukset tehtäväkohtaisesti', 'Merkitse tehtäviä tehdyiksi Siri-pikakomennoilla'],
        screen: 'home',
      },
      {
        title: 'Listasi yhdellä silmäyksellä',
        body: 'Widgetit näyttävät, mikä on myöhässä, mikä tänään ja mikä tulossa, suoraan Koti- tai lukitusnäytöllä.',
        points: ['Widgetit Koti- ja lukitusnäytölle', 'Rajaa widget yhteen kategoriaan', 'Kategoriat, haku ja suodattimet sovelluksessa'],
        screen: 'widgets',
      },
    ],
  },

  useCasesHub: {
    meta: {
      title: 'Kotityöt, laskut, lemmikit ja muuta | Recurrence',
      description: 'Ideoita Recurrencen käyttöön: kotityöt, laskut, lemmikin lääkkeet, kodin ja auton huolto, kasvit, itsestä huolehtiminen ja perhe, valmiine listoineen.',
    },
    h1: 'Mitä haluat pitää silmällä?',
    intro: 'Recurrence sopii kaikkeen, mikä toistuu. Tässä suosituimmat käyttötavat, jokaisessa valmis lista alkuun.',
  },

  useCases: {
    chores: {
      meta: { title: 'Sovellus toistuviin kotitöihin | Recurrence', description: 'Roskat, pyykit ja siivous: Recurrence pitää toistuvat kotityöt järjestyksessä, muistuttaa niistä ajallaan ja näyttää, milloin ne tehtiin viimeksi.' },
      name: 'Kotityöt',
      blurb: 'Roskat, pyykit, siivous',
      h1: 'Kotityölista, joka muistaa, milloin ne tehtiin',
      intro: 'Joillakin töillä on kiinteä päivä, kuten roskien vienti torstaisin. Toiset tehdään aina silloin tällöin, kuten lakanoiden pesu. Recurrence hoitaa molemmat ja pitää historiaa, joten kenenkään ei tarvitse arvailla.',
      sampleTitle: 'Kotityölista alkuun',
      sample: [
        { name: 'Vie roskat', schedule: 'Joka torstai' },
        { name: 'Pese lakanat', schedule: '1 viikko suorituksesta' },
        { name: 'Kastele kasvit', schedule: '1 viikko suorituksesta' },
        { name: 'Vaihda ilmansuodatin', schedule: '3 kuukautta suorituksesta' },
      ],
      points: [
        { title: 'Kiinteät päivät tai joustavat välit', body: 'Roskat viedään joka torstai. Lakanat pestään viikko edellisestä pesusta, milloin se sitten olikin.' },
        { title: 'Jaa työt', body: 'Jaa kotityöt kotiväen kanssa ja näe, kuka teki mitä.' },
        { title: 'Mikään ei kasaannu kiireisen viikon jälkeen', body: 'Viimeisestä kerrasta toistuvat tehtävät alkavat vain alusta, kun teet ne.' },
      ],
      screen: 'home',
      related: ['family', 'home-maintenance', 'plants'],
    },
    bills: {
      meta: { title: 'Muistutukset laskuista ja tilauksista | Recurrence', description: 'Älä unohda vuokraa, luottokorttilaskua tai uusimista. Recurrence muistuttaa laskuista ennen eräpäivää ja tallentaa jokaisen maksun.' },
      name: 'Laskut ja tilaukset',
      blurb: 'Vuokra, luottokortti, uusimiset',
      h1: 'Laskumuistutukset ennen eräpäivää ja kirjaus maksun jälkeen',
      intro: 'Aseta jokainen lasku eräpäivälleen ja saat muistutuksen muutamaa päivää aiemmin. Merkitse se maksetuksi ja lisää muistiinpano, kuten summa tai vahvistusnumero, niin löydät sen myöhemmin.',
      sampleTitle: 'Laskulista alkuun',
      sample: [
        { name: 'Maksa vuokra', schedule: 'Joka kuun 1. päivä' },
        { name: 'Maksa luottokorttilasku', schedule: 'Joka kuun 20. päivä' },
        { name: 'Käy tilaukset läpi', schedule: '3 kuukautta suorituksesta' },
      ],
      points: [
        { title: 'Muistutukset ajoissa', body: 'Valitse jokaiselle laskulle, kuinka aikaisin haluat tietää siitä.' },
        { title: 'Muistiinpano jokaiseen maksuun', body: 'Tallenna summa tai vahvistusnumero jokaisen suorituksen kanssa.' },
        { title: 'Uusimiset, jotka muuten unohtuisivat', body: 'Vuosittaiset uusimiset ja neljännesvuosittaiset tarkistukset kuukausilaskujen rinnalla.' },
      ],
      screen: 'history',
      related: ['family', 'home-maintenance', 'car-maintenance'],
    },
    pets: {
      meta: { title: 'Muistutukset lemmikin lääkkeistä ja hoidosta | Recurrence', description: 'Muista matolääke, kirppulääke, trimmaus ja eläinlääkäri. Recurrence muistuttaa ajallaan ja kirjaa jokaisen annoksen ja käynnin.' },
      name: 'Lemmikin hoito',
      blurb: 'Lääkkeet, trimmaus, eläinlääkäri',
      h1: 'Lemmikin hoitomuistutukset ja jokaisen annoksen kirjaus',
      intro: 'Kuukausittaiset lääkkeet, trimmaus muutaman viikon välein ja vuositarkastus menevät helposti sekaisin. Recurrence muistuttaa niistä ja kirjaa jokaisen, joten voit kertoa eläinlääkärille tarkalleen, milloin viimeinen annos annettiin.',
      sampleTitle: 'Lemmikkilista alkuun',
      sample: [
        { name: 'Sydänmatolääke', schedule: 'Joka kuun 1. päivä' },
        { name: 'Kirppu- ja punkkilääke', schedule: 'Joka kuun 15. päivä' },
        { name: 'Trimmaa koira', schedule: '6 viikkoa suorituksesta' },
        { name: 'Eläinlääkärin tarkastus', schedule: '1 vuosi suorituksesta' },
      ],
      points: [
        { title: 'Tiedät viimeisen annoksen ajan', body: 'Historia näyttää jokaisen kerran, joten et anna mitään kahdesti etkä unohda.' },
        { title: 'Eläinlääkärin ohjeet talteen', body: 'Kirjaa paino tai määrätyt lääkkeet jokaisen käynnin yhteydessä.' },
        { title: 'Jaettu kotiväen kanssa', body: 'Se, joka antaa lääkkeen, merkitsee sen, ja kaikki näkevät sen.' },
      ],
      screen: 'history',
      related: ['family', 'chores', 'self-care'],
    },
    'home-maintenance': {
      meta: { title: 'Sovellus kodin huoltoon | Recurrence', description: 'Ilma- ja vesisuodattimet, palovaroittimet ja kausityöt: Recurrence muistuttaa kodin huollosta ajallaan ja pitää niistä täydellistä kirjaa.' },
      name: 'Kodin huolto',
      blurb: 'Suodattimet, palovaroittimet, kausityöt',
      h1: 'Muistutukset huoltotöistä, joita teet vain pari kertaa vuodessa',
      intro: 'Suodattimet, palovaroittimet ja kausityöt tulevat vastaan niin harvoin, että ne unohtuvat helposti. Recurrence laskee viimeisestä kerrasta ja kertoo, kun on taas aika.',
      sampleTitle: 'Huoltolista alkuun',
      sample: [
        { name: 'Vaihda ilmansuodatin', schedule: '3 kuukautta suorituksesta' },
        { name: 'Vaihda vesisuodatin', schedule: '6 kuukautta suorituksesta' },
        { name: 'Testaa palovaroittimet', schedule: '6 kuukautta suorituksesta' },
      ],
      points: [
        { title: 'Laskee viimeisestä kerrasta', body: 'Vaihdoitko suodattimen myöhässä? Seuraava muistutus siirtyy sen mukana.' },
        { title: 'Kirjanpito kodillesi', body: 'Merkitse suodattimen koko tai korjaajan nimi jokaiseen työhön.' },
        { title: 'Ei kalenterissa', body: 'Pidä harvinaiset työt poissa kalenterista, kunnes niiden aika tulee.' },
      ],
      screen: 'history',
      related: ['chores', 'car-maintenance', 'bills'],
    },
    'car-maintenance': {
      meta: { title: 'Sovellus auton huoltomuistutuksiin | Recurrence', description: 'Öljynvaihto, rengaspaineet ja pyyhkijät: Recurrence muistuttaa auton huollosta ajallaan ja kirjaa kilometrit ja muistiinpanot.' },
      name: 'Auton huolto',
      blurb: 'Öljy, renkaat, pyyhkijät',
      h1: 'Auton huoltomuistutukset, kilometrit muistiinpanoissa',
      intro: 'Öljynvaihdolla, rengastarkastuksilla ja uusilla pyyhkijänsulilla on kaikilla oma aikataulunsa. Recurrence pitää ne yhdessä ja muistaa, mitä teit viimeksi.',
      sampleTitle: 'Autolista alkuun',
      sample: [
        { name: 'Öljynvaihto', schedule: '6 kuukautta suorituksesta' },
        { name: 'Tarkista rengaspaineet', schedule: '1 kuukausi suorituksesta' },
        { name: 'Vaihda pyyhkijänsulat', schedule: '1 vuosi suorituksesta' },
        { name: 'Pese auto', schedule: '2 viikkoa suorituksesta' },
      ],
      points: [
        { title: 'Kilometrit jokaisessa huollossa', body: 'Lisää matkamittarin lukema muistiinpanoksi, kun merkitset tehtävän tehdyksi.' },
        { title: 'Kaikki autot yhdellä listalla', body: 'Käytä jokaiselle autolle omaa kategoriaa.' },
        { title: 'Muistutukset etukäteen', body: 'Kuulet huollosta ennen kuin se on ajankohtainen, et vasta jälkikäteen.' },
      ],
      screen: 'home',
      related: ['home-maintenance', 'bills', 'family'],
    },
    plants: {
      meta: { title: 'Sovellus kasvien kastelumuistutuksiin | Recurrence', description: 'Kastele jokainen kasvi sen omassa tahdissa. Recurrence muistuttaa, kun kasvi tarvitsee vettä, laskee viimeisestä kastelusta ja näyttää, kuka kasteli.' },
      name: 'Kasvit ja puutarha',
      blurb: 'Kastelu, lannoitus, mullanvaihto',
      h1: 'Kastelumuistutukset, jotka laskevat viimeisestä kastelusta',
      intro: 'Kasvit eivät noudata kalenteria. Recurrence muistuttaa kastelusta tietyn ajan päästä edellisestä, joten jos kastelet myöhemmin, seuraavakin siirtyy.',
      sampleTitle: 'Kasvilista alkuun',
      sample: [
        { name: 'Kastele kasvit', schedule: '1 viikko suorituksesta' },
      ],
      points: [
        { title: 'Viimeisestä kastelusta', body: 'Jokaisen kasvin seuraava muistutus lasketaan siitä, milloin todella kastelit sen.' },
        { title: 'Näet, kuka kasteli', body: 'Kun kasvitehtävä on jaettu, historia näyttää, kuka kasteli ja milloin.' },
        { title: 'Muistiinpanot kasveittain', body: 'Kirjaa lannoitukset ja mullanvaihdot kastelujen rinnalle.' },
      ],
      screen: 'history',
      related: ['chores', 'family', 'home-maintenance'],
    },
    'self-care': {
      meta: { title: 'Muistutukset kampaajasta, hammaslääkäristä ja muusta | Recurrence', description: 'Muista kampaaja, hammaslääkäri, uusi hammasharja ja vitamiinit. Recurrence muistuttaa ajallaan ja tietää, milloin kävit viimeksi.' },
      name: 'Itsestä huolehtiminen',
      blurb: 'Kampaaja, hammaslääkäri, vitamiinit',
      h1: 'Itsestä huolehtimisen muistutukset käynneille, joita on helppo lykätä',
      intro: 'Hiustenleikkuu kuuden viikon välein, hammaslääkäri kahdesti vuodessa ja uusi harja kolmen kuukauden välein. Recurrence muistaa päivämäärät puolestasi.',
      sampleTitle: 'Hyvinvointilista alkuun',
      sample: [
        { name: 'Hiustenleikkuu', schedule: '6 viikkoa suorituksesta' },
        { name: 'Vaihda hammasharja', schedule: '3 kuukautta suorituksesta' },
        { name: 'Hammaslääkärin tarkastus', schedule: '6 kuukautta suorituksesta' },
        { name: 'Ota vitamiinit', schedule: 'Joka päivä' },
      ],
      points: [
        { title: 'Tiedät, milloin kävit', body: 'Historia vastaa kysymykseen ”milloin kävin viimeksi tarkastuksessa?” sekunnissa.' },
        { title: 'Päivittäin tai kahdesti vuodessa', body: 'Päivittäiset tavat ja harvinaiset käynnit samalla listalla.' },
        { title: 'Oletuksena yksityinen', body: 'Tehtäväsi pysyvät iCloud-tililläsi, kunnes jaat ne.' },
      ],
      screen: 'home',
      related: ['pets', 'chores', 'bills'],
    },
    family: {
      meta: { title: 'Jaetut tehtävät ja kotityöt perheelle | Recurrence', description: 'Jaa toistuvat tehtävät perheen kanssa iCloudin kautta. Kuka tahansa voi merkitä ne tehdyiksi, ja historia näyttää, kuka teki ja milloin.' },
      name: 'Perheen jaetut tehtävät',
      blurb: 'Kuka teki ja milloin',
      h1: 'Jaetut toistuvat tehtävät koko taloudelle',
      intro: 'Jaa tehtävät iCloudin kautta, niin kaikki kutsutut voivat merkitä ne tehdyiksi. Historia näyttää, kuka hoiti mitä, joten ei enää ”annoitko koiralle ruokaa?”.',
      sampleTitle: 'Talouden jaettu lista',
      sample: [
        { name: 'Vie roskat', schedule: 'Joka torstai' },
        { name: 'Kastele kasvit', schedule: '1 viikko suorituksesta' },
        { name: 'Sydänmatolääke', schedule: 'Joka kuun 1. päivä' },
      ],
      points: [
        { title: 'Jaettu iCloudin kautta', body: 'Kutsu perheenjäseniä mihin tahansa tehtävään iCloud-jaolla. He tarvitsevat vain Recurrencen ja iCloud-tilin.' },
        { title: 'Näet, kuka sen teki', body: 'Jaetun tehtävän jokaisessa suorituksessa näkyy, kuka sen merkitsi.' },
        { title: 'Muistutukset kaikille', body: 'Jokainen asettaa itselleen sopivat muistutukset.' },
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
      title: 'Tuki ja ohjeet | Recurrence',
      description: 'Apua Recurrencen käyttöön: synkronointi, jakaminen, muistutukset, widgetit ja Premium. Vastaukset yleisiin kysymyksiin ja yhteystiedot.',
    },
    h1: 'Miten voimme auttaa?',
    intro: 'Vastauksia yleisimpiin Recurrencea koskeviin kysymyksiin. Sovellus on englanniksi, joten painikkeiden nimet on kirjoitettu englanniksi.',
    contact: { q: 'Onko sinulla muuta kysyttävää?', a: 'Lähetä sähköpostia osoitteeseen support@shayesapps.com.' },
    faqTitle: 'Usein kysytyt kysymykset',
    faq: [
      { q: 'Tehtävät eivät synkronoidu laitteiden välillä.', a: 'Recurrence synkronoi iCloudin kautta. Varmista jokaisella laitteella, että olet kirjautunut iCloudiin samalla Apple-tilillä, olet verkossa ja iCloud-tallennustila ei ole täynnä. Tarkista myös Asetukset-apin kohdasta nimesi > iCloud, että Recurrence saa käyttää iCloudia. Recurrencessa Settings > iCloud näyttää synkronoinnin tilan. Jos synkronointi ei vieläkään toimi, napauta siellä Share Sync Report ja lähetä raportti meille.' },
      { q: 'Miten jaan tehtäviä jonkun kanssa?', a: 'Paina tehtävää pitkään listassa ja valitse Share, tai napauta jakopainiketta tehtävän yläosassa. Valitse, kenet kutsut ja voiko hän tehdä muutoksia vai vain katsella. Kutsutut tarvitsevat Recurrencen ja iCloud-tilin. Lopeta jakaminen samasta valikosta, jonka nimi on nyt Sharing. Jaetun tehtävän poistaminen poistaa sen kaikilta.' },
      { q: 'En saa muistutuksia.', a: 'Tarkista ensin Asetukset-apin Ilmoitukset-kohdasta, että Recurrence saa lähettää ilmoituksia ja ettei mikään keskittymistila hiljennä niitä. Recurrencessa Settings > Notifications näyttää, onko lupa päällä. Jokaisella tehtävällä on muokkausnäkymässä omat muistutuksensa kohdassa Notifications: ennen eräpäivää, eräpäivänä tai sen jälkeen. Settings > Defaults > Notifications määrää, millä muistutuksilla uudet tehtävät alkavat. iOS rajoittaa, kuinka monta muistutusta sovellus voi ajoittaa etukäteen, joten avaa Recurrence silloin tällöin, jotta muistutukset jatkuvat.' },
      { q: 'Miten palautan Premium-ostoksen?', a: 'Mene Recurrencessa kohtaan Settings, napauta Recurrence Premium -bannerin Explore-painiketta ja sitten näytön alalaidan Restore-painiketta. Varmista, että olet kirjautunut Apple-tilillä, jolla ostit Premiumin.' },
      { q: 'Voinko kokeilla Premiumia ensin?', a: 'Voit. Recurrence Premiumissa on ilmainen kokeilujakso, jonka näet App Storessa ennen tilaamista.' },
      { q: 'Toimiiko Premium kaikilla laitteillani?', a: 'Toimii. Yksi osto avaa Premiumin iPhonessa, iPadissa ja Macissa, ja voit jakaa sen perheen kanssa Perhejaon kautta.' },
      { q: 'Miten peruutan tilaukseni?', a: 'Hallitset tilaustasi Apple-tilisi asetuksissa ja voit peruuttaa sen milloin tahansa vähintään 24 tuntia ennen seuraavaa uusimista.' },
    ],
  },

  tools,
  screenAlt: {
    home: 'Recurrence-lista iPhonessa: myöhässä olevat, tämän päivän ja tulevat tehtävät',
    history: 'Tehtävän suoritushistoria päivämäärineen ja muistiinpanoineen',
    widgets: 'Recurrence-widgetit iPhonen Koti-valikossa',
    add: 'Tehtävän muokkaus, toisto 4 viikkoa viimeisestä kerrasta',
  },

  labels: {
    sampleList: 'Esimerkkilista',
    whatYouGet: 'Miksi se toimii',
    relatedUseCases: 'Lisää ideoita',
    allUseCases: 'Kaikki ideat',
    comparedOn: 'Verrattu',
    feature: 'Ominaisuus',
    whenOtherTitle: 'Milloin toinen sovellus voi sopia paremmin',
    verdictTitle: 'Lyhyesti',
    lastChecked: 'Tarkistettu viimeksi',
    lastUpdated: 'Päivitetty viimeksi',
    faqTitle: 'Kysymyksiä',
    readMore: 'Lue lisää',
    fiveStars: '5/5 tähteä',
  },
};

export default fi;
