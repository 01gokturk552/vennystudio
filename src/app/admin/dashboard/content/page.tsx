'use client';

import React, { useState, useEffect } from 'react';

export default function ContentManagement() {
  const [content, setContent] = useState<Record<string, string>>({});
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let active = true;
    const loadContent = async () => {
      try {
        const response = await fetch('/api/admin/content');
        const data = await response.json();
        if (active) setContent(data);
      } catch (error) {
        console.error('Error fetching content:', error);
      } finally {
        if (active) setLoading(false);
      }
    };
    loadContent();
    return () => {
      active = false;
    };
  }, []);

  const handleSave = async () => {
    try {
      await fetch('/api/admin/content', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(content),
      });
      alert('İçerik kaydedildi!');
    } catch (error) {
      console.error('Error saving content:', error);
    }
  };

  if (loading) {
    return <div className="text-white">Yükleniyor...</div>;
  }

  return (
    <div>
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-3xl font-bold text-white">İçerik Yönetimi</h1>
        <button
          onClick={handleSave}
          className="bg-accent text-black px-6 py-2 font-medium hover:bg-yellow-400 transition-colors duration-300"
        >
          Kaydet
        </button>
      </div>

      <div className="space-y-6">
        {/* Hero Section */}
        <div className="bg-secondary-background p-6 border border-accent/20">
          <h2 className="text-xl font-semibold text-white mb-4">Hero Bölümü</h2>
          <div className="space-y-4">
            <div>
              <label className="block text-white text-sm mb-2">Ana Başlık</label>
              <textarea
                value={content['hero_heading'] || ''}
                onChange={(e) => setContent({ ...content, hero_heading: e.target.value })}
                rows={2}
                className="w-full bg-background border border-accent/20 text-white px-4 py-2 focus:border-accent focus:outline-none resize-none"
              />
            </div>
            <div>
              <label className="block text-white text-sm mb-2">Alt Başlık</label>
              <textarea
                value={content['hero_subtitle'] || ''}
                onChange={(e) => setContent({ ...content, hero_subtitle: e.target.value })}
                rows={2}
                className="w-full bg-background border border-accent/20 text-white px-4 py-2 focus:border-accent focus:outline-none resize-none"
              />
            </div>
          </div>
        </div>

        {/* About Section */}
        <div className="bg-secondary-background p-6 border border-accent/20">
          <h2 className="text-xl font-semibold text-white mb-4">Hakkımızda Bölümü</h2>
          <div className="space-y-4">
            <div>
              <label className="block text-white text-sm mb-2">Başlık</label>
              <input
                type="text"
                value={content['about_heading'] || ''}
                onChange={(e) => setContent({ ...content, about_heading: e.target.value })}
                className="w-full bg-background border border-accent/20 text-white px-4 py-2 focus:border-accent focus:outline-none"
              />
            </div>
            <div>
              <label className="block text-white text-sm mb-2">Açıklama</label>
              <textarea
                value={content['about_description'] || ''}
                onChange={(e) => setContent({ ...content, about_description: e.target.value })}
                rows={4}
                className="w-full bg-background border border-accent/20 text-white px-4 py-2 focus:border-accent focus:outline-none resize-none"
              />
            </div>
          </div>
        </div>

        {/* Statistics */}
        <div className="bg-secondary-background p-6 border border-accent/20">
          <h2 className="text-xl font-semibold text-white mb-4">İstatistikler</h2>
          <div className="space-y-4">
            <div>
              <label className="block text-white text-sm mb-2">Etkinlik Sayısı</label>
              <input
                type="number"
                value={content['stats_events'] || '100'}
                onChange={(e) => setContent({ ...content, stats_events: e.target.value })}
                className="w-full bg-background border border-accent/20 text-white px-4 py-2 focus:border-accent focus:outline-none"
              />
            </div>
            <div>
              <label className="block text-white text-sm mb-2">Marka Sayısı</label>
              <input
                type="number"
                value={content['stats_brands'] || '50'}
                onChange={(e) => setContent({ ...content, stats_brands: e.target.value })}
                className="w-full bg-background border border-accent/20 text-white px-4 py-2 focus:border-accent focus:outline-none"
              />
            </div>
            <div>
              <label className="block text-white text-sm mb-2">Yıllık Deneyim</label>
              <input
                type="number"
                value={content['stats_experience'] || '5'}
                onChange={(e) => setContent({ ...content, stats_experience: e.target.value })}
                className="w-full bg-background border border-accent/20 text-white px-4 py-2 focus:border-accent focus:outline-none"
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
