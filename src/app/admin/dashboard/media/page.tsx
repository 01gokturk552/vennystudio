'use client';

import React, { useState } from 'react';

export default function MediaManagement() {
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [uploading, setUploading] = useState(false);

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      setSelectedFile(e.target.files[0]);
    }
  };

  const handleUpload = async () => {
    if (!selectedFile) return;

    setUploading(true);
    const formData = new FormData();
    formData.append('file', selectedFile);

    try {
      const response = await fetch('/api/admin/media/upload', {
        method: 'POST',
        body: formData,
      });

      if (response.ok) {
        alert('Dosya yüklendi!');
        setSelectedFile(null);
      } else {
        alert('Yükleme başarısız');
      }
    } catch (error) {
      console.error('Error uploading file:', error);
      alert('Bir hata oluştu');
    } finally {
      setUploading(false);
    }
  };

  return (
    <div>
      <h1 className="text-3xl font-bold text-white mb-8">Medya Yönetimi</h1>

      <div className="bg-secondary-background p-6 border border-accent/20 mb-8">
        <h2 className="text-xl font-semibold text-white mb-4">Dosya Yükle</h2>
        <div className="space-y-4">
          <input
            type="file"
            onChange={handleFileSelect}
            className="w-full text-white"
          />
          <button
            onClick={handleUpload}
            disabled={!selectedFile || uploading}
            className="bg-accent text-black px-6 py-2 font-medium hover:bg-yellow-400 transition-colors duration-300 disabled:opacity-50"
          >
            {uploading ? 'Yükleniyor...' : 'Yükle'}
          </button>
        </div>
      </div>

      <div className="bg-secondary-background p-6 border border-accent/20">
        <h2 className="text-xl font-semibold text-white mb-4">Yüklenen Dosyalar</h2>
        <p className="text-secondary-text">Neon Object Storage entegrasyonu için API uç noktası gereklidir.</p>
      </div>
    </div>
  );
}
