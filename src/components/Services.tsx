import React from 'react';

interface Service {
  title: string;
  description: string;
  icon: string;
  tag: string;
  span?: string;
}

const getIconSVG = (icon: string) => {
  const icons: Record<string, React.JSX.Element> = {
    media: (
      <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={1.8}
          d="M15 10l4.553-2.276A1 1 0 0121 8.618v6.764a1 1 0 01-1.447.894L15 14M5 18h8a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z"
        />
      </svg>
    ),
    organization: (
      <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={1.8}
          d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"
        />
      </svg>
    ),
    advertising: (
      <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={1.8}
          d="M11 5.882V19.24a1.76 1.76 0 01-3.417.592l-2.147-6.15M18 13a3 3 0 100-6M5.436 13.683A4.001 4.001 0 017 6h1.832c4.1 0 7.625-1.234 9.168-3v14c-1.543-1.766-5.067-3-9.168-3H7a3.988 3.988 0 01-1.564-.317z"
        />
      </svg>
    ),
    consulting: (
      <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={1.8}
          d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z"
        />
      </svg>
    ),
    digital: (
      <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={1.8}
          d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
        />
      </svg>
    ),
  };
  return icons[icon] || icons.media;
};

export const Services: React.FC = () => {
  const services: Service[] = [
    {
      title: 'Medya Çözümleri',
      description:
        'Profesyonel fotoğraf ve video prodüksiyonu, yaratıcı içerik üretimi ve basın iletişimiyle markanın hikayesini etkileyici kılıyoruz.',
      icon: 'media',
      tag: 'Prodüksiyon',
      span: 'lg:col-span-2',
    },
    {
      title: 'Organizasyon Hizmetleri',
      description:
        'Kurumsal etkinlikler, zirveler, lansmanlar ve özel organizasyonları baştan sona kusursuz bir akışla planlıyoruz.',
      icon: 'organization',
      tag: 'Etkinlik',
    },
    {
      title: 'Reklam ve İş Birliği',
      description:
        'Dikkat çeken reklam kampanyaları, sponsorluk kurguları ve marka ortaklıklarıyla erişimini katlıyoruz.',
      icon: 'advertising',
      tag: 'Kampanya',
    },
    {
      title: 'Marka Danışmanlığı',
      description:
        'Güçlü marka kimliği, stratejik iletişim dili ve sürdürülebilir büyüme yol haritası oluşturuyoruz.',
      icon: 'consulting',
      tag: 'Strateji',
    },
    {
      title: 'Dijital Çözümler',
      description:
        'Modern web deneyimleri, sosyal medya yönetimi ve dijital dönüşüm projeleriyle her ekranda iz bırak.',
      icon: 'digital',
      tag: 'Dijital',
    },
  ];

  return (
    <section id="services" className="relative py-24 md:py-32 bg-background">
      <div className="container mx-auto px-4 md:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
          <div>
            <span className="inline-block text-accent text-xs font-bold uppercase tracking-[0.2em] mb-3">
              Neler Yapıyoruz?
            </span>
            <h2 className="text-4xl md:text-5xl font-black tracking-tight text-white">
              Hizmetlerimiz
            </h2>
          </div>
          <p className="text-secondary-text max-w-md text-base md:text-lg">
            Fikirden sahneye, tasarımdan yayına kadar markanın ihtiyacı olan tüm yaratıcı güç tek çatı altında.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service, index) => (
            <div
              key={index}
              className={`group relative rounded-3xl bg-white/[0.03] border border-white/10 p-8 backdrop-blur-sm transition-all duration-300 hover:bg-white/[0.06] hover:border-accent/40 hover:-translate-y-1.5 overflow-hidden ${service.span ?? ''}`}
            >
              {/* Subtle corner glow on hover */}
              <div className="absolute -top-20 -right-20 w-44 h-44 rounded-full bg-accent/15 blur-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />

              <div className="relative z-10 flex items-start justify-between mb-8">
                <div className="w-14 h-14 rounded-2xl bg-accent/10 border border-accent/25 text-accent flex items-center justify-center transition-all duration-300 group-hover:bg-accent group-hover:text-black group-hover:scale-110 group-hover:-rotate-3">
                  {getIconSVG(service.icon)}
                </div>
                <span className="text-xs font-bold px-3 py-1 rounded-full bg-white/5 border border-white/10 text-secondary-text">
                  0{index + 1} · {service.tag}
                </span>
              </div>

              <h3 className="relative z-10 text-2xl font-bold text-white mb-3 group-hover:text-accent transition-colors">
                {service.title}
              </h3>
              <p className="relative z-10 text-secondary-text leading-relaxed text-sm md:text-base">
                {service.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
