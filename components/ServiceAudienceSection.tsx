import ServiceHomeCard from '@/components/ServiceHomeCard';
import ServiceSplitSection from '@/components/ServiceSplitSection';

export type ServiceAudienceCopy = {
  title: string;
  titleAccent: string;
  items: string[];
};

interface ServiceAudienceSectionProps {
  copy: ServiceAudienceCopy;
  id?: string;
}

export default function ServiceAudienceSection({ copy, id }: ServiceAudienceSectionProps) {
  const { title, titleAccent, items } = copy;

  return (
    <ServiceSplitSection id={id} title={`${title} ${titleAccent}`.replace(/\s+/g, ' ').trim()}>
      <div className="grid w-full min-w-0 grid-cols-2 gap-3 sm:gap-5 lg:gap-6">
        {items.map((text, i) => (
          <ServiceHomeCard key={text} number={i + 1} body={text} />
        ))}
      </div>
    </ServiceSplitSection>
  );
}
