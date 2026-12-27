import type { ReactNode } from 'react';
import PortfolioShowcaseScroller, {
  PortfolioShowcaseHeading,
} from '@/components/PortfolioShowcaseScroller';
import type { ServicePageCaseCard } from '@/lib/servicePageCases';
import ServiceHeroSection from '@/components/ServiceHeroSection';
import ServiceAudienceSection from '@/components/ServiceAudienceSection';
import ServiceOutcomesSection from '@/components/ServiceOutcomesSection';
import ServiceHomeCard from '@/components/ServiceHomeCard';
import ServiceSplitSection from '@/components/ServiceSplitSection';
import {
  ServicePageFeaturePhoto,
  ServicePagePhotoStrip,
  ServicePageWidePhoto,
} from '@/components/ServicePagePhotos';
import SiteCtaBand from '@/components/SiteCtaBand';
import ContactFormSection from '@/components/ContactFormSection';
import Breadcrumbs from '@/components/Breadcrumbs';
import LinkedText from '@/components/LinkedText';
import PageHeroOverview from '@/components/PageHeroOverview';
import ServiceSeoLongForm from '@/components/ServiceSeoLongForm';
import Link from 'next/link';
import PricingTable from '@/components/PricingTable';
import { translations, type Language } from '@/components/translations';
import { SITE_INNER_WIDE, SITE_PX } from '@/lib/siteLayout';
import { RADIUS_PILL, SITE_SECTION_Y } from '@/lib/siteUi';
import { BREADCRUMB_HOME, BREADCRUMB_SERVICES } from '@/lib/breadcrumbLabels';
import type { ServiceLongFormBundle } from '@/lib/servicePagesSeoContent';
import { getServicePageMedia } from '@/lib/servicePageMedia';
import { getServicePagePhotoCopy } from '@/lib/servicePagePhotoCopy';
import {
  getServiceKeyForTranslations,
  hasPricing,
  getPricingKey,
  type ServiceId,
} from './metadata';
import { getServiceOutcomesCopy } from '@/lib/serviceOutcomesCopy';
import { getServicePageOverview } from '@/lib/servicePageOverview';

type ServicePageViewProps = {
  lang: Language;
  serviceId: ServiceId;
  heroBackground: ReactNode;
  cases: ServicePageCaseCard[];
  longForm: ServiceLongFormBundle | null;
};

const display = { fontFamily: 'var(--font-display)' } as const;
const sans = { fontFamily: 'var(--font-sans)' } as const;

export default function ServicePageClient({
  lang,
  serviceId,
  heroBackground,
  cases,
  longForm,
}: ServicePageViewProps) {
  const t = translations[lang];
  const serviceKey = getServiceKeyForTranslations(serviceId);
  const service = serviceKey ? t.services[serviceKey] : null;
  if (!serviceKey || !service) return null;

  const serviceTitle = service.title;
  const serviceStructure =
    service && (service as { structure?: {
      mainTitle: string;
      leadGenTitle: string;
      supportTitle: string;
      salesTitle: string;
      crmTitle: string;
    } }).structure
      ? (service as { structure: {
          mainTitle: string;
          leadGenTitle: string;
          supportTitle: string;
          salesTitle: string;
          crmTitle: string;
        } }).structure
      : null;

  const serviceExtended = service as typeof service & {
    serviceHero?: import('@/components/ServiceHeroSection').ServiceHeroCopy;
    audienceSection?: import('@/components/ServiceAudienceSection').ServiceAudienceCopy;
    outcomesSection?: import('@/components/ServiceOutcomesSection').ServiceOutcomesCopy;
    descriptionSectionTitle?: string;
  };
  const heroCopy = serviceExtended.serviceHero;
  const audienceCopy = longForm?.audienceSection ?? serviceExtended.audienceSection;
  const outcomesCopy =
    serviceId === 'design' ? null : serviceExtended.outcomesSection ?? getServiceOutcomesCopy(lang, serviceId);
  const hideDuplicateBlocks =
    (serviceId === 'websites' && (lang === 'uk' || lang === 'ru' || lang === 'pl')) ||
    serviceId === 'design';
  const pageMedia = getServicePageMedia(serviceId);
  const photoCopy = getServicePagePhotoCopy(lang, serviceId);
  const overview = getServicePageOverview(lang, serviceId);
  const scrollTargetId = 'service-main';

  const breadcrumbs = [
    { name: BREADCRUMB_HOME[lang], url: `/${lang}` },
    { name: BREADCRUMB_SERVICES[lang], url: `/${lang}/services` },
    { name: serviceTitle, url: `/${lang}/services/${serviceId}` },
  ];

  const blocksRaw = (t.services as { servicePageBlocks?: Record<string, unknown> }).servicePageBlocks;
  const blockContent =
    blocksRaw && typeof blocksRaw === 'object'
      ? (blocksRaw[serviceId] as { whatWeDo?: string[]; terms?: string[]; integrations?: string[] } | undefined)
      : undefined;
  const blockTitles = blocksRaw
    ? {
        whatWeDo: (blocksRaw.whatWeDoTitle as string) || 'Що ми робимо',
        terms: (blocksRaw.termsTitle as string) || 'Умови',
        integrations: (blocksRaw.integrationsTitle as string) || 'Інтеграції',
      }
    : null;

  return (
    <main id="main-content">
      {heroCopy ? (
        <ServiceHeroSection
          heroBackground={heroBackground}
          hero={heroCopy}
          viewButtonLabel={t.hero.viewButton}
          orderButtonLabel={service.button}
          scrollTargetId={scrollTargetId}
        />
      ) : null}

      <div className={`bg-white pt-8 ${SITE_PX}`}>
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
      </div>

      <ServicePagePhotoStrip
        id={scrollTargetId}
        media={pageMedia}
        title={photoCopy.title}
        lead={photoCopy.lead}
        alts={photoCopy.alts}
      />

      {cases.length > 0 ? (
        <PortfolioShowcaseScroller
          lang={lang}
          cards={cases}
          sectionId="service-portfolio"
          headingId="service-portfolio-heading"
          heading={
            <PortfolioShowcaseHeading
              line1={t.services.servicePagePortfolioLine1 ?? t.services.servicePageBentoTitle}
              line2={t.services.servicePagePortfolioLine2}
            />
          }
          viewAllHref={`/${lang}/portfolio`}
          viewAllLabel={t.portfolio.viewPortfolio}
          scrollPrevLabel={t.portfolio.homeScrollPrev ?? 'Previous'}
          scrollNextLabel={t.portfolio.homeScrollNext ?? 'Next'}
          categoryCopy={{
            filterWebsites: t.portfolio.filterWebsites,
            filterChatbots: t.portfolio.filterChatbots,
          }}
        />
      ) : null}

      {audienceCopy && audienceCopy.items.length > 0 ? (
        <ServiceAudienceSection copy={audienceCopy} />
      ) : null}

      {outcomesCopy ? <ServiceOutcomesSection copy={outcomesCopy} /> : null}

      <section className={`bg-white ${SITE_SECTION_Y} ${SITE_PX}`}>
        <div className={SITE_INNER_WIDE}>
          <ServicePageFeaturePhoto src={pageMedia.feature} alt={photoCopy.featureAlt}>
            {serviceExtended.descriptionSectionTitle ? (
              <div className="mb-6 md:mb-8">
                <h2
                  className="max-w-4xl text-[clamp(2rem,5vw,3.5rem)] font-black leading-[1.05] tracking-tight text-neutral-900"
                  style={display}
                >
                  {serviceExtended.descriptionSectionTitle}
                </h2>
                {service.subtitle ? (
                  <p className="mt-4 max-w-3xl text-base leading-relaxed text-neutral-600 md:text-lg" style={sans}>
                    {service.subtitle}
                  </p>
                ) : null}
              </div>
            ) : null}
            {longForm ? (
              <div className="space-y-5 md:space-y-6">
                {longForm.aboutParagraphs.map((paragraph) => (
                  <p key={paragraph.slice(0, 40)} className="text-base leading-relaxed text-neutral-600 md:text-lg" style={sans}>
                    <LinkedText text={paragraph} />
                  </p>
                ))}
              </div>
            ) : (
              <p className="text-base leading-relaxed text-neutral-600 md:text-lg" style={sans}>
                {service.description}
              </p>
            )}

            {!longForm && serviceStructure ? (
              <div className="mt-10 space-y-4">
                <h2
                  className="text-[clamp(1.5rem,3.2vw,2.15rem)] font-black leading-[1.08] tracking-tight text-neutral-900"
                  style={display}
                >
                  {serviceStructure.mainTitle}
                </h2>
                <div className="space-y-3">
                  <h3 className="text-lg font-semibold leading-tight tracking-tight text-neutral-900 sm:text-2xl">
                    {serviceStructure.leadGenTitle}
                  </h3>
                  <h3 className="text-lg font-semibold leading-tight tracking-tight text-neutral-900 sm:text-2xl">
                    {serviceStructure.supportTitle}
                  </h3>
                  <h3 className="text-lg font-semibold leading-tight tracking-tight text-neutral-900 sm:text-2xl">
                    {serviceStructure.salesTitle}
                  </h3>
                  <h3 className="text-lg font-semibold leading-tight tracking-tight text-neutral-900 sm:text-2xl">
                    {serviceStructure.crmTitle}
                  </h3>
                </div>
              </div>
            ) : null}
          </ServicePageFeaturePhoto>
        </div>
      </section>

      {longForm ? <ServiceSeoLongForm copy={longForm} /> : null}

      {blockTitles && (blockContent?.whatWeDo?.length || blockContent?.terms?.length) ? (
        <>
          {[
            ...(hideDuplicateBlocks
              ? []
              : [{ title: blockTitles.whatWeDo, items: blockContent.whatWeDo || [] }]),
            { title: blockTitles.terms, items: blockContent.terms || [] },
            ...(hideDuplicateBlocks
              ? []
              : [{ title: blockTitles.integrations, items: blockContent.integrations || [] }]),
          ]
            .filter((group) => group.items.length > 0)
            .map(({ title: groupTitle, items: groupItems }) => (
              <ServiceSplitSection key={groupTitle} title={groupTitle}>
                <div className="grid w-full min-w-0 grid-cols-2 gap-3 sm:gap-5 lg:gap-6">
                  {groupItems.map((item, i) => (
                    <ServiceHomeCard key={item} number={i + 1} body={item} />
                  ))}
                </div>
              </ServiceSplitSection>
            ))}
        </>
      ) : null}

      {serviceId === 'chatbots' && lang === 'pl' ? (
        <section className={`bg-white py-8 ${SITE_PX}`}>
          <div className={`flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:gap-4 ${SITE_INNER_WIDE}`}>
            <Link
              href="/pl/pricing"
              className={`${RADIUS_PILL} border border-neutral-200 bg-neutral-50 px-5 py-2.5 text-sm font-semibold text-neutral-900 transition hover:border-neutral-300`}
            >
              Cennik chat botów i stron
            </Link>
            <Link
              href="/pl/solutions/telegram-bot-order-price"
              className={`${RADIUS_PILL} border border-neutral-200 bg-neutral-50 px-5 py-2.5 text-sm font-semibold text-neutral-900 transition hover:border-neutral-300`}
            >
              Koszt bota Telegram na zamówienie
            </Link>
            <Link
              href="/pl/solutions/chatbot-development-price"
              className={`${RADIUS_PILL} border border-neutral-200 bg-neutral-50 px-5 py-2.5 text-sm font-semibold text-neutral-900 transition hover:border-neutral-300`}
            >
              Cena rozwoju chatbotów
            </Link>
          </div>
        </section>
      ) : null}

      {serviceId === 'crm' && lang !== 'uk' ? (
        <section className={`bg-white py-8 ${SITE_PX}`}>
          <div className={SITE_INNER_WIDE}>
            <p className="mb-4 text-sm font-normal lowercase text-neutral-400" style={sans}>
              {lang === 'pl' ? 'Realizacje CRM' : lang === 'ru' ? 'Кейсы CRM' : 'CRM cases'}
            </p>
            <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:gap-4">
              <Link
                href={`/${lang}/portfolio/lumen-crm`}
                className={`${RADIUS_PILL} border border-neutral-200 bg-neutral-50 px-5 py-2.5 text-sm font-semibold text-neutral-900 transition hover:border-neutral-300`}
              >
                Lumen CRM
              </Link>
              <Link
                href={`/${lang}/portfolio/adfocus-crm`}
                className={`${RADIUS_PILL} border border-neutral-200 bg-neutral-50 px-5 py-2.5 text-sm font-semibold text-neutral-900 transition hover:border-neutral-300`}
              >
                AdFocus CRM
              </Link>
              <Link
                href={`/${lang}/portfolio/elf-duck-crm`}
                className={`${RADIUS_PILL} border border-neutral-200 bg-neutral-50 px-5 py-2.5 text-sm font-semibold text-neutral-900 transition hover:border-neutral-300`}
              >
                Elf Duck CRM
              </Link>
            </div>
          </div>
        </section>
      ) : null}

      <ServicePageWidePhoto src={pageMedia.wide} alt={photoCopy.wideAlt} />

      {hasPricing(serviceId) ? (
        <PricingTable
          pricing={t.services[getPricingKey(serviceId)]}
          lang={lang}
          hideCategoryLabel
          homeStyle
        />
      ) : null}

      <SiteCtaBand
        title={t.about.homeCta.title}
        text={t.about.homeCta.text}
        contactLabel={t.about.homeCta.contactLabel}
        pricingLabel={t.about.homeCta.pricingLabel}
        portfolioLabel={t.about.homeCta.portfolioLabel}
        pricingHref={`/${lang}/pricing`}
        portfolioHref={`/${lang}/portfolio`}
        className="pt-10 md:pt-12"
      />

      <ContactFormSection t={t} lang={lang} serviceName={serviceTitle} className="bg-white" />
    </main>
  );
}
