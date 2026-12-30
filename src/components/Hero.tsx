'use client';

import React from 'react';
import { Button } from './Button';

const marqueeItems = [
  'MEDYA PRODÜKSİYON',
  'ORGANİZASYON',
  'REKLAM & İŞ BİRLİĞİ',
  'MARKA DANIŞMANLIĞI',
  'DİJİTAL ÇÖZÜMLER',
  'YARATICI KONSEPT',
];

export const Hero: React.FC = () => {
  return (
    <section
      id="home"
      className="relative bg-pop-canvas overflow-hidden pt-10 md:pt-16 pb-0"
    >
      <div className="container mx-auto max-w-6xl px-5 md:px-10 pb-14 md:pb-20 animate-pop-in">
        {/* Top brand stamp row */}
        <div className="flex flex-wrap items-center justify-between gap-4 mb-10 md:mb-14">
          <div className="inline-flex items-center gap-3">
            <div className="w-11 h-11 rounded-2xl bg-[#f5c400] border-[2.5px] border-[#0d0d12] shadow-[4px_4px_0_#0d0d12] flex items-center justify-center font-display text-2xl font-bold text-[#0d0d12] -rotate-3">
              V
            </div>
            <div>
              <p className="font-display font-bold text-lg leading-none text-[#0d0d12]">
                VENNY STUDIO
              </p>
              <p className="text-xs font-bold text-[#525263] mt-0.5">
                Medya · Organizasyon · Reklam
              </p>
            </div>
          </div>

          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white border-2 border-[#0d0d12] shadow-[3px_3px_0_#0d0d12] text-xs font-bold text-[#0d0d12]">
            <span className="w-2.5 h-2.5 rounded-full bg-[#10b981] animate-pulse" />
            Yeni projeler için uygunuz
          </div>
        </div>

        {/* Split Editorial Hero */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left Copy */}
          <div className="lg:col-span-7">
            <span className="sticker-badge mb-6">
              <span>✦</span>
              Fikirden Gerçeğe, Her Alanda
            </span>

            <h1 className="font-display text-5xl sm:text-6xl xl:text-[72px] font-bold text-[#0d0d12] leading-[1.03] tracking-tight mb-6">
              Markanı{' '}
              <span className="inline-block bg-[#f5c400] px-3.5 py-0.5 rounded-2xl border-[2.5px] border-[#0d0d12] shadow-[5px_5px_0_#0d0d12] -rotate-1">
                Sıradanlıktan
              </span>{' '}
              Çıkarıyoruz.
            </h1>

            <p className="text-base sm:text-lg text-[#525263] font-semibold max-w-xl leading-relaxed mb-8">
              Venny Studio; genç enerjisi ve profesyonel ekibiyle medya prodüksiyonu,
              unutulmaz organizasyonlar ve ses getiren reklam kampanyaları üretir.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 mb-10">
              <Button
                variant="primary"
                size="lg"
                onClick={() =>
                  document.querySelector('#projects')?.scrollIntoView({ behavior: 'smooth' })
                }
              >
                Projeleri Keşfet →
              </Button>
              <Button
                variant="secondary"
                size="lg"
                onClick={() =>
                  document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' })
                }
              >
                Teklif Al
              </Button>
            </div>

            {/* Compact Sticker Stats */}
            <div className="flex flex-wrap gap-3">
              {[
                { num: '100+', label: 'Etkinlik' },
                { num: '50+', label: 'Marka' },
                { num: '5+ Yıl', label: 'Deneyim' },
              ].map((stat) => (
                <div
                  key={stat.label}
                  className="pop-card-sm bg-white rounded-2xl px-4 py-2.5 flex items-baseline gap-2"
                >
                  <span className="font-display font-bold text-lg text-[#0d0d12]">{stat.num}</span>
                  <span className="text-xs font-bold text-[#525263] uppercase tracking-wide">
                    {stat.label}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Right Playful Visual Collage */}
          <div className="lg:col-span-5 relative flex items-center justify-center pt-4 lg:pt-0">
            <div className="relative w-full max-w-[400px]">
              {/* Main Poster Card */}
              <div className="pop-card rounded-[28px] bg-[#0d0d12] p-7 text-white relative overflow-hidden">
                <div className="flex items-center justify-between mb-6">
                  <span className="font-display text-xs font-bold uppercase tracking-wider px-3 py-1 rounded-full bg-[#f5c400] text-[#0d0d12] border-2 border-[#0d0d12]">
                    Studio 2026
                  </span>
                  <span className="text-xs font-bold text-white/60">#yaratıcıgüç</span>
                </div>

                <div className="rounded-2xl bg-[#f5c400] border-[2.5px] border-white/10 p-8 flex flex-col items-center justify-center text-center mb-6">
                  <span className="font-display text-7xl font-bold text-[#0d0d12] leading-none mb-2">
                    V
                  </span>
                  <span className="font-display text-lg font-bold text-[#0d0d12]">
                    Yaratıcı Prodüksiyon
                  </span>
                  <span className="text-xs font-bold text-[#0d0d12]/70 mt-1">
                    İstanbul &amp; Tüm Türkiye
                  </span>
                </div>

                <div className="grid grid-cols-2 gap-3 text-left">
                  <div className="rounded-xl bg-white/10 border border-white/15 p-3">
                    <p className="text-[11px] text-white/60 font-bold">ODAĞIMIZ</p>
                    <p className="font-display text-sm font-bold text-[#f5c400] mt-0.5">
                      Etki &amp; Estetik
                    </p>
                  </div>
                  <div className="rounded-xl bg-white/10 border border-white/15 p-3">
                    <p className="text-[11px] text-white/60 font-bold">YAKLAŞIM</p>
                    <p className="font-display text-sm font-bold text-white mt-0.5">
                      Uçtan Uca
                    </p>
                  </div>
                </div>
              </div>

              {/* Floating Sticker Tags */}
              <div className="hidden sm:flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#ff6b35] text-white border-[2.5px] border-[#0d0d12] shadow-[4px_4px_0_#0d0d12] font-display text-xs font-bold absolute -top-5 -right-4 animate-float-sticker">
                <span>●</span>
                Canlı &amp; Dinamik
              </div>
              <div className="hidden sm:flex items-center gap-1.5 px-4 py-2 rounded-full bg-white text-[#0d0d12] border-[2.5px] border-[#0d0d12] shadow-[4px_4px_0_#0d0d12] font-display text-xs font-bold absolute -bottom-4 -left-5 animate-float-sticker-alt">
                <span className="text-[#f5c400]">★</span>
                %100 Özgün İşler
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Crisp Black & Gold Marquee Ticker */}
      <div className="w-full bg-[#0d0d12] text-[#f5c400] border-y-[2.5px] border-[#0d0d12] py-4 overflow-hidden">
        <div className="animate-marquee">
          {[...marqueeItems, ...marqueeItems, ...marqueeItems, ...marqueeItems].map((item, i) => (
            <div key={i} className="flex items-center gap-7 mx-6 whitespace-nowrap">
              <span className="font-display text-sm md:text-base font-bold tracking-widest">
                {item}
              </span>
              <span className="text-white text-sm">✦</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
