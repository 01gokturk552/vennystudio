'use client';

import React, { useState, useEffect } from 'react';

interface Partner {
  id: number;
  name: string;
  logo_url: string;
  website_url: string;
}

export default function PartnersManagement() {
  const [partners, setPartners] = useState<Partner[]>([]);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [editingPartner, setEditingPartner] = useState<Partner | null>(null);

  const fetchPartners = async () => {
    try {
      const response = await fetch('/api/admin/partners');
      const data = await response.json();
      setPartners(data);
    } catch (error) {
      console.error('Error fetching partners:', error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    let active = true;
    const loadPartners = async () => {
      try {
        const response = await fetch('/api/admin/partners');
        const data = await response.json();
        if (active) setPartners(data);
      } catch (error) {
        console.error('Error fetching partners:', error);
      } finally {
        if (active) setLoading(false);
      }
    };
    loadPartners();
    return () => {
      active = false;
    };
  }, []);

  const handleDelete = async (id: number) => {
    if (!confirm('Bu ortağı silmek istediğinizden emin misiniz?')) return;

    try {
      await fetch(`/api/admin/partners/${id}`, { method: 'DELETE' });
      fetchPartners();
    } catch (error) {
      console.error('Error deleting partner:', error);
    }
  };

  if (loading) {
    return <div className="text-white">Yükleniyor...</div>;
  }

  return (
    <div>
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-3xl font-bold text-white">Ortaklar</h1>
        <button
          onClick={() => {
            setEditingPartner(null);
            setShowModal(true);
          }}
          className="bg-accent text-black px-6 py-2 font-medium hover:bg-yellow-400 transition-colors duration-300"
        >
          Yeni Ortak Ekle
        </button>
      </div>

      <div className="bg-secondary-background border border-accent/20">
        <table className="w-full">
          <thead>
            <tr className="border-b border-accent/20">
              <th className="text-left p-4 text-secondary-text">İsim</th>
              <th className="text-left p-4 text-secondary-text">Website</th>
              <th className="text-right p-4 text-secondary-text">İşlemler</th>
            </tr>
          </thead>
          <tbody>
            {partners.map((partner) => (
              <tr key={partner.id} className="border-b border-accent/10">
                <td className="p-4 text-white">{partner.name}</td>
                <td className="p-4 text-secondary-text">
                  {partner.website_url ? (
                    <a
                      href={partner.website_url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-accent hover:text-white transition-colors duration-300"
                    >
                      {partner.website_url}
                    </a>
                  ) : (
                    '-'
                  )}
                </td>
                <td className="p-4 text-right space-x-2">
                  <button
                    onClick={() => {
                      setEditingPartner(partner);
                      setShowModal(true);
                    }}
                    className="text-accent hover:text-white transition-colors duration-300"
                  >
                    Düzenle
                  </button>
                  <button
                    onClick={() => handleDelete(partner.id)}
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
        <PartnerModal
          partner={editingPartner}
          onClose={() => setShowModal(false)}
          onSave={fetchPartners}
        />
      )}
    </div>
  );
}

function PartnerModal({
  partner,
  onClose,
  onSave,
}: {
  partner: Partner | null;
  onClose: () => void;
  onSave: () => void;
}) {
  const [formData, setFormData] = useState({
    name: partner?.name || '',
    logo_url: partner?.logo_url || '',
    website_url: partner?.website_url || '',
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    try {
      const url = partner
        ? `/api/admin/partners/${partner.id}`
        : '/api/admin/partners';
      const method = partner ? 'PUT' : 'POST';

      await fetch(url, {
        method,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });

      onSave();
      onClose();
    } catch (error) {
      console.error('Error saving partner:', error);
    }
  };

  return (
    <div className="fixed inset-0 bg-black/80 flex items-center justify-center z-50">
      <div className="bg-secondary-background p-8 max-w-lg w-full border border-accent/20">
        <h2 className="text-2xl font-bold text-white mb-6">
          {partner ? 'Ortak Düzenle' : 'Yeni Ortak'}
        </h2>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-white text-sm mb-2">İsim</label>
            <input
              type="text"
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              required
              className="w-full bg-background border border-accent/20 text-white px-4 py-2 focus:border-accent focus:outline-none"
            />
          </div>
          <div>
            <label className="block text-white text-sm mb-2">Logo URL</label>
            <input
              type="text"
              value={formData.logo_url}
              onChange={(e) => setFormData({ ...formData, logo_url: e.target.value })}
              className="w-full bg-background border border-accent/20 text-white px-4 py-2 focus:border-accent focus:outline-none"
            />
          </div>
          <div>
            <label className="block text-white text-sm mb-2">Website URL</label>
            <input
              type="text"
              value={formData.website_url}
              onChange={(e) => setFormData({ ...formData, website_url: e.target.value })}
              className="w-full bg-background border border-accent/20 text-white px-4 py-2 focus:border-accent focus:outline-none"
            />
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
