'use client';

import { useState, type FormEvent } from 'react';
import { Bot, Languages, LoaderCircle, Sparkles, User } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { useToast } from '@/hooks/use-toast';
import { DemoVideo } from '@/components/DemoVideo';
import { runDesktopAssistant } from '@/app/actions';
import type { DesktopAssistantOutput } from '@/ai/flows/desktop-assistant';
import { Label } from '@/components/ui/label';

export default function AssistantPage() {
  const [command, setCommand] = useState('');
  const [language, setLanguage] = useState<'en' | 'hi' | 'ur'>('en');
  const [isLoading, setIsLoading] = useState(false);
  const [result, setResult] = useState<DesktopAssistantOutput | null>(null);
  const { toast } = useToast();

  const handleCommandSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (!command.trim()) return;

    setIsLoading(true);
    setResult(null);

    toast({
      title: 'Processing Command...',
      description: 'Your desktop assistant is thinking.',
    });

    const response = await runDesktopAssistant({ command, language });
    setIsLoading(false);

    if (response.success && response.data) {
      setResult(response.data);
      toast({
        title: 'Action Determined',
        description: response.data.spokenResponse,
      });
    } else {
      toast({
        variant: 'destructive',
        title: 'Error',
        description: response.error,
      });
    }
  };

  return (
    <div className="flex flex-col items-center gap-8 w-full max-w-3xl mx-auto">
      <div className="text-center">
        <h1 className="font-headline text-5xl md:text-6xl font-bold tracking-tight text-transparent bg-clip-text bg-gradient-to-r from-brand-amber via-brand-orange to-brand-coral mb-4">
          AI Desktop Assistant
        </h1>
        <p className="text-xl md:text-2xl text-muted-foreground">
          Control your entire computer with the power of your voice.
        </p>
      </div>

      <DemoVideo
        title="AI Desktop Assistant Demo"
        description="Control your computer with voice commands in multiple languages"
        className="mb-8"
      />

      <Card className="w-full">
        <CardHeader>
          <CardTitle>Voice Command Input</CardTitle>
          <CardDescription>
            Enter a command for the AI assistant to perform. Try things like
            "Open Google Chrome" or "Search YouTube for cooking videos".
          </CardDescription>
          <div className="mt-4">
            <p className="text-sm text-muted-foreground mb-3">Try these demo commands:</p>
            <div className="flex flex-wrap gap-2">
              {[
                'Open Google Chrome',
                'Search YouTube for cooking videos',
                'Create a Word document',
                'Check my email inbox',
                'Turn up the volume',
                'Turn on WiFi'
              ].map((cmd) => (
                <Button
                  key={cmd}
                  variant="outline"
                  size="sm"
                  onClick={() => setCommand(cmd)}
                  disabled={isLoading}
                  className="text-sm"
                >
                  {cmd}
                </Button>
              ))}
            </div>
          </div>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleCommandSubmit} className="space-y-4">
            <div className="grid sm:grid-cols-3 gap-4">
              <div className="sm:col-span-2 space-y-2">
                <Label htmlFor="command-input">Command</Label>
                <div className="relative">
                  <User className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
                  <Input
                    id="command-input"
                    type="text"
                    value={command}
                    onChange={(e) => setCommand(e.target.value)}
                    placeholder='e.g., "Google Chrome open karo"'
                    className="h-14 text-lg pl-10"
                    aria-label="Command Input"
                    disabled={isLoading}
                  />
                </div>
              </div>
              <div className="space-y-2">
                <Label htmlFor="language-select">Language</Label>
                <Select
                  value={language}
                  onValueChange={(value: 'en' | 'hi' | 'ur') =>
                    setLanguage(value)
                  }
                  disabled={isLoading}
                >
                  <SelectTrigger
                    id="language-select"
                    className="h-14 text-lg"
                  >
                    <Languages className="mr-2 h-5 w-5 text-muted-foreground" />
                    <SelectValue placeholder="Language" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="en">English</SelectItem>
                    <SelectItem value="hi">Hindi</SelectItem>
                    <SelectItem value="ur">Urdu</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
            <Button
              type="submit"
              disabled={isLoading || !command}
              className="w-full h-14 text-lg"
            >
              {isLoading ? (
                <LoaderCircle className="mr-2 h-6 w-6 animate-spin" />
              ) : (
                <Sparkles className="mr-2 h-6 w-6" />
              )}
              {isLoading ? 'Processing...' : 'Send Command'}
            </Button>
          </form>
        </CardContent>
      </Card>

      {result && (
        <Card className="w-full">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Bot /> Assistant Response
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4 text-lg">
            <div>
              <h3 className="font-semibold text-muted-foreground">
                Spoken Response:
              </h3>
              <p className="italic">"{result.spokenResponse}"</p>
            </div>
            <div className="p-4 bg-muted/50 rounded-lg">
              <h3 className="font-semibold text-muted-foreground mb-2">
                Action Details:
              </h3>
              <p>
                <span className="font-mono bg-muted p-1 rounded">
                  Action:
                </span>{' '}
                {result.action}
              </p>
              {result.parameters &&
                Object.keys(result.parameters).length > 0 && (
                  <p>
                    <span className="font-mono bg-muted p-1 rounded">
                      Parameters:
                    </span>{' '}
                    <code>{JSON.stringify(result.parameters)}</code>
                  </p>
                )}
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  );
}
