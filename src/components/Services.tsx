'use client';

import React, { useState } from 'react';

interface ServiceItem {
  num: string;
  title: string;
  tag: string;
  description: string;
  deliverables: string[];
}

const SERVICES: ServiceItem[] = [
  {
    num: '01',
    title: 'Medya Çözümleri',
    tag: 'Prodüksiyon',
    description:
      'Sinematik tanıtım filmleri, etkinlik çekimleri, fotoğraf prodüksiyonu ve sosyal medya için akışı durduran özgün içerikler üretiyoruz.',
    deliverables: ['Video Prodüksiyon', 'Fotoğraf Çekimi', 'Kurgu & Color', 'Basın İletişimi'],
  },
  {
    num: '02',
    title: 'Organizasyon Hizmetleri',
    tag: 'Etkinlik',
    description:
      'Kurumsal zirveler, lansman geceleri, festivaller ve özel davetlerde konseptten sahne yönetimine her detayı tek ekipte yürütüyoruz.',
    deliverables: ['Lansman & Gala', 'Kurumsal Zirveler', 'Sahne & Teknik', 'Katılımcı Deneyimi'],
  },
  {
    num: '03',
    title: 'Reklam & İş Birliği',
    tag: 'Kampanya',
    description:
      'Hedef kitleye dokunan yaratıcı reklam kampanyaları, sponsorluk eşleşmeleri ve doğru marka ortaklıklarıyla görünürlüğünü büyütüyoruz.',
    deliverables: ['Kampanya Kurgusu', 'Sponsorluk', 'Marka Ortaklıkları', 'Tanıtım Stratejisi'],
  },
  {
    num: '04',
    title: 'Marka Danışmanlığı',
    tag: 'Strateji',
    description:
      'Logodan iletişim diline, konumlandırmadan görsel kimliğe kadar markana karakter kazandıran tutarlı bir dünya inşa ediyoruz.',
    deliverables: ['Görsel Kimlik', 'İletişim Tonu', 'Konumlandırma', 'Marka Kılavuzu'],
  },
  {
    num: '05',
    title: 'Dijital Çözümler',
    tag: 'Dijital',
    description:
      'Modern web siteleri, etkileşimli kampanya sayfaları ve performans odaklı sosyal medya stratejileriyle dijitalde öne çıkmanı sağlıyoruz.',
    deliverables: ['Web Tasarım & Yazılım', 'Sosyal Medya', 'Landing Page', 'Dijital Strateji'],
  },
];

export const Services: React.FC = () => {
  const [activeIndex, setActiveIndex] = useState<number>(0);

  return (
    <section id="services" className="py-24 md:py-32 bg-[#050505]">
      <div className="max-w-7xl mx-auto px-6 md:px-10">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
          <div>
            <p className="text-[11px] uppercase tracking-[0.3em] text-[#ffd01a] font-semibold mb-4">
              Uzmanlık Alanları
            </p>
            <h2 className="font-display text-3xl sm:text-5xl font-bold text-[#faf7ee]">
              Neler Yapıyoruz?
            </h2>
          </div>
          <p className="text-[#9e9a8e] max-w-md text-sm md:text-base leading-relaxed">
            Üzerine tıklayarak her disiplinimizin kapsamını incele. Tüm hizmetler tek bir
            yaratıcı vizyonla birleşir.
          </p>
        </div>

        {/* Interactive Editorial Index List */}
        <div className="border-t border-[#faf7ee]/12">
          {SERVICES.map((service, idx) => {
            const isOpen = activeIndex === idx;
            return (
              <div
                key={service.num}
                className={`border-b transition-colors duration-300 ${
                  isOpen ? 'border-[#ffd01a]/50 bg-[#0c0c0e]/70' : 'border-[#faf7ee]/12 hover:bg-white/[0.02]'
                }`}
              >
                <button
                  type="button"
                  onClick={() => setActiveIndex(idx)}
                  className="w-full py-7 md:py-8 px-2 md:px-5 flex items-center justify-between gap-4 text-left cursor-pointer"
                >
                  <div className="flex items-center gap-5 md:gap-10">
                    <span
                      className={`font-display text-sm md:text-base font-bold tracking-wider transition-colors ${
                        isOpen ? 'text-[#ffd01a]' : 'text-[#9e9a8e]'
                      }`}
                    >
                      {service.num}
                    </span>
                    <h3
                      className={`font-display text-xl sm:text-3xl md:text-4xl font-bold transition-colors ${
                        isOpen ? 'text-[#ffd01a]' : 'text-[#faf7ee]'
                      }`}
                    >
                      {service.title}
                    </h3>
                  </div>

                  <div className="flex items-center gap-4">
                    <span className="hidden sm:inline-block text-[11px] uppercase tracking-[0.2em] text-[#9e9a8e]">
                      {service.tag}
                    </span>
                    <span
                      className={`w-10 h-10 rounded-full border flex items-center justify-center transition-all duration-300 ${
                        isOpen
                          ? 'border-[#ffd01a] bg-[#ffd01a] text-[#050505] rotate-45'
                          : 'border-[#faf7ee]/20 text-[#faf7ee]'
                      }`}
                    >
                      +
                    </span>
                  </div>
                </button>

                {isOpen && (
                  <div className="px-2 md:px-5 pb-8 pl-12 md:pl-[86px] grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
                    <p className="lg:col-span-7 text-[#faf7ee]/80 text-sm md:text-base leading-relaxed">
                      {service.description}
                    </p>
                    <div className="lg:col-span-5 flex flex-wrap gap-2">
                      {service.deliverables.map((item) => (
                        <span
                          key={item}
                          className="text-xs px-3.5 py-1.5 rounded-full bg-[#ffd01a]/10 border border-[#ffd01a]/25 text-[#ffd01a]"
                        >
                          {item}
                        </span>
                      ))}
                    </div>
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
