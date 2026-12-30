import React from 'react';

export const Footer: React.FC = () => {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-[#0d0d12] text-white border-t-[2.5px] border-[#0d0d12] pt-16 pb-10">
      <div className="container mx-auto max-w-6xl px-5 md:px-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 mb-12">
          <div>
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 rounded-xl bg-[#f5c400] border-2 border-white flex items-center justify-center font-display text-xl font-bold text-[#0d0d12]">
                V
              </div>
              <span className="font-display text-lg font-bold tracking-tight">
                VENNY <span className="text-[#f5c400]">STUDIO</span>
              </span>
            </div>
            <p className="text-sm font-semibold text-white/70 leading-relaxed mb-3">
              Yaratıcılığı, profesyonelliği ve genç dinamizmi bir araya getirerek markalara değer katıyoruz.
            </p>
            <p className="font-display text-sm font-bold text-[#f5c400]">
              Fikirden Gerçeğe, Her Alanda.
            </p>
          </div>

          <div>
            <h4 className="font-display text-sm font-bold uppercase tracking-wider text-[#f5c400] mb-4">
              Hızlı Erişim
            </h4>
            <ul className="space-y-2.5 text-sm font-semibold text-white/75">
              <li><a href="#home" className="hover:text-[#f5c400]">Ana Sayfa</a></li>
              <li><a href="#services" className="hover:text-[#f5c400]">Hizmetler</a></li>
              <li><a href="#about" className="hover:text-[#f5c400]">Biz &amp; Süreç</a></li>
              <li><a href="#projects" className="hover:text-[#f5c400]">Projeler</a></li>
              <li><a href="#faq" className="hover:text-[#f5c400]">SSS</a></li>
              <li><a href="#contact" className="hover:text-[#f5c400]">İletişim</a></li>
            </ul>
          </div>

          <div>
            <h4 className="font-display text-sm font-bold uppercase tracking-wider text-[#f5c400] mb-4">
              Hizmetler
            </h4>
            <ul className="space-y-2.5 text-sm font-semibold text-white/75">
              <li><a href="#services" className="hover:text-[#f5c400]">Medya Çözümleri</a></li>
              <li><a href="#services" className="hover:text-[#f5c400]">Organizasyon Hizmetleri</a></li>
              <li><a href="#services" className="hover:text-[#f5c400]">Reklam &amp; İş Birliği</a></li>
              <li><a href="#services" className="hover:text-[#f5c400]">Marka Danışmanlığı</a></li>
              <li><a href="#services" className="hover:text-[#f5c400]">Dijital Çözümler</a></li>
            </ul>
          </div>

          <div>
            <h4 className="font-display text-sm font-bold uppercase tracking-wider text-[#f5c400] mb-4">
              İletişim
            </h4>
            <ul className="space-y-2 text-sm font-semibold text-white/75 mb-5">
              <li>info@vennystudio.com</li>
              <li>+90 555 000 0000</li>
              <li>www.vennystudio.com</li>
            </ul>
            <a
              href="https://instagram.com/vennystudio"
              target="_blank"
              rel="noopener noreferrer"
              className="font-display inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#f5c400] text-[#0d0d12] border-2 border-[#f5c400] text-xs font-bold hover:bg-white hover:border-white transition-colors"
            >
              @vennystudio ↗
            </a>
          </div>
        </div>

        <div className="border-t border-white/15 pt-7 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs font-semibold text-white/60">
          <p>© {year} Venny Studio. Tüm hakları saklıdır.</p>
          <p>Venny Studio · İstanbul</p>
        </div>
      </div>
    </footer>
  );
};
