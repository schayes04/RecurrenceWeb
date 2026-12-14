// Catalan copy, written from en-US. Informal "tu". The app isn't localized in
// Catalan yet, so it's called Recurrence and its buttons are quoted in English.

import type { SiteContent } from './types';
import enUS from './en-US';
import tools from './tools/ca';

const ca: SiteContent = {
  home: {
    meta: {
      title: 'Recurrence: tasques recurrents a l’iPhone, l’iPad i el Mac',
      description: 'Tasques de casa, factures, medicaments per a la mascota i manteniment. Recurrence et recorda les tasques recurrents i desa cada vegada que les fas. Gratis.',
    },
    heroAccentBefore: 'Porta al dia cada ',
    heroAccent: 'tasca recurrent',
    heroAccentAfter: '',
    intro: 'Tasques de casa, factures, medicaments per a la mascota i manteniment de la llar. Recurrence t’avisa quan toca alguna cosa i recorda cada vegada que l’has feta.',
    useCasesTitle: 'Una app per a tot el que es repeteix',
    useCasesIntro: 'Del dia de les escombraries a la visita anual al veterinari, cada tasca té el seu calendari i el seu historial.',
    historyKicker: 'Historial',
    historyTitle: 'Sàpigues exactament quan ho vas fer per última vegada',
    historyBody: 'Cada vegada que completes una tasca es desa amb la data i una nota opcional, així veus quan es va canviar el filtre, què va receptar el veterinari o quant va costar l’última reparació. T’has saltat una setmana? També queda registrat.',
    bullets: [
      'Repetició segons el calendari o un temps fix després de l’última vegada',
      'Recordatoris abans del venciment, el mateix dia i quan va endarrerida',
      'Ginys per a la pantalla d’inici i la pantalla bloquejada',
      'Comparteix tasques amb la família per iCloud i mira qui ha fet què',
      'Sincronització entre iPhone, iPad i Mac',
    ],
    reviewsTitle: 'Molt valorada per posar ordre al dia a dia',
    reviews: [],
    freeTitle: 'Gratis per començar',
    freeBody: 'Fes el seguiment de fins a 5 tasques gratis. Recurrence Premium desbloqueja tasques il·limitades i compartides, amb una subscripció mensual o anual o una compra única per sempre.',
    faqTitle: 'Preguntes',
    faq: [
      { q: 'En què es diferencia Recurrence d’una llista de tasques?', a: 'Una llista de tasques s’oblida d’una tasca quan la marques. Recurrence programa la vegada següent i desa cada vegada que la completes, amb notes, perquè sempre sàpigues quan vas fer alguna cosa per última vegada.' },
      { q: 'Puc compartir tasques amb la meva família?', a: 'Sí. Comparteix qualsevol tasca per iCloud i les persones que convidis també la podran marcar. L’historial de cada tasca mostra qui l’ha completada i quan.' },
      { q: 'Què passa si em salto una tasca?', a: 'Passa a les endarrerides i et continua avisant. Per a les tasques que simplement han de tornar a començar quan les fas, tria una repetició des de l’última vegada, i les setmanes perdudes no s’acumularan.' },
      { q: 'L’app està en català?', a: 'Encara no. Aquest web està en català, però l’app es mostra en anglès de moment.' },
    ],
  },

  features: {
    meta: {
      title: 'Funcions: calendaris, recordatoris i historial | Recurrence',
      description: 'Repeticions flexibles, recordatoris abans i després del venciment, historial complet amb notes, ginys, compartir per iCloud i sincronització entre dispositius.',
    },
    h1: 'Tot el que necessites per estar al dia del que es repeteix',
    intro: 'Recurrence neix d’una idea: una tasca recurrent no s’acaba mai del tot. Torna, i va bé saber quan la vas fer per última vegada.',
    sections: [
      {
        title: 'Repeteix com vulguis',
        body: 'Fes que una tasca es repeteixi en dates de calendari, com cada dijous o el dia 1 del mes, o un temps fix després de l’última vegada, com 6 setmanes després de l’últim tall de cabell.',
        points: ['Calendaris diaris, setmanals, mensuals i anuals', 'Repetició un temps fix després de l’última vegada', 'Bloqueja una tasca perquè no es pugui marcar abans d’hora'],
        screen: 'add',
      },
      {
        title: 'Un historial complet de cada rutina',
        body: 'Cada vegada es desa amb la data i una nota opcional. Les que et saltes també, perquè el registre sigui fidel.',
        points: ['Notes a cada vegada', 'Feta o saltada, queda registrada', 'Mira amb quina freqüència fas de debò una tasca'],
        screen: 'history',
      },
      {
        title: 'Recordatoris a mida de cada tasca',
        body: 'Rep una notificació uns dies abans del venciment, el mateix dia o quan va endarrerida. Defineix els valors per defecte un cop o ajusta cada tasca.',
        points: ['Abans, el dia i després del venciment', 'Notificacions per a cada tasca', 'Marca tasques amb les dreceres de Siri'],
        screen: 'home',
      },
      {
        title: 'La teva llista d’un cop d’ull',
        body: 'Els ginys mostren què va endarrerit, què toca avui i què ve, directament a la pantalla d’inici o a la pantalla bloquejada.',
        points: ['Ginys per a la pantalla d’inici i la bloquejada', 'Filtra un giny per una categoria', 'Categories, cerca i filtres a l’app'],
        screen: 'widgets',
      },
    ],
  },

  useCasesHub: {
    meta: {
      title: 'Tasques de casa, factures, mascotes i més | Recurrence',
      description: 'Idees per a Recurrence: tasques de casa, factures, medicaments de mascotes, manteniment de casa i cotxe, plantes, autocura i família, amb llistes per començar.',
    },
    h1: 'Què vols portar al dia?',
    intro: 'Recurrence serveix per a tot el que es repeteix. Aquestes són les maneres més habituals de fer-la servir, cadascuna amb una llista per començar.',
  },

  useCases: {
    chores: {
      meta: { title: 'App per a les tasques de casa recurrents | Recurrence', description: 'Escombraries, bugada i neteja: Recurrence porta les tasques de casa recurrents, t’avisa quan toquen i mostra quan es van fer per última vegada.' },
      name: 'Tasques de casa',
      blurb: 'Escombraries, bugada, neteja',
      h1: 'Una app de tasques de casa que recorda quan les vas fer',
      intro: 'Algunes tasques tenen un dia fix, com treure les escombraries el dijous. D’altres s’han de fer de tant en tant, com rentar els llençols. Recurrence s’encarrega de totes dues i en desa l’historial, perquè ningú hagi d’endevinar.',
      sampleTitle: 'Una llista de tasques de casa per començar',
      sample: [
        { name: 'Treure les escombraries', schedule: 'Cada dijous' },
        { name: 'Rentar els llençols', schedule: '1 setmana després de fer-ho' },
        { name: 'Regar les plantes', schedule: '1 setmana després de fer-ho' },
        { name: 'Canviar el filtre d’aire', schedule: '3 mesos després de fer-ho' },
      ],
      points: [
        { title: 'Dies fixos o intervals flexibles', body: 'Les escombraries surten cada dijous. Els llençols es renten una setmana després de l’última vegada, sigui quan sigui.' },
        { title: 'Repartiu la feina', body: 'Comparteix les tasques amb qui viu a casa i mira qui s’ha encarregat de cadascuna.' },
        { title: 'Res s’acumula després d’una setmana atapeïda', body: 'Les tasques que es repeteixen des de l’última vegada tornen a començar quan les fas.' },
      ],
      screen: 'home',
      related: ['family', 'home-maintenance', 'plants'],
    },
    bills: {
      meta: { title: 'App de recordatoris de factures i subscripcions | Recurrence', description: 'No oblidis el lloguer, la targeta de crèdit ni cap renovació. Recurrence t’avisa abans que venci una factura i desa cada pagament.' },
      name: 'Factures i subscripcions',
      blurb: 'Lloguer, targeta, renovacions',
      h1: 'Recordatoris abans que venci cada factura, i un registre després',
      intro: 'Posa cada factura a la seva data de venciment i rep un recordatori uns dies abans. Marca-la com a pagada i afegeix-hi una nota, com l’import o el número de confirmació, per trobar-la més endavant.',
      sampleTitle: 'Una llista de pagaments per començar',
      sample: [
        { name: 'Pagar el lloguer', schedule: 'Cada mes el dia 1' },
        { name: 'Pagar la targeta de crèdit', schedule: 'Cada mes el dia 20' },
        { name: 'Revisar les subscripcions', schedule: '3 mesos després de fer-ho' },
      ],
      points: [
        { title: 'Recordatoris amb dies d’antelació', body: 'Tria amb quanta antelació vols saber de cada factura.' },
        { title: 'Notes a cada pagament', body: 'Desa l’import o el número de confirmació cada vegada.' },
        { title: 'Renovacions que d’altra manera oblidaries', body: 'Les renovacions anuals i les revisions trimestrals conviuen amb les factures mensuals.' },
      ],
      screen: 'history',
      related: ['family', 'home-maintenance', 'car-maintenance'],
    },
    pets: {
      meta: { title: 'Recordatoris de medicaments i cura de mascotes | Recurrence', description: 'Recorda la pastilla del cuc del cor, l’antipuces, la perruqueria i el veterinari. Recurrence t’avisa a temps i desa cada dosi i cada revisió amb notes.' },
      name: 'Mascotes',
      blurb: 'Medicaments, perruqueria, veterinari',
      h1: 'Recordatoris per a la mascota, amb el registre de cada dosi',
      intro: 'Medicaments mensuals, perruqueria cada poques setmanes i una revisió anual: és fàcil perdre’n el compte. Recurrence te’ls recorda i els desa, perquè puguis dir al veterinari exactament quan va ser l’última dosi.',
      sampleTitle: 'Una llista per a la mascota per començar',
      sample: [
        { name: 'Medicament del cuc del cor', schedule: 'Cada mes el dia 1' },
        { name: 'Antipuces i antiparàsits', schedule: 'Cada mes el dia 15' },
        { name: 'Perruqueria del gos', schedule: '6 setmanes després de fer-ho' },
        { name: 'Revisió al veterinari', schedule: '1 any després de fer-ho' },
      ],
      points: [
        { title: 'Sàpigues quan va ser l’última dosi', body: 'L’historial mostra cada vegada, així no dones res dues vegades ni te’l saltes.' },
        { title: 'Notes del veterinari', body: 'Apunta el pes o el que t’ha receptat a cada revisió.' },
        { title: 'Compartit amb tota la casa', body: 'Qui dona el medicament el marca, i tothom ho veu.' },
      ],
      screen: 'history',
      related: ['family', 'chores', 'self-care'],
    },
    'home-maintenance': {
      meta: { title: 'App per al manteniment de casa | Recurrence', description: 'Filtres d’aire i d’aigua, detectors de fum i feines de temporada: Recurrence t’avisa quan toca el manteniment de casa i en desa un registre complet.' },
      name: 'Manteniment de casa',
      blurb: 'Filtres, detectors de fum, temporada',
      h1: 'Recordatoris per a les feines de casa que només fas un parell de cops l’any',
      intro: 'Els filtres, els detectors de fum i les feines de temporada arriben tan de tard en tard que és fàcil oblidar-los. Recurrence compta des de l’última vegada i t’avisa quan torna a tocar.',
      sampleTitle: 'Una llista de manteniment per començar',
      sample: [
        { name: 'Canviar el filtre d’aire', schedule: '3 mesos després de fer-ho' },
        { name: 'Canviar el filtre d’aigua', schedule: '6 mesos després de fer-ho' },
        { name: 'Provar els detectors de fum', schedule: '6 mesos després de fer-ho' },
      ],
      points: [
        { title: 'Compta des de l’última vegada', body: 'Has canviat el filtre tard? El recordatori següent es mou amb ell.' },
        { title: 'Un registre de la casa', body: 'Apunta la mida del filtre o el nom del tècnic a cada feina.' },
        { title: 'Res al calendari', body: 'Mantén les feines poc freqüents fora del calendari fins que toquin.' },
      ],
      screen: 'history',
      related: ['chores', 'car-maintenance', 'bills'],
    },
    'car-maintenance': {
      meta: { title: 'App de recordatoris de manteniment del cotxe | Recurrence', description: 'Canvi d’oli, pressió dels pneumàtics i eixugaparabrises: Recurrence t’avisa quan toca el manteniment del cotxe i desa quilòmetres i notes.' },
      name: 'Manteniment del cotxe',
      blurb: 'Oli, pneumàtics, eixugaparabrises',
      h1: 'Recordatoris de manteniment del cotxe, amb els quilòmetres a les notes',
      intro: 'El canvi d’oli, la revisió dels pneumàtics i els eixugaparabrises nous tenen calendaris diferents. Recurrence els agrupa i recorda què vas fer l’última vegada.',
      sampleTitle: 'Una llista per al cotxe per començar',
      sample: [
        { name: 'Canvi d’oli', schedule: '6 mesos després de fer-ho' },
        { name: 'Revisar la pressió dels pneumàtics', schedule: '1 mes després de fer-ho' },
        { name: 'Canviar els eixugaparabrises', schedule: '1 any després de fer-ho' },
        { name: 'Rentar el cotxe', schedule: '2 setmanes després de fer-ho' },
      ],
      points: [
        { title: 'Els quilòmetres a cada revisió', body: 'Afegeix el quilometratge com a nota quan completes una tasca.' },
        { title: 'Tots els cotxes en una llista', body: 'Fes servir una categoria per a cada cotxe.' },
        { title: 'Recordatoris amb antelació', body: 'Rep un avís abans que toqui una revisió, no després.' },
      ],
      screen: 'home',
      related: ['home-maintenance', 'bills', 'family'],
    },
    plants: {
      meta: { title: 'App de recordatoris per regar les plantes | Recurrence', description: 'Rega cada planta al seu ritme. Recurrence t’avisa quan una planta necessita aigua, compta des de l’últim reg i mostra qui l’ha regada.' },
      name: 'Plantes i jardí',
      blurb: 'Regar, adobar, trasplantar',
      h1: 'Recordatoris de reg que compten des de l’últim reg',
      intro: 'Les plantes no segueixen el calendari. Recurrence t’avisa un temps fix després de l’últim reg, així que si reges tard, el següent també es desplaça.',
      sampleTitle: 'Una llista de plantes per començar',
      sample: [
        { name: 'Regar les plantes', schedule: '1 setmana després de fer-ho' },
      ],
      points: [
        { title: 'Des de l’últim reg', body: 'El recordatori següent de cada planta compta des que la vas regar de debò.' },
        { title: 'Mira qui ha regat', body: 'Quan una tasca de plantes és compartida, l’historial mostra qui ha regat i quan.' },
        { title: 'Notes per a cada planta', body: 'Apunta l’adob o el trasplantament al costat del registre de reg.' },
      ],
      screen: 'history',
      related: ['chores', 'family', 'home-maintenance'],
    },
    'self-care': {
      meta: { title: 'Recordatoris de perruqueria, dentista i més | Recurrence', description: 'Recorda la perruqueria, el dentista, el raspall nou i les vitamines. Recurrence t’avisa a temps i sap quan hi vas anar per última vegada.' },
      name: 'Autocura',
      blurb: 'Cabell, dentista, vitamines',
      h1: 'Recordatoris d’autocura per a les cites que costa no ajornar',
      intro: 'Tallar-se el cabell cada sis setmanes, el dentista dos cops l’any i un raspall nou cada tres mesos. Recurrence recorda les dates per tu.',
      sampleTitle: 'Una llista d’autocura per començar',
      sample: [
        { name: 'Tallar-se el cabell', schedule: '6 setmanes després de fer-ho' },
        { name: 'Canviar el raspall de dents', schedule: '3 mesos després de fer-ho' },
        { name: 'Revisió al dentista', schedule: '6 mesos després de fer-ho' },
        { name: 'Prendre vitamines', schedule: 'Cada dia' },
      ],
      points: [
        { title: 'Sàpigues quan hi vas anar', body: 'L’historial respon en un segon “quan va ser l’última revisió?”.' },
        { title: 'Cada dia o dos cops l’any', body: 'Hàbits diaris i cites poc freqüents en una sola llista.' },
        { title: 'Privat per defecte', body: 'Les teves tasques es queden al teu compte d’iCloud tret que les comparteixis.' },
      ],
      screen: 'home',
      related: ['pets', 'chores', 'bills'],
    },
    family: {
      meta: { title: 'App de tasques compartides per a la família | Recurrence', description: 'Comparteix tasques recurrents amb la família per iCloud. Tothom les pot marcar, i l’historial de cada tasca mostra qui l’ha feta i quan.' },
      name: 'Tasques familiars compartides',
      blurb: 'Mira qui ho ha fet, i quan',
      h1: 'Tasques recurrents compartides per a tota la casa',
      intro: 'Comparteix tasques per iCloud i qualsevol persona que convidis les podrà completar. L’historial mostra qui s’ha encarregat de cadascuna, així ningú ha de preguntar “has donat menjar al gos?”.',
      sampleTitle: 'Una llista compartida de casa',
      sample: [
        { name: 'Treure les escombraries', schedule: 'Cada dijous' },
        { name: 'Regar les plantes', schedule: '1 setmana després de fer-ho' },
        { name: 'Medicament del cuc del cor', schedule: 'Cada mes el dia 1' },
      ],
      points: [
        { title: 'Compartit per iCloud', body: 'Convida familiars a qualsevol tasca amb la funció de compartir d’iCloud. Només necessiten Recurrence i un compte d’iCloud.' },
        { title: 'Mira qui ho ha fet', body: 'Cada vegada que es completa una tasca compartida es veu qui l’ha marcada.' },
        { title: 'Recordatoris per a tothom', body: 'Cadascú configura els recordatoris que li van bé.' },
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
      title: 'Suport i ajuda | Recurrence',
      description: 'Ajuda amb Recurrence: sincronització, compartir, recordatoris, ginys i Premium. Respostes a les preguntes habituals i com contactar-nos.',
    },
    h1: 'Com et podem ajudar?',
    intro: 'Respostes a les preguntes més habituals sobre Recurrence. L’app es mostra en anglès, així que els noms dels botons hi apareixen en anglès.',
    contact: { q: 'Tens una altra pregunta?', a: 'Escriu-nos a support@shayesapps.com.' },
    faqTitle: 'Preguntes habituals',
    faq: [
      { q: 'Les tasques no se sincronitzen entre dispositius.', a: 'Recurrence se sincronitza per iCloud. A cada dispositiu, comprova que has iniciat sessió a iCloud amb el mateix compte d’Apple, que tens connexió i que l’emmagatzematge d’iCloud no és ple. Comprova també a l’app Configuració, al teu nom > iCloud, que Recurrence pot fer servir iCloud. A Recurrence, Settings > iCloud mostra l’estat de la sincronització. Si encara no se sincronitza, toca Share Sync Report en aquesta pantalla i envia’ns l’informe.' },
      { q: 'Com comparteixo tasques amb algú?', a: 'Mantén premuda una tasca de la llista i tria Share, o toca el botó de compartir a la part superior de la tasca. Tria a qui convides i si pot fer canvis o només veure-la. Les persones que convidis necessiten Recurrence i un compte d’iCloud. Per deixar de compartir, obre el mateix menú, que ara es diu Sharing. Si elimines una tasca compartida, s’elimina per a tothom.' },
      { q: 'No rebo recordatoris.', a: 'Primer comprova a l’app Configuració, a Notificacions, que Recurrence té permís per enviar notificacions i que cap mode de concentració les silencia. A Recurrence, Settings > Notifications mostra si el permís està activat. Cada tasca té els seus recordatoris a la secció Notifications quan l’edites: abans del venciment, el mateix dia o quan va endarrerida. Settings > Defaults > Notifications defineix els recordatoris amb què comencen les tasques noves. L’iOS limita quants recordatoris pot programar una app per endavant, així que obre Recurrence de tant en tant perquè continuïn arribant.' },
      { q: 'Com restauro la compra de Premium?', a: 'A Recurrence, ves a Settings, toca Explore al bàner de Recurrence Premium i després Restore a la part inferior de la pantalla. Assegura’t d’haver iniciat sessió amb el compte d’Apple amb què vas comprar Premium.' },
      { q: 'Puc provar Premium abans?', a: 'Sí. Recurrence Premium inclou una prova gratuïta, que veuràs a l’App Store abans de subscriure’t.' },
      { q: 'Premium funciona a tots els meus dispositius?', a: 'Sí. Una sola compra desbloqueja Premium a l’iPhone, l’iPad i el Mac, i la pots compartir amb la família amb En família.' },
      { q: 'Com cancel·lo la subscripció?', a: 'Les subscripcions es gestionen a la configuració del teu compte d’Apple i les pots cancel·lar quan vulguis, com a mínim 24 hores abans de la renovació següent.' },
    ],
  },

  tools,
  screenAlt: {
    home: 'La llista de Recurrence a l’iPhone amb tasques endarrerides, d’avui i properes',
    history: 'L’historial d’una tasca amb dates i notes',
    widgets: 'Ginys de Recurrence a la pantalla d’inici de l’iPhone',
    add: 'Edició d’una tasca que es repeteix 4 setmanes després de l’última vegada',
  },

  labels: {
    sampleList: 'Llista d’exemple',
    whatYouGet: 'Per què funciona',
    relatedUseCases: 'Més idees',
    allUseCases: 'Totes les idees',
    comparedOn: 'Comparat en',
    feature: 'Funció',
    whenOtherTitle: 'Quan l’altra app et pot anar millor',
    verdictTitle: 'En resum',
    lastChecked: 'Última comprovació',
    lastUpdated: 'Última actualització',
    faqTitle: 'Preguntes',
    readMore: 'Més informació',
    fiveStars: '5 de 5 estrelles',
  },
};

export default ca;
