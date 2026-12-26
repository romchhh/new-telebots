import type { ServiceLongFormBundle } from './types';
import type { ServiceSeoSlug } from './types';

const priceFaq =
  'Exact pricing is confirmed after a free consultation and agreed scope; tier guidance is in the pricing table below on this page.';

export const EN_SERVICE_LONGFORM: Record<ServiceSeoSlug, ServiceLongFormBundle> = {
  chatbots: {
    audienceSection: {
      title: 'Who this is',
      titleAccent: 'for:',
      items: [
        'E-commerce brands taking orders and payments in Telegram',
        'Service businesses (salons, clinics, studios) needing automated booking',
        'Education projects: access, reminders, assignments',
        'Real estate agencies: shortlists and meeting requests',
        'HoReCa: menus, table booking, delivery flows',
        'B2B teams qualifying leads and booking demos',
        'Media and communities with gated access or subscriptions',
      ],
    },
    aboutParagraphs: [
      'Messengers are where customers expect fast answers without extra steps. A Telegram bot is more than an auto-reply: it is a sales and service channel that runs 24/7 and scales with traffic.',
      'TeleBots ships chatbots end-to-end for teams of any size — from lead capture to catalogs, payments, CRM, and AI-assisted replies. With 200+ shipped projects, we know which architectures survive real production load.',
      'The process stays transparent: consultation, spec, build, documentation, and team onboarding. After launch we stay available — support and iteration are scoped separately.',
      'We work with Python (aiogram, Pyrogram, Telethon), Node.js, and integrations such as Mono, LiqPay, WayForPay, Stripe, AmoCRM, HubSpot, and Google Sheets. A first scenario prototype can land quickly after kickoff; full builds typically take 2–4 weeks depending on scope.',
    ],
    whatWeDoTitle: 'What we build',
    whatWeDoItems: [
      {
        title: 'Sales bots in Telegram',
        body: 'Catalogs or services in chat, cart, checkout, and online payments via Mono, LiqPay, or WayForPay. Customers complete the journey inside the messenger while orders sync to CRM or Sheets automatically.',
      },
      {
        title: 'Booking bots',
        body: 'Slot discovery, reservations, and reminders (e.g., one day and one hour before). Ideal for salons, therapists, doctors, tutors, and trainers.',
      },
      {
        title: 'Customer support bots',
        body: 'FAQ, order status, delivery rules, and pricing 24/7. Complex threads can hand off to a human agent while reducing repetitive workload.',
      },
      {
        title: 'AI assistants with GPT',
        body: 'OpenAI GPT for nuanced answers, triage, and recommendations grounded in your knowledge base — FAQs, catalogs, and policies — with guardrails for brand tone.',
      },
      {
        title: 'Broadcasts and notifications',
        body: 'Segmented outreach, promos, reminders, and order updates triggered automatically without manual lists.',
      },
    ],
    techTitle: 'Technology & integrations',
    techLines: [
      'Platforms: Telegram, WhatsApp Business API, Viber, Facebook Messenger',
      'Languages & frameworks: Python (aiogram 3, Pyrogram, Telethon), Node.js',
      'Payments: Mono (Monobank), LiqPay, WayForPay, Stripe',
      'CRM: AmoCRM, HubSpot, Pipedrive, Google Sheets',
      'Databases: PostgreSQL, MongoDB, SQLite',
      'AI: OpenAI GPT-4o, function calling, RAG when required',
      'Hosting: VPS/cloud (DigitalOcean, Hetzner, and similar) sized for your load',
    ],
    faqTitle: 'FAQ',
    faq: [
      { question: 'How much does a Telegram bot cost?', answer: priceFaq },
      {
        question: 'How long does development take?',
        answer:
          'Simple bots: about 1–2 weeks. Flows with payments and integrations: 2–4 weeks. We can demo a first scenario quickly after kickoff once scope is agreed.',
      },
      {
        question: 'Is a Telegram bot suitable for small businesses?',
        answer:
          'Yes. Even a modest volume of daily conversations benefits from faster replies, fewer missed leads, and less manual coordination.',
      },
      {
        question: 'Do you provide post-launch support?',
        answer:
          'Yes. We agree support windows, fixes, and feature iterations separately and hand over access with a short enablement for your team.',
      },
      {
        question: 'Do you build bots for WhatsApp and Viber?',
        answer:
          'Yes — Telegram, WhatsApp Business API, Viber, and Facebook Messenger, including multi-channel setups when needed.',
      },
      {
        question: 'Can a bot connect to an existing website?',
        answer:
          'Yes. Buttons, forms, and UTMs can route leads into the bot and onward to CRM or your database automatically.',
      },
      {
        question: 'Is a Telegram bot for sale as a ready product?',
        answer:
          'Ready flows live in the catalog. A custom bot is built around your process; a Telegram bot for sale as a template is a different starting point from a tailored build.',
      },
      {
        question: 'What is a typical Telegram bot price?',
        answer:
          'A Telegram bot price starts at $100 for a short lead or booking flow. Payments, CRM, and a catalog raise the quote after we read the brief.',
      },
    ],
  },
  websites: {
    audienceSection: {
      title: 'Website development fits',
      titleAccent: 'if you:',
      items: [
        'Need a fast, modern site that looks right on every device',
        'Want lead capture and payments without a fragile plugin stack',
        'Plan an online store or catalog with a practical admin',
        'Care about SEO foundations and clear analytics',
        'Need CRM, messenger, email, or ad platform integrations',
        'Want to avoid rigid builders with identical templates',
        'Prefer an end-to-end partner from structure to launch and care',
      ],
    },
    aboutParagraphs: [
      'Your site is often the first impression online — it should move visitors toward a conversation or purchase. TeleBots builds conversion-minded sites that stay fast, accessible, and SEO-aware.',
      'We ship on Next.js, React, and TypeScript for strong PageSpeed scores, predictable architecture, and maintainable content tooling. Design and engineering stay in one team so nothing gets lost in handoffs.',
      'Deliveries include analytics, forms, CRM and messenger hooks, and technical SEO from day one. Timelines are agreed upfront; after launch we help with training and ongoing support.',
      'Budget depends on pages, integrations, and design depth — we provide a clear estimate after a short brief; tier guidance lives in the table below.',
    ],
    whatWeDoTitle: 'Site types we deliver',
    whatWeDoItems: [
      {
        title: 'Landing page',
        body: 'Single high-conversion page: offer, proof, cases, testimonials, CTA. Great for launches, promos, or paid traffic. Responsive by default with forms or deep links to chat.',
      },
      {
        title: 'Business card website',
        body: '3–6 pages for a company or expert: services, about, portfolio, contacts — enough structure to build trust quickly.',
      },
      {
        title: 'Corporate website',
        body: 'Richer IA: multiple service lines, team, cases, blog, FAQ. CRM, analytics, and chat integrations with room to grow without rebuilding everything.',
      },
      {
        title: 'E-commerce',
        body: 'Catalog with filters, PDP, cart, checkout, payments (LiqPay, WayForPay, Stripe, etc.), customer area, admin. Optional sync with inventory or external feeds.',
      },
      {
        title: 'Professional practice site',
        body: 'Personal brand site with booking (Google Calendar, Calendly, or custom), services, testimonials, and privacy-conscious copy.',
      },
    ],
    techTitle: 'Technical stack',
    techLines: [
      'Frontend: Next.js 14+, React, TypeScript',
      'Styling: Tailwind CSS, CSS Modules, or styled-components depending on the project',
      'CMS: Sanity, Strapi, Contentful, or a custom admin when needed',
      'Hosting: Vercel, DigitalOcean, Hetzner — matched to data residency and traffic',
      'Server: Ubuntu, Nginx, PM2, SSL (Let’s Encrypt)',
      'Databases: PostgreSQL, MongoDB',
    ],
    faqTitle: 'FAQ',
    faq: [
      { question: 'How much does a turnkey website cost?', answer: priceFaq },
      {
        question: 'How long does a project take?',
        answer:
          'Landing pages: from a few days. Brochure sites: about 1–2 weeks. Corporate builds: 2–4 weeks. Stores depend on catalog depth and integrations — we document timelines in the proposal.',
      },
      {
        question: 'Do you help with SEO after launch?',
        answer:
          'We bake in technical SEO during build. Ongoing content or link building can be scoped separately if you need growth support.',
      },
      {
        question: 'Can I order only design or only development?',
        answer:
          'Yes — Figma-only design, implementation from existing mockups, or optimization of an existing codebase.',
      },
      {
        question: 'Do you maintain sites after launch?',
        answer:
          'Yes. We offer maintenance retainers for updates, monitoring, and iterative improvements.',
      },
    ],
    websitesExtras: {
      scopeTitle: 'What is typically included',
      scopeItems: [
        'Discovery on niche and competitors',
        'IA / wireframes in Figma',
        'Visual design aligned to your brand',
        'Responsive implementation',
        'SEO basics: metadata, sitemap.xml, robots.txt',
        'Performance tuning (Core Web Vitals / PageSpeed)',
        'Lead forms to Telegram or email',
        'Google Analytics & Search Console wiring',
        'Deployment with SSL',
        'Handover training and access transfer',
        'Post-launch support by agreement',
      ],
    },
  },
  design: {
    audienceSection: {
      title: 'Design with us',
      titleAccent: 'if you:',
      items: [
        'Launch or rebrand and need a logo plus core visual system',
        'Your site or app feels dated — you need modern UI/UX',
        'You need Figma files that developers can ship faithfully',
        'You publish across print and social — you need consistent colors and type',
        'You have engineering — you need specs and components',
        'Brand recognition must stay consistent across touchpoints',
      ],
    },
    aboutParagraphs: [
      'Design signals trust before a single line of copy is read. Inconsistent visuals across channels quietly erodes confidence — we fix that with a structured process and deliverables you can reuse everywhere.',
      'TeleBots covers design end-to-end: logos and brand systems, UI/UX for web and apps, and production-ready Figma kits. Our designer works across e-commerce, B2B, healthcare, education, and HoReCa.',
      'Interfaces are planned for outcomes — hierarchy, color, and typography support conversion and recognition. You receive print- and web-ready assets, guidelines, and dev-ready mockups.',
    ],
    whatWeDoTitle: 'Design services',
    whatWeDoItems: [
      {
        title: 'Logo & visual identity',
        body: 'New marks or redesigns with multiple concepts and revision rounds. Palette, typography, patterns, and icons. Deliverables include AI, SVG, PNG (light/dark).',
      },
      {
        title: 'Brand book',
        body: 'Rules for logo usage, color, type, spacing, and off-limits treatments. Templates for social posts and decks so partners stay on-brand.',
      },
      {
        title: 'UI/UX for websites',
        body: 'Wireframes to full Figma UI for desktop and mobile, auto-layout, annotations, optional competitor scan and customer journey mapping.',
      },
      {
        title: 'UI/UX for Telegram Mini Apps',
        body: 'Layouts that respect platform constraints on iOS and Android, componentized Figma libraries for faster build-out.',
      },
      {
        title: 'Social templates',
        body: 'Posts, stories, covers, and highlights aligned to your brand system.',
      },
      {
        title: 'Print & corporate collateral',
        body: 'Business cards, flyers, banners, presentations — print-ready files (CMYK, 300 dpi, bleed).',
      },
    ],
    techTitle: 'Tooling & handoff',
    techLines: [
      'Figma for prototypes, UI kits, and auto-layout',
      'Adobe Illustrator / Photoshop for logos and print',
      'Components and tokens for predictable dev handoff',
      'Alignment with existing brand manuals when provided',
    ],
    faqTitle: 'FAQ',
    faq: [
      { question: 'How much does a logo project cost?', answer: priceFaq },
      {
        question: 'Which file formats do we receive?',
        answer:
          'AI/SVG/PNG/PDF for identity work; Figma projects with structured components for UI/UX engagements.',
      },
      {
        question: 'Is there a design portfolio?',
        answer: 'Yes — browse the portfolio section on this site for branding and interface case studies.',
      },
      {
        question: 'How long does a logo take?',
        answer:
          'Depends on rounds and touchpoints; we align timelines after the brief. Tier guidance sits in the pricing table below.',
      },
      {
        question: 'Do you redesign existing logos?',
        answer:
          'Yes — we modernize marks for digital use, refresh typography and palettes, and export updated asset packs.',
      },
      {
        question: 'Do you support startups and MVPs?',
        answer:
          'Yes — compact packages for logo, base system, and UI for a landing page or app screen set, expandable after validation.',
      },
    ],
    designExtras: {
      processTitle: 'Our process',
      processItems: [
        'Brief: async form or live call to capture goals and constraints',
        'Analysis: market, competitors, and audience signals',
        'Concepts: 2–3 directions to choose from',
        'Refinement: iterative polish to the signed-off direction',
        'Delivery: all agreed formats, brand guidelines, and Figma components',
      ],
    },
  },
  apps: {
    audienceSection: {
      title: 'App development is a fit',
      titleAccent: 'if you:',
      items: [
        'Need an iOS and Android app with one backend',
        'Are launching an MVP: catalog, account, leads or payments',
        'Want push, auth and analytics from the first release',
        'Plan App Store and Google Play publishing',
        'Need CRM, payments, site or bot API integrations',
        'Want a team from brief and prototype to store release',
      ],
    },
    aboutParagraphs: [
      'A mobile app is the channel that stays in the customer’s pocket: push, quick account access, payments without extra browser tabs. We ship MVPs to validate ideas — not year-long “perfect” products.',
      'Typical stack: React Native or Flutter for iOS and Android from one codebase; native modules when needed. Backend, admin and analytics ship in the same cycle as the screens.',
      'After release we stay for updates, store review help and new features — we do not disappear after handoff.',
    ],
    whatWeDoTitle: 'What app development includes',
    whatWeDoItems: [
      {
        title: 'MVP to validate the idea',
        body: 'Key screens, auth, basic analytics. A fast path to TestFlight / Play internal testing.',
      },
      {
        title: 'Product app',
        body: 'Catalog, personal account, payments, CRM/API, content admin and user roles.',
      },
      {
        title: 'Push and retention',
        body: 'Firebase / APNs: transactional and marketing notifications with segmentation.',
      },
      {
        title: 'Store publishing',
        body: 'Builds, metadata, screenshots, and help with App Store and Google Play review.',
      },
      {
        title: 'Integrations',
        body: 'Payments, your site, Telegram bot, CRM — shared order and status logic.',
      },
      {
        title: 'Post-launch support',
        body: 'SDK updates, small features, crash monitoring and regular releases.',
      },
    ],
    techTitle: 'Technologies',
    techLines: [
      'React Native or Flutter — cross-platform iOS/Android',
      'Swift / Kotlin — native modules when needed',
      'Node.js / Nest / Firebase — backend and realtime',
      'CI/CD: TestFlight, Play Console, GitHub Actions',
    ],
    faqTitle: 'FAQ',
    faq: [
      {
        question: 'How much does an app cost?',
        answer: priceFaq,
      },
      {
        question: 'React Native, Flutter, or native?',
        answer:
          'For most business MVPs we recommend cross-platform: faster and cheaper to maintain one codebase. Native when you need deep system APIs or platform-specific UX.',
      },
      {
        question: 'How long does an MVP take?',
        answer:
          'Typically 4–8 weeks depending on screens and integrations. Timeline is fixed after the brief.',
      },
      {
        question: 'Do you publish to App Store and Google Play?',
        answer:
          'Yes. We help with developer accounts, builds, metadata and review.',
      },
      {
        question: 'Can we start with design only?',
        answer:
          'Yes. UI/UX in Figma can be scoped alone or with development — fewer rewrites after coding starts.',
      },
    ],
  },
  crm: {
    audienceSection: {
      title: 'Custom CRM for your company',
      titleAccent: 'is a fit if:',
      items: [
        'You have requirements generic SaaS “for everyone” does not cover',
        'You need your own entities and modules for your company’s process',
        'Access roles must mirror departments and responsibility zones',
        'Leads from bot, site and email must land in your fields',
        'Your KPI on the dashboard — not boxed template widgets',
        'Code and data stay yours for ongoing development',
      ],
    },
    aboutParagraphs: [
      'We develop custom CRM systems for individual companies: first we capture unique requirements, then we assemble modules, roles and integrations for that process — not the other way around.',
      'Typical custom requests we deliver: dedicated work zones (e.g. farm + CRM), product catalog + inquiry queue, sales/marketing KPI and referrals, time/project tracking, non-standard ACL, API and migration from Excel or other SaaS.',
      'Lumen, AdFocus and Elf Duck are three different companies with different specs. What they share: the system mirrors their process 1:1, data does not get lost in chats, and the client owns the code.',
    ],
    whatWeDoTitle: 'Custom requests we deliver',
    whatWeDoItems: [
      {
        title: 'Modules for your company’s niche',
        body: 'Not just “leads and deals”: catalog and inquiries, farm zone, SKU insights, hour tracking, referrals — what boxed CRM lacks but your process needs.',
      },
      {
        title: 'Roles and access zones',
        body: 'Superadmin, manager, executor, separate departments. Who sees sales, who sees only their module. No “everyone in one table”.',
      },
      {
        title: 'Dashboard for your KPIs',
        body: 'Revenue, repeat purchases, active accounts, lead queue — widgets from your brief, without paying for unused SaaS blocks.',
      },
      {
        title: 'Integrations into your stack',
        body: 'Telegram bot, site forms, email, payments, Google Sheets, external APIs — statuses stay in sync without manual copying.',
      },
      {
        title: 'Migration from sheets and SaaS',
        body: 'We move clients, deals and history from Excel / Sheets / another CRM into your new system with field validation.',
      },
      {
        title: 'Code and growth on your side',
        body: 'Repo, database, documentation. After launch we add modules for new company requirements — without vendor lock-in.',
      },
    ],
    techTitle: 'Technologies',
    techLines: [
      'Backend: FastAPI, Flask, Node.js / Nest — per company spec',
      'UI: HTMX/Jinja or React/Next for the custom workspace',
      'DB: PostgreSQL with migrations',
      'Auth: roles and ACL per section / zone',
      'Integrations: Telegram, SMTP/Gmail, REST webhooks',
    ],
    faqTitle: 'FAQ',
    faq: [
      {
        question: 'How much does a custom CRM cost?',
        answer: priceFaq,
      },
      {
        question: 'How is this different from AmoCRM / Bitrix?',
        answer:
          'Boxed CRM is faster to start but forces you into its fields. Custom CRM is for unique modules, roles, zones or integrations — like in the Lumen, AdFocus and Elf Duck cases.',
      },
      {
        question: 'What custom requests have you delivered before?',
        answer:
          'Dedicated farm+CRM zones with 4 roles; studio admin (catalog, inquiries, media, ACL); e-commerce workspace with sales/marketing KPI, referrals and SKU insights; migrations from spreadsheets and APIs for adjacent services.',
      },
      {
        question: 'How long until the first release?',
        answer:
          'Typically 3–8 weeks after a brief on custom requirements and an agreed module list.',
      },
      {
        question: 'Who owns the code and data?',
        answer:
          'You do. We hand over the repo, server/DB access and short documentation for your team.',
      },
    ],
  },

};
