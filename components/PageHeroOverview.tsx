import LinkedText from '@/components/LinkedText';

const sans = { fontFamily: 'var(--font-sans)' } as const;

export default function PageHeroOverview({ text }: { text: string }) {
  if (!text) return null;

  return (
    <div className="mt-6 max-w-3xl">
      <p className="text-lg leading-relaxed text-neutral-600 md:text-xl md:leading-relaxed" style={sans}>
        <LinkedText text={text} />
      </p>
    </div>
  );
}
