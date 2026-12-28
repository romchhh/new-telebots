import { allBlogPosts } from '@/lib/blog/posts';
import type { SiteLanguage } from '@/lib/site';

/**
 * Стабільні lastmod для sitemap (не «сьогодні» на кожен білд).
 * Оновлюйте дату сторінки, коли змінюєте її контент/SEO.
 * caseStudy синхронізуйте з CASE_ARTICLE_MODIFIED у lib/seo.ts.
 */
export const SITE_PAGE_LASTMOD = {
  home: '2026-12-27',
  about: '2026-12-27',
  services: '2026-12-27',
  portfolio: '2026-12-26',
  contact: '2026-10-04',
  pricing: '2026-10-04',
  offer: '2026-10-04',
  partnership: '2026-10-29',
  serviceDetail: '2026-12-27',
  solution: '2026-12-28',
  caseStudy: '2026-10-04',
  legal: '2026-08-13',
} as const;

const CHANGED = '2026-12-26';
/** Poprawki polskiej wersji językowej. */
const PL_CHANGED = '2026-12-28';

/** Окремий lastmod для нових/оновлених flagship-кейсів (синхронізуйте з CASE_ARTICLE_MODIFIED у lib/seo.ts). */
const CASE_STUDY_LASTMOD: Partial<Record<string, string>> = {
  'emaro-autocare': '2026-10-04',
  'flavus-capital': '2026-12-26',
  cosmy: CHANGED,
  flixmarket: CHANGED,
  'flix-market': CHANGED,
  'lumen-crm': CHANGED,
  'elf-duck-crm': CHANGED,
};

export function getCaseStudyLastmod(caseId: string, lang?: SiteLanguage): string {
  if (lang === 'pl') return PL_CHANGED;
  return CASE_STUDY_LASTMOD[caseId] ?? SITE_PAGE_LASTMOD.caseStudy;
}

const PL_TEXT_PAGES = new Set(['', '/about', '/services', '/portfolio', '/contact', '/offer', '/partnership', '/terms']);

export function getPageLastmod(lang: SiteLanguage, path: string, fallback: string): string {
  if (lang === 'uk' && path === '') return '2026-12-28';
  return lang === 'pl' && PL_TEXT_PAGES.has(path) ? PL_CHANGED : fallback;
}

export function getPricingLastmod(lang: SiteLanguage): string {
  return '2026-12-28';
}

export function getServiceDetailLastmod(lang: SiteLanguage, serviceId: string): string {
  if (lang === 'pl') return PL_CHANGED;
  if (serviceId === 'chatbots' && lang === 'uk') return '2026-12-28';
  if (serviceId === 'websites' && (lang === 'uk' || lang === 'ru')) return CHANGED;
  if (serviceId === 'design') return CHANGED;
  if (serviceId === 'crm' && lang !== 'uk') return CHANGED;
  return SITE_PAGE_LASTMOD.serviceDetail;
}

export function getSolutionLastmod(lang: SiteLanguage, slug: string): string {
  if (lang === 'pl' && slug !== 'data-parsers') return PL_CHANGED;
  return SITE_PAGE_LASTMOD.solution;
}

export function getBlogIndexLastmod(): string {
  let max = '2025-01-01';
  for (const post of allBlogPosts) {
    const d = post.updatedAt.slice(0, 10);
    if (d > max) max = d;
  }
  return max < CHANGED ? CHANGED : max;
}
