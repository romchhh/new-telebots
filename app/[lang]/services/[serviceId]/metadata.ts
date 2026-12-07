export const SERVICE_IDS = ['websites', 'chatbots', 'design', 'apps', 'crm'] as const;
export type ServiceId = (typeof SERVICE_IDS)[number];

export type ServiceTranslationKey =
  | 'websitesPage'
  | 'chatbotsPage'
  | 'designPage'
  | 'appsPage'
  | 'crmPage';

export const SERVICE_KEY_MAP: Record<ServiceId, ServiceTranslationKey> = {
  websites: 'websitesPage',
  chatbots: 'chatbotsPage',
  design: 'designPage',
  apps: 'appsPage',
  crm: 'crmPage',
};

export const SERVICE_IMAGES: Record<ServiceId, string> = {
  websites: '/services/services-websites.jpg',
  chatbots: '/services/services-chatbots.jpg',
  design: '/services/services-design.jpg',
  apps: '/services/services-apps-hero.jpg',
  crm: '/services/services-crm-hero.jpg',
};

export function getServiceKey(serviceId: string): ServiceId | null {
  if (SERVICE_IDS.includes(serviceId as ServiceId)) return serviceId as ServiceId;
  return null;
}

export function getServiceKeyForTranslations(serviceId: string): ServiceTranslationKey | null {
  const id = getServiceKey(serviceId);
  return id ? SERVICE_KEY_MAP[id] : null;
}

export function hasPricing(_serviceId: ServiceId): boolean {
  return true;
}

export type ServicePricingKey =
  | 'pricingChatbots'
  | 'pricingWebsites'
  | 'pricingDesign'
  | 'pricingApps'
  | 'pricingCrm';

export function getPricingKey(serviceId: ServiceId): ServicePricingKey {
  const map: Record<ServiceId, ServicePricingKey> = {
    chatbots: 'pricingChatbots',
    websites: 'pricingWebsites',
    design: 'pricingDesign',
    apps: 'pricingApps',
    crm: 'pricingCrm',
  };
  return map[serviceId];
}
