import Link from 'next/link';
import { EyeAiLogo } from '@/components/icons/EyeAiLogo';
import { Github, Twitter, Linkedin } from 'lucide-react';
import { Button } from './ui/button';

export default function AppFooter() {
  return (
    <footer className="w-full border-t border-border/40 bg-background">
      <div className="container py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="flex flex-col gap-4 md:col-span-2">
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
            <p className="max-w-md text-muted-foreground">
              Your AI companion for visual independence. Empowering you to
              navigate the world with confidence.
            </p>
          </div>
          <div>
            <h3 className="font-headline font-bold text-lg mb-4">Pages</h3>
            <ul className="space-y-2">
              <li>
                <Link
                  href="/"
                  className="text-muted-foreground hover:text-brand-amber transition-colors"
                >
                  Home
                </Link>
              </li>
              <li>
                <Link
                  href="/about"
                  className="text-muted-foreground hover:text-brand-amber transition-colors"
                >
                  About Us
                </Link>
              </li>
              <li>
                <Link
                  href="/services"
                  className="text-muted-foreground hover:text-brand-amber transition-colors"
                >
                  Features
                </Link>
              </li>
               <li>
                <Link
                  href="/assistant"
                  className="text-muted-foreground hover:text-brand-amber transition-colors"
                >
                  Assistant
                </Link>
              </li>
              <li>
                <Link
                  href="/sos"
                  className="text-muted-foreground hover:text-brand-amber transition-colors"
                >
                  Emergency SOS
                </Link>
              </li>
            </ul>
          </div>
          <div>
            <h3 className="font-headline font-bold text-lg mb-4">Connect</h3>
            <div className="flex items-center gap-4">
              <Button variant="ghost" size="icon" asChild>
                <a href="#" aria-label="Twitter">
                  <Twitter className="h-6 w-6 text-muted-foreground hover:text-brand-amber" />
                </a>
              </Button>
              <Button variant="ghost" size="icon" asChild>
                <a href="#" aria-label="GitHub">
                  <Github className="h-6 w-6 text-muted-foreground hover:text-brand-amber" />
                </a>
              </Button>
              <Button variant="ghost" size="icon" asChild>
                <a href="#" aria-label="LinkedIn">
                  <Linkedin className="h-6 w-6 text-muted-foreground hover:text-brand-amber" />
                </a>
              </Button>
            </div>
          </div>
        </div>
        <div className="mt-8 pt-8 border-t border-border/40 text-center text-muted-foreground">
          <p>&copy; {new Date().getFullYear()} EyeAI. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
