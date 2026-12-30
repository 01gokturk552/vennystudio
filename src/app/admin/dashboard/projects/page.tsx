'use client';

import React, { useState, useEffect } from 'react';

interface Project {
  id: number;
  title: string;
  category: string;
  description: string;
  published: boolean;
}

export default function ProjectsManagement() {
  const [projects, setProjects] = useState<Project[]>([]);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [editingProject, setEditingProject] = useState<Project | null>(null);

  const fetchProjects = async () => {
    try {
      const response = await fetch('/api/admin/projects');
      const data = await response.json();
      setProjects(data);
    } catch (error) {
      console.error('Error fetching projects:', error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    let active = true;
    const loadProjects = async () => {
      try {
        const response = await fetch('/api/admin/projects');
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

  const handleDelete = async (id: number) => {
    if (!confirm('Bu projeyi silmek istediğinizden emin misiniz?')) return;

    try {
      await fetch(`/api/admin/projects/${id}`, { method: 'DELETE' });
      fetchProjects();
    } catch (error) {
      console.error('Error deleting project:', error);
    }
  };

  const handleTogglePublish = async (id: number, published: boolean) => {
    try {
      await fetch(`/api/admin/projects/${id}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ published: !published }),
      });
      fetchProjects();
    } catch (error) {
      console.error('Error toggling project:', error);
    }
  };

  if (loading) {
    return <div className="text-white">Yükleniyor...</div>;
  }

  return (
    <div>
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-3xl font-bold text-white">Projeler</h1>
        <button
          onClick={() => {
            setEditingProject(null);
            setShowModal(true);
          }}
          className="bg-accent text-black px-6 py-2 font-medium hover:bg-yellow-400 transition-colors duration-300"
        >
          Yeni Proje Ekle
        </button>
      </div>

      <div className="bg-secondary-background border border-accent/20">
        <table className="w-full">
          <thead>
            <tr className="border-b border-accent/20">
              <th className="text-left p-4 text-secondary-text">Başlık</th>
              <th className="text-left p-4 text-secondary-text">Kategori</th>
              <th className="text-left p-4 text-secondary-text">Durum</th>
              <th className="text-right p-4 text-secondary-text">İşlemler</th>
            </tr>
          </thead>
          <tbody>
            {projects.map((project) => (
              <tr key={project.id} className="border-b border-accent/10">
                <td className="p-4 text-white">{project.title}</td>
                <td className="p-4 text-secondary-text">{project.category}</td>
                <td className="p-4">
                  <button
                    onClick={() => handleTogglePublish(project.id, project.published)}
                    className={`px-3 py-1 text-sm rounded ${
                      project.published
                        ? 'bg-green-500/20 text-green-400'
                        : 'bg-red-500/20 text-red-400'
                    }`}
                  >
                    {project.published ? 'Yayında' : 'Taslak'}
                  </button>
                </td>
                <td className="p-4 text-right space-x-2">
                  <button
                    onClick={() => {
                      setEditingProject(project);
                      setShowModal(true);
                    }}
                    className="text-accent hover:text-white transition-colors duration-300"
                  >
                    Düzenle
                  </button>
                  <button
                    onClick={() => handleDelete(project.id)}
                    className="text-red-400 hover:text-red-300 transition-colors duration-300"
                  >
                    Sil
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {showModal && (
        <ProjectModal
          project={editingProject}
          onClose={() => setShowModal(false)}
          onSave={fetchProjects}
        />
      )}
    </div>
  );
}

function ProjectModal({
  project,
  onClose,
  onSave,
}: {
  project: Project | null;
  onClose: () => void;
  onSave: () => void;
}) {
  const [formData, setFormData] = useState({
    title: project?.title || '',
    category: project?.category || '',
    description: project?.description || '',
    published: project?.published ?? true,
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    try {
      const url = project
        ? `/api/admin/projects/${project.id}`
        : '/api/admin/projects';
      const method = project ? 'PUT' : 'POST';

      await fetch(url, {
        method,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });

      onSave();
      onClose();
    } catch (error) {
      console.error('Error saving project:', error);
    }
  };

  return (
    <div className="fixed inset-0 bg-black/80 flex items-center justify-center z-50">
      <div className="bg-secondary-background p-8 max-w-lg w-full border border-accent/20">
        <h2 className="text-2xl font-bold text-white mb-6">
          {project ? 'Proje Düzenle' : 'Yeni Proje'}
        </h2>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-white text-sm mb-2">Başlık</label>
            <input
              type="text"
              value={formData.title}
              onChange={(e) => setFormData({ ...formData, title: e.target.value })}
              required
              className="w-full bg-background border border-accent/20 text-white px-4 py-2 focus:border-accent focus:outline-none"
            />
          </div>
          <div>
            <label className="block text-white text-sm mb-2">Kategori</label>
            <select
              value={formData.category}
              onChange={(e) => setFormData({ ...formData, category: e.target.value })}
              required
              className="w-full bg-background border border-accent/20 text-white px-4 py-2 focus:border-accent focus:outline-none"
            >
              <option value="">Seçiniz</option>
              <option value="Organizasyon">Organizasyon</option>
              <option value="Medya">Medya</option>
              <option value="Reklam">Reklam</option>
              <option value="İş Birlikleri">İş Birlikleri</option>
              <option value="Dijital Projeler">Dijital Projeler</option>
            </select>
          </div>
          <div>
            <label className="block text-white text-sm mb-2">Açıklama</label>
            <textarea
              value={formData.description}
              onChange={(e) => setFormData({ ...formData, description: e.target.value })}
              rows={4}
              className="w-full bg-background border border-accent/20 text-white px-4 py-2 focus:border-accent focus:outline-none resize-none"
            />
          </div>
          <div className="flex items-center space-x-2">
            <input
              type="checkbox"
              id="published"
              checked={formData.published}
              onChange={(e) => setFormData({ ...formData, published: e.target.checked })}
              className="w-4 h-4 accent-accent"
            />
            <label htmlFor="published" className="text-white text-sm">
              Yayınla
            </label>
          </div>
          <div className="flex space-x-4 pt-4">
            <button
              type="submit"
              className="flex-1 bg-accent text-black py-2 font-medium hover:bg-yellow-400 transition-colors duration-300"
            >
              Kaydet
            </button>
            <button
              type="button"
              onClick={onClose}
              className="flex-1 bg-transparent border border-white text-white py-2 font-medium hover:bg-white hover:text-black transition-colors duration-300"
            >
              İptal
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
