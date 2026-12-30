'use client';

import React, { useState, useEffect } from 'react';

interface Project {
  id: number;
  title: string;
  category: string;
  description: string;
  image_url: string;
  published: boolean;
}

const categoryTones: Record<string, { bg: string; text: string }> = {
  Organizasyon: { bg: 'bg-[#f5c400]', text: 'text-[#0d0d12]' },
  Medya: { bg: 'bg-[#0d0d12]', text: 'text-[#f5c400]' },
  Reklam: { bg: 'bg-[#ff6b35]', text: 'text-white' },
  'İş Birlikleri': { bg: 'bg-[#10b981]', text: 'text-[#0d0d12]' },
  'Dijital Projeler': { bg: 'bg-[#38bdf8]', text: 'text-[#0d0d12]' },
};

export const Projects: React.FC = () => {
  const [activeCategory, setActiveCategory] = useState('Tümü');
  const [projects, setProjects] = useState<Project[]>([]);
  const [loading, setLoading] = useState(true);

  const categories = ['Tümü', 'Organizasyon', 'Medya', 'Reklam', 'İş Birlikleri', 'Dijital Projeler'];

  useEffect(() => {
    let active = true;
    const loadProjects = async () => {
      try {
        const response = await fetch('/api/projects');
        const data = await response.json();
        if (active && Array.isArray(data)) {
          setProjects(data);
        }
      } catch (error) {
        console.error('Error fetching projects:', error);
      } finally {
        if (active) setLoading(false);
      }
    };
    loadProjects();
    return () => {
      active = false;
    };
  }, []);

  const filteredProjects =
    activeCategory === 'Tümü'
      ? projects
      : projects.filter((project) => project.category === activeCategory);

  return (
    <section id="projects" className="py-20 md:py-28 bg-pop-canvas">
      <div className="container mx-auto max-w-6xl px-5 md:px-10">
        <div className="text-center mb-12">
          <span className="sticker-badge mb-4">Seçkin İşler</span>
          <h2 className="font-display text-4xl md:text-5xl font-bold text-[#0d0d12] mb-6">
            Projelerimiz
          </h2>

          {/* Playful Sticker Filter Pills */}
          <div className="flex flex-wrap justify-center gap-2.5">
            {categories.map((category) => {
              const isActive = activeCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  onClick={() => setActiveCategory(category)}
                  className={`font-display text-sm font-bold px-5 py-2 rounded-full border-2 border-[#0d0d12] cursor-pointer transition-all duration-150 ${
                    isActive
                      ? 'bg-[#0d0d12] text-[#f5c400] shadow-[3px_3px_0_#f5c400] -translate-y-0.5'
                      : 'bg-white text-[#0d0d12] shadow-[3px_3px_0_#0d0d12] hover:bg-[#fef6d8]'
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>
        </div>

        {loading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[0, 1, 2].map((i) => (
              <div
                key={i}
                className="h-80 rounded-[24px] bg-white border-[2.5px] border-[#0d0d12] animate-pulse"
              />
            ))}
          </div>
        ) : filteredProjects.length === 0 ? (
          <div className="pop-card rounded-[24px] bg-white p-12 text-center max-w-xl mx-auto">
            <p className="font-display text-2xl font-bold text-[#0d0d12] mb-2">
              Bu kategoride henüz proje yok
            </p>
            <p className="text-sm font-semibold text-[#525263]">
              Admin panelinden yeni projeler ekleyebilir veya farklı bir kategori seçebilirsin.
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredProjects.map((project) => {
              const tone = categoryTones[project.category] || {
                bg: 'bg-[#f5c400]',
                text: 'text-[#0d0d12]',
              };
              return (
                <article
                  key={project.id}
                  className="pop-card rounded-[24px] bg-white overflow-hidden flex flex-col"
                >
                  <div
                    className={`relative aspect-[16/10] ${tone.bg} border-b-[2.5px] border-[#0d0d12] flex items-center justify-center p-6`}
                  >
                    <span className="font-display text-6xl font-bold opacity-90 select-none">
                      <span className={tone.text}>{project.title.charAt(0)}</span>
                    </span>
                    <span className="absolute top-3.5 left-3.5 font-display text-xs font-bold px-3 py-1 rounded-full bg-white text-[#0d0d12] border-2 border-[#0d0d12]">
                      {project.category}
                    </span>
                  </div>

                  <div className="p-6 flex-1 flex flex-col">
                    <h3 className="font-display text-xl font-bold text-[#0d0d12] mb-2">
                      {project.title}
                    </h3>
                    <p className="text-sm font-semibold text-[#525263] leading-relaxed mb-5 flex-1">
                      {project.description}
                    </p>
                    <button
                      type="button"
                      onClick={() =>
                        document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' })
                      }
                      className="font-display inline-flex items-center gap-1.5 text-sm font-bold text-[#0d0d12] underline decoration-[#f5c400] decoration-[3px] underline-offset-4 hover:text-[#ff6b35] transition-colors cursor-pointer w-fit"
                    >
                      Benzer Proje Konuşalım →
                    </button>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
};
