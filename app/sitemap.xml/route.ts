import { NextResponse } from 'next/server';
import { cases } from '@/components/cases';
import { SERVICE_IDS } from '@/app/[lang]/services/[serviceId]/metadata';
import { getFlagshipCaseIds } from '@/lib/portfolioCases';
import { buildHreflangXmlLinks } from '@/lib/seo';
import { SEO_LANDING_SLUGS } from '@/lib/seoLandings';
import {
  SITE_PAGE_LASTMOD,
  getCaseStudyLastmod,
  getPageLastmod,
  getPricingLastmod,
  getServiceDetailLastmod,
  getSolutionLastmod,
} from '@/lib/sitemapDates';
import { siteUrl as baseUrl, SITE_LANGUAGES, asSiteLang } from '@/lib/site';

function escapeXml(str: string): string {
  return str
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;');
}

export async function GET() {
  const languages = [...SITE_LANGUAGES];
  const serviceIds = [...SERVICE_IDS];

  const routes: Array<{
    path: string;
    priority: number;
    changeFrequency: string;
    lastmod: string;
    ukOnly?: boolean;
  }> = [
    { path: '', priority: 1.0, changeFrequency: 'daily', lastmod: SITE_PAGE_LASTMOD.home },
    { path: '/about', priority: 0.9, changeFrequency: 'weekly', lastmod: SITE_PAGE_LASTMOD.about },
    { path: '/services', priority: 0.9, changeFrequency: 'weekly', lastmod: SITE_PAGE_LASTMOD.services },
    { path: '/portfolio', priority: 0.9, changeFrequency: 'weekly', lastmod: SITE_PAGE_LASTMOD.portfolio },
    { path: '/contact', priority: 0.8, changeFrequency: 'monthly', lastmod: SITE_PAGE_LASTMOD.contact },
    { path: '/pricing', priority: 0.8, changeFrequency: 'monthly', lastmod: SITE_PAGE_LASTMOD.pricing },
    { path: '/offer', priority: 0.85, changeFrequency: 'weekly', lastmod: SITE_PAGE_LASTMOD.offer },
    { path: '/partnership', priority: 0.85, changeFrequency: 'weekly', lastmod: SITE_PAGE_LASTMOD.partnership },
    { path: '/privacy', priority: 0.3, changeFrequency: 'yearly', lastmod: SITE_PAGE_LASTMOD.legal },
    { path: '/terms', priority: 0.3, changeFrequency: 'yearly', lastmod: SITE_PAGE_LASTMOD.legal },
    { path: '/refund', priority: 0.3, changeFrequency: 'yearly', lastmod: SITE_PAGE_LASTMOD.legal },
  ];

  const lines: string[] = [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml" xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">',
  ];

  function pushAlternates(
    path: string,
    options: { ukOnly?: boolean; langs?: typeof SITE_LANGUAGES[number][] } = {}
  ) {
    const links = buildHreflangXmlLinks(path, options);
    for (const { hreflang, href } of links) {
      lines.push(`    <xhtml:link rel="alternate" hreflang="${hreflang}" href="${escapeXml(href)}" />`);
    }
  }

  for (const route of routes) {
    const langsForRoute = route.ukOnly ? ['uk'] : languages;
    for (const lang of langsForRoute) {
      const url = `${baseUrl}/${lang}${route.path}`;
      const lastmod =
        route.path === '/pricing'
          ? getPricingLastmod(asSiteLang(lang))
          : getPageLastmod(asSiteLang(lang), route.path, route.lastmod);
      lines.push('  <url>');
      lines.push(`    <loc>${escapeXml(url)}</loc>`);
      pushAlternates(route.path, { ukOnly: route.ukOnly });
      lines.push(`    <lastmod>${lastmod}</lastmod>`);
      lines.push(`    <changefreq>${route.changeFrequency}</changefreq>`);
      lines.push(`    <priority>${route.priority}</priority>`);
      lines.push('  </url>');
    }
  }

  for (const lang of languages) {
    for (const serviceId of serviceIds) {
      const url = `${baseUrl}/${lang}/services/${serviceId}`;
      lines.push('  <url>');
      lines.push(`    <loc>${escapeXml(url)}</loc>`);
      pushAlternates(`/services/${serviceId}`);
      lines.push(`    <lastmod>${getServiceDetailLastmod(lang, serviceId)}</lastmod>`);
      lines.push('    <changefreq>weekly</changefreq>');
      lines.push('    <priority>0.85</priority>');
      lines.push('  </url>');
    }
  }

  for (const lang of languages) {
    for (const slug of SEO_LANDING_SLUGS) {
      const url = `${baseUrl}/${lang}/solutions/${slug}`;
      lines.push('  <url>');
      lines.push(`    <loc>${escapeXml(url)}</loc>`);
      pushAlternates(`/solutions/${slug}`);
      lines.push(`    <lastmod>${getSolutionLastmod(lang, slug)}</lastmod>`);
      lines.push('    <changefreq>weekly</changefreq>');
      lines.push('    <priority>0.8</priority>');
      lines.push('  </url>');
    }
  }

  for (const lang of languages) {
    const casesData = cases[lang as keyof typeof cases] || cases.uk;
    // Only flagship case URLs — light cases live on /portfolio (no thin pages)
    const caseIds = getFlagshipCaseIds(lang as 'uk' | 'en' | 'pl' | 'ru');
    for (const caseId of caseIds) {
      const url = `${baseUrl}/${lang}/portfolio/${caseId}`;
      const caseData = (casesData as Record<string, { mainImage?: string }>)[caseId];
      const hreflangLangs = languages.filter((siteLang) =>
        Boolean((cases[siteLang as keyof typeof cases] as Record<string, unknown>)?.[caseId])
      );
      lines.push('  <url>');
      lines.push(`    <loc>${escapeXml(url)}</loc>`);
      pushAlternates(`/portfolio/${caseId}`, {
        langs: hreflangLangs.length > 0 ? hreflangLangs : ['uk'],
      });
      if (caseData?.mainImage) {
        lines.push('    <image:image>');
        lines.push(`      <image:loc>${escapeXml(`${baseUrl}${caseData.mainImage}`)}</image:loc>`);
        lines.push('    </image:image>');
      }
      lines.push(`    <lastmod>${getCaseStudyLastmod(caseId, asSiteLang(lang))}</lastmod>`);
      lines.push('    <changefreq>monthly</changefreq>');
      lines.push('    <priority>0.7</priority>');
      lines.push('  </url>');
    }
  }

  lines.push('</urlset>');
  const xml = lines.join('\n');

  return new NextResponse(xml, {
    headers: {
      'Content-Type': 'application/xml; charset=utf-8',
      'Cache-Control': 'public, max-age=3600, s-maxage=3600',
    },
  });
}
