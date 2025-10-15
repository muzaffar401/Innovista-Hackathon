'use client';

import { useState } from 'react';
import { Mic } from 'lucide-react';
import { useRouter } from 'next/navigation';

import { Button } from '@/components/ui/button';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
} from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { useToast } from '@/hooks/use-toast';
import { processGeneralCommand } from '@/app/actions';
import { Label } from './ui/label';

export default function VoiceCommand() {
  const [isOpen, setIsOpen] = useState(false);
  const [command, setCommand] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const router = useRouter();
  const { toast } = useToast();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!command.trim()) return;

    setIsLoading(true);
    const result = await processGeneralCommand(command);
    setIsLoading(false);
    setIsOpen(false);
    setCommand('');

    if (result.success && result.data) {
      const { action, parameters, response } = result.data;
      toast({
        title: 'Command Processed',
        description: response,
      });

      // Normalize action name
      const cleanAction = action.split(':')[0].trim();

      switch (cleanAction) {
        case 'navigateTo':
          const destination = parameters?.destination || 'your destination';
          router.push(`/navigate?destination=${encodeURIComponent(destination as string)}`);
          break;
        case 'readText':
          router.push('/read');
          break;
        case 'detectObstacles':
          router.push('/detect');
          break;
        case 'emergencySOS':
          router.push('/sos');
          break;
        default:
          // AI might respond with an action that doesn't map to a function
          // The response itself is still useful feedback.
          break;
      }
    } else {
      toast({
        variant: 'destructive',
        title: 'Error',
        description: result.error || 'Could not process your command.',
      });
    }
  };

  return (
    <>
      <Button
        className="fixed bottom-6 right-6 h-16 w-16 rounded-full shadow-2xl z-50 bg-primary hover:bg-primary/90 text-primary-foreground"
        size="icon"
        aria-label="Activate Voice Command"
        onClick={() => setIsOpen(true)}
      >
        <Mic className="h-8 w-8" />
      </Button>
      <Dialog open={isOpen} onOpenChange={setIsOpen}>
        <DialogContent className="sm:max-w-[425px] bg-card">
          <form onSubmit={handleSubmit}>
            <DialogHeader>
              <DialogTitle className="font-headline text-2xl">Voice Command</DialogTitle>
              <DialogDescription>
                What would you like to do? (e.g., "Navigate to the grocery store")
              </DialogDescription>
            </DialogHeader>
            <div className="grid gap-4 py-4">
              <div className="grid grid-cols-4 items-center gap-4">
                <Label htmlFor="command-input" className="sr-only">
                  Command
                </Label>
                <Input
                  id="command-input"
                  value={command}
                  onChange={(e) => setCommand(e.target.value)}
                  className="col-span-4"
                  placeholder="Type your command here..."
                  aria-label="Command input"
                  disabled={isLoading}
                />
              </div>
            </div>
            <DialogFooter>
              <Button type="submit" disabled={isLoading || !command.trim()} className="w-full">
                {isLoading ? 'Processing...' : 'Submit Command'}
              </Button>
            </DialogFooter>
          </form>
        </DialogContent>
      </Dialog>
    </>
  );
}
