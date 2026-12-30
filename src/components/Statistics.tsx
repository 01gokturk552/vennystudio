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
    const increment = value / 42;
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
    <span className="font-display text-5xl md:text-7xl font-bold text-solar-gold leading-none">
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
      { threshold: 0.3 }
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

  return (
    <section ref={sectionRef} className="py-20 md:py-24 bg-[#0c0c0e] border-y border-[#faf7ee]/10">
      <div className="max-w-7xl mx-auto px-6 md:px-10">
        <div className="grid grid-cols-1 md:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-[#faf7ee]/12">
          {stats.map((stat, index) => (
            <div key={index} className="py-8 md:py-4 md:px-10 text-center">
              <AnimatedCounter
                value={stat.value}
                prefix={stat.prefix}
                suffix={stat.suffix}
                isVisible={isVisible}
              />
              <p className="text-xs uppercase tracking-[0.26em] text-[#9e9a8e] mt-4 font-semibold">
                {stat.label}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
