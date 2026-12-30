'use client';

import React, { useState } from 'react';

const FAQS = [
  {
    q: 'Bir proje için süreç nasıl başlıyor?',
    a: 'İletişim formundan kısa bir not bırakman yeterli. 24 saat içinde dönüş yapıp hedeflerini dinliyor, ardından net bir konsept, takvim ve teklif paylaşıyoruz.',
  },
  {
    q: 'Sadece İstanbul içindeki projelerde mi çalışıyorsunuz?',
    a: 'Hayır! Merkezimiz İstanbul’da olsa da Türkiye genelinde organizasyon, prodüksiyon ve uzaktan dijital/reklam kampanyaları yürütüyoruz.',
  },
  {
    q: 'Tek bir hizmet alabilir miyiz yoksa paket mi zorunlu?',
    a: 'İstersen sadece video çekimi veya sadece etkinlik yönetimi alabilir, istersen markanın tüm iletişimini uçtan uca tek ekipte birleştirebilirsin.',
  },
  {
    q: 'Fiyatlandırma nasıl belirleniyor?',
    a: 'Projenin kapsamı, çekim/etkinlik günü sayısı ve teslim ihtiyaçlarına göre özel ve şeffaf bir teklif hazırlıyoruz. Sürpriz maliyet çıkmaz.',
  },
];

export const FAQ: React.FC = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section id="faq" className="py-20 md:py-28 bg-[#fef6d8] border-b-[2.5px] border-[#0d0d12]">
      <div className="container mx-auto max-w-4xl px-5 md:px-10">
        <div className="text-center mb-12">
          <span className="sticker-badge mb-4">Merak Edilenler</span>
          <h2 className="font-display text-4xl md:text-5xl font-bold text-[#0d0d12]">
            Sıkça Sorulan Sorular
          </h2>
        </div>

        <div className="space-y-4">
          {FAQS.map((item, idx) => {
            const isOpen = openIndex === idx;
            return (
              <div
                key={item.q}
                className="pop-card-sm rounded-[20px] bg-white overflow-hidden"
              >
                <button
                  type="button"
                  onClick={() => setOpenIndex(isOpen ? null : idx)}
                  className="w-full px-6 py-5 flex items-center justify-between gap-4 text-left cursor-pointer"
                >
                  <span className="font-display text-lg font-bold text-[#0d0d12]">
                    {item.q}
                  </span>
                  <span
                    className={`w-9 h-9 rounded-full border-2 border-[#0d0d12] flex items-center justify-center font-display font-bold text-lg flex-shrink-0 transition-all duration-200 ${
                      isOpen ? 'bg-[#0d0d12] text-[#f5c400] rotate-45' : 'bg-[#f5c400] text-[#0d0d12]'
                    }`}
                  >
                    +
                  </span>
                </button>
                {isOpen && (
                  <div className="px-6 pb-5 pt-0 text-sm md:text-base font-semibold text-[#525263] leading-relaxed border-t-2 border-[#0d0d12]/10">
                    <div className="pt-4">{item.a}</div>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
