'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { usePathname } from 'next/navigation';

const NAV_ITEMS = [
  {
    href: '/admin/dashboard',
    label: 'Genel Bakış',
    icon: (
      <svg className="w-4.5 h-4.5" fill="none" stroke="currentColor" strokeWidth={1.8} viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" d="M3 10.5L12 3l9 7.5V20a1 1 0 01-1 1h-5.5v-6.5h-5V21H4a1 1 0 01-1-1v-9.5z" />
      </svg>
    ),
  },
  {
    href: '/admin/dashboard/sites',
    label: 'Bağlı Siteler',
    badge: 'HUB',
    icon: (
      <svg className="w-4.5 h-4.5" fill="none" stroke="currentColor" strokeWidth={1.8} viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" d="M21 12a9 9 0 01-9 9m9-9a9 9 0 00-9-9m9 9H3m9 9a9 9 0 01-9-9m9 9c1.657 0 3-4.03 3-9s-1.343-9-3-9m0 18c-1.657 0-3-4.03-3-9s1.343-9 3-9" />
      </svg>
    ),
  },
  {
    href: '/admin/dashboard/projects',
    label: 'Projeler',
    icon: (
      <svg className="w-4.5 h-4.5" fill="none" stroke="currentColor" strokeWidth={1.8} viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
      </svg>
    ),
  },
  {
    href: '/admin/dashboard/content',
    label: 'İçerik Yönetimi',
    icon: (
      <svg className="w-4.5 h-4.5" fill="none" stroke="currentColor" strokeWidth={1.8} viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
      </svg>
    ),
  },
  {
    href: '/admin/dashboard/media',
    label: 'Medya',
    icon: (
      <svg className="w-4.5 h-4.5" fill="none" stroke="currentColor" strokeWidth={1.8} viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12" />
      </svg>
    ),
  },
  {
    href: '/admin/dashboard/contact',
    label: 'İletişim Mesajları',
    icon: (
      <svg className="w-4.5 h-4.5" fill="none" stroke="currentColor" strokeWidth={1.8} viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
      </svg>
    ),
  },
  {
    href: '/admin/dashboard/partners',
    label: 'Ortaklar',
    icon: (
      <svg className="w-4.5 h-4.5" fill="none" stroke="currentColor" strokeWidth={1.8} viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0z" />
      </svg>
    ),
  },
];

export const AdminSidebar: React.FC = () => {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);

  const renderLinks = () => (
    <nav className="space-y-1.5">
      {NAV_ITEMS.map((item) => {
        const isActive =
          item.href === '/admin/dashboard'
            ? pathname === item.href
            : pathname.startsWith(item.href);

        return (
          <Link
            key={item.href}
            href={item.href}
            onClick={() => setMobileOpen(false)}
            className={`flex items-center justify-between gap-3 px-3.5 py-2.5 rounded-xl text-sm font-medium transition-all duration-200 ${
              isActive
                ? 'bg-[#ffd01a] text-[#050505] font-semibold'
                : 'text-[#9e9a8e] hover:text-[#faf7ee] hover:bg-white/[0.05]'
            }`}
          >
            <span className="flex items-center gap-3">
              {item.icon}
              <span>{item.label}</span>
            </span>
            {item.badge && (
              <span
                className={`text-[10px] font-bold tracking-wider px-2 py-0.5 rounded-full ${
                  isActive
                    ? 'bg-[#050505] text-[#ffd01a]'
                    : 'bg-[#ffd01a]/15 text-[#ffd01a] border border-[#ffd01a]/30'
                }`}
              >
                {item.badge}
              </span>
            )}
          </Link>
        );
      })}
    </nav>
  );

  return (
    <>
      {/* Mobile Header */}
      <div className="lg:hidden sticky top-0 z-40 h-16 px-4 bg-[#0c0c0e]/95 backdrop-blur-xl border-b border-[#faf7ee]/10 flex items-center justify-between">
        <div className="flex items-center gap-2.5">
          <Image
            src="/venny-studio-logo.png"
            alt="Venny Studio"
            width={34}
            height={34}
            className="w-8 h-8 object-contain logo-blend"
          />
          <div>
            <p className="font-display text-xs font-bold tracking-[0.2em] text-[#ffd01a]">VENNY</p>
            <p className="text-[9px] tracking-[0.28em] text-[#9e9a8e]">CONTROL</p>
          </div>
        </div>
        <button
          type="button"
          onClick={() => setMobileOpen(!mobileOpen)}
          className="px-3 py-1.5 rounded-lg border border-[#faf7ee]/15 text-xs text-[#faf7ee] cursor-pointer"
        >
          {mobileOpen ? 'Kapat' : 'Menü'}
        </button>
      </div>

      {mobileOpen && (
        <div className="lg:hidden fixed inset-x-0 top-16 z-40 bg-[#0c0c0e] border-b border-[#faf7ee]/10 p-4 shadow-2xl">
          {renderLinks()}
          <div className="mt-4 pt-4 border-t border-[#faf7ee]/10 flex flex-col gap-2">
            <Link
              href="/"
              className="block px-3.5 py-2.5 rounded-xl text-sm text-[#9e9a8e] hover:text-[#ffd01a] border border-[#faf7ee]/10 text-center"
            >
              Siteyi Görüntüle ↗
            </Link>
            <Link
              href="/admin/logout"
              className="block px-3.5 py-2.5 rounded-xl text-sm text-red-300 border border-red-500/25 hover:bg-red-500/10 text-center"
            >
              Çıkış Yap
            </Link>
          </div>
        </div>
      )}

      {/* Desktop Sidebar */}
      <aside className="hidden lg:flex fixed left-0 top-0 bottom-0 w-72 bg-[#0c0c0e] border-r border-[#faf7ee]/10 flex-col p-6 z-40">
        <div className="flex items-center gap-3 pb-6 mb-6 border-b border-[#faf7ee]/10">
          <Image
            src="/venny-studio-logo.png"
            alt="Venny Studio"
            width={44}
            height={44}
            className="w-11 h-11 object-contain logo-blend"
          />
          <div>
            <p className="font-display text-sm font-bold tracking-[0.2em] text-[#ffd01a]">
              VENNY STUDIO
            </p>
            <p className="text-[10px] uppercase tracking-[0.25em] text-[#9e9a8e] mt-0.5">
              Master Control
            </p>
          </div>
        </div>

        <div className="flex-1 overflow-y-auto">{renderLinks()}</div>

        <div className="pt-5 mt-5 border-t border-[#faf7ee]/10 space-y-2.5">
          <Link
            href="/"
            className="flex items-center justify-center gap-2 w-full px-4 py-2.5 rounded-xl text-xs uppercase tracking-[0.14em] text-[#faf7ee]/80 border border-[#faf7ee]/15 hover:border-[#ffd01a]/50 hover:text-[#ffd01a] transition-colors"
          >
            Ana Siteye Dön ↗
          </Link>
          <Link
            href="/admin/logout"
            className="block w-full px-4 py-2.5 rounded-xl text-center text-xs uppercase tracking-[0.14em] text-red-300 border border-red-500/25 hover:bg-red-500/10 transition-colors"
          >
            Çıkış Yap
          </Link>
        </div>
      </aside>
    </>
  );
};
