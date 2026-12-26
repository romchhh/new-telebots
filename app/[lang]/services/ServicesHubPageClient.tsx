import ServicesHubHero from '@/components/ServicesHubHero';
import ServiceItem from '@/components/ServiceItem';
import SiteCtaBand from '@/components/SiteCtaBand';
import ContactFormSection from '@/components/ContactFormSection';
import Breadcrumbs from '@/components/Breadcrumbs';
import FaqAccordion from '@/components/FaqAccordion';
import PageHeroOverview from '@/components/PageHeroOverview';
import StructuredData from '@/components/StructuredData';
import { translations, type Language } from '@/components/translations';
import { BREADCRUMB_HOME, BREADCRUMB_SERVICES } from '@/lib/breadcrumbLabels';
import { SITE_INNER_WIDE, SITE_PX } from '@/lib/siteLayout';
import { getServicesHubCopy } from '@/lib/servicesHubCopy';

export default function ServicesHubPageClient({ lang }: { lang: Language }) {
  const t = translations[lang];
  const hub = getServicesHubCopy(lang);

  const services = [
    {
      key: 'websitesPage' as const,
      image: '/services/services-websites.jpg',
      imagePosition: 'right' as const,
    },
    {
      key: 'chatbotsPage' as const,
      image: '/services/services-chatbots.jpg',
      imagePosition: 'left' as const,
    },
    {
      key: 'designPage' as const,
      image: '/services/services-design.jpg',
      imagePosition: 'right' as const,
    },
    {
      key: 'appsPage' as const,
      image: '/services/services-apps-hero.jpg',
      imagePosition: 'left' as const,
    },
    {
      key: 'crmPage' as const,
      image: '/services/services-crm-hero.jpg',
      imagePosition: 'right' as const,
    },
  ];

  return (
    <>
      <StructuredData type="organization" lang={lang} />
      <StructuredData type="localBusiness" lang={lang} />
      <StructuredData
        type="breadcrumb"
        lang={lang}
        breadcrumbs={[
          { name: BREADCRUMB_HOME[lang], url: `/${lang}` },
          { name: BREADCRUMB_SERVICES[lang], url: `/${lang}/services` },
        ]}
      />
      {services.map((service) => (
        <StructuredData
          key={service.key}
          type="serviceOffer"
          lang={lang}
          serviceName={service.key}
          serviceDescription={t.services[service.key]?.description || ''}
        />
      ))}
      <StructuredData type="faq" lang={lang} faqs={hub.faq} />
      <main id="main-content">
        <ServicesHubHero t={t} />
        <div className={`bg-white pt-8 ${SITE_PX}`}>
          <div className={SITE_INNER_WIDE}>
            <Breadcrumbs
              variant="inline"
              items={[
                { name: BREADCRUMB_HOME[lang], href: `/${lang}` },
                { name: BREADCRUMB_SERVICES[lang] },
              ]}
            />
            <PageHeroOverview text={hub.overview} />
          </div>
        </div>
        <div id="services-list" className="scroll-mt-20 pt-8 md:scroll-mt-24 md:pt-10 lg:pt-14">
          {services.map((service) => (
            <ServiceItem
              key={service.key}
              serviceKey={service.key}
              image={service.image}
              imagePosition={service.imagePosition}
              lang={lang}
              t={t}
              copy={hub.items[service.key]}
            />
          ))}
        </div>
        <FaqAccordion title={hub.faqTitle} items={hub.faq} sectionClassName={SITE_PX} />
        <SiteCtaBand
          title={t.about.homeCta.title}
          text={t.about.homeCta.text}
          contactLabel={t.about.homeCta.contactLabel}
          pricingLabel={t.about.homeCta.pricingLabel}
          portfolioLabel={t.about.homeCta.portfolioLabel}
          pricingHref={`/${lang}/pricing`}
          portfolioHref={`/${lang}/portfolio`}
        />
        <ContactFormSection t={t} lang={lang} className="border-t border-neutral-100 bg-white" />
      </main>
    </>
  );
}
