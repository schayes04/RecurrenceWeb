// Romanian copy, written from en-US. Informal "tu". The app isn't localized in
// Romanian yet, so it's called Recurrence and its buttons are quoted in English.

import type { SiteContent } from './types';
import enUS from './en-US';
import tools from './tools/ro';

const ro: SiteContent = {
  home: {
    meta: {
      title: 'Recurrence: sarcini recurente pe iPhone, iPad și Mac',
      description: 'Treburi casnice, facturi, medicamentele animalului și întreținerea casei. Recurrence îți amintește de sarcinile recurente și ține minte când le-ai făcut. Gratuit.',
    },
    heroAccentBefore: 'Ține evidența fiecărei ',
    heroAccent: 'sarcini recurente',
    heroAccentAfter: '',
    intro: 'Treburi casnice, facturi, medicamentele animalului și întreținerea casei. Recurrence îți amintește când e momentul și ține minte fiecare dată.',
    useCasesTitle: 'O singură aplicație pentru tot ce se repetă',
    useCasesIntro: 'De la scosul gunoiului la vizita anuală la veterinar, fiecare sarcină are propriul program și propriul istoric.',
    historyKicker: 'Istoric',
    historyTitle: 'Știi exact când ai făcut-o ultima dată',
    historyBody: 'Fiecare finalizare se salvează cu dată și o notă opțională, ca să vezi când ai schimbat filtrul, ce a recomandat veterinarul sau cât a costat ultima reparație. Ai sărit o săptămână? Se notează și asta.',
    bullets: [
      'Repetare după calendar sau la un anumit timp după ultima finalizare',
      'Mementouri înainte de termen, în ziua respectivă și după',
      'Widgeturi pentru ecranul principal și ecranul blocat',
      'Partajează sarcini cu familia prin iCloud și vezi cine ce a făcut',
      'Sincronizare între iPhone, iPad și Mac',
    ],
    reviewsTitle: 'Apreciată pentru că ține zilele în ordine',
    reviews: [],
    freeTitle: 'Gratuit la început',
    freeBody: 'Urmărește până la 5 sarcini gratuit. Recurrence Premium deblochează sarcini nelimitate și partajate, cu abonament lunar sau anual ori cu o achiziție unică pe viață.',
    faqTitle: 'Întrebări',
    faq: [
      { q: 'Prin ce e diferit Recurrence de o listă de sarcini?', a: 'O listă de sarcini uită sarcina imediat ce o bifezi. Recurrence programează următoarea dată și salvează fiecare finalizare cu note, așa că știi mereu când ai făcut ceva ultima dată.' },
      { q: 'Pot partaja sarcini cu familia?', a: 'Da. Partajează orice sarcină prin iCloud, iar cei invitați o pot bifa și ei. Istoricul fiecărei sarcini arată cine a făcut-o și când.' },
      { q: 'Ce se întâmplă dacă ratez o sarcină?', a: 'Trece la cele întârziate și continuă să-ți amintească. Pentru sarcinile care trebuie doar să reînceapă când le faci, alege repetarea de la ultima finalizare, ca săptămânile ratate să nu se adune.' },
      { q: 'Aplicația e în română?', a: 'Încă nu. Acest site e în română, dar aplicația e deocamdată în engleză.' },
    ],
  },

  features: {
    meta: {
      title: 'Funcții: programe, mementouri și istoric | Recurrence',
      description: 'Repetare flexibilă, mementouri înainte și după termen, istoric complet cu note, widgeturi, partajare prin iCloud și sincronizare între dispozitive.',
    },
    h1: 'Tot ce-ți trebuie ca să ții pasul cu ce se repetă',
    intro: 'Recurrence pornește de la o idee: o sarcină recurentă nu e niciodată gata de tot. Revine, și e bine să știi când ai făcut-o ultima dată.',
    sections: [
      {
        title: 'Repetă după orice program',
        body: 'Setează repetarea pe zile din calendar, de exemplu în fiecare joi sau pe 1 ale lunii, ori la un anumit timp după ultima finalizare, de exemplu la 6 săptămâni după ultimul tuns.',
        points: ['Programe zilnice, săptămânale, lunare și anuale', 'Repetare la un timp după ultima finalizare', 'Blochează o sarcină ca să nu poată fi bifată înainte de termen'],
        screen: 'add',
      },
      {
        title: 'Istoricul complet al fiecărei rutine',
        body: 'Fiecare finalizare se salvează cu dată și o notă opțională. Și cele sărite, ca evidența să fie corectă.',
        points: ['Note la fiecare finalizare', 'Făcute și sărite, totul se notează', 'Vezi cât de des o faci de fapt'],
        screen: 'history',
      },
      {
        title: 'Mementouri potrivite fiecărei sarcini',
        body: 'Primește o notificare cu câteva zile înainte de termen, în ziua respectivă sau după. Setează valorile implicite o dată sau ajustează fiecare sarcină.',
        points: ['Înainte de termen, în ziua respectivă și după', 'Notificări pentru fiecare sarcină', 'Bifează sarcini cu comenzi rapide Siri'],
        screen: 'home',
      },
      {
        title: 'Lista ta dintr-o privire',
        body: 'Widgeturile arată ce e întârziat, ce e de făcut azi și ce urmează, direct pe ecranul principal sau pe ecranul blocat.',
        points: ['Widgeturi pentru ecranul principal și ecranul blocat', 'Filtrează un widget pe o categorie', 'Categorii, căutare și filtre în aplicație'],
        screen: 'widgets',
      },
    ],
  },

  useCasesHub: {
    meta: {
      title: 'Treburi casnice, facturi, animale și altele | Recurrence',
      description: 'Idei pentru Recurrence: treburi casnice, facturi, medicamente pentru animale, casa și mașina, plante, grija de sine și familie, cu liste gata făcute.',
    },
    h1: 'Ce vrei să ții sub control?',
    intro: 'Recurrence merge pentru tot ce se repetă. Iată cele mai populare utilizări, fiecare cu o listă gata făcută pentru început.',
  },

  useCases: {
    chores: {
      meta: { title: 'Aplicație pentru treburi casnice recurente | Recurrence', description: 'Gunoi, rufe și curățenie: Recurrence ține evidența treburilor casnice recurente, îți amintește când e momentul și arată când au fost făcute ultima dată.' },
      name: 'Treburi casnice',
      blurb: 'Gunoi, rufe, curățenie',
      h1: 'Un program de treburi casnice care ține minte când au fost făcute',
      intro: 'Unele treburi au o zi fixă, cum ar fi scosul gunoiului joia. Altele se fac din când în când, cum ar fi spălatul lenjeriei. Recurrence se descurcă cu ambele și ține un istoric, ca nimeni să nu trebuiască să ghicească.',
      sampleTitle: 'Listă de treburi pentru început',
      sample: [
        { name: 'Scoate gunoiul', schedule: 'În fiecare joi' },
        { name: 'Spală lenjeria de pat', schedule: 'La 1 săptămână după finalizare' },
        { name: 'Udă plantele', schedule: 'La 1 săptămână după finalizare' },
        { name: 'Schimbă filtrul de aer', schedule: 'La 3 luni după finalizare' },
      ],
      points: [
        { title: 'Zile fixe sau intervale flexibile', body: 'Gunoiul iese în fiecare joi. Lenjeria se spală la o săptămână după ultima spălare, oricând ar fi fost.' },
        { title: 'Împărțiți treburile', body: 'Partajează treburile cu cei din casă și vezi cine ce a făcut.' },
        { title: 'Nimic nu se adună după o săptămână aglomerată', body: 'Sarcinile repetate de la ultima finalizare reîncep pur și simplu când le faci.' },
      ],
      screen: 'home',
      related: ['family', 'home-maintenance', 'plants'],
    },
    bills: {
      meta: { title: 'Aplicație pentru mementouri de facturi și abonamente | Recurrence', description: 'Nu uita chiria, cardul de credit sau reînnoirile. Recurrence îți amintește de facturi înainte de scadență și salvează fiecare plată.' },
      name: 'Facturi și abonamente',
      blurb: 'Chirie, card de credit, reînnoiri',
      h1: 'Mementouri înainte de scadență și evidență după plată',
      intro: 'Setează fiecare factură la data scadenței și primește un memento cu câteva zile înainte. Marchează-o ca plătită și adaugă o notă, de exemplu suma sau numărul de confirmare, ca s-o găsești mai târziu.',
      sampleTitle: 'Listă de facturi pentru început',
      sample: [
        { name: 'Plătește chiria', schedule: 'Lunar, pe 1' },
        { name: 'Plătește cardul de credit', schedule: 'Lunar, pe 20' },
        { name: 'Verifică abonamentele', schedule: 'La 3 luni după finalizare' },
      ],
      points: [
        { title: 'Mementouri din timp', body: 'Pentru fiecare factură, alege cu cât timp înainte vrei să afli.' },
        { title: 'O notă pentru fiecare plată', body: 'Salvează suma sau numărul de confirmare la fiecare finalizare.' },
        { title: 'Reînnoiri pe care le-ai uita', body: 'Reînnoiri anuale și verificări trimestriale lângă facturile lunare.' },
      ],
      screen: 'history',
      related: ['family', 'home-maintenance', 'car-maintenance'],
    },
    pets: {
      meta: { title: 'Medicamente și îngrijire pentru animale: mementouri | Recurrence', description: 'Nu uita deparazitarea, tratamentul antipurici, toaletajul și veterinarul. Recurrence îți amintește la timp și notează fiecare doză și vizită.' },
      name: 'Îngrijirea animalelor',
      blurb: 'Medicamente, toaletaj, veterinar',
      h1: 'Mementouri pentru animalul tău, cu evidența fiecărei doze',
      intro: 'Medicamentele lunare, toaletajul la câteva săptămâni și controlul anual se încurcă ușor. Recurrence îți amintește de ele și le notează pe toate, ca să-i spui veterinarului exact când a fost ultima doză.',
      sampleTitle: 'Listă pentru animal pentru început',
      sample: [
        { name: 'Medicament contra viermilor cardiaci', schedule: 'Lunar, pe 1' },
        { name: 'Tratament antipurici și anticăpușe', schedule: 'Lunar, pe 15' },
        { name: 'Toaletaj pentru câine', schedule: 'La 6 săptămâni după finalizare' },
        { name: 'Control la veterinar', schedule: 'La 1 an după finalizare' },
      ],
      points: [
        { title: 'Știi când a fost ultima doză', body: 'Istoricul arată fiecare dată, așa că nu dai nimic de două ori și nu sari nimic.' },
        { title: 'Notițe de la veterinar', body: 'Notează greutatea sau medicamentele prescrise la fiecare vizită.' },
        { title: 'Partajat cu cei din casă', body: 'Cine dă medicamentul îl bifează, și toți văd.' },
      ],
      screen: 'history',
      related: ['family', 'chores', 'self-care'],
    },
    'home-maintenance': {
      meta: { title: 'Aplicație pentru întreținerea casei | Recurrence', description: 'Filtre de aer și apă, detectoare de fum și treburi de sezon: Recurrence îți amintește de întreținerea casei la timp și ține o evidență completă.' },
      name: 'Întreținerea casei',
      blurb: 'Filtre, detectoare de fum, treburi de sezon',
      h1: 'Mementouri pentru întreținerea pe care o faci doar de câteva ori pe an',
      intro: 'Filtrele, detectoarele de fum și treburile de sezon vin atât de rar încât le uiți ușor. Recurrence numără de la ultima finalizare și îți spune când e iar momentul.',
      sampleTitle: 'Listă de întreținere pentru început',
      sample: [
        { name: 'Schimbă filtrul de aer', schedule: 'La 3 luni după finalizare' },
        { name: 'Schimbă filtrul de apă', schedule: 'La 6 luni după finalizare' },
        { name: 'Testează detectoarele de fum', schedule: 'La 6 luni după finalizare' },
      ],
      points: [
        { title: 'Numără de la ultima finalizare', body: 'Ai schimbat filtrul mai târziu? Următorul memento se mută odată cu el.' },
        { title: 'O evidență pentru casa ta', body: 'Notează mărimea filtrului sau numele meseriașului la fiecare lucrare.' },
        { title: 'Nimic în calendar', body: 'Treburile rare stau departe de calendar până le vine rândul.' },
      ],
      screen: 'history',
      related: ['chores', 'car-maintenance', 'bills'],
    },
    'car-maintenance': {
      meta: { title: 'Aplicație pentru întreținerea mașinii | Recurrence', description: 'Schimbul de ulei, presiunea în anvelope și ștergătoarele: Recurrence îți amintește de întreținerea mașinii la timp și notează kilometrajul.' },
      name: 'Întreținerea mașinii',
      blurb: 'Ulei, anvelope, ștergătoare',
      h1: 'Mementouri pentru mașină, cu kilometrajul în note',
      intro: 'Schimbul de ulei, verificarea anvelopelor și ștergătoarele noi au fiecare alt program. Recurrence le ține laolaltă și ține minte ce ai făcut data trecută.',
      sampleTitle: 'Listă pentru mașină pentru început',
      sample: [
        { name: 'Schimb de ulei', schedule: 'La 6 luni după finalizare' },
        { name: 'Verifică presiunea în anvelope', schedule: 'La 1 lună după finalizare' },
        { name: 'Schimbă ștergătoarele', schedule: 'La 1 an după finalizare' },
        { name: 'Spală mașina', schedule: 'La 2 săptămâni după finalizare' },
      ],
      points: [
        { title: 'Kilometrajul la fiecare revizie', body: 'Adaugă kilometrajul ca notă când bifezi sarcina.' },
        { title: 'Toate mașinile într-o listă', body: 'Folosește câte o categorie pentru fiecare mașină.' },
        { title: 'Mementouri din timp', body: 'Afli de revizie înainte să fie scadentă, nu după.' },
      ],
      screen: 'home',
      related: ['home-maintenance', 'bills', 'family'],
    },
    plants: {
      meta: { title: 'Aplicație pentru udatul plantelor | Recurrence', description: 'Udă fiecare plantă după ritmul ei. Recurrence îți amintește când are nevoie de apă, numără de la ultimul udat și arată cine a udat.' },
      name: 'Plante și grădină',
      blurb: 'Udat, fertilizat, rempotat',
      h1: 'Mementouri de udat care numără de la ultimul udat',
      intro: 'Plantele nu urmează calendarul. Recurrence îți amintește să uzi la un anumit timp după ultima dată, așa că, dacă uzi mai târziu, se mută și următoarea.',
      sampleTitle: 'Listă de plante pentru început',
      sample: [
        { name: 'Udă plantele', schedule: 'La 1 săptămână după finalizare' },
      ],
      points: [
        { title: 'De la ultimul udat', body: 'Următorul memento al fiecărei plante se calculează de când ai udat-o de fapt.' },
        { title: 'Vezi cine a udat', body: 'Când sarcina e partajată, istoricul arată cine a udat și când.' },
        { title: 'Note pentru fiecare plantă', body: 'Notează fertilizarea sau rempotarea lângă udări.' },
      ],
      screen: 'history',
      related: ['chores', 'family', 'home-maintenance'],
    },
    'self-care': {
      meta: { title: 'Mementouri pentru frizer, dentist și altele | Recurrence', description: 'Nu uita de frizer, dentist, periuța nouă și vitamine. Recurrence îți amintește la timp și știe când ai fost ultima dată.' },
      name: 'Grija de sine',
      blurb: 'Frizer, dentist, vitamine',
      h1: 'Mementouri de grijă de sine pentru programările amânate ușor',
      intro: 'Tunsul la șase săptămâni, dentistul de două ori pe an și o periuță nouă la trei luni. Recurrence ține minte datele în locul tău.',
      sampleTitle: 'Listă de grijă de sine pentru început',
      sample: [
        { name: 'Tunsoare', schedule: 'La 6 săptămâni după finalizare' },
        { name: 'Schimbă periuța de dinți', schedule: 'La 3 luni după finalizare' },
        { name: 'Control la dentist', schedule: 'La 6 luni după finalizare' },
        { name: 'Ia vitaminele', schedule: 'Zilnic' },
      ],
      points: [
        { title: 'Știi când ai fost', body: 'Istoricul răspunde într-o secundă la „când am fost ultima dată la control?”.' },
        { title: 'Zilnic sau de două ori pe an', body: 'Obiceiuri zilnice și programări rare în aceeași listă.' },
        { title: 'Privat implicit', body: 'Sarcinile tale rămân în contul tău iCloud până le partajezi.' },
      ],
      screen: 'home',
      related: ['pets', 'chores', 'bills'],
    },
    family: {
      meta: { title: 'Sarcini și treburi casnice partajate în familie | Recurrence', description: 'Partajează sarcini recurente cu familia prin iCloud. Oricine le poate bifa, iar istoricul fiecărei sarcini arată cine a făcut-o și când.' },
      name: 'Sarcini de familie partajate',
      blurb: 'Cine a făcut-o și când',
      h1: 'Sarcini recurente partajate pentru toată casa',
      intro: 'Partajează sarcini prin iCloud și oricine inviți le poate bifa. Istoricul arată cine s-a ocupat de ce, așa că gata cu „ai dat de mâncare la câine?”.',
      sampleTitle: 'Listă partajată pentru casă',
      sample: [
        { name: 'Scoate gunoiul', schedule: 'În fiecare joi' },
        { name: 'Udă plantele', schedule: 'La 1 săptămână după finalizare' },
        { name: 'Medicament contra viermilor cardiaci', schedule: 'Lunar, pe 1' },
      ],
      points: [
        { title: 'Partajat prin iCloud', body: 'Invită membrii familiei la orice sarcină prin partajarea iCloud. Le trebuie doar Recurrence și un cont iCloud.' },
        { title: 'Vezi cine a făcut-o', body: 'La fiecare finalizare a unei sarcini partajate se vede cine a bifat-o.' },
        { title: 'Mementouri pentru fiecare', body: 'Fiecare își setează mementourile care îi convin.' },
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
      title: 'Asistență și ajutor | Recurrence',
      description: 'Ajutor pentru Recurrence: sincronizare, partajare, mementouri, widgeturi și Premium. Răspunsuri la întrebări frecvente și cum ne poți contacta.',
    },
    h1: 'Cu ce te putem ajuta?',
    intro: 'Răspunsuri la cele mai frecvente întrebări despre Recurrence. Aplicația e în engleză, așa că numele butoanelor apar în engleză.',
    contact: { q: 'Ai altă întrebare?', a: 'Scrie-ne la support@shayesapps.com.' },
    faqTitle: 'Întrebări frecvente',
    faq: [
      { q: 'Sarcinile nu se sincronizează între dispozitive.', a: 'Recurrence se sincronizează prin iCloud. Pe fiecare dispozitiv, verifică dacă ești conectat la iCloud cu același cont Apple, ești online și spațiul iCloud nu e plin. Verifică și în aplicația Configurări, la numele tău > iCloud, că Recurrence poate folosi iCloud. În Recurrence, Settings > iCloud arată starea sincronizării. Dacă tot nu se sincronizează, apasă acolo pe Share Sync Report și trimite-ne raportul.' },
      { q: 'Cum partajez sarcini cu cineva?', a: 'Ține apăsat pe o sarcină în listă și alege Share, sau apasă butonul de partajare din partea de sus a sarcinii. Alege pe cine inviți și dacă poate face modificări sau doar vizualiza. Cei invitați au nevoie de Recurrence și un cont iCloud. Oprești partajarea din același meniu, care acum se numește Sharing. Ștergerea unei sarcini partajate o șterge pentru toți.' },
      { q: 'Nu primesc mementouri.', a: 'Mai întâi, în aplicația Configurări, la Notificări, verifică dacă Recurrence are voie să trimită notificări și că niciun mod de concentrare nu le blochează. În Recurrence, Settings > Notifications arată dacă permisiunea e activă. Fiecare sarcină are propriile mementouri la editare, în secțiunea Notifications: înainte de termen, în ziua respectivă sau după. Settings > Defaults > Notifications stabilește cu ce mementouri pornesc sarcinile noi. iOS limitează câte mementouri poate programa o aplicație în avans, așa că deschide Recurrence din când în când ca să continue.' },
      { q: 'Cum restaurez achiziția Premium?', a: 'În Recurrence, mergi la Settings, apasă Explore pe bannerul Recurrence Premium, apoi Restore în partea de jos a ecranului. Asigură-te că ești conectat cu contul Apple cu care ai cumpărat Premium.' },
      { q: 'Pot încerca Premium mai întâi?', a: 'Da. Recurrence Premium oferă o perioadă de probă gratuită, pe care o vezi în App Store înainte de abonare.' },
      { q: 'Premium funcționează pe toate dispozitivele mele?', a: 'Da. O singură achiziție deblochează Premium pe iPhone, iPad și Mac și o poți partaja cu familia prin Partajare familială.' },
      { q: 'Cum îmi anulez abonamentul?', a: 'Abonamentul se gestionează din configurările contului tău Apple și îl poți anula oricând, cu cel puțin 24 de ore înainte de următoarea reînnoire.' },
    ],
  },

  tools,
  screenAlt: {
    home: 'Lista Recurrence pe iPhone cu sarcini întârziate, de azi și viitoare',
    history: 'Istoricul de finalizări al unei sarcini, cu date și note',
    widgets: 'Widgeturi Recurrence pe ecranul principal al iPhone-ului',
    add: 'Editarea unei sarcini care se repetă la 4 săptămâni după ultima finalizare',
  },

  labels: {
    sampleList: 'Listă exemplu',
    whatYouGet: 'De ce funcționează',
    relatedUseCases: 'Mai multe idei',
    allUseCases: 'Toate ideile',
    comparedOn: 'Comparat după',
    feature: 'Funcție',
    whenOtherTitle: 'Când ți s-ar potrivi mai bine altă aplicație',
    verdictTitle: 'Pe scurt',
    lastChecked: 'Verificat ultima dată',
    lastUpdated: 'Actualizat ultima dată',
    faqTitle: 'Întrebări',
    readMore: 'Citește mai mult',
    fiveStars: '5 din 5 stele',
  },
};

export default ro;
