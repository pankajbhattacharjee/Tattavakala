import type { Metadata } from 'next';
import { Toaster } from '@/components/ui/toaster';
import { AppProviders } from '@/contexts/AppProviders';
import './globals.css';
import { VoiceAssistant } from '@/components/voice/VoiceAssistant';

export const metadata: Metadata = {
  title: 'ArtisanAI',
  description: 'AI-Powered Artisan Marketplace',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Alegreya:wght@400;500;700&family=Belleza&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="font-body antialiased">
        <AppProviders>
          <div className="flex min-h-screen w-full items-center justify-center p-0 sm:p-4">
            <main className="relative h-screen w-full max-w-md overflow-hidden rounded-none bg-card shadow-2xl sm:h-[90vh] sm:max-h-[800px] sm:rounded-3xl">
              <div className="h-full overflow-y-auto">
                {children}
              </div>
            </main>
          </div>
          <Toaster />
          <VoiceAssistant />
        </AppProviders>
      </body>
    </html>
  );
}
