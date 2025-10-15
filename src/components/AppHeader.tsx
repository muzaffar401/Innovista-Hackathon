
'use client';

import Link from 'next/link';
import { EyeAiLogo } from '@/components/icons/EyeAiLogo';
import BackButton from './BackButton';
import { Button } from './ui/button';
import { Sheet, SheetContent, SheetTrigger } from '@/components/ui/sheet';
import { Menu } from 'lucide-react';
import { useState } from 'react';
import { ThemeToggle } from './ThemeToggle';

const navLinks = [
  { href: '/', label: 'Home' },
  { href: '/docs', label: 'Guide' },
  { href: '/about', label: 'About Us' },
  { href: '/services', label: 'Features' },
  { href: '/assistant', label: 'Assistant' },
  { href: '/sos', label: 'SOS' },
];

export default function AppHeader() {
  const [isSheetOpen, setIsSheetOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 w-full border-b border-border/40 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container flex h-20 max-w-screen-2xl items-center justify-between">
        <div className="flex items-center">
          <BackButton />
          <Link
            href="/"
            className="flex items-center space-x-2"
            aria-label="EyeAI Home"
          >
            <EyeAiLogo className="h-8 w-8 text-brand-amber" />
            <span className="font-headline text-2xl font-bold text-foreground">
              EyeAI
            </span>
          </Link>
        </div>
        <div className="flex items-center gap-4">
          <nav className="hidden md:flex items-center gap-2">
            {navLinks.map((link) => (
              <Link key={link.href} href={link.href} passHref>
                <Button
                  variant="link"
                  className="text-lg font-semibold text-foreground hover:text-brand-amber"
                >
                  {link.label}
                </Button>
              </Link>
            ))}
          </nav>
          <ThemeToggle />
          <div className="md:hidden">
            <Sheet open={isSheetOpen} onOpenChange={setIsSheetOpen}>
              <SheetTrigger asChild>
                <Button variant="ghost" size="icon">
                  <Menu className="h-8 w-8" />
                  <span className="sr-only">Open Menu</span>
                </Button>
              </SheetTrigger>
              <SheetContent side="right">
                <nav className="flex flex-col gap-6 mt-12">
                  {navLinks.map((link) => (
                    <Link key={link.href} href={link.href} passHref>
                      <Button
                        variant="link"
                        className="text-2xl font-semibold text-foreground hover:text-brand-amber justify-start w-full"
                        onClick={() => setIsSheetOpen(false)}
                      >
                        {link.label}
                      </Button>
                    </Link>
                  ))}
                </nav>
              </SheetContent>
            </Sheet>
          </div>
        </div>
      </div>
    </header>
  );
}
