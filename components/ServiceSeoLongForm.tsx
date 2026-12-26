import type { ServiceLongFormBundle, ServiceRichBlock } from '@/lib/servicePagesSeo/types';
import FaqAccordion from '@/components/FaqAccordion';
import ServiceHomeCard from '@/components/ServiceHomeCard';
import ServicePrincipleKey from '@/components/ServicePrincipleKey';
import ServiceSplitSection from '@/components/ServiceSplitSection';
import { SITE_PX } from '@/lib/siteLayout';
import { RADIUS_SHELL } from '@/lib/siteUi';

interface ServiceSeoLongFormProps {
  copy: ServiceLongFormBundle;
}

const display = { fontFamily: 'var(--font-display)' } as const;
const sans = { fontFamily: 'var(--font-sans)' } as const;
const cardGrid = 'grid w-full min-w-0 grid-cols-2 gap-3 sm:gap-5 lg:gap-6';

function StepList({ items }: { items: string[] }) {
  return (
    <ol className={cardGrid}>
      {items.map((line, i) => (
        <li
          key={line}
          className={`flex h-full flex-col gap-3 ${RADIUS_SHELL} border border-neutral-200/80 bg-neutral-50 p-4 sm:gap-4 sm:p-6 md:p-7`}
        >
          <ServicePrincipleKey number={i + 1} />
          <p
            className="text-sm font-black leading-[1.2] tracking-tight text-neutral-900 sm:text-[clamp(1.05rem,2.2vw,1.35rem)]"
            style={display}
          >
            {line}
          </p>
        </li>
      ))}
    </ol>
  );
}

export default function ServiceSeoLongForm({ copy }: ServiceSeoLongFormProps) {
  const {
    whatWeDoTitle,
    whatWeDoItems,
    techTitle,
    techLines,
    faqTitle,
    faq,
    websitesExtras,
    designExtras,
  } = copy;

  return (
    <>
      <ServiceSplitSection title={whatWeDoTitle}>
        <div className={cardGrid}>
          {whatWeDoItems.map((item: ServiceRichBlock, i: number) => (
            <ServiceHomeCard key={item.title} number={i + 1} title={item.title} body={item.body} />
          ))}
        </div>
      </ServiceSplitSection>

      {websitesExtras ? (
        <ServiceSplitSection title={websitesExtras.scopeTitle}>
          <div className={cardGrid}>
            {websitesExtras.scopeItems.map((line: string, i: number) => (
              <ServiceHomeCard key={line} number={i + 1} title={line} />
            ))}
          </div>
        </ServiceSplitSection>
      ) : null}

      {designExtras ? (
        <ServiceSplitSection title={designExtras.processTitle}>
          <StepList items={designExtras.processItems} />
        </ServiceSplitSection>
      ) : null}

      <ServiceSplitSection title={techTitle}>
        <ul className={cardGrid}>
          {techLines.map((line: string, i: number) => (
            <li
              key={line}
              className={`flex h-full flex-col gap-3 ${RADIUS_SHELL} border border-neutral-200/80 bg-white p-4 sm:gap-4 sm:p-6`}
            >
              <span className="text-xs font-semibold tabular-nums text-neutral-400 sm:text-sm" style={sans}>
                {String(i + 1).padStart(2, '0')}
              </span>
              <p className="text-sm leading-relaxed text-neutral-700 sm:text-lg" style={sans}>
                {line}
              </p>
            </li>
          ))}
        </ul>
      </ServiceSplitSection>

      <FaqAccordion title={faqTitle} items={faq} sectionClassName={SITE_PX} />
    </>
  );
}
