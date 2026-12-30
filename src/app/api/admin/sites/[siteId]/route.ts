import { NextRequest, NextResponse } from 'next/server';
import { getConnectedSiteById } from '@/lib/connected-sites';

export async function GET(
  _request: NextRequest,
  { params }: { params: Promise<{ siteId: string }> }
) {
  const { siteId } = await params;
  const site = getConnectedSiteById(siteId);

  if (!site) {
    return NextResponse.json({ error: 'Site bulunamadı.' }, { status: 404 });
  }

  if (!site.configured) {
    return NextResponse.json(
      {
        error: `${site.name} henüz yapılandırılmamış (${site.urlEnvKey} / ${site.apiKeyEnvKey}).`,
        configured: false,
      },
      { status: 400 }
    );
  }

  try {
    const [healthRes, manageRes] = await Promise.all([
      fetch(`${site.url}/api/venny/health`, {
        headers: { 'x-venny-api-key': site.apiKey },
        cache: 'no-store',
        signal: AbortSignal.timeout(7000),
      }),
      fetch(`${site.url}/api/venny/manage`, {
        headers: { 'x-venny-api-key': site.apiKey },
        cache: 'no-store',
        signal: AbortSignal.timeout(7000),
      }),
    ]);

    const healthData = await healthRes.json().catch(() => null);
    const manageData = await manageRes.json().catch(() => null);

    if (!manageRes.ok) {
      return NextResponse.json(
        {
          error:
            (manageData && typeof manageData.error === 'string' && manageData.error) ||
            `Site yönetim verileri alınamadı (HTTP ${manageRes.status}).`,
        },
        { status: manageRes.status }
      );
    }

    return NextResponse.json({
      site: {
        id: site.id,
        name: site.name,
        shortName: site.shortName,
        url: site.url,
      },
      health: healthData,
      manage: manageData,
    });
  } catch (err) {
    console.error(`Site manage GET failed for ${siteId}:`, err);
    return NextResponse.json(
      { error: 'Karşı siteye bağlanırken bir hata oluştu.' },
      { status: 502 }
    );
  }
}

export async function PATCH(
  request: NextRequest,
  { params }: { params: Promise<{ siteId: string }> }
) {
  const { siteId } = await params;
  const site = getConnectedSiteById(siteId);

  if (!site) {
    return NextResponse.json({ error: 'Site bulunamadı.' }, { status: 404 });
  }

  if (!site.configured) {
    return NextResponse.json(
      { error: `${site.name} yapılandırılmamış.` },
      { status: 400 }
    );
  }

  try {
    const body = await request.json();

    const upstream = await fetch(`${site.url}/api/venny/manage`, {
      method: 'PATCH',
      headers: {
        'Content-Type': 'application/json',
        'x-venny-api-key': site.apiKey,
      },
      body: JSON.stringify(body),
      cache: 'no-store',
      signal: AbortSignal.timeout(8000),
    });

    const data = await upstream.json().catch(() => null);

    if (!upstream.ok) {
      return NextResponse.json(
        {
          error:
            (data && typeof data.error === 'string' && data.error) ||
            `Ayarlar güncellenemedi (HTTP ${upstream.status}).`,
        },
        { status: upstream.status }
      );
    }

    return NextResponse.json(data);
  } catch (err) {
    console.error(`Site manage PATCH failed for ${siteId}:`, err);
    return NextResponse.json(
      { error: 'Güncelleme karşı siteye iletilemedi.' },
      { status: 502 }
    );
  }
}
