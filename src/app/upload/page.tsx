"use client";

import { useState, ChangeEvent } from 'react';
import { useRouter } from 'next/navigation';
import Image from 'next/image';
import { ArrowRight, CloudUpload, LoaderCircle } from 'lucide-react';
import AppLayout from '@/components/layout/AppLayout';
import { Button } from '@/components/ui/button';
import { useToast } from '@/hooks/use-toast';
import { useProductCreation } from '@/hooks/use-product-creation';
import { generateProductDescription, GenerateProductDescriptionOutput } from '@/ai/flows/generate-product-descriptions';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';

export default function UploadPage() {
  const router = useRouter();
  const { toast } = useToast();
  const { productState, setProductImage, setDescription, setProductName } = useProductCreation();
  const [preview, setPreview] = useState<string | null>(productState.productImage);
  const [isLoading, setIsLoading] = useState(false);
  const [aiResult, setAiResult] = useState<GenerateProductDescriptionOutput | null>(productState.description);

  const handleFileChange = (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      if (file.size > 4 * 1024 * 1024) { // 4MB limit
        toast({
          title: "Image too large",
          description: "Please upload an image smaller than 4MB.",
          variant: "destructive",
        });
        return;
      }
      
      const reader = new FileReader();
      reader.onloadend = async () => {
        const dataUri = reader.result as string;
        setPreview(dataUri);
        setProductImage(dataUri);
        setIsLoading(true);
        setAiResult(null);

        try {
          const result = await generateProductDescription({ photoDataUri: dataUri });
          setAiResult(result);
          setDescription(result);
        } catch (error) {
          console.error(error);
          toast({
            title: "AI Generation Failed",
            description: "Could not generate product description. Please try again.",
            variant: "destructive",
          });
        } finally {
          setIsLoading(false);
        }
      };
      reader.readAsDataURL(file);
    }
  };

  const handleContinue = () => {
    if(!productState.productName) {
        toast({ title: "Product name required", description: "Please enter a name for your product.", variant: "destructive" });
        return;
    }
    if (!aiResult) {
      toast({ title: "Please upload an image", description: "An AI-generated description is required to continue.", variant: "destructive" });
      return;
    }
    router.push('/storytelling');
  };

  return (
    <AppLayout>
      <div className="p-6">
        <header className="text-center">
          <h1 className="font-headline text-3xl text-primary">Tattavakala</h1>
          <p className="mt-1 text-muted-foreground">Product Photo Upload</p>
        </header>

        <div className="my-6">
          <input type="file" id="file-input" accept="image/jpeg,image/png,image/webp" className="hidden" onChange={handleFileChange} />
          <label htmlFor="file-input" className="flex cursor-pointer flex-col items-center justify-center rounded-2xl border-2 border-dashed border-accent p-8 text-center transition-colors hover:bg-accent/10">
            {preview ? (
              <Image src={preview} alt="Product preview" width={200} height={200} className="max-h-48 w-auto rounded-lg object-contain" />
            ) : (
              <>
                <CloudUpload className="mb-2 h-10 w-10 text-accent" />
                <p className="font-semibold text-foreground">Tap to upload product photo</p>
                <p className="text-xs text-muted-foreground">(JPEG, PNG, WEBP - Max 4MB)</p>
              </>
            )}
          </label>
        </div>

        {isLoading && (
          <div className="flex items-center justify-center gap-2 text-primary">
            <LoaderCircle className="h-5 w-5 animate-spin" />
            <span>AI is analyzing your product...</span>
          </div>
        )}

        {aiResult && (
          <div className="animate-in fade-in-50 space-y-6">
            <div>
                <Label htmlFor='product-name' className="text-lg font-headline">Product Name</Label>
                <Input 
                    id="product-name"
                    placeholder="e.g., Handwoven Bamboo Basket"
                    className="mt-2"
                    value={productState.productName}
                    onChange={(e) => setProductName(e.target.value)}
                />
            </div>
            <div>
              <h3 className="text-lg font-headline">AI-generated product description</h3>
              <Card className="mt-2">
                <CardContent className="p-4">
                  <p>{aiResult.description}</p>
                  <div className="mt-4 flex flex-wrap gap-2">
                    {aiResult.tags.map((tag) => (
                      <Badge key={tag} variant="secondary">{tag}</Badge>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </div>

            <Button onClick={handleContinue} className="w-full">
              Continue to Storytelling <ArrowRight className="ml-2 h-4 w-4" />
            </Button>
          </div>
        )}
      </div>
    </AppLayout>
  );
}
