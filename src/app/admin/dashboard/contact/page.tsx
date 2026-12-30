'use client';

import React, { useState, useEffect } from 'react';

interface Inquiry {
  id: number;
  name: string;
  email: string;
  phone: string;
  company: string;
  service_interest: string;
  message: string;
  read: boolean;
  created_at: string;
}

export default function ContactManagement() {
  const [inquiries, setInquiries] = useState<Inquiry[]>([]);
  const [loading, setLoading] = useState(true);

  const fetchInquiries = async () => {
    try {
      const response = await fetch('/api/admin/contact');
      const data = await response.json();
      setInquiries(data);
    } catch (error) {
      console.error('Error fetching inquiries:', error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    let active = true;
    const loadInquiries = async () => {
      try {
        const response = await fetch('/api/admin/contact');
        const data = await response.json();
        if (active) setInquiries(data);
      } catch (error) {
        console.error('Error fetching inquiries:', error);
      } finally {
        if (active) setLoading(false);
      }
    };
    loadInquiries();
    return () => {
      active = false;
    };
  }, []);

  const handleMarkAsRead = async (id: number) => {
    try {
      await fetch(`/api/admin/contact/${id}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ read: true }),
      });
      fetchInquiries();
    } catch (error) {
      console.error('Error marking as read:', error);
    }
  };

  const handleDelete = async (id: number) => {
    if (!confirm('Bu mesajı silmek istediğinizden emin misiniz?')) return;

    try {
      await fetch(`/api/admin/contact/${id}`, { method: 'DELETE' });
      fetchInquiries();
    } catch (error) {
      console.error('Error deleting inquiry:', error);
    }
  };

  if (loading) {
    return <div className="text-white">Yükleniyor...</div>;
  }

  return (
    <div>
      <h1 className="text-3xl font-bold text-white mb-8">İletişim Mesajları</h1>

      {inquiries.length === 0 ? (
        <div className="bg-secondary-background p-6 border border-accent/20">
          <p className="text-secondary-text">Henüz mesaj yok.</p>
        </div>
      ) : (
        <div className="space-y-4">
          {inquiries.map((inquiry) => (
            <div
              key={inquiry.id}
              className={`bg-secondary-background p-6 border ${
                inquiry.read ? 'border-accent/20' : 'border-accent'
              }`}
            >
              <div className="flex justify-between items-start mb-4">
                <div>
                  <h3 className="text-lg font-semibold text-white">
                    {inquiry.name}
                    {!inquiry.read && (
                      <span className="ml-2 text-xs bg-accent text-black px-2 py-1 rounded">
                        Yeni
                      </span>
                    )}
                  </h3>
                  <p className="text-secondary-text text-sm">{inquiry.email}</p>
                  {inquiry.phone && <p className="text-secondary-text text-sm">{inquiry.phone}</p>}
                  {inquiry.company && <p className="text-secondary-text text-sm">{inquiry.company}</p>}
                </div>
                <div className="text-right space-x-2">
                  {!inquiry.read && (
                    <button
                      onClick={() => handleMarkAsRead(inquiry.id)}
                      className="text-accent hover:text-white transition-colors duration-300 text-sm"
                    >
                      Okundu İşaretle
                    </button>
                  )}
                  <button
                    onClick={() => handleDelete(inquiry.id)}
                    className="text-red-400 hover:text-red-300 transition-colors duration-300 text-sm"
                  >
                    Sil
                  </button>
                </div>
              </div>
              {inquiry.service_interest && (
                <p className="text-accent text-sm mb-2">
                  İlgilendiği Hizmet: {inquiry.service_interest}
                </p>
              )}
              <p className="text-white">{inquiry.message}</p>
              <p className="text-secondary-text text-xs mt-4">
                {new Date(inquiry.created_at).toLocaleString('tr-TR')}
              </p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
