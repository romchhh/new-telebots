import StructuredData from '@/components/StructuredData';
import { translations } from '@/components/translations';
import { Instagram, Send } from 'lucide-react';
import { allBlogPosts } from '@/lib/blog/posts';
import BlogCard from '@/components/blog/BlogCard';
import { siteUrl } from '@/lib/site';
import { SITE_PX } from '@/lib/siteLayout';
import { BREADCRUMB_HOME } from '@/lib/breadcrumbLabels';

const sortedPosts = [...allBlogPosts].sort((a, b) => {
  if (a.featured && !b.featured) return -1;
  if (!a.featured && b.featured) return 1;
  return new Date(b.updatedAt).getTime() - new Date(a.updatedAt).getTime();
});

const TOPIC_GROUPS: Array<{
  id: string;
  title: string;
  lead: string;
  categories: Array<(typeof allBlogPosts)[number]['category']>;
}> = [
  {
    id: 'pricing',
    title: 'Ціни',
    lead: 'Скільки коштує сайт, бот, магазин чи дизайн — і від чого залежить бюджет.',
    categories: ['pricing'],
  },
  {
    id: 'telegram',
    title: 'Telegram-боти',
    lead: 'Як запускати бота, рахувати вартість і збирати заявки в месенджері.',
    categories: ['telegram'],
  },
  {
    id: 'websites',
    title: 'Сайти',
    lead: 'Розробка, SEO і технічна база для лендінгів, корпоративних сайтів і магазинів.',
    categories: ['websites'],
  },
  {
    id: 'practice',
    title: 'Практика для бізнесу',
    lead: 'Автоматизація, ШІ та безпека — короткі матеріали для власників і команд.',
    categories: ['business', 'ai', 'security'],
  },
];

const sectionHeadingClass =
  'text-3xl sm:text-4xl md:text-5xl font-black text-black uppercase tracking-wide leading-tight';
const sectionHeadingWhiteClass =
  'text-3xl sm:text-4xl md:text-5xl font-black text-white uppercase tracking-wide leading-tight';

const ctaButtonClass =
  'inline-flex items-center justify-center w-full max-w-sm mx-auto font-bold border border-white text-white px-10 py-3.5 md:px-12 md:py-4 uppercase hover:bg-white hover:text-black transition-all duration-300 text-base sm:text-lg md:text-xl rounded-full';

export default function BlogHubPageClient() {
  const lang = 'uk' as const;
  const t = translations[lang];

  return (
    <>
      <StructuredData type="organization" lang="uk" />
      <StructuredData type="localBusiness" lang="uk" />
      <StructuredData type="website" lang="uk" />
      <StructuredData
        type="breadcrumb"
        lang="uk"
        breadcrumbs={[
          { name: BREADCRUMB_HOME['uk'], url: '/uk' },
          { name: t.blog?.title || 'Блог', url: '/uk/blog' },
        ]}
      />
      <StructuredData
        type="itemList"
        lang="uk"
        items={sortedPosts.map((post) => ({
          name: post.title,
          url: `${siteUrl}/uk/blog/${post.slug}`,
          description: post.excerpt,
        }))}
      />
      <main id="main-content">
        <section className="relative flex min-h-[100dvh] flex-col justify-center overflow-hidden md:min-h-screen md:justify-end">
          <div
            className="absolute inset-0 bg-cover bg-center"
            style={{
              backgroundImage: 'url(/other/blog-hero.jpg)',
            }}
          />
          <div
            className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent backdrop-blur-[3px]"
            style={{ WebkitBackdropFilter: 'blur(3px)' }}
          />
          <div
            className="pointer-events-none absolute inset-0 opacity-[0.28]"
            style={{
              backgroundImage: `
                linear-gradient(90deg, rgba(255,255,255,0.045) 1px, transparent 1px),
                linear-gradient(rgba(255,255,255,0.045) 1px, transparent 1px)
              `,
              backgroundSize: '48px 48px',
            }}
            aria-hidden
          />
          <div className="pointer-events-none absolute -right-20 top-1/3 h-[min(65vw,520px)] w-[min(65vw,520px)] rounded-full bg-[radial-gradient(circle,rgba(255,255,255,0.12)_0%,transparent_70%)] blur-3xl" aria-hidden />
          <div className={`relative z-10 w-full pb-10 pt-24 md:pb-20 md:pt-0 lg:pb-24 ${SITE_PX}`}>
            <div className="mx-auto max-w-4xl text-center md:max-w-5xl lg:max-w-7xl">
              <h1
                className="mb-3 font-bold uppercase leading-[1.12] text-white sm:mb-4 sm:leading-[1.15] md:mb-5 text-[clamp(1.45rem,6.2vw,2.35rem)] sm:text-4xl md:text-5xl lg:text-6xl [letter-spacing:0.05em] sm:[letter-spacing:0.1em] md:[letter-spacing:0.12em]"
                style={{ fontFamily: 'var(--font-display)' }}
              >
                {t.blog?.title || 'Соцмережі'}
              </h1>
              <p
                className="mb-4 font-normal leading-snug text-white sm:mb-5 md:mb-6 text-lg sm:text-xl md:text-2xl [letter-spacing:0.04em] sm:[letter-spacing:0.08em] md:[letter-spacing:0.1em]"
                style={{ fontFamily: 'var(--font-sans)' }}
              >
                {t.blog?.subtitle ||
                  'Дізнавайтеся про останні новини, кейси та корисні поради від нашої команди'}
              </p>
              <p className="mx-auto max-w-3xl text-lg leading-relaxed text-gray-300 sm:text-lg md:text-xl md:leading-relaxed">
                Блог TeleBots українською для власників бізнесу й маркетологів: ціни на сайти та Telegram-ботів, розбір стеку й практичні кроки перед замовленням. Кожна стаття має короткий опис — можна обрати тему й одразу перейти до цифр або гайду.
              </p>
            </div>
          </div>
        </section>

        {/* Статті — перед соцмережами */}
        <section className={`bg-white py-16 md:py-24 ${SITE_PX}`}>
          <div className="mx-auto w-full">
            <div className="mb-12 text-center md:mb-16">
              <h2 className={`${sectionHeadingClass} mb-4`} style={{ fontFamily: 'var(--font-display)' }}>
                {t.blog?.articlesTitle || 'Статті та гайди'}
              </h2>
              <p className="mx-auto max-w-3xl text-lg leading-relaxed text-gray-600 md:text-xl">
                {sortedPosts.length} матеріалів українською: ціни TeleBots, Telegram-боти, сайти та SEO.
              </p>
            </div>
            <div className="space-y-16">
              {TOPIC_GROUPS.map((group) => {
                const posts = sortedPosts.filter((post) => group.categories.includes(post.category));
                if (posts.length === 0) return null;
                return (
                  <div key={group.id}>
                    <h3
                      className="mb-2 text-2xl font-black uppercase tracking-wide text-black md:text-3xl"
                      style={{ fontFamily: 'var(--font-display)' }}
                    >
                      {group.title}
                    </h3>
                    <p className="mb-8 max-w-3xl text-base leading-relaxed text-gray-600 md:text-lg">{group.lead}</p>
                    <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
                      {posts.map((post) => (
                        <BlogCard key={post.slug} post={post} />
                      ))}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* Соцмережі */}
        <section className={`py-16 md:py-24 bg-black ${SITE_PX}`}>
          <div className="w-full">
            <div className="mb-12 text-center md:mb-16">
              <h2 className={`${sectionHeadingWhiteClass} mb-6`} style={{ fontFamily: 'var(--font-display)' }}>
                {t.blog?.channelsTitle || 'Слідкуйте за нами'}
              </h2>
              <p
                className="text-lg sm:text-xl md:text-2xl text-gray-300 font-normal leading-relaxed max-w-4xl mx-auto"
                style={{ fontFamily: 'var(--font-sans)' }}
              >
                {t.blog?.channelsSubtitle ||
                  'Підписуйтесь на наші канали, щоб отримувати найсвіжіші новини та корисний контент'}
              </p>
            </div>

            <div className="grid md:grid-cols-2 gap-8 lg:gap-10 max-w-6xl mx-auto">
              <a
                href={t.blog?.instagramUrl || 'https://www.instagram.com/telebotsnowayrm/'}
                target="_blank"
                rel="noopener noreferrer"
                className="flex flex-col items-center text-center rounded-2xl border border-white/20 bg-black/40 p-8 md:p-10 transition-colors hover:border-white/40"
                style={{ fontFamily: 'var(--font-sans)' }}
              >
                <div className="mb-6 flex h-16 w-16 items-center justify-center rounded-full border border-white">
                  <Instagram className="h-8 w-8 text-white" strokeWidth={2} />
                </div>
                <h3 className="mb-3 text-2xl font-black text-white md:text-3xl">
                  {t.blog?.instagramTitle || 'Instagram'}
                </h3>
                <p className="mb-8 flex-1 text-base font-normal leading-relaxed text-gray-300 md:text-lg">
                  {t.blog?.instagramDesc || 'Візуальний контент, кейси проєктів та закулісся нашої роботи'}
                </p>
                <span className={ctaButtonClass}>{t.blog?.followButton || 'Підписатися'}</span>
              </a>

              <a
                href={t.blog?.telegramUrl || 'https://t.me/telebotsnowayrmchannel'}
                target="_blank"
                rel="noopener noreferrer"
                className="flex flex-col items-center text-center rounded-2xl border border-white/20 bg-black/40 p-8 md:p-10 transition-colors hover:border-white/40"
                style={{ fontFamily: 'var(--font-sans)' }}
              >
                <div className="mb-6 flex h-16 w-16 items-center justify-center rounded-full border border-white">
                  <Send className="h-8 w-8 text-white" strokeWidth={2} />
                </div>
                <h3 className="mb-3 text-2xl font-black text-white md:text-3xl">
                  {t.blog?.telegramTitle || 'Telegram канал'}
                </h3>
                <p className="mb-8 flex-1 text-base font-normal leading-relaxed text-gray-300 md:text-lg">
                  {t.blog?.telegramDesc || 'Аналітика, поради з розробки та новини зі світу технологій'}
                </p>
                <span className={ctaButtonClass}>{t.blog?.followButton || 'Підписатися'}</span>
              </a>
            </div>
          </div>
        </section>

        {/* Опис + дві колонки */}
        <section className={`bg-white py-20 md:py-28 ${SITE_PX}`}>
          <div className="mx-auto w-full">
            <div className="mb-16 md:mb-24">
              <h2 className={`${sectionHeadingClass} mb-8`} style={{ fontFamily: 'var(--font-display)' }}>
                {t.blog?.descriptionTitle || 'Наші соцмережі'}
              </h2>
              <p className="max-w-4xl text-xl font-semibold leading-relaxed text-gray-800 md:text-2xl">
                {t.blog?.description ||
                  'У нашому блозі ми ділимося досвідом розробки, кейсами успішних проєктів, корисними порадами та останніми новинами зі світу технологій. Слідкуйте за нами в соціальних мережах, щоб не пропустити нові публікації!'}
              </p>
            </div>

            <div className="grid gap-16 lg:grid-cols-2 lg:gap-24 xl:gap-32">
              <div>
                <h2 className={`${sectionHeadingClass} mb-8`} style={{ fontFamily: 'var(--font-display)' }}>
                  {t.blog?.contentTitle || 'Що ми публікуємо'}
                </h2>
                <ul className="space-y-5">
                  <li className="text-lg font-semibold leading-relaxed text-gray-800">
                    <span className="mr-3 text-xl font-black text-black">•</span>
                    {t.blog?.content1 || 'Кейси успішних проєктів та їх реалізація'}
                  </li>
                  <li className="text-lg font-semibold leading-relaxed text-gray-800">
                    <span className="mr-3 text-xl font-black text-black">•</span>
                    {t.blog?.content2 || 'Корисні поради з розробки та автоматизації'}
                  </li>
                  <li className="text-lg font-semibold leading-relaxed text-gray-800">
                    <span className="mr-3 text-xl font-black text-black">•</span>
                    {t.blog?.content3 || 'Останні новини зі світу технологій'}
                  </li>
                  <li className="text-lg font-semibold leading-relaxed text-gray-800">
                    <span className="mr-3 text-xl font-black text-black">•</span>
                    {t.blog?.content4 || 'Аналітика та досвід роботи з різними інструментами'}
                  </li>
                </ul>
              </div>

              <div>
                <h2 className={`${sectionHeadingClass} mb-8`} style={{ fontFamily: 'var(--font-display)' }}>
                  {t.blog?.benefitsTitle || 'Чому варто читати'}
                </h2>
                <ul className="space-y-5">
                  <li className="text-lg font-semibold leading-relaxed text-gray-800">
                    <span className="mr-3 text-xl font-black text-black">•</span>
                    {t.blog?.benefit1 || 'Дізнаєтеся про найкращі практики розробки'}
                  </li>
                  <li className="text-lg font-semibold leading-relaxed text-gray-800">
                    <span className="mr-3 text-xl font-black text-black">•</span>
                    {t.blog?.benefit2 || 'Отримаєте практичні інсайти для вашого бізнесу'}
                  </li>
                  <li className="text-lg font-semibold leading-relaxed text-gray-800">
                    <span className="mr-3 text-xl font-black text-black">•</span>
                    {t.blog?.benefit3 || 'Будете в курсі останніх трендів та інновацій'}
                  </li>
                  <li className="text-lg font-semibold leading-relaxed text-gray-800">
                    <span className="mr-3 text-xl font-black text-black">•</span>
                    {t.blog?.benefit4 || 'Навчитеся на реальних прикладах та кейсах'}
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </section>

      </main>
    </>
  );
}
