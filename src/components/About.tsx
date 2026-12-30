'use client';

import React from 'react';
import { Button } from './Button';

const highlights = [
  { label: 'Yaratıcı Ekip', value: 'Genç & Dinamik' },
  { label: 'Yaklaşım', value: 'Uçtan Uca Üretim' },
  { label: 'Odak', value: 'Yüksek Etki' },
];

export const About: React.FC = () => {
  return (
    <section id="about" className="relative py-24 md:py-32 bg-secondary-background/60 overflow-hidden">
      <div className="absolute -left-32 top-1/2 -translate-y-1/2 w-80 h-80 rounded-full bg-accent/10 blur-[120px] pointer-events-none" />

      <div className="container mx-auto px-4 md:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Creative Visual Card */}
          <div className="relative">
            <div className="relative aspect-[4/3] rounded-[2rem] bg-gradient-to-br from-[#16161f] via-[#101016] to-[#07070a] border border-white/10 p-8 flex flex-col items-center justify-center overflow-hidden shadow-2xl">
              <div className="absolute inset-0 bg-dot-grid opacity-30" />
              <div className="absolute w-56 h-56 rounded-full bg-accent/20 blur-3xl" />

              <div className="relative z-10 w-28 h-28 rounded-3xl bg-gradient-to-br from-[#F5C400] to-[#FF9F1C] flex items-center justify-center shadow-[0_20px_50px_-10px_rgba(245,196,0,0.6)] -rotate-6 mb-6">
                <span className="text-black text-6xl font-black tracking-tighter">V</span>
              </div>
              <p className="relative z-10 text-white font-bold text-xl tracking-tight">
                Venny Studio
              </p>
              <p className="relative z-10 text-accent text-sm font-medium mt-1">
                Fikirlerin Ötesinde Tasarım &amp; Üretim
              </p>
            </div>

            {/* Floating decorative pill */}
            <div className="hidden sm:flex items-center gap-2 px-5 py-3 rounded-2xl bg-[#14141c] border border-accent/30 text-white text-sm font-semibold shadow-2xl absolute -bottom-5 -right-4 animate-float-slow">
              <span className="text-accent">✦</span>
              Her Projede Özgün İmza
            </div>
          </div>

          {/* Content side */}
          <div>
            <span className="inline-block text-accent text-xs font-bold uppercase tracking-[0.2em] mb-3">
              Hakkımızda
            </span>
            <h2 className="text-4xl md:text-5xl font-black tracking-tight text-white mb-6 leading-tight">
              Fikirlerin Ötesinde,{' '}
              <span className="text-gradient-gold">Etkisi Büyük.</span>
            </h2>

            <p className="text-secondary-text text-base md:text-lg leading-relaxed mb-5">
              Yaratıcılığı, profesyonelliği ve genç dinamizmi bir araya getiren Venny Studio,
              medya, organizasyon ve reklam alanlarında markalara ve topluluklara değer katmak
              için var.
            </p>

            <p className="text-secondary-text text-base md:text-lg leading-relaxed mb-8">
              Her projede cesur fikirleri kusursuz uygulamayla buluşturuyor, markaların
              hikayesini akılda kalıcı ve eğlenceli deneyimlere dönüştürüyoruz.
            </p>

            {/* Mini Highlight Pills */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 mb-9">
              {highlights.map((item) => (
                <div
                  key={item.label}
                  className="rounded-2xl bg-white/[0.03] border border-white/10 p-4"
                >
                  <p className="text-xs text-secondary-text mb-1">{item.label}</p>
                  <p className="text-sm font-bold text-white">{item.value}</p>
                </div>
              ))}
            </div>

            <Button
              variant="primary"
              size="md"
              onClick={() => document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' })}
            >
              Tanışalım
              <span aria-hidden="true">→</span>
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
};
