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
    <section className="py-20 bg-[#050505] border-b border-[#faf7ee]/10">
      <div className="max-w-7xl mx-auto px-6 md:px-10">
        <p className="text-center text-[11px] uppercase tracking-[0.3em] text-[#ffd01a] font-semibold mb-10">
          Birlikte Çalıştığımız Markalar
        </p>

        {loading ? (
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
            {[0, 1, 2, 3, 4, 5].map((i) => (
              <div key={i} className="h-24 rounded-2xl bg-[#0c0c0e] border border-[#faf7ee]/10 animate-pulse" />
            ))}
          </div>
        ) : (
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
            {partners.map((partner) => {
              const card = (
                <div className="h-24 rounded-2xl bg-[#0c0c0e] border border-[#faf7ee]/10 px-4 flex flex-col items-center justify-center text-center transition-all duration-300 hover:border-[#ffd01a]/50 hover:bg-[#131316]">
                  <span className="font-display text-lg font-bold text-[#ffd01a] mb-0.5">
                    {partner.name.charAt(0)}
                  </span>
                  <span className="text-xs text-[#faf7ee]/80 truncate w-full font-medium">
                    {partner.name}
                  </span>
                </div>
              );

              return partner.website_url ? (
                <a key={partner.id} href={partner.website_url} target="_blank" rel="noopener noreferrer">
                  {card}
                </a>
              ) : (
                <div key={partner.id}>{card}</div>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
};
