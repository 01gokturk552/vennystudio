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

export const Projects: React.FC = () => {
  const [activeCategory, setActiveCategory] = useState('All');
  const [projects, setProjects] = useState<Project[]>([]);
  const [loading, setLoading] = useState(true);

  const categories = ['All', 'Organizasyon', 'Medya', 'Reklam', 'İş Birlikleri', 'Dijital Projeler'];

  useEffect(() => {
    let active = true;
    const loadProjects = async () => {
      try {
        const response = await fetch('/api/projects');
        const data = await response.json();
        if (active) setProjects(data);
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
    activeCategory === 'All'
      ? projects
      : projects.filter((project) => project.category === activeCategory);

  if (loading) {
    return (
      <section id="projects" className="py-20 md:py-32 bg-secondary-background">
        <div className="container mx-auto px-4 md:px-8 text-center">
          <p className="text-secondary-text">Yükleniyor...</p>
        </div>
      </section>
    );
  }

  return (
    <section id="projects" className="py-20 md:py-32 bg-secondary-background">
      <div className="container mx-auto px-4 md:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
            Projelerimiz
          </h2>
          <div className="w-24 h-1 bg-accent mx-auto mb-8" />
          
          {/* Category Filter */}
          <div className="flex flex-wrap justify-center gap-4">
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => setActiveCategory(category)}
                className={`px-6 py-2 text-sm uppercase tracking-wider transition-all duration-300 border ${
                  activeCategory === category
                    ? 'bg-accent text-black border-accent'
                    : 'bg-transparent text-secondary-text border-secondary-text hover:border-accent hover:text-accent'
                }`}
              >
                {category}
              </button>
            ))}
          </div>
        </div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredProjects.map((project) => (
            <div
              key={project.id}
              className="group bg-background border border-accent/20 overflow-hidden hover:border-accent transition-all duration-300 hover:transform hover:-translate-y-2"
            >
              {/* Project Image Placeholder */}
              <div className="aspect-[16/10] bg-secondary-background flex items-center justify-center group-hover:bg-accent/10 transition-colors duration-300">
                <div className="text-center">
                  <div className="text-4xl font-bold text-accent/50 mb-2">
                    {project.title.charAt(0)}
                  </div>
                  <p className="text-secondary-text text-sm">Project Image</p>
                </div>
              </div>

              {/* Project Info */}
              <div className="p-6">
                <span className="text-accent text-sm uppercase tracking-wider mb-2 block">
                  {project.category}
                </span>
                <h3 className="text-xl font-semibold text-white mb-3">
                  {project.title}
                </h3>
                <p className="text-secondary-text text-sm mb-4">
                  {project.description}
                </p>
                <button className="text-accent text-sm uppercase tracking-wider hover:text-white transition-colors duration-300">
                  Detayları Gör →
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
