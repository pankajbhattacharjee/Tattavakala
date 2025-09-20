"use client";

import React from 'react';
import { useRouter } from 'next/navigation';
import { Lock } from 'lucide-react';
import { useAuth } from '@/hooks/use-auth';
import { Skeleton } from '@/components/ui/skeleton';
import { Button } from '@/components/ui/button';
import BottomNav from './BottomNav';

export default function AppLayout({ children }: { children: React.ReactNode }) {
  const { isLoggedIn, loading, user } = useAuth();
  const router = useRouter();

  if (loading) {
    return (
      <div className="space-y-4 p-6">
        <Skeleton className="h-12 w-2/3" />
        <Skeleton className="h-24 w-full" />
        <Skeleton className="h-24 w-full" />
        <Skeleton className="h-24 w-full" />
      </div>
    );
  }

  if (!isLoggedIn) {
    return (
      <div className="flex h-full flex-col items-center justify-center bg-background p-6 text-center">
        <header className="absolute top-0 w-full p-6 text-center">
            <h1 className="font-headline text-3xl text-primary">Tattavakala</h1>
            <p className="text-muted-foreground">Authentication Required</p>
        </header>
        <div className="flex flex-col items-center">
            <Lock className="mb-6 h-12 w-12 text-primary" />
            <h3 className="font-headline text-2xl font-semibold">Please Sign In</h3>
            <p className="mt-2 text-muted-foreground">You need to be logged in to access this page.</p>
            <Button className="mt-6" onClick={() => router.push('/login')}>
            Sign In
            </Button>
        </div>
      </div>
    );
  }

  return (
    <div className="relative flex h-full flex-col">
      <div className="flex-grow overflow-y-auto pb-20">{children}</div>
      <BottomNav />
    </div>
  );
}
