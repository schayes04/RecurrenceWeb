// Czech copy, written from en-US. Formal "vy". The app isn't localized in Czech
// yet, so it's called Recurrence and its buttons are quoted in English.

import type { SiteContent } from './types';
import enUS from './en-US';
import tools from './tools/cs';

const cs: SiteContent = {
  home: {
    meta: {
      title: 'Recurrence: opakované úkoly na iPhonu, iPadu a Macu',
      description: 'Domácí práce, platby, léky pro mazlíčka a údržba domu. Recurrence vám připomene opakované úkoly a zapamatuje si, kdy jste je udělali. Zdarma na začátek.',
    },
    heroAccentBefore: 'Mějte pod kontrolou každý ',
    heroAccent: 'opakovaný úkol',
    heroAccentAfter: '',
    intro: 'Domácí práce, platby, léky pro mazlíčka a údržba domu. Recurrence vám připomene, když je něco potřeba, a pamatuje si každé splnění.',
    useCasesTitle: 'Jedna aplikace na všechno, co se opakuje',
    useCasesIntro: 'Od vynášení odpadků po každoroční návštěvu veterináře, každý úkol má vlastní plán a historii.',
    historyKicker: 'Historie',
    historyTitle: 'Víte přesně, kdy jste to dělali naposledy',
    historyBody: 'Každé splnění se uloží s datem a volitelnou poznámkou, takže vidíte, kdy se měnil filtr, co předepsal veterinář nebo kolik stála poslední oprava. Vynechali jste týden? I to se zapíše.',
    bullets: [
      'Opakování podle kalendáře, nebo určitou dobu po posledním splnění',
      'Připomínky před termínem, v den termínu a po jeho uplynutí',
      'Widgety na plochu i zamčenou obrazovku',
      'Sdílení úkolů s rodinou přes iCloud a přehled, kdo co udělal',
      'Synchronizace mezi iPhonem, iPadem a Macem',
    ],
    reviewsTitle: 'Oblíbená, protože drží všední dny v pořádku',
    reviews: [],
    freeTitle: 'Zdarma na začátek',
    freeBody: 'Až 5 úkolů můžete sledovat zdarma. Recurrence Premium odemkne neomezené a sdílené úkoly, jako měsíční nebo roční předplatné, nebo jako jednorázový doživotní nákup.',
    faqTitle: 'Otázky',
    faq: [
      { q: 'Čím se Recurrence liší od seznamu úkolů?', a: 'Seznam úkolů na úkol zapomene, jakmile ho odškrtnete. Recurrence naplánuje další termín a uloží každé splnění i s poznámkami, takže vždy víte, kdy jste něco dělali naposledy.' },
      { q: 'Můžu úkoly sdílet s rodinou?', a: 'Ano. Sdílejte libovolný úkol přes iCloud a pozvaní ho můžou také odškrtávat. Historie každého úkolu ukazuje, kdo ho splnil a kdy.' },
      { q: 'Co když úkol nestihnu?', a: 'Přesune se mezi zpožděné a dál vám ho připomíná. U úkolů, které mají jednoduše začít znovu, až je uděláte, zvolte opakování od posledního splnění, aby se zmeškané týdny nehromadily.' },
      { q: 'Je aplikace v češtině?', a: 'Zatím ne. Tento web je v češtině, ale aplikace je prozatím v angličtině.' },
    ],
  },

  features: {
    meta: {
      title: 'Funkce: plány, připomínky a historie | Recurrence',
      description: 'Flexibilní opakování, připomínky před termínem i po něm, úplná historie s poznámkami, widgety, sdílení přes iCloud a synchronizace mezi iPhonem, iPadem a Macem.',
    },
    h1: 'Všechno, co potřebujete, abyste stíhali to, co se opakuje',
    intro: 'Recurrence stojí na jedné myšlence: opakovaný úkol není nikdy úplně hotový. Vrací se a pomáhá vědět, kdy jste ho dělali naposledy.',
    sections: [
      {
        title: 'Opakujte podle libovolného plánu',
        body: 'Nastavte opakování na kalendářní dny, třeba každý čtvrtek nebo 1. v měsíci, nebo určitou dobu po posledním splnění, třeba 6 týdnů po posledním stříhání.',
        points: ['Denní, týdenní, měsíční i roční plány', 'Opakování určitou dobu po posledním splnění', 'Zamkněte úkol, aby nešel odškrtnout před termínem'],
        screen: 'add',
      },
      {
        title: 'Úplná historie každé rutiny',
        body: 'Každé splnění se uloží s datem a volitelnou poznámkou. Vynechání také, aby byl záznam poctivý.',
        points: ['Poznámky ke každému splnění', 'Splněno i vynecháno, vše se zapíše', 'Uvidíte, jak často úkol opravdu děláte'],
        screen: 'history',
      },
      {
        title: 'Připomínky šité na míru úkolu',
        body: 'Dostaňte oznámení pár dní před termínem, v den termínu nebo po něm. Výchozí nastavení zadejte jednou, nebo upravte každý úkol zvlášť.',
        points: ['Před termínem, v den termínu i po něm', 'Oznámení pro každý úkol zvlášť', 'Plňte úkoly přes zkratky Siri'],
        screen: 'home',
      },
      {
        title: 'Váš seznam na první pohled',
        body: 'Widgety ukazují, co je po termínu, co je na dnešek a co se blíží, přímo na ploše nebo zamčené obrazovce.',
        points: ['Widgety na plochu i zamčenou obrazovku', 'Filtrování widgetu na jednu kategorii', 'Kategorie, hledání a filtry v aplikaci'],
        screen: 'widgets',
      },
    ],
  },

  useCasesHub: {
    meta: {
      title: 'Domácí práce, platby, mazlíčci a další | Recurrence',
      description: 'Nápady pro Recurrence: domácí práce, platby, léky pro mazlíčky, údržba domu a auta, rostliny, péče o sebe a rodina, s hotovými seznamy.',
    },
    h1: 'Co chcete mít pod kontrolou?',
    intro: 'Recurrence se hodí na všechno, co se opakuje. Tady jsou nejoblíbenější způsoby použití, každý s hotovým seznamem pro začátek.',
  },

  useCases: {
    chores: {
      meta: { title: 'Aplikace na opakované domácí práce | Recurrence', description: 'Odpadky, praní a úklid: Recurrence hlídá opakované domácí práce, připomene je, když jsou na řadě, a ukáže, kdy se dělaly naposledy.' },
      name: 'Domácí práce',
      blurb: 'Odpadky, praní, úklid',
      h1: 'Plán domácích prací, který si pamatuje, kdy jste je dělali',
      intro: 'Některé práce mají pevný den, třeba vynášení odpadků ve čtvrtek. Jiné stačí dělat jednou za čas, třeba praní povlečení. Recurrence zvládne obojí a vede historii, takže nikdo nemusí hádat.',
      sampleTitle: 'Seznam domácích prací pro začátek',
      sample: [
        { name: 'Vynést odpadky', schedule: 'Každý čtvrtek' },
        { name: 'Vyprat povlečení', schedule: '1 týden po splnění' },
        { name: 'Zalít květiny', schedule: '1 týden po splnění' },
        { name: 'Vyměnit vzduchový filtr', schedule: '3 měsíce po splnění' },
      ],
      points: [
        { title: 'Pevné dny nebo pružné intervaly', body: 'Odpadky jdou ven každý čtvrtek. Povlečení se pere týden po posledním praní, ať už bylo kdykoli.' },
        { title: 'Rozdělte si práci', body: 'Sdílejte domácí práce s domácností a uvidíte, kdo co udělal.' },
        { title: 'Nic se nenahromadí ani po náročném týdnu', body: 'Úkoly opakované od posledního splnění prostě začnou znovu, až je uděláte.' },
      ],
      screen: 'home',
      related: ['family', 'home-maintenance', 'plants'],
    },
    bills: {
      meta: { title: 'Aplikace na připomínky plateb a předplatných | Recurrence', description: 'Nezapomeňte na nájem, splátku kreditky ani prodloužení. Recurrence vám platby připomene před splatností a uloží každou z nich.' },
      name: 'Platby a předplatné',
      blurb: 'Nájem, kreditka, prodloužení',
      h1: 'Připomínky před splatností a záznam po zaplacení',
      intro: 'Nastavte každou platbu na její splatnost a dostaňte připomínku pár dní předem. Označte ji jako zaplacenou a přidejte poznámku, třeba částku nebo číslo potvrzení, abyste ji později našli.',
      sampleTitle: 'Seznam plateb pro začátek',
      sample: [
        { name: 'Zaplatit nájem', schedule: 'Každý měsíc 1. dne' },
        { name: 'Splatit kreditní kartu', schedule: 'Každý měsíc 20. dne' },
        { name: 'Projít předplatná', schedule: '3 měsíce po splnění' },
      ],
      points: [
        { title: 'Připomínky s předstihem', body: 'U každé platby si vyberte, jak brzy o ní chcete vědět.' },
        { title: 'Poznámky ke každé platbě', body: 'Ke každému splnění si uložte částku nebo číslo potvrzení.' },
        { title: 'Prodloužení, na která byste zapomněli', body: 'Roční prodloužení a čtvrtletní kontroly jsou vedle měsíčních plateb.' },
      ],
      screen: 'history',
      related: ['family', 'home-maintenance', 'car-maintenance'],
    },
    pets: {
      meta: { title: 'Připomínky léků a péče o mazlíčky | Recurrence', description: 'Pamatujte na odčervení, přípravek proti blechám, stříhání a veterináře. Recurrence vám vše včas připomene a zapíše každou dávku i prohlídku.' },
      name: 'Péče o mazlíčky',
      blurb: 'Léky, stříhání, veterinář',
      h1: 'Připomínky péče o mazlíčka se záznamem každé dávky',
      intro: 'Měsíční léky, stříhání každých pár týdnů a roční prohlídka se snadno pletou. Recurrence vám je připomene a každou zapíše, takže veterináři řeknete přesně, kdy byla poslední dávka.',
      sampleTitle: 'Seznam pro mazlíčka pro začátek',
      sample: [
        { name: 'Lék proti srdečním červům', schedule: 'Každý měsíc 1. dne' },
        { name: 'Přípravek proti blechám a klíšťatům', schedule: 'Každý měsíc 15. dne' },
        { name: 'Ostříhat psa', schedule: '6 týdnů po splnění' },
        { name: 'Prohlídka u veterináře', schedule: '1 rok po splnění' },
      ],
      points: [
        { title: 'Víte, kdy byla poslední dávka', body: 'Historie ukazuje každé splnění, takže nic nedáte dvakrát ani nevynecháte.' },
        { title: 'Poznámky od veterináře', body: 'Při každé prohlídce si zapište váhu nebo předepsané léky.' },
        { title: 'Sdílené s domácností', body: 'Kdo lék podá, ten ho odškrtne, a všichni to vidí.' },
      ],
      screen: 'history',
      related: ['family', 'chores', 'self-care'],
    },
    'home-maintenance': {
      meta: { title: 'Aplikace na údržbu domu | Recurrence', description: 'Vzduchové a vodní filtry, hlásiče kouře a sezónní práce: Recurrence vám připomene údržbu domu, když je na řadě, a vede její úplný záznam.' },
      name: 'Údržba domu',
      blurb: 'Filtry, hlásiče kouře, sezónní práce',
      h1: 'Připomínky údržby, kterou děláte jen párkrát do roka',
      intro: 'Filtry, hlásiče kouře a sezónní práce přicházejí tak zřídka, že se na ně snadno zapomene. Recurrence počítá od posledního splnění a řekne vám, kdy je zase čas.',
      sampleTitle: 'Seznam údržby pro začátek',
      sample: [
        { name: 'Vyměnit vzduchový filtr', schedule: '3 měsíce po splnění' },
        { name: 'Vyměnit vodní filtr', schedule: '6 měsíců po splnění' },
        { name: 'Otestovat hlásiče kouře', schedule: '6 měsíců po splnění' },
      ],
      points: [
        { title: 'Počítá od posledního splnění', body: 'Vyměnili jste filtr později? Další připomínka se posune s ním.' },
        { title: 'Záznam pro váš dům', body: 'Ke každé práci si poznamenejte velikost filtru nebo jméno řemeslníka.' },
        { title: 'Nic v kalendáři', body: 'Vzácné práce nechte mimo kalendář, dokud nebudou na řadě.' },
      ],
      screen: 'history',
      related: ['chores', 'car-maintenance', 'bills'],
    },
    'car-maintenance': {
      meta: { title: 'Aplikace na připomínky údržby auta | Recurrence', description: 'Výměna oleje, tlak v pneumatikách a stěrače: Recurrence vám připomene údržbu auta, když je na řadě, a zapíše nájezd i poznámky.' },
      name: 'Údržba auta',
      blurb: 'Olej, pneumatiky, stěrače',
      h1: 'Připomínky údržby auta s nájezdem v poznámkách',
      intro: 'Výměna oleje, kontrola pneumatik a nové stěrače mají každá jiný plán. Recurrence je drží pohromadě a pamatuje si, co jste dělali minule.',
      sampleTitle: 'Seznam pro auto pro začátek',
      sample: [
        { name: 'Výměna oleje', schedule: '6 měsíců po splnění' },
        { name: 'Zkontrolovat tlak v pneumatikách', schedule: '1 měsíc po splnění' },
        { name: 'Vyměnit stěrače', schedule: '1 rok po splnění' },
        { name: 'Umýt auto', schedule: '2 týdny po splnění' },
      ],
      points: [
        { title: 'Nájezd u každého servisu', body: 'Při splnění úkolu přidejte stav tachometru jako poznámku.' },
        { title: 'Všechna auta v jednom seznamu', body: 'Pro každé auto použijte vlastní kategorii.' },
        { title: 'Připomínky předem', body: 'Dozvíte se o servisu dřív, než je na řadě, ne až potom.' },
      ],
      screen: 'home',
      related: ['home-maintenance', 'bills', 'family'],
    },
    plants: {
      meta: { title: 'Aplikace na připomínky zalévání květin | Recurrence', description: 'Zalévejte každou rostlinu podle jejího plánu. Recurrence vám připomene, kdy potřebuje vodu, počítá od posledního zalití a ukáže, kdo zaléval.' },
      name: 'Rostliny a zahrada',
      blurb: 'Zalévání, hnojení, přesazování',
      h1: 'Připomínky zalévání, které počítají od posledního zalití',
      intro: 'Rostliny se neřídí kalendářem. Recurrence vám připomene zalití určitou dobu po tom posledním, takže když zalijete později, posune se i další.',
      sampleTitle: 'Seznam rostlin pro začátek',
      sample: [
        { name: 'Zalít květiny', schedule: '1 týden po splnění' },
      ],
      points: [
        { title: 'Od posledního zalití', body: 'Další připomínka každé rostliny se počítá od chvíle, kdy jste ji opravdu zalili.' },
        { title: 'Uvidíte, kdo zaléval', body: 'Když je úkol s rostlinami sdílený, historie ukáže, kdo a kdy zaléval.' },
        { title: 'Poznámky ke každé rostlině', body: 'Zapisujte hnojení nebo přesazování vedle záznamů o zalévání.' },
      ],
      screen: 'history',
      related: ['chores', 'family', 'home-maintenance'],
    },
    'self-care': {
      meta: { title: 'Připomínky kadeřníka, zubaře a dalšího | Recurrence', description: 'Pamatujte na kadeřníka, zubaře, nový zubní kartáček a vitamíny. Recurrence vám vše včas připomene a ví, kdy jste tam byli naposledy.' },
      name: 'Péče o sebe',
      blurb: 'Kadeřník, zubař, vitamíny',
      h1: 'Připomínky péče o sebe pro návštěvy, které se snadno odkládají',
      intro: 'Stříhání každých šest týdnů, zubař dvakrát do roka a nový kartáček každé tři měsíce. Recurrence si data pamatuje za vás.',
      sampleTitle: 'Seznam péče o sebe pro začátek',
      sample: [
        { name: 'Ostříhat se', schedule: '6 týdnů po splnění' },
        { name: 'Vyměnit zubní kartáček', schedule: '3 měsíce po splnění' },
        { name: 'Prohlídka u zubaře', schedule: '6 měsíců po splnění' },
        { name: 'Vzít si vitamíny', schedule: 'Každý den' },
      ],
      points: [
        { title: 'Víte, kdy jste tam byli', body: 'Historie odpoví na „kdy jsem byl naposledy na prohlídce?“ za vteřinu.' },
        { title: 'Denně nebo dvakrát ročně', body: 'Denní návyky i vzácné návštěvy v jednom seznamu.' },
        { title: 'Ve výchozím stavu soukromé', body: 'Vaše úkoly zůstávají ve vašem účtu iCloud, dokud je nesdílíte.' },
      ],
      screen: 'home',
      related: ['pets', 'chores', 'bills'],
    },
    family: {
      meta: { title: 'Sdílené úkoly a domácí práce pro rodinu | Recurrence', description: 'Sdílejte opakované úkoly s rodinou přes iCloud. Každý je může odškrtnout a historie každého úkolu ukazuje, kdo ho udělal a kdy.' },
      name: 'Sdílené rodinné úkoly',
      blurb: 'Kdo to udělal a kdy',
      h1: 'Sdílené opakované úkoly pro celou domácnost',
      intro: 'Sdílejte úkoly přes iCloud a každý, koho pozvete, je může plnit. Historie ukazuje, kdo se o co postaral, takže už žádné „dal jsi psovi najíst?“.',
      sampleTitle: 'Sdílený seznam pro domácnost',
      sample: [
        { name: 'Vynést odpadky', schedule: 'Každý čtvrtek' },
        { name: 'Zalít květiny', schedule: '1 týden po splnění' },
        { name: 'Lék proti srdečním červům', schedule: 'Každý měsíc 1. dne' },
      ],
      points: [
        { title: 'Sdílené přes iCloud', body: 'Pozvěte členy rodiny k libovolnému úkolu přes sdílení iCloudu. Potřebují jen Recurrence a účet iCloud.' },
        { title: 'Uvidíte, kdo to udělal', body: 'U každého splnění sdíleného úkolu je vidět, kdo ho odškrtl.' },
        { title: 'Připomínky pro každého', body: 'Každý si nastaví připomínky, které mu vyhovují.' },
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
      title: 'Podpora a nápověda | Recurrence',
      description: 'Pomoc s Recurrence: synchronizace, sdílení, připomínky, widgety a Premium. Odpovědi na časté otázky a jak nás kontaktovat.',
    },
    h1: 'Jak vám můžeme pomoct?',
    intro: 'Odpovědi na nejčastější otázky o Recurrence. Aplikace je v angličtině, proto uvádíme názvy tlačítek anglicky.',
    contact: { q: 'Máte jinou otázku?', a: 'Napište nám na support@shayesapps.com.' },
    faqTitle: 'Časté otázky',
    faq: [
      { q: 'Úkoly se mezi zařízeními nesynchronizují.', a: 'Recurrence se synchronizuje přes iCloud. Na každém zařízení ověřte, že jste přihlášeni k iCloudu stejným Apple účtem, jste online a úložiště iCloud není plné. V aplikaci Nastavení pod svým jménem > iCloud také ověřte, že Recurrence může iCloud používat. V Recurrence ukazuje Settings > iCloud stav synchronizace. Pokud se to stále nesynchronizuje, klepněte tam na Share Sync Report a pošlete nám hlášení.' },
      { q: 'Jak s někým sdílet úkoly?', a: 'Podržte úkol v seznamu a zvolte Share, nebo klepněte na tlačítko sdílení nahoře v úkolu. Vyberte, koho pozvete a jestli může dělat změny, nebo jen prohlížet. Pozvaní potřebují Recurrence a účet iCloud. Sdílení ukončíte ve stejné nabídce, která se teď jmenuje Sharing. Když sdílený úkol smažete, smaže se všem.' },
      { q: 'Nechodí mi připomínky.', a: 'Nejdřív v aplikaci Nastavení v části Oznámení ověřte, že Recurrence smí posílat oznámení a že je neztlumuje žádný režim soustředění. V Recurrence ukazuje Settings > Notifications, jestli je oprávnění zapnuté. Každý úkol má při úpravě vlastní připomínky v části Notifications: před termínem, v den termínu nebo po něm. Settings > Defaults > Notifications určuje, s jakými připomínkami začínají nové úkoly. iOS omezuje, kolik připomínek může aplikace naplánovat dopředu, proto Recurrence občas otevřete, aby chodily dál.' },
      { q: 'Jak obnovit nákup Premium?', a: 'V Recurrence přejděte do Settings, na banneru Recurrence Premium klepněte na Explore a pak dole na obrazovce na Restore. Ujistěte se, že jste přihlášeni Apple účtem, kterým jste Premium koupili.' },
      { q: 'Můžu si Premium nejdřív vyzkoušet?', a: 'Ano. Recurrence Premium nabízí zkušební dobu zdarma, kterou uvidíte v App Storu ještě před předplacením.' },
      { q: 'Funguje Premium na všech mých zařízeních?', a: 'Ano. Jeden nákup odemkne Premium na iPhonu, iPadu i Macu a přes Rodinné sdílení ho můžete sdílet s rodinou.' },
      { q: 'Jak zruším předplatné?', a: 'Předplatné spravujete v nastavení svého Apple účtu a můžete ho kdykoli zrušit, nejpozději 24 hodin před dalším obnovením.' },
    ],
  },

  tools,
  screenAlt: {
    home: 'Seznam v Recurrence na iPhonu s úkoly po termínu, na dnes a nadcházejícími',
    history: 'Historie splnění úkolu s daty a poznámkami',
    widgets: 'Widgety Recurrence na ploše iPhonu',
    add: 'Úprava úkolu, který se opakuje 4 týdny po posledním splnění',
  },

  labels: {
    sampleList: 'Ukázkový seznam',
    whatYouGet: 'Proč to funguje',
    relatedUseCases: 'Další nápady',
    allUseCases: 'Všechny nápady',
    comparedOn: 'Srovnání podle',
    feature: 'Funkce',
    whenOtherTitle: 'Kdy se vám může víc hodit jiná aplikace',
    verdictTitle: 'Ve zkratce',
    lastChecked: 'Naposledy ověřeno',
    lastUpdated: 'Naposledy aktualizováno',
    faqTitle: 'Otázky',
    readMore: 'Další informace',
    fiveStars: '5 z 5 hvězdiček',
  },
};

export default cs;
