'use client';

import { useState, useEffect, FormEvent } from 'react';
import { useSearchParams } from 'next/navigation';
import Image from 'next/image';
import { Map, Navigation, LoaderCircle, Compass } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { getNavigationDirections } from '@/app/actions';
import { useToast } from '@/hooks/use-toast';
import { DemoVideo } from '@/components/DemoVideo';

type NavigationResult = {
  destination: string;
  steps: string[];
};

export default function NavigatePage() {
  const searchParams = useSearchParams();
  const [destination, setDestination] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [result, setResult] = useState<NavigationResult | null>(null);
  const [error, setError] = useState<string | null>(null);
  const { toast } = useToast();

  const mapImage = PlaceHolderImages.find((img) => img.id === 'city-map');

  useEffect(() => {
    const destinationFromParams = searchParams.get('destination');
    if (destinationFromParams) {
      setDestination(destinationFromParams);
      handleNavigation(destinationFromParams);
    }
  }, [searchParams]);

  const handleNavigation = async (dest: string) => {
    if (!dest) return;
    setIsLoading(true);
    setResult(null);
    setError(null);

    toast({ title: 'Calculating route...', description: `Finding directions to ${dest}` });

    const response = await getNavigationDirections(dest);

    setIsLoading(false);

    if (response.success && response.data) {
      setResult(response.data);
      toast({ title: 'Route found!', description: 'Starting voice guidance.' });
    } else {
      setError(response.error);
      toast({ variant: 'destructive', title: 'Error', description: response.error });
    }
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    handleNavigation(destination);
  };
  
  const handleTurnInstruction = (turn: string) => {
    const vibrationPattern = turn.toLowerCase().includes('left') ? 'short pulses' : 'a long pulse';
    console.log(`Vibration: ${vibrationPattern}`);
    toast({
      title: 'Next turn',
      description: `${turn} (Simulated vibration: ${vibrationPattern})`,
    });
  }

  return (
    <div className="flex flex-col items-center gap-8 w-full max-w-3xl mx-auto">
      <h1 className="font-headline text-4xl md:text-5xl font-bold text-center text-primary">
        GPS Navigation
      </h1>
      
      <form onSubmit={handleSubmit} className="w-full flex flex-col sm:flex-row gap-2">
        <Input
          type="text"
          value={destination}
          onChange={(e) => setDestination(e.target.value)}
          placeholder="Where would you like to go?"
          className="h-14 text-lg flex-grow"
          aria-label="Destination Input"
          disabled={isLoading}
        />
        <Button type="submit" disabled={isLoading || !destination} className="h-14 text-lg">
          {isLoading ? (
            <LoaderCircle className="mr-2 h-6 w-6 animate-spin" />
          ) : (
            <Navigation className="mr-2 h-6 w-6" />
          )}
          {isLoading ? 'Searching...' : 'Get Directions'}
        </Button>
      </form>

      <div className="w-full">
        <p className="text-sm text-muted-foreground mb-3">Try these demo destinations:</p>
        <div className="flex flex-wrap gap-2">
          {['grocery store', 'library', 'pharmacy', 'bank', 'restaurant', 'hospital'].map((dest) => (
            <Button
              key={dest}
              variant="outline"
              size="sm"
              onClick={() => setDestination(dest)}
              disabled={isLoading}
              className="text-sm"
            >
              {dest}
            </Button>
          ))}
        </div>
      </div>

      {result ? (
        <Card className="w-full">
          <CardHeader>
            <CardTitle className="font-headline text-2xl flex items-center gap-2">
              <Compass /> Directions to {result.destination}
            </CardTitle>
          </CardHeader>
          <CardContent>
            <ul className="space-y-4">
              {result.steps.map((step, index) => (
                <li key={index} className="flex items-center gap-4 text-lg">
                  <div className="flex-shrink-0 bg-primary text-primary-foreground rounded-full h-8 w-8 flex items-center justify-center font-bold">
                    {index + 1}
                  </div>
                  <button onClick={() => handleTurnInstruction(step)} className="text-left hover:underline focus:outline-none focus:ring-2 focus:ring-ring rounded-md p-1 -m-1">
                    {step}
                  </button>
                </li>
              ))}
            </ul>
          </CardContent>
        </Card>
      ) : (
        <DemoVideo
          title="GPS Navigation Demo"
          description="Experience turn-by-turn voice guidance with haptic feedback"
          placeholderImage={mapImage?.imageUrl}
          className="mb-8"
        />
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
