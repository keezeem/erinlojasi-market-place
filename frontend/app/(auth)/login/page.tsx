/* eslint-disable @typescript-eslint/no-explicit-any */
'use client';

import { useState } from 'react';
import { useAuth } from '@/contexts/AuthContext';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import Link from 'next/link';
import { useRouter } from 'next/navigation';

export default function LoginPage() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const { login } = useAuth();
  const router = useRouter();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await login(email, password);
      router.push('/');
    } catch (err: any) {
      setError(err.response?.data?.message || 'Login failed');
    }
  };

  return (
    <div className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Blurry Green & Orange Gradient Background */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute top-0 -left-4 w-96 h-96 bg-green-300/60 rounded-full blur-[100px] animate-pulse" />
        <div className="absolute bottom-0 -right-4 w-96 h-96 bg-orange-300/60 rounded-full blur-[100px] animate-pulse" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-150 h-150 bg-orange-300/50 rounded-full blur-[120px]" />
        <div className="absolute top-1/3 right-1/3 w-80 h-80 bg-green-300/50 rounded-full blur-[90px]" />
      </div>

      {/* Top Right Logo Link */}
      <Link 
        href="/" 
        className="absolute top-6 left-6 text-2xl font-bold text-orange-500 hover:text-orange-600 transition-colors duration-300 z-10"
      >
        𝔈𝔯𝔦𝔫𝔩𝔬𝔧𝔞𝔰𝔦
      </Link>

      {/* Login Card */}
      <div className="relative max-w-md w-full bg-linear-to-b from-green-300 to-orange-300 space-y-10 p-10 backdrop-blur-sm rounded-2xl shadow-2xl border-b-amber-300">
        <h2 className="text-2xl font-bold text-center text-crimson-primary">
          Login to <span className="text-orange-500">𝔈𝔯𝔦𝔫𝔩𝔬𝔧𝔞𝔰𝔦</span>
        </h2>
        {error && <div className="bg-red-200/90 text-center text-red-700 p-2 rounded-lg">{error}</div>}
        <form onSubmit={handleSubmit} className="space-y-6">
          <div>
            <Label className="text-crimson-primary">Email</Label>
            <Input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              className="bg-white/50 border-crimson-accent/30 focus:border-crimson-accent"
            />
          </div>
          <div>
            <Label className="text-crimson-primary">Password</Label>
            <Input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              className="bg-white/50 border-crimson-accent/30 focus:border-crimson-accent"
            />
          </div>
          <Button 
            type="submit" 
            className="w-full border-2 border-stone-300 bg-crimson-accent hover:bg-green-200 text-stone-800"
          >
            Login
          </Button>
        </form>
        <p className="text-center text-crimson-secondary">
          Don&apos;t have an account?{' '}
          <Link href="/register" className="text-crimson-accent hover:text-crimson-primary font-semibold transition-colors">
            Register
          </Link>
        </p>
      </div>
    </div>
  );
}