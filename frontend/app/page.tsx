'use client';

import { useAuth } from '@/contexts/AuthContext';
import { Button } from '@/components/ui/button';
import Link from 'next/link';

export default function Home() {
  const { user, logout } = useAuth();

  return (
    <main className="min-h-screen bg-linear-to-b from-green-300 to-orange-300">
      <div className="container mx-auto px-4 py-8">
        <nav className="flex justify-between items-center mb-12">
          <h1 className="text-3xl font-serif text-orange-500">𝔈𝔯𝔦𝔫𝔩𝔬𝔧𝔞𝔰𝔦</h1>
          <div className="space-x-4">
            {user ? (
              <>
                <span className="text-gray-700">Welcome, {user.fullName}</span>
                <Button variant="outline" onClick={logout}>Logout</Button>
              </>
            ) : (
              <>
                <Link href="/login">
                  <Button className="bg-orange-300" variant="outline">Login</Button>
                </Link>
                <Link href="/register">
                  <Button className="bg-green-300" variant="outline">Register</Button>
                </Link>
              </>
            )}
          </div>
        </nav>
        
        <div className="text-center py-20">
          <h2 className="text-5xl font-bold text-stone-800 mb-4">
            Buy & Sell With Confidence
          </h2>
          <p className="text-xl text-stone-500 mb-8">
            Your trusted marketplace for everything
          </p>
          {user && (
            <Link href="/create-post">
              <Button size="lg" className="text-lg">
                Start Selling →
              </Button>
            </Link>
          )}
        </div>
      </div>
    </main>
  );
}