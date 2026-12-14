// The site locales: one per app localization (Localizable.xcstrings), plus the
// languages Countdowns' site has that the app doesn't speak yet (appInEnglish).
// `prefix` is the URL prefix ('' = site root). `hreflang` lists every code the
// locale's pages are announced under; the first is the primary one.

export type Locale =
  | 'en-US' | 'en-GB' | 'en-AU' | 'en-CA'
  | 'ar' | 'ca' | 'cs' | 'da' | 'de' | 'el' | 'es' | 'es-ES' | 'fi' | 'fil' | 'fr' | 'fr-CA'
  | 'he' | 'hi' | 'hu' | 'id' | 'it' | 'ja' | 'ko' | 'ms' | 'nb' | 'nl' | 'pl' | 'pt-BR' | 'pt-PT'
  | 'ro' | 'ru' | 'sk' | 'sv' | 'th' | 'tr' | 'uk' | 'vi' | 'zh-Hans' | 'zh-Hant';

export interface LocaleInfo {
  code: Locale;
  /** URL prefix without slashes; '' for the root locale. */
  prefix: string;
  /** Value for <html lang>. */
  htmlLang: string;
  /** hreflang codes; the first is primary. */
  hreflang: string[];
  /** Name of the language in itself, for the language menu. */
  name: string;
  /** App Store storefront (two-letter country code). */
  storefront: string;
  /** Apple's official badge file in src/assets/app-store-badges/{black,white}/. */
  badge: string;
  /** Optional App Store `l` parameter, for storefronts with several languages. */
  storeLang?: string;
  /** Open Graph locale. */
  ogLocale: string;
  /** Script family, for font selection. latin-ext needs Inter's Latin Extended file too (ł, ş, ğ).
   * arabic, hebrew, thai and devanagari use system fonts (Inter doesn't cover them). */
  script: 'latin' | 'latin-ext' | 'vietnamese' | 'cyrillic' | 'greek' | 'cjk' | 'arabic' | 'hebrew' | 'thai' | 'devanagari';
  /** Right-to-left languages. */
  rtl?: boolean;
  /** The app isn't localized in this language yet: it's called Recurrence and runs in English. */
  appInEnglish?: boolean;
}

export const DEFAULT_LOCALE: Locale = 'en-US';

export const LOCALES: LocaleInfo[] = [
  { code: 'en-US', prefix: '', htmlLang: 'en-US', hreflang: ['en-US', 'en'], name: 'English (US)', storefront: 'us', badge: 'en-us', ogLocale: 'en_US', script: 'latin' },
  { code: 'en-GB', prefix: 'en-gb', htmlLang: 'en-GB', hreflang: ['en-GB'], name: 'English (UK)', storefront: 'gb', badge: 'en-us', ogLocale: 'en_GB', script: 'latin' },
  { code: 'en-AU', prefix: 'en-au', htmlLang: 'en-AU', hreflang: ['en-AU'], name: 'English (Australia)', storefront: 'au', badge: 'en-us', ogLocale: 'en_AU', script: 'latin' },
  { code: 'en-CA', prefix: 'en-ca', htmlLang: 'en-CA', hreflang: ['en-CA'], name: 'English (Canada)', storefront: 'ca', badge: 'en-us', ogLocale: 'en_CA', script: 'latin' },
  { code: 'ar', prefix: 'ar', htmlLang: 'ar', hreflang: ['ar'], name: 'العربية', storefront: 'sa', badge: 'ar-ar', ogLocale: 'ar_AR', script: 'arabic', rtl: true, appInEnglish: true },
  { code: 'ca', prefix: 'ca', htmlLang: 'ca', hreflang: ['ca'], name: 'Català', storefront: 'es', badge: 'ca-es', ogLocale: 'ca_ES', script: 'latin', appInEnglish: true },
  { code: 'cs', prefix: 'cs', htmlLang: 'cs', hreflang: ['cs'], name: 'Čeština', storefront: 'cz', badge: 'cs-cz', ogLocale: 'cs_CZ', script: 'latin-ext', appInEnglish: true },
  { code: 'da', prefix: 'da', htmlLang: 'da', hreflang: ['da'], name: 'Dansk', storefront: 'dk', badge: 'da-dk', ogLocale: 'da_DK', script: 'latin' },
  { code: 'de', prefix: 'de', htmlLang: 'de', hreflang: ['de'], name: 'Deutsch', storefront: 'de', badge: 'de-de', ogLocale: 'de_DE', script: 'latin' },
  { code: 'el', prefix: 'el', htmlLang: 'el', hreflang: ['el'], name: 'Ελληνικά', storefront: 'gr', badge: 'el-gr', ogLocale: 'el_GR', script: 'greek', appInEnglish: true },
  { code: 'es', prefix: 'es', htmlLang: 'es', hreflang: ['es', 'es-MX'], name: 'Español (Latinoamérica)', storefront: 'mx', badge: 'es-mx', ogLocale: 'es_MX', script: 'latin' },
  { code: 'es-ES', prefix: 'es-es', htmlLang: 'es-ES', hreflang: ['es-ES'], name: 'Español (España)', storefront: 'es', badge: 'es-es', ogLocale: 'es_ES', script: 'latin' },
  { code: 'fi', prefix: 'fi', htmlLang: 'fi', hreflang: ['fi'], name: 'Suomi', storefront: 'fi', badge: 'fi-fi', ogLocale: 'fi_FI', script: 'latin', appInEnglish: true },
  { code: 'fil', prefix: 'fil', htmlLang: 'fil', hreflang: ['fil'], name: 'Filipino', storefront: 'ph', badge: 'tl-ph', ogLocale: 'tl_PH', script: 'latin', appInEnglish: true },
  { code: 'fr', prefix: 'fr', htmlLang: 'fr', hreflang: ['fr', 'fr-FR'], name: 'Français', storefront: 'fr', badge: 'fr-fr', ogLocale: 'fr_FR', script: 'latin' },
  { code: 'fr-CA', prefix: 'fr-ca', htmlLang: 'fr-CA', hreflang: ['fr-CA'], name: 'Français (Canada)', storefront: 'ca', storeLang: 'fr-CA', badge: 'fr-fr', ogLocale: 'fr_CA', script: 'latin' },
  { code: 'he', prefix: 'he', htmlLang: 'he', hreflang: ['he'], name: 'עברית', storefront: 'il', badge: 'he-il', ogLocale: 'he_IL', script: 'hebrew', rtl: true, appInEnglish: true },
  { code: 'hi', prefix: 'hi', htmlLang: 'hi', hreflang: ['hi'], name: 'हिन्दी', storefront: 'in', badge: 'hi-in', ogLocale: 'hi_IN', script: 'devanagari', appInEnglish: true },
  { code: 'hu', prefix: 'hu', htmlLang: 'hu', hreflang: ['hu'], name: 'Magyar', storefront: 'hu', badge: 'hu-hu', ogLocale: 'hu_HU', script: 'latin-ext', appInEnglish: true },
  { code: 'id', prefix: 'id', htmlLang: 'id', hreflang: ['id'], name: 'Bahasa Indonesia', storefront: 'id', badge: 'id-id', ogLocale: 'id_ID', script: 'latin', appInEnglish: true },
  { code: 'it', prefix: 'it', htmlLang: 'it', hreflang: ['it'], name: 'Italiano', storefront: 'it', badge: 'it-it', ogLocale: 'it_IT', script: 'latin' },
  { code: 'ja', prefix: 'ja', htmlLang: 'ja', hreflang: ['ja'], name: '日本語', storefront: 'jp', badge: 'ja-jp', ogLocale: 'ja_JP', script: 'cjk' },
  { code: 'ko', prefix: 'ko', htmlLang: 'ko', hreflang: ['ko'], name: '한국어', storefront: 'kr', badge: 'ko-kr', ogLocale: 'ko_KR', script: 'cjk' },
  { code: 'ms', prefix: 'ms', htmlLang: 'ms', hreflang: ['ms'], name: 'Bahasa Melayu', storefront: 'my', badge: 'ms-my', ogLocale: 'ms_MY', script: 'latin', appInEnglish: true },
  { code: 'nl', prefix: 'nl', htmlLang: 'nl', hreflang: ['nl'], name: 'Nederlands', storefront: 'nl', badge: 'nl-nl', ogLocale: 'nl_NL', script: 'latin' },
  { code: 'nb', prefix: 'nb', htmlLang: 'nb', hreflang: ['nb', 'no'], name: 'Norsk', storefront: 'no', badge: 'no-no', ogLocale: 'nb_NO', script: 'latin' },
  { code: 'pl', prefix: 'pl', htmlLang: 'pl', hreflang: ['pl'], name: 'Polski', storefront: 'pl', badge: 'pl-pl', ogLocale: 'pl_PL', script: 'latin-ext' },
  { code: 'pt-BR', prefix: 'pt-br', htmlLang: 'pt-BR', hreflang: ['pt', 'pt-BR'], name: 'Português (Brasil)', storefront: 'br', badge: 'pt-br', ogLocale: 'pt_BR', script: 'latin' },
  { code: 'pt-PT', prefix: 'pt-pt', htmlLang: 'pt-PT', hreflang: ['pt-PT'], name: 'Português (Portugal)', storefront: 'pt', badge: 'pt-pt', ogLocale: 'pt_PT', script: 'latin' },
  { code: 'ro', prefix: 'ro', htmlLang: 'ro', hreflang: ['ro'], name: 'Română', storefront: 'ro', badge: 'ro-ro', ogLocale: 'ro_RO', script: 'latin-ext', appInEnglish: true },
  { code: 'ru', prefix: 'ru', htmlLang: 'ru', hreflang: ['ru'], name: 'Русский', storefront: 'ru', badge: 'ru-ru', ogLocale: 'ru_RU', script: 'cyrillic' },
  { code: 'sk', prefix: 'sk', htmlLang: 'sk', hreflang: ['sk'], name: 'Slovenčina', storefront: 'sk', badge: 'sk-sk', ogLocale: 'sk_SK', script: 'latin-ext', appInEnglish: true },
  { code: 'sv', prefix: 'sv', htmlLang: 'sv', hreflang: ['sv'], name: 'Svenska', storefront: 'se', badge: 'sv-se', ogLocale: 'sv_SE', script: 'latin' },
  { code: 'th', prefix: 'th', htmlLang: 'th', hreflang: ['th'], name: 'ไทย', storefront: 'th', badge: 'th-th', ogLocale: 'th_TH', script: 'thai', appInEnglish: true },
  { code: 'tr', prefix: 'tr', htmlLang: 'tr', hreflang: ['tr'], name: 'Türkçe', storefront: 'tr', badge: 'tr-tr', ogLocale: 'tr_TR', script: 'latin-ext' },
  { code: 'uk', prefix: 'uk', htmlLang: 'uk', hreflang: ['uk'], name: 'Українська', storefront: 'ua', badge: 'uk-ua', ogLocale: 'uk_UA', script: 'cyrillic', appInEnglish: true },
  { code: 'vi', prefix: 'vi', htmlLang: 'vi', hreflang: ['vi'], name: 'Tiếng Việt', storefront: 'vn', badge: 'vi-vn', ogLocale: 'vi_VN', script: 'vietnamese', appInEnglish: true },
  { code: 'zh-Hans', prefix: 'zh-hans', htmlLang: 'zh-Hans', hreflang: ['zh-Hans'], name: '简体中文', storefront: 'cn', badge: 'zh-cn', ogLocale: 'zh_CN', script: 'cjk' },
  { code: 'zh-Hant', prefix: 'zh-hant', htmlLang: 'zh-Hant', hreflang: ['zh-Hant'], name: '繁體中文', storefront: 'tw', badge: 'zh-tw', ogLocale: 'zh_TW', script: 'cjk' },
];

export const localeInfo = (code: Locale): LocaleInfo => {
  const info = LOCALES.find((l) => l.code === code);
  if (!info) throw new Error(`Unknown locale ${code}`);
  return info;
};

const APP_ID = '1494977084';

/** App Store product page for a locale's storefront. */
export const appStoreUrl = (code: Locale): string => {
  const { storefront, storeLang } = localeInfo(code);
  const url = `https://apps.apple.com/${storefront}/app/recurrence-recurring-tasks/id${APP_ID}`;
  return storeLang ? `${url}?l=${storeLang}` : url;
};

export const APP_STORE_ID = APP_ID;
