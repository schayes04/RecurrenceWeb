// Route table: every page key and its URL path in each locale.
// Latin-script locales get translated slugs; ar, el, he, hi, ja, ko, ru, th, uk and zh use the English
// slugs so links stay readable when shared (Google indexes either form).

import { LOCALES, DEFAULT_LOCALE, localeInfo, type Locale } from './locales';

export const USE_CASES = ['chores', 'bills', 'pets', 'home-maintenance', 'car-maintenance', 'plants', 'self-care', 'family'] as const;
export type UseCaseId = (typeof USE_CASES)[number];

export const COMPETITORS = ['apple-reminders', 'todoist', 'tody'] as const;
export type CompetitorId = (typeof COMPETITORS)[number];

export const TOOLS = ['how-often', 'next-due'] as const;
export type ToolId = (typeof TOOLS)[number];

export type PageKey =
  | 'home' | 'features' | 'support' | 'policies'
  | 'use-cases' | `use-case/${UseCaseId}`
  | 'compare' | `compare/${CompetitorId}`
  | `tool/${ToolId}`;

export const PAGE_KEYS: PageKey[] = [
  'home', 'features',
  'use-cases', ...USE_CASES.map((id) => `use-case/${id}` as PageKey),
  'compare', ...COMPETITORS.map((id) => `compare/${id}` as PageKey),
  ...TOOLS.map((id) => `tool/${id}` as PageKey),
  'support', 'policies',
];

type Section = 'features' | 'use-cases' | 'compare' | 'support';

interface SlugSet {
  section: Record<Section, string>;
  useCase: Record<UseCaseId, string>;
  /** Tools sit at the top level, e.g. /how-often/. */
  tool: Record<ToolId, string>;
}

const EN: SlugSet = {
  section: { features: 'features', 'use-cases': 'ideas', compare: 'compare', support: 'support' },
  useCase: { chores: 'chores', bills: 'bills', pets: 'pet-care', 'home-maintenance': 'home-maintenance', 'car-maintenance': 'car-maintenance', plants: 'plants', 'self-care': 'self-care', family: 'family' },
  tool: { 'how-often': 'how-often', 'next-due': 'next-due-date-calculator' },
};

const DE: SlugSet = {
  section: { features: 'funktionen', 'use-cases': 'ideen', compare: 'vergleich', support: 'support' },
  useCase: { chores: 'haushalt', bills: 'rechnungen', pets: 'haustiere', 'home-maintenance': 'hauswartung', 'car-maintenance': 'autowartung', plants: 'pflanzen', 'self-care': 'selbstfuersorge', family: 'familie' },
  tool: { 'how-often': 'wie-oft', 'next-due': 'faelligkeitsrechner' },
};

const ES: SlugSet = {
  section: { features: 'funciones', 'use-cases': 'ideas', compare: 'comparar', support: 'soporte' },
  useCase: { chores: 'tareas-del-hogar', bills: 'pagos', pets: 'mascotas', 'home-maintenance': 'mantenimiento-del-hogar', 'car-maintenance': 'mantenimiento-del-coche', plants: 'plantas', 'self-care': 'autocuidado', family: 'familia' },
  tool: { 'how-often': 'cada-cuanto', 'next-due': 'calculadora-de-fechas' },
};

const ES_MX: SlugSet = { ...ES, useCase: { ...ES.useCase, chores: 'quehaceres', 'car-maintenance': 'mantenimiento-del-auto' } };

const FR: SlugSet = {
  section: { features: 'fonctionnalites', 'use-cases': 'idees', compare: 'comparer', support: 'assistance' },
  useCase: { chores: 'taches-menageres', bills: 'factures', pets: 'animaux', 'home-maintenance': 'entretien-maison', 'car-maintenance': 'entretien-voiture', plants: 'plantes', 'self-care': 'bien-etre', family: 'famille' },
  tool: { 'how-often': 'a-quelle-frequence', 'next-due': 'calculateur-de-date' },
};

const PT_BR: SlugSet = {
  section: { features: 'recursos', 'use-cases': 'ideias', compare: 'comparar', support: 'suporte' },
  useCase: { chores: 'tarefas-domesticas', bills: 'contas', pets: 'pets', 'home-maintenance': 'manutencao-da-casa', 'car-maintenance': 'manutencao-do-carro', plants: 'plantas', 'self-care': 'autocuidado', family: 'familia' },
  tool: { 'how-often': 'com-que-frequencia', 'next-due': 'calculadora-de-datas' },
};

const PT_PT: SlugSet = {
  section: { ...PT_BR.section, features: 'funcionalidades', support: 'apoio' },
  useCase: { ...PT_BR.useCase, chores: 'lides-domesticas', pets: 'animais', 'home-maintenance': 'manutencao-de-casa', 'car-maintenance': 'manutencao-automovel' },
  tool: PT_BR.tool,
};

const IT: SlugSet = {
  section: { features: 'funzionalita', 'use-cases': 'idee', compare: 'confronto', support: 'assistenza' },
  useCase: { chores: 'faccende-domestiche', bills: 'bollette', pets: 'animali', 'home-maintenance': 'manutenzione-casa', 'car-maintenance': 'manutenzione-auto', plants: 'piante', 'self-care': 'cura-di-se', family: 'famiglia' },
  tool: { 'how-often': 'ogni-quanto', 'next-due': 'calcolatore-scadenze' },
};

const NL: SlugSet = {
  section: { features: 'functies', 'use-cases': 'ideeen', compare: 'vergelijken', support: 'support' },
  useCase: { chores: 'huishouden', bills: 'rekeningen', pets: 'huisdieren', 'home-maintenance': 'onderhoud-huis', 'car-maintenance': 'auto-onderhoud', plants: 'planten', 'self-care': 'zelfzorg', family: 'gezin' },
  tool: { 'how-often': 'hoe-vaak', 'next-due': 'vervaldatum-berekenen' },
};

const PL: SlugSet = {
  section: { features: 'funkcje', 'use-cases': 'pomysly', compare: 'porownanie', support: 'pomoc' },
  useCase: { chores: 'obowiazki-domowe', bills: 'rachunki', pets: 'zwierzeta', 'home-maintenance': 'utrzymanie-domu', 'car-maintenance': 'serwis-samochodu', plants: 'rosliny', 'self-care': 'dbanie-o-siebie', family: 'rodzina' },
  tool: { 'how-often': 'jak-czesto', 'next-due': 'kalkulator-terminow' },
};

const TR: SlugSet = {
  section: { features: 'ozellikler', 'use-cases': 'fikirler', compare: 'karsilastirma', support: 'destek' },
  useCase: { chores: 'ev-isleri', bills: 'faturalar', pets: 'evcil-hayvanlar', 'home-maintenance': 'ev-bakimi', 'car-maintenance': 'arac-bakimi', plants: 'bitkiler', 'self-care': 'oz-bakim', family: 'aile' },
  tool: { 'how-often': 'ne-siklikla', 'next-due': 'tarih-hesaplama' },
};

const SV: SlugSet = {
  section: { features: 'funktioner', 'use-cases': 'ideer', compare: 'jamfor', support: 'support' },
  useCase: { chores: 'hushallssysslor', bills: 'rakningar', pets: 'husdjur', 'home-maintenance': 'hemunderhall', 'car-maintenance': 'bilunderhall', plants: 'vaxter', 'self-care': 'egenvard', family: 'familj' },
  tool: { 'how-often': 'hur-ofta', 'next-due': 'datumraknare' },
};

const DA: SlugSet = {
  section: { features: 'funktioner', 'use-cases': 'ideer', compare: 'sammenlign', support: 'support' },
  useCase: { chores: 'husarbejde', bills: 'regninger', pets: 'kaeledyr', 'home-maintenance': 'boligvedligeholdelse', 'car-maintenance': 'bilvedligeholdelse', plants: 'planter', 'self-care': 'egenomsorg', family: 'familie' },
  tool: { 'how-often': 'hvor-ofte', 'next-due': 'datoberegner' },
};

const NB: SlugSet = {
  section: { features: 'funksjoner', 'use-cases': 'ideer', compare: 'sammenlign', support: 'support' },
  useCase: { chores: 'husarbeid', bills: 'regninger', pets: 'kjaeledyr', 'home-maintenance': 'husvedlikehold', 'car-maintenance': 'bilvedlikehold', plants: 'planter', 'self-care': 'egenomsorg', family: 'familie' },
  tool: { 'how-often': 'hvor-ofte', 'next-due': 'datokalkulator' },
};

const CA: SlugSet = {
  section: { features: 'funcions', 'use-cases': 'idees', compare: 'comparar', support: 'suport' },
  useCase: { chores: 'tasques-de-casa', bills: 'factures', pets: 'mascotes', 'home-maintenance': 'manteniment-de-casa', 'car-maintenance': 'manteniment-del-cotxe', plants: 'plantes', 'self-care': 'autocura', family: 'familia' },
  tool: { 'how-often': 'cada-quant', 'next-due': 'calculadora-de-dates' },
};

const CS: SlugSet = {
  section: { features: 'funkce', 'use-cases': 'napady', compare: 'srovnani', support: 'podpora' },
  useCase: { chores: 'domaci-prace', bills: 'platby', pets: 'mazlicci', 'home-maintenance': 'udrzba-domu', 'car-maintenance': 'udrzba-auta', plants: 'rostliny', 'self-care': 'pece-o-sebe', family: 'rodina' },
  tool: { 'how-often': 'jak-casto', 'next-due': 'kalkulacka-terminu' },
};

const FI: SlugSet = {
  section: { features: 'ominaisuudet', 'use-cases': 'ideat', compare: 'vertailu', support: 'tuki' },
  useCase: { chores: 'kotityot', bills: 'laskut', pets: 'lemmikit', 'home-maintenance': 'kodin-huolto', 'car-maintenance': 'auton-huolto', plants: 'kasvit', 'self-care': 'itsestaan-huolehtiminen', family: 'perhe' },
  tool: { 'how-often': 'kuinka-usein', 'next-due': 'paivamaaralaskuri' },
};

const FIL: SlugSet = {
  section: { features: 'mga-feature', 'use-cases': 'mga-ideya', compare: 'paghahambing', support: 'suporta' },
  useCase: { chores: 'gawaing-bahay', bills: 'mga-bayarin', pets: 'alagang-hayop', 'home-maintenance': 'pagpapanatili-ng-bahay', 'car-maintenance': 'pagpapanatili-ng-sasakyan', plants: 'halaman', 'self-care': 'pangangalaga-sa-sarili', family: 'pamilya' },
  tool: { 'how-often': 'gaano-kadalas', 'next-due': 'kalkulador-ng-petsa' },
};

const HU: SlugSet = {
  section: { features: 'funkciok', 'use-cases': 'otletek', compare: 'osszehasonlitas', support: 'tamogatas' },
  useCase: { chores: 'hazimunka', bills: 'szamlak', pets: 'haziallatok', 'home-maintenance': 'otthon-karbantartas', 'car-maintenance': 'auto-karbantartas', plants: 'novenyek', 'self-care': 'ontodondoskodas', family: 'csalad' },
  tool: { 'how-often': 'milyen-gyakran', 'next-due': 'datumkalkulator' },
};

const ID: SlugSet = {
  section: { features: 'fitur', 'use-cases': 'ide', compare: 'bandingkan', support: 'dukungan' },
  useCase: { chores: 'pekerjaan-rumah', bills: 'tagihan', pets: 'hewan-peliharaan', 'home-maintenance': 'perawatan-rumah', 'car-maintenance': 'perawatan-mobil', plants: 'tanaman', 'self-care': 'perawatan-diri', family: 'keluarga' },
  tool: { 'how-often': 'seberapa-sering', 'next-due': 'kalkulator-tanggal' },
};

const MS: SlugSet = {
  section: { features: 'ciri', 'use-cases': 'idea', compare: 'bandingkan', support: 'sokongan' },
  useCase: { chores: 'kerja-rumah', bills: 'bil', pets: 'haiwan-peliharaan', 'home-maintenance': 'penyelenggaraan-rumah', 'car-maintenance': 'penyelenggaraan-kereta', plants: 'tumbuhan', 'self-care': 'penjagaan-diri', family: 'keluarga' },
  tool: { 'how-often': 'berapa-kerap', 'next-due': 'kalkulator-tarikh' },
};

const RO: SlugSet = {
  section: { features: 'functii', 'use-cases': 'idei', compare: 'comparatie', support: 'asistenta' },
  useCase: { chores: 'treburi-casnice', bills: 'facturi', pets: 'animale', 'home-maintenance': 'intretinerea-casei', 'car-maintenance': 'intretinerea-masinii', plants: 'plante', 'self-care': 'ingrijire-personala', family: 'familie' },
  tool: { 'how-often': 'cat-de-des', 'next-due': 'calculator-de-date' },
};

const SK: SlugSet = {
  section: { features: 'funkcie', 'use-cases': 'napady', compare: 'porovnanie', support: 'podpora' },
  useCase: { chores: 'domace-prace', bills: 'platby', pets: 'zvierata', 'home-maintenance': 'udrzba-domu', 'car-maintenance': 'udrzba-auta', plants: 'rastliny', 'self-care': 'starostlivost-o-seba', family: 'rodina' },
  tool: { 'how-often': 'ako-casto', 'next-due': 'kalkulacka-terminov' },
};

const VI: SlugSet = {
  section: { features: 'tinh-nang', 'use-cases': 'y-tuong', compare: 'so-sanh', support: 'ho-tro' },
  useCase: { chores: 'viec-nha', bills: 'hoa-don', pets: 'thu-cung', 'home-maintenance': 'bao-tri-nha', 'car-maintenance': 'bao-duong-xe', plants: 'cay-trong', 'self-care': 'cham-soc-ban-than', family: 'gia-dinh' },
  tool: { 'how-often': 'bao-lau-mot-lan', 'next-due': 'tinh-ngay-den-han' },
};

const SLUGS: Record<Locale, SlugSet> = {
  'en-US': EN, 'en-GB': EN, 'en-AU': EN, 'en-CA': EN,
  de: DE, es: ES_MX, 'es-ES': ES, fr: FR, 'fr-CA': FR,
  ja: EN, ko: EN, ru: EN, 'zh-Hans': EN, 'zh-Hant': EN, 'zh-HK': EN,
  'pt-BR': PT_BR, 'pt-PT': PT_PT,
  da: DA, it: IT, nb: NB, nl: NL, pl: PL, sv: SV, tr: TR,
  ca: CA, cs: CS, fi: FI, fil: FIL, hu: HU, id: ID, ms: MS, ro: RO, sk: SK, vi: VI,
  ar: EN, el: EN, he: EN, hi: EN, th: EN, uk: EN,
};

/** Path segments (no locale prefix) for a page in a locale. */
const segments = (key: PageKey, locale: Locale): string[] => {
  const s = SLUGS[locale];
  if (key === 'home') return [];
  if (key === 'policies') return ['policies'];
  if (key.startsWith('use-case/')) return [s.section['use-cases'], s.useCase[key.slice(9) as UseCaseId]];
  if (key.startsWith('compare/')) return [s.section.compare, key.slice(8)];
  if (key.startsWith('tool/')) return [s.tool[key.slice(5) as ToolId]];
  return [s.section[key as Section]];
};

/** Pages built only in English. Every locale links to the English page. */
const ENGLISH_ONLY: PageKey[] = ['policies'];

/** Whether a page is built in a locale at all. */
export const isBuilt = (key: PageKey, locale: Locale): boolean =>
  !ENGLISH_ONLY.includes(key) || locale === DEFAULT_LOCALE;

/** Site-relative URL with leading and trailing slash, e.g. /de/preise/. */
export const pathFor = (key: PageKey, locale: Locale): string => {
  if (!isBuilt(key, locale)) return pathFor(key, DEFAULT_LOCALE);
  const parts = [localeInfo(locale).prefix, ...segments(key, locale)].filter(Boolean);
  return parts.length ? `/${parts.join('/')}/` : '/';
};

/** Every (locale, key) pair the site builds. */
export const allRoutes = () =>
  LOCALES.flatMap(({ code }) =>
    PAGE_KEYS.filter((key) => isBuilt(key, code)).map((key) => ({ locale: code, key, path: pathFor(key, code) })));
