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
  footer: { press: string; policies: string; support: string; social: string; madeBy: string; track: string; tools: string };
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
  nav: { features: 'Features', useCases: 'Ideas', compare: 'Compare', press: 'Press', support: 'Support' },
  download: 'Download on the App Store',
  downloadShort: 'Download',
  platforms: 'For iPhone, iPad and Mac',
  ratingLabel: 'App Store rating',
  language: 'Language',
  footer: { press: 'Press kit', policies: 'Privacy & terms', support: 'Support', social: 'Help & social', madeBy: 'Made by Shayes Apps', track: 'What you can track', tools: 'Free tools' },
  notFound: { title: 'Page not found', body: 'The page you were looking for has moved or never existed.', home: 'Go to the home page' },
  breadcrumbHome: 'Home',
  opening: 'Opening Recurrence…',
  shared: { title: 'Someone shared tasks with you', body: 'Download Recurrence, then tap the link you were sent again to add them.', open: 'Open in Recurrence' },
};

const de: UiStrings = {
  appName: 'Aufgaben',
  skipToContent: 'Zum Inhalt springen',
  nav: { features: 'Funktionen', useCases: 'Ideen', compare: 'Vergleich', press: 'Presse', support: 'Support' },
  download: 'Laden im App Store',
  downloadShort: 'Laden',
  platforms: 'Für iPhone, iPad und Mac',
  ratingLabel: 'Bewertung im App Store',
  language: 'Sprache',
  footer: { press: 'Pressematerial', policies: 'Datenschutz & Nutzungsbedingungen', support: 'Support', social: 'Hilfe & Social Media', madeBy: 'Von Shayes Apps', track: 'Was du im Blick behältst', tools: 'Kostenlose Tools' },
  notFound: { title: 'Seite nicht gefunden', body: 'Die gesuchte Seite wurde verschoben oder existiert nicht.', home: 'Zur Startseite' },
  breadcrumbHome: 'Start',
  opening: '„Aufgaben“ wird geöffnet …',
  shared: { title: 'Jemand hat Aufgaben mit dir geteilt', body: 'Lade „Aufgaben“ und tippe dann noch einmal auf den Link, den du bekommen hast, um sie hinzuzufügen.', open: 'In „Aufgaben“ öffnen' },
};

const esMX: UiStrings = {
  appName: 'Tareas',
  skipToContent: 'Ir al contenido',
  nav: { features: 'Funciones', useCases: 'Ideas', compare: 'Comparar', press: 'Prensa', support: 'Soporte' },
  download: 'Descargar en el App Store',
  downloadShort: 'Descargar',
  platforms: 'Para iPhone, iPad y Mac',
  ratingLabel: 'Calificación en el App Store',
  language: 'Idioma',
  footer: { press: 'Kit de prensa', policies: 'Privacidad y términos', support: 'Soporte', social: 'Ayuda y redes', madeBy: 'Hecho por Shayes Apps', track: 'Qué puedes registrar', tools: 'Herramientas gratis' },
  notFound: { title: 'Página no encontrada', body: 'La página que buscas se movió o no existe.', home: 'Ir a la página de inicio' },
  breadcrumbHome: 'Inicio',
  opening: 'Abriendo la app Tareas…',
  shared: { title: 'Alguien compartió tareas contigo', body: 'Descarga la app Tareas y luego vuelve a tocar el enlace que recibiste para agregarlas.', open: 'Abrir en Tareas' },
};

const esES: UiStrings = esMX;

const fr: UiStrings = {
  appName: 'Tâches',
  skipToContent: 'Aller au contenu',
  nav: { features: 'Fonctionnalités', useCases: 'Idées', compare: 'Comparer', press: 'Presse', support: 'Assistance' },
  download: 'Télécharger dans l’App Store',
  downloadShort: 'Télécharger',
  platforms: 'Pour iPhone, iPad et Mac',
  ratingLabel: 'Note sur l’App Store',
  language: 'Langue',
  footer: { press: 'Kit presse', policies: 'Confidentialité et conditions', support: 'Assistance', social: 'Aide et réseaux', madeBy: 'Conçu par Shayes Apps', track: 'Ce que vous pouvez suivre', tools: 'Outils gratuits' },
  notFound: { title: 'Page introuvable', body: 'La page que vous cherchez a été déplacée ou n’existe pas.', home: 'Retour à l’accueil' },
  breadcrumbHome: 'Accueil',
  opening: 'Ouverture de l’app Tâches…',
  shared: { title: 'Quelqu’un a partagé des tâches avec vous', body: 'Téléchargez l’app Tâches, puis touchez à nouveau le lien reçu pour les ajouter.', open: 'Ouvrir dans Tâches' },
};

const ja: UiStrings = {
  appName: '繰り返しToDo',
  skipToContent: '本文へスキップ',
  nav: { features: '機能', useCases: 'アイデア', compare: '比較', press: 'プレス', support: 'サポート' },
  download: 'App Storeからダウンロード',
  downloadShort: 'ダウンロード',
  platforms: 'iPhone、iPad、Mac対応',
  ratingLabel: 'App Storeの評価',
  language: '言語',
  footer: { press: 'プレスキット', policies: 'プライバシーと利用規約', support: 'サポート', social: 'ヘルプとSNS', madeBy: '開発：Shayes Apps', track: '管理できること', tools: '無料ツール' },
  notFound: { title: 'ページが見つかりません', body: 'お探しのページは移動したか、存在しません。', home: 'ホームへ戻る' },
  breadcrumbHome: 'ホーム',
  opening: '「繰り返しToDo」を開いています…',
  shared: { title: 'タスクが共有されました', body: '「繰り返しToDo」をダウンロードしてから、受け取ったリンクをもう一度タップすると追加できます。', open: '「繰り返しToDo」で開く' },
};

const ko: UiStrings = {
  appName: '반복 할일',
  skipToContent: '본문으로 건너뛰기',
  nav: { features: '기능', useCases: '아이디어', compare: '비교', press: '보도 자료', support: '지원' },
  download: 'App Store에서 다운로드',
  downloadShort: '다운로드',
  platforms: 'iPhone, iPad 및 Mac용',
  ratingLabel: 'App Store 평점',
  language: '언어',
  footer: { press: '보도 자료', policies: '개인정보 처리방침 및 이용약관', support: '지원', social: '도움말 및 소셜', madeBy: '제작: Shayes Apps', track: '관리할 수 있는 것', tools: '무료 도구' },
  notFound: { title: '페이지를 찾을 수 없습니다', body: '찾으시는 페이지가 이동되었거나 존재하지 않습니다.', home: '홈으로 이동' },
  breadcrumbHome: '홈',
  opening: '반복 할일 앱을 여는 중…',
  shared: { title: '누군가 작업을 공유했습니다', body: '반복 할일 앱을 다운로드한 다음, 받은 링크를 다시 탭하면 작업이 추가됩니다.', open: '반복 할일에서 열기' },
};

const ptBR: UiStrings = {
  appName: 'Tarefas',
  skipToContent: 'Pular para o conteúdo',
  nav: { features: 'Recursos', useCases: 'Ideias', compare: 'Comparar', press: 'Imprensa', support: 'Suporte' },
  download: 'Baixar na App Store',
  downloadShort: 'Baixar',
  platforms: 'Para iPhone, iPad e Mac',
  ratingLabel: 'Avaliação na App Store',
  language: 'Idioma',
  footer: { press: 'Kit de imprensa', policies: 'Privacidade e termos', support: 'Suporte', social: 'Ajuda e redes sociais', madeBy: 'Feito por Shayes Apps', track: 'O que você pode acompanhar', tools: 'Ferramentas grátis' },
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
  nav: { features: 'Возможности', useCases: 'Идеи', compare: 'Сравнение', press: 'Пресса', support: 'Поддержка' },
  download: 'Загрузите в App Store',
  downloadShort: 'Загрузить',
  platforms: 'Для iPhone, iPad и Mac',
  ratingLabel: 'Оценка в App Store',
  language: 'Язык',
  footer: { press: 'Пресс-кит', policies: 'Конфиденциальность и условия', support: 'Поддержка', social: 'Помощь и соцсети', madeBy: 'Разработчик: Shayes Apps', track: 'Что можно отслеживать', tools: 'Бесплатные инструменты' },
  notFound: { title: 'Страница не найдена', body: 'Страница, которую вы ищете, перемещена или не существует.', home: 'На главную' },
  breadcrumbHome: 'Главная',
  opening: 'Открываем приложение «Дела»…',
  shared: { title: 'С вами поделились задачами', body: 'Загрузите приложение «Дела», а затем снова нажмите на полученную ссылку, чтобы добавить задачи.', open: 'Открыть в приложении «Дела»' },
};

const zhHans: UiStrings = {
  appName: '重复待办',
  skipToContent: '跳到正文',
  nav: { features: '功能', useCases: '灵感', compare: '对比', press: '媒体', support: '支持' },
  download: '在 App Store 下载',
  downloadShort: '下载',
  platforms: '适用于 iPhone、iPad 和 Mac',
  ratingLabel: 'App Store 评分',
  language: '语言',
  footer: { press: '媒体资料', policies: '隐私政策与使用条款', support: '支持', social: '帮助与社交', madeBy: '开发者：Shayes Apps', track: '可以追踪什么', tools: '免费工具' },
  notFound: { title: '找不到页面', body: '你要找的页面已移动或不存在。', home: '返回首页' },
  breadcrumbHome: '首页',
  opening: '正在打开“重复待办”…',
  shared: { title: '有人与你共享了任务', body: '下载“重复待办”，然后再次轻点你收到的链接即可添加这些任务。', open: '在“重复待办”中打开' },
};

const zhHant: UiStrings = {
  appName: '重複待辦',
  skipToContent: '跳至主要內容',
  nav: { features: '功能', useCases: '靈感', compare: '比較', press: '媒體', support: '支援' },
  download: '在 App Store 下載',
  downloadShort: '下載',
  platforms: '適用於 iPhone、iPad 和 Mac',
  ratingLabel: 'App Store 評分',
  language: '語言',
  footer: { press: '媒體資料', policies: '隱私權政策與使用條款', support: '支援', social: '說明與社群', madeBy: '開發者：Shayes Apps', track: '可以追蹤什麼', tools: '免費工具' },
  notFound: { title: '找不到頁面', body: '你要找的頁面已移動或不存在。', home: '返回首頁' },
  breadcrumbHome: '首頁',
  opening: '正在開啟「重複待辦」…',
  shared: { title: '有人與你共享了任務', body: '下載「重複待辦」，然後再次點一下你收到的連結，即可加入這些任務。', open: '在「重複待辦」中開啟' },
};

export const UI: Record<Locale, UiStrings> = {
  'en-US': en, 'en-GB': en, 'en-AU': en, 'en-CA': en,
  de, es: esMX, 'es-ES': esES, fr, 'fr-CA': fr,
  ja, ko, 'pt-BR': ptBR, 'pt-PT': ptPT, ru, 'zh-Hans': zhHans, 'zh-Hant': zhHant,
};
