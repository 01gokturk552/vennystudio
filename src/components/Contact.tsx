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
          text: 'Harika! Mesajın bize ulaştı, en kısa sürede sana dönüş yapacağız.',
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
    'w-full rounded-2xl bg-[#fffdf5] border-2 border-[#0d0d12] text-[#0d0d12] placeholder:text-[#7c7c8e] px-4 py-3 text-sm md:text-base font-semibold focus:outline-none focus:bg-[#fef6d8] focus:shadow-[3px_3px_0_#0d0d12] transition-all duration-150';

  return (
    <section id="contact" className="py-20 md:py-28 bg-pop-canvas">
      <div className="container mx-auto max-w-6xl px-5 md:px-10">
        <div className="text-center mb-12">
          <span className="sticker-badge mb-4">İletişim</span>
          <h2 className="font-display text-4xl md:text-5xl font-bold text-[#0d0d12] mb-3">
            Birlikte Üretelim
          </h2>
          <p className="text-base md:text-lg font-semibold text-[#525263] max-w-xl mx-auto">
            Aklında bir proje, etkinlik veya kampanya mı var? Mesaj bırak, konuşup hayata geçirelim.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-5 gap-7">
          {/* Contact Info Cards */}
          <div className="lg:col-span-2 space-y-4">
            <div className="pop-card-sm rounded-[20px] bg-white p-5 flex items-center gap-4">
              <div className="w-12 h-12 rounded-xl bg-[#f5c400] border-2 border-[#0d0d12] flex items-center justify-center flex-shrink-0 text-[#0d0d12]">
                <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth={2.2} viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                </svg>
              </div>
              <div>
                <p className="text-xs font-bold text-[#525263] uppercase">E-posta</p>
                <p className="font-display font-bold text-[#0d0d12]">info@vennystudio.com</p>
              </div>
            </div>

            <div className="pop-card-sm rounded-[20px] bg-white p-5 flex items-center gap-4">
              <div className="w-12 h-12 rounded-xl bg-[#10b981] border-2 border-[#0d0d12] flex items-center justify-center flex-shrink-0 text-[#0d0d12]">
                <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth={2.2} viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                </svg>
              </div>
              <div>
                <p className="text-xs font-bold text-[#525263] uppercase">WhatsApp</p>
                <p className="font-display font-bold text-[#0d0d12]">+90 555 000 0000</p>
              </div>
            </div>

            <a
              href="https://instagram.com/vennystudio"
              target="_blank"
              rel="noopener noreferrer"
              className="pop-card-sm rounded-[20px] bg-white p-5 flex items-center gap-4"
            >
              <div className="w-12 h-12 rounded-xl bg-[#ff6b35] border-2 border-[#0d0d12] flex items-center justify-center flex-shrink-0 text-white">
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
                </svg>
              </div>
              <div>
                <p className="text-xs font-bold text-[#525263] uppercase">Instagram</p>
                <p className="font-display font-bold text-[#0d0d12]">@vennystudio</p>
              </div>
            </a>

            <div className="pop-card-sm rounded-[20px] bg-[#0d0d12] text-white p-6">
              <p className="font-display text-xs font-bold uppercase tracking-wider text-[#f5c400] mb-1">
                Hızlı Dönüş Garantisi
              </p>
              <p className="text-sm font-semibold text-white/90">
                Tüm proje ve iş birliği taleplerine 24 saat içinde dönüş yapıyoruz.
              </p>
            </div>
          </div>

          {/* Form Card */}
          <div className="lg:col-span-3 pop-card rounded-[28px] bg-white p-6 md:p-9">
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block font-display text-sm font-bold text-[#0d0d12] mb-1.5">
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
                  <label className="block font-display text-sm font-bold text-[#0d0d12] mb-1.5">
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

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block font-display text-sm font-bold text-[#0d0d12] mb-1.5">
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
                  <label className="block font-display text-sm font-bold text-[#0d0d12] mb-1.5">
                    Şirket / Kurum
                  </label>
                  <input
                    type="text"
                    name="company"
                    value={formData.company}
                    onChange={handleChange}
                    className={inputClasses}
                    placeholder="Marka veya Kurum Adı"
                  />
                </div>
              </div>

              <div>
                <label className="block font-display text-sm font-bold text-[#0d0d12] mb-1.5">
                  İlgilendiğiniz Hizmet
                </label>
                <select
                  name="service"
                  value={formData.service}
                  onChange={handleChange}
                  className={inputClasses}
                >
                  <option value="">Seçiniz</option>
                  <option value="Medya Çözümleri">Medya Çözümleri</option>
                  <option value="Organizasyon Hizmetleri">Organizasyon Hizmetleri</option>
                  <option value="Reklam ve İş Birliği">Reklam ve İş Birliği</option>
                  <option value="Marka Danışmanlığı">Marka Danışmanlığı</option>
                  <option value="Dijital Çözümler">Dijital Çözümler</option>
                </select>
              </div>

              <div>
                <label className="block font-display text-sm font-bold text-[#0d0d12] mb-1.5">
                  Mesajınız *
                </label>
                <textarea
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  required
                  rows={4}
                  className={`${inputClasses} resize-none`}
                  placeholder="Aklındaki fikri kısaca anlat..."
                />
              </div>

              {statusMessage && (
                <div
                  className={`rounded-2xl border-2 border-[#0d0d12] px-4 py-3 text-sm font-bold ${
                    statusMessage.type === 'success'
                      ? 'bg-[#10b981] text-[#0d0d12]'
                      : 'bg-[#ff6b35] text-white'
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
