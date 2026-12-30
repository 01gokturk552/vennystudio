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

const categories = ['Tümü', 'Organizasyon', 'Medya', 'Reklam', 'İş Birlikleri', 'Dijital Projeler'];

export const Projects: React.FC = () => {
  const [activeCategory, setActiveCategory] = useState('Tümü');
  const [projects, setProjects] = useState<Project[]>([]);
  const [loading, setLoading] = useState(true);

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
    <section id="projects" className="py-24 md:py-32 bg-[#050505]">
      <div className="max-w-7xl mx-auto px-6 md:px-10">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div>
            <p className="text-[11px] uppercase tracking-[0.3em] text-[#ffd01a] font-semibold mb-4">
              Portfolyo
            </p>
            <h2 className="font-display text-3xl sm:text-5xl font-bold text-[#faf7ee]">
              Seçkin Projeler
            </h2>
          </div>

          <div className="flex flex-wrap gap-x-6 gap-y-2 border-b border-[#faf7ee]/12 pb-1">
            {categories.map((category) => {
              const isActive = activeCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  onClick={() => setActiveCategory(category)}
                  className={`relative pb-2.5 text-xs uppercase tracking-[0.16em] font-semibold transition-colors cursor-pointer ${
                    isActive ? 'text-[#ffd01a]' : 'text-[#9e9a8e] hover:text-[#faf7ee]'
                  }`}
                >
                  {category}
                  {isActive && (
                    <span className="absolute bottom-[-1px] left-0 right-0 h-[2px] bg-[#ffd01a]" />
                  )}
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
                className="h-96 rounded-3xl bg-[#0c0c0e] border border-[#faf7ee]/10 animate-pulse"
              />
            ))}
          </div>
        ) : filteredProjects.length === 0 ? (
          <div className="rounded-3xl bg-[#0c0c0e] border border-[#faf7ee]/10 p-14 text-center">
            <p className="font-display text-2xl font-bold text-[#faf7ee] mb-2">
              Bu kategoride henüz proje yok
            </p>
            <p className="text-sm text-[#9e9a8e]">
              Admin panelinden yeni projeler ekleyebilir veya farklı bir kategori seçebilirsin.
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
            {filteredProjects.map((project, idx) => (
              <article
                key={project.id}
                className="group flex flex-col rounded-3xl bg-[#0c0c0e] border border-[#faf7ee]/10 overflow-hidden transition-all duration-300 hover:border-[#ffd01a]/45"
              >
                <div className="relative aspect-[16/10] bg-gradient-to-br from-[#191408] via-[#0d0c09] to-[#050505] border-b border-[#faf7ee]/10 flex items-center justify-center overflow-hidden">
                  <div className="absolute inset-0 gold-halo opacity-40 group-hover:opacity-80 transition-opacity duration-500" />
                  <span className="font-display text-6xl font-bold text-[#ffd01a]/90 transition-transform duration-500 group-hover:scale-110">
                    {project.title.charAt(0)}
                  </span>
                  <span className="absolute top-4 left-4 text-[10px] uppercase tracking-[0.2em] px-3 py-1 rounded-full bg-[#050505]/75 border border-[#ffd01a]/25 text-[#ffd01a]">
                    {project.category}
                  </span>
                  <span className="absolute bottom-4 right-4 font-display text-xs text-[#faf7ee]/40">
                    0{idx + 1}
                  </span>
                </div>

                <div className="p-7 flex-1 flex flex-col">
                  <h3 className="font-display text-xl font-bold text-[#faf7ee] mb-2 group-hover:text-[#ffd01a] transition-colors">
                    {project.title}
                  </h3>
                  <p className="text-sm text-[#9e9a8e] leading-relaxed mb-6 flex-1">
                    {project.description}
                  </p>
                  <button
                    type="button"
                    onClick={() => document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' })}
                    className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.18em] text-[#ffd01a] font-semibold hover:text-[#faf7ee] transition-colors cursor-pointer w-fit"
                  >
                    Benzer Proje Planlayalım
                    <span className="transition-transform group-hover:translate-x-1" aria-hidden="true">
                      →
                    </span>
                  </button>
                </div>
              </article>
            ))}
          </div>
        )}
      </div>
    </section>
  );
};
