'use client';

import React from 'react';
import Image from 'next/image';
import { Button } from './Button';

const tickerItems = [
  'MEDYA PRODÜKSİYON',
  'ORGANİZASYON',
  'REKLAM & İŞ BİRLİĞİ',
  'MARKA DANIŞMANLIĞI',
  'DİJİTAL DENEYİM',
  'SAHNE & ETKİNLİK',
];

export const Hero: React.FC = () => {
  return (
    <section
      id="home"
      className="relative min-h-screen bg-[#050505] flex flex-col justify-between overflow-hidden pt-24"
    >
      {/* Subtle architectural grid & warm solar-gold halo */}
      <div className="absolute inset-0 studio-grain opacity-60 pointer-events-none" />
      <div className="absolute top-[12%] right-[8%] w-[520px] h-[520px] gold-halo pointer-events-none" />
      <div className="absolute bottom-[10%] left-[-120px] w-[420px] h-[420px] gold-halo opacity-60 pointer-events-none" />

      {/* Main Editorial Hero */}
      <div className="relative z-10 max-w-7xl mx-auto w-full px-6 md:px-10 flex-1 flex items-center py-12 md:py-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center w-full animate-rise">
          {/* Left Typography */}
          <div className="lg:col-span-7">
            <div className="flex items-center gap-3 mb-7">
              <span className="w-8 h-px bg-[#ffd01a]" />
              <span className="text-[11px] uppercase tracking-[0.3em] text-[#ffd01a] font-semibold">
                İstanbul · Medya, Organizasyon &amp; Reklam
              </span>
            </div>

            <h1 className="font-display text-4xl sm:text-6xl xl:text-[68px] font-bold text-[#faf7ee] leading-[1.06] mb-7">
              Fikirden Gerçeğe,{' '}
              <span className="text-solar-gold">Her Alanda</span> İz Bırakan İşler.
            </h1>

            <p className="text-base md:text-lg text-[#9e9a8e] max-w-xl leading-relaxed mb-10">
              Venny Studio olarak yüksek enerjili organizasyonlar, sinematik medya prodüksiyonu
              ve akılda kalan reklam kampanyalarıyla markanı sahnenin merkezine taşıyoruz.
            </p>

            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 mb-12">
              <Button
                variant="primary"
                size="lg"
                onClick={() => document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' })}
              >
                Projeni Konuşalım
                <span aria-hidden="true">→</span>
              </Button>
              <Button
                variant="secondary"
                size="lg"
                onClick={() => document.querySelector('#projects')?.scrollIntoView({ behavior: 'smooth' })}
              >
                Seçkin Projeler
              </Button>
            </div>

            {/* Minimal Hairline Metadata */}
            <div className="flex flex-wrap items-center gap-x-8 gap-y-3 pt-6 border-t border-[#faf7ee]/10 text-xs uppercase tracking-[0.2em] text-[#9e9a8e]">
              <span>100+ Etkinlik</span>
              <span>50+ Marka</span>
              <span>5+ Yıl Deneyim</span>
            </div>
          </div>

          {/* Right Iconic Logo Showcase */}
          <div className="lg:col-span-5 flex items-center justify-center">
            <div className="relative w-full max-w-[420px] aspect-square flex items-center justify-center">
              {/* Thin golden orbit rings */}
              <div className="absolute inset-4 rounded-full border border-[#ffd01a]/15 pointer-events-none" />
              <div className="absolute inset-12 rounded-full border border-[#faf7ee]/8 pointer-events-none" />
              <div className="absolute inset-0 gold-halo pointer-events-none" />

              <Image
                src="/venny-studio-logo.png"
                alt="Venny Studio Logo"
                width={420}
                height={420}
                priority
                className="relative z-10 w-[86%] h-[86%] object-contain logo-blend drop-shadow-[0_0_45px_rgba(255,208,26,0.28)]"
              />
            </div>
          </div>
        </div>
      </div>

      {/* Subtle Hairline Ticker */}
      <div className="relative z-10 border-y border-[#ffd01a]/18 bg-[#0c0c0e]/70 backdrop-blur-sm py-4 overflow-hidden">
        <div className="animate-marquee">
          {[...tickerItems, ...tickerItems, ...tickerItems, ...tickerItems].map((item, idx) => (
            <div key={idx} className="flex items-center gap-8 mx-7 whitespace-nowrap">
              <span className="font-display text-xs md:text-sm tracking-[0.26em] text-[#faf7ee]/80">
                {item}
              </span>
              <span className="w-1.5 h-1.5 rounded-full bg-[#ffd01a]" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
