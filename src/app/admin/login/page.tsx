'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { useRouter } from 'next/navigation';

export default function AdminLogin() {
  const router = useRouter();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      const response = await fetch('/api/auth/sign-in', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password }),
      });

      if (response.ok) {
        router.push('/admin/dashboard');
      } else {
        const data = await response.json();
        setError(data.message || 'Giriş başarısız');
      }
    } catch {
      setError('Bir hata oluştu');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#050505] flex items-center justify-center px-4 relative overflow-hidden">
      <div className="absolute inset-0 studio-grain opacity-50 pointer-events-none" />
      <div className="absolute w-[480px] h-[480px] gold-halo pointer-events-none" />

      <div className="relative z-10 max-w-md w-full rounded-3xl bg-[#0c0c0e]/95 border border-[#faf7ee]/12 p-8 sm:p-10 backdrop-blur-xl">
        <div className="text-center mb-8">
          <Image
            src="/venny-studio-logo.png"
            alt="Venny Studio"
            width={88}
            height={88}
            priority
            className="w-20 h-20 object-contain logo-blend mx-auto mb-4"
          />
          <h1 className="font-display text-2xl font-bold text-[#faf7ee] tracking-wide">
            Master Control
          </h1>
          <p className="text-xs uppercase tracking-[0.25em] text-[#ffd01a] mt-1">
            Venny Studio Yönetim Paneli
          </p>
        </div>

        <form onSubmit={handleLogin} className="space-y-5">
          <div>
            <label className="block text-[11px] uppercase tracking-[0.18em] text-[#9e9a8e] mb-1.5">
              E-posta
            </label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              className="w-full rounded-xl bg-[#050505] border border-[#faf7ee]/15 text-[#faf7ee] px-4 py-3 text-sm focus:border-[#ffd01a] focus:outline-none transition-colors"
              placeholder="admin@vennystudio.com"
            />
          </div>

          <div>
            <label className="block text-[11px] uppercase tracking-[0.18em] text-[#9e9a8e] mb-1.5">
              Şifre
            </label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              className="w-full rounded-xl bg-[#050505] border border-[#faf7ee]/15 text-[#faf7ee] px-4 py-3 text-sm focus:border-[#ffd01a] focus:outline-none transition-colors"
              placeholder="••••••••"
            />
          </div>

          {error && (
            <div className="rounded-xl bg-red-500/10 border border-red-500/30 text-red-300 px-4 py-3 text-xs font-medium">
              {error}
            </div>
          )}

          <button
            type="submit"
            disabled={loading}
            className="w-full rounded-full bg-gradient-to-r from-[#ffd01a] via-[#f5b700] to-[#e09600] text-[#050505] py-3 text-sm font-bold hover:brightness-105 transition-all disabled:opacity-50 cursor-pointer"
          >
            {loading ? 'Giriş yapılıyor...' : 'Giriş Yap →'}
          </button>
        </form>

        <div className="mt-7 text-center">
          <Link href="/" className="text-xs text-[#9e9a8e] hover:text-[#ffd01a] transition-colors">
            ← Ana sayfaya dön
          </Link>
        </div>
      </div>
    </div>
  );
}
