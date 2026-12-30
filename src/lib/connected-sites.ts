export type ConnectedSiteId = 'elis-calistay' | 'elis-forum';

export interface ConnectedSiteConfig {
  id: ConnectedSiteId;
  name: string;
  shortName: string;
  description: string;
  defaultUrl: string;
  urlEnvKey: string;
  apiKeyEnvKey: string;
  url: string;
  apiKey: string;
  configured: boolean;
}

export const SITE_DEFINITIONS: Omit<ConnectedSiteConfig, 'url' | 'apiKey' | 'configured'>[] = [
  {
    id: 'elis-calistay',
    name: 'Elis Sorgulama Çalıştayı 2027',
    shortName: 'Elis Çalıştay',
    description: 'Başvurular, komiteler, duyurular, özel roller ve etkinlik ayarları.',
    defaultUrl: 'https://eliscalistay-henna.vercel.app',
    urlEnvKey: 'ELIS_CALISTAY_URL',
    apiKeyEnvKey: 'ELIS_CALISTAY_API_KEY',
  },
  {
    id: 'elis-forum',
    name: 'Elis Ulusal Forum',
    shortName: 'Elis Ulusal Forum',
    description: 'Ulusal forum başvuruları, duyurular, komiteler ve etkinlik ayarları.',
    defaultUrl: '',
    urlEnvKey: 'ELIS_FORUM_URL',
    apiKeyEnvKey: 'ELIS_FORUM_API_KEY',
  },
];

function normalizeBaseUrl(raw?: string): string {
  if (!raw) return '';
  return raw.trim().replace(/\/+$/, '');
}

export function getConnectedSites(): ConnectedSiteConfig[] {
  const sharedKey = process.env.VENNY_STUDIO_API_KEY?.trim() || '';

  return SITE_DEFINITIONS.map((def) => {
    const envUrl = process.env[def.urlEnvKey];
    const url = normalizeBaseUrl(envUrl || def.defaultUrl);
    const apiKey = process.env[def.apiKeyEnvKey]?.trim() || sharedKey;

    return {
      ...def,
      url,
      apiKey,
      configured: Boolean(url && apiKey.length >= 16),
    };
  });
}

export function getConnectedSiteById(siteId: string): ConnectedSiteConfig | undefined {
  return getConnectedSites().find((site) => site.id === siteId);
}
