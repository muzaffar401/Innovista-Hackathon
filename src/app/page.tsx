import React from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import {
  ScanSearch,
  Map,
  FileText,
  Siren,
  ArrowRight,
  Bot,
} from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';

const features = [
  {
    name: 'Obstacle Detection',
    href: '/detect',
    icon: <ScanSearch className="h-10 w-10" />,
    description:
      'Navigate your world safely. EyeAI scans your surroundings for potential hazards, providing real-time alerts.',
    className: 'md:col-span-2',
  },
  {
    name: 'Navigation',
    href: '/navigate',
    icon: <Map className="h-10 w-10" />,
    description:
      'Explore with ease. Get voice-guided turn-by-turn directions to your destination.',
    className: 'md:col-span-1',
  },
  {
    name: 'Read Text',
    href: '/read',
    icon: <FileText className="h-10 w-10" />,
    description:
      'Access the written world. Instantly listen to printed text from documents, menus, and more.',
    className: 'md:col-span-1',
  },
  {
    name: 'AI Desktop Assistant',
    href: '/assistant',
    icon: <Bot className="h-10 w-10" />,
    description:
      'Control your entire computer using just your voice. A revolutionary way to interact with your digital world.',
    className: 'md:col-span-3',
  },
  {
    name: 'Emergency SOS',
    href: '/sos',
    icon: <Siren className="h-10 w-10" />,
    description:
      'Your safety net. In an emergency, instantly alert your trusted contacts with your location.',
    className: 'md:col-span-3',
  },
];

const testimonials = [
  {
    name: 'John D.',
    role: 'Long-time User',
    quote:
      'EyeAI has been a life-changer. I can now navigate my city with a new level of independence. The obstacle detection is incredibly reliable.',
    image: 'https://picsum.photos/seed/101/100/100',
  },
  {
    name: 'Sarah K.',
    role: 'Student',
    quote:
      "As a student, the text-reading feature is invaluable. I can get through my reading assignments so much faster. It's like having a personal assistant.",
    image: 'https://picsum.photos/seed/102/100/100',
  },
  {
    name: 'Mike P.',
    role: 'Explorer',
    quote:
      "I love to travel, and EyeAI's navigation makes it possible for me to explore new cities on my own. It's the best travel companion I could ask for.",
    image: 'https://picsum.photos/seed/103/100/100',
  },
];

export default function Home() {
  const heroImage = PlaceHolderImages.find((img) => img.id === 'city-map');

  return (
    <div className="flex flex-col items-center w-full">
      {/* Hero Section */}
      <section className="w-full text-center py-24 md:py-32">
        <div className="container max-w-4xl">
          <h1 className="font-headline text-5xl md:text-7xl font-bold tracking-tight text-transparent bg-clip-text bg-gradient-to-r from-brand-amber via-brand-orange to-brand-coral mb-6">
            See the World with Confidence
          </h1>
          <p className="text-xl md:text-2xl text-muted-foreground mb-8 max-w-[65ch] mx-auto">
            EyeAI is your intelligent companion, empowering visually impaired
            individuals with greater independence through advanced AI
            technology.
          </p>
          <Link href="/about" passHref>
            <Button size="lg" className="text-lg h-14 px-8">
              Learn More <ArrowRight className="ml-2 h-5 w-5" />
            </Button>
          </Link>
        </div>
      </section>

      {/* Features Section */}
      <section className="w-full bg-card py-24 md:py-32">
        <div className="container max-w-6xl">
          <h2 className="font-headline text-4xl md:text-5xl font-bold text-center mb-12">
            How EyeAI Empowers You
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:grid-rows-bento-sm lg:grid-rows-bento-lg">
            {features.map((feature) => (
              <Link href={feature.href} key={feature.name} passHref>
                <div
                  className={`group relative flex flex-col justify-between gap-6 p-6 rounded-lg bg-background/50 hover:bg-accent/10 transition-all duration-300 ease-out cursor-pointer h-full overflow-hidden border border-border/20 shadow-lg hover:shadow-2xl hover:shadow-amber-500/20 hover:-translate-y-2 ${feature.className}`}
                >
                  <div className="flex-shrink-0 text-brand-amber">
                    {feature.icon}
                  </div>
                  <div>
                    <h3 className="font-headline text-2xl font-bold mb-2">
                      {feature.name}
                    </h3>
                    <p className="text-muted-foreground">
                      {feature.description}
                    </p>
                  </div>
                   <div className="absolute -bottom-4 -right-4 text-primary/5 opacity-50 group-hover:opacity-10 group-hover:scale-125 transition-all duration-500">
                    {feature.icon &&
                      (React.cloneElement(feature.icon, {
                        className: 'h-24 w-24',
                      }))}
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Demo Features Section */}
      <section className="w-full bg-muted/30 py-24 md:py-32">
        <div className="container max-w-6xl">
          <h2 className="font-headline text-4xl md:text-5xl font-bold text-center mb-4">
            Try Our Interactive Demos
          </h2>
          <p className="text-center text-xl text-muted-foreground mb-8 max-w-3xl mx-auto">
            Experience EyeAI's features with realistic demo scenarios. Each feature includes interactive elements and demo videos to showcase the full potential of our accessibility technology.
          </p>
          
          <div className="flex justify-center mb-12">
            <Link href="/docs">
              <Button size="lg" className="text-lg">
                <FileText className="mr-2 w-5 h-5" />
                Read Complete Guide
                <ArrowRight className="ml-2 w-5 h-5" />
              </Button>
            </Link>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            <div className="text-center space-y-4">
              <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto">
                <ScanSearch className="w-8 h-8 text-primary" />
              </div>
              <h3 className="font-headline text-xl font-bold">Smart Obstacle Detection</h3>
              <p className="text-muted-foreground">Try 5 different obstacle scenarios with realistic voice guidance and haptic feedback simulation.</p>
            </div>
            
            <div className="text-center space-y-4">
              <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto">
                <Map className="w-8 h-8 text-primary" />
              </div>
              <h3 className="font-headline text-xl font-bold">Intelligent Navigation</h3>
              <p className="text-muted-foreground">Test navigation to 6 different destinations with detailed turn-by-turn instructions and vibration patterns.</p>
            </div>
            
            <div className="text-center space-y-4">
              <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto">
                <FileText className="w-8 h-8 text-primary" />
              </div>
              <h3 className="font-headline text-xl font-bold">Advanced Text Reading</h3>
              <p className="text-muted-foreground">Experience OCR with 5 different document types including menus, signs, and prescriptions.</p>
            </div>
            
            <div className="text-center space-y-4">
              <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto">
                <Bot className="w-8 h-8 text-primary" />
              </div>
              <h3 className="font-headline text-xl font-bold">Multilingual Assistant</h3>
              <p className="text-muted-foreground">Control your desktop with voice commands in English, Hindi, and Urdu with realistic responses.</p>
            </div>
            
            <div className="text-center space-y-4">
              <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto">
                <Siren className="w-8 h-8 text-primary" />
              </div>
              <h3 className="font-headline text-xl font-bold">Emergency Response</h3>
              <p className="text-muted-foreground">Test emergency scenarios with different alert types and contact management systems.</p>
            </div>
            
            <div className="text-center space-y-4">
              <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto">
                <ArrowRight className="w-8 h-8 text-primary" />
              </div>
              <h3 className="font-headline text-xl font-bold">Demo Videos</h3>
              <p className="text-muted-foreground">Watch interactive demo videos for each feature to see EyeAI in action.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="w-full py-24 md:py-32">
        <div className="container max-w-5xl">
          <h2 className="font-headline text-4xl md:text-5xl font-bold text-center mb-12">
            What Our Users Say
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {testimonials.map((testimonial) => (
              <Card
                key={testimonial.name}
                className="flex flex-col justify-between"
              >
                <CardContent className="pt-6">
                  <p className="italic">"{testimonial.quote}"</p>
                </CardContent>
                <CardHeader className="flex flex-row items-center gap-4">
                  <Image
                    src={testimonial.image}
                    alt={testimonial.name}
                    width={48}
                    height={48}
                    className="rounded-full"
                  />
                  <div>
                    <CardTitle className="text-lg">{testimonial.name}</CardTitle>
                    <p className="text-sm text-muted-foreground">
                      {testimonial.role}
                    </p>
                  </div>
                </CardHeader>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="w-full text-center py-24 md:py-32 bg-gradient-to-r from-brand-amber via-brand-orange to-brand-coral text-primary-foreground">
        <div className="container max-w-4xl">
          <h2 className="font-headline text-4xl md:text-5xl font-bold mb-4">
            Ready to Experience a New Level of Independence?
          </h2>
          <p className="text-xl md:text-2xl opacity-90 mb-8">
            Download EyeAI today and start exploring the world with confidence.
          </p>
          <Button
            size="lg"
            variant="secondary"
            className="text-lg h-14 px-8 bg-background text-foreground hover:bg-background/90"
          >
            Get Started
          </Button>
        </div>
      </section>
    </div>
  );
}
