'use client';

import React, { useState } from 'react';
import { Button } from './Button';

export const Contact: React.FC = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    company: '',
    service: '',
    message: '',
  });
  const [submitting, setSubmitting] = useState(false);
  const [statusMessage, setStatusMessage] = useState<{ type: 'success' | 'error'; text: string } | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    setStatusMessage(null);

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: formData.name,
          email: formData.email,
          phone: formData.phone,
          company: formData.company,
          service_interest: formData.service,
          message: formData.message,
        }),
      });

      if (response.ok) {
        setStatusMessage({
          type: 'success',
          text: 'Mesajın bize ulaştı. En kısa sürede dönüş yapacağız.',
        });
        setFormData({
          name: '',
          email: '',
          phone: '',
          company: '',
          service: '',
          message: '',
        });
      } else {
        setStatusMessage({
          type: 'error',
          text: 'Gönderim sırasında bir hata oluştu. Lütfen tekrar dene.',
        });
      }
    } catch (error) {
      console.error('Error submitting form:', error);
      setStatusMessage({
        type: 'error',
        text: 'Bağlantı hatası oluştu. Lütfen tekrar dene.',
      });
    } finally {
      setSubmitting(false);
    }
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const inputClasses =
    'w-full bg-transparent border-b border-[#faf7ee]/20 text-[#faf7ee] placeholder:text-[#9e9a8e]/60 py-3 text-sm md:text-base focus:border-[#ffd01a] focus:outline-none transition-colors';

  return (
    <section id="contact" className="py-24 md:py-32 bg-[#0c0c0e] border-t border-[#faf7ee]/10">
      <div className="max-w-7xl mx-auto px-6 md:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-14">
          {/* Left Copy & Direct Info */}
          <div className="lg:col-span-5 flex flex-col justify-between">
            <div>
              <p className="text-[11px] uppercase tracking-[0.3em] text-[#ffd01a] font-semibold mb-4">
                İletişim
              </p>
              <h2 className="font-display text-4xl sm:text-5xl font-bold text-[#faf7ee] leading-[1.08] mb-6">
                Birlikte <span className="text-solar-gold">Üretelim.</span>
              </h2>
              <p className="text-[#9e9a8e] text-base leading-relaxed mb-10 max-w-md">
                Yeni bir kampanya, etkinlik veya prodüksiyon fikrin varsa bize yaz. 24 saat
                içinde seninle iletişime geçelim.
              </p>
            </div>

            <div className="space-y-5 border-t border-[#faf7ee]/12 pt-8">
              <div>
                <p className="text-[10px] uppercase tracking-[0.25em] text-[#9e9a8e] mb-1">E-posta</p>
                <a href="mailto:info@vennystudio.com" className="font-display text-lg text-[#faf7ee] hover:text-[#ffd01a] transition-colors">
                  info@vennystudio.com
                </a>
              </div>
              <div>
                <p className="text-[10px] uppercase tracking-[0.25em] text-[#9e9a8e] mb-1">WhatsApp</p>
                <p className="font-display text-lg text-[#faf7ee]">+90 555 000 0000</p>
              </div>
              <div>
                <p className="text-[10px] uppercase tracking-[0.25em] text-[#9e9a8e] mb-1">Instagram</p>
                <a
                  href="https://instagram.com/vennystudio"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-display text-lg text-[#ffd01a] hover:text-[#faf7ee] transition-colors"
                >
                  @vennystudio ↗
                </a>
              </div>
            </div>
          </div>

          {/* Right Minimal Luxury Form */}
          <div className="lg:col-span-7 rounded-3xl bg-[#050505] border border-[#faf7ee]/10 p-7 md:p-11">
            <form onSubmit={handleSubmit} className="space-y-7">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-7">
                <div>
                  <label className="block text-[11px] uppercase tracking-[0.2em] text-[#9e9a8e] mb-1">
                    Ad Soyad *
                  </label>
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    className={inputClasses}
                    placeholder="Adınız Soyadınız"
                  />
                </div>
                <div>
                  <label className="block text-[11px] uppercase tracking-[0.2em] text-[#9e9a8e] mb-1">
                    E-posta *
                  </label>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    className={inputClasses}
                    placeholder="e-posta@adresiniz.com"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-7">
                <div>
                  <label className="block text-[11px] uppercase tracking-[0.2em] text-[#9e9a8e] mb-1">
                    Telefon
                  </label>
                  <input
                    type="tel"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    className={inputClasses}
                    placeholder="+90 555 000 0000"
                  />
                </div>
                <div>
                  <label className="block text-[11px] uppercase tracking-[0.2em] text-[#9e9a8e] mb-1">
                    Şirket / Marka
                  </label>
                  <input
                    type="text"
                    name="company"
                    value={formData.company}
                    onChange={handleChange}
                    className={inputClasses}
                    placeholder="Marka Adı"
                  />
                </div>
              </div>

              <div>
                <label className="block text-[11px] uppercase tracking-[0.2em] text-[#9e9a8e] mb-1">
                  Hizmet Alanı
                </label>
                <select
                  name="service"
                  value={formData.service}
                  onChange={handleChange}
                  className={inputClasses}
                >
                  <option value="" className="bg-[#0c0c0e]">Seçiniz</option>
                  <option value="Medya Çözümleri" className="bg-[#0c0c0e]">Medya Çözümleri</option>
                  <option value="Organizasyon Hizmetleri" className="bg-[#0c0c0e]">Organizasyon Hizmetleri</option>
                  <option value="Reklam ve İş Birliği" className="bg-[#0c0c0e]">Reklam ve İş Birliği</option>
                  <option value="Marka Danışmanlığı" className="bg-[#0c0c0e]">Marka Danışmanlığı</option>
                  <option value="Dijital Çözümler" className="bg-[#0c0c0e]">Dijital Çözümler</option>
                </select>
              </div>

              <div>
                <label className="block text-[11px] uppercase tracking-[0.2em] text-[#9e9a8e] mb-1">
                  Mesajınız *
                </label>
                <textarea
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  required
                  rows={4}
                  className={`${inputClasses} resize-none`}
                  placeholder="Projen hakkında kısaca bilgi ver..."
                />
              </div>

              {statusMessage && (
                <div
                  className={`rounded-2xl px-4 py-3 text-sm font-medium border ${
                    statusMessage.type === 'success'
                      ? 'bg-[#ffd01a]/10 border-[#ffd01a]/40 text-[#ffd01a]'
                      : 'bg-red-500/10 border-red-500/40 text-red-300'
                  }`}
                >
                  {statusMessage.text}
                </div>
              )}

              <Button variant="primary" size="lg" type="submit" disabled={submitting} className="w-full">
                {submitting ? 'Gönderiliyor...' : 'Mesaj Gönder →'}
              </Button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};
