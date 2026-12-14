// Route table: every page key and its URL path in each locale.
// Latin-script locales get translated slugs; ja, ko, ru and zh use the English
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

const SLUGS: Record<Locale, SlugSet> = {
  'en-US': EN, 'en-GB': EN, 'en-AU': EN, 'en-CA': EN,
  de: DE, es: ES_MX, 'es-ES': ES, fr: FR, 'fr-CA': FR,
  ja: EN, ko: EN, ru: EN, 'zh-Hans': EN, 'zh-Hant': EN,
  'pt-BR': PT_BR, 'pt-PT': PT_PT,
  da: DA, it: IT, nb: NB, nl: NL, pl: PL, sv: SV, tr: TR,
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
