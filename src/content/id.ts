// Indonesian copy, written from en-US. Friendly "kamu". The app isn't localized in
// Indonesian yet, so it's called Recurrence and its buttons are quoted in English.

import type { SiteContent } from './types';
import enUS from './en-US';
import tools from './tools/id';

const id: SiteContent = {
  home: {
    meta: {
      title: 'Recurrence: tugas berulang di iPhone, iPad, dan Mac',
      description: 'Pekerjaan rumah, tagihan, obat hewan peliharaan, dan perawatan rumah. Recurrence mengingatkan tugas berulang dan mencatat kapan kamu mengerjakannya. Gratis.',
    },
    heroAccentBefore: 'Pantau setiap ',
    heroAccent: 'tugas berulang',
    heroAccentAfter: '',
    intro: 'Pekerjaan rumah, tagihan, obat hewan peliharaan, dan perawatan rumah. Recurrence mengingatkan saat sesuatu jatuh tempo dan mencatat setiap kali kamu mengerjakannya.',
    useCasesTitle: 'Satu aplikasi untuk semua yang berulang',
    useCasesIntro: 'Dari membuang sampah sampai pemeriksaan tahunan ke dokter hewan, setiap tugas punya jadwal dan riwayatnya sendiri.',
    historyKicker: 'Riwayat',
    historyTitle: 'Tahu persis kapan terakhir kamu melakukannya',
    historyBody: 'Setiap penyelesaian disimpan dengan tanggal dan catatan opsional, jadi kamu bisa melihat kapan filter diganti, apa resep dokter hewan, atau berapa biaya perbaikan terakhir. Terlewat seminggu? Itu juga tercatat.',
    bullets: [
      'Berulang sesuai kalender, atau setelah jangka waktu tertentu sejak terakhir selesai',
      'Pengingat sebelum jatuh tempo, pada harinya, dan sesudahnya',
      'Widget untuk Layar Utama dan Layar Terkunci',
      'Bagikan tugas dengan keluarga lewat iCloud dan lihat siapa mengerjakan apa',
      'Sinkronisasi antara iPhone, iPad, dan Mac',
    ],
    reviewsTitle: 'Disukai karena membuat hari-hari tetap teratur',
    reviews: [],
    freeTitle: 'Gratis untuk mulai',
    freeBody: 'Pantau hingga 5 tugas secara gratis. Recurrence Premium membuka tugas tanpa batas dan tugas bersama, dengan langganan bulanan atau tahunan, atau sekali beli seumur hidup.',
    faqTitle: 'Pertanyaan',
    faq: [
      { q: 'Apa bedanya Recurrence dengan daftar tugas biasa?', a: 'Daftar tugas melupakan tugas begitu kamu mencentangnya. Recurrence menjadwalkan waktu berikutnya dan menyimpan setiap penyelesaian beserta catatannya, jadi kamu selalu tahu kapan terakhir mengerjakan sesuatu.' },
      { q: 'Bisakah saya berbagi tugas dengan keluarga?', a: 'Bisa. Bagikan tugas apa pun lewat iCloud, dan orang yang kamu undang juga bisa mencentangnya. Riwayat setiap tugas menunjukkan siapa yang mengerjakan dan kapan.' },
      { q: 'Bagaimana kalau saya melewatkan tugas?', a: 'Tugas itu pindah ke daftar terlambat dan terus mengingatkan. Untuk tugas yang cukup dimulai ulang saat dikerjakan, pilih berulang sejak terakhir selesai agar minggu yang terlewat tidak menumpuk.' },
      { q: 'Apakah aplikasinya tersedia dalam bahasa Indonesia?', a: 'Belum. Situs ini berbahasa Indonesia, tetapi untuk sementara aplikasinya masih berbahasa Inggris.' },
    ],
  },

  features: {
    meta: {
      title: 'Fitur: jadwal, pengingat, dan riwayat | Recurrence',
      description: 'Pengulangan fleksibel, pengingat sebelum dan sesudah jatuh tempo, riwayat lengkap dengan catatan, widget, berbagi lewat iCloud, dan sinkronisasi antarperangkat.',
    },
    h1: 'Semua yang kamu butuhkan untuk mengikuti hal-hal yang berulang',
    intro: 'Recurrence dibangun di atas satu gagasan: tugas berulang tidak pernah benar-benar selesai. Ia kembali lagi, dan berguna untuk tahu kapan terakhir kamu melakukannya.',
    sections: [
      {
        title: 'Ulangi dengan jadwal apa pun',
        body: 'Atur pengulangan pada hari kalender, seperti setiap Kamis atau tanggal 1 tiap bulan, atau setelah jangka waktu tertentu sejak terakhir selesai, seperti 6 minggu setelah potong rambut terakhir.',
        points: ['Jadwal harian, mingguan, bulanan, dan tahunan', 'Berulang setelah jangka waktu sejak terakhir selesai', 'Kunci tugas agar tidak bisa dicentang sebelum waktunya'],
        screen: 'add',
      },
      {
        title: 'Riwayat lengkap setiap rutinitas',
        body: 'Setiap penyelesaian disimpan dengan tanggal dan catatan opsional. Yang dilewati juga, agar catatannya jujur.',
        points: ['Catatan di setiap penyelesaian', 'Selesai maupun dilewati, semuanya tercatat', 'Lihat seberapa sering kamu benar-benar melakukannya'],
        screen: 'history',
      },
      {
        title: 'Pengingat yang sesuai dengan tugasnya',
        body: 'Dapatkan notifikasi beberapa hari sebelum jatuh tempo, pada harinya, atau sesudahnya. Atur bawaan sekali, atau sesuaikan per tugas.',
        points: ['Sebelum, pada hari, dan sesudah jatuh tempo', 'Notifikasi per tugas', 'Selesaikan tugas dengan Pintasan Siri'],
        screen: 'home',
      },
      {
        title: 'Daftarmu dalam sekali lihat',
        body: 'Widget menunjukkan yang terlambat, yang jatuh tempo hari ini, dan yang akan datang, langsung di Layar Utama atau Layar Terkunci.',
        points: ['Widget Layar Utama dan Layar Terkunci', 'Saring widget ke satu kategori', 'Kategori, pencarian, dan filter di aplikasi'],
        screen: 'widgets',
      },
    ],
  },

  useCasesHub: {
    meta: {
      title: 'Pekerjaan rumah, tagihan, hewan, dan lainnya | Recurrence',
      description: 'Ide untuk Recurrence: pekerjaan rumah, tagihan, obat hewan, perawatan rumah dan mobil, tanaman, perawatan diri, dan keluarga, dengan daftar siap pakai.',
    },
    h1: 'Apa yang ingin kamu pantau?',
    intro: 'Recurrence cocok untuk apa saja yang berulang. Ini cara pakai paling populer, masing-masing dengan daftar siap pakai untuk memulai.',
  },

  useCases: {
    chores: {
      meta: { title: 'Aplikasi untuk pekerjaan rumah berulang | Recurrence', description: 'Sampah, cucian, dan bersih-bersih: Recurrence memantau pekerjaan rumah berulang, mengingatkan saat waktunya, dan menunjukkan kapan terakhir dikerjakan.' },
      name: 'Pekerjaan rumah',
      blurb: 'Sampah, cucian, bersih-bersih',
      h1: 'Jadwal pekerjaan rumah yang ingat kapan semuanya dikerjakan',
      intro: 'Sebagian pekerjaan punya hari tetap, seperti buang sampah setiap Kamis. Yang lain cukup dikerjakan sesekali, seperti mencuci seprai. Recurrence menangani keduanya dan menyimpan riwayat, jadi tidak ada yang perlu menebak.',
      sampleTitle: 'Daftar pekerjaan rumah untuk memulai',
      sample: [
        { name: 'Buang sampah', schedule: 'Setiap Kamis' },
        { name: 'Cuci seprai', schedule: '1 minggu setelah selesai' },
        { name: 'Siram tanaman', schedule: '1 minggu setelah selesai' },
        { name: 'Ganti filter udara', schedule: '3 bulan setelah selesai' },
      ],
      points: [
        { title: 'Hari tetap atau interval fleksibel', body: 'Sampah dibuang setiap Kamis. Seprai dicuci seminggu setelah cucian terakhir, kapan pun itu.' },
        { title: 'Bagi pekerjaannya', body: 'Bagikan pekerjaan rumah dengan seisi rumah dan lihat siapa mengerjakan apa.' },
        { title: 'Tidak ada yang menumpuk setelah minggu yang sibuk', body: 'Tugas yang berulang sejak terakhir selesai cukup dimulai ulang saat kamu mengerjakannya.' },
      ],
      screen: 'home',
      related: ['family', 'home-maintenance', 'plants'],
    },
    bills: {
      meta: { title: 'Aplikasi pengingat tagihan dan langganan | Recurrence', description: 'Jangan lupa sewa, tagihan kartu kredit, atau perpanjangan. Recurrence mengingatkan tagihan sebelum jatuh tempo dan mencatat setiap pembayaran.' },
      name: 'Tagihan dan langganan',
      blurb: 'Sewa, kartu kredit, perpanjangan',
      h1: 'Pengingat tagihan sebelum jatuh tempo, catatan setelah dibayar',
      intro: 'Atur setiap tagihan pada tanggal jatuh temponya dan dapatkan pengingat beberapa hari sebelumnya. Tandai sudah dibayar dan tambahkan catatan, seperti jumlah atau nomor konfirmasi, agar mudah ditemukan nanti.',
      sampleTitle: 'Daftar tagihan untuk memulai',
      sample: [
        { name: 'Bayar sewa', schedule: 'Setiap bulan tanggal 1' },
        { name: 'Bayar kartu kredit', schedule: 'Setiap bulan tanggal 20' },
        { name: 'Tinjau langganan', schedule: '3 bulan setelah selesai' },
      ],
      points: [
        { title: 'Pengingat lebih awal', body: 'Untuk setiap tagihan, pilih seberapa awal kamu ingin diberi tahu.' },
        { title: 'Catatan untuk setiap pembayaran', body: 'Simpan jumlah atau nomor konfirmasi di setiap penyelesaian.' },
        { title: 'Perpanjangan yang mudah terlupa', body: 'Perpanjangan tahunan dan pemeriksaan per kuartal di samping tagihan bulanan.' },
      ],
      screen: 'history',
      related: ['family', 'home-maintenance', 'car-maintenance'],
    },
    pets: {
      meta: { title: 'Pengingat obat dan perawatan hewan peliharaan | Recurrence', description: 'Ingat obat cacing, obat kutu, grooming, dan dokter hewan. Recurrence mengingatkan tepat waktu dan mencatat setiap dosis dan kunjungan.' },
      name: 'Perawatan hewan peliharaan',
      blurb: 'Obat, grooming, dokter hewan',
      h1: 'Pengingat perawatan hewan dengan catatan setiap dosis',
      intro: 'Obat bulanan, grooming setiap beberapa minggu, dan pemeriksaan tahunan mudah tertukar. Recurrence mengingatkan semuanya dan mencatat masing-masing, jadi kamu bisa memberi tahu dokter hewan persis kapan dosis terakhir diberikan.',
      sampleTitle: 'Daftar hewan peliharaan untuk memulai',
      sample: [
        { name: 'Obat cacing jantung', schedule: 'Setiap bulan tanggal 1' },
        { name: 'Obat kutu dan caplak', schedule: 'Setiap bulan tanggal 15' },
        { name: 'Grooming anjing', schedule: '6 minggu setelah selesai' },
        { name: 'Pemeriksaan dokter hewan', schedule: '1 tahun setelah selesai' },
      ],
      points: [
        { title: 'Tahu kapan dosis terakhir', body: 'Riwayat menunjukkan setiap penyelesaian, jadi tidak ada dosis ganda atau terlewat.' },
        { title: 'Catatan dari dokter hewan', body: 'Catat berat badan atau obat yang diresepkan di setiap kunjungan.' },
        { title: 'Dibagikan dengan seisi rumah', body: 'Siapa pun yang memberi obat mencentangnya, dan semua orang bisa melihatnya.' },
      ],
      screen: 'history',
      related: ['family', 'chores', 'self-care'],
    },
    'home-maintenance': {
      meta: { title: 'Aplikasi perawatan rumah | Recurrence', description: 'Filter udara dan air, alarm asap, dan pekerjaan musiman: Recurrence mengingatkan perawatan rumah saat waktunya dan menyimpan catatan lengkapnya.' },
      name: 'Perawatan rumah',
      blurb: 'Filter, alarm asap, pekerjaan musiman',
      h1: 'Pengingat untuk perawatan yang hanya dilakukan beberapa kali setahun',
      intro: 'Filter, alarm asap, dan pekerjaan musiman datang begitu jarang sampai mudah terlupa. Recurrence menghitung dari terakhir selesai dan memberi tahu saat waktunya tiba lagi.',
      sampleTitle: 'Daftar perawatan untuk memulai',
      sample: [
        { name: 'Ganti filter udara', schedule: '3 bulan setelah selesai' },
        { name: 'Ganti filter air', schedule: '6 bulan setelah selesai' },
        { name: 'Uji alarm asap', schedule: '6 bulan setelah selesai' },
      ],
      points: [
        { title: 'Dihitung dari terakhir selesai', body: 'Mengganti filter lebih lambat? Pengingat berikutnya ikut bergeser.' },
        { title: 'Catatan untuk rumahmu', body: 'Catat ukuran filter atau nama tukang di setiap pekerjaan.' },
        { title: 'Tidak memenuhi kalender', body: 'Pekerjaan yang jarang tetap di luar kalender sampai waktunya.' },
      ],
      screen: 'history',
      related: ['chores', 'car-maintenance', 'bills'],
    },
    'car-maintenance': {
      meta: { title: 'Aplikasi pengingat servis mobil | Recurrence', description: 'Ganti oli, tekanan ban, dan wiper: Recurrence mengingatkan perawatan mobil saat waktunya dan mencatat kilometer serta catatannya.' },
      name: 'Perawatan mobil',
      blurb: 'Oli, ban, wiper',
      h1: 'Pengingat perawatan mobil dengan kilometer di catatan',
      intro: 'Ganti oli, cek ban, dan wiper baru masing-masing punya jadwal berbeda. Recurrence menyatukannya dan ingat apa yang kamu lakukan terakhir kali.',
      sampleTitle: 'Daftar mobil untuk memulai',
      sample: [
        { name: 'Ganti oli', schedule: '6 bulan setelah selesai' },
        { name: 'Cek tekanan ban', schedule: '1 bulan setelah selesai' },
        { name: 'Ganti wiper', schedule: '1 tahun setelah selesai' },
        { name: 'Cuci mobil', schedule: '2 minggu setelah selesai' },
      ],
      points: [
        { title: 'Kilometer di setiap servis', body: 'Tambahkan angka odometer sebagai catatan saat menyelesaikan tugas.' },
        { title: 'Semua mobil dalam satu daftar', body: 'Gunakan kategori terpisah untuk setiap mobil.' },
        { title: 'Pengingat lebih awal', body: 'Dapatkan kabar sebelum servis jatuh tempo, bukan sesudahnya.' },
      ],
      screen: 'home',
      related: ['home-maintenance', 'bills', 'family'],
    },
    plants: {
      meta: { title: 'Aplikasi pengingat menyiram tanaman | Recurrence', description: 'Siram setiap tanaman sesuai jadwalnya. Recurrence mengingatkan saat tanaman butuh air, menghitung dari penyiraman terakhir, dan menunjukkan siapa yang menyiram.' },
      name: 'Tanaman dan kebun',
      blurb: 'Menyiram, memupuk, ganti pot',
      h1: 'Pengingat menyiram yang dihitung dari penyiraman terakhir',
      intro: 'Tanaman tidak mengikuti kalender. Recurrence mengingatkan menyiram setelah jangka waktu tertentu sejak penyiraman terakhir, jadi kalau kamu menyiram terlambat, yang berikutnya ikut bergeser.',
      sampleTitle: 'Daftar tanaman untuk memulai',
      sample: [
        { name: 'Siram tanaman', schedule: '1 minggu setelah selesai' },
      ],
      points: [
        { title: 'Dari penyiraman terakhir', body: 'Pengingat berikutnya untuk setiap tanaman dihitung dari saat kamu benar-benar menyiramnya.' },
        { title: 'Lihat siapa yang menyiram', body: 'Saat tugas tanaman dibagikan, riwayat menunjukkan siapa yang menyiram dan kapan.' },
        { title: 'Catatan per tanaman', body: 'Catat pemupukan atau ganti pot di samping penyiraman.' },
      ],
      screen: 'history',
      related: ['chores', 'family', 'home-maintenance'],
    },
    'self-care': {
      meta: { title: 'Pengingat potong rambut, dokter gigi, dan lainnya | Recurrence', description: 'Ingat potong rambut, dokter gigi, sikat gigi baru, dan vitamin. Recurrence mengingatkan tepat waktu dan tahu kapan terakhir kamu pergi.' },
      name: 'Perawatan diri',
      blurb: 'Potong rambut, dokter gigi, vitamin',
      h1: 'Pengingat perawatan diri untuk janji yang mudah ditunda',
      intro: 'Potong rambut setiap enam minggu, dokter gigi dua kali setahun, dan sikat gigi baru setiap tiga bulan. Recurrence mengingat tanggalnya untukmu.',
      sampleTitle: 'Daftar perawatan diri untuk memulai',
      sample: [
        { name: 'Potong rambut', schedule: '6 minggu setelah selesai' },
        { name: 'Ganti sikat gigi', schedule: '3 bulan setelah selesai' },
        { name: 'Periksa ke dokter gigi', schedule: '6 bulan setelah selesai' },
        { name: 'Minum vitamin', schedule: 'Setiap hari' },
      ],
      points: [
        { title: 'Tahu kapan terakhir pergi', body: 'Riwayat menjawab “kapan terakhir saya periksa?” dalam sedetik.' },
        { title: 'Harian atau dua kali setahun', body: 'Kebiasaan harian dan janji yang jarang dalam satu daftar.' },
        { title: 'Pribadi secara bawaan', body: 'Tugasmu tetap di akun iCloud-mu sampai kamu membagikannya.' },
      ],
      screen: 'home',
      related: ['pets', 'chores', 'bills'],
    },
    family: {
      meta: { title: 'Tugas dan pekerjaan rumah bersama keluarga | Recurrence', description: 'Bagikan tugas berulang dengan keluarga lewat iCloud. Siapa pun bisa mencentangnya, dan riwayat setiap tugas menunjukkan siapa yang mengerjakan dan kapan.' },
      name: 'Tugas keluarga bersama',
      blurb: 'Siapa mengerjakan dan kapan',
      h1: 'Tugas berulang bersama untuk seisi rumah',
      intro: 'Bagikan tugas lewat iCloud dan siapa pun yang kamu undang bisa menyelesaikannya. Riwayat menunjukkan siapa mengurus apa, jadi tak ada lagi “anjingnya sudah dikasih makan?”.',
      sampleTitle: 'Daftar bersama untuk rumah',
      sample: [
        { name: 'Buang sampah', schedule: 'Setiap Kamis' },
        { name: 'Siram tanaman', schedule: '1 minggu setelah selesai' },
        { name: 'Obat cacing jantung', schedule: 'Setiap bulan tanggal 1' },
      ],
      points: [
        { title: 'Dibagikan lewat iCloud', body: 'Undang anggota keluarga ke tugas mana pun dengan berbagi iCloud. Mereka hanya perlu Recurrence dan akun iCloud.' },
        { title: 'Lihat siapa yang mengerjakan', body: 'Setiap penyelesaian tugas bersama menunjukkan siapa yang mencentangnya.' },
        { title: 'Pengingat untuk semua', body: 'Masing-masing mengatur pengingat yang cocok untuknya.' },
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
      title: 'Dukungan dan bantuan | Recurrence',
      description: 'Bantuan untuk Recurrence: sinkronisasi, berbagi, pengingat, widget, dan Premium. Jawaban atas pertanyaan umum dan cara menghubungi kami.',
    },
    h1: 'Ada yang bisa kami bantu?',
    intro: 'Jawaban atas pertanyaan paling umum tentang Recurrence. Aplikasinya berbahasa Inggris, jadi nama tombol ditulis dalam bahasa Inggris.',
    contact: { q: 'Punya pertanyaan lain?', a: 'Kirim email ke support@shayesapps.com.' },
    faqTitle: 'Pertanyaan umum',
    faq: [
      { q: 'Tugas tidak tersinkron antarperangkat.', a: 'Recurrence melakukan sinkronisasi lewat iCloud. Di setiap perangkat, pastikan kamu masuk ke iCloud dengan Akun Apple yang sama, terhubung ke internet, dan penyimpanan iCloud tidak penuh. Periksa juga di app Pengaturan, di namamu > iCloud, bahwa Recurrence diizinkan memakai iCloud. Di Recurrence, Settings > iCloud menunjukkan status sinkronisasi. Kalau masih tidak tersinkron, ketuk Share Sync Report di sana dan kirimkan laporannya kepada kami.' },
      { q: 'Bagaimana cara berbagi tugas dengan orang lain?', a: 'Tekan lama tugas di daftar dan pilih Share, atau ketuk tombol bagikan di bagian atas tugas. Pilih siapa yang diundang dan apakah mereka bisa mengubah atau hanya melihat. Orang yang diundang membutuhkan Recurrence dan akun iCloud. Hentikan berbagi dari menu yang sama, yang kini bernama Sharing. Menghapus tugas bersama akan menghapusnya untuk semua orang.' },
      { q: 'Saya tidak menerima pengingat.', a: 'Pertama, di app Pengaturan bagian Notifikasi, pastikan Recurrence boleh mengirim notifikasi dan tidak ada mode Fokus yang membisukannya. Di Recurrence, Settings > Notifications menunjukkan apakah izinnya aktif. Setiap tugas punya pengingatnya sendiri saat diedit, di bagian Notifications: sebelum, pada hari, atau sesudah jatuh tempo. Settings > Defaults > Notifications menentukan pengingat bawaan untuk tugas baru. iOS membatasi berapa banyak pengingat yang bisa dijadwalkan aplikasi sebelumnya, jadi buka Recurrence sesekali agar pengingat terus datang.' },
      { q: 'Bagaimana cara memulihkan pembelian Premium?', a: 'Di Recurrence, buka Settings, ketuk Explore pada banner Recurrence Premium, lalu ketuk Restore di bagian bawah layar. Pastikan kamu masuk dengan Akun Apple yang dipakai untuk membeli Premium.' },
      { q: 'Bisakah saya mencoba Premium dulu?', a: 'Bisa. Recurrence Premium menawarkan uji coba gratis, yang akan kamu lihat di App Store sebelum berlangganan.' },
      { q: 'Apakah Premium berfungsi di semua perangkat saya?', a: 'Ya. Sekali beli membuka Premium di iPhone, iPad, dan Mac, dan kamu bisa membaginya dengan keluarga lewat Keluarga Berbagi.' },
      { q: 'Bagaimana cara membatalkan langganan?', a: 'Kelola langganan di pengaturan Akun Apple-mu. Kamu bisa membatalkannya kapan saja, paling lambat 24 jam sebelum perpanjangan berikutnya.' },
    ],
  },

  tools,
  screenAlt: {
    home: 'Daftar Recurrence di iPhone dengan tugas terlambat, hari ini, dan mendatang',
    history: 'Riwayat penyelesaian sebuah tugas dengan tanggal dan catatan',
    widgets: 'Widget Recurrence di Layar Utama iPhone',
    add: 'Mengedit tugas yang berulang 4 minggu setelah terakhir selesai',
  },

  labels: {
    sampleList: 'Contoh daftar',
    whatYouGet: 'Kenapa ini berhasil',
    relatedUseCases: 'Ide lainnya',
    allUseCases: 'Semua ide',
    comparedOn: 'Dibandingkan berdasarkan',
    feature: 'Fitur',
    whenOtherTitle: 'Kapan aplikasi lain mungkin lebih cocok',
    verdictTitle: 'Ringkasnya',
    lastChecked: 'Terakhir diperiksa',
    lastUpdated: 'Terakhir diperbarui',
    faqTitle: 'Pertanyaan',
    readMore: 'Baca selengkapnya',
    fiveStars: '5 dari 5 bintang',
  },
};

export default id;
