import React from 'react';

interface Service {
  title: string;
  description: string;
  tag: string;
  tone: string;
  textTone: string;
  subTone: string;
  iconBg: string;
  span?: string;
  icon: React.ReactNode;
}

export const Services: React.FC = () => {
  const services: Service[] = [
    {
      title: 'Medya Çözümleri',
      description:
        'Video ve fotoğraf prodüksiyonu, yaratıcı kurgu, basın iletişimi ve sosyal medyada durduran içerikler üretiyoruz.',
      tag: '01 · Prodüksiyon',
      tone: 'bg-[#f5c400]',
      textTone: 'text-[#0d0d12]',
      subTone: 'text-[#0d0d12]/80',
      iconBg: 'bg-white text-[#0d0d12]',
      span: 'lg:col-span-2',
      icon: (
        <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth={2.2} viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" d="M15 10l4.553-2.276A1 1 0 0121 8.618v6.764a1 1 0 01-1.447.894L15 14M5 18h8a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z" />
        </svg>
      ),
    },
    {
      title: 'Organizasyon Hizmetleri',
      description:
        'Zirveler, lansmanlar, konferanslar ve özel etkinlikleri sahneden kulise kusursuz yönetiyoruz.',
      tag: '02 · Etkinlik',
      tone: 'bg-[#0d0d12]',
      textTone: 'text-white',
      subTone: 'text-white/75',
      iconBg: 'bg-[#f5c400] text-[#0d0d12]',
      icon: (
        <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth={2.2} viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
        </svg>
      ),
    },
    {
      title: 'Reklam & İş Birliği',
      description:
        'Ses getiren kampanyalar, sponsorluk eşleşmeleri ve doğru marka ortaklıklarıyla erişimini büyüt.',
      tag: '03 · Kampanya',
      tone: 'bg-white',
      textTone: 'text-[#0d0d12]',
      subTone: 'text-[#525263]',
      iconBg: 'bg-[#ff6b35] text-white',
      icon: (
        <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth={2.2} viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" d="M11 5.882V19.24a1.76 1.76 0 01-3.417.592l-2.147-6.15M18 13a3 3 0 100-6M5.436 13.683A4.001 4.001 0 017 6h1.832c4.1 0 7.625-1.234 9.168-3v14c-1.543-1.766-5.067-3-9.168-3H7a3.988 3.988 0 01-1.564-.317z" />
        </svg>
      ),
    },
    {
      title: 'Marka Danışmanlığı',
      description:
        'Görsel kimlik, iletişim tonu ve stratejik konumlandırma ile markana unutulmaz bir karakter kazandırıyoruz.',
      tag: '04 · Strateji',
      tone: 'bg-[#ff6b35]',
      textTone: 'text-white',
      subTone: 'text-white/85',
      iconBg: 'bg-white text-[#0d0d12]',
      icon: (
        <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth={2.2} viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
        </svg>
      ),
    },
    {
      title: 'Dijital Çözümler',
      description:
        'Hızlı web siteleri, özel dijital deneyimler ve sosyal medya stratejileriyle her ekranda öne çık.',
      tag: '05 · Dijital',
      tone: 'bg-[#fef6d8]',
      textTone: 'text-[#0d0d12]',
      subTone: 'text-[#525263]',
      iconBg: 'bg-[#0d0d12] text-[#f5c400]',
      icon: (
        <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth={2.2} viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
        </svg>
      ),
    },
  ];

  return (
    <section id="services" className="py-20 md:py-28 bg-pop-canvas">
      <div className="container mx-auto max-w-6xl px-5 md:px-10">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-5 mb-12">
          <div>
            <span className="sticker-badge mb-4">Neler Yapıyoruz?</span>
            <h2 className="font-display text-4xl md:text-5xl font-bold text-[#0d0d12]">
              Hizmetlerimiz
            </h2>
          </div>
          <p className="text-[#525263] font-semibold max-w-md text-base">
            Markanın hikayesini büyütmek için gereken tüm yaratıcı ve operasyonel güç tek stüdyoda.
          </p>
        </div>

        {/* Color-Blocked Playful Bento Tiles (like Elis Çalıştay) */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service) => (
            <div
              key={service.title}
              className={`pop-card rounded-[24px] p-7 flex flex-col justify-between ${service.tone} ${service.span ?? ''}`}
            >
              <div>
                <div className="flex items-start justify-between gap-4 mb-6">
                  <div
                    className={`w-13 h-13 rounded-2xl border-2 border-[#0d0d12] shadow-[3px_3px_0_#0d0d12] flex items-center justify-center ${service.iconBg}`}
                  >
                    {service.icon}
                  </div>
                  <span className="font-display text-[11px] font-bold uppercase tracking-wider px-3 py-1 rounded-full bg-white text-[#0d0d12] border-2 border-[#0d0d12]">
                    {service.tag}
                  </span>
                </div>

                <h3 className={`font-display text-2xl font-bold mb-2.5 ${service.textTone}`}>
                  {service.title}
                </h3>
                <p className={`text-sm md:text-[15px] font-semibold leading-relaxed ${service.subTone}`}>
                  {service.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
