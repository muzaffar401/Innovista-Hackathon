'use client';
import { usePathname, useRouter } from 'next/navigation';
import { ChevronLeft } from 'lucide-react';
import { Button } from '@/components/ui/button';

export default function BackButton() {
  const pathname = usePathname();
  const router = useRouter();

  if (pathname === '/') {
    return (
      <div className="w-10 h-10 mr-2"/> // Placeholder to keep alignment
    );
  }

  return (
    <Button
      variant="ghost"
      size="icon"
      onClick={() => router.back()}
      className="mr-2 text-foreground hover:bg-accent/50"
      aria-label="Go back"
    >
      <ChevronLeft className="h-8 w-8" />
    </Button>
  );
}
