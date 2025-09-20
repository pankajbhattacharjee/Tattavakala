import React from 'react';

export default function AuthLayout({
  title,
  subtitle,
  children,
}: {
  title: string;
  subtitle: string;
  children: React.ReactNode;
}) {
  return (
    <div className="flex h-full flex-col items-center justify-center p-6">
      <header className="w-full text-center">
        <h1 className="font-headline text-4xl text-primary">{title}</h1>
        <p className="mt-2 text-muted-foreground">{subtitle}</p>
      </header>
      <div className="mt-8 w-full max-w-sm">{children}</div>
    </div>
  );
}
