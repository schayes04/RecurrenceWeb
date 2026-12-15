// Interface strings shared by every page (navigation, buttons, footer).
// Page copy lives in src/content/. Product terms follow the app's
// Localizable.xcstrings so the site and the app use the same words.

import type { Locale } from './locales';

export interface UiStrings {
  /** The app's name in this language, as shown under its icon (CFBundleDisplayName). */
  appName: string;
  skipToContent: string;
  nav: { features: string; useCases: string; compare: string; press: string; support: string };
  download: string;
  downloadShort: string;
  platforms: string;
  ratingLabel: string;
  language: string;
  footer: { policies: string; support: string; social: string; madeBy: string; track: string; tools: string };
  notFound: { title: string; body: string; home: string };
  breadcrumbHome: string;
  /** Shown on /open/ while the app launches. */
  opening: string;
  /** /share/, for a link that shares tasks when the app didn't open it (not installed, or opened in a browser). */
  shared: { title: string; body: string; open: string };
}

const en: UiStrings = {
  appName: 'Recurrence',
  skipToContent: 'Skip to content',
  nav: { features: 'Features', useCases: 'Ideas', compare: 'Compare', press: 'Press Kit', support: 'Support' },
  download: 'Download on the App Store',
  downloadShort: 'Download',
  platforms: 'For iPhone, iPad and Mac',
  ratingLabel: 'App Store rating',
  language: 'Language',
  footer: { policies: 'Privacy & terms', support: 'Support', social: 'Help & social', madeBy: 'Made by Shayes Apps', track: 'What you can track', tools: 'Free tools' },
  notFound: { title: 'Page not found', body: 'The page you were looking for has moved or never existed.', home: 'Go to the home page' },
  breadcrumbHome: 'Home',
  opening: 'Opening Recurrence…',
  shared: { title: 'Someone shared tasks with you', body: 'Download Recurrence, then tap the link you were sent again to add them.', open: 'Open in Recurrence' },
};

const de: UiStrings = {
  appName: 'Aufgaben',
  skipToContent: 'Zum Inhalt springen',
  nav: { features: 'Funktionen', useCases: 'Ideen', compare: 'Vergleich', press: 'Pressekit', support: 'Support' },
  download: 'Laden im App Store',
  downloadShort: 'Laden',
  platforms: 'Für iPhone, iPad und Mac',
  ratingLabel: 'Bewertung im App Store',
  language: 'Sprache',
  footer: { policies: 'Datenschutz & Nutzungsbedingungen', support: 'Support', social: 'Hilfe & Social Media', madeBy: 'Von Shayes Apps', track: 'Was du im Blick behältst', tools: 'Kostenlose Tools' },
  notFound: { title: 'Seite nicht gefunden', body: 'Die gesuchte Seite wurde verschoben oder existiert nicht.', home: 'Zur Startseite' },
  breadcrumbHome: 'Start',
  opening: '„Aufgaben“ wird geöffnet …',
  shared: { title: 'Jemand hat Aufgaben mit dir geteilt', body: 'Lade „Aufgaben“ und tippe dann noch einmal auf den Link, den du bekommen hast, um sie hinzuzufügen.', open: 'In „Aufgaben“ öffnen' },
};

const esMX: UiStrings = {
  appName: 'Tareas',
  skipToContent: 'Ir al contenido',
  nav: { features: 'Funciones', useCases: 'Ideas', compare: 'Comparar', press: 'Kit de prensa', support: 'Soporte' },
  download: 'Descargar en el App Store',
  downloadShort: 'Descargar',
  platforms: 'Para iPhone, iPad y Mac',
  ratingLabel: 'Calificación en el App Store',
  language: 'Idioma',
  footer: { policies: 'Privacidad y términos', support: 'Soporte', social: 'Ayuda y redes', madeBy: 'Hecho por Shayes Apps', track: 'Qué puedes registrar', tools: 'Herramientas gratis' },
  notFound: { title: 'Página no encontrada', body: 'La página que buscas se movió o no existe.', home: 'Ir a la página de inicio' },
  breadcrumbHome: 'Inicio',
  opening: 'Abriendo la app Tareas…',
  shared: { title: 'Alguien compartió tareas contigo', body: 'Descarga la app Tareas y luego vuelve a tocar el enlace que recibiste para agregarlas.', open: 'Abrir en Tareas' },
};

const esES: UiStrings = esMX;

const fr: UiStrings = {
  appName: 'Tâches',
  skipToContent: 'Aller au contenu',
  nav: { features: 'Fonctionnalités', useCases: 'Idées', compare: 'Comparer', press: 'Kit presse', support: 'Assistance' },
  download: 'Télécharger dans l’App Store',
  downloadShort: 'Télécharger',
  platforms: 'Pour iPhone, iPad et Mac',
  ratingLabel: 'Note sur l’App Store',
  language: 'Langue',
  footer: { policies: 'Confidentialité et conditions', support: 'Assistance', social: 'Aide et réseaux', madeBy: 'Conçu par Shayes Apps', track: 'Ce que vous pouvez suivre', tools: 'Outils gratuits' },
  notFound: { title: 'Page introuvable', body: 'La page que vous cherchez a été déplacée ou n’existe pas.', home: 'Retour à l’accueil' },
  breadcrumbHome: 'Accueil',
  opening: 'Ouverture de l’app Tâches…',
  shared: { title: 'Quelqu’un a partagé des tâches avec vous', body: 'Téléchargez l’app Tâches, puis touchez à nouveau le lien reçu pour les ajouter.', open: 'Ouvrir dans Tâches' },
};

const ja: UiStrings = {
  appName: '繰り返しToDo',
  skipToContent: '本文へスキップ',
  nav: { features: '機能', useCases: 'アイデア', compare: '比較', press: 'プレスキット', support: 'サポート' },
  download: 'App Storeからダウンロード',
  downloadShort: 'ダウンロード',
  platforms: 'iPhone、iPad、Mac対応',
  ratingLabel: 'App Storeの評価',
  language: '言語',
  footer: { policies: 'プライバシーと利用規約', support: 'サポート', social: 'ヘルプとSNS', madeBy: '開発：Shayes Apps', track: '管理できること', tools: '無料ツール' },
  notFound: { title: 'ページが見つかりません', body: 'お探しのページは移動したか、存在しません。', home: 'ホームへ戻る' },
  breadcrumbHome: 'ホーム',
  opening: '「繰り返しToDo」を開いています…',
  shared: { title: 'タスクが共有されました', body: '「繰り返しToDo」をダウンロードしてから、受け取ったリンクをもう一度タップすると追加できます。', open: '「繰り返しToDo」で開く' },
};

const ko: UiStrings = {
  appName: '반복 할일',
  skipToContent: '본문으로 건너뛰기',
  nav: { features: '기능', useCases: '아이디어', compare: '비교', press: '프레스 키트', support: '지원' },
  download: 'App Store에서 다운로드',
  downloadShort: '다운로드',
  platforms: 'iPhone, iPad 및 Mac용',
  ratingLabel: 'App Store 평점',
  language: '언어',
  footer: { policies: '개인정보 처리방침 및 이용약관', support: '지원', social: '도움말 및 소셜', madeBy: '제작: Shayes Apps', track: '관리할 수 있는 것', tools: '무료 도구' },
  notFound: { title: '페이지를 찾을 수 없습니다', body: '찾으시는 페이지가 이동되었거나 존재하지 않습니다.', home: '홈으로 이동' },
  breadcrumbHome: '홈',
  opening: '반복 할일 앱을 여는 중…',
  shared: { title: '누군가 작업을 공유했습니다', body: '반복 할일 앱을 다운로드한 다음, 받은 링크를 다시 탭하면 작업이 추가됩니다.', open: '반복 할일에서 열기' },
};

const ptBR: UiStrings = {
  appName: 'Tarefas',
  skipToContent: 'Pular para o conteúdo',
  nav: { features: 'Recursos', useCases: 'Ideias', compare: 'Comparar', press: 'Kit de imprensa', support: 'Suporte' },
  download: 'Baixar na App Store',
  downloadShort: 'Baixar',
  platforms: 'Para iPhone, iPad e Mac',
  ratingLabel: 'Avaliação na App Store',
  language: 'Idioma',
  footer: { policies: 'Privacidade e termos', support: 'Suporte', social: 'Ajuda e redes sociais', madeBy: 'Feito por Shayes Apps', track: 'O que você pode acompanhar', tools: 'Ferramentas grátis' },
  notFound: { title: 'Página não encontrada', body: 'A página que você procura mudou de lugar ou não existe.', home: 'Ir para a página inicial' },
  breadcrumbHome: 'Início',
  opening: 'Abrindo o app Tarefas…',
  shared: { title: 'Alguém compartilhou tarefas com você', body: 'Baixe o app Tarefas e toque de novo no link que você recebeu para adicioná-las.', open: 'Abrir no app Tarefas' },
};

const ptPT: UiStrings = {
  ...ptBR,
  nav: { ...ptBR.nav, features: 'Funcionalidades', useCases: 'Ideias', support: 'Apoio' },
  download: 'Descarregar na App Store',
  downloadShort: 'Descarregar',
  footer: { ...ptBR.footer, support: 'Apoio', track: 'O que pode acompanhar', tools: 'Ferramentas gratuitas' },
  notFound: { title: 'Página não encontrada', body: 'A página que procura mudou de sítio ou não existe.', home: 'Ir para a página inicial' },
  opening: 'A abrir a app Tarefas…',
  shared: { title: 'Alguém partilhou tarefas consigo', body: 'Descarregue a app Tarefas e toque novamente na ligação que recebeu para as adicionar.', open: 'Abrir na app Tarefas' },
};

const ru: UiStrings = {
  appName: 'Дела',
  skipToContent: 'Перейти к содержанию',
  nav: { features: 'Возможности', useCases: 'Идеи', compare: 'Сравнение', press: 'Пресс-кит', support: 'Поддержка' },
  download: 'Загрузите в App Store',
  downloadShort: 'Загрузить',
  platforms: 'Для iPhone, iPad и Mac',
  ratingLabel: 'Оценка в App Store',
  language: 'Язык',
  footer: { policies: 'Конфиденциальность и условия', support: 'Поддержка', social: 'Помощь и соцсети', madeBy: 'Разработчик: Shayes Apps', track: 'Что можно отслеживать', tools: 'Бесплатные инструменты' },
  notFound: { title: 'Страница не найдена', body: 'Страница, которую вы ищете, перемещена или не существует.', home: 'На главную' },
  breadcrumbHome: 'Главная',
  opening: 'Открываем приложение «Дела»…',
  shared: { title: 'С вами поделились задачами', body: 'Загрузите приложение «Дела», а затем снова нажмите на полученную ссылку, чтобы добавить задачи.', open: 'Открыть в приложении «Дела»' },
};

const zhHans: UiStrings = {
  appName: '重复待办',
  skipToContent: '跳到正文',
  nav: { features: '功能', useCases: '灵感', compare: '对比', press: '媒体资料', support: '支持' },
  download: '在 App Store 下载',
  downloadShort: '下载',
  platforms: '适用于 iPhone、iPad 和 Mac',
  ratingLabel: 'App Store 评分',
  language: '语言',
  footer: { policies: '隐私政策与使用条款', support: '支持', social: '帮助与社交', madeBy: '开发者：Shayes Apps', track: '可以追踪什么', tools: '免费工具' },
  notFound: { title: '找不到页面', body: '你要找的页面已移动或不存在。', home: '返回首页' },
  breadcrumbHome: '首页',
  opening: '正在打开“重复待办”…',
  shared: { title: '有人与你共享了任务', body: '下载“重复待办”，然后再次轻点你收到的链接即可添加这些任务。', open: '在“重复待办”中打开' },
};

const zhHant: UiStrings = {
  appName: '重複待辦',
  skipToContent: '跳至主要內容',
  nav: { features: '功能', useCases: '靈感', compare: '比較', press: '媒體資料', support: '支援' },
  download: '在 App Store 下載',
  downloadShort: '下載',
  platforms: '適用於 iPhone、iPad 和 Mac',
  ratingLabel: 'App Store 評分',
  language: '語言',
  footer: { policies: '隱私權政策與使用條款', support: '支援', social: '說明與社群', madeBy: '開發者：Shayes Apps', track: '可以追蹤什麼', tools: '免費工具' },
  notFound: { title: '找不到頁面', body: '你要找的頁面已移動或不存在。', home: '返回首頁' },
  breadcrumbHome: '首頁',
  opening: '正在開啟「重複待辦」…',
  shared: { title: '有人與你共享了任務', body: '下載「重複待辦」，然後再次點一下你收到的連結，即可加入這些任務。', open: '在「重複待辦」中開啟' },
};

// Hong Kong uses the Taiwan strings; the app's zh-HK name and these labels match.
const zhHK: UiStrings = zhHant;

const it: UiStrings = {
  appName: 'Attività',
  skipToContent: 'Vai al contenuto',
  nav: { features: 'Funzionalità', useCases: 'Idee', compare: 'Confronto', press: 'Press kit', support: 'Assistenza' },
  download: 'Scarica su App Store',
  downloadShort: 'Scarica',
  platforms: 'Per iPhone, iPad e Mac',
  ratingLabel: 'Valutazione su App Store',
  language: 'Lingua',
  footer: { policies: 'Privacy e termini', support: 'Assistenza', social: 'Aiuto e social', madeBy: 'Creata da Shayes Apps', track: 'Cosa puoi tenere sotto controllo', tools: 'Strumenti gratuiti' },
  notFound: { title: 'Pagina non trovata', body: 'La pagina che cercavi è stata spostata o non è mai esistita.', home: 'Vai alla home' },
  breadcrumbHome: 'Home',
  opening: 'Apertura dell’app Attività…',
  shared: { title: 'Qualcuno ha condiviso delle attività con te', body: 'Scarica l’app Attività, poi tocca di nuovo il link che hai ricevuto per aggiungerle.', open: 'Apri nell’app Attività' },
};

const nl: UiStrings = {
  appName: 'Taken',
  skipToContent: 'Naar de inhoud',
  nav: { features: 'Functies', useCases: 'Ideeën', compare: 'Vergelijken', press: 'Perskit', support: 'Support' },
  download: 'Download in de App Store',
  downloadShort: 'Download',
  platforms: 'Voor iPhone, iPad en Mac',
  ratingLabel: 'Beoordeling in de App Store',
  language: 'Taal',
  footer: { policies: 'Privacy en voorwaarden', support: 'Support', social: 'Hulp en social media', madeBy: 'Gemaakt door Shayes Apps', track: 'Wat je kunt bijhouden', tools: 'Gratis tools' },
  notFound: { title: 'Pagina niet gevonden', body: 'De pagina die je zocht is verplaatst of heeft nooit bestaan.', home: 'Naar de homepage' },
  breadcrumbHome: 'Home',
  opening: 'De app Taken wordt geopend…',
  shared: { title: 'Iemand heeft taken met je gedeeld', body: 'Download de app Taken en tik daarna nog een keer op de link die je hebt gekregen om ze toe te voegen.', open: 'Open in de app Taken' },
};

const pl: UiStrings = {
  appName: 'Zadania',
  skipToContent: 'Przejdź do treści',
  nav: { features: 'Funkcje', useCases: 'Pomysły', compare: 'Porównanie', press: 'Press kit', support: 'Pomoc' },
  download: 'Pobierz z App Store',
  downloadShort: 'Pobierz',
  platforms: 'Na iPhone’a, iPada i Maca',
  ratingLabel: 'Ocena w App Store',
  language: 'Język',
  footer: { policies: 'Prywatność i warunki', support: 'Pomoc', social: 'Pomoc i social media', madeBy: 'Twórca: Shayes Apps', track: 'Co możesz śledzić', tools: 'Darmowe narzędzia' },
  notFound: { title: 'Nie znaleziono strony', body: 'Strona, której szukasz, została przeniesiona lub nigdy nie istniała.', home: 'Przejdź na stronę główną' },
  breadcrumbHome: 'Start',
  opening: 'Otwieranie aplikacji „Zadania”…',
  shared: { title: 'Ktoś udostępnił ci zadania', body: 'Pobierz aplikację „Zadania”, a potem ponownie stuknij otrzymany link, aby je dodać.', open: 'Otwórz w aplikacji „Zadania”' },
};

const tr: UiStrings = {
  appName: 'Görevler',
  skipToContent: 'İçeriğe geç',
  nav: { features: 'Özellikler', useCases: 'Fikirler', compare: 'Karşılaştır', press: 'Basın kiti', support: 'Destek' },
  download: 'App Store’dan İndirin',
  downloadShort: 'İndir',
  platforms: 'iPhone, iPad ve Mac için',
  ratingLabel: 'App Store puanı',
  language: 'Dil',
  footer: { policies: 'Gizlilik ve koşullar', support: 'Destek', social: 'Yardım ve sosyal medya', madeBy: 'Geliştirici: Shayes Apps', track: 'Neleri takip edebilirsiniz', tools: 'Ücretsiz araçlar' },
  notFound: { title: 'Sayfa bulunamadı', body: 'Aradığınız sayfa taşınmış ya da hiç var olmamış.', home: 'Ana sayfaya git' },
  breadcrumbHome: 'Ana sayfa',
  opening: 'Görevler uygulaması açılıyor…',
  shared: { title: 'Biri sizinle görev paylaştı', body: 'Görevler uygulamasını indirin, ardından eklemek için size gönderilen bağlantıya yeniden dokunun.', open: 'Görevler uygulamasında aç' },
};

const sv: UiStrings = {
  appName: 'Uppgifter',
  skipToContent: 'Hoppa till innehållet',
  nav: { features: 'Funktioner', useCases: 'Idéer', compare: 'Jämför', press: 'Presskit', support: 'Support' },
  download: 'Hämta i App Store',
  downloadShort: 'Hämta',
  platforms: 'För iPhone, iPad och Mac',
  ratingLabel: 'Betyg i App Store',
  language: 'Språk',
  footer: { policies: 'Integritet och villkor', support: 'Support', social: 'Hjälp och sociala medier', madeBy: 'Skapad av Shayes Apps', track: 'Det här kan du hålla koll på', tools: 'Gratis verktyg' },
  notFound: { title: 'Sidan hittades inte', body: 'Sidan du letade efter har flyttats eller har aldrig funnits.', home: 'Till startsidan' },
  breadcrumbHome: 'Start',
  opening: 'Öppnar appen Uppgifter…',
  shared: { title: 'Någon har delat uppgifter med dig', body: 'Hämta appen Uppgifter och tryck sedan på länken du fick igen för att lägga till dem.', open: 'Öppna i appen Uppgifter' },
};

const da: UiStrings = {
  appName: 'Opgaver',
  skipToContent: 'Gå til indholdet',
  nav: { features: 'Funktioner', useCases: 'Idéer', compare: 'Sammenlign', press: 'Pressekit', support: 'Support' },
  download: 'Hent i App Store',
  downloadShort: 'Hent',
  platforms: 'Til iPhone, iPad og Mac',
  ratingLabel: 'Bedømmelse i App Store',
  language: 'Sprog',
  footer: { policies: 'Privatliv og vilkår', support: 'Support', social: 'Hjælp og sociale medier', madeBy: 'Lavet af Shayes Apps', track: 'Det kan du holde styr på', tools: 'Gratis værktøjer' },
  notFound: { title: 'Siden blev ikke fundet', body: 'Siden, du ledte efter, er flyttet eller har aldrig eksisteret.', home: 'Gå til forsiden' },
  breadcrumbHome: 'Forside',
  opening: 'Åbner appen Opgaver…',
  shared: { title: 'Nogen har delt opgaver med dig', body: 'Hent appen Opgaver, og tryk derefter på det link, du fik, igen for at tilføje dem.', open: 'Åbn i appen Opgaver' },
};

const nb: UiStrings = {
  appName: 'Oppgaver',
  skipToContent: 'Gå til innholdet',
  nav: { features: 'Funksjoner', useCases: 'Ideer', compare: 'Sammenlign', press: 'Pressekit', support: 'Støtte' },
  download: 'Last ned fra App Store',
  downloadShort: 'Last ned',
  platforms: 'For iPhone, iPad og Mac',
  ratingLabel: 'Vurdering i App Store',
  language: 'Språk',
  footer: { policies: 'Personvern og vilkår', support: 'Støtte', social: 'Hjelp og sosiale medier', madeBy: 'Laget av Shayes Apps', track: 'Dette kan du holde oversikt over', tools: 'Gratis verktøy' },
  notFound: { title: 'Fant ikke siden', body: 'Siden du lette etter, er flyttet eller har aldri eksistert.', home: 'Gå til forsiden' },
  breadcrumbHome: 'Forside',
  opening: 'Åpner appen Oppgaver …',
  shared: { title: 'Noen har delt oppgaver med deg', body: 'Last ned appen Oppgaver, og trykk deretter på lenken du fikk igjen for å legge dem til.', open: 'Åpne i appen Oppgaver' },
};

const ar: UiStrings = {
  appName: 'المهام',
  skipToContent: 'انتقل إلى المحتوى',
  nav: { features: 'الميزات', useCases: 'أفكار', compare: 'مقارنة', press: 'الملف الصحفي', support: 'الدعم' },
  download: 'تنزيل من App Store',
  downloadShort: 'تنزيل',
  platforms: 'لأجهزة iPhone وiPad وMac',
  ratingLabel: 'التقييم في App Store',
  language: 'اللغة',
  footer: { policies: 'الخصوصية والشروط', support: 'الدعم', social: 'المساعدة والتواصل', madeBy: 'من تطوير Shayes Apps', track: 'ما يمكنك متابعته', tools: 'أدوات مجانية' },
  notFound: { title: 'الصفحة غير موجودة', body: 'الصفحة التي تبحث عنها نُقلت أو لم تكن موجودة أصلًا.', home: 'الانتقال إلى الصفحة الرئيسية' },
  breadcrumbHome: 'الرئيسية',
  opening: 'جارٍ فتح تطبيق «المهام»…',
  shared: { title: 'شارك أحدهم مهام معك', body: 'نزّل تطبيق «المهام»، ثم اضغط مرة أخرى على الرابط الذي وصلك لإضافتها.', open: 'فتح في تطبيق «المهام»' },
};

const ca: UiStrings = {
  appName: 'Tasques',
  skipToContent: 'Ves al contingut',
  nav: { features: 'Funcions', useCases: 'Idees', compare: 'Comparar', press: 'Kit de premsa', support: 'Suport' },
  download: 'Descarregar a l’App Store',
  downloadShort: 'Descarregar',
  platforms: 'Per a iPhone, iPad i Mac',
  ratingLabel: 'Valoració a l’App Store',
  language: 'Idioma',
  footer: { policies: 'Privadesa i condicions', support: 'Suport', social: 'Ajuda i xarxes', madeBy: 'Fet per Shayes Apps', track: 'Què pots controlar', tools: 'Eines gratuïtes' },
  notFound: { title: 'No s’ha trobat la pàgina', body: 'La pàgina que buscaves s’ha mogut o no ha existit mai.', home: 'Ves a la pàgina d’inici' },
  breadcrumbHome: 'Inici',
  opening: 'S’està obrint l’app Tasques…',
  shared: { title: 'Algú ha compartit tasques amb tu', body: 'Descarrega l’app Tasques i torna a tocar l’enllaç que has rebut per afegir-les.', open: 'Obre a l’app Tasques' },
};

const cs: UiStrings = {
  appName: 'Úkoly',
  skipToContent: 'Přejít na obsah',
  nav: { features: 'Funkce', useCases: 'Nápady', compare: 'Srovnání', press: 'Tiskový balíček', support: 'Podpora' },
  download: 'Stáhnout v App Storu',
  downloadShort: 'Stáhnout',
  platforms: 'Pro iPhone, iPad a Mac',
  ratingLabel: 'Hodnocení v App Storu',
  language: 'Jazyk',
  footer: { policies: 'Soukromí a podmínky', support: 'Podpora', social: 'Pomoc a sítě', madeBy: 'Vytvořilo Shayes Apps', track: 'Co můžete sledovat', tools: 'Nástroje zdarma' },
  notFound: { title: 'Stránka nenalezena', body: 'Stránka, kterou hledáte, byla přesunuta nebo nikdy neexistovala.', home: 'Na úvodní stránku' },
  breadcrumbHome: 'Úvod',
  opening: 'Otevírá se aplikace Úkoly…',
  shared: { title: 'Někdo s vámi sdílí úkoly', body: 'Stáhněte si aplikaci Úkoly a pak znovu klepněte na odkaz, který jste dostali, abyste je přidali.', open: 'Otevřít v aplikaci Úkoly' },
};

const el: UiStrings = {
  appName: 'Εργασίες',
  skipToContent: 'Μετάβαση στο περιεχόμενο',
  nav: { features: 'Λειτουργίες', useCases: 'Ιδέες', compare: 'Σύγκριση', press: 'Υλικό Τύπου', support: 'Υποστήριξη' },
  download: 'Λήψη από το App Store',
  downloadShort: 'Λήψη',
  platforms: 'Για iPhone, iPad και Mac',
  ratingLabel: 'Βαθμολογία στο App Store',
  language: 'Γλώσσα',
  footer: { policies: 'Απόρρητο και όροι', support: 'Υποστήριξη', social: 'Βοήθεια και κοινωνικά δίκτυα', madeBy: 'Από τη Shayes Apps', track: 'Τι μπορείτε να παρακολουθείτε', tools: 'Δωρεάν εργαλεία' },
  notFound: { title: 'Η σελίδα δεν βρέθηκε', body: 'Η σελίδα που αναζητάτε έχει μετακινηθεί ή δεν υπήρξε ποτέ.', home: 'Στην αρχική σελίδα' },
  breadcrumbHome: 'Αρχική',
  opening: 'Άνοιγμα της εφαρμογής Εργασίες…',
  shared: { title: 'Κάποιος μοιράστηκε εργασίες μαζί σας', body: 'Κατεβάστε την εφαρμογή Εργασίες και πατήστε ξανά τον σύνδεσμο που λάβατε για να τις προσθέσετε.', open: 'Άνοιγμα στην εφαρμογή Εργασίες' },
};

const fi: UiStrings = {
  appName: 'Tehtävät',
  skipToContent: 'Siirry sisältöön',
  nav: { features: 'Ominaisuudet', useCases: 'Ideat', compare: 'Vertailu', press: 'Mediapaketti', support: 'Tuki' },
  download: 'Lataa App Storesta',
  downloadShort: 'Lataa',
  platforms: 'iPhonelle, iPadille ja Macille',
  ratingLabel: 'Arvio App Storessa',
  language: 'Kieli',
  footer: { policies: 'Tietosuoja ja ehdot', support: 'Tuki', social: 'Apua ja some', madeBy: 'Tekijä: Shayes Apps', track: 'Mitä voit seurata', tools: 'Ilmaiset työkalut' },
  notFound: { title: 'Sivua ei löytynyt', body: 'Etsimäsi sivu on siirretty, tai sitä ei ole koskaan ollut.', home: 'Etusivulle' },
  breadcrumbHome: 'Etusivu',
  opening: 'Avataan Tehtävät-sovellus…',
  shared: { title: 'Joku jakoi tehtäviä kanssasi', body: 'Lataa Tehtävät-sovellus ja napauta sitten saamaasi linkkiä uudelleen lisätäksesi ne.', open: 'Avaa Tehtävät-sovelluksessa' },
};

const fil: UiStrings = {
  appName: 'Mga Gawain',
  skipToContent: 'Lumaktaw sa nilalaman',
  nav: { features: 'Mga Feature', useCases: 'Mga Ideya', compare: 'Paghahambing', press: 'Press Kit', support: 'Suporta' },
  download: 'I-download sa App Store',
  downloadShort: 'I-download',
  platforms: 'Para sa iPhone, iPad at Mac',
  ratingLabel: 'Rating sa App Store',
  language: 'Wika',
  footer: { policies: 'Privacy at mga tuntunin', support: 'Suporta', social: 'Tulong at social', madeBy: 'Gawa ng Shayes Apps', track: 'Ano ang puwede mong subaybayan', tools: 'Libreng tools' },
  notFound: { title: 'Hindi nahanap ang page', body: 'Nailipat o hindi kailanman umiral ang page na hinahanap mo.', home: 'Pumunta sa home page' },
  breadcrumbHome: 'Home',
  opening: 'Binubuksan ang Mga Gawain app…',
  shared: { title: 'May nagbahagi ng mga gawain sa iyo', body: 'I-download ang Mga Gawain app, tapos i-tap ulit ang link na ipinadala sa iyo para idagdag ang mga ito.', open: 'Buksan sa Mga Gawain app' },
};

const he: UiStrings = {
  appName: 'משימות',
  skipToContent: 'דילוג לתוכן',
  nav: { features: 'תכונות', useCases: 'רעיונות', compare: 'השוואה', press: 'ערכת עיתונות', support: 'תמיכה' },
  download: 'להורדה ב-App Store',
  downloadShort: 'הורדה',
  platforms: 'ל-iPhone,‏ iPad ו-Mac',
  ratingLabel: 'דירוג ב-App Store',
  language: 'שפה',
  footer: { policies: 'פרטיות ותנאים', support: 'תמיכה', social: 'עזרה ורשתות', madeBy: 'נוצר על ידי Shayes Apps', track: 'מה אפשר לעקוב', tools: 'כלים חינמיים' },
  notFound: { title: 'הדף לא נמצא', body: 'הדף שחיפשת הועבר או שמעולם לא היה קיים.', home: 'לדף הבית' },
  breadcrumbHome: 'בית',
  opening: 'פותחים את אפליקציית ״משימות״…',
  shared: { title: 'מישהו שיתף איתך משימות', body: 'הורידו את אפליקציית ״משימות״ ואז הקישו שוב על הקישור שקיבלתם כדי להוסיף אותן.', open: 'פתיחה באפליקציית ״משימות״' },
};

const hi: UiStrings = {
  appName: 'कार्य',
  skipToContent: 'सामग्री पर जाएँ',
  nav: { features: 'फ़ीचर', useCases: 'आइडिया', compare: 'तुलना', press: 'प्रेस किट', support: 'सहायता' },
  download: 'App Store से डाउनलोड करें',
  downloadShort: 'डाउनलोड',
  platforms: 'iPhone, iPad और Mac के लिए',
  ratingLabel: 'App Store रेटिंग',
  language: 'भाषा',
  footer: { policies: 'गोपनीयता और शर्तें', support: 'सहायता', social: 'मदद और सोशल', madeBy: 'Shayes Apps द्वारा', track: 'आप क्या ट्रैक कर सकते हैं', tools: 'मुफ़्त टूल' },
  notFound: { title: 'पेज नहीं मिला', body: 'आप जो पेज ढूँढ रहे थे, वह हट गया है या कभी था ही नहीं।', home: 'होम पेज पर जाएँ' },
  breadcrumbHome: 'होम',
  opening: '“कार्य” ऐप खुल रहा है…',
  shared: { title: 'किसी ने आपके साथ टास्क शेयर किए हैं', body: '“कार्य” ऐप डाउनलोड करें, फिर उन्हें जोड़ने के लिए आपको मिले लिंक पर दोबारा टैप करें।', open: '“कार्य” ऐप में खोलें' },
};

const hu: UiStrings = {
  appName: 'Feladatok',
  skipToContent: 'Ugrás a tartalomhoz',
  nav: { features: 'Funkciók', useCases: 'Ötletek', compare: 'Összehasonlítás', press: 'Sajtócsomag', support: 'Támogatás' },
  download: 'Letölthető az App Store-ból',
  downloadShort: 'Letöltés',
  platforms: 'iPhone-ra, iPadre és Macre',
  ratingLabel: 'Értékelés az App Store-ban',
  language: 'Nyelv',
  footer: { policies: 'Adatvédelem és feltételek', support: 'Támogatás', social: 'Súgó és közösségi média', madeBy: 'Készítette: Shayes Apps', track: 'Mit követhetsz nyomon', tools: 'Ingyenes eszközök' },
  notFound: { title: 'Az oldal nem található', body: 'A keresett oldal elköltözött, vagy sosem létezett.', home: 'Ugrás a kezdőlapra' },
  breadcrumbHome: 'Kezdőlap',
  opening: 'A Feladatok app megnyitása…',
  shared: { title: 'Valaki feladatokat osztott meg veled', body: 'Töltsd le a Feladatok appot, majd koppints újra a kapott linkre a feladatok hozzáadásához.', open: 'Megnyitás a Feladatok appban' },
};

const id: UiStrings = {
  appName: 'Tugas',
  skipToContent: 'Langsung ke konten',
  nav: { features: 'Fitur', useCases: 'Ide', compare: 'Bandingkan', press: 'Kit Pers', support: 'Dukungan' },
  download: 'Unduh di App Store',
  downloadShort: 'Unduh',
  platforms: 'Untuk iPhone, iPad, dan Mac',
  ratingLabel: 'Rating di App Store',
  language: 'Bahasa',
  footer: { policies: 'Privasi & ketentuan', support: 'Dukungan', social: 'Bantuan & media sosial', madeBy: 'Dibuat oleh Shayes Apps', track: 'Yang bisa kamu pantau', tools: 'Alat gratis' },
  notFound: { title: 'Halaman tidak ditemukan', body: 'Halaman yang kamu cari sudah dipindahkan atau memang tidak pernah ada.', home: 'Ke beranda' },
  breadcrumbHome: 'Beranda',
  opening: 'Membuka aplikasi Tugas…',
  shared: { title: 'Seseorang membagikan tugas denganmu', body: 'Unduh aplikasi Tugas, lalu ketuk lagi tautan yang kamu terima untuk menambahkannya.', open: 'Buka di aplikasi Tugas' },
};

const ms: UiStrings = {
  appName: 'Tugasan',
  skipToContent: 'Langkau ke kandungan',
  nav: { features: 'Ciri', useCases: 'Idea', compare: 'Bandingkan', press: 'Kit Media', support: 'Sokongan' },
  download: 'Muat turun pada App Store',
  downloadShort: 'Muat turun',
  platforms: 'Untuk iPhone, iPad dan Mac',
  ratingLabel: 'Penarafan App Store',
  language: 'Bahasa',
  footer: { policies: 'Privasi & terma', support: 'Sokongan', social: 'Bantuan & media sosial', madeBy: 'Dibuat oleh Shayes Apps', track: 'Perkara yang boleh anda jejak', tools: 'Alat percuma' },
  notFound: { title: 'Halaman tidak ditemui', body: 'Halaman yang anda cari telah dialihkan atau tidak pernah wujud.', home: 'Pergi ke laman utama' },
  breadcrumbHome: 'Utama',
  opening: 'Membuka aplikasi Tugasan…',
  shared: { title: 'Seseorang telah berkongsi tugasan dengan anda', body: 'Muat turun aplikasi Tugasan, kemudian ketik semula pautan yang anda terima untuk menambahkannya.', open: 'Buka dalam aplikasi Tugasan' },
};

const ro: UiStrings = {
  appName: 'Sarcini',
  skipToContent: 'Salt la conținut',
  nav: { features: 'Funcții', useCases: 'Idei', compare: 'Comparație', press: 'Kit de presă', support: 'Asistență' },
  download: 'Descarcă din App Store',
  downloadShort: 'Descarcă',
  platforms: 'Pentru iPhone, iPad și Mac',
  ratingLabel: 'Evaluare în App Store',
  language: 'Limbă',
  footer: { policies: 'Confidențialitate și termeni', support: 'Asistență', social: 'Ajutor și rețele sociale', madeBy: 'Creat de Shayes Apps', track: 'Ce poți urmări', tools: 'Instrumente gratuite' },
  notFound: { title: 'Pagina nu a fost găsită', body: 'Pagina pe care o căutai a fost mutată sau nu a existat niciodată.', home: 'Mergi la pagina principală' },
  breadcrumbHome: 'Acasă',
  opening: 'Se deschide aplicația Sarcini…',
  shared: { title: 'Cineva a partajat sarcini cu tine', body: 'Descarcă aplicația Sarcini, apoi atinge din nou linkul primit ca să le adaugi.', open: 'Deschide în aplicația Sarcini' },
};

const sk: UiStrings = {
  appName: 'Úlohy',
  skipToContent: 'Prejsť na obsah',
  nav: { features: 'Funkcie', useCases: 'Nápady', compare: 'Porovnanie', press: 'Tlačový balík', support: 'Podpora' },
  download: 'Stiahnuť v App Store',
  downloadShort: 'Stiahnuť',
  platforms: 'Pre iPhone, iPad a Mac',
  ratingLabel: 'Hodnotenie v App Store',
  language: 'Jazyk',
  footer: { policies: 'Súkromie a podmienky', support: 'Podpora', social: 'Pomoc a siete', madeBy: 'Vytvorilo Shayes Apps', track: 'Čo môžete sledovať', tools: 'Nástroje zadarmo' },
  notFound: { title: 'Stránka sa nenašla', body: 'Stránka, ktorú hľadáte, bola presunutá alebo nikdy neexistovala.', home: 'Na úvodnú stránku' },
  breadcrumbHome: 'Úvod',
  opening: 'Otvára sa aplikácia Úlohy…',
  shared: { title: 'Niekto s vami zdieľa úlohy', body: 'Stiahnite si aplikáciu Úlohy a potom znova klepnite na odkaz, ktorý ste dostali, aby ste ich pridali.', open: 'Otvoriť v aplikácii Úlohy' },
};

const th: UiStrings = {
  appName: 'สิ่งที่ต้องทำ',
  skipToContent: 'ข้ามไปที่เนื้อหา',
  nav: { features: 'ฟีเจอร์', useCases: 'ไอเดีย', compare: 'เปรียบเทียบ', press: 'ชุดข้อมูลสื่อ', support: 'ความช่วยเหลือ' },
  download: 'ดาวน์โหลดบน App Store',
  downloadShort: 'ดาวน์โหลด',
  platforms: 'สำหรับ iPhone, iPad และ Mac',
  ratingLabel: 'คะแนนใน App Store',
  language: 'ภาษา',
  footer: { policies: 'ความเป็นส่วนตัวและข้อกำหนด', support: 'ความช่วยเหลือ', social: 'ช่วยเหลือและโซเชียล', madeBy: 'สร้างโดย Shayes Apps', track: 'สิ่งที่คุณติดตามได้', tools: 'เครื่องมือฟรี' },
  notFound: { title: 'ไม่พบหน้านี้', body: 'หน้าที่คุณกำลังหาถูกย้ายไปแล้วหรือไม่เคยมีอยู่', home: 'ไปที่หน้าแรก' },
  breadcrumbHome: 'หน้าแรก',
  opening: 'กำลังเปิดแอป “สิ่งที่ต้องทำ”…',
  shared: { title: 'มีคนแชร์งานกับคุณ', body: 'ดาวน์โหลดแอป “สิ่งที่ต้องทำ” แล้วแตะลิงก์ที่ได้รับอีกครั้งเพื่อเพิ่มงานเหล่านั้น', open: 'เปิดในแอป “สิ่งที่ต้องทำ”' },
};

const uk: UiStrings = {
  appName: 'Справи',
  skipToContent: 'Перейти до вмісту',
  nav: { features: 'Можливості', useCases: 'Ідеї', compare: 'Порівняння', press: 'Прес-кит', support: 'Підтримка' },
  download: 'Завантажте в App Store',
  downloadShort: 'Завантажити',
  platforms: 'Для iPhone, iPad і Mac',
  ratingLabel: 'Оцінка в App Store',
  language: 'Мова',
  footer: { policies: 'Конфіденційність і умови', support: 'Підтримка', social: 'Допомога й соцмережі', madeBy: 'Розробник: Shayes Apps', track: 'Що можна відстежувати', tools: 'Безкоштовні інструменти' },
  notFound: { title: 'Сторінку не знайдено', body: 'Сторінку, яку ви шукаєте, переміщено, або її ніколи не було.', home: 'На головну' },
  breadcrumbHome: 'Головна',
  opening: 'Відкриваємо застосунок «Справи»…',
  shared: { title: 'З вами поділилися завданнями', body: 'Завантажте застосунок «Справи», а потім знову натисніть отримане посилання, щоб додати завдання.', open: 'Відкрити в застосунку «Справи»' },
};

const vi: UiStrings = {
  appName: 'Việc cần làm',
  skipToContent: 'Chuyển đến nội dung',
  nav: { features: 'Tính năng', useCases: 'Ý tưởng', compare: 'So sánh', press: 'Bộ tài liệu báo chí', support: 'Hỗ trợ' },
  download: 'Tải về trên App Store',
  downloadShort: 'Tải về',
  platforms: 'Cho iPhone, iPad và Mac',
  ratingLabel: 'Đánh giá trên App Store',
  language: 'Ngôn ngữ',
  footer: { policies: 'Quyền riêng tư và điều khoản', support: 'Hỗ trợ', social: 'Trợ giúp và mạng xã hội', madeBy: 'Phát triển bởi Shayes Apps', track: 'Những gì bạn có thể theo dõi', tools: 'Công cụ miễn phí' },
  notFound: { title: 'Không tìm thấy trang', body: 'Trang bạn tìm đã được chuyển đi hoặc chưa từng tồn tại.', home: 'Về trang chủ' },
  breadcrumbHome: 'Trang chủ',
  opening: 'Đang mở ứng dụng Việc cần làm…',
  shared: { title: 'Có người đã chia sẻ việc cần làm với bạn', body: 'Tải ứng dụng Việc cần làm về, rồi chạm lại vào liên kết bạn nhận được để thêm chúng.', open: 'Mở trong ứng dụng Việc cần làm' },
};

export const UI: Record<Locale, UiStrings> = {
  'en-US': en, 'en-GB': en, 'en-AU': en, 'en-CA': en,
  de, es: esMX, 'es-ES': esES, fr, 'fr-CA': fr,
  ja, ko, 'pt-BR': ptBR, 'pt-PT': ptPT, ru, 'zh-Hans': zhHans, 'zh-Hant': zhHant, 'zh-HK': zhHK,
  da, it, nb, nl, pl, sv, tr,
  ar, ca, cs, el, fi, fil, he, hi, hu, id, ms, ro, sk, th, uk, vi,
};
