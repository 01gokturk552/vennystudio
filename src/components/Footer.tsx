import React from 'react';
import Image from 'next/image';

export const Footer: React.FC = () => {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-[#050505] border-t border-[#faf7ee]/10 pt-20 pb-10">
      <div className="max-w-7xl mx-auto px-6 md:px-10">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-14 border-b border-[#faf7ee]/10">
          <div className="md:col-span-5">
            <div className="flex items-center gap-4 mb-5">
              <Image
                src="/venny-studio-logo.png"
                alt="Venny Studio"
                width={56}
                height={56}
                className="w-14 h-14 object-contain logo-blend"
              />
              <div>
                <p className="font-display text-lg font-bold tracking-[0.2em] text-[#ffd01a]">
                  VENNY
                </p>
                <p className="text-[10px] tracking-[0.4em] text-[#faf7ee]/65 mt-0.5">
                  STUDIO
                </p>
              </div>
            </div>
            <p className="text-sm text-[#9e9a8e] max-w-sm leading-relaxed">
              Medya, organizasyon ve reklam dünyasında fikirden gerçeğe, her alanda iz bırakan
              yaratıcı stüdyo.
            </p>
          </div>

          <div className="md:col-span-3">
            <h4 className="text-[11px] uppercase tracking-[0.25em] text-[#ffd01a] font-semibold mb-4">
              Sayfalar
            </h4>
            <ul className="space-y-2.5 text-sm text-[#9e9a8e]">
              <li><a href="#home" className="hover:text-[#faf7ee] transition-colors">Ana Sayfa</a></li>
              <li><a href="#services" className="hover:text-[#faf7ee] transition-colors">Hizmetler</a></li>
              <li><a href="#about" className="hover:text-[#faf7ee] transition-colors">Stüdyo</a></li>
              <li><a href="#projects" className="hover:text-[#faf7ee] transition-colors">Projeler</a></li>
              <li><a href="#contact" className="hover:text-[#faf7ee] transition-colors">İletişim</a></li>
            </ul>
          </div>

          <div className="md:col-span-4">
            <h4 className="text-[11px] uppercase tracking-[0.25em] text-[#ffd01a] font-semibold mb-4">
              Bağlantı
            </h4>
            <ul className="space-y-2.5 text-sm text-[#9e9a8e] mb-5">
              <li>info@vennystudio.com</li>
              <li>+90 555 000 0000</li>
            </ul>
            <a
              href="https://instagram.com/vennystudio"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.2em] text-[#ffd01a] border border-[#ffd01a]/40 px-4 py-2 rounded-full hover:bg-[#ffd01a] hover:text-[#050505] transition-colors"
            >
              @vennystudio ↗
            </a>
          </div>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-[#9e9a8e]">
          <p>© {year} Venny Studio. Tüm hakları saklıdır.</p>
          <p className="tracking-[0.2em] uppercase">İstanbul</p>
        </div>
      </div>
    </footer>
  );
};
