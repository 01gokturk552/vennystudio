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
          text: 'Mesajın bize ulaştı! En kısa sürede sana dönüş yapacağız.',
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
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const inputClasses =
    'w-full rounded-2xl bg-black/40 border border-white/10 text-white placeholder:text-zinc-500 px-4 py-3.5 text-sm md:text-base focus:border-accent focus:ring-2 focus:ring-accent/20 focus:outline-none transition-all duration-200';

  return (
    <section id="contact" className="relative py-24 md:py-32 bg-background overflow-hidden">
      <div className="absolute right-[-120px] bottom-0 w-96 h-96 rounded-full bg-accent/10 blur-[130px] pointer-events-none" />

      <div className="container mx-auto px-4 md:px-8">
        <div className="text-center mb-14">
          <span className="inline-block text-accent text-xs font-bold uppercase tracking-[0.2em] mb-3">
            İletişim
          </span>
          <h2 className="text-4xl md:text-5xl font-black tracking-tight text-white mb-4">
            Birlikte <span className="text-gradient-gold">Üretelim</span>
          </h2>
          <p className="text-secondary-text text-base md:text-lg max-w-xl mx-auto">
            Aklında harika bir fikir mi var? Mesaj bırak, kahve eşliğinde konuşup hayata geçirelim.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-5 gap-8">
          {/* Contact Info Cards */}
          <div className="lg:col-span-2 space-y-4">
            <div className="rounded-3xl bg-white/[0.03] border border-white/10 p-6 flex items-center gap-4 hover:border-accent/40 transition-colors">
              <div className="w-12 h-12 rounded-2xl bg-accent/10 border border-accent/25 flex items-center justify-center flex-shrink-0 text-accent">
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                </svg>
              </div>
              <div>
                <p className="text-xs text-secondary-text mb-0.5">E-posta</p>
                <p className="text-white font-semibold">info@vennystudio.com</p>
              </div>
            </div>

            <div className="rounded-3xl bg-white/[0.03] border border-white/10 p-6 flex items-center gap-4 hover:border-accent/40 transition-colors">
              <div className="w-12 h-12 rounded-2xl bg-accent/10 border border-accent/25 flex items-center justify-center flex-shrink-0 text-accent">
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                </svg>
              </div>
              <div>
                <p className="text-xs text-secondary-text mb-0.5">WhatsApp</p>
                <p className="text-white font-semibold">+90 555 000 0000</p>
              </div>
            </div>

            <a
              href="https://instagram.com/vennystudio"
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-3xl bg-white/[0.03] border border-white/10 p-6 flex items-center gap-4 hover:border-accent/40 transition-colors"
            >
              <div className="w-12 h-12 rounded-2xl bg-accent/10 border border-accent/25 flex items-center justify-center flex-shrink-0 text-accent">
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
                </svg>
              </div>
              <div>
                <p className="text-xs text-secondary-text mb-0.5">Instagram</p>
                <p className="text-white font-semibold">@vennystudio</p>
              </div>
            </a>

            <div className="rounded-3xl bg-gradient-to-br from-[#F5C400]/15 to-[#FF9F1C]/10 border border-accent/25 p-6">
              <p className="text-accent text-xs font-bold uppercase tracking-wider mb-1">
                Hızlı Dönüş
              </p>
              <p className="text-white font-semibold text-base">
                Tüm mesajlara genellikle 24 saat içinde dönüş yapıyoruz.
              </p>
            </div>
          </div>

          {/* Contact Form Card */}
          <div className="lg:col-span-3 rounded-[2rem] bg-white/[0.03] border border-white/10 p-6 md:p-10 backdrop-blur-sm">
            <form onSubmit={handleSubmit} className="space-y-5">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                <div>
                  <label className="block text-white/90 text-sm font-medium mb-2">Ad Soyad *</label>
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
                  <label className="block text-white/90 text-sm font-medium mb-2">E-posta *</label>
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

              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                <div>
                  <label className="block text-white/90 text-sm font-medium mb-2">Telefon</label>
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
                  <label className="block text-white/90 text-sm font-medium mb-2">Şirket / Kurum</label>
                  <input
                    type="text"
                    name="company"
                    value={formData.company}
                    onChange={handleChange}
                    className={inputClasses}
                    placeholder="Şirket Adı"
                  />
                </div>
              </div>

              <div>
                <label className="block text-white/90 text-sm font-medium mb-2">İlgilendiğiniz Hizmet</label>
                <select
                  name="service"
                  value={formData.service}
                  onChange={handleChange}
                  className={inputClasses}
                >
                  <option value="" className="bg-[#101016]">Seçiniz</option>
                  <option value="Medya Çözümleri" className="bg-[#101016]">Medya Çözümleri</option>
                  <option value="Organizasyon Hizmetleri" className="bg-[#101016]">Organizasyon Hizmetleri</option>
                  <option value="Reklam ve İş Birliği" className="bg-[#101016]">Reklam ve İş Birliği</option>
                  <option value="Marka Danışmanlığı" className="bg-[#101016]">Marka Danışmanlığı</option>
                  <option value="Dijital Çözümler" className="bg-[#101016]">Dijital Çözümler</option>
                </select>
              </div>

              <div>
                <label className="block text-white/90 text-sm font-medium mb-2">Mesajınız *</label>
                <textarea
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  required
                  rows={4}
                  className={`${inputClasses} resize-none`}
                  placeholder="Projen veya fikrin hakkında birkaç cümle yaz..."
                />
              </div>

              {statusMessage && (
                <div
                  className={`rounded-2xl px-4 py-3 text-sm font-medium border ${
                    statusMessage.type === 'success'
                      ? 'bg-emerald-500/10 border-emerald-500/30 text-emerald-300'
                      : 'bg-red-500/10 border-red-500/30 text-red-300'
                  }`}
                >
                  {statusMessage.text}
                </div>
              )}

              <Button variant="primary" size="lg" type="submit" disabled={submitting} className="w-full">
                {submitting ? 'Gönderiliyor...' : 'Mesaj Gönder'}
                {!submitting && <span aria-hidden="true">→</span>}
              </Button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};
