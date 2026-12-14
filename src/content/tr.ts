// Turkish copy, written from en-US. Formal "siz", matching the app. Task names,
// schedules and settings use the app's own Turkish strings (Localizable.xcstrings).
// In running text the app is "Görevler uygulaması", so the name isn't read as "tasks".

import type { SiteContent } from './types';
import enUS from './en-US';
import tools from './tools/tr';

const tr: SiteContent = {
  home: {
    meta: {
      title: 'Görevler: iPhone, iPad ve Mac için tekrarlayan görev takibi',
      description: 'Ev işleri, faturalar, evcil hayvan ilaçları ve ev bakımı. Görevler uygulaması tekrarlayan görevleri hatırlatır ve her yapışınızı kaydeder. Ücretsiz başlayın.',
    },
    heroAccentBefore: 'Her ',
    heroAccent: 'tekrarlayan görevi',
    heroAccentAfter: ' kontrol altında tutun',
    intro: 'Ev işleri, faturalar, evcil hayvan ilaçları ve ev bakımı. Görevler uygulaması bir şeyin zamanı geldiğinde size hatırlatır ve her yaptığınızı kaydeder.',
    useCasesTitle: 'Tekrarlayan her şey için tek uygulama',
    useCasesIntro: 'Çöp gününden yıllık veteriner ziyaretine kadar her görevin kendi takvimi ve geçmişi var.',
    historyKicker: 'Geçmiş',
    historyTitle: 'En son ne zaman yaptığınızı tam olarak bilin',
    historyBody: 'Her tamamlama, tarihi ve isteğe bağlı bir notla kaydedilir. Böylece filtrenin ne zaman değiştiğini, veterinerin ne yazdığını ya da son tamirin ne kadar tuttuğunu görürsünüz. Bir haftayı mı atladınız? O da kaydedilir.',
    bullets: [
      'Takvime göre ya da en son yaptığınızdan belirli bir süre sonra tekrar',
      'Zamanı gelmeden önce, gününde ve geciktiğinde anımsatıcılar',
      'Ana ekran ve kilitli ekran widget’ları',
      'Görevleri iCloud ile ailenizle paylaşın, kimin neyi yaptığını görün',
      'iPhone, iPad ve Mac arasında eşzamanlama',
    ],
    reviewsTitle: 'Hayatı düzende tuttuğu için seviliyor',
    reviews: [],
    freeTitle: 'Ücretsiz başlayın',
    freeBody: '5 göreve kadar ücretsiz takip edin. Recurrence Premium sınırsız görev ve paylaşılan görevlerin kilidini açar; aylık ya da yıllık abonelikle veya tek seferlik ömür boyu satın alımla.',
    faqTitle: 'Sorular',
    faq: [
      { q: 'Görevler uygulamasının yapılacaklar listesinden farkı ne?', a: 'Yapılacaklar listesi bir görevi işaretlediğiniz anda unutur. Görevler uygulaması bir sonraki zamanı planlar ve her tamamlamayı notlarıyla kaydeder, böylece bir şeyi en son ne zaman yaptığınızı her zaman bilirsiniz.' },
      { q: 'Görevleri ailemle paylaşabilir miyim?', a: 'Evet. Herhangi bir görevi iCloud ile paylaşın, davet ettiğiniz kişiler de onu tamamlayabilir. Her görevin geçmişi, kimin ne zaman tamamladığını gösterir.' },
      { q: 'Bir görevi kaçırırsam ne olur?', a: 'Gecikmiş görevlere geçer ve size hatırlatmaya devam eder. Yaptığınızda baştan başlaması gereken görevler için son tamamlamadan itibaren tekrarlayan bir takvim seçin; kaçırılan haftalar birikmez.' },
    ],
  },

  features: {
    meta: {
      title: 'Özellikler: takvimler, anımsatıcılar ve geçmiş | Görevler',
      description: 'Esnek tekrar takvimleri, son tarihten önce ve sonra anımsatıcılar, notlu tamamlama geçmişi, widget’lar, iCloud paylaşımı ve iPhone, iPad ve Mac arasında eşzamanlama.',
    },
    h1: 'Tekrarlayan işlere yetişmek için ihtiyacınız olan her şey',
    intro: 'Görevler uygulaması tek bir fikir üzerine kurulu: Tekrarlayan bir görev hiçbir zaman gerçekten bitmez. Geri gelir ve en son ne zaman yaptığınızı bilmek işinize yarar.',
    sections: [
      {
        title: 'İstediğiniz takvimle tekrarlayın',
        body: 'Bir görevi her perşembe ya da ayın 1’i gibi takvim günlerinde veya son saç kesiminizden 6 hafta sonra gibi, en son yaptığınızdan belirli bir süre sonra tekrarlatın.',
        points: ['Günlük, haftalık, aylık ve yıllık takvimler', 'Son tamamlamadan belirli bir süre sonra tekrar', 'Bir görevi kilitleyin, zamanı gelmeden tamamlanamasın'],
        screen: 'add',
      },
      {
        title: 'Her rutin için eksiksiz bir geçmiş',
        body: 'Her tamamlama tarihi ve isteğe bağlı bir notla kaydedilir. Atlananlar da kaydedilir, böylece kayıt dürüst kalır.',
        points: ['Her tamamlamaya not', 'Tamamlandı ya da atlandı, hepsi kayıtlı', 'Bir görevin gerçekte ne sıklıkla yapıldığını görün'],
        screen: 'history',
      },
      {
        title: 'Göreve uyan anımsatıcılar',
        body: 'Bir şeyin zamanı gelmeden günler önce, gününde ya da geciktiğinde bildirim alın. Varsayılanları bir kez ayarlayın ya da her görevi ayrı ayarlayın.',
        points: ['Son tarihten önce, gününde ve sonra', 'Göreve özel bildirim ayarları', 'Siri Kestirmeleri ile görevleri tamamlayın'],
        screen: 'home',
      },
      {
        title: 'Listeniz bir bakışta',
        body: 'Widget’lar gecikenleri, bugün yapılacakları ve yaklaşanları doğrudan ana ekranınızda ya da kilitli ekranınızda gösterir.',
        points: ['Ana ekran ve kilitli ekran widget’ları', 'Bir widget’ı tek kategoriye göre süzün', 'Uygulamada kategoriler, arama ve süzgeçler'],
        screen: 'widgets',
      },
    ],
  },

  useCasesHub: {
    meta: {
      title: 'Ev işleri, faturalar, evcil hayvanlar ve daha fazlası | Görevler',
      description: 'Görevler uygulamasıyla neleri takip edebilirsiniz: ev işleri, faturalar, evcil hayvan ilaçları, ev ve araç bakımı, bitkiler, öz bakım ve aile, hazır listelerle.',
    },
    h1: 'Neyi takip etmek istersiniz?',
    intro: 'Görevler uygulaması tekrarlayan her şeyde işe yarar. İşte en çok kullanılan yollar, her biri başlamak için hazır bir listeyle.',
  },

  useCases: {
    chores: {
      meta: { title: 'Tekrarlayan ev işleri için uygulama | Görevler', description: 'Çöp, çamaşır ve temizlik: Görevler uygulaması tekrarlayan ev işlerini takip eder, zamanı gelince hatırlatır ve en son ne zaman yapıldığını gösterir.' },
      name: 'Ev işleri',
      blurb: 'Çöp, çamaşır, temizlik',
      h1: 'En son ne zaman yaptığınızı hatırlayan bir ev işleri uygulaması',
      intro: 'Bazı ev işlerinin sabit bir günü vardır, perşembe akşamı çöp gibi. Bazılarının ise arada bir yapılması gerekir, çarşafları yıkamak gibi. Görevler uygulaması ikisini de halleder ve bir geçmiş tutar, kimse tahmin etmek zorunda kalmaz.',
      sampleTitle: 'Başlangıç için ev işleri listesi',
      sample: [
        { name: 'Çöpü çıkar', schedule: 'Her perşembe' },
        { name: 'Çarşafları yıka', schedule: 'Yapıldıktan 1 hafta sonra' },
        { name: 'Çiçekleri sula', schedule: 'Yapıldıktan 1 hafta sonra' },
        { name: 'Hava filtresini değiştir', schedule: 'Yapıldıktan 3 ay sonra' },
      ],
      points: [
        { title: 'Sabit günler ya da esnek aralıklar', body: 'Çöp her perşembe çıkar. Çarşaflar, ne zaman olursa olsun, son yıkamadan bir hafta sonra yıkanır.' },
        { title: 'İş bölümü yapın', body: 'Ev işlerini evdekilerle paylaşın ve hangisini kimin yaptığını görün.' },
        { title: 'Yoğun bir haftadan sonra yığılma yok', body: 'Son tamamlamadan itibaren tekrarlayan görevler, yaptığınızda baştan başlar.' },
      ],
      screen: 'home',
      related: ['family', 'home-maintenance', 'plants'],
    },
    bills: {
      meta: { title: 'Fatura ve abonelik hatırlatma uygulaması | Görevler', description: 'Kirayı, kredi kartı ödemesini ya da bir yenilemeyi kaçırmayın. Görevler uygulaması faturalar gelmeden hatırlatır ve her ödemeyi kaydeder.' },
      name: 'Faturalar ve abonelikler',
      blurb: 'Kira, kredi kartı, yenilemeler',
      h1: 'Son ödeme tarihinden önce hatırlatma, sonra da kayıt',
      intro: 'Her faturayı son ödeme gününe ayarlayın ve günler önce hatırlatma alın. Ödendi olarak işaretleyin ve tutar ya da onay numarası gibi bir not ekleyin, sonra kolayca bulun.',
      sampleTitle: 'Başlangıç için fatura listesi',
      sample: [
        { name: 'Kirayı öde', schedule: 'Her ayın 1’inde' },
        { name: 'Kredi kartını öde', schedule: 'Her ayın 20’sinde' },
        { name: 'Abonelikleri incele', schedule: 'Yapıldıktan 3 ay sonra' },
      ],
      points: [
        { title: 'Günler önceden hatırlatma', body: 'Her fatura için ne kadar önce haber almak istediğinizi seçin.' },
        { title: 'Her ödemeye not', body: 'Tutarı ya da onay numarasını her tamamlamayla saklayın.' },
        { title: 'Yoksa unutacağınız yenilemeler', body: 'Yıllık yenilemeler ve üç aylık kontroller aylık faturalarla yan yana durur.' },
      ],
      screen: 'history',
      related: ['family', 'home-maintenance', 'car-maintenance'],
    },
    pets: {
      meta: { title: 'Evcil hayvan ilaç ve bakım hatırlatıcısı | Görevler', description: 'İç ve dış parazit ilaçlarını, tımarı ve veteriner kontrollerini hatırlayın. Görevler uygulaması zamanında hatırlatır, her dozu ve kontrolü notlarıyla kaydeder.' },
      name: 'Evcil hayvan bakımı',
      blurb: 'İlaçlar, tımar, veteriner',
      h1: 'Evcil hayvan bakımı hatırlatıcıları, her dozun kaydıyla',
      intro: 'Aylık ilaçlar, birkaç haftada bir tımar ve yıllık kontrol kolayca karışır. Görevler uygulaması hepsini hatırlatır ve kaydeder, böylece veterinere son dozun tam tarihini söyleyebilirsiniz.',
      sampleTitle: 'Başlangıç için evcil hayvan listesi',
      sample: [
        { name: 'Kalp kurdu ilacı', schedule: 'Her ayın 1’inde' },
        { name: 'Pire ve kene ilacı', schedule: 'Her ayın 15’inde' },
        { name: 'Köpeğin tımarı', schedule: 'Yapıldıktan 6 hafta sonra' },
        { name: 'Veteriner kontrolü', schedule: 'Yapıldıktan 1 yıl sonra' },
      ],
      points: [
        { title: 'Son dozun ne zaman olduğunu bilin', body: 'Geçmiş her tamamlamayı gösterir, iki kez vermek ya da atlamak olmaz.' },
        { title: 'Veterinerden notlar', body: 'Her kontrolde kiloyu ya da yazılan ilacı kaydedin.' },
        { title: 'Evdekilerle paylaşılır', body: 'İlacı kim verirse işaretler, herkes görür.' },
      ],
      screen: 'history',
      related: ['family', 'chores', 'self-care'],
    },
    'home-maintenance': {
      meta: { title: 'Ev bakımı hatırlatma uygulaması | Görevler', description: 'Hava ve su filtreleri, duman dedektörü testleri ve mevsimlik işler: Görevler uygulaması ev bakımının zamanı geldiğinde hatırlatır ve eksiksiz bir kayıt tutar.' },
      name: 'Ev bakımı',
      blurb: 'Filtreler, duman dedektörleri, mevsimlik işler',
      h1: 'Yılda yalnızca birkaç kez yaptığınız ev işleri için hatırlatıcılar',
      intro: 'Filtreler, duman dedektörleri ve mevsimlik işler o kadar seyrek gelir ki unutmak kolaydır. Görevler uygulaması her birini en son yaptığınız günden sayar ve zamanı yeniden geldiğinde söyler.',
      sampleTitle: 'Başlangıç için ev bakımı listesi',
      sample: [
        { name: 'Hava filtresini değiştir', schedule: 'Yapıldıktan 3 ay sonra' },
        { name: 'Su filtresini değiştir', schedule: 'Yapıldıktan 6 ay sonra' },
        { name: 'Duman dedektörlerini test et', schedule: 'Yapıldıktan 6 ay sonra' },
      ],
      points: [
        { title: 'Son seferden sayar', body: 'Filtreyi geç mi değiştirdiniz? Sonraki hatırlatma da ona göre kayar.' },
        { title: 'Eviniz için bir kayıt', body: 'Her işle birlikte filtre ölçüsünü ya da ustanın adını not edin.' },
        { title: 'Takviminizde yer kaplamaz', body: 'Seyrek işler, zamanı gelene kadar takviminizin dışında kalır.' },
      ],
      screen: 'history',
      related: ['chores', 'car-maintenance', 'bills'],
    },
    'car-maintenance': {
      meta: { title: 'Araç bakımı hatırlatma uygulaması | Görevler', description: 'Yağ değişimi, lastik basıncı ve silecekler: Görevler uygulaması araç bakımının zamanı geldiğinde hatırlatır, kilometreyi ve notları kaydeder.' },
      name: 'Araç bakımı',
      blurb: 'Yağ, lastikler, silecekler',
      h1: 'Araç bakımı hatırlatıcıları, kilometre notlarıyla',
      intro: 'Yağ değişimi, lastik kontrolü ve yeni silecekler farklı zamanlarda gelir. Görevler uygulaması hepsini tek yerde tutar ve geçen sefer ne yaptığınızı hatırlar.',
      sampleTitle: 'Başlangıç için araç listesi',
      sample: [
        { name: 'Yağ değişimi', schedule: 'Yapıldıktan 6 ay sonra' },
        { name: 'Lastik basıncını kontrol et', schedule: 'Yapıldıktan 1 ay sonra' },
        { name: 'Silecekleri değiştir', schedule: 'Yapıldıktan 1 yıl sonra' },
        { name: 'Arabayı yıka', schedule: 'Yapıldıktan 2 hafta sonra' },
      ],
      points: [
        { title: 'Her bakımda kilometre', body: 'Bir görevi tamamlarken kilometre bilgisini not olarak ekleyin.' },
        { title: 'Tüm araçlar tek listede', body: 'Her araç için bir kategori kullanarak onları ayırın.' },
        { title: 'Önceden hatırlatma', body: 'Bakım zamanı geçtikten sonra değil, gelmeden haber alın.' },
      ],
      screen: 'home',
      related: ['home-maintenance', 'bills', 'family'],
    },
    plants: {
      meta: { title: 'Bitki sulama hatırlatma uygulaması | Görevler', description: 'Her bitkiyi kendi takvimiyle sulayın. Görevler uygulaması bitkinin suya ihtiyacı olduğunda hatırlatır, son sulamadan sayar ve kimin suladığını gösterir.' },
      name: 'Bitkiler ve bahçe',
      blurb: 'Sulama, gübreleme, saksı değiştirme',
      h1: 'Son sulamadan sayan sulama hatırlatıcıları',
      intro: 'Bitkiler takvime uymaz. Görevler uygulaması son sulamadan belirli bir süre sonra hatırlatır; geç sularsanız bir sonraki de ileri kayar.',
      sampleTitle: 'Başlangıç için bitki listesi',
      sample: [
        { name: 'Çiçekleri sula', schedule: 'Yapıldıktan 1 hafta sonra' },
      ],
      points: [
        { title: 'Son sulamadan itibaren', body: 'Her bitkinin bir sonraki hatırlatması, onu gerçekten suladığınız günden başlar.' },
        { title: 'Kimin suladığını görün', body: 'Bir bitki görevi paylaşıldığında geçmiş kimin ne zaman suladığını gösterir.' },
        { title: 'Her bitkiye not', body: 'Gübrelemeyi ya da saksı değişimini sulama kaydının yanına yazın.' },
      ],
      screen: 'history',
      related: ['chores', 'family', 'home-maintenance'],
    },
    'self-care': {
      meta: { title: 'Kuaför, diş hekimi ve daha fazlası için hatırlatıcılar | Görevler', description: 'Saç kesimini, diş hekimi kontrolünü, yeni diş fırçasını ve vitaminleri hatırlayın. Görevler uygulaması zamanında hatırlatır ve en son ne zaman gittiğinizi bilir.' },
      name: 'Öz bakım',
      blurb: 'Saç, diş hekimi, vitaminler',
      h1: 'Ertelemesi kolay randevular için öz bakım hatırlatıcıları',
      intro: 'Altı haftada bir saç kesimi, yılda iki kez diş hekimi ve üç ayda bir yeni diş fırçası. Görevler uygulaması tarihleri sizin yerinize aklında tutar.',
      sampleTitle: 'Başlangıç için öz bakım listesi',
      sample: [
        { name: 'Saç kestir', schedule: 'Yapıldıktan 6 hafta sonra' },
        { name: 'Diş fırçasını değiştir', schedule: 'Yapıldıktan 3 ay sonra' },
        { name: 'Diş hekimi kontrolü', schedule: 'Yapıldıktan 6 ay sonra' },
        { name: 'Vitamin al', schedule: 'Her gün' },
      ],
      points: [
        { title: 'En son ne zaman gittiğinizi bilin', body: 'Geçmiş, “son kontrolüm ne zamandı?” sorusunu bir saniyede yanıtlar.' },
        { title: 'Her gün ya da yılda iki kez', body: 'Günlük alışkanlıklar ve seyrek randevular tek listede.' },
        { title: 'Varsayılan olarak gizli', body: 'Görevleriniz siz paylaşmadıkça iCloud hesabınızda kalır.' },
      ],
      screen: 'home',
      related: ['pets', 'chores', 'bills'],
    },
    family: {
      meta: { title: 'Aile için paylaşılan görev ve ev işi uygulaması | Görevler', description: 'Tekrarlayan görevleri iCloud ile ailenizle paylaşın. Herkes işaretleyebilir ve her görevin geçmişi kimin ne zaman yaptığını gösterir.' },
      name: 'Aileyle paylaşılan görevler',
      blurb: 'Kim yaptı, ne zaman yaptı',
      h1: 'Tüm hane için paylaşılan tekrarlayan görevler',
      intro: 'Görevleri iCloud ile paylaşın; davet ettiğiniz herkes tamamlayabilir. Geçmiş, hangisini kimin yaptığını gösterir; “köpeği besledin mi?” sorusuna gerek kalmaz.',
      sampleTitle: 'Paylaşılan bir ev listesi',
      sample: [
        { name: 'Çöpü çıkar', schedule: 'Her perşembe' },
        { name: 'Çiçekleri sula', schedule: 'Yapıldıktan 1 hafta sonra' },
        { name: 'Kalp kurdu ilacı', schedule: 'Her ayın 1’inde' },
      ],
      points: [
        { title: 'iCloud ile paylaşılır', body: 'Aile üyelerinizi iCloud paylaşımıyla istediğiniz göreve davet edin. Tek ihtiyaçları Görevler uygulaması ve bir iCloud hesabı.' },
        { title: 'Kimin yaptığını görün', body: 'Paylaşılan bir görevdeki her tamamlama, kimin işaretlediğini gösterir.' },
        { title: 'Herkese hatırlatma', body: 'Herkes kendine uyan anımsatıcıları ayarlar.' },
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
      title: 'Destek ve yardım | Görevler',
      description: 'Görevler uygulaması için yardım: eşzamanlama, paylaşım, anımsatıcılar, widget’lar ve Premium. Sık sorulan soruların yanıtları ve bize nasıl ulaşacağınız.',
    },
    h1: 'Size nasıl yardımcı olabiliriz?',
    intro: 'Görevler uygulamasıyla ilgili en sık sorulan soruların yanıtları.',
    contact: { q: 'Başka bir sorunuz mu var?', a: 'Bize support@shayesapps.com adresinden yazın.' },
    faqTitle: 'Sık sorulan sorular',
    faq: [
      { q: 'Görevlerim aygıtlar arasında eşzamanlanmıyor.', a: 'Görevler uygulaması iCloud ile eşzamanlanır. Her aygıtta aynı Apple Hesabı ile iCloud’a giriş yaptığınızdan, çevrimiçi olduğunuzdan ve iCloud depolama alanınızın dolu olmadığından emin olun. Ayarlar uygulamasında adınız > iCloud bölümünden Görevler’in iCloud’u kullanmasına izin verildiğini de kontrol edin. Görevler uygulamasında Ayarlar > iCloud eşzamanlama durumunu gösterir. Hâlâ eşzamanlanmıyorsa orada “Eşzamanlama Raporunu Paylaş”a dokunun ve raporu bize gönderin.' },
      { q: 'Görevleri biriyle nasıl paylaşırım?', a: 'Listenizde bir göreve basılı tutup Paylaş’ı seçin ya da görevin üstündeki paylaş düğmesine dokunun. Kimi davet edeceğinizi ve kişinin değişiklik yapabileceğini mi yoksa yalnızca görüntüleyebileceğini mi seçin. Davet ettiğiniz kişilerin Görevler uygulamasına ve bir iCloud hesabına ihtiyacı vardır. Paylaşımı durdurmak için artık Paylaşım adını taşıyan aynı menüyü açın. Paylaşılan bir görevi silerseniz herkes için silinir.' },
      { q: 'Anımsatıcı almıyorum.', a: 'Önce Ayarlar uygulamasında Bildirimler bölümünde Görevler için bildirimlere izin verildiğini ve bir Odak modunun onları susturmadığını kontrol edin. Görevler uygulamasında Ayarlar > Bildirimler iznin açık olup olmadığını gösterir. Her görevin, düzenlerken Bildirimler bölümünde kendi anımsatıcıları vardır: zamanı gelmeden önce, gününde ya da geciktiğinde. Ayarlar > Varsayılanlar > Bildirimler, yeni görevlerin hangi anımsatıcılarla başlayacağını belirler. iOS bir uygulamanın önceden planlayabileceği anımsatıcı sayısını sınırlar; anımsatıcılar gelmeye devam etsin diye Görevler’i arada bir açın.' },
      { q: 'Premium satın alımımı nasıl geri yüklerim?', a: 'Görevler uygulamasında Ayarlar’a gidin, Recurrence Premium afişinde Keşfet’e, ardından ekranın altındaki Geri yükle’ye dokunun. Premium’u satın aldığınız Apple Hesabı ile giriş yaptığınızdan emin olun.' },
      { q: 'Premium’u önce deneyebilir miyim?', a: 'Evet. Recurrence Premium, abone olmadan önce App Store’da gösterilen ücretsiz bir deneme süresi içerir.' },
      { q: 'Premium tüm aygıtlarımda çalışır mı?', a: 'Evet. Tek bir satın alma, Premium’un iPhone, iPad ve Mac’te kilidini açar ve Aile Paylaşımı ile ailenizle paylaşılabilir.' },
      { q: 'Aboneliğimi nasıl iptal ederim?', a: 'Abonelikler Apple Hesabı ayarlarınızdan yönetilir ve bir sonraki yenilemeden en az 24 saat önce olmak üzere istediğiniz zaman iptal edilebilir.' },
    ],
  },

  tools,
  screenAlt: {
    home: 'iPhone’da Görevler uygulamasının listesi: gecikmiş, bugünkü ve yaklaşan görevler',
    history: 'Bir görevin tarihler ve notlarla tamamlama geçmişi',
    widgets: 'iPhone ana ekranında Görevler widget’ları',
    add: 'Son tamamlamadan 4 hafta sonra tekrarlayan bir görevi düzenleme',
  },

  labels: {
    sampleList: 'Örnek liste',
    whatYouGet: 'Neden işe yarar',
    relatedUseCases: 'Daha fazla fikir',
    allUseCases: 'Tüm fikirler',
    comparedOn: 'Karşılaştırma ölçütü',
    feature: 'Özellik',
    whenOtherTitle: 'Diğer uygulama ne zaman daha uygun olabilir',
    verdictTitle: 'Kısacası',
    lastChecked: 'Son kontrol',
    lastUpdated: 'Son güncelleme',
    faqTitle: 'Sorular',
    readMore: 'Daha fazla bilgi',
    fiveStars: '5 üzerinden 5 yıldız',
  },
};

export default tr;
