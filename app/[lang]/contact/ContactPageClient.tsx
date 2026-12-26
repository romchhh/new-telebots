import Breadcrumbs from '@/components/Breadcrumbs';
import ContactFormSection from '@/components/ContactFormSection';
import StructuredData from '@/components/StructuredData';
import { translations, type Language } from '@/components/translations';
import { BREADCRUMB_HOME, BREADCRUMB_CONTACT } from '@/lib/breadcrumbLabels';
import { SITE_INNER_WIDE, SITE_PX } from '@/lib/siteLayout';

export default function ContactPageClient({ lang }: { lang: Language }) {
  const t = translations[lang];

  const breadcrumbs = [
    { name: BREADCRUMB_HOME[lang], url: `/${lang}` },
    { name: BREADCRUMB_CONTACT[lang], url: `/${lang}/contact` },
  ];

  return (
    <>
      <StructuredData type="organization" lang={lang} />
      <StructuredData type="localBusiness" lang={lang} />
      <StructuredData type="contactPage" lang={lang} />
      <StructuredData type="breadcrumb" lang={lang} breadcrumbs={breadcrumbs} />
      <main id="main-content">
        <section className={`bg-white pt-24 md:pt-28 ${SITE_PX}`}>
          <div className={SITE_INNER_WIDE}>
            <Breadcrumbs
              variant="inline"
              items={[
                { name: BREADCRUMB_HOME[lang], href: `/${lang}` },
                { name: BREADCRUMB_CONTACT[lang] },
              ]}
            />
          </div>
        </section>

        <ContactFormSection
          t={t}
          lang={lang}
          headingLevel="h1"
          className="contact-page--standalone bg-white"
        />
      </main>
    </>
  );
}
