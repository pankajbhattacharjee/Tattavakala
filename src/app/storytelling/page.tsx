"use client";

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { ArrowRight, LoaderCircle, Mic } from 'lucide-react';
import AppLayout from '@/components/layout/AppLayout';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { useToast } from '@/hooks/use-toast';
import { useProductCreation } from '@/hooks/use-product-creation';
import { enhanceProductStory, EnhanceProductStoryOutput } from '@/ai/flows/enhance-product-stories';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';

export default function StorytellingPage() {
  const router = useRouter();
  const { toast } = useToast();
  const { productState, setStory } = useProductCreation();
  const [storyInput, setStoryInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [aiResult, setAiResult] = useState<EnhanceProductStoryOutput | null>(productState.story);
  const [isRecording, setIsRecording] = useState(false);
  
  // Placeholder for language functionality
  const [language, setLanguage] = useState('English');
  const languages = ['English', 'Hindi', 'Bengali', 'French'];


  const handleGenerateStory = async () => {
    if (!storyInput) {
      toast({ title: "Please provide a story", description: "Enter a short story about your product.", variant: "destructive" });
      return;
    }
    setIsLoading(true);
    setAiResult(null);
    try {
      const result = await enhanceProductStory({ productStory: storyInput });
      setAiResult(result);
      setStory(result);
    } catch (error) {
      console.error(error);
      toast({
        title: "AI Enhancement Failed",
        description: "Could not enhance the product story. Please try again.",
        variant: "destructive",
      });
    } finally {
      setIsLoading(false);
    }
  };
  
  const handleContinue = () => {
    if (!aiResult) {
      toast({ title: "Please generate a story", description: "An enhanced story is required to continue.", variant: "destructive" });
      return;
    }
    router.push('/marketing-kit');
  };

  const handleRecord = () => {
    // This is a placeholder for actual voice recording functionality
    setIsRecording(!isRecording);
    if (!isRecording) {
      setStoryInput("This basket was made by my family using a 200-year-old weaving tradition.");
      toast({title: "Recording simulated", description: "Example story has been populated."});
    } else {
      toast({title: "Recording stopped"});
    }
  };

  return (
    <AppLayout>
      <div className="p-6">
        <header className="text-center">
          <h1 className="font-headline text-3xl text-primary">Tattavakala</h1>
          <p className="mt-1 text-muted-foreground">Share Your Product's Story</p>
        </header>

        <Card className="my-6">
          <CardHeader>
            <CardTitle className="font-headline">Tell a Story</CardTitle>
            <CardDescription>
              Record or type a short story about your product. Example: "This basket was made by my family using a 200-year-old weaving tradition."
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex items-center gap-4">
              <Textarea
                placeholder="Type your story here..."
                value={storyInput}
                onChange={(e) => setStoryInput(e.target.value)}
                rows={4}
                className="flex-grow"
              />
              <Button size="icon" variant={isRecording ? "destructive" : "outline"} onClick={handleRecord} className="h-24 w-24 rounded-full flex-shrink-0">
                <Mic className="h-8 w-8" />
              </Button>
            </div>
            <Button onClick={handleGenerateStory} disabled={isLoading || !storyInput} className="w-full">
              {isLoading ? (
                <>
                  <LoaderCircle className="mr-2 h-4 w-4 animate-spin" />
                  Enhancing...
                </>
              ) : "Enhance with AI"}
            </Button>
          </CardContent>
        </Card>

        {aiResult && (
          <div className="animate-in fade-in-50 space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="font-headline">Your Enhanced Story</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="italic text-foreground">{aiResult.enhancedStory}</p>
                <div className="mt-4">
                  <p className="mb-2 text-sm font-semibold">Language</p>
                  <div className="flex flex-wrap gap-2">
                    {languages.map((lang) => (
                      <Button key={lang} variant={language === lang ? 'default' : 'outline'} size="sm" onClick={() => setLanguage(lang)}>
                        {lang}
                      </Button>
                    ))}
                  </div>
                </div>
              </CardContent>
            </Card>
            
            <Button onClick={handleContinue} className="w-full">
              Generate Marketing Kit <ArrowRight className="ml-2 h-4 w-4" />
            </Button>
          </div>
        )}
      </div>
    </AppLayout>
  );
}
