"use client";

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { Check, Copy, Image as ImageIcon, Instagram, MessageCircle, LoaderCircle } from 'lucide-react';
import AppLayout from '@/components/layout/AppLayout';
import { Button } from '@/components/ui/button';
import { useToast } from '@/hooks/use-toast';
import { useProductCreation } from '@/hooks/use-product-creation';
import { createMarketingKit, CreateMarketingKitOutput } from '@/ai/flows/create-marketing-kit';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

export default function MarketingKitPage() {
  const router = useRouter();
  const { toast } = useToast();
  const { productState, setMarketingKit, reset } = useProductCreation();
  const [isLoading, setIsLoading] = useState(false);
  const [aiResult, setAiResult] = useState<CreateMarketingKitOutput | null>(productState.marketingKit);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    const generateKit = async () => {
      if (!productState.productImage || !productState.description || !productState.story || !productState.productName) {
        toast({ title: "Incomplete product data", description: "Please go back and complete all steps.", variant: "destructive" });
        router.push('/upload');
        return;
      }
      
      if(aiResult) return; // Don't re-generate if we already have a kit

      setIsLoading(true);
      try {
        const result = await createMarketingKit({
          productName: productState.productName,
          productDescription: productState.description.description,
          artisanStory: productState.story.enhancedStory,
          productImage: productState.productImage,
          targetAudience: "Customers interested in handmade, eco-friendly, and artisan products.",
        });
        setAiResult(result);
        setMarketingKit(result);
      } catch (error) {
        console.error(error);
        toast({
          title: "Marketing Kit Failed",
          description: "Could not generate marketing kit. Please try again.",
          variant: "destructive",
        });
      } finally {
        setIsLoading(false);
      }
    };
    generateKit();
  }, [productState, router, toast, setMarketingKit, aiResult]);

  const handleCopy = (text: string) => {
    navigator.clipboard.writeText(text);
    setCopied(true);
    toast({ title: "Copied to clipboard!" });
    setTimeout(() => setCopied(false), 2000);
  };
  
  const handlePublish = () => {
    toast({
      title: "Product Published!",
      description: `${productState.productName} is now live on the marketplace.`
    });
    reset(); // Clear product creation state
    router.push('/dashboard');
  };
  
  const kitItems = [
    { icon: ImageIcon, label: "Poster/Flyer" },
    { icon: Instagram, label: "Instagram Post" },
    { icon: MessageCircle, label: "WhatsApp Message" },
  ];

  if (isLoading) {
    return (
      <AppLayout>
        <div className="flex h-full flex-col items-center justify-center p-6 text-center">
            <LoaderCircle className="mb-4 h-12 w-12 animate-spin text-primary" />
            <h2 className="font-headline text-2xl text-foreground">Generating Your Marketing Kit...</h2>
            <p className="text-muted-foreground">AI is crafting your materials.</p>
        </div>
      </AppLayout>
    );
  }

  return (
    <AppLayout>
      <div className="p-6">
        <header className="text-center">
          <h1 className="font-headline text-3xl text-primary">Tattavakala</h1>
          <p className="mt-1 text-muted-foreground">Your Marketing Kit</p>
        </header>

        {aiResult && (
          <div className="mt-6 animate-in fade-in-50 space-y-6">
            <div className="grid grid-cols-3 gap-4 text-center">
              {kitItems.map(item => (
                <Card key={item.label} className="cursor-pointer transition-transform hover:scale-105">
                  <CardContent className="flex flex-col items-center justify-center p-4">
                    <item.icon className="mb-2 h-8 w-8 text-primary" />
                    <span className="text-xs font-semibold">{item.label}</span>
                  </CardContent>
                </Card>
              ))}
            </div>

            <Card>
              <CardHeader>
                <CardTitle className="font-headline">Suggested Social Media Caption</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="italic">{aiResult.instagramPost}</p>
                <Button size="sm" variant="outline" className="mt-4" onClick={() => handleCopy(aiResult.instagramPost)}>
                  {copied ? <Check className="mr-2 h-4 w-4" /> : <Copy className="mr-2 h-4 w-4" />}
                  Copy Caption
                </Button>
              </CardContent>
            </Card>
            
            <Button onClick={handlePublish} className="w-full">
              Publish to Marketplace <Check className="ml-2 h-4 w-4" />
            </Button>
          </div>
        )}
      </div>
    </AppLayout>
  );
}
