'use client';

import { useState } from 'react';
import Image from 'next/image';
import { FileText, LoaderCircle, BookOpen } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { readScannedText } from '@/app/actions';
import { useToast } from '@/hooks/use-toast';
import { DemoVideo } from '@/components/DemoVideo';
import { ScrollArea } from '@/components/ui/scroll-area';

export default function ReadPage() {
  const [isLoading, setIsLoading] = useState(false);
  const [result, setResult] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const { toast } = useToast();

  const menuImage = PlaceHolderImages.find((img) => img.id === 'ocr-menu');

  const handleRead = async () => {
    setIsLoading(true);
    setResult(null);
    setError(null);
    toast({ title: 'Scanning document...', description: 'Please hold steady.' });

    const response = await readScannedText();

    setIsLoading(false);

    if (response.success) {
      setResult(response.data);
      toast({ title: 'Scan complete!', description: 'Reading text now.' });
    } else {
      setError(response.error);
      toast({ variant: 'destructive', title: 'Error', description: response.error });
    }
  };

  return (
    <div className="flex flex-col items-center gap-8 w-full max-w-3xl mx-auto">
      <h1 className="font-headline text-4xl md:text-5xl font-bold text-center text-primary">
        Read Text
      </h1>
      <p className="text-center text-lg text-muted-foreground">
        Capture a document, menu, or sign to have the text read aloud.
      </p>

      <DemoVideo
        title="Text Reading Demo"
        description="See how EyeAI reads menus, signs, and documents aloud"
        placeholderImage={menuImage?.imageUrl}
        className="mb-8"
      />

      <Button onClick={handleRead} disabled={isLoading} className="w-full h-16 text-xl">
        {isLoading ? (
          <LoaderCircle className="mr-2 h-6 w-6 animate-spin" />
        ) : (
          <FileText className="mr-2 h-6 w-6" />
        )}
        {isLoading ? 'Scanning...' : 'Scan Document'}
      </Button>

      {result && (
        <Card className="w-full">
          <CardHeader>
            <CardTitle className="font-headline flex items-center gap-2 text-2xl">
              <BookOpen /> Scanned Text Summary
            </CardTitle>
          </CardHeader>
          <CardContent>
            <ScrollArea className="h-48">
              <p className="text-lg whitespace-pre-wrap">{result}</p>
            </ScrollArea>
          </CardContent>
        </Card>
      )}
       {error && (
        <Card className="w-full bg-destructive text-destructive-foreground">
           <CardHeader>
            <CardTitle className="font-headline">Error</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-lg">{error}</p>
          </CardContent>
        </Card>
      )}
    </div>
  );
}
