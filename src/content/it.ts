// Italian copy, written from en-US. Informal "tu", matching the app. Task names,
// schedules and settings use the app's own Italian strings (Localizable.xcstrings).

import type { SiteContent } from './types';
import enUS from './en-US';
import tools from './tools/it';

const it: SiteContent = {
  home: {
    meta: {
      title: 'Da fare: gestisci le attività ricorrenti su iPhone, iPad e Mac',
      description: 'Faccende, bollette, farmaci per gli animali e manutenzione di casa. L’app Da fare ti ricorda le attività ricorrenti e registra ogni volta che le fai. Gratis.',
    },
    heroAccentBefore: 'Tieni sotto controllo ogni ',
    heroAccent: 'attività ricorrente',
    heroAccentAfter: '',
    intro: 'Faccende, bollette, farmaci per gli animali e manutenzione di casa. L’app Da fare ti avvisa quando qualcosa è in scadenza e ricorda ogni volta che l’hai fatto.',
    useCasesTitle: 'Un’app per tutto ciò che si ripete',
    useCasesIntro: 'Dal giorno della spazzatura alla visita annuale dal veterinario: ogni attività ha la sua pianificazione e la sua cronologia.',
    historyKicker: 'Cronologia',
    historyTitle: 'Sai sempre quando l’hai fatto l’ultima volta',
    historyBody: 'Ogni completamento viene registrato con la data e una nota facoltativa, così puoi vedere quando hai cambiato il filtro, cosa ha prescritto il veterinario o quanto è costata l’ultima riparazione. Hai saltato una settimana? Viene registrato anche quello.',
    bullets: [
      'Ripetizione a date fisse sul calendario o dopo un certo tempo dall’ultima volta',
      'Promemoria prima della scadenza, il giorno stesso e quando è in ritardo',
      'Widget per la schermata Home e la schermata di blocco',
      'Condividi le attività con la famiglia tramite iCloud e vedi chi ha fatto cosa',
      'Sincronizzazione tra iPhone, iPad e Mac',
    ],
    reviewsTitle: 'Amata perché tiene tutto in ordine',
    reviews: [],
    freeTitle: 'Gratis per iniziare',
    freeBody: 'Gestisci fino a 5 attività gratis. Recurrence Premium sblocca attività illimitate e condivise, con un abbonamento mensile o annuale o con un acquisto a vita una tantum.',
    faqTitle: 'Domande',
    faq: [
      { q: 'In cosa è diversa l’app Da fare da una lista di cose da fare?', a: 'Una lista di cose da fare dimentica un’attività appena la spunti. L’app Da fare pianifica la volta successiva e registra ogni completamento, con le note, così sai sempre quando hai fatto qualcosa l’ultima volta.' },
      { q: 'Posso condividere le attività con la mia famiglia?', a: 'Sì. Condividi qualsiasi attività tramite iCloud e le persone che inviti potranno completarla a loro volta. La cronologia di ogni attività mostra chi l’ha completata e quando.' },
      { q: 'Cosa succede se salto un’attività?', a: 'Passa tra quelle in ritardo e continua a ricordartelo. Per le attività che devono semplicemente ripartire quando le fai, scegli una ripetizione che conta dall’ultimo completamento, così le settimane perse non si accumulano.' },
    ],
  },

  features: {
    meta: {
      title: 'Funzionalità: ripetizioni, promemoria e cronologia | Da fare',
      description: 'Ripetizioni flessibili, promemoria prima e dopo la scadenza, cronologia completa con note, widget, condivisione con iCloud e sincronizzazione tra iPhone, iPad e Mac.',
    },
    h1: 'Tutto quello che ti serve per stare al passo con ciò che si ripete',
    intro: 'L’app Da fare nasce da un’idea: un’attività ricorrente non è mai finita davvero. Torna, e conviene sapere quando l’hai fatta l’ultima volta.',
    sections: [
      {
        title: 'Ripeti con qualsiasi cadenza',
        body: 'Fai ripetere un’attività in date fisse, come ogni giovedì o il 1º del mese, oppure dopo un certo tempo dall’ultima volta, come 6 settimane dopo l’ultimo taglio di capelli.',
        points: ['Cadenze giornaliere, settimanali, mensili e annuali', 'Ripetizione dopo un certo tempo dall’ultimo completamento', 'Blocca un’attività perché non si possa completare prima della scadenza'],
        screen: 'add',
      },
      {
        title: 'Una cronologia completa per ogni abitudine',
        body: 'Ogni completamento viene salvato con la data e una nota facoltativa. Anche quelli saltati vengono registrati, così la cronologia resta fedele.',
        points: ['Una nota per ogni completamento', 'Completata o saltata, resta registrata', 'Scopri ogni quanto fai davvero un’attività'],
        screen: 'history',
      },
      {
        title: 'Promemoria su misura per ogni attività',
        body: 'Ricevi una notifica qualche giorno prima della scadenza, il giorno stesso o quando è in ritardo. Imposta i valori predefiniti una volta sola o regola ogni attività.',
        points: ['Prima, durante e dopo la scadenza', 'Notifiche impostabili per ogni attività', 'Completa le attività con i Comandi Rapidi di Siri'],
        screen: 'home',
      },
      {
        title: 'La tua lista, a colpo d’occhio',
        body: 'I widget mostrano cosa è in ritardo, in scadenza oggi e in arrivo, direttamente nella schermata Home o nella schermata di blocco.',
        points: ['Widget per la schermata Home e la schermata di blocco', 'Filtra un widget su una sola categoria', 'Categorie, ricerca e filtri nell’app'],
        screen: 'widgets',
      },
    ],
  },

  useCasesHub: {
    meta: {
      title: 'Faccende, bollette, animali e altro | Da fare',
      description: 'Idee per l’app Da fare: faccende, bollette, farmaci per gli animali, manutenzione di casa e auto, piante, cura di sé e famiglia, con liste pronte.',
    },
    h1: 'Cosa vuoi tenere sotto controllo?',
    intro: 'L’app Da fare funziona per tutto ciò che si ripete. Ecco i modi più diffusi in cui la usano le persone, ognuno con una lista pronta da cui partire.',
  },

  useCases: {
    chores: {
      meta: { title: 'App per le faccende domestiche ricorrenti | Da fare', description: 'Spazzatura, bucato e pulizie: l’app Da fare gestisce le faccende ricorrenti, ti avvisa alla scadenza e mostra quando le hai fatte l’ultima volta.' },
      name: 'Faccende domestiche',
      blurb: 'Spazzatura, bucato, pulizie',
      h1: 'Un’app per le faccende che ricorda quando le hai fatte l’ultima volta',
      intro: 'Alcune faccende hanno un giorno fisso, come la spazzatura il giovedì sera. Altre vanno fatte ogni tanto, come lavare le lenzuola. L’app Da fare gestisce entrambe e tiene una cronologia, così nessuno deve tirare a indovinare.',
      sampleTitle: 'Una lista di faccende per iniziare',
      sample: [
        { name: 'Porta fuori la spazzatura', schedule: 'Ogni giovedì' },
        { name: 'Lava le lenzuola', schedule: '1 settimana dopo il completamento' },
        { name: 'Annaffia le piante', schedule: '1 settimana dopo il completamento' },
        { name: 'Cambia il filtro dell’aria', schedule: '3 mesi dopo il completamento' },
      ],
      points: [
        { title: 'Giorni fissi o intervalli flessibili', body: 'La spazzatura esce ogni giovedì. Le lenzuola si lavano una settimana dopo l’ultima volta, quando che sia.' },
        { title: 'Dividi il lavoro', body: 'Condividi le faccende con chi vive con te e vedi chi si è occupato di cosa.' },
        { title: 'Niente arretrati dopo una settimana piena', body: 'Le attività che si ripetono dall’ultimo completamento ripartono semplicemente quando le fai.' },
      ],
      screen: 'home',
      related: ['family', 'home-maintenance', 'plants'],
    },
    bills: {
      meta: { title: 'App promemoria per bollette e abbonamenti | Da fare', description: 'Non dimenticare più affitto, carta di credito o rinnovi. L’app Da fare ti avvisa prima della scadenza delle bollette e tiene traccia di ogni pagamento.' },
      name: 'Bollette e abbonamenti',
      blurb: 'Affitto, carta di credito, rinnovi',
      h1: 'Promemoria per le bollette prima della scadenza, e una traccia dopo',
      intro: 'Imposta ogni bolletta alla sua scadenza e ricevi un promemoria qualche giorno prima. Segnala come pagata e aggiungi una nota, come l’importo o il numero di conferma, per ritrovarla in seguito.',
      sampleTitle: 'Una lista di pagamenti per iniziare',
      sample: [
        { name: 'Paga l’affitto', schedule: 'Ogni mese il 1º' },
        { name: 'Paga la carta di credito', schedule: 'Ogni mese il 20' },
        { name: 'Gestisci abbonamenti', schedule: '3 mesi dopo il completamento' },
      ],
      points: [
        { title: 'Promemoria con giorni di anticipo', body: 'Scegli quanto prima vuoi essere avvisato per ogni bolletta.' },
        { title: 'Una nota per ogni pagamento', body: 'Conserva l’importo o il numero di conferma con ogni completamento.' },
        { title: 'I rinnovi che altrimenti dimenticheresti', body: 'Rinnovi annuali e controlli trimestrali stanno accanto alle bollette mensili.' },
      ],
      screen: 'history',
      related: ['family', 'home-maintenance', 'car-maintenance'],
    },
    pets: {
      meta: { title: 'Promemoria per farmaci e cura degli animali | Da fare', description: 'Ricorda filariosi, antipulci, toelettatura e veterinario. L’app Da fare ti avvisa in tempo e registra ogni dose e ogni controllo con note.' },
      name: 'Animali',
      blurb: 'Farmaci, toelettatura, veterinario',
      h1: 'Promemoria per la cura degli animali, con una traccia di ogni dose',
      intro: 'Farmaci mensili, toelettatura ogni qualche settimana e un controllo all’anno: è facile perdere il conto. L’app Da fare te li ricorda e li registra uno per uno, così puoi dire al veterinario esattamente quando è stata l’ultima dose.',
      sampleTitle: 'Una lista per gli animali per iniziare',
      sample: [
        { name: 'Prevenzione filariosi', schedule: 'Ogni mese il 1º' },
        { name: 'Antipulci e antizecche', schedule: 'Ogni mese il 15' },
        { name: 'Toelettatura del cane', schedule: '6 settimane dopo il completamento' },
        { name: 'Controllo dal veterinario', schedule: '1 anno dopo il completamento' },
      ],
      points: [
        { title: 'Sai quando è stata l’ultima dose', body: 'La cronologia mostra ogni completamento, così non raddoppi e non salti nulla.' },
        { title: 'Le note del veterinario', body: 'Registra il peso o cosa è stato prescritto a ogni controllo.' },
        { title: 'Condiviso con chi vive con te', body: 'Chi dà il farmaco lo segna come completato, e lo vedono tutti.' },
      ],
      screen: 'history',
      related: ['family', 'chores', 'self-care'],
    },
    'home-maintenance': {
      meta: { title: 'App per la manutenzione della casa | Da fare', description: 'Filtri dell’aria e dell’acqua, rilevatori di fumo e lavori stagionali: l’app Da fare ti avvisa quando sono in scadenza e ne tiene un registro.' },
      name: 'Manutenzione della casa',
      blurb: 'Filtri, rilevatori di fumo, lavori stagionali',
      h1: 'Promemoria per i lavori di casa che fai solo poche volte l’anno',
      intro: 'Filtri, rilevatori di fumo e lavori stagionali capitano così di rado che è facile dimenticarli. L’app Da fare conta dall’ultima volta che li hai fatti e ti dice quando è di nuovo il momento.',
      sampleTitle: 'Una lista di manutenzione per iniziare',
      sample: [
        { name: 'Cambia il filtro dell’aria', schedule: '3 mesi dopo il completamento' },
        { name: 'Cambia il filtro dell’acqua', schedule: '6 mesi dopo il completamento' },
        { name: 'Prova i rilevatori di fumo', schedule: '6 mesi dopo il completamento' },
      ],
      points: [
        { title: 'Conta dall’ultima volta', body: 'Hai cambiato il filtro in ritardo? Il promemoria successivo si sposta di conseguenza.' },
        { title: 'Un registro per la casa', body: 'Annota la misura del filtro o il nome del tecnico con ogni intervento.' },
        { title: 'Niente sul calendario', body: 'Tieni i lavori rari fuori dal calendario finché non sono in scadenza.' },
      ],
      screen: 'history',
      related: ['chores', 'car-maintenance', 'bills'],
    },
    'car-maintenance': {
      meta: { title: 'App promemoria per la manutenzione dell’auto | Da fare', description: 'Cambio dell’olio, pressione delle gomme, tergicristalli: l’app Da fare ti avvisa quando la manutenzione è in scadenza e registra chilometri e note.' },
      name: 'Manutenzione dell’auto',
      blurb: 'Olio, gomme, tergicristalli',
      h1: 'Promemoria per la manutenzione dell’auto, con i chilometri nelle note',
      intro: 'Cambio dell’olio, controllo delle gomme e tergicristalli nuovi hanno scadenze diverse. L’app Da fare li tiene in un unico posto e ricorda cosa hai fatto l’ultima volta.',
      sampleTitle: 'Una lista per l’auto per iniziare',
      sample: [
        { name: 'Cambio dell’olio', schedule: '6 mesi dopo il completamento' },
        { name: 'Controlla la pressione delle gomme', schedule: '1 mese dopo il completamento' },
        { name: 'Cambia i tergicristalli', schedule: '1 anno dopo il completamento' },
        { name: 'Lava l’auto', schedule: '2 settimane dopo il completamento' },
      ],
      points: [
        { title: 'I chilometri a ogni intervento', body: 'Aggiungi il chilometraggio come nota quando completi un’attività.' },
        { title: 'Tutte le auto in una lista', body: 'Usa una categoria per ogni auto per tenerle separate.' },
        { title: 'Promemoria in anticipo', body: 'Ricevi un avviso prima che un intervento sia in scadenza, non dopo.' },
      ],
      screen: 'home',
      related: ['home-maintenance', 'bills', 'family'],
    },
    plants: {
      meta: { title: 'App promemoria per annaffiare le piante | Da fare', description: 'Annaffia ogni pianta con la sua cadenza. L’app Da fare ti ricorda quando serve acqua, conta dall’ultima annaffiatura e mostra chi l’ha fatta.' },
      name: 'Piante e giardino',
      blurb: 'Annaffiare, concimare, rinvasare',
      h1: 'Promemoria per annaffiare che contano dall’ultima annaffiatura',
      intro: 'Le piante non seguono il calendario. L’app Da fare te lo ricorda un certo tempo dopo l’ultima annaffiatura, così se annaffi in ritardo anche la volta successiva si sposta.',
      sampleTitle: 'Una lista per le piante per iniziare',
      sample: [
        { name: 'Annaffia le piante', schedule: '1 settimana dopo il completamento' },
      ],
      points: [
        { title: 'Dall’ultima annaffiatura', body: 'Il promemoria successivo di ogni pianta parte da quando l’hai annaffiata davvero.' },
        { title: 'Vedi chi ha annaffiato', body: 'Quando un’attività per le piante è condivisa, la cronologia mostra chi ha annaffiato e quando.' },
        { title: 'Note per ogni pianta', body: 'Registra concimazioni o rinvasi insieme alle annaffiature.' },
      ],
      screen: 'history',
      related: ['chores', 'family', 'home-maintenance'],
    },
    'self-care': {
      meta: { title: 'Promemoria per parrucchiere, dentista e altro | Da fare', description: 'Ricorda parrucchiere, dentista, spazzolino nuovo e vitamine. L’app Da fare ti avvisa in tempo e tiene traccia di quando ci sei andato l’ultima volta.' },
      name: 'Cura di sé',
      blurb: 'Capelli, dentista, vitamine',
      h1: 'Promemoria per la cura di sé, per gli appuntamenti che si rimandano',
      intro: 'Un taglio di capelli ogni sei settimane, il dentista due volte l’anno e uno spazzolino nuovo ogni tre mesi. L’app Da fare tiene a mente le date al posto tuo.',
      sampleTitle: 'Una lista per la cura di sé per iniziare',
      sample: [
        { name: 'Taglio di capelli', schedule: '6 settimane dopo il completamento' },
        { name: 'Cambia lo spazzolino', schedule: '3 mesi dopo il completamento' },
        { name: 'Controllo dal dentista', schedule: '6 mesi dopo il completamento' },
        { name: 'Prendi le vitamine', schedule: 'Ogni giorno' },
      ],
      points: [
        { title: 'Sai quando ci sei andato', body: 'La cronologia risponde in un attimo a “quando è stato l’ultimo controllo?”.' },
        { title: 'Ogni giorno o due volte l’anno', body: 'Abitudini quotidiane e appuntamenti rari stanno in un’unica lista.' },
        { title: 'Privato per impostazione predefinita', body: 'Le tue attività restano nel tuo account iCloud, a meno che tu non le condivida.' },
      ],
      screen: 'home',
      related: ['pets', 'chores', 'bills'],
    },
    family: {
      meta: { title: 'App per attività e faccende condivise in famiglia | Da fare', description: 'Condividi le attività ricorrenti con la famiglia tramite iCloud. Tutti possono completarle e la cronologia di ogni attività mostra chi l’ha fatta e quando.' },
      name: 'Attività in famiglia',
      blurb: 'Vedi chi l’ha fatto, e quando',
      h1: 'Attività ricorrenti condivise per tutta la casa',
      intro: 'Condividi le attività tramite iCloud e chiunque inviti può completarle. La cronologia mostra chi si è occupato di ognuna, così nessuno deve più chiedere “hai dato da mangiare al cane?”.',
      sampleTitle: 'Una lista condivisa per la casa',
      sample: [
        { name: 'Porta fuori la spazzatura', schedule: 'Ogni giovedì' },
        { name: 'Annaffia le piante', schedule: '1 settimana dopo il completamento' },
        { name: 'Prevenzione filariosi', schedule: 'Ogni mese il 1º' },
      ],
      points: [
        { title: 'Condivisa con iCloud', body: 'Invita i tuoi familiari a qualsiasi attività con la condivisione di iCloud. Serve solo l’app Da fare e un account iCloud.' },
        { title: 'Vedi chi l’ha fatto', body: 'Ogni completamento di un’attività condivisa mostra chi l’ha segnato.' },
        { title: 'Promemoria per tutti', body: 'Ognuno imposta i promemoria che preferisce.' },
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
      title: 'Assistenza e aiuto | Da fare',
      description: 'Aiuto per l’app Da fare: sincronizzazione, condivisione, promemoria, widget e Premium. Risposte alle domande più comuni e come contattarci.',
    },
    h1: 'Come possiamo aiutarti?',
    intro: 'Le risposte alle domande più comuni sull’app Da fare.',
    contact: { q: 'Hai un’altra domanda?', a: 'Scrivici a support@shayesapps.com.' },
    faqTitle: 'Domande frequenti',
    faq: [
      { q: 'Le mie attività non si sincronizzano tra i dispositivi.', a: 'L’app Da fare si sincronizza tramite iCloud. Su ogni dispositivo controlla di aver effettuato l’accesso a iCloud con lo stesso Apple Account, di essere online e di avere spazio libero su iCloud. Controlla anche che l’app Da fare possa usare iCloud nell’app Impostazioni, sotto il tuo nome > iCloud. Nell’app Da fare, Impostazioni > iCloud mostra lo stato della sincronizzazione. Se ancora non si sincronizza, tocca lì “Condividi rapporto di sincronizzazione” e inviaci il rapporto.' },
      { q: 'Come condivido le attività con qualcuno?', a: 'Tieni premuta un’attività nella lista e scegli Condividi, oppure tocca il pulsante di condivisione in alto nell’attività. Scegli chi invitare e se può apportare modifiche o solo visualizzare. Le persone che inviti hanno bisogno dell’app Da fare e di un account iCloud. Per interrompere la condivisione, apri lo stesso menu, che ora si chiama Condivisione. Se elimini un’attività condivisa, viene eliminata per tutti.' },
      { q: 'Non ricevo i promemoria.', a: 'Per prima cosa controlla che le notifiche siano consentite per l’app Da fare nell’app Impostazioni, sotto Notifiche, e che una modalità Full immersion non le silenzi. Nell’app Da fare, Impostazioni > Notifiche mostra se il permesso è attivo. Ogni attività ha i suoi promemoria nella sezione Notifiche quando la modifichi: prima della scadenza, il giorno stesso o quando è in ritardo. Impostazioni > Valori predefiniti > Notifiche imposta i promemoria con cui partono le nuove attività. iOS limita il numero di promemoria che un’app può programmare in anticipo, quindi apri l’app Da fare ogni tanto perché continuino ad arrivare.' },
      { q: 'Come ripristino l’acquisto di Premium?', a: 'Nell’app Da fare vai in Impostazioni, tocca Scopri sul banner di Recurrence Premium, poi tocca Ripristina in fondo alla schermata. Assicurati di aver effettuato l’accesso con l’Apple Account con cui hai acquistato Premium.' },
      { q: 'Posso provare Premium prima?', a: 'Sì. Recurrence Premium include una prova gratuita, indicata su App Store prima di abbonarti.' },
      { q: 'Premium funziona su tutti i miei dispositivi?', a: 'Sì. Un solo acquisto sblocca Premium su iPhone, iPad e Mac, e puoi condividerlo con la famiglia tramite In famiglia.' },
      { q: 'Come disdico l’abbonamento?', a: 'Gli abbonamenti si gestiscono nelle impostazioni del tuo account Apple e puoi disdirli in qualsiasi momento, almeno 24 ore prima del rinnovo successivo.' },
    ],
  },

  tools,
  screenAlt: {
    home: 'La lista dell’app Da fare su iPhone con attività in ritardo, di oggi e in arrivo',
    history: 'La cronologia dei completamenti di un’attività con date e note',
    widgets: 'I widget dell’app Da fare nella schermata Home di iPhone',
    add: 'Modifica di un’attività che si ripete 4 settimane dopo l’ultimo completamento',
  },

  labels: {
    sampleList: 'Lista di esempio',
    whatYouGet: 'Perché funziona',
    relatedUseCases: 'Altre idee',
    allUseCases: 'Tutte le idee',
    comparedOn: 'Confronto su',
    feature: 'Funzionalità',
    whenOtherTitle: 'Quando l’altra app può fare più al caso tuo',
    verdictTitle: 'In breve',
    lastChecked: 'Ultimo controllo',
    lastUpdated: 'Ultimo aggiornamento',
    faqTitle: 'Domande',
    readMore: 'Scopri di più',
    fiveStars: '5 stelle su 5',
  },
};

export default it;
