'use client';

import React, { useState, useEffect } from 'react';
import Image from 'next/image';
import { Button } from './Button';

const links = [
  { label: 'Hizmetler', href: '#services' },
  { label: 'Stüdyo', href: '#about' },
  { label: 'Projeler', href: '#projects' },
  { label: 'SSS', href: '#faq' },
];

export const Navigation: React.FC = () => {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const scrollTo = (href: string) => {
    setMenuOpen(false);
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-[#050505]/88 backdrop-blur-xl border-b border-[#faf7ee]/10'
          : 'bg-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 md:px-10 h-20 flex items-center justify-between">
        {/* Real Venny Studio Logo */}
        <button
          type="button"
          onClick={() => scrollTo('#home')}
          className="flex items-center gap-3 cursor-pointer group"
        >
          <Image
            src="/venny-studio-logo.png"
            alt="Venny Studio"
            width={48}
            height={48}
            className="h-12 w-12 object-contain logo-blend transition-transform duration-300 group-hover:scale-105"
          />
          <div className="text-left leading-none hidden sm:block">
            <span className="font-display text-sm font-bold tracking-[0.22em] text-[#ffd01a] block">
              VENNY
            </span>
            <span className="text-[10px] font-medium tracking-[0.38em] text-[#faf7ee]/70 block mt-1">
              STUDIO
            </span>
          </div>
        </button>

        {/* Minimal Desktop Links */}
        <nav className="hidden md:flex items-center gap-8">
          {links.map((link) => (
            <button
              key={link.href}
              type="button"
              onClick={() => scrollTo(link.href)}
              className="relative text-xs uppercase tracking-[0.18em] text-[#faf7ee]/70 hover:text-[#ffd01a] transition-colors cursor-pointer py-1 group"
            >
              {link.label}
              <span className="absolute bottom-0 left-0 w-0 h-px bg-[#ffd01a] transition-all duration-300 group-hover:w-full" />
            </button>
          ))}
        </nav>

        <div className="hidden md:block">
          <Button variant="outline" size="sm" onClick={() => scrollTo('#contact')}>
            Proje Başlat
          </Button>
        </div>

        {/* Mobile Toggle */}
        <button
          type="button"
          aria-label="Menü"
          onClick={() => setMenuOpen(!menuOpen)}
          className="md:hidden w-10 h-10 rounded-full border border-[#faf7ee]/20 flex items-center justify-center text-[#ffd01a] cursor-pointer"
        >
          <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth={1.8} viewBox="0 0 24 24">
            {menuOpen ? (
              <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
            ) : (
              <path strokeLinecap="round" strokeLinejoin="round" d="M4 8h16M4 16h16" />
            )}
          </svg>
        </button>
      </div>

      {/* Mobile Drawer */}
      {menuOpen && (
        <div className="md:hidden bg-[#0a0a0c]/98 backdrop-blur-xl border-b border-[#faf7ee]/10 px-6 py-6">
          <div className="flex flex-col gap-4">
            {links.map((link) => (
              <button
                key={link.href}
                type="button"
                onClick={() => scrollTo(link.href)}
                className="text-left text-sm uppercase tracking-[0.2em] text-[#faf7ee]/85 hover:text-[#ffd01a] py-1 cursor-pointer"
              >
                {link.label}
              </button>
            ))}
            <div className="pt-2">
              <Button variant="primary" size="md" className="w-full" onClick={() => scrollTo('#contact')}>
                Proje Başlat
              </Button>
            </div>
          </div>
        </div>
      )}
    </header>
  );
};
