import React from 'react';
import Link from 'next/link';

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen bg-background">
      {/* Sidebar */}
      <aside className="fixed left-0 top-0 h-full w-64 bg-secondary-background border-r border-accent/20 p-6">
        <div className="flex items-center space-x-3 mb-8">
          <div className="w-10 h-10 border-2 border-accent flex items-center justify-center">
            <span className="text-accent text-2xl font-bold">V</span>
          </div>
          <span className="text-white text-lg font-semibold">Admin</span>
        </div>

        <nav className="space-y-2">
          <Link
            href="/admin/dashboard"
            className="block px-4 py-3 text-white hover:bg-accent/10 hover:text-accent transition-colors duration-300 rounded"
          >
            Genel Bakış
          </Link>
          <Link
            href="/admin/dashboard/projects"
            className="block px-4 py-3 text-secondary-text hover:bg-accent/10 hover:text-accent transition-colors duration-300 rounded"
          >
            Projeler
          </Link>
          <Link
            href="/admin/dashboard/content"
            className="block px-4 py-3 text-secondary-text hover:bg-accent/10 hover:text-accent transition-colors duration-300 rounded"
          >
            İçerik Yönetimi
          </Link>
          <Link
            href="/admin/dashboard/media"
            className="block px-4 py-3 text-secondary-text hover:bg-accent/10 hover:text-accent transition-colors duration-300 rounded"
          >
            Medya
          </Link>
          <Link
            href="/admin/dashboard/contact"
            className="block px-4 py-3 text-secondary-text hover:bg-accent/10 hover:text-accent transition-colors duration-300 rounded"
          >
            İletişim Mesajları
          </Link>
          <Link
            href="/admin/dashboard/partners"
            className="block px-4 py-3 text-secondary-text hover:bg-accent/10 hover:text-accent transition-colors duration-300 rounded"
          >
            Ortaklar
          </Link>
        </nav>

        <div className="absolute bottom-6 left-6 right-6">
          <Link
            href="/admin/logout"
            className="block w-full px-4 py-3 text-center text-red-400 hover:bg-red-500/10 transition-colors duration-300 rounded border border-red-500/30"
          >
            Çıkış Yap
          </Link>
        </div>
      </aside>

      {/* Main Content */}
      <main className="ml-64 p-8">
        {children}
      </main>
    </div>
  );
}
