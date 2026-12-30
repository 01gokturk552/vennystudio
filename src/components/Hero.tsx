'use client';

import React from 'react';
import { Button } from './Button';

const marqueeItems = [
  'MEDYA PRODÜKSİYON',
  'ORGANİZASYON',
  'REKLAM & İŞ BİRLİĞİ',
  'MARKA DANIŞMANLIĞI',
  'DİJİTAL ÇÖZÜMLER',
  'YARATICI STRATEJİ',
];

export const Hero: React.FC = () => {
  return (
    <section
      id="home"
      className="relative min-h-screen flex flex-col justify-between bg-background overflow-hidden pt-28"
    >
      {/* Ambient background glow + subtle dot grid */}
      <div className="absolute inset-0 bg-dot-grid opacity-35 pointer-events-none" />
      <div className="absolute top-16 left-1/2 -translate-x-1/2 w-[560px] h-[560px] rounded-full bg-accent/20 blur-[130px] pointer-events-none" />
      <div className="absolute bottom-24 right-[-100px] w-[360px] h-[360px] rounded-full bg-[#ff9f1c]/15 blur-[110px] pointer-events-none" />

      {/* Main Content */}
      <div className="relative z-10 container mx-auto px-4 md:px-8 flex-1 flex flex-col items-center justify-center text-center py-12 md:py-16">
        {/* Playful floating badges on large screens */}
        <div className="hidden lg:flex items-center gap-2 px-4 py-2.5 rounded-2xl bg-white/[0.04] border border-white/10 backdrop-blur-md text-sm text-white/90 shadow-xl absolute left-8 top-28 animate-float-slow">
          <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 animate-pulse" />
          100+ Başarılı Etkinlik
        </div>
        <div className="hidden lg:flex items-center gap-2 px-4 py-2.5 rounded-2xl bg-white/[0.04] border border-white/10 backdrop-blur-md text-sm text-white/90 shadow-xl absolute right-8 bottom-32 animate-float-delayed">
          <span className="text-accent font-bold">★</span>
          50+ Mutlu Marka
        </div>

        {/* Eyebrow Pill */}
        <div className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full bg-accent/10 border border-accent/30 text-accent text-xs md:text-sm font-semibold tracking-wide mb-8">
          <span className="inline-block w-2 h-2 rounded-full bg-accent" />
          Yaratıcı Medya, Organizasyon &amp; Reklam Stüdyosu
        </div>

        {/* Headline */}
        <h1 className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-black tracking-tight text-white leading-[1.04] max-w-5xl mb-7">
          Fikirden Gerçeğe,{' '}
          <span className="text-gradient-gold">Her Alanda.</span>
        </h1>

        <p className="text-base sm:text-lg md:text-xl text-secondary-text max-w-2xl mx-auto mb-10 leading-relaxed">
          Venny Studio olarak medya prodüksiyon, unutulmaz organizasyonlar ve dikkat çeken
          reklam kampanyalarıyla markanı bir adım öne taşıyoruz.
        </p>

        {/* Actions */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center w-full sm:w-auto">
          <Button
            variant="primary"
            size="lg"
            className="w-full sm:w-auto"
            onClick={() => document.querySelector('#projects')?.scrollIntoView({ behavior: 'smooth' })}
          >
            Projelerimizi Keşfet
            <span aria-hidden="true">→</span>
          </Button>
          <Button
            variant="secondary"
            size="lg"
            className="w-full sm:w-auto"
            onClick={() => document.querySelector('#about')?.scrollIntoView({ behavior: 'smooth' })}
          >
            Biz Kimiz?
          </Button>
        </div>

        {/* Compact highlight pills */}
        <div className="mt-14 flex flex-wrap justify-center gap-3 text-xs md:text-sm text-secondary-text">
          {['Hızlı Üretim', 'Yaratıcı Ekip', 'Uçtan Uca Yönetim', 'Özgün Konsept'].map((tag) => (
            <span
              key={tag}
              className="px-4 py-1.5 rounded-full bg-white/[0.03] border border-white/10"
            >
              {tag}
            </span>
          ))}
        </div>
      </div>

      {/* Playful Gold Marquee Ticker */}
      <div className="relative z-10 w-full bg-gradient-to-r from-[#F5C400] via-[#FFD84D] to-[#FF9F1C] text-black py-4 overflow-hidden -rotate-1 scale-[1.02] my-4 shadow-[0_12px_40px_-10px_rgba(245,196,0,0.45)]">
        <div className="animate-marquee">
          {[...marqueeItems, ...marqueeItems, ...marqueeItems, ...marqueeItems].map((item, i) => (
            <div key={i} className="flex items-center gap-8 mx-6 whitespace-nowrap">
              <span className="text-sm md:text-base font-black tracking-widest">{item}</span>
              <span className="text-lg font-bold">✦</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
