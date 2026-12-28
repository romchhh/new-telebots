import Image from 'next/image';
import Link from 'next/link';
import Breadcrumbs from '@/components/Breadcrumbs';
import ContactFormSection from '@/components/ContactFormSection';
import FaqAccordion from '@/components/FaqAccordion';
import FullBleedHeroImage from '@/components/FullBleedHeroImage';
import LinkedText from '@/components/LinkedText';
import OrderCtaPill from '@/components/OrderCtaPill';
import PageHeroOverview from '@/components/PageHeroOverview';
import PortfolioShowcaseScroller from '@/components/PortfolioShowcaseScroller';
import ServiceHomeCard from '@/components/ServiceHomeCard';
import ServicePrincipleKey from '@/components/ServicePrincipleKey';
import ServiceSplitSection from '@/components/ServiceSplitSection';
import SiteCtaBand from '@/components/SiteCtaBand';
import StructuredData from '@/components/StructuredData';
import { translations, type Language } from '@/components/translations';
import { BREADCRUMB_HOME, BREADCRUMB_SERVICES } from '@/lib/breadcrumbLabels';
import { siteUrl } from '@/lib/site';
import { SITE_INNER_WIDE, SITE_PX } from '@/lib/siteLayout';
import { RADIUS_PILL, RADIUS_SHELL, SITE_SECTION_Y } from '@/lib/siteUi';
import {
  SEO_LANDING_MEDIA,
  SEO_LANDING_RELATED_SERVICE,
  getSeoLanding,
  type SeoLandingSlug,
} from '@/lib/seoLandings';
import { getPortfolioCards } from '@/lib/portfolioCards';
import { getIncludedForService } from '@/lib/seoLandings/includedCopy';

const display = { fontFamily: 'var(--font-display)' };
const sans = { fontFamily: 'var(--font-sans)' };
const montserrat = { fontFamily: 'var(--font-montserrat)' };
const cardGrid = 'grid w-full min-w-0 grid-cols-2 gap-3 sm:gap-5 lg:gap-6';

type RelatedLink = { href: string; label: string };

function relatedLinks(lang: Language, slug: SeoLandingSlug, relatedHref: string, page: {
  relatedServiceLabel: string;
  pricingLabel: string;
  contactLabel: string;
}): RelatedLink[] {
  const links: RelatedLink[] = [
    { href: relatedHref, label: page.relatedServiceLabel },
    { href: `/${lang}/pricing`, label: page.pricingLabel },
    { href: `/${lang}/contact`, label: page.contactLabel },
  ];

  if (lang === 'uk' && (slug === 'telegram-bots' || slug === 'chatbots-buy' || slug === 'ai-chatbots')) {
    links.push(
      { href: '/uk/blog/telegram-bot-dlya-biznesu-2026', label: 'Telegram-бот для бізнесу 2026' },
      { href: '/uk/blog/skilky-koshtuye-telegram-bot', label: 'Скільки коштує Telegram-бот' },
      { href: '/uk/blog/integratsiya-telegram-botiv', label: 'Інтеграція Telegram-ботів' },
      { href: '/uk/blog/bezpeka-telegram-botiv', label: 'Безпека Telegram-ботів' }
    );
  }

  const websiteIntent =
    slug === 'landing-pages' ||
    slug === 'online-stores' ||
    slug === 'website-development-price' ||
    slug === 'landing-page-price' ||
    slug === 'online-store-price';

  if (lang === 'uk' && websiteIntent) {
    links.push(
      { href: '/uk/blog/skilky-koshtuye-sayt', label: 'Скільки коштує сайт' },
      { href: '/uk/blog/suchasni-veb-sajty-rozrobka', label: 'Розробка сучасних веб-сайтів' }
    );
  }

  if (websiteIntent && slug !== 'website-development-price') {
    links.push({
      href: `/${lang}/solutions/website-development-price`,
      label:
        lang === 'en'
          ? 'Website development price'
          : lang === 'pl'
            ? 'Cena strony www'
            : lang === 'ru'
              ? 'Разработка сайта цена'
              : 'Розробка сайту ціна',
    });
  }
  if (websiteIntent && slug !== 'landing-page-price') {
    links.push({
      href: `/${lang}/solutions/landing-page-price`,
      label:
        lang === 'en'
          ? 'Landing page cost'
          : lang === 'pl'
            ? 'Koszt landing page'
            : lang === 'ru'
              ? 'Сколько стоит лендинг'
              : 'Скільки коштує лендинг',
    });
  }
  if (websiteIntent && slug !== 'online-store-price') {
    links.push({
      href: `/${lang}/solutions/online-store-price`,
      label:
        lang === 'en'
          ? 'Online store price'
          : lang === 'pl'
            ? 'Cena sklepu online'
            : lang === 'ru'
              ? 'Цена интернет-магазина'
              : 'Ціна інтернет-магазину',
    });
  }

  if (websiteIntent) {
    links.push({
      href: `/${lang}/services/design`,
      label:
        lang === 'en' ? 'Design and UI/UX' : lang === 'pl' ? 'Projektowanie UI/UX' : lang === 'ru' ? 'Дизайн и UI/UX' : 'Дизайн і UI/UX',
    });
  } else if (SEO_LANDING_RELATED_SERVICE[slug] === 'chatbots') {
    links.push({
      href: `/${lang}/services/crm`,
      label: lang === 'en' ? 'CRM systems' : lang === 'pl' ? 'Systemy CRM' : lang === 'ru' ? 'CRM-системы' : 'CRM-системи',
    });
  }

  if (lang === 'uk' && slug === 'data-parsers') {
    links.push({ href: '/uk/blog/parsing-danyh-telegram-bot', label: 'Парсинг даних через Telegram-ботів' });
  }
  if (slug !== 'telegram-bots') {
    links.push({
      href: `/${lang}/solutions/telegram-bots`,
      label: lang === 'en' ? 'Telegram bots' : lang === 'pl' ? 'Boty Telegram' : lang === 'ru' ? 'Telegram-боты' : 'Telegram-боти',
    });
  }
  if (slug !== 'chatbots-buy') {
    links.push({
      href: `/${lang}/solutions/chatbots-buy`,
      label: lang === 'en' ? 'Buy chatbots' : lang === 'pl' ? 'Kup chatbota' : lang === 'ru' ? 'Чат-боты купить' : 'Чат-боти купити',
    });
  }

  return links;
}

export default function SeoSolutionPage({
  lang,
  slug,
}: {
  lang: Language;
  slug: SeoLandingSlug;
}) {
  const page = getSeoLanding(lang, slug);
  if (!page) return null;

  const relatedService = SEO_LANDING_RELATED_SERVICE[slug];
  const included = getIncludedForService(lang, relatedService);
  const deliverablesTitle = included?.title ?? page.deliverablesTitle;
  const deliverablesLead = included?.lead;
  const deliverables = included?.items ?? page.deliverables;
  const t = translations[lang];

  const media = SEO_LANDING_MEDIA[slug];
  const pageUrl = `${siteUrl}/${lang}/solutions/${slug}`;
  const relatedHref = relatedService ? `/${lang}/services/${relatedService}` : `/${lang}/services`;
  const heroLead = page.intro;
  const overview = page.lead || page.intro;

  const portfolioById = new Map(getPortfolioCards(lang).map((card) => [card.id, card]));
  const showcaseCards = media.caseIds
    .map((id) => portfolioById.get(id))
    .filter((card): card is NonNullable<typeof card> => Boolean(card));
  const extraLinks = relatedLinks(lang, slug, relatedHref, page);

  const breadcrumbs = [
    { name: BREADCRUMB_HOME[lang], url: `/${lang}` },
    { name: BREADCRUMB_SERVICES[lang], url: `/${lang}/services` },
    { name: page.breadcrumbLabel, url: `/${lang}/solutions/${slug}` },
  ];

  return (
    <>
      <StructuredData type="organization" lang={lang} />
      <StructuredData type="localBusiness" lang={lang} />
      <StructuredData type="breadcrumb" lang={lang} breadcrumbs={breadcrumbs} />
      <StructuredData
        type="service"
        lang={lang}
        serviceName={page.h1}
        serviceDescription={page.metaDescription}
        serviceUrl={pageUrl}
      />
      <StructuredData type="faq" lang={lang} faqs={page.faq} />

      <main id="main-content">
        <section className="relative min-h-[100svh] overflow-hidden rounded-b-[28px] bg-black">
          <FullBleedHeroImage src={media.hero} alt={page.h1} />
          <div className="absolute inset-0 z-10 bg-black/35" aria-hidden />
          <div
            className="absolute inset-0 z-10 bg-gradient-to-t from-black/92 via-black/50 to-black/10"
            aria-hidden
          />
          <div
            className="absolute inset-0 z-10 bg-gradient-to-r from-black/55 via-black/20 to-transparent md:from-black/50"
            aria-hidden
          />
          <div
            className="pointer-events-none absolute inset-0 z-[15]"
            style={{
              backgroundImage: `
                linear-gradient(90deg, rgba(255,255,255,0.035) 1px, transparent 1px),
                linear-gradient(rgba(255,255,255,0.035) 1px, transparent 1px)
              `,
              backgroundSize: '48px 48px',
            }}
            aria-hidden
          />

          <div
            className={`relative z-20 grid min-h-[100svh] w-full pb-8 pt-20 sm:pb-10 sm:pt-24 lg:pt-28 ${SITE_PX}`}
            style={{ gridTemplateRows: '1fr auto' }}
          >
            <div className="flex min-h-0 flex-col justify-center">
              <div className="min-h-0 w-full max-w-[min(100%,56rem)]">
                <h1
                  className="font-black uppercase leading-[0.92] tracking-[-0.02em] text-white text-[clamp(1.85rem,7.4vw,2.65rem)] sm:text-[clamp(2.25rem,5.6vw,3.35rem)] md:text-5xl lg:text-6xl xl:text-[4.5rem] xl:leading-[0.9]"
                  style={montserrat}
                >
                  {page.h1}
                </h1>
                <p
                  className="mt-4 max-w-3xl text-sm leading-relaxed text-white/85 sm:mt-5 sm:text-base md:mt-6 md:text-lg lg:text-xl"
                  style={montserrat}
                >
                  {heroLead}
                </p>
              </div>
            </div>

            <div className="flex w-full min-w-0 flex-col gap-3 sm:flex-row sm:items-end sm:justify-end sm:gap-4">
              <Link
                href={relatedHref}
                className={`group inline-flex min-h-[3.25rem] items-center justify-between gap-3 ${RADIUS_PILL} border border-white/75 bg-transparent py-2 pl-5 pr-1.5 text-white transition-colors hover:bg-white/10 sm:min-w-[14rem]`}
                style={sans}
              >
                <span className="text-sm font-bold sm:text-base">{page.relatedServiceLabel}</span>
                <span className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white text-white sm:h-11 sm:w-11">
                  <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2.25" aria-hidden>
                    <path d="M7 17L17 7M9 7h8v8" />
                  </svg>
                </span>
              </Link>
              <OrderCtaPill size="hero" label={page.contactLabel} className="w-full max-w-full sm:w-auto" />
            </div>
          </div>
        </section>

        <section className={`bg-white pt-8 ${SITE_PX}`}>
          <div className={SITE_INNER_WIDE}>
            <Breadcrumbs
              variant="inline"
              items={breadcrumbs.map((crumb, index) => ({
                name: crumb.name,
                href: index < breadcrumbs.length - 1 ? crumb.url : undefined,
              }))}
            />
            <PageHeroOverview text={overview} />
          </div>
        </section>

        <section className={`bg-white ${SITE_SECTION_Y} ${SITE_PX}`}>
          <div className={SITE_INNER_WIDE}>
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-3 sm:gap-4 md:gap-5">
              {media.gallery.map((src, index) => (
                <div
                  key={src}
                  className={`relative aspect-[4/3] overflow-hidden ${RADIUS_SHELL} bg-neutral-100 ${
                    index === 1 ? 'sm:translate-y-3 md:translate-y-4' : ''
                  }`}
                >
                  <Image
                    src={src}
                    alt={page.showcaseCaptions[index] || page.h1}
                    fill
                    className="object-cover"
                    sizes="(max-width: 640px) 100vw, 33vw"
                    quality={85}
                  />
                </div>
              ))}
            </div>
          </div>
        </section>

        {page.stats.length > 0 ? (
          <section className={`bg-white ${SITE_SECTION_Y} ${SITE_PX}`}>
            <dl className={`grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4 ${SITE_INNER_WIDE}`}>
              {page.stats.map((stat, index) => (
                <div
                  key={`${stat.value}-${stat.label}`}
                  className={`flex flex-col ${RADIUS_SHELL} border border-neutral-200/80 bg-neutral-50 p-4 sm:p-7`}
                >
                  <div className="mb-3 sm:mb-5">
                    <ServicePrincipleKey number={index + 1} />
                  </div>
                  <dt className="sr-only">{stat.label}</dt>
                  <dd>
                    <p
                      className="text-[clamp(1.5rem,4vw,3.25rem)] font-black leading-none tracking-tight text-neutral-900"
                      style={display}
                    >
                      {stat.value}
                    </p>
                    <p className="mt-2 text-sm leading-snug text-neutral-500 sm:text-base" style={sans}>
                      {stat.label}
                    </p>
                  </dd>
                </div>
              ))}
            </dl>
          </section>
        ) : null}

        <ServiceSplitSection title={page.benefitsTitle}>
          <div className={cardGrid}>
            {page.benefits.map((item, i) => (
              <ServiceHomeCard key={item} number={i + 1} body={item} />
            ))}
          </div>
        </ServiceSplitSection>

        <ServiceSplitSection title={page.audienceTitle}>
          <div className={cardGrid}>
            {page.audience.map((item, i) => (
              <ServiceHomeCard key={item} number={i + 1} body={item} />
            ))}
          </div>
        </ServiceSplitSection>

        {page.sections.slice(0, 2).map((section, index) => (
          <ServiceSplitSection key={section.title} title={section.title}>
            <div className="space-y-5">
              {section.paragraphs.map((paragraph) => (
                <p key={paragraph.slice(0, 48)} className="text-base leading-relaxed text-neutral-600 md:text-lg" style={sans}>
                  <LinkedText text={paragraph} />
                </p>
              ))}
            </div>
            {index === 0 ? (
              <div className={`relative mt-8 aspect-[5/4] overflow-hidden ${RADIUS_SHELL} bg-neutral-100`}>
                <Image
                  src={media.secondary}
                  alt={section.title}
                  fill
                  className="object-cover"
                  sizes="(max-width: 1024px) 100vw, 720px"
                  quality={85}
                />
              </div>
            ) : null}
          </ServiceSplitSection>
        ))}

        <ServiceSplitSection title={deliverablesTitle}>
          {deliverablesLead ? (
            <p className="mb-6 text-base leading-relaxed text-neutral-600 md:text-lg" style={sans}>
              {deliverablesLead}
            </p>
          ) : null}
          <div className={cardGrid}>
            {deliverables.map((item, i) => (
              <ServiceHomeCard key={item.title} number={i + 1} title={item.title} body={item.text} />
            ))}
          </div>
        </ServiceSplitSection>

        <ServiceSplitSection title={page.useCasesTitle}>
          <div className={cardGrid}>
            {page.useCases.map((item, i) => (
              <ServiceHomeCard key={item.title} number={i + 1} title={item.title} body={item.text} />
            ))}
          </div>
        </ServiceSplitSection>

        <section className={`bg-white ${SITE_SECTION_Y} ${SITE_PX}`}>
          <div className={`relative overflow-hidden ${RADIUS_SHELL} px-6 py-12 md:px-10 md:py-16 ${SITE_INNER_WIDE}`}>
            <div className="absolute inset-0">
              <Image src={media.gallery[2]} alt={page.midCtaTitle} fill className="object-cover" sizes="100vw" quality={70} />
              <div className="absolute inset-0 bg-black/75" />
            </div>
            <div className="relative mx-auto max-w-3xl text-center text-white">
              <h2
                className="text-[clamp(2rem,5vw,3.5rem)] font-black leading-[1.05] tracking-tight"
                style={display}
              >
                {page.midCtaTitle}
              </h2>
              <p className="mx-auto mt-4 max-w-2xl text-base leading-relaxed text-white/80 md:text-lg" style={sans}>
                {page.midCtaText}
              </p>
              <div className="mt-8 flex justify-center">
                <OrderCtaPill size="hero" label={page.contactLabel} className="w-full max-w-full sm:w-auto" />
              </div>
            </div>
          </div>
        </section>

        {showcaseCards.length > 0 ? (
          <PortfolioShowcaseScroller
            lang={lang}
            cards={showcaseCards}
            headingId="solution-showcase-heading"
            heading={
              <h2
                id="solution-showcase-heading"
                className="max-w-3xl text-[clamp(2rem,5vw,3.5rem)] font-black leading-[1.02] tracking-tight text-neutral-900"
                style={display}
              >
                {page.showcaseTitle}
              </h2>
            }
            lead={
              <p className="max-w-2xl text-base leading-relaxed text-neutral-600 sm:text-lg">
                {page.showcaseIntro}
              </p>
            }
            viewAllHref={`/${lang}/portfolio`}
            viewAllLabel={page.portfolioLabel}
            scrollPrevLabel={t.portfolio.homeScrollPrev ?? 'Previous'}
            scrollNextLabel={t.portfolio.homeScrollNext ?? 'Next'}
          />
        ) : null}

        {page.sections.slice(2).map((section) => (
          <ServiceSplitSection key={section.title} title={section.title}>
            <div className="space-y-5">
              {section.paragraphs.map((paragraph) => (
                <p key={paragraph.slice(0, 48)} className="text-base leading-relaxed text-neutral-600 md:text-lg" style={sans}>
                  <LinkedText text={paragraph} />
                </p>
              ))}
            </div>
          </ServiceSplitSection>
        ))}

        <ServiceSplitSection title={page.processTitle}>
          <div className="grid w-full min-w-0 grid-cols-1 gap-3 sm:grid-cols-3 sm:gap-5 lg:gap-6">
            {page.processSteps.map((step, index) => (
              <ServiceHomeCard key={step.title} number={index + 1} title={step.title} body={step.text} />
            ))}
          </div>
        </ServiceSplitSection>

        <FaqAccordion title={page.faqTitle} items={page.faq} sectionClassName={SITE_PX} />

        <SiteCtaBand
          title={page.ctaTitle}
          text={page.ctaText}
          contactLabel={page.contactLabel}
          pricingLabel={page.pricingLabel}
          portfolioLabel={page.portfolioLabel}
          pricingHref={`/${lang}/pricing`}
          portfolioHref={`/${lang}/portfolio`}
          className="pt-10 md:pt-12"
        />

        <section className={`bg-white ${SITE_SECTION_Y} ${SITE_PX}`}>
          <nav aria-label={page.breadcrumbLabel} className={SITE_INNER_WIDE}>
            <ul className="flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:gap-3">
              {extraLinks.map((link) => (
                <li key={`${link.href}-${link.label}`}>
                  <Link
                    href={link.href}
                    className={`${RADIUS_PILL} inline-flex border border-neutral-200 bg-neutral-50 px-5 py-2.5 text-sm font-semibold text-neutral-900 transition hover:border-neutral-300`}
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </section>

        <ContactFormSection t={t} lang={lang} serviceName={page.h1} className="bg-white" />
      </main>
    </>
  );
}
