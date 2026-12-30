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

const categoryGradients: Record<string, string> = {
  Organizasyon: 'from-amber-500/30 via-yellow-500/15 to-orange-500/20',
  Medya: 'from-yellow-400/25 via-amber-400/10 to-rose-500/20',
  Reklam: 'from-orange-500/25 via-amber-500/15 to-yellow-400/20',
  'İş Birlikleri': 'from-emerald-500/20 via-amber-500/10 to-yellow-400/20',
  'Dijital Projeler': 'from-sky-500/20 via-indigo-500/10 to-amber-500/20',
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
    <section id="projects" className="py-24 md:py-32 bg-background">
      <div className="container mx-auto px-4 md:px-8">
        <div className="text-center mb-12">
          <span className="inline-block text-accent text-xs font-bold uppercase tracking-[0.2em] mb-3">
            Portfolyo
          </span>
          <h2 className="text-4xl md:text-5xl font-black tracking-tight text-white mb-6">
            Projelerimiz
          </h2>

          {/* Modern Pill Filter */}
          <div className="flex flex-wrap justify-center gap-2.5 mt-6">
            {categories.map((category) => (
              <button
                key={category}
                type="button"
                onClick={() => setActiveCategory(category)}
                className={`px-5 py-2 rounded-full text-sm font-semibold transition-all duration-300 cursor-pointer border ${
                  activeCategory === category
                    ? 'bg-accent text-black border-accent shadow-[0_8px_24px_-8px_rgba(245,196,0,0.6)]'
                    : 'bg-white/[0.03] text-secondary-text border-white/10 hover:border-accent/40 hover:text-white'
                }`}
              >
                {category}
              </button>
            ))}
          </div>
        </div>

        {loading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[0, 1, 2].map((i) => (
              <div
                key={i}
                className="h-80 rounded-3xl bg-white/[0.03] border border-white/10 animate-pulse"
              />
            ))}
          </div>
        ) : filteredProjects.length === 0 ? (
          <div className="text-center py-16 rounded-3xl bg-white/[0.02] border border-white/10">
            <p className="text-white font-semibold text-lg mb-1">Bu kategoride henüz proje yok</p>
            <p className="text-secondary-text text-sm">
              Admin panelinden yeni projeler ekleyebilir veya farklı bir kategori seçebilirsin.
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredProjects.map((project) => {
              const grad =
                categoryGradients[project.category] ||
                'from-accent/25 via-amber-500/10 to-white/5';

              return (
                <div
                  key={project.id}
                  className="group flex flex-col rounded-3xl bg-white/[0.03] border border-white/10 overflow-hidden transition-all duration-300 hover:border-accent/40 hover:-translate-y-1.5 hover:shadow-[0_20px_50px_-20px_rgba(245,196,0,0.2)]"
                >
                  {/* Project Visual */}
                  <div
                    className={`relative aspect-[16/10] bg-gradient-to-br ${grad} flex items-center justify-center overflow-hidden`}
                  >
                    <div className="absolute inset-0 bg-dot-grid opacity-30" />
                    <div className="relative z-10 w-16 h-16 rounded-2xl bg-black/40 border border-white/15 backdrop-blur-md flex items-center justify-center text-3xl font-black text-accent transition-transform duration-300 group-hover:scale-110 group-hover:rotate-3">
                      {project.title.charAt(0)}
                    </div>
                    <span className="absolute top-4 left-4 px-3 py-1 rounded-full bg-black/60 backdrop-blur-md border border-white/10 text-xs font-semibold text-white">
                      {project.category}
                    </span>
                  </div>

                  {/* Project Info */}
                  <div className="p-6 flex-1 flex flex-col">
                    <h3 className="text-xl font-bold text-white mb-2 group-hover:text-accent transition-colors">
                      {project.title}
                    </h3>
                    <p className="text-secondary-text text-sm leading-relaxed mb-5 flex-1">
                      {project.description}
                    </p>
                    <button
                      type="button"
                      onClick={() => document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' })}
                      className="inline-flex items-center gap-2 text-accent text-sm font-semibold hover:text-white transition-colors cursor-pointer w-fit"
                    >
                      Benzer Proje Konuşalım
                      <span className="transition-transform group-hover:translate-x-1" aria-hidden="true">
                        →
                      </span>
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
};
