import Image from 'next/image';
import Link from 'next/link';
import Breadcrumbs from '@/components/Breadcrumbs';
import ContactFormSection from '@/components/ContactFormSection';
import FaqAccordion from '@/components/FaqAccordion';
import FullBleedHeroImage from '@/components/FullBleedHeroImage';
import OrderCtaPill from '@/components/OrderCtaPill';
import PricingTable from '@/components/PricingTable';
import ServiceHomeCard from '@/components/ServiceHomeCard';
import ServiceSplitSection from '@/components/ServiceSplitSection';
import SiteCtaBand from '@/components/SiteCtaBand';
import StructuredData from '@/components/StructuredData';
import { translations, type Language } from '@/components/translations';
import { getPricingKey } from '@/app/[lang]/services/[serviceId]/metadata';
import type { ServiceId } from '@/app/[lang]/services/[serviceId]/metadata';
import { BREADCRUMB_HOME } from '@/lib/breadcrumbLabels';
import { pricingPageCopy } from '@/lib/pricingPageCopy';
import {
  PRICING_GALLERY_IMAGES,
  PRICING_HERO_IMAGE,
  PRICING_SECTION_IMAGES,
} from '@/lib/pricingPageMedia';
import { siteUrl } from '@/lib/site';
import { SITE_INNER_WIDE, SITE_PX } from '@/lib/siteLayout';
import { BTN_OUTLINE, RADIUS_PILL, RADIUS_SHELL, SITE_SECTION_Y } from '@/lib/siteUi';

const display = { fontFamily: 'var(--font-display)' };
const sans = { fontFamily: 'var(--font-sans)' };
const montserrat = { fontFamily: 'var(--font-montserrat)' };
const cardGrid = 'grid w-full min-w-0 grid-cols-2 gap-3 sm:gap-5 lg:gap-6';

function PricingImage({
  src,
  alt,
  className = '',
  priority = false,
  aspectClass = 'aspect-[4/3]',
  sizes = '(max-width: 1024px) 100vw, 50vw',
}: {
  src: string;
  alt: string;
  className?: string;
  priority?: boolean;
  aspectClass?: string;
  sizes?: string;
}) {
  return (
    <div className={`relative overflow-hidden ${RADIUS_SHELL} bg-neutral-100 ${aspectClass} ${className}`}>
      <Image
        src={src}
        alt={alt}
        fill
        priority={priority}
        fetchPriority={priority ? 'high' : undefined}
        className="object-cover"
        sizes={sizes}
        quality={85}
      />
    </div>
  );
}

export default function PricingPageClient({ lang }: { lang: Language }) {
  const t = translations[lang];
  const p = pricingPageCopy[lang];

  return (
    <>
      <StructuredData type="organization" lang={lang} />
      <StructuredData
        type="breadcrumb"
        lang={lang}
        breadcrumbs={[
          { name: BREADCRUMB_HOME[lang], url: `/${lang}` },
          { name: t.footer.pricing, url: `/${lang}/pricing` },
        ]}
      />
      <StructuredData type="faq" lang={lang} faqs={p.faqItems} />
      <StructuredData
        type="service"
        lang={lang}
        serviceName={p.h1}
        serviceDescription={p.metaDescription}
        serviceUrl={`${siteUrl}/${lang}/pricing`}
      />
      <main id="main-content">
        <section className="relative min-h-[100svh] overflow-hidden rounded-b-[28px] bg-black">
          <FullBleedHeroImage src={PRICING_HERO_IMAGE} alt={p.h1} />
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
                  {p.h1}
                </h1>
                <p
                  className="mt-4 max-w-3xl text-sm leading-relaxed text-white/85 sm:mt-5 sm:text-base md:mt-6 md:text-lg lg:text-xl"
                  style={montserrat}
                >
                  {p.subtitle}
                </p>
              </div>
            </div>

            <div className="flex w-full min-w-0 flex-col gap-3 sm:flex-row sm:items-end sm:justify-end sm:gap-4">
              <Link
                href={`/${lang}/services`}
                className={`group inline-flex min-h-[3.25rem] items-center justify-between gap-3 ${RADIUS_PILL} border border-white/75 bg-transparent py-2 pl-5 pr-1.5 text-white transition-colors hover:bg-white/10 sm:min-w-[14rem]`}
                style={sans}
              >
                <span className="text-sm font-bold sm:text-base">{p.linkAllServices}</span>
                <span className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white text-white sm:h-11 sm:w-11">
                  <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2.25" aria-hidden>
                    <path d="M7 17L17 7M9 7h8v8" />
                  </svg>
                </span>
              </Link>
              <OrderCtaPill size="hero" label={p.btnConsult} className="w-full max-w-full sm:w-auto" />
            </div>
          </div>
        </section>

        <section className={`bg-white pt-8 ${SITE_PX}`}>
          <div className={SITE_INNER_WIDE}>
            <Breadcrumbs
              variant="inline"
              items={[
                { name: BREADCRUMB_HOME[lang], href: `/${lang}` },
                { name: t.footer.pricing },
              ]}
            />
          </div>
        </section>

        <section className={`bg-white ${SITE_SECTION_Y} ${SITE_PX}`}>
          <div className={SITE_INNER_WIDE}>
            <h2
              className="mb-8 max-w-xl text-balance text-[clamp(2rem,5vw,3.5rem)] font-black leading-[1.02] tracking-tight text-neutral-900 sm:mb-10 lg:mb-12"
              style={display}
            >
              {t.footer.pricing}
            </h2>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-3 sm:gap-4 md:gap-5">
              {PRICING_GALLERY_IMAGES.slice(0, 3).map((src, index) => {
                const section = p.sections[index];
                const label = section
                  ? t.services[getPricingKey(section.id as ServiceId)].categoryLabel
                  : p.h1;
                return (
                  <a
                    key={src}
                    href={section ? `#${section.id}` : undefined}
                    className={`group relative block aspect-[4/3] overflow-hidden ${RADIUS_SHELL} bg-neutral-100 ${
                      index === 1 ? 'sm:translate-y-3 md:translate-y-4' : ''
                    }`}
                  >
                    <Image
                      src={src}
                      alt={label}
                      fill
                      className="object-cover transition duration-500 group-hover:scale-[1.03]"
                      sizes="(max-width: 640px) 100vw, 33vw"
                      quality={85}
                    />
                    <span
                      className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/70 to-transparent px-5 pb-4 pt-10 text-sm font-semibold text-white sm:text-base"
                      style={sans}
                    >
                      {label}
                    </span>
                  </a>
                );
              })}
            </div>

            <div className="mt-12 max-w-3xl space-y-5 sm:mt-16">
              <p className="text-base leading-relaxed text-neutral-600 md:text-lg" style={sans}>
                {p.intro}
              </p>
              <p className="text-base leading-relaxed text-neutral-600 md:text-lg" style={sans}>
                {p.introSecondary}
              </p>
              <p className="text-base leading-relaxed text-neutral-600 md:text-lg" style={sans}>
                {p.paymentAndEstimate}
              </p>
            </div>
          </div>
        </section>

        <ServiceSplitSection title={p.factorsTitle}>
          <div className={cardGrid}>
            {p.factorsItems.map((item, i) => (
              <ServiceHomeCard key={item} number={i + 1} body={item} />
            ))}
          </div>
          <p className="mt-6 text-base leading-relaxed text-neutral-600 md:text-lg" style={sans}>
            {p.factorsClosing}
          </p>
        </ServiceSplitSection>

        <ServiceSplitSection title={p.timelineTitle}>
          <div className="space-y-5">
            {p.timelineParagraphs.map((para) => (
              <p key={para} className="text-base leading-relaxed text-neutral-600 md:text-lg" style={sans}>
                {para}
              </p>
            ))}
          </div>
        </ServiceSplitSection>

        <ServiceSplitSection title={p.supportTitle}>
          <div className="space-y-5">
            {p.supportParagraphs.map((para) => (
              <p key={para} className="text-base leading-relaxed text-neutral-600 md:text-lg" style={sans}>
                {para}
              </p>
            ))}
          </div>
        </ServiceSplitSection>

        <ServiceSplitSection title={p.techStackTitle}>
          <div className="space-y-5">
            {p.techStackParagraphs.map((para) => (
              <p key={para} className="text-base leading-relaxed text-neutral-600 md:text-lg" style={sans}>
                {para}
              </p>
            ))}
          </div>
        </ServiceSplitSection>

        <ServiceSplitSection title={p.plansBlockTitle}>
          <p className="mb-6 text-base leading-relaxed text-neutral-600 md:text-lg" style={sans}>
            {p.plansBlockIntro}
          </p>
          <div className={cardGrid}>
            {p.plansBlockItems.map((item, i) => (
              <ServiceHomeCard key={item} number={i + 1} body={item} />
            ))}
          </div>
        </ServiceSplitSection>

        {p.sections.map((section, sectionIndex) => {
          const pricingData = t.services[getPricingKey(section.id as ServiceId)];
          const media = PRICING_SECTION_IMAGES[section.id];
          const imageLeft = sectionIndex % 2 === 0;
          return (
            <section key={section.id} id={section.id} className={`scroll-mt-24 bg-white ${SITE_SECTION_Y} ${SITE_PX}`}>
              <div className={SITE_INNER_WIDE}>
                <div
                  className={`mb-8 grid items-start gap-8 lg:grid-cols-2 lg:gap-12 ${
                    imageLeft ? '' : 'lg:[&>*:first-child]:order-2 lg:[&>*:last-child]:order-1'
                  }`}
                >
                  <PricingImage
                    src={media.primary}
                    alt={pricingData.categoryLabel}
                    aspectClass="aspect-[5/4]"
                  />
                  <div>
                    <h2
                      className="text-[clamp(2rem,5vw,3.5rem)] font-black leading-[1.05] tracking-tight text-neutral-900"
                      style={display}
                    >
                      {pricingData.categoryLabel}
                    </h2>
                    <p className="mt-4 text-base leading-relaxed text-neutral-600 md:text-lg" style={sans}>
                      {section.plansNote}
                    </p>
                    <div className="mt-6">
                      <Link href={`/${lang}/services/${section.id}`} className={BTN_OUTLINE}>
                        {p.btnServicePage}
                      </Link>
                    </div>
                  </div>
                </div>

                <PricingTable pricing={pricingData} lang={lang} embedded hideCategoryLabel homeStyle />

                <div className={`mt-8 ${cardGrid}`}>
                  {section.bullets.map((item, i) => (
                    <ServiceHomeCard key={item} number={i + 1} body={item} />
                  ))}
                </div>

                <PricingImage
                  src={media.secondary}
                  alt={pricingData.categoryLabel}
                  aspectClass="aspect-[21/9] md:aspect-[2.4/1]"
                  sizes="100vw"
                  className="mt-8"
                />

                <div className="mt-8 max-w-3xl space-y-4">
                  {section.paragraphs.map((para) => (
                    <p key={para} className="text-base leading-relaxed text-neutral-600 md:text-lg" style={sans}>
                      {para}
                    </p>
                  ))}
                </div>

                <div className="mt-8">
                  <OrderCtaPill
                    size="sm"
                    label={p.btnConsult}
                    elevated
                    className="w-full sm:w-auto sm:min-w-[12rem]"
                  />
                </div>
              </div>
            </section>
          );
        })}

        <section className={`bg-white ${SITE_SECTION_Y} ${SITE_PX}`}>
          <div className={SITE_INNER_WIDE}>
            <p className="max-w-3xl text-base leading-relaxed text-neutral-600 md:text-lg" style={sans}>
              {p.closingSeo}
            </p>

            <nav aria-label={p.resourceLinksTitle} className="mt-10">
              <h2
                className="mb-5 text-[clamp(1.5rem,3.2vw,2.15rem)] font-black leading-[1.08] tracking-tight text-neutral-900"
                style={display}
              >
                {p.resourceLinksTitle}
              </h2>
              <ul className="flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:gap-3">
                {p.resourceLinks.map((link) => (
                  <li key={link.href}>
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

            <p className="mt-10 text-sm leading-relaxed text-neutral-400" style={sans}>
              {p.disclaimer}
            </p>
          </div>
        </section>

        <FaqAccordion title={p.faqTitle} items={p.faqItems} sectionClassName={SITE_PX} />

        <SiteCtaBand
          title={t.about.homeCta.title}
          text={t.about.homeCta.text}
          contactLabel={t.about.homeCta.contactLabel}
          pricingLabel={p.linkAllServices}
          portfolioLabel={t.about.homeCta.portfolioLabel}
          pricingHref={`/${lang}/services`}
          portfolioHref={`/${lang}/portfolio`}
          className="pt-10 md:pt-12"
        />

        <ContactFormSection
          t={t}
          lang={lang}
          serviceName={p.metaTitle}
          id="pricing-contact"
          className="bg-white"
        />
      </main>
    </>
  );
}
