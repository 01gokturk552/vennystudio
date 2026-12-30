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
        if (active) setPartners(data);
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

  if (loading) {
    return (
      <section className="py-20 md:py-32 bg-secondary-background">
        <div className="container mx-auto px-4 md:px-8 text-center">
          <p className="text-secondary-text">Yükleniyor...</p>
        </div>
      </section>
    );
  }

  return (
    <section className="py-20 md:py-32 bg-secondary-background">
      <div className="container mx-auto px-4 md:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
            Birlikte Daha Güçlüyüz
          </h2>
          <div className="w-24 h-1 bg-accent mx-auto" />
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-8">
          {partners.map((partner) => (
            <div
              key={partner.id}
              className="aspect-square bg-background border border-accent/20 flex items-center justify-center hover:border-accent hover:bg-accent/5 transition-all duration-300 group"
            >
              <div className="text-center">
                <div className="text-3xl font-bold text-secondary-text group-hover:text-accent transition-colors duration-300">
                  {partner.name.charAt(0)}
                </div>
                <p className="text-secondary-text text-xs mt-2">{partner.name}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
