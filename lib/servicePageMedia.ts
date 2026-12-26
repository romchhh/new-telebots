import type { ServiceId } from '@/app/[lang]/services/[serviceId]/metadata';
import { SERVICE_IMAGES } from '@/app/[lang]/services/[serviceId]/metadata';

export type ServicePageMedia = {
  /** Велике фото поруч із текстом «що входить» */
  feature: string;
  /** Стрічка з 3 кадрів після outcomes */
  strip: [string, string, string];
  /** Широкий кадр перед тарифами */
  wide: string;
};

export const SERVICE_PAGE_MEDIA: Record<ServiceId, ServicePageMedia> = {
  websites: {
    feature: '/other/workspace-laptop-rocks-cinematic.jpg',
    strip: [
      '/services/services-websites.jpg',
      '/other/workspace-laptop-code.jpg',
      '/services/services-mobile-showcase.png',
    ],
    wide: '/other/workspace-laptop-code.jpg',
  },
  chatbots: {
    feature: '/other/workspace-laptop-phone.jpg',
    strip: [
      '/services/services-chatbots.jpg',
      '/other/archive-iphone.jpg',
      '/services/services-mobile-showcase.png',
    ],
    wide: '/other/workspace-laptop-phone.jpg',
  },
  design: {
    feature: '/portfolio/portfolio-emaro-autocare.jpg',
    strip: [
      '/portfolio/portfolio-royal-glow.jpg',
      '/portfolio/portfolio-zavadska.jpg',
      '/portfolio/portfolio-dente.jpg',
    ],
    wide: '/portfolio/portfolio-royal-glow.jpg',
  },
  apps: {
    feature: '/other/workspace-laptop-code.jpg',
    strip: [
      '/services/services-apps.jpg',
      '/other/workspace-laptop-rocks-cinematic.jpg',
      '/other/archive-iphone.jpg',
    ],
    wide: '/other/workspace-laptop-rocks-cinematic.jpg',
  },
  crm: {
    feature: '/services/services-crm.jpg',
    strip: [
      '/portfolio/portfolio-lumen-crm.jpg',
      '/portfolio/portfolio-adfocus-crm.jpg',
      '/portfolio/portfolio-elf-duck-crm.jpg',
    ],
    wide: '/services/services-crm-hero.jpg',
  },
};

export function getServicePageMedia(serviceId: ServiceId): ServicePageMedia {
  return SERVICE_PAGE_MEDIA[serviceId] ?? {
    feature: SERVICE_IMAGES[serviceId],
    strip: [SERVICE_IMAGES[serviceId], SERVICE_IMAGES[serviceId], SERVICE_IMAGES[serviceId]],
    wide: SERVICE_IMAGES[serviceId],
  };
}
