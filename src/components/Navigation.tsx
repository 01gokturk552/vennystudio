'use client';

import React, { useState, useEffect } from 'react';

interface NavItem {
  id: string;
  label: string;
  href: string;
  icon: React.ReactNode;
}

const navItems: NavItem[] = [
  {
    id: 'home',
    label: 'Ana Sayfa',
    href: '#home',
    icon: (
      <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth={2.2} viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" d="M3 10.5L12 3l9 7.5V20a1 1 0 01-1 1h-5.5v-6.5h-5V21H4a1 1 0 01-1-1v-9.5z" />
      </svg>
    ),
  },
  {
    id: 'services',
    label: 'Hizmetler',
    href: '#services',
    icon: (
      <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth={2.2} viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" d="M4 6a2 2 0 012-2h4a2 2 0 012 2v4a2 2 0 01-2 2H6a2 2 0 01-2-2V6zM14 6a2 2 0 012-2h2a2 2 0 012 2v4a2 2 0 01-2 2h-2a2 2 0 01-2-2V6zM4 16a2 2 0 012-2h4a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2v-2zM14 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2v-2z" />
      </svg>
    ),
  },
  {
    id: 'about',
    label: 'Biz & Süreç',
    href: '#about',
    icon: (
      <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth={2.2} viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
      </svg>
    ),
  },
  {
    id: 'projects',
    label: 'Projeler',
    href: '#projects',
    icon: (
      <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth={2.2} viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
      </svg>
    ),
  },
  {
    id: 'faq',
    label: 'SSS',
    href: '#faq',
    icon: (
      <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth={2.2} viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" d="M8.228 9c.549-1.165 2.03-2 3.772-2 2.21 0 4 1.343 4 3 0 1.4-1.278 2.575-3.006 2.907-.542.104-.994.54-.994 1.093m0 3h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
      </svg>
    ),
  },
];

export const Navigation: React.FC = () => {
  const [activeId, setActiveId] = useState('home');

  useEffect(() => {
    const sections = ['home', 'services', 'about', 'projects', 'faq', 'contact'];
    const handleScroll = () => {
      const scrollPos = window.scrollY + 220;
      for (let i = sections.length - 1; i >= 0; i--) {
        const el = document.getElementById(sections[i]);
        if (el && el.offsetTop <= scrollPos) {
          setActiveId(sections[i]);
          break;
        }
      }
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollTo = (href: string) => {
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <>
      {/* Desktop Fixed Right Vertical Icon Rail (inspired by Elis Çalıştay) */}
      <aside
        aria-label="Ana navigasyon"
        className="hidden md:flex fixed right-0 top-0 bottom-0 w-[72px] bg-[#fffdf5]/95 backdrop-blur-md border-l-[2.5px] border-[#0d0d12] flex-col items-center justify-between py-5 z-50"
      >
        {/* Brand Emblem */}
        <button
          type="button"
          onClick={() => scrollTo('#home')}
          title="Venny Studio"
          className="w-11 h-11 rounded-xl bg-[#f5c400] border-2 border-[#0d0d12] shadow-[3px_3px_0_#0d0d12] flex items-center justify-center font-display text-xl font-bold text-[#0d0d12] cursor-pointer transition-transform hover:-rotate-6 hover:scale-105"
        >
          V
        </button>

        {/* Center Icons */}
        <div className="flex flex-col items-center gap-2.5">
          {navItems.map((item) => {
            const isActive = activeId === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => scrollTo(item.href)}
                aria-label={item.label}
                className={`group relative w-11 h-11 rounded-xl border-2 flex items-center justify-center cursor-pointer transition-all duration-150 ${
                  isActive
                    ? 'bg-[#0d0d12] text-[#f5c400] border-[#0d0d12] shadow-[3px_3px_0_#f5c400]'
                    : 'bg-white text-[#0d0d12] border-[#0d0d12]/20 hover:border-[#0d0d12] hover:bg-[#fef6d8] hover:shadow-[3px_3px_0_#0d0d12]'
                }`}
              >
                {item.icon}
                <span className="font-display pointer-events-none opacity-0 translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-150 fixed right-[84px] whitespace-nowrap px-3 py-1.5 rounded-lg bg-[#0d0d12] text-[#f5c400] text-xs font-bold border-2 border-[#0d0d12] shadow-[3px_3px_0_#f5c400]">
                  {item.label}
                </span>
              </button>
            );
          })}
        </div>

        {/* Bottom Contact CTA */}
        <div className="flex flex-col items-center gap-2">
          <div className="w-7 h-[2px] bg-[#0d0d12]/20 mb-1" />
          <button
            type="button"
            onClick={() => scrollTo('#contact')}
            aria-label="İletişim & Teklif"
            className={`group relative w-11 h-11 rounded-xl border-2 border-[#0d0d12] flex items-center justify-center cursor-pointer transition-all duration-150 shadow-[3px_3px_0_#0d0d12] hover:-translate-x-[1px] hover:-translate-y-[1px] ${
              activeId === 'contact' ? 'bg-[#0d0d12] text-[#f5c400]' : 'bg-[#f5c400] text-[#0d0d12]'
            }`}
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth={2.2} viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
            </svg>
            <span className="font-display pointer-events-none opacity-0 translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-150 fixed right-[84px] whitespace-nowrap px-3 py-1.5 rounded-lg bg-[#f5c400] text-[#0d0d12] text-xs font-bold border-2 border-[#0d0d12] shadow-[3px_3px_0_#0d0d12]">
              Teklif Al
            </span>
          </button>
        </div>
      </aside>

      {/* Mobile Top Sticky Brand Bar */}
      <header className="md:hidden sticky top-0 left-0 right-0 h-14 px-4 bg-[#fffdf5]/95 backdrop-blur-md border-b-[2.5px] border-[#0d0d12] flex items-center justify-between z-50">
        <button
          type="button"
          onClick={() => scrollTo('#home')}
          className="flex items-center gap-2.5 cursor-pointer"
        >
          <span className="w-8 h-8 rounded-lg bg-[#f5c400] border-2 border-[#0d0d12] shadow-[2px_2px_0_#0d0d12] flex items-center justify-center font-display text-base font-bold text-[#0d0d12]">
            V
          </span>
          <span className="font-display text-sm font-bold tracking-tight text-[#0d0d12]">
            VENNY STUDIO
          </span>
        </button>

        <button
          type="button"
          onClick={() => scrollTo('#contact')}
          className="font-display text-xs font-bold px-3.5 py-1.5 rounded-full bg-[#f5c400] text-[#0d0d12] border-2 border-[#0d0d12] shadow-[2px_2px_0_#0d0d12] cursor-pointer"
        >
          Teklif Al
        </button>
      </header>

      {/* Mobile Bottom 5-Tab Bar */}
      <nav
        aria-label="Mobil navigasyon"
        className="md:hidden fixed bottom-0 left-0 right-0 h-[64px] bg-[#fffdf5]/98 backdrop-blur-md border-t-[2.5px] border-[#0d0d12] grid grid-cols-5 z-50"
      >
        {[
          navItems[0],
          navItems[1],
          navItems[3],
          navItems[2],
          {
            id: 'contact',
            label: 'İletişim',
            href: '#contact',
            icon: (
              <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth={2.2} viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
              </svg>
            ),
          },
        ].map((item) => {
          const isActive = activeId === item.id;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => scrollTo(item.href)}
              className={`flex flex-col items-center justify-center gap-0.5 text-[11px] font-bold cursor-pointer ${
                isActive ? 'bg-[#f5c400] text-[#0d0d12]' : 'text-[#525263]'
              }`}
            >
              {item.icon}
              <span>{item.label}</span>
            </button>
          );
        })}
      </nav>
    </>
  );
};
