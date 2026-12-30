'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import { Button } from './Button';

const STAGES = [
  {
    step: '01',
    title: 'Keşif & Strateji',
    summary: 'Markanı, hedef kitleni ve rekabet ortamını analiz ederek güçlü bir konsept zemini kuruyoruz.',
    points: ['Hedef & brif analizi', 'Yaratıcı konsept geliştirme', 'Net takvim & bütçe planı'],
  },
  {
    step: '02',
    title: 'Üretim & Tasarım',
    summary: 'Çekim, kurgu, sahne tasarımı ve dijital uygulamaları tek ekipte yüksek standartla üretiyoruz.',
    points: ['Fotoğraf & video prodüksiyon', 'Etkinlik & sahne hazırlığı', 'Hızlı revizyon & onay süreci'],
  },
  {
    step: '03',
    title: 'Sahne & Etki',
    summary: 'Yayına veya etkinlik gününe kadar tüm operasyonu yönetiyor, sonuçları şeffafça ölçüyoruz.',
    points: ['Canlı etkinlik & yayın yönetimi', 'Erişim & etkileşim raporu', 'Sürekli marka iş birliği'],
  },
];

export const About: React.FC = () => {
  const [activeStage, setActiveStage] = useState(0);
  const current = STAGES[activeStage];

  return (
    <section id="about" className="py-24 md:py-32 bg-[#0c0c0e] border-y border-[#faf7ee]/10">
      <div className="max-w-7xl mx-auto px-6 md:px-10">
        {/* Split Manifesto */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center mb-24">
          <div className="lg:col-span-5">
            <div className="relative aspect-[4/5] rounded-3xl bg-[#050505] border border-[#ffd01a]/25 overflow-hidden flex flex-col items-center justify-center p-10">
              <div className="absolute inset-0 gold-halo opacity-80 pointer-events-none" />
              <Image
                src="/venny-studio-logo.png"
                alt="Venny Studio"
                width={256}
                height={256}
                className="relative z-10 w-64 h-64 object-contain logo-blend mb-6"
              />
              <div className="relative z-10 text-center">
                <p className="text-[11px] uppercase tracking-[0.35em] text-[#ffd01a] font-semibold">
                  İstanbul · Creative House
                </p>
                <p className="text-xs text-[#9e9a8e] mt-2">
                  Medya · Organizasyon · Reklam
                </p>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7">
            <p className="text-[11px] uppercase tracking-[0.3em] text-[#ffd01a] font-semibold mb-4">
              Stüdyo Hakkında
            </p>
            <h2 className="font-display text-3xl sm:text-5xl font-bold text-[#faf7ee] leading-[1.1] mb-7">
              Sıradan Değil,{' '}
              <span className="text-solar-gold">Hatırlanan</span> Deneyimler Tasarlıyoruz.
            </h2>
            <p className="text-[#faf7ee]/75 text-base md:text-lg leading-relaxed mb-5">
              Yaratıcılığı, profesyonelliği ve genç dinamizmi aynı çatı altında buluşturan Venny
              Studio; markaların ve toplulukların hikayesini yüksek estetikle anlatmak için kuruldu.
            </p>
            <p className="text-[#9e9a8e] text-base leading-relaxed mb-10">
              Hazır şablonlarla değil, her markaya özel enerji, ışık ve ritimle çalışıyoruz.
              Sahnenin arkasından ekranın önüne kadar her detay imzamızı taşır.
            </p>

            <div className="grid grid-cols-3 gap-6 py-6 border-y border-[#faf7ee]/10 mb-10">
              <div>
                <p className="font-display text-2xl font-bold text-[#ffd01a]">24s</p>
                <p className="text-xs text-[#9e9a8e] mt-1">Hızlı Dönüş</p>
              </div>
              <div>
                <p className="font-display text-2xl font-bold text-[#faf7ee]">360°</p>
                <p className="text-xs text-[#9e9a8e] mt-1">Uçtan Uca</p>
              </div>
              <div>
                <p className="font-display text-2xl font-bold text-[#faf7ee]">%100</p>
                <p className="text-xs text-[#9e9a8e] mt-1">Özgün Kurgu</p>
              </div>
            </div>

            <Button
              variant="outline"
              size="md"
              onClick={() => document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' })}
            >
              Ekibimizle Tanış →
            </Button>
          </div>
        </div>

        {/* Minimal Horizontal 3-Stage Process */}
        <div>
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
            <div>
              <p className="text-[11px] uppercase tracking-[0.3em] text-[#ffd01a] font-semibold mb-3">
                Çalışma Süreci
              </p>
              <h3 className="font-display text-2xl md:text-4xl font-bold text-[#faf7ee]">
                Fikirden Sahneye 3 Adım
              </h3>
            </div>
            <div className="flex gap-6 border-b border-[#faf7ee]/12">
              {STAGES.map((stage, idx) => (
                <button
                  key={stage.step}
                  type="button"
                  onClick={() => setActiveStage(idx)}
                  className={`pb-3 text-xs uppercase tracking-[0.2em] font-semibold transition-colors relative cursor-pointer ${
                    activeStage === idx ? 'text-[#ffd01a]' : 'text-[#9e9a8e] hover:text-[#faf7ee]'
                  }`}
                >
                  {stage.step} · {stage.title.split(' ')[0]}
                  {activeStage === idx && (
                    <span className="absolute bottom-0 left-0 right-0 h-[2px] bg-[#ffd01a]" />
                  )}
                </button>
              ))}
            </div>
          </div>

          <div className="rounded-3xl bg-[#050505] border border-[#faf7ee]/10 p-8 md:p-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-6">
              <span className="font-display text-sm font-bold text-[#ffd01a] block mb-2">
                ADIM {current.step}
              </span>
              <h4 className="font-display text-2xl md:text-3xl font-bold text-[#faf7ee] mb-3">
                {current.title}
              </h4>
              <p className="text-[#9e9a8e] text-sm md:text-base leading-relaxed">
                {current.summary}
              </p>
            </div>
            <div className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-3 gap-4">
              {current.points.map((pt, i) => (
                <div
                  key={pt}
                  className="rounded-2xl bg-[#0c0c0e] border border-[#faf7ee]/10 p-4"
                >
                  <span className="text-[11px] font-bold text-[#ffd01a] block mb-2">
                    0{i + 1}
                  </span>
                  <p className="text-sm font-medium text-[#faf7ee]/90 leading-snug">{pt}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
