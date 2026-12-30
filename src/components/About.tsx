'use client';

import React, { useState } from 'react';
import { Button } from './Button';

type StepKey = 1 | 2 | 3;

const PROCESS_STEPS: Record<
  StepKey,
  { badge: string; title: string; subtitle: string; items: { label: string; desc: string }[] }
> = {
  1: {
    badge: 'Adım 01 · Keşif',
    title: 'Fikir, Brif & Strateji',
    subtitle: 'Önce markanı ve hedef kitleni gerçekten dinliyoruz.',
    items: [
      {
        label: 'Tanışma & Hedef Analizi',
        desc: 'Markanın sesini, hedefini ve neye gerçekten ihtiyaç duyduğunu netleştiriyoruz.',
      },
      {
        label: 'Konsept & Yaratıcı Yol Haritası',
        desc: 'Sıradan olmayan fikirler geliştirip somut bir takvim ve bütçe planı çıkarıyoruz.',
      },
      {
        label: 'Onay & Hazırlık',
        desc: 'Tüm detayları birlikte onaylıyor, üretim sürecini tek ekipte başlatıyoruz.',
      },
    ],
  },
  2: {
    badge: 'Adım 02 · Üretim',
    title: 'Tasarım, Çekim & Kurgu',
    subtitle: 'Planı sahada ve ekranda yüksek enerjiyle hayata geçiriyoruz.',
    items: [
      {
        label: 'Görsel & İçerik Üretimi',
        desc: 'Fotoğraf, video, grafik tasarım ve etkinlik kurulumları eşzamanlı yürütülüyor.',
      },
      {
        label: 'Anlık İletişim & Revizyon',
        desc: 'Sürecin her aşamasında şeffaf paylaşımla hızlı ve temiz revizyonlar alıyorsun.',
      },
      {
        label: 'Kalite & Son Kontrol',
        desc: 'Yayına veya sahneye çıkmadan önce her piksel ve her dakika test ediliyor.',
      },
    ],
  },
  3: {
    badge: 'Adım 03 · Etki',
    title: 'Yayın, Sahne & Büyüme',
    subtitle: 'İş teslim etmekle kalmıyor, ölçülebilir iz bırakıyoruz.',
    items: [
      {
        label: 'Lansman & Canlı Yönetim',
        desc: 'Kampanya yayını veya etkinlik günü tüm operasyonu biz yönetiyoruz.',
      },
      {
        label: 'Performans & Geri Bildirim',
        desc: 'Erişim, etkileşim ve katılımcı deneyimini net verilerle raporluyoruz.',
      },
      {
        label: 'Sürekli İş Birliği',
        desc: 'Sonraki kampanyalarda ve etkinliklerde markanın yanında büyümeye devam ediyoruz.',
      },
    ],
  },
};

export const About: React.FC = () => {
  const [activeStep, setActiveStep] = useState<StepKey>(1);
  const current = PROCESS_STEPS[activeStep];

  return (
    <section id="about" className="py-20 md:py-28 bg-[#fef6d8] border-y-[2.5px] border-[#0d0d12]">
      <div className="container mx-auto max-w-6xl px-5 md:px-10">
        {/* Top About Intro */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center mb-16">
          <div className="lg:col-span-5">
            <div className="pop-card rounded-[28px] bg-white p-7 relative">
              <div className="aspect-[4/3] rounded-2xl bg-[#f5c400] border-[2.5px] border-[#0d0d12] flex flex-col items-center justify-center p-6 text-center mb-5">
                <div className="w-20 h-20 rounded-2xl bg-[#0d0d12] text-[#f5c400] flex items-center justify-center font-display text-5xl font-bold shadow-[4px_4px_0_rgba(13,13,18,0.3)] -rotate-3 mb-3">
                  V
                </div>
                <p className="font-display text-xl font-bold text-[#0d0d12]">Venny Studio</p>
                <p className="text-xs font-bold text-[#0d0d12]/75 mt-1">
                  Genç Dinamizm · Profesyonel Disiplin
                </p>
              </div>
              <div className="grid grid-cols-2 gap-3 text-center">
                <div className="rounded-xl bg-[#fef6d8] border-2 border-[#0d0d12] py-2.5 px-2">
                  <p className="font-display text-lg font-bold text-[#0d0d12]">24 Saat</p>
                  <p className="text-[11px] font-bold text-[#525263]">Hızlı Dönüş</p>
                </div>
                <div className="rounded-xl bg-[#0d0d12] border-2 border-[#0d0d12] py-2.5 px-2">
                  <p className="font-display text-lg font-bold text-[#f5c400]">Tek Ekip</p>
                  <p className="text-[11px] font-bold text-white/75">Tam Kontrol</p>
                </div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7">
            <span className="sticker-badge mb-5">Biz Kimiz?</span>
            <h2 className="font-display text-4xl md:text-5xl font-bold text-[#0d0d12] leading-tight mb-5">
              Fikirlerin Ötesinde,{' '}
              <span className="underline decoration-[#f5c400] decoration-[6px] underline-offset-4">
                Gerçek Etki.
              </span>
            </h2>
            <p className="text-base md:text-lg font-semibold text-[#262632] leading-relaxed mb-4">
              Yaratıcılığı, profesyonelliği ve genç dinamizmi bir araya getiren Venny Studio;
              medya, organizasyon ve reklam alanlarında markalara ve topluluklara değer katmak
              için kuruldu.
            </p>
            <p className="text-base font-semibold text-[#525263] leading-relaxed mb-8">
              Şablon işler değil, gerçekten konuşulan projeler üretiyoruz. Her markanın kendi
              hikayesine özel dil, ritim ve görsel dünya tasarlıyoruz.
            </p>
            <Button
              variant="outline"
              size="md"
              onClick={() => document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' })}
            >
              Ekibimizle Tanış →
            </Button>
          </div>
        </div>

        {/* Interactive 3-Step Roadmap (inspired by Elis Çalıştay ROADMAP_DAYS) */}
        <div className="pop-card rounded-[28px] bg-white p-6 md:p-10">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
            <div>
              <span className="font-display text-xs font-bold uppercase tracking-widest text-[#ff6b35]">
                Nasıl Çalışıyoruz?
              </span>
              <h3 className="font-display text-2xl md:text-3xl font-bold text-[#0d0d12] mt-1">
                3 Adımda Fikirden Yayına
              </h3>
            </div>

            <div className="flex flex-wrap gap-2">
              {([1, 2, 3] as StepKey[]).map((step) => {
                const isActive = activeStep === step;
                return (
                  <button
                    key={step}
                    type="button"
                    onClick={() => setActiveStep(step)}
                    className={`font-display text-xs md:text-sm font-bold px-4 py-2 rounded-full border-2 border-[#0d0d12] cursor-pointer transition-all duration-150 ${
                      isActive
                        ? 'bg-[#0d0d12] text-[#f5c400] shadow-[3px_3px_0_#f5c400]'
                        : 'bg-[#fef6d8] text-[#0d0d12] hover:bg-[#f5c400]'
                    }`}
                  >
                    0{step}. {step === 1 ? 'Keşif' : step === 2 ? 'Üretim' : 'Etki'}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="rounded-2xl bg-[#fffdf5] border-2 border-[#0d0d12] p-6">
            <div className="flex flex-wrap items-center justify-between gap-2 mb-6">
              <div>
                <span className="inline-block font-display text-xs font-bold px-3 py-1 rounded-full bg-[#f5c400] border-2 border-[#0d0d12] text-[#0d0d12] mb-2">
                  {current.badge}
                </span>
                <h4 className="font-display text-xl md:text-2xl font-bold text-[#0d0d12]">
                  {current.title}
                </h4>
              </div>
              <p className="text-sm font-semibold text-[#525263] max-w-sm">{current.subtitle}</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {current.items.map((item, idx) => (
                <div
                  key={item.label}
                  className="pop-card-sm rounded-2xl bg-white p-5"
                >
                  <span className="font-display text-xs font-bold text-[#ff6b35] block mb-1.5">
                    0{activeStep}.{idx + 1}
                  </span>
                  <p className="font-display font-bold text-base text-[#0d0d12] mb-1.5">
                    {item.label}
                  </p>
                  <p className="text-sm font-semibold text-[#525263] leading-relaxed">
                    {item.desc}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
