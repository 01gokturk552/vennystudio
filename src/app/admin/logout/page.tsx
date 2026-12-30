'use client';

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';

export default function AdminLogout() {
  const router = useRouter();

  useEffect(() => {
    const logout = async () => {
      try {
        await fetch('/api/auth/logout', { method: 'POST' });
      } finally {
        router.replace('/admin/login');
      }
    };
    logout();
  }, [router]);

  return (
    <div className="min-h-screen bg-background flex items-center justify-center text-secondary-text">
      Çıkış yapılıyor...
    </div>
  );
}
