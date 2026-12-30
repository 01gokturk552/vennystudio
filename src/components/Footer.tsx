import React from 'react';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-black py-16 border-t border-accent/20">
      <div className="container mx-auto px-4 md:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Logo & Description */}
          <div className="lg:col-span-1">
            <div className="flex items-center space-x-3 mb-6">
              <div className="w-10 h-10 border-2 border-accent flex items-center justify-center">
                <span className="text-accent text-2xl font-bold">V</span>
              </div>
              <span className="text-white text-xl font-semibold tracking-wider">
                VENNY STUDIO
              </span>
            </div>
            <p className="text-secondary-text mb-6">
              Yaratıcılığı, profesyonelliği ve genç dinamizmi bir araya getiren Venny Studio, 
              medya, organizasyon ve reklam alanlarında markalara değer katıyor.
            </p>
            <p className="text-accent font-medium">
              Fikirden Gerçeğe, Her Alanda.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-white font-semibold mb-6">Hızlı Erişim</h4>
            <ul className="space-y-3">
              <li>
                <a href="#home" className="text-secondary-text hover:text-accent transition-colors duration-300">
                  Ana Sayfa
                </a>
              </li>
              <li>
                <a href="#about" className="text-secondary-text hover:text-accent transition-colors duration-300">
                  Hakkımızda
                </a>
              </li>
              <li>
                <a href="#services" className="text-secondary-text hover:text-accent transition-colors duration-300">
                  Hizmetlerimiz
                </a>
              </li>
              <li>
                <a href="#projects" className="text-secondary-text hover:text-accent transition-colors duration-300">
                  Projeler
                </a>
              </li>
              <li>
                <a href="#contact" className="text-secondary-text hover:text-accent transition-colors duration-300">
                  İletişim
                </a>
              </li>
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="text-white font-semibold mb-6">Hizmetler</h4>
            <ul className="space-y-3">
              <li>
                <a href="#services" className="text-secondary-text hover:text-accent transition-colors duration-300">
                  Medya Çözümleri
                </a>
              </li>
              <li>
                <a href="#services" className="text-secondary-text hover:text-accent transition-colors duration-300">
                  Organizasyon Hizmetleri
                </a>
              </li>
              <li>
                <a href="#services" className="text-secondary-text hover:text-accent transition-colors duration-300">
                  Reklam ve İş Birliği
                </a>
              </li>
              <li>
                <a href="#services" className="text-secondary-text hover:text-accent transition-colors duration-300">
                  Marka Danışmanlığı
                </a>
              </li>
              <li>
                <a href="#services" className="text-secondary-text hover:text-accent transition-colors duration-300">
                  Dijital Çözümler
                </a>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-white font-semibold mb-6">İletişim</h4>
            <ul className="space-y-3">
              <li className="text-secondary-text">
                info@vennystudio.com
              </li>
              <li className="text-secondary-text">
                +90 555 000 0000
              </li>
              <li className="text-secondary-text">
                www.vennystudio.com
              </li>
            </ul>

            {/* Social Media */}
            <div className="flex space-x-4 mt-6">
              <a
                href="https://instagram.com/vennystudio"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 border border-accent/30 flex items-center justify-center hover:border-accent hover:bg-accent hover:text-black transition-all duration-300 text-accent"
              >
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
                </svg>
              </a>
            </div>
          </div>
        </div>

        {/* Copyright */}
        <div className="border-t border-accent/20 mt-12 pt-8 text-center">
          <p className="text-secondary-text text-sm">
            © {new Date().getFullYear()} Venny Studio. Tüm hakları saklıdır.
          </p>
        </div>
      </div>
    </footer>
  );
};
