import React from 'react';

export const Footer: React.FC = () => {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-[#050507] border-t border-white/10 pt-16 pb-10">
      <div className="container mx-auto px-4 md:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 mb-12">
          {/* Logo & Description */}
          <div className="lg:col-span-1">
            <div className="flex items-center gap-3 mb-5">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#F5C400] to-[#FF9F1C] flex items-center justify-center">
                <span className="text-black text-xl font-black tracking-tighter">V</span>
              </div>
              <span className="text-white text-lg font-extrabold tracking-tight">
                VENNY <span className="text-accent">STUDIO</span>
              </span>
            </div>
            <p className="text-secondary-text text-sm leading-relaxed mb-4">
              Yaratıcılığı, profesyonelliği ve genç dinamizmi bir araya getirerek markalara değer katıyoruz.
            </p>
            <p className="text-accent text-sm font-semibold">
              Fikirden Gerçeğe, Her Alanda.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-white font-bold text-sm uppercase tracking-wider mb-5">Hızlı Erişim</h4>
            <ul className="space-y-3 text-sm">
              {[
                { name: 'Ana Sayfa', href: '#home' },
                { name: 'Hizmetler', href: '#services' },
                { name: 'Hakkımızda', href: '#about' },
                { name: 'Projeler', href: '#projects' },
                { name: 'İletişim', href: '#contact' },
              ].map((link) => (
                <li key={link.name}>
                  <a href={link.href} className="text-secondary-text hover:text-accent transition-colors">
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="text-white font-bold text-sm uppercase tracking-wider mb-5">Hizmetler</h4>
            <ul className="space-y-3 text-sm">
              {[
                'Medya Çözümleri',
                'Organizasyon Hizmetleri',
                'Reklam ve İş Birliği',
                'Marka Danışmanlığı',
                'Dijital Çözümler',
              ].map((service) => (
                <li key={service}>
                  <a href="#services" className="text-secondary-text hover:text-accent transition-colors">
                    {service}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-white font-bold text-sm uppercase tracking-wider mb-5">İletişim</h4>
            <ul className="space-y-2.5 text-sm text-secondary-text mb-6">
              <li>info@vennystudio.com</li>
              <li>+90 555 000 0000</li>
              <li>www.vennystudio.com</li>
            </ul>

            <a
              href="https://instagram.com/vennystudio"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Instagram"
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 border border-white/10 text-sm font-medium text-white hover:border-accent hover:text-accent transition-all duration-300"
            >
              <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
              </svg>
              @vennystudio
            </a>
          </div>
        </div>

        <div className="border-t border-white/10 pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-secondary-text">
          <p>© {year} Venny Studio. Tüm hakları saklıdır.</p>
          <p>Tutkuyla tasarlandı ✦</p>
        </div>
      </div>
    </footer>
  );
};
