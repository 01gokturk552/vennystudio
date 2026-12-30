import { NextResponse } from 'next/server';
import { getConnectedSites } from '@/lib/connected-sites';

export async function GET() {
  const sites = getConnectedSites();

  const results = await Promise.all(
    sites.map(async (site) => {
      const publicMeta = {
        id: site.id,
        name: site.name,
        shortName: site.shortName,
        description: site.description,
        url: site.url,
        urlEnvKey: site.urlEnvKey,
        apiKeyEnvKey: site.apiKeyEnvKey,
        configured: site.configured,
      };

      if (!site.url) {
        return {
          ...publicMeta,
          status: 'unconfigured' as const,
          message: `${site.urlEnvKey} tanımlı değil.`,
          stats: null,
        };
      }

      if (!site.configured) {
        return {
          ...publicMeta,
          status: 'missing_key' as const,
          message: `${site.apiKeyEnvKey} (veya VENNY_STUDIO_API_KEY) eksik.`,
          stats: null,
        };
      }

      try {
        const res = await fetch(`${site.url}/api/venny/health`, {
          headers: { 'x-venny-api-key': site.apiKey },
          cache: 'no-store',
          signal: AbortSignal.timeout(6000),
        });

        const data = (await res.json().catch(() => null)) as Record<string, unknown> | null;

        if (!res.ok) {
          return {
            ...publicMeta,
            status: 'error' as const,
            message:
              (typeof data?.error === 'string' && data.error) ||
              `Bağlantı hatası (HTTP ${res.status})`,
            stats: null,
          };
        }

        return {
          ...publicMeta,
          status: data?.connected ? ('connected' as const) : ('missing_key' as const),
          message:
            (typeof data?.message === 'string' && data.message) ||
            (data?.connected ? 'Canlı bağlantı aktif.' : 'Karşı sitede API anahtarı eksik.'),
          stats: (data?.stats as Record<string, number> | null) || null,
          timestamp: typeof data?.timestamp === 'string' ? data.timestamp : null,
        };
      } catch (err) {
        console.error(`Health check failed for ${site.id}:`, err);
        return {
          ...publicMeta,
          status: 'offline' as const,
          message: 'Siteye ulaşılamadı veya zaman aşımına uğradı.',
          stats: null,
        };
      }
    })
  );

  return NextResponse.json({ sites: results });
}
