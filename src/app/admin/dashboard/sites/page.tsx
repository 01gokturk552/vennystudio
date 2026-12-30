'use client';

import React, { useEffect, useState, useCallback, Suspense } from 'react';
import { useSearchParams } from 'next/navigation';

interface SiteOverview {
  id: string;
  name: string;
  shortName: string;
  description: string;
  url: string;
  urlEnvKey: string;
  apiKeyEnvKey: string;
  configured: boolean;
  status: 'connected' | 'missing_key' | 'unconfigured' | 'offline' | 'error';
  message: string;
  stats: Record<string, number> | null;
}

interface RemoteSettings {
  event_date?: string;
  venue?: string;
  instagram_url?: string;
  application_open?: boolean;
  updated_at?: string;
}

interface RemoteAnnouncement {
  id: string | number;
  title: string;
  published: boolean;
  created_at: string;
}

interface RemoteRole {
  id: string | number;
  name: string;
  color: string;
  position: number;
}

const statusStyles: Record<SiteOverview['status'], { label: string; className: string }> = {
  connected: { label: 'Canlı Bağlı', className: 'bg-emerald-500/15 text-emerald-300 border-emerald-500/30' },
  missing_key: { label: 'API Anahtarı Eksik', className: 'bg-[#ffd01a]/15 text-[#ffd01a] border-[#ffd01a]/30' },
  unconfigured: { label: 'URL Tanımlı Değil', className: 'bg-zinc-500/15 text-zinc-300 border-zinc-500/30' },
  offline: { label: 'Ulaşılamadı', className: 'bg-red-500/15 text-red-300 border-red-500/30' },
  error: { label: 'Bağlantı Hatası', className: 'bg-red-500/15 text-red-300 border-red-500/30' },
};

function SitesHubContent() {
  const searchParams = useSearchParams();
  const initialSite = searchParams.get('site') || 'elis-calistay';

  const [sites, setSites] = useState<SiteOverview[]>([]);
  const [selectedId, setSelectedId] = useState<string>(initialSite);
  const [loadingSites, setLoadingSites] = useState(true);

  const [loadingDetail, setLoadingDetail] = useState(false);
  const [detailError, setDetailError] = useState<string | null>(null);
  const [settings, setSettings] = useState<RemoteSettings>({});
  const [announcements, setAnnouncements] = useState<RemoteAnnouncement[]>([]);
  const [roles, setRoles] = useState<RemoteRole[]>([]);
  const [remoteStats, setRemoteStats] = useState<Record<string, number> | null>(null);

  const [saving, setSaving] = useState(false);
  const [saveMessage, setSaveMessage] = useState<{ type: 'ok' | 'err'; text: string } | null>(null);

  const fetchSites = useCallback(async () => {
    setLoadingSites(true);
    try {
      const res = await fetch('/api/admin/sites');
      const data = await res.json();
      if (Array.isArray(data?.sites)) {
        setSites(data.sites);
      }
    } catch (err) {
      console.error('Failed to fetch sites:', err);
    } finally {
      setLoadingSites(false);
    }
  }, []);

  const fetchDetail = useCallback(async (siteId: string) => {
    setLoadingDetail(true);
    setDetailError(null);
    setSaveMessage(null);
    try {
      const res = await fetch(`/api/admin/sites/${siteId}`);
      const data = await res.json().catch(() => null);
      if (!res.ok) {
        setDetailError(data?.error || 'Bağlantı kurulamadı.');
        setSettings({});
        setAnnouncements([]);
        setRoles([]);
        setRemoteStats(null);
        return;
      }

      setSettings(data?.manage?.settings || {});
      setAnnouncements(Array.isArray(data?.manage?.announcements) ? data.manage.announcements : []);
      setRoles(Array.isArray(data?.manage?.roles) ? data.manage.roles : []);
      setRemoteStats(data?.health?.stats || null);
    } catch {
      setDetailError('Siteye bağlanırken ağ hatası oluştu.');
    } finally {
      setLoadingDetail(false);
    }
  }, []);

  useEffect(() => {
    let active = true;
    const load = async () => {
      try {
        const res = await fetch('/api/admin/sites');
        const data = await res.json();
        if (active && Array.isArray(data?.sites)) {
          setSites(data.sites);
        }
      } catch (err) {
        console.error('Failed to fetch sites:', err);
      } finally {
        if (active) setLoadingSites(false);
      }
    };
    load();
    return () => {
      active = false;
    };
  }, []);

  useEffect(() => {
    if (!selectedId) return;
    let active = true;
    const loadDetail = async () => {
      try {
        const res = await fetch(`/api/admin/sites/${selectedId}`);
        const data = await res.json().catch(() => null);
        if (!active) return;
        if (!res.ok) {
          setDetailError(data?.error || 'Bağlantı kurulamadı.');
          setSettings({});
          setAnnouncements([]);
          setRoles([]);
          setRemoteStats(null);
          return;
        }
        setDetailError(null);
        setSaveMessage(null);
        setSettings(data?.manage?.settings || {});
        setAnnouncements(Array.isArray(data?.manage?.announcements) ? data.manage.announcements : []);
        setRoles(Array.isArray(data?.manage?.roles) ? data.manage.roles : []);
        setRemoteStats(data?.health?.stats || null);
      } catch {
        if (active) setDetailError('Siteye bağlanırken ağ hatası oluştu.');
      } finally {
        if (active) setLoadingDetail(false);
      }
    };
    loadDetail();
    return () => {
      active = false;
    };
  }, [selectedId]);

  const handleSaveSettings = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    setSaveMessage(null);
    try {
      const res = await fetch(`/api/admin/sites/${selectedId}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          eventDate: settings.event_date || '',
          venue: settings.venue || '',
          instagramUrl: settings.instagram_url || '',
          applicationOpen: Boolean(settings.application_open),
        }),
      });
      const data = await res.json().catch(() => null);
      if (!res.ok) {
        setSaveMessage({ type: 'err', text: data?.error || 'Güncelleme başarısız.' });
        return;
      }
      if (data?.settings) setSettings(data.settings);
      setSaveMessage({ type: 'ok', text: 'Ayarlar karşı sitede başarıyla güncellendi.' });
    } catch {
      setSaveMessage({ type: 'err', text: 'İstek gönderilemedi.' });
    } finally {
      setSaving(false);
    }
  };

  const selectedSite = sites.find((s) => s.id === selectedId) || sites[0];

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <p className="text-[11px] uppercase tracking-[0.28em] text-[#ffd01a] font-semibold mb-2">
            Multi-Site Control Hub
          </p>
          <h1 className="font-display text-3xl sm:text-4xl font-bold text-[#faf7ee]">
            Bağlı Siteler
          </h1>
          <p className="text-sm text-[#9e9a8e] mt-1">
            Elis Çalıştay ve Elis Ulusal Forum sitelerini tek merkezden yönet.
          </p>
        </div>

        <button
          type="button"
          onClick={() => {
            fetchSites();
            if (selectedId) fetchDetail(selectedId);
          }}
          className="px-5 py-2.5 rounded-full border border-[#ffd01a]/40 text-[#ffd01a] text-xs uppercase tracking-[0.14em] font-semibold hover:bg-[#ffd01a] hover:text-[#050505] transition-colors cursor-pointer"
        >
          Yenile
        </button>
      </div>

      {/* Site Selector Cards */}
      {loadingSites ? (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          <div className="h-32 rounded-2xl bg-[#0c0c0e] border border-[#faf7ee]/10 animate-pulse" />
          <div className="h-32 rounded-2xl bg-[#0c0c0e] border border-[#faf7ee]/10 animate-pulse" />
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {sites.map((site) => {
            const st = statusStyles[site.status];
            const isSelected = site.id === selectedId;
            return (
              <button
                key={site.id}
                type="button"
                onClick={() => setSelectedId(site.id)}
                className={`text-left rounded-2xl p-6 border transition-all cursor-pointer ${
                  isSelected
                    ? 'bg-[#12100a] border-[#ffd01a]'
                    : 'bg-[#0c0c0e] border-[#faf7ee]/10 hover:border-[#faf7ee]/30'
                }`}
              >
                <div className="flex items-start justify-between gap-3 mb-2">
                  <h2 className="font-display text-xl font-bold text-[#faf7ee]">{site.shortName}</h2>
                  <span className={`text-[11px] font-semibold px-3 py-1 rounded-full border ${st.className}`}>
                    {st.label}
                  </span>
                </div>
                <p className="text-xs text-[#9e9a8e] mb-2">{site.description}</p>
                <p className="text-xs text-[#ffd01a]/80 truncate">
                  {site.url || 'URL henüz eklenmemiş'}
                </p>
              </button>
            );
          })}
        </div>
      )}

      {/* Selected Site Panel */}
      {selectedSite && (
        <div className="space-y-6">
          {loadingDetail ? (
            <div className="rounded-3xl bg-[#0c0c0e] border border-[#faf7ee]/10 p-10 text-center text-sm text-[#9e9a8e]">
              {selectedSite.shortName} verileri yükleniyor...
            </div>
          ) : detailError ? (
            <div className="rounded-3xl bg-[#0c0c0e] border border-[#ffd01a]/30 p-7 sm:p-9 space-y-5">
              <div>
                <h3 className="font-display text-xl font-bold text-[#faf7ee] mb-1">
                  {selectedSite.name} Bağlantı Kurulumu
                </h3>
                <p className="text-sm text-[#ffd01a]">{detailError}</p>
              </div>

              <div className="rounded-2xl bg-[#050505] border border-[#faf7ee]/10 p-5 text-xs text-[#faf7ee]/85 space-y-2.5 leading-relaxed">
                <p className="font-semibold text-[#ffd01a] uppercase tracking-wider">
                  Bağlantıyı aktif etmek için gereken adımlar
                </p>
                <p>
                  1. Karşı sitede (Vercel / .env.local) güçlü bir <code className="text-[#ffd01a]">VENNY_STUDIO_API_KEY</code> tanımla (en az 16 karakter).
                </p>
                <p>
                  2. Venny Studio projesinde (Vercel / .env.local) şu değişkenleri ekle:
                </p>
                <pre className="p-3 rounded-xl bg-[#0c0c0e] border border-[#faf7ee]/10 text-[#ffd01a] overflow-x-auto">
{`${selectedSite.urlEnvKey}=${selectedSite.url || '<site_adresi>'}
${selectedSite.apiKeyEnvKey}=<aynı_api_anahtarı>`}
                </pre>
                <p className="text-[#9e9a8e]">
                  Not: Tüm Elis sitelerinde aynı anahtarı kullanacaksan Venny Studio tarafında tek bir <code className="text-[#faf7ee]">VENNY_STUDIO_API_KEY</code> tanımlaman da yeterlidir.
                </p>
              </div>
            </div>
          ) : (
            <>
              {/* Remote Stats */}
              {remoteStats && (
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                  {[
                    { label: 'Başvurular', value: remoteStats.applications ?? 0 },
                    { label: 'Komiteler', value: remoteStats.committees ?? 0 },
                    { label: 'Duyurular', value: remoteStats.announcements ?? 0 },
                    { label: 'Kullanıcılar', value: remoteStats.users ?? 0 },
                  ].map((item) => (
                    <div
                      key={item.label}
                      className="rounded-2xl bg-[#0c0c0e] border border-[#faf7ee]/10 p-5"
                    >
                      <p className="text-[11px] uppercase tracking-[0.2em] text-[#9e9a8e] mb-2">
                        {item.label}
                      </p>
                      <p className="font-display text-3xl font-bold text-[#ffd01a]">{item.value}</p>
                    </div>
                  ))}
                </div>
              )}

              {/* Remote Settings Form + Lists */}
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
                <form
                  onSubmit={handleSaveSettings}
                  className="lg:col-span-6 rounded-3xl bg-[#0c0c0e] border border-[#faf7ee]/10 p-6 sm:p-7 space-y-5"
                >
                  <div>
                    <h3 className="font-display text-xl font-bold text-[#faf7ee]">
                      Uzaktan Etkinlik Ayarları
                    </h3>
                    <p className="text-xs text-[#9e9a8e] mt-1">
                      Kaydettiğinde doğrudan {selectedSite.shortName} veritabanında güncellenir.
                    </p>
                  </div>

                  <div>
                    <label className="block text-[11px] uppercase tracking-[0.18em] text-[#9e9a8e] mb-1.5">
                      Etkinlik Tarihi
                    </label>
                    <input
                      type="text"
                      value={settings.event_date || ''}
                      onChange={(e) => setSettings({ ...settings, event_date: e.target.value })}
                      className="w-full rounded-xl bg-[#050505] border border-[#faf7ee]/15 px-4 py-3 text-sm text-[#faf7ee] focus:border-[#ffd01a] focus:outline-none"
                    />
                  </div>

                  <div>
                    <label className="block text-[11px] uppercase tracking-[0.18em] text-[#9e9a8e] mb-1.5">
                      Mekân
                    </label>
                    <input
                      type="text"
                      value={settings.venue || ''}
                      onChange={(e) => setSettings({ ...settings, venue: e.target.value })}
                      className="w-full rounded-xl bg-[#050505] border border-[#faf7ee]/15 px-4 py-3 text-sm text-[#faf7ee] focus:border-[#ffd01a] focus:outline-none"
                    />
                  </div>

                  <div>
                    <label className="block text-[11px] uppercase tracking-[0.18em] text-[#9e9a8e] mb-1.5">
                      Instagram URL
                    </label>
                    <input
                      type="text"
                      value={settings.instagram_url || ''}
                      onChange={(e) => setSettings({ ...settings, instagram_url: e.target.value })}
                      className="w-full rounded-xl bg-[#050505] border border-[#faf7ee]/15 px-4 py-3 text-sm text-[#faf7ee] focus:border-[#ffd01a] focus:outline-none"
                    />
                  </div>

                  <label className="flex items-center justify-between gap-4 rounded-xl bg-[#050505] border border-[#faf7ee]/10 px-4 py-3.5 cursor-pointer">
                    <div>
                      <p className="text-sm font-semibold text-[#faf7ee]">Başvurular Açık</p>
                      <p className="text-xs text-[#9e9a8e]">Karşı sitedeki başvuru formunu aç/kapat</p>
                    </div>
                    <input
                      type="checkbox"
                      checked={Boolean(settings.application_open)}
                      onChange={(e) => setSettings({ ...settings, application_open: e.target.checked })}
                      className="w-5 h-5 accent-[#ffd01a]"
                    />
                  </label>

                  {saveMessage && (
                    <div
                      className={`rounded-xl px-4 py-3 text-xs font-medium border ${
                        saveMessage.type === 'ok'
                          ? 'bg-emerald-500/10 border-emerald-500/30 text-emerald-300'
                          : 'bg-red-500/10 border-red-500/30 text-red-300'
                      }`}
                    >
                      {saveMessage.text}
                    </div>
                  )}

                  <button
                    type="submit"
                    disabled={saving}
                    className="w-full py-3 rounded-full bg-[#ffd01a] text-[#050505] text-sm font-bold hover:brightness-105 transition-all disabled:opacity-50 cursor-pointer"
                  >
                    {saving ? 'Kaydediliyor...' : 'Ayarları Kaydet'}
                  </button>
                </form>

                {/* Announcements & Roles */}
                <div className="lg:col-span-6 space-y-6">
                  <div className="rounded-3xl bg-[#0c0c0e] border border-[#faf7ee]/10 p-6">
                    <h3 className="font-display text-lg font-bold text-[#faf7ee] mb-4">
                      Son Duyurular ({announcements.length})
                    </h3>
                    {announcements.length === 0 ? (
                      <p className="text-xs text-[#9e9a8e]">Henüz duyuru yok.</p>
                    ) : (
                      <div className="divide-y divide-[#faf7ee]/10 max-h-56 overflow-y-auto">
                        {announcements.map((item) => (
                          <div key={item.id} className="py-2.5 flex items-center justify-between gap-3">
                            <p className="text-sm text-[#faf7ee]/90 truncate">{item.title}</p>
                            <span
                              className={`text-[10px] px-2 py-0.5 rounded-full whitespace-nowrap ${
                                item.published
                                  ? 'bg-emerald-500/15 text-emerald-300'
                                  : 'bg-zinc-500/15 text-zinc-400'
                              }`}
                            >
                              {item.published ? 'Yayında' : 'Taslak'}
                            </span>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>

                  <div className="rounded-3xl bg-[#0c0c0e] border border-[#faf7ee]/10 p-6">
                    <h3 className="font-display text-lg font-bold text-[#faf7ee] mb-4">
                      Özel Roller ({roles.length})
                    </h3>
                    {roles.length === 0 ? (
                      <p className="text-xs text-[#9e9a8e]">Kayıtlı rol bulunamadı.</p>
                    ) : (
                      <div className="flex flex-wrap gap-2">
                        {roles.map((role) => (
                          <span
                            key={role.id}
                            className="inline-flex items-center gap-2 text-xs font-medium px-3 py-1.5 rounded-full bg-[#050505] border border-[#faf7ee]/15 text-[#faf7ee]"
                          >
                            <span
                              className="w-2.5 h-2.5 rounded-full"
                              style={{ backgroundColor: role.color || '#ffd01a' }}
                            />
                            {role.name}
                          </span>
                        ))}
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </>
          )}
        </div>
      )}
    </div>
  );
}

export default function ConnectedSitesPage() {
  return (
    <Suspense fallback={<div className="text-sm text-[#9e9a8e]">Yükleniyor...</div>}>
      <SitesHubContent />
    </Suspense>
  );
}
