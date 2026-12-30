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
    const increment = value / 40;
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
    <span className="font-display text-5xl md:text-6xl font-bold leading-none">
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
        if (entry.isIntersecting) setIsVisible(true);
      },
      { threshold: 0.35 }
    );
    if (sectionRef.current) observer.observe(sectionRef.current);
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

  const cardColors = [
    'bg-[#f5c400] text-[#0d0d12]',
    'bg-white text-[#0d0d12]',
    'bg-[#ff6b35] text-white',
  ];

  return (
    <section ref={sectionRef} className="py-16 md:py-24 bg-[#0d0d12] border-y-[2.5px] border-[#0d0d12]">
      <div className="container mx-auto max-w-6xl px-5 md:px-10">
        <div className="text-center mb-10">
          <span className="inline-flex items-center gap-2 font-display text-xs font-bold uppercase tracking-wider px-4 py-1.5 rounded-full bg-[#f5c400] text-[#0d0d12] border-2 border-[#0d0d12] mb-4">
            Rakamlarla Biz
          </span>
          <h2 className="font-display text-3xl md:text-5xl font-bold text-white">
            Büyüyen Enerji, Somut Sonuç
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {stats.map((stat, index) => (
            <div
              key={index}
              className={`rounded-[24px] border-[2.5px] border-[#0d0d12] shadow-[6px_6px_0_#f5c400] p-8 text-center transition-transform duration-200 hover:-translate-y-1 ${
                cardColors[index % cardColors.length]
              }`}
            >
              <AnimatedCounter
                value={stat.value}
                prefix={stat.prefix}
                suffix={stat.suffix}
                isVisible={isVisible}
              />
              <p className="font-display font-bold text-lg mt-3 opacity-90">{stat.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
