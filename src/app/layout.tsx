import type { Metadata } from 'next';
import './globals.css';
import { Toaster } from '@/components/ui/toaster';
import AppHeader from '@/components/AppHeader';
import VoiceCommand from '@/components/VoiceCommand';
import { cn } from '@/lib/utils';
import AppFooter from '@/components/AppFooter';
import { AnimatedStars } from '@/components/AnimatedStars';
import { ThemeProvider } from '@/components/ThemeProvider';

export const metadata: Metadata = {
  title: 'EyeAI',
  description: 'Your AI companion for visual independence.',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Poppins:wght@400;600;700&family=PT+Sans:wght@400;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className={cn('font-body antialiased bg-background text-foreground')}>
        <ThemeProvider
          attribute="class"
          defaultTheme="dark"
          enableSystem
          disableTransitionOnChange
        >
          <div className="relative flex flex-col min-h-dvh">
            <AnimatedStars />
            <AppHeader />
            <main className="flex-grow container px-4 py-8 md:py-12 flex flex-col animate-fade-in-up">
              {children}
            </main>
            <AppFooter />
            <VoiceCommand />
          </div>
          <Toaster />
        </ThemeProvider>
      </body>
    </html>
  );
}
