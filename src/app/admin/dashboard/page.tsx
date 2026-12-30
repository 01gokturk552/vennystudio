'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';

interface OverviewStats {
  totalProjects: number;
  publishedProjects: number;
  totalInquiries: number;
  unreadInquiries: number;
  totalPartners: number;
}

interface RecentInquiry {
  id: number;
  name: string;
  email: string;
  service_interest: string | null;
  read: boolean;
  created_at: string;
}

interface SiteSummary {
  id: string;
  name: string;
  shortName: string;
  url: string;
  status: 'connected' | 'missing_key' | 'unconfigured' | 'offline' | 'error';
  message: string;
  stats: Record<string, number> | null;
}

const statusMeta: Record<SiteSummary['status'], { label: string; dot: string; text: string }> = {
  connected: { label: 'Bağlı', dot: 'bg-emerald-400', text: 'text-emerald-300' },
  missing_key: { label: 'Anahtar Eksik', dot: 'bg-[#ffd01a]', text: 'text-[#ffd01a]' },
  unconfigured: { label: 'Yapılandırılmadı', dot: 'bg-zinc-500', text: 'text-zinc-400' },
  offline: { label: 'Ulaşılamadı', dot: 'bg-red-400', text: 'text-red-300' },
  error: { label: 'Hata', dot: 'bg-red-400', text: 'text-red-300' },
};

export default function AdminDashboard() {
  const [stats, setStats] = useState<OverviewStats>({
    totalProjects: 0,
    publishedProjects: 0,
    totalInquiries: 0,
    unreadInquiries: 0,
    totalPartners: 0,
  });
  const [inquiries, setInquiries] = useState<RecentInquiry[]>([]);
  const [sites, setSites] = useState<SiteSummary[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let active = true;
    const loadAll = async () => {
      try {
        const [ovRes, sitesRes] = await Promise.all([
          fetch('/api/admin/overview'),
          fetch('/api/admin/sites'),
        ]);
        const ovData = await ovRes.json().catch(() => null);
        const sitesData = await sitesRes.json().catch(() => null);

        if (active && ovData?.stats) {
          setStats(ovData.stats);
          setInquiries(Array.isArray(ovData.recentInquiries) ? ovData.recentInquiries : []);
        }
        if (active && Array.isArray(sitesData?.sites)) {
          setSites(sitesData.sites);
        }
      } catch (err) {
        console.error('Dashboard load error:', err);
      } finally {
        if (active) setLoading(false);
      }
    };
    loadAll();
    return () => {
      active = false;
    };
  }, []);

  const kpis = [
    { label: 'Toplam Proje', value: stats.totalProjects, sub: `${stats.publishedProjects} yayında`, accent: 'text-[#ffd01a]' },
    { label: 'Gelen Mesaj', value: stats.totalInquiries, sub: `${stats.unreadInquiries} okunmamış`, accent: 'text-[#faf7ee]' },
    { label: 'Ortak Markalar', value: stats.totalPartners, sub: 'Aktif kayıt', accent: 'text-[#faf7ee]' },
    {
      label: 'Bağlı Siteler',
      value: `${sites.filter((s) => s.status === 'connected').length}/${sites.length || 2}`,
      sub: 'Elis ekosistem',
      accent: 'text-emerald-300',
    },
  ];

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <p className="text-[11px] uppercase tracking-[0.28em] text-[#ffd01a] font-semibold mb-2">
            Venny Studio Master Control
          </p>
          <h1 className="font-display text-3xl sm:text-4xl font-bold text-[#faf7ee]">
            Genel Bakış
          </h1>
        </div>
        <div className="flex flex-wrap gap-3">
          <Link
            href="/admin/dashboard/sites"
            className="px-5 py-2.5 rounded-full bg-[#ffd01a] text-[#050505] text-xs uppercase tracking-[0.12em] font-bold hover:brightness-105 transition-all"
          >
            Bağlı Siteleri Yönet →
          </Link>
          <Link
            href="/admin/dashboard/projects"
            className="px-5 py-2.5 rounded-full border border-[#faf7ee]/20 text-[#faf7ee] text-xs uppercase tracking-[0.12em] font-semibold hover:border-[#ffd01a] hover:text-[#ffd01a] transition-colors"
          >
            Yeni Proje
          </Link>
        </div>
      </div>

      {/* Live KPI Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-5">
        {kpis.map((kpi) => (
          <div
            key={kpi.label}
            className="rounded-2xl bg-[#0c0c0e] border border-[#faf7ee]/10 p-6 hover:border-[#ffd01a]/35 transition-colors"
          >
            <p className="text-[11px] uppercase tracking-[0.2em] text-[#9e9a8e] mb-3">
              {kpi.label}
            </p>
            <p className={`font-display text-4xl font-bold ${kpi.accent}`}>
              {loading ? '—' : kpi.value}
            </p>
            <p className="text-xs text-[#9e9a8e] mt-2">{kpi.sub}</p>
          </div>
        ))}
      </div>

      {/* Connected Sites Ecosystem */}
      <div className="rounded-3xl bg-[#0c0c0e] border border-[#faf7ee]/10 p-6 sm:p-7">
        <div className="flex items-center justify-between gap-4 mb-6">
          <div>
            <h2 className="font-display text-xl font-bold text-[#faf7ee]">Bağlı Siteler</h2>
            <p className="text-xs text-[#9e9a8e] mt-1">
              Elis Çalıştay ve Elis Ulusal Forum sitelerini tek panelden izle ve yönet.
            </p>
          </div>
          <Link
            href="/admin/dashboard/sites"
            className="text-xs uppercase tracking-[0.16em] text-[#ffd01a] hover:underline whitespace-nowrap"
          >
            Tümünü Aç →
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {sites.map((site) => {
            const meta = statusMeta[site.status];
            return (
              <Link
                key={site.id}
                href={`/admin/dashboard/sites?site=${site.id}`}
                className="group rounded-2xl bg-[#050505] border border-[#faf7ee]/10 p-5 hover:border-[#ffd01a]/45 transition-all"
              >
                <div className="flex items-start justify-between gap-3 mb-3">
                  <div>
                    <h3 className="font-display text-lg font-bold text-[#faf7ee] group-hover:text-[#ffd01a] transition-colors">
                      {site.name}
                    </h3>
                    <p className="text-xs text-[#9e9a8e] truncate mt-0.5">
                      {site.url || 'URL tanımlanmamış'}
                    </p>
                  </div>
                  <span className={`inline-flex items-center gap-1.5 text-[11px] font-semibold whitespace-nowrap ${meta.text}`}>
                    <span className={`w-2 h-2 rounded-full ${meta.dot}`} />
                    {meta.label}
                  </span>
                </div>

                <p className="text-xs text-[#9e9a8e] mb-4">{site.message}</p>

                {site.stats && (
                  <div className="grid grid-cols-4 gap-2 pt-3 border-t border-[#faf7ee]/10 text-center">
                    <div>
                      <p className="font-display text-base font-bold text-[#ffd01a]">
                        {site.stats.applications ?? 0}
                      </p>
                      <p className="text-[10px] text-[#9e9a8e]">Başvuru</p>
                    </div>
                    <div>
                      <p className="font-display text-base font-bold text-[#faf7ee]">
                        {site.stats.committees ?? 0}
                      </p>
                      <p className="text-[10px] text-[#9e9a8e]">Komite</p>
                    </div>
                    <div>
                      <p className="font-display text-base font-bold text-[#faf7ee]">
                        {site.stats.announcements ?? 0}
                      </p>
                      <p className="text-[10px] text-[#9e9a8e]">Duyuru</p>
                    </div>
                    <div>
                      <p className="font-display text-base font-bold text-[#faf7ee]">
                        {site.stats.users ?? 0}
                      </p>
                      <p className="text-[10px] text-[#9e9a8e]">Kullanıcı</p>
                    </div>
                  </div>
                )}
              </Link>
            );
          })}
        </div>
      </div>

      {/* Recent Inquiries & Quick Actions */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <div className="lg:col-span-8 rounded-3xl bg-[#0c0c0e] border border-[#faf7ee]/10 p-6">
          <div className="flex items-center justify-between mb-5">
            <h2 className="font-display text-xl font-bold text-[#faf7ee]">Son İletişim Mesajları</h2>
            <Link
              href="/admin/dashboard/contact"
              className="text-xs uppercase tracking-[0.16em] text-[#ffd01a] hover:underline"
            >
              Tümü →
            </Link>
          </div>

          {inquiries.length === 0 ? (
            <p className="text-sm text-[#9e9a8e] py-6">Henüz gelen mesaj bulunmuyor.</p>
          ) : (
            <div className="divide-y divide-[#faf7ee]/10">
              {inquiries.map((inq) => (
                <div key={inq.id} className="py-3.5 flex items-center justify-between gap-4">
                  <div className="min-w-0">
                    <div className="flex items-center gap-2">
                      <p className="text-sm font-semibold text-[#faf7ee] truncate">{inq.name}</p>
                      {!inq.read && (
                        <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-[#ffd01a] text-[#050505]">
                          YENİ
                        </span>
                      )}
                    </div>
                    <p className="text-xs text-[#9e9a8e] truncate">
                      {inq.email} {inq.service_interest ? `· ${inq.service_interest}` : ''}
                    </p>
                  </div>
                  <p className="text-[11px] text-[#9e9a8e] whitespace-nowrap">
                    {new Date(inq.created_at).toLocaleDateString('tr-TR')}
                  </p>
                </div>
              ))}
            </div>
          )}
        </div>

        <div className="lg:col-span-4 rounded-3xl bg-[#0c0c0e] border border-[#faf7ee]/10 p-6">
          <h2 className="font-display text-xl font-bold text-[#faf7ee] mb-5">Hızlı Erişim</h2>
          <div className="space-y-2.5">
            {[
              { href: '/admin/dashboard/sites', label: 'Elis Çalıştay Ayarları' },
              { href: '/admin/dashboard/sites?site=elis-forum', label: 'Elis Ulusal Forum' },
              { href: '/admin/dashboard/projects', label: 'Proje Yönetimi' },
              { href: '/admin/dashboard/content', label: 'Ana Sayfa İçerikleri' },
              { href: '/admin/dashboard/partners', label: 'Ortak Markalar' },
            ].map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="flex items-center justify-between px-4 py-3 rounded-xl bg-[#050505] border border-[#faf7ee]/10 text-sm text-[#faf7ee]/90 hover:border-[#ffd01a]/50 hover:text-[#ffd01a] transition-colors"
              >
                <span>{item.label}</span>
                <span aria-hidden="true">→</span>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
