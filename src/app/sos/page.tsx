'use client';

import { useState, useEffect } from 'react';
import { Siren, ShieldCheck, MailWarning } from 'lucide-react';
import { Button } from '@/components/ui/button';
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from '@/components/ui/alert-dialog';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { useToast } from '@/hooks/use-toast';
import { DemoVideo } from '@/components/DemoVideo';
import { sendEmergencyAlert } from '@/app/actions';

export default function SosPage() {
  const [location, setLocation] = useState<string | null>(null);
  const [alertSent, setAlertSent] = useState(false);
  const [alertDetails, setAlertDetails] = useState<any>(null);
  const { toast } = useToast();

  useEffect(() => {
    // Simulate getting GPS location to avoid hydration errors
    // In a real app, this would use the Geolocation API
    setTimeout(() => {
      setLocation('40.7128° N, 74.0060° W (Mock Location)');
    }, 500);
  }, []);

  const handleSendAlert = async () => {
    // Simulate device shake or vibration alert
    console.log("Vibration: Emergency pattern activated!");
    
    const response = await sendEmergencyAlert();
    
    if (response.success) {
      setAlertDetails(response.data);
      toast({
        variant: "destructive",
        title: "EMERGENCY ALERT SENT",
        description: response.data.message,
      });
    } else {
      toast({
        variant: "destructive",
        title: "Alert Failed",
        description: response.error,
      });
    }
    
    setAlertSent(true);
  };

  return (
    <div className="flex flex-col items-center justify-center flex-1 gap-8 w-full max-w-md mx-auto">
      <h1 className="font-headline text-4xl md:text-5xl font-bold text-center text-destructive">
        Emergency SOS
      </h1>
      
      <DemoVideo
        title="Emergency SOS Demo"
        description="See how the emergency alert system works with location sharing"
        className="mb-8"
      />
      
      {alertSent ? (
        <Card className="w-full text-center bg-green-800 text-white">
          <CardHeader>
            <CardTitle className="font-headline text-2xl flex items-center justify-center gap-2">
              <ShieldCheck className="h-8 w-8" /> Alert Sent
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            <p className="text-lg">{alertDetails?.message || 'Your trusted contacts have been notified.'}</p>
            {alertDetails && (
              <div className="space-y-2">
                <p className="text-sm font-semibold">Emergency Type: {alertDetails.type}</p>
                <div className="text-sm">
                  <p className="font-semibold">Contacts Notified:</p>
                  <ul className="list-disc list-inside">
                    {alertDetails.contacts.map((contact: string, index: number) => (
                      <li key={index}>{contact}</li>
                    ))}
                  </ul>
                </div>
                <p className="text-sm font-mono bg-black/20 p-2 rounded-md">
                  {alertDetails.location || location || 'Acquiring...'}
                </p>
              </div>
            )}
          </CardContent>
        </Card>
      ) : (
        <Card className="w-full text-center bg-card">
          <CardHeader>
            <CardTitle className="font-headline text-2xl flex items-center justify-center gap-2">
              <MailWarning className="h-8 w-8" /> Ready to Send Alert
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-lg text-muted-foreground">
              Press the button below to send an emergency alert with your location to your trusted contacts.
            </p>
          </CardContent>
        </Card>
      )}

      <AlertDialog>
        <AlertDialogTrigger asChild>
          <Button
            variant="destructive"
            className="w-48 h-48 md:w-64 md:h-64 rounded-full text-4xl font-bold flex flex-col shadow-2xl animate-pulse"
            aria-label="Activate Emergency SOS"
            disabled={alertSent}
          >
            <Siren className="w-20 h-20 md:w-24 md:h-24 mb-2" />
            SOS
          </Button>
        </AlertDialogTrigger>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle className="font-headline text-2xl">Confirm Emergency Alert</AlertDialogTitle>
            <AlertDialogDescription>
              This will immediately send your current location to your emergency contacts. Are you sure you want to proceed?
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Cancel</AlertDialogCancel>
            <AlertDialogAction onClick={handleSendAlert} className="bg-destructive hover:bg-destructive/90">
              Yes, Send Alert
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  );
}
