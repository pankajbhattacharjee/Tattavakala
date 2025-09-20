"use client";

import { useRouter } from 'next/navigation';
import { Home, Image as ImageIcon, MessageCircle, BarChart2 } from 'lucide-react';
import AppLayout from '@/components/layout/AppLayout';
import { Button } from '@/components/ui/button';
import { useAuth } from '@/hooks/use-auth';

function FaceIcon() {
  return (
    <div className="relative flex h-16 w-16 flex-shrink-0 items-center justify-center rounded-full bg-foreground">
      <div className="absolute top-[22px] left-[18px] h-2 w-2 rounded-full bg-card"></div>
      <div className="absolute top-[22px] right-[18px] h-2 w-2 rounded-full bg-card"></div>
      <div className="absolute bottom-[18px] left-1/2 h-3 w-[26px] -translate-x-1/2 rounded-b-full border-b-[3px] border-card"></div>
    </div>
  );
}

function Waveform() {
  return (
    <div className="h-[60px] w-full" aria-hidden="true">
      <svg width="100%" height="60" xmlns="http://www.w3.org/2000/svg">
        <path
          d="M0 30 Q10 10 20 30 T40 50 T60 30 T80 10 T100 30 T120 50 T140 30 T160 10 T180 30 T200 50 T220 30 T240 10 T260 30 T280 50 T300 30 T320 10 T340 30 T360 50 T380 30"
          stroke="hsl(var(--accent))"
          fill="none"
          strokeWidth="2"
        />
      </svg>
    </div>
  );
}

const features = [
  { icon: <ImageIcon />, label: 'Product Descriptions' },
  { icon: <MessageCircle />, label: 'Social Media Captions' },
  { icon: <BarChart2 />, label: 'Multilingual Content' },
];

export default function WelcomePage() {
  const router = useRouter();
  const { user } = useAuth();

  return (
    <AppLayout>
      <div className="flex min-h-full flex-col p-6">
        <div className="flex-grow">
          <header className="mb-9 mt-4">
            <div className="relative mx-auto -ml-2 mb-8 flex max-w-xs items-center gap-4 rounded-3xl bg-card p-4 pr-6 shadow-lg">
              <FaceIcon />
              <p className="font-headline text-lg text-foreground">
                Welcome <strong className="font-bold">{user?.name || 'Artisan'}</strong>
              </p>
              <div className="absolute -bottom-4 left-9 h-4 w-4 rotate-45 bg-card shadow-md"></div>
            </div>
          </header>

          <section className="text-center">
            <Button
              className="h-14 w-full rounded-full bg-gradient-to-r from-primary to-accent font-bold text-primary-foreground shadow-lg shadow-accent/30 transition-transform hover:scale-105"
              onClick={() => router.push('/upload')}
            >
              Upload Product Photo
            </Button>
          </section>

          <section className="mt-10 text-center">
            <h2 className="font-headline text-2xl text-foreground">Generative AI</h2>
            <div className="mt-6 flex justify-around gap-4 text-center text-sm text-foreground">
              {features.map((feature) => (
                <div key={feature.label} className="flex flex-col items-center gap-2">
                  <div className="flex h-12 w-12 items-center justify-center rounded-full bg-accent text-accent-foreground">
                    {feature.icon}
                  </div>
                  <span className="max-w-[100px]">{feature.label}</span>
                </div>
              ))}
            </div>
          </section>
        </div>

        <section className="mt-8">
          <Waveform />
        </section>
      </div>
    </AppLayout>
  );
}
