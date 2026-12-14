// Malay copy, written from en-US. Friendly "anda". The app isn't localized in
// Malay yet, so it's called Recurrence and its buttons are quoted in English.

import type { SiteContent } from './types';
import enUS from './en-US';
import tools from './tools/ms';

const ms: SiteContent = {
  home: {
    meta: {
      title: 'Recurrence: tugasan berulang di iPhone, iPad dan Mac',
      description: 'Kerja rumah, bil, ubat haiwan peliharaan dan penyelenggaraan rumah. Recurrence mengingatkan tugasan berulang dan mengingati bila anda melakukannya. Percuma.',
    },
    heroAccentBefore: 'Jejaki setiap ',
    heroAccent: 'tugasan berulang',
    heroAccentAfter: '',
    intro: 'Kerja rumah, bil, ubat haiwan peliharaan dan penyelenggaraan rumah. Recurrence mengingatkan anda apabila tiba masanya dan mengingati setiap kali anda melakukannya.',
    useCasesTitle: 'Satu aplikasi untuk semua yang berulang',
    useCasesIntro: 'Daripada membuang sampah hingga pemeriksaan tahunan di doktor haiwan, setiap tugasan mempunyai jadual dan sejarahnya sendiri.',
    historyKicker: 'Sejarah',
    historyTitle: 'Tahu dengan tepat bila kali terakhir anda melakukannya',
    historyBody: 'Setiap penyiapan disimpan dengan tarikh dan nota pilihan, jadi anda dapat melihat bila penapis ditukar, apa yang dipreskripsi doktor haiwan atau berapa kos pembaikan terakhir. Terlepas seminggu? Itu pun direkodkan.',
    bullets: [
      'Ulang mengikut kalendar, atau selepas tempoh tertentu sejak kali terakhir siap',
      'Peringatan sebelum tarikh akhir, pada harinya dan selepasnya',
      'Widget untuk Skrin Utama dan Skrin Kunci',
      'Kongsi tugasan dengan keluarga melalui iCloud dan lihat siapa buat apa',
      'Penyegerakan antara iPhone, iPad dan Mac',
    ],
    reviewsTitle: 'Disukai kerana memastikan hari-hari tersusun',
    reviews: [],
    freeTitle: 'Percuma untuk bermula',
    freeBody: 'Jejaki sehingga 5 tugasan secara percuma. Recurrence Premium membuka tugasan tanpa had dan tugasan dikongsi, dengan langganan bulanan atau tahunan, atau pembelian sekali seumur hidup.',
    faqTitle: 'Soalan',
    faq: [
      { q: 'Apakah beza Recurrence dengan senarai tugasan biasa?', a: 'Senarai tugasan melupakan tugasan sebaik sahaja anda menandanya. Recurrence menjadualkan kali seterusnya dan menyimpan setiap penyiapan bersama nota, jadi anda sentiasa tahu bila kali terakhir anda melakukan sesuatu.' },
      { q: 'Bolehkah saya berkongsi tugasan dengan keluarga?', a: 'Boleh. Kongsi mana-mana tugasan melalui iCloud, dan orang yang anda jemput juga boleh menandanya. Sejarah setiap tugasan menunjukkan siapa yang melakukannya dan bila.' },
      { q: 'Bagaimana jika saya terlepas tugasan?', a: 'Ia berpindah ke senarai lewat dan terus mengingatkan anda. Untuk tugasan yang hanya perlu bermula semula apabila dibuat, pilih ulang sejak kali terakhir siap supaya minggu yang terlepas tidak bertimbun.' },
      { q: 'Adakah aplikasi ini dalam bahasa Melayu?', a: 'Belum lagi. Laman web ini dalam bahasa Melayu, tetapi buat masa ini aplikasinya dalam bahasa Inggeris.' },
    ],
  },

  features: {
    meta: {
      title: 'Ciri: jadual, peringatan dan sejarah | Recurrence',
      description: 'Pengulangan fleksibel, peringatan sebelum dan selepas tarikh akhir, sejarah penuh dengan nota, widget, perkongsian iCloud dan penyegerakan antara peranti.',
    },
    h1: 'Semua yang anda perlukan untuk mengikuti perkara yang berulang',
    intro: 'Recurrence dibina atas satu idea: tugasan berulang tidak pernah benar-benar selesai. Ia kembali lagi, dan berguna untuk tahu bila kali terakhir anda melakukannya.',
    sections: [
      {
        title: 'Ulang mengikut sebarang jadual',
        body: 'Tetapkan pengulangan pada hari kalendar, seperti setiap Khamis atau 1 haribulan, atau selepas tempoh tertentu sejak kali terakhir siap, seperti 6 minggu selepas potong rambut terakhir.',
        points: ['Jadual harian, mingguan, bulanan dan tahunan', 'Ulang selepas tempoh sejak kali terakhir siap', 'Kunci tugasan supaya tidak boleh ditanda sebelum masanya'],
        screen: 'add',
      },
      {
        title: 'Sejarah penuh setiap rutin',
        body: 'Setiap penyiapan disimpan dengan tarikh dan nota pilihan. Yang dilangkau juga, supaya rekodnya jujur.',
        points: ['Nota pada setiap penyiapan', 'Siap atau dilangkau, semuanya direkodkan', 'Lihat sekerap mana anda benar-benar melakukannya'],
        screen: 'history',
      },
      {
        title: 'Peringatan yang sesuai dengan tugasan',
        body: 'Terima pemberitahuan beberapa hari sebelum tarikh akhir, pada harinya atau selepasnya. Tetapkan lalai sekali, atau laraskan setiap tugasan.',
        points: ['Sebelum, pada hari dan selepas tarikh akhir', 'Pemberitahuan bagi setiap tugasan', 'Siapkan tugasan dengan Pintasan Siri'],
        screen: 'home',
      },
      {
        title: 'Senarai anda sepintas lalu',
        body: 'Widget menunjukkan apa yang lewat, apa yang perlu dibuat hari ini dan apa yang akan datang, terus di Skrin Utama atau Skrin Kunci.',
        points: ['Widget Skrin Utama dan Skrin Kunci', 'Tapis widget kepada satu kategori', 'Kategori, carian dan penapis dalam aplikasi'],
        screen: 'widgets',
      },
    ],
  },

  useCasesHub: {
    meta: {
      title: 'Kerja rumah, bil, haiwan peliharaan dan lain-lain | Recurrence',
      description: 'Idea untuk Recurrence: kerja rumah, bil, ubat haiwan, penyelenggaraan rumah dan kereta, tumbuhan, penjagaan diri dan keluarga, dengan senarai sedia guna.',
    },
    h1: 'Apa yang anda mahu jejaki?',
    intro: 'Recurrence sesuai untuk apa sahaja yang berulang. Inilah cara penggunaan paling popular, masing-masing dengan senarai sedia guna untuk bermula.',
  },

  useCases: {
    chores: {
      meta: { title: 'Aplikasi untuk kerja rumah berulang | Recurrence', description: 'Sampah, dobi dan mengemas: Recurrence menjejaki kerja rumah berulang, mengingatkan apabila tiba masanya dan menunjukkan bila kali terakhir ia dibuat.' },
      name: 'Kerja rumah',
      blurb: 'Sampah, dobi, mengemas',
      h1: 'Jadual kerja rumah yang ingat bila semuanya dibuat',
      intro: 'Sesetengah kerja ada hari tetap, seperti membuang sampah setiap Khamis. Yang lain cukup dibuat sekali-sekala, seperti mencuci cadar. Recurrence mengendalikan kedua-duanya dan menyimpan sejarah, jadi tiada siapa perlu meneka.',
      sampleTitle: 'Senarai kerja rumah untuk bermula',
      sample: [
        { name: 'Buang sampah', schedule: 'Setiap Khamis' },
        { name: 'Basuh cadar', schedule: '1 minggu selepas siap' },
        { name: 'Siram pokok', schedule: '1 minggu selepas siap' },
        { name: 'Tukar penapis udara', schedule: '3 bulan selepas siap' },
      ],
      points: [
        { title: 'Hari tetap atau selang fleksibel', body: 'Sampah dibuang setiap Khamis. Cadar dibasuh seminggu selepas basuhan terakhir, bila-bila pun ia.' },
        { title: 'Bahagikan kerja', body: 'Kongsi kerja rumah dengan seisi rumah dan lihat siapa buat apa.' },
        { title: 'Tiada yang bertimbun selepas minggu yang sibuk', body: 'Tugasan yang berulang sejak kali terakhir siap hanya bermula semula apabila anda membuatnya.' },
      ],
      screen: 'home',
      related: ['family', 'home-maintenance', 'plants'],
    },
    bills: {
      meta: { title: 'Aplikasi peringatan bil dan langganan | Recurrence', description: 'Jangan lupa sewa, bil kad kredit atau pembaharuan. Recurrence mengingatkan bil sebelum tarikh akhir dan merekod setiap bayaran.' },
      name: 'Bil dan langganan',
      blurb: 'Sewa, kad kredit, pembaharuan',
      h1: 'Peringatan bil sebelum tarikh akhir, rekod selepas bayaran',
      intro: 'Tetapkan setiap bil pada tarikh akhirnya dan terima peringatan beberapa hari lebih awal. Tandakan sebagai dibayar dan tambah nota, seperti jumlah atau nombor pengesahan, supaya mudah dicari kemudian.',
      sampleTitle: 'Senarai bil untuk bermula',
      sample: [
        { name: 'Bayar sewa', schedule: 'Setiap bulan pada 1 haribulan' },
        { name: 'Bayar kad kredit', schedule: 'Setiap bulan pada 20 haribulan' },
        { name: 'Semak langganan', schedule: '3 bulan selepas siap' },
      ],
      points: [
        { title: 'Peringatan awal', body: 'Untuk setiap bil, pilih seawal mana anda mahu tahu.' },
        { title: 'Nota untuk setiap bayaran', body: 'Simpan jumlah atau nombor pengesahan pada setiap penyiapan.' },
        { title: 'Pembaharuan yang mudah dilupakan', body: 'Pembaharuan tahunan dan semakan suku tahunan bersama bil bulanan.' },
      ],
      screen: 'history',
      related: ['family', 'home-maintenance', 'car-maintenance'],
    },
    pets: {
      meta: { title: 'Peringatan ubat dan penjagaan haiwan peliharaan | Recurrence', description: 'Ingat ubat cacing, ubat kutu, dandanan dan doktor haiwan. Recurrence mengingatkan tepat pada masanya dan merekod setiap dos dan lawatan.' },
      name: 'Penjagaan haiwan peliharaan',
      blurb: 'Ubat, dandanan, doktor haiwan',
      h1: 'Peringatan penjagaan haiwan dengan rekod setiap dos',
      intro: 'Ubat bulanan, dandanan setiap beberapa minggu dan pemeriksaan tahunan mudah tercampur. Recurrence mengingatkan semuanya dan merekod setiap satu, jadi anda boleh beritahu doktor haiwan bila dos terakhir diberi.',
      sampleTitle: 'Senarai haiwan peliharaan untuk bermula',
      sample: [
        { name: 'Ubat cacing jantung', schedule: 'Setiap bulan pada 1 haribulan' },
        { name: 'Ubat kutu dan sengkenit', schedule: 'Setiap bulan pada 15 haribulan' },
        { name: 'Dandan anjing', schedule: '6 minggu selepas siap' },
        { name: 'Pemeriksaan doktor haiwan', schedule: '1 tahun selepas siap' },
      ],
      points: [
        { title: 'Tahu bila dos terakhir', body: 'Sejarah menunjukkan setiap penyiapan, jadi tiada dos berganda atau terlepas.' },
        { title: 'Nota daripada doktor haiwan', body: 'Catat berat badan atau ubat yang dipreskripsi pada setiap lawatan.' },
        { title: 'Dikongsi dengan seisi rumah', body: 'Sesiapa yang memberi ubat menandanya, dan semua orang nampak.' },
      ],
      screen: 'history',
      related: ['family', 'chores', 'self-care'],
    },
    'home-maintenance': {
      meta: { title: 'Aplikasi penyelenggaraan rumah | Recurrence', description: 'Penapis udara dan air, penggera asap dan kerja bermusim: Recurrence mengingatkan penyelenggaraan rumah apabila tiba masanya dan menyimpan rekod lengkap.' },
      name: 'Penyelenggaraan rumah',
      blurb: 'Penapis, penggera asap, kerja bermusim',
      h1: 'Peringatan untuk penyelenggaraan yang dibuat beberapa kali setahun',
      intro: 'Penapis, penggera asap dan kerja bermusim datang begitu jarang sehingga mudah dilupakan. Recurrence mengira dari kali terakhir siap dan memberitahu anda apabila tiba masanya lagi.',
      sampleTitle: 'Senarai penyelenggaraan untuk bermula',
      sample: [
        { name: 'Tukar penapis udara', schedule: '3 bulan selepas siap' },
        { name: 'Tukar penapis air', schedule: '6 bulan selepas siap' },
        { name: 'Uji penggera asap', schedule: '6 bulan selepas siap' },
      ],
      points: [
        { title: 'Dikira dari kali terakhir siap', body: 'Tukar penapis lewat? Peringatan seterusnya turut beralih.' },
        { title: 'Rekod untuk rumah anda', body: 'Catat saiz penapis atau nama tukang pada setiap kerja.' },
        { title: 'Tidak memenuhi kalendar', body: 'Kerja yang jarang kekal di luar kalendar sehingga tiba masanya.' },
      ],
      screen: 'history',
      related: ['chores', 'car-maintenance', 'bills'],
    },
    'car-maintenance': {
      meta: { title: 'Aplikasi peringatan servis kereta | Recurrence', description: 'Tukar minyak hitam, tekanan tayar dan wiper: Recurrence mengingatkan penyelenggaraan kereta apabila tiba masanya dan merekod jarak tempuh serta nota.' },
      name: 'Penyelenggaraan kereta',
      blurb: 'Minyak hitam, tayar, wiper',
      h1: 'Peringatan penyelenggaraan kereta dengan jarak tempuh dalam nota',
      intro: 'Tukar minyak hitam, periksa tayar dan wiper baharu masing-masing ada jadual berbeza. Recurrence menyatukannya dan ingat apa yang anda buat kali lepas.',
      sampleTitle: 'Senarai kereta untuk bermula',
      sample: [
        { name: 'Tukar minyak hitam', schedule: '6 bulan selepas siap' },
        { name: 'Periksa tekanan tayar', schedule: '1 bulan selepas siap' },
        { name: 'Tukar wiper', schedule: '1 tahun selepas siap' },
        { name: 'Basuh kereta', schedule: '2 minggu selepas siap' },
      ],
      points: [
        { title: 'Jarak tempuh pada setiap servis', body: 'Tambah bacaan odometer sebagai nota apabila menyiapkan tugasan.' },
        { title: 'Semua kereta dalam satu senarai', body: 'Gunakan kategori berasingan untuk setiap kereta.' },
        { title: 'Peringatan awal', body: 'Dapatkan makluman sebelum servis tiba, bukan selepasnya.' },
      ],
      screen: 'home',
      related: ['home-maintenance', 'bills', 'family'],
    },
    plants: {
      meta: { title: 'Aplikasi peringatan menyiram pokok | Recurrence', description: 'Siram setiap pokok mengikut rentaknya. Recurrence mengingatkan apabila pokok perlukan air, mengira dari siraman terakhir dan menunjukkan siapa yang menyiram.' },
      name: 'Pokok dan taman',
      blurb: 'Menyiram, membaja, tukar pasu',
      h1: 'Peringatan menyiram yang dikira dari siraman terakhir',
      intro: 'Pokok tidak mengikut kalendar. Recurrence mengingatkan anda menyiram selepas tempoh tertentu sejak siraman terakhir, jadi jika anda menyiram lewat, yang seterusnya turut beralih.',
      sampleTitle: 'Senarai pokok untuk bermula',
      sample: [
        { name: 'Siram pokok', schedule: '1 minggu selepas siap' },
      ],
      points: [
        { title: 'Dari siraman terakhir', body: 'Peringatan seterusnya bagi setiap pokok dikira dari saat anda benar-benar menyiramnya.' },
        { title: 'Lihat siapa yang menyiram', body: 'Apabila tugasan pokok dikongsi, sejarah menunjukkan siapa yang menyiram dan bila.' },
        { title: 'Nota bagi setiap pokok', body: 'Catat pembajaan atau tukar pasu di samping siraman.' },
      ],
      screen: 'history',
      related: ['chores', 'family', 'home-maintenance'],
    },
    'self-care': {
      meta: { title: 'Peringatan gunting rambut, doktor gigi dan lain-lain | Recurrence', description: 'Ingat gunting rambut, doktor gigi, berus gigi baharu dan vitamin. Recurrence mengingatkan tepat pada masanya dan tahu bila kali terakhir anda pergi.' },
      name: 'Penjagaan diri',
      blurb: 'Gunting rambut, doktor gigi, vitamin',
      h1: 'Peringatan penjagaan diri untuk temujanji yang mudah ditangguh',
      intro: 'Gunting rambut setiap enam minggu, doktor gigi dua kali setahun dan berus gigi baharu setiap tiga bulan. Recurrence mengingati tarikhnya untuk anda.',
      sampleTitle: 'Senarai penjagaan diri untuk bermula',
      sample: [
        { name: 'Gunting rambut', schedule: '6 minggu selepas siap' },
        { name: 'Tukar berus gigi', schedule: '3 bulan selepas siap' },
        { name: 'Pemeriksaan doktor gigi', schedule: '6 bulan selepas siap' },
        { name: 'Ambil vitamin', schedule: 'Setiap hari' },
      ],
      points: [
        { title: 'Tahu bila kali terakhir anda pergi', body: 'Sejarah menjawab “bila kali terakhir saya buat pemeriksaan?” dalam sesaat.' },
        { title: 'Harian atau dua kali setahun', body: 'Tabiat harian dan temujanji yang jarang dalam satu senarai.' },
        { title: 'Peribadi secara lalai', body: 'Tugasan anda kekal dalam akaun iCloud anda sehingga anda berkongsinya.' },
      ],
      screen: 'home',
      related: ['pets', 'chores', 'bills'],
    },
    family: {
      meta: { title: 'Tugasan dan kerja rumah dikongsi untuk keluarga | Recurrence', description: 'Kongsi tugasan berulang dengan keluarga melalui iCloud. Sesiapa boleh menandanya, dan sejarah setiap tugasan menunjukkan siapa yang membuatnya dan bila.' },
      name: 'Tugasan keluarga dikongsi',
      blurb: 'Siapa buat dan bila',
      h1: 'Tugasan berulang dikongsi untuk seisi rumah',
      intro: 'Kongsi tugasan melalui iCloud dan sesiapa yang anda jemput boleh menyiapkannya. Sejarah menunjukkan siapa uruskan apa, jadi tiada lagi “dah bagi anjing makan?”.',
      sampleTitle: 'Senarai dikongsi untuk rumah',
      sample: [
        { name: 'Buang sampah', schedule: 'Setiap Khamis' },
        { name: 'Siram pokok', schedule: '1 minggu selepas siap' },
        { name: 'Ubat cacing jantung', schedule: 'Setiap bulan pada 1 haribulan' },
      ],
      points: [
        { title: 'Dikongsi melalui iCloud', body: 'Jemput ahli keluarga ke mana-mana tugasan dengan perkongsian iCloud. Mereka hanya perlukan Recurrence dan akaun iCloud.' },
        { title: 'Lihat siapa yang membuatnya', body: 'Setiap penyiapan tugasan dikongsi menunjukkan siapa yang menandanya.' },
        { title: 'Peringatan untuk semua', body: 'Setiap orang menetapkan peringatan yang sesuai untuk dirinya.' },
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
      title: 'Sokongan dan bantuan | Recurrence',
      description: 'Bantuan untuk Recurrence: penyegerakan, perkongsian, peringatan, widget dan Premium. Jawapan kepada soalan lazim dan cara menghubungi kami.',
    },
    h1: 'Bagaimana kami boleh membantu?',
    intro: 'Jawapan kepada soalan paling lazim tentang Recurrence. Aplikasi ini dalam bahasa Inggeris, jadi nama butang ditulis dalam bahasa Inggeris.',
    contact: { q: 'Ada soalan lain?', a: 'E-mel kami di support@shayesapps.com.' },
    faqTitle: 'Soalan lazim',
    faq: [
      { q: 'Tugasan tidak disegerakkan antara peranti.', a: 'Recurrence menyegerak melalui iCloud. Pada setiap peranti, pastikan anda log masuk ke iCloud dengan Akaun Apple yang sama, bersambung ke internet dan storan iCloud tidak penuh. Semak juga dalam app Seting, di nama anda > iCloud, bahawa Recurrence dibenarkan menggunakan iCloud. Dalam Recurrence, Settings > iCloud menunjukkan status penyegerakan. Jika masih tidak disegerakkan, ketik Share Sync Report di situ dan hantar laporan kepada kami.' },
      { q: 'Bagaimana saya berkongsi tugasan dengan orang lain?', a: 'Tekan lama tugasan dalam senarai dan pilih Share, atau ketik butang kongsi di bahagian atas tugasan. Pilih siapa yang dijemput dan sama ada mereka boleh membuat perubahan atau hanya melihat. Orang yang dijemput perlukan Recurrence dan akaun iCloud. Hentikan perkongsian dari menu yang sama, yang kini bernama Sharing. Memadam tugasan dikongsi akan memadamnya untuk semua orang.' },
      { q: 'Saya tidak menerima peringatan.', a: 'Mula-mula, dalam app Seting di bahagian Pemberitahuan, pastikan Recurrence dibenarkan menghantar pemberitahuan dan tiada mod Fokus yang menyenyapkannya. Dalam Recurrence, Settings > Notifications menunjukkan sama ada kebenaran aktif. Setiap tugasan ada peringatan sendiri semasa diedit, di bahagian Notifications: sebelum, pada hari atau selepas tarikh akhir. Settings > Defaults > Notifications menentukan peringatan lalai untuk tugasan baharu. iOS mengehadkan bilangan peringatan yang boleh dijadualkan awal oleh aplikasi, jadi buka Recurrence sekali-sekala supaya peringatan terus datang.' },
      { q: 'Bagaimana memulihkan pembelian Premium?', a: 'Dalam Recurrence, pergi ke Settings, ketik Explore pada sepanduk Recurrence Premium, kemudian ketik Restore di bahagian bawah skrin. Pastikan anda log masuk dengan Akaun Apple yang digunakan untuk membeli Premium.' },
      { q: 'Bolehkah saya mencuba Premium dahulu?', a: 'Boleh. Recurrence Premium menawarkan percubaan percuma, yang akan anda lihat di App Store sebelum melanggan.' },
      { q: 'Adakah Premium berfungsi pada semua peranti saya?', a: 'Ya. Satu pembelian membuka Premium pada iPhone, iPad dan Mac, dan anda boleh berkongsinya dengan keluarga melalui Perkongsian Keluarga.' },
      { q: 'Bagaimana membatalkan langganan saya?', a: 'Urus langganan dalam seting Akaun Apple anda. Anda boleh membatalkannya pada bila-bila masa, sekurang-kurangnya 24 jam sebelum pembaharuan seterusnya.' },
    ],
  },

  tools,
  screenAlt: {
    home: 'Senarai Recurrence di iPhone dengan tugasan lewat, hari ini dan akan datang',
    history: 'Sejarah penyiapan sesuatu tugasan dengan tarikh dan nota',
    widgets: 'Widget Recurrence pada Skrin Utama iPhone',
    add: 'Mengedit tugasan yang berulang 4 minggu selepas kali terakhir siap',
  },

  labels: {
    sampleList: 'Contoh senarai',
    whatYouGet: 'Mengapa ia berkesan',
    relatedUseCases: 'Lebih banyak idea',
    allUseCases: 'Semua idea',
    comparedOn: 'Dibandingkan dari segi',
    feature: 'Ciri',
    whenOtherTitle: 'Bila aplikasi lain mungkin lebih sesuai',
    verdictTitle: 'Ringkasnya',
    lastChecked: 'Kali terakhir disemak',
    lastUpdated: 'Kali terakhir dikemas kini',
    faqTitle: 'Soalan',
    readMore: 'Baca lagi',
    fiveStars: '5 daripada 5 bintang',
  },
};

export default ms;
