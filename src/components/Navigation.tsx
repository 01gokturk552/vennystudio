'use client';

import React, { useState, useEffect } from 'react';
import { Button } from './Button';

export const Navigation: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 32);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Ana Sayfa', href: '#home' },
    { name: 'Hizmetler', href: '#services' },
    { name: 'Hakkımızda', href: '#about' },
    { name: 'Projeler', href: '#projects' },
    { name: 'İletişim', href: '#contact' },
  ];

  const scrollToSection = (href: string) => {
    setIsMobileMenuOpen(false);
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 px-4 pt-4 md:px-8 transition-all duration-300">
      <div
        className={`container mx-auto rounded-full px-5 md:px-7 transition-all duration-300 ${
          isScrolled
            ? 'bg-[#0d0d12]/85 backdrop-blur-xl border border-white/10 shadow-[0_12px_40px_-16px_rgba(0,0,0,0.8)]'
            : 'bg-white/[0.03] backdrop-blur-md border border-white/5'
        }`}
      >
        <div className="flex items-center justify-between h-16 md:h-18">
          {/* Logo */}
          <button
            type="button"
            onClick={() => scrollToSection('#home')}
            className="flex items-center gap-3 group cursor-pointer"
          >
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#F5C400] to-[#FF9F1C] flex items-center justify-center shadow-[0_6px_20px_-6px_rgba(245,196,0,0.7)] transition-transform duration-300 group-hover:rotate-6 group-hover:scale-105">
              <span className="text-black text-xl font-black tracking-tighter">V</span>
            </div>
            <span className="text-white text-base md:text-lg font-extrabold tracking-tight">
              VENNY <span className="text-accent">STUDIO</span>
            </span>
          </button>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-1 lg:gap-2">
            {navLinks.map((link) => (
              <button
                key={link.name}
                type="button"
                onClick={() => scrollToSection(link.href)}
                className="px-4 py-2 rounded-full text-secondary-text hover:text-white hover:bg-white/5 transition-all duration-200 text-sm font-medium cursor-pointer"
              >
                {link.name}
              </button>
            ))}
          </div>

          <div className="hidden md:block">
            <Button variant="primary" size="sm" onClick={() => scrollToSection('#contact')}>
              Teklif Al
            </Button>
          </div>

          {/* Mobile Menu Button */}
          <button
            type="button"
            aria-label="Menüyü aç"
            className="md:hidden w-10 h-10 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-white cursor-pointer"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              {isMobileMenuOpen ? (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              ) : (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 7h16M4 12h16M4 17h16" />
              )}
            </svg>
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {isMobileMenuOpen && (
        <div className="md:hidden container mx-auto mt-3 rounded-3xl bg-[#101016]/95 backdrop-blur-xl border border-white/10 p-5 shadow-2xl">
          <div className="flex flex-col gap-2">
            {navLinks.map((link) => (
              <button
                key={link.name}
                type="button"
                onClick={() => scrollToSection(link.href)}
                className="w-full text-left px-4 py-3 rounded-2xl text-secondary-text hover:text-white hover:bg-white/5 transition-colors text-base font-medium cursor-pointer"
              >
                {link.name}
              </button>
            ))}
            <div className="pt-3">
              <Button variant="primary" size="md" className="w-full" onClick={() => scrollToSection('#contact')}>
                Teklif Al
              </Button>
            </div>
          </div>
        </div>
      )}
    </nav>
  );
};
