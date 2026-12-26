import ServiceHomeCard from '@/components/ServiceHomeCard';
import ServiceSplitSection from '@/components/ServiceSplitSection';
import { SITE_INNER_WIDE, SITE_PX } from '@/lib/siteLayout';
import { SITE_SECTION_Y } from '@/lib/siteUi';

export type ServiceOutcomeItem = {
  title: string;
  body: string;
  emphasis?: string;
};

export type ServiceOutcomesBlockCopy = {
  eyebrow: string;
  title: string;
  titleAccent: string;
  items: ServiceOutcomeItem[];
};

export type ServiceOutcomesCopy = {
  valueLead?: Array<{ text: string; pink?: boolean }>;
  problems: ServiceOutcomesBlockCopy;
  benefits: ServiceOutcomesBlockCopy;
};

const sans = { fontFamily: 'var(--font-sans)' } as const;

function emphasizeBody(body: string, emphasis?: string) {
  if (!emphasis || !body.includes(emphasis)) {
    return <>{body}</>;
  }
  const [before, after] = body.split(emphasis);
  return (
    <>
      {before}
      <span className="font-semibold text-neutral-900">{emphasis}</span>
      {after}
    </>
  );
}

function OutcomesBlock({ copy }: { copy: ServiceOutcomesBlockCopy }) {
  return (
    <ServiceSplitSection eyebrow={copy.eyebrow} title={`${copy.title} ${copy.titleAccent}`.trim()}>
      <div className="grid w-full min-w-0 grid-cols-2 gap-3 sm:gap-5 lg:gap-6">
        {copy.items.map((item, i) => (
          <ServiceHomeCard
            key={item.title}
            number={i + 1}
            title={item.title}
            body={emphasizeBody(item.body, item.emphasis)}
          />
        ))}
      </div>
    </ServiceSplitSection>
  );
}

export default function ServiceOutcomesSection({ copy }: { copy: ServiceOutcomesCopy }) {
  return (
    <>
      {copy.valueLead?.length ? (
        <section className={`bg-white ${SITE_SECTION_Y} ${SITE_PX}`}>
          <p
            className={`max-w-4xl text-[clamp(1.35rem,3.2vw,2.15rem)] font-black leading-[1.2] tracking-tight text-neutral-900 ${SITE_INNER_WIDE}`}
            style={{ fontFamily: 'var(--font-display)' }}
          >
            {copy.valueLead.map((part, i) =>
              part.pink ? (
                <span key={i}>{part.text}</span>
              ) : (
                <span key={i} className="font-semibold text-neutral-500" style={sans}>
                  {part.text}
                </span>
              )
            )}
          </p>
        </section>
      ) : null}
      <OutcomesBlock copy={copy.problems} />
      <OutcomesBlock copy={copy.benefits} />
    </>
  );
}
