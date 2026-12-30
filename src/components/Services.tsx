import React from 'react';

interface Service {
  title: string;
  description: string;
  icon: string;
}

export const Services: React.FC = () => {
  const services: Service[] = [
    {
      title: 'Medya Çözümleri',
      description: 'Professional media production, content creation, photography, video production and press communication.',
      icon: 'media',
    },
    {
      title: 'Organizasyon Hizmetleri',
      description: 'Corporate events, conferences, summits, ceremonies and special organizations.',
      icon: 'organization',
    },
    {
      title: 'Reklam ve İş Birliği',
      description: 'Advertising campaigns, sponsorships, brand partnerships and promotional projects.',
      icon: 'advertising',
    },
    {
      title: 'Marka Danışmanlığı',
      description: 'Brand identity, strategic communication and brand development.',
      icon: 'consulting',
    },
    {
      title: 'Dijital Çözümler',
      description: 'Website development, digital platforms, social media and digital transformation.',
      icon: 'digital',
    },
  ];

  const getIconSVG = (icon: string) => {
    const icons: Record<string, React.JSX.Element> = {
      media: (
        <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15 10l4.553-2.276A1 1 0 0121 8.618v6.764a1 1 0 01-1.447.894L15 14M5 18h8a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z" />
        </svg>
      ),
      organization: (
        <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
        </svg>
      ),
      advertising: (
        <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M11 5.882V19.24a1.76 1.76 0 01-3.417.592l-2.147-6.15M18 13a3 3 0 100-6M5.436 13.683A4.001 4.001 0 017 6h1.832c4.1 0 7.625-1.234 9.168-3v14c-1.543-1.766-5.067-3-9.168-3H7a3.988 3.988 0 01-1.564-.317z" />
        </svg>
      ),
      consulting: (
        <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
        </svg>
      ),
      digital: (
        <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
        </svg>
      ),
    };
    return icons[icon] || icons.media;
  };

  return (
    <section id="services" className="py-20 md:py-32 bg-secondary-background">
      <div className="container mx-auto px-4 md:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
            Hizmetlerimiz
          </h2>
          <div className="w-24 h-1 bg-accent mx-auto" />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <div
              key={index}
              className="group bg-background border border-accent/20 p-8 hover:border-accent transition-all duration-300 hover:transform hover:-translate-y-2"
            >
              <div className="text-accent mb-6 group-hover:scale-110 transition-transform duration-300">
                {getIconSVG(service.icon)}
              </div>
              <h3 className="text-xl font-semibold text-white mb-4">
                {service.title}
              </h3>
              <p className="text-secondary-text leading-relaxed">
                {service.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
