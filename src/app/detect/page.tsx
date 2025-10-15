'use client';

import { useState } from 'react';
import Image from 'next/image';
import { ScanSearch, LoaderCircle, AlertTriangle } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { detectObstacles } from '@/app/actions';
import { useToast } from '@/hooks/use-toast';
import { DemoVideo } from '@/components/DemoVideo';

export default function DetectPage() {
  const [isLoading, setIsLoading] = useState(false);
  const [result, setResult] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const { toast } = useToast();

  const streetImage = PlaceHolderImages.find((img) => img.id === 'obstacle-street');

  const handleDetection = async () => {
    setIsLoading(true);
    setResult(null);
    setError(null);

    // Simulate vibration pattern
    console.log("Vibration: Rhythmic alert for scanning.");
    toast({ title: 'Scanning for obstacles...', description: '(Simulated rhythmic vibration)' });

    const response = await detectObstacles();
    
    setIsLoading(false);

    if (response.success) {
      setResult(response.data);
      // Simulate proximity-based vibration
      console.log("Vibration: Intense pulses for nearby obstacle.");
       toast({ title: 'Obstacle Detected!', description: '(Simulated intense vibration)' });
    } else {
      setError(response.error);
       toast({ variant: 'destructive', title: 'Error', description: response.error });
    }
  };

  return (
    <div className="flex flex-col items-center gap-8 w-full max-w-3xl mx-auto">
      <h1 className="font-headline text-4xl md:text-5xl font-bold text-center text-primary">
        Obstacle Detection
      </h1>
      <p className="text-center text-lg text-muted-foreground">
        Point your camera forward and tap the button to scan for obstacles in your path.
      </p>

      <DemoVideo
        title="Obstacle Detection Demo"
        description="Watch how EyeAI detects obstacles in real-time and provides voice guidance"
        placeholderImage={streetImage?.imageUrl}
        className="mb-8"
      />

      <Button onClick={handleDetection} disabled={isLoading} className="w-full h-16 text-xl">
        {isLoading ? (
          <LoaderCircle className="mr-2 h-6 w-6 animate-spin" />
        ) : (
          <ScanSearch className="mr-2 h-6 w-6" />
        )}
        {isLoading ? 'Scanning...' : 'Scan for Obstacles'}
      </Button>

      {result && (
        <Card className="w-full bg-primary text-primary-foreground">
          <CardHeader>
            <CardTitle className="font-headline flex items-center gap-2 text-2xl">
              <AlertTriangle /> Alert
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-xl font-bold">{result}</p>
          </CardContent>
        </Card>
      )}
       {error && (
        <Card className="w-full bg-destructive text-destructive-foreground">
           <CardHeader>
            <CardTitle className="font-headline flex items-center gap-2 text-2xl">
              <AlertTriangle /> Error
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-lg">{error}</p>
          </CardContent>
        </Card>
      )}
    </div>
  );
}
