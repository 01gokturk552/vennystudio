'use client';

import React, { useState, useEffect, useRef } from 'react';

interface Stat {
  label: string;
  value: number;
  prefix: string;
  suffix: string;
}

const AnimatedCounter: React.FC<{ value: number; prefix: string; suffix: string; isVisible: boolean }> = ({
  value,
  prefix,
  suffix,
  isVisible,
}) => {
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!isVisible) return;

    let current = 0;
    const increment = value / 45;
    const timer = setInterval(() => {
      current += increment;
      if (current >= value) {
        setCount(value);
        clearInterval(timer);
      } else {
        setCount(Math.floor(current));
      }
    }, 28);

    return () => clearInterval(timer);
  }, [isVisible, value]);

  return (
    <span className="text-5xl md:text-6xl font-black tracking-tight text-gradient-gold">
      {prefix}
      {count}
      {suffix}
    </span>
  );
};

export const Statistics: React.FC = () => {
  const [isVisible, setIsVisible] = useState(false);
  const [stats, setStats] = useState<Stat[]>([
    { label: 'Etkinlik', value: 100, prefix: '', suffix: '+' },
    { label: 'Marka', value: 50, prefix: '', suffix: '+' },
    { label: 'Yıllık Deneyim', value: 5, prefix: '', suffix: '+' },
  ]);
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.35 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    let active = true;
    const loadStats = async () => {
      try {
        const response = await fetch('/api/statistics');
        const data = await response.json();
        if (active && Array.isArray(data) && data.length > 0) {
          setStats(data);
        }
      } catch (error) {
        console.error('Error fetching statistics:', error);
      }
    };
    loadStats();
    return () => {
      active = false;
    };
  }, []);

  return (
    <section ref={sectionRef} className="py-20 md:py-28 bg-background">
      <div className="container mx-auto px-4 md:px-8">
        <div className="relative rounded-[2.5rem] bg-gradient-to-br from-[#14141c] via-[#0e0e14] to-[#0a0a0e] border border-white/10 p-10 md:p-16 overflow-hidden">
          <div className="absolute -top-24 left-1/2 -translate-x-1/2 w-96 h-96 rounded-full bg-accent/15 blur-[120px] pointer-events-none" />

          <div className="relative z-10 text-center mb-12">
            <span className="inline-block text-accent text-xs font-bold uppercase tracking-[0.2em] mb-3">
              Etkimiz
            </span>
            <h2 className="text-3xl md:text-5xl font-black tracking-tight text-white">
              Rakamlarla Venny Studio
            </h2>
          </div>

          <div className="relative z-10 grid grid-cols-1 md:grid-cols-3 gap-6">
            {stats.map((stat, index) => (
              <div
                key={index}
                className="rounded-3xl bg-white/[0.03] border border-white/10 p-8 text-center transition-all duration-300 hover:border-accent/40 hover:-translate-y-1"
              >
                <AnimatedCounter
                  value={stat.value}
                  prefix={stat.prefix}
                  suffix={stat.suffix}
                  isVisible={isVisible}
                />
                <p className="text-white/90 font-semibold text-lg mt-3">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
