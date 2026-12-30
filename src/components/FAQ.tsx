'use client';

import React, { useState } from 'react';

const FAQS = [
  {
    q: 'Bir proje için süreç nasıl başlıyor?',
    a: 'İletişim formundan kısa bir not bırakman yeterli. 24 saat içinde dönüş yapıp hedeflerini dinliyor, ardından net bir konsept, takvim ve teklif paylaşıyoruz.',
  },
  {
    q: 'Sadece İstanbul içindeki projelerde mi çalışıyorsunuz?',
    a: 'Hayır. Merkezimiz İstanbul’da olsa da Türkiye genelinde organizasyon, prodüksiyon ve uzaktan dijital/reklam kampanyaları yürütüyoruz.',
  },
  {
    q: 'Tek bir hizmet alabilir miyiz yoksa paket mi zorunlu?',
    a: 'İstersen sadece video çekimi veya sadece etkinlik yönetimi alabilir, istersen markanın tüm iletişimini uçtan uca tek ekipte birleştirebilirsin.',
  },
  {
    q: 'Fiyatlandırma nasıl belirleniyor?',
    a: 'Projenin kapsamı, çekim/etkinlik günü sayısı ve teslim ihtiyaçlarına göre özel ve şeffaf bir teklif hazırlıyoruz.',
  },
];

export const FAQ: React.FC = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section id="faq" className="py-24 md:py-28 bg-[#050505]">
      <div className="max-w-4xl mx-auto px-6 md:px-10">
        <div className="text-center mb-12">
          <p className="text-[11px] uppercase tracking-[0.3em] text-[#ffd01a] font-semibold mb-4">
            SSS
          </p>
          <h2 className="font-display text-3xl sm:text-5xl font-bold text-[#faf7ee]">
            Merak Edilenler
          </h2>
        </div>

        <div className="border-t border-[#faf7ee]/12">
          {FAQS.map((item, idx) => {
            const isOpen = openIndex === idx;
            return (
              <div key={item.q} className="border-b border-[#faf7ee]/12">
                <button
                  type="button"
                  onClick={() => setOpenIndex(isOpen ? null : idx)}
                  className="w-full py-6 flex items-center justify-between gap-4 text-left cursor-pointer"
                >
                  <span
                    className={`font-display text-lg md:text-xl font-semibold transition-colors ${
                      isOpen ? 'text-[#ffd01a]' : 'text-[#faf7ee]'
                    }`}
                  >
                    {item.q}
                  </span>
                  <span
                    className={`text-xl text-[#ffd01a] transition-transform duration-300 flex-shrink-0 ${
                      isOpen ? 'rotate-45' : ''
                    }`}
                  >
                    +
                  </span>
                </button>
                {isOpen && (
                  <p className="pb-6 text-sm md:text-base text-[#9e9a8e] leading-relaxed">
                    {item.a}
                  </p>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
