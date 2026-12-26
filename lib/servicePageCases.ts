import type { Language } from '@/components/translations';
import { getPortfolioCards } from '@/lib/portfolioCards';
import type { ServiceId } from '@/app/[lang]/services/[serviceId]/metadata';

export type ServicePageCaseCard = {
  id: string;
  image: string;
  title: string;
  subtitle: string;
  tags: string[];
  highlights: string;
  category: 'websites' | 'chatbots';
};

const WEBSITES_DEFAULT = [
  'flavus-capital',
  'emaro-autocare',
  'flix-market',
  'filo-estate',
  'royal-glow',
  'zavadska',
  'nieznany-piekarz',
  'emvi-digital',
  'toptrendshop',
  'wesauto',
];

const CRM_UK = ['lumen-crm', 'adfocus-crm', 'elf-duck-crm', 'chars-kyiv', 'flix-market', 'carbit'];

function featuredIds(lang: Language, serviceId: ServiceId): string[] {
  if (serviceId === 'crm') {
    return lang === 'uk' ? CRM_UK : ['lumen-crm', 'adfocus-crm', 'elf-duck-crm'];
  }
  if (serviceId === 'design') {
    return ['emaro-autocare', 'royal-glow', 'zavadska', 'dente'];
  }
  if (serviceId === 'apps') {
    return [
      'carbit',
      'flix-market',
      'applum-bot',
      'smart-bodycourse-bot',
      'emaro-autocare',
      'chars-kyiv',
      'toptrendshop',
      'nieznany-piekarz',
    ];
  }
  if (serviceId === 'websites') {
    if (lang === 'pl') return ['emaro-autocare', 'nieznany-piekarz', 'flix-market', 'flavus-capital'];
    if (lang === 'uk' || lang === 'ru') {
      return ['flavus-capital', 'emaro-autocare', 'flix-market', 'filo-estate'];
    }
    return WEBSITES_DEFAULT;
  }
  return [
    'tradeground-bot',
    'applum-bot',
    'smart-bodycourse-bot',
    'dr-tolstikova-bot',
    'vevyne-dating-bot',
    'normalnoauto',
    'journey-zavadska',
    'flixmarket',
  ];
}

function toCaseCard(card: ReturnType<typeof getPortfolioCards>[number]): ServicePageCaseCard {
  return {
    id: card.id,
    image: card.image,
    title: card.title,
    subtitle: card.subtitle,
    tags: card.tags,
    highlights: card.highlights,
    category: card.category,
  };
}

export function getServicePageCases(lang: Language, serviceId: ServiceId): ServicePageCaseCard[] {
  const all = getPortfolioCards(lang);
  const ids = featuredIds(lang, serviceId);
  const byId = new Map(all.map((c) => [c.id, c]));

  const picked: ServicePageCaseCard[] = [];
  const used = new Set<string>();

  for (const id of ids) {
    const card = byId.get(id);
    if (card) {
      picked.push(toCaseCard(card));
      used.add(id);
    }
  }

  const limitTail = serviceId === 'design' || (serviceId === 'crm' && lang !== 'uk');

  if (limitTail) return picked;

  const category = serviceId === 'chatbots' ? 'chatbots' : 'websites';
  for (const card of all) {
    if (used.has(card.id)) continue;
    if (serviceId === 'apps' || (serviceId === 'crm' && lang === 'uk')) {
      if (card.category !== 'websites' && card.category !== 'chatbots') continue;
    } else if (card.category !== category) {
      continue;
    }
    picked.push(toCaseCard(card));
    used.add(card.id);
  }

  return picked;
}
