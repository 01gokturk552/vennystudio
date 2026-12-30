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
        if (active && Array.isArray(data)) {
          setPartners(data);
        }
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

  if (!loading && partners.length === 0) {
    return null;
  }

  return (
    <section className="py-20 md:py-28 bg-secondary-background/50">
      <div className="container mx-auto px-4 md:px-8">
        <div className="text-center mb-12">
          <span className="inline-block text-accent text-xs font-bold uppercase tracking-[0.2em] mb-3">
            İş Birliklerimiz
          </span>
          <h2 className="text-3xl md:text-5xl font-black tracking-tight text-white">
            Birlikte Daha Güçlüyüz
          </h2>
        </div>

        {loading ? (
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-5">
            {[0, 1, 2, 3, 4, 5].map((i) => (
              <div key={i} className="h-32 rounded-3xl bg-white/[0.03] border border-white/10 animate-pulse" />
            ))}
          </div>
        ) : (
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-5">
            {partners.map((partner) => {
              const cardContent = (
                <div className="h-full rounded-3xl bg-white/[0.03] border border-white/10 p-6 flex flex-col items-center justify-center text-center transition-all duration-300 group hover:border-accent/50 hover:bg-accent/5 hover:-translate-y-1">
                  <div className="w-12 h-12 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center text-xl font-black text-accent mb-3 transition-all duration-300 group-hover:bg-accent group-hover:text-black group-hover:scale-110">
                    {partner.name.charAt(0)}
                  </div>
                  <p className="text-white/90 font-semibold text-xs md:text-sm truncate w-full">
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
                  {cardContent}
                </a>
              ) : (
                <div key={partner.id}>{cardContent}</div>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
};
