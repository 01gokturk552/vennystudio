import React from 'react';

export default function AdminDashboard() {
  const stats = [
    { label: 'Toplam Proje', value: '6', color: 'border-accent' },
    { label: 'Yayınlanan', value: '6', color: 'border-green-500' },
    { label: 'Gelen Mesaj', value: '0', color: 'border-blue-500' },
    { label: 'Ortaklar', value: '6', color: 'border-purple-500' },
  ];

  return (
    <div>
      <h1 className="text-3xl font-bold text-white mb-8">Genel Bakış</h1>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        {stats.map((stat, index) => (
          <div
            key={index}
            className={`bg-secondary-background border-l-4 ${stat.color} p-6`}
          >
            <p className="text-secondary-text text-sm mb-2">{stat.label}</p>
            <p className="text-3xl font-bold text-white">{stat.value}</p>
          </div>
        ))}
      </div>

      {/* Recent Activity */}
      <div className="bg-secondary-background p-6 border border-accent/20">
        <h2 className="text-xl font-semibold text-white mb-4">Son Aktiviteler</h2>
        <p className="text-secondary-text">Henüz aktivite yok.</p>
      </div>
    </div>
  );
}
