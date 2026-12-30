'use client';

import React, { useState, useEffect } from 'react';

interface Partner {
  id: number;
  name: string;
  logo_url: string;
  website_url: string;
}

export const Partners: React.FC = () => {
  const [partners, setPartners] = useState<Partner[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let active = true;
    const loadPartners = async () => {
      try {
        const response = await fetch('/api/partners');
        const data = await response.json();
        if (active && Array.isArray(data)) setPartners(data);
      } catch (error) {
        console.error('Error fetching partners:', error);
      } finally {
        if (active) setLoading(false);
      }
    };
    loadPartners();
    return () => {
      active = false;
    };
  }, []);

  if (!loading && partners.length === 0) return null;

  return (
    <section className="py-16 md:py-24 bg-[#fffdf5] border-b-[2.5px] border-[#0d0d12]">
      <div className="container mx-auto max-w-6xl px-5 md:px-10">
        <div className="text-center mb-10">
          <span className="sticker-badge mb-3">İş Birlikleri</span>
          <h2 className="font-display text-3xl md:text-4xl font-bold text-[#0d0d12]">
            Birlikte Daha Güçlüyüz
          </h2>
        </div>

        {loading ? (
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
            {[0, 1, 2, 3, 4, 5].map((i) => (
              <div key={i} className="h-28 rounded-2xl bg-[#fef6d8] border-2 border-[#0d0d12] animate-pulse" />
            ))}
          </div>
        ) : (
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
            {partners.map((partner) => {
              const inner = (
                <div className="pop-card-sm rounded-2xl bg-white p-5 h-full flex flex-col items-center justify-center text-center">
                  <div className="w-11 h-11 rounded-xl bg-[#f5c400] border-2 border-[#0d0d12] flex items-center justify-center font-display text-xl font-bold text-[#0d0d12] mb-2">
                    {partner.name.charAt(0)}
                  </div>
                  <p className="font-display font-bold text-xs md:text-sm text-[#0d0d12] truncate w-full">
                    {partner.name}
                  </p>
                </div>
              );

              return partner.website_url ? (
                <a
                  key={partner.id}
                  href={partner.website_url}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {inner}
                </a>
              ) : (
                <div key={partner.id}>{inner}</div>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
};
